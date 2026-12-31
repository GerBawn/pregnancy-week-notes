import { chatCompletion, fetchModels, findCachedModel, hasModelKey } from "./agent-providers.js";
import {
  SYSTEM_PROMPT,
  TOOL_DEFS,
  createToolRunner,
  notesFingerprint,
  buildTipUserPrompt,
} from "./agent-tools.js";
import { getWeekContent } from "./data.js";
import { readNoteImageDataUrl } from "./native.js";

const MAX_TOOL_ROUNDS = 5;

export { fetchModels, hasModelKey, notesFingerprint, SYSTEM_PROMPT };

export async function generateWeekTip(ctx) {
  const agent = ctx.agent;
  if (!hasModelKey(agent) || !agent.modelId) {
    return { ok: false, skipped: true, reason: "unconfigured" };
  }
  const model = findCachedModel(agent);
  if (!model) {
    return { ok: false, skipped: true, reason: "no-model" };
  }
  const g = ctx.gestation?.();
  const week = g?.weeks;
  if (week == null) return { ok: false, skipped: true, reason: "no-gestation" };

  const fp = notesFingerprint(ctx.notes);
  if (
    ctx.tipCache &&
    ctx.tipCache.week === week &&
    ctx.tipCache.notesFingerprint === fp &&
    ctx.tipCache.text
  ) {
    return { ok: true, text: ctx.tipCache.text, cached: true };
  }

  const weekContent = getWeekContent(week);
  const userText = buildTipUserPrompt({
    gestation: g,
    weekContent,
    appointments: ctx.appointments,
    notes: ctx.notes,
    week,
  });

  const userContent = [{ type: "text", text: userText }];
  if (model.supportsVision) {
    const recent = (ctx.notes || [])
      .slice()
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .slice(0, 2);
    for (const n of recent) {
      for (const img of (n.images || []).slice(0, 2)) {
        try {
          const dataUrl = await readNoteImageDataUrl(img.path);
          if (dataUrl) userContent.push({ type: "image_url", image_url: { url: dataUrl } });
        } catch (_) {}
      }
    }
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    {
      role: "user",
      content: userContent.length === 1 ? userText : userContent,
    },
  ];

  const result = await chatCompletion({
    agent,
    model,
    messages,
    tools: null,
    toolChoice: "none",
  });
  const text = String(result.content || "").trim();
  if (!text) return { ok: false, error: "模型没有返回提示" };
  return {
    ok: true,
    text,
    cached: false,
    tipCache: { week, notesFingerprint: fp, text, at: Date.now() },
  };
}

export async function runAssistantChat(ctx, userMessage, opts = {}) {
  const agent = ctx.agent;
  if (!hasModelKey(agent) || !agent.modelId) {
    throw new Error("请先在设置里填写 API key 并选择模型");
  }
  const model = findCachedModel(agent);
  if (!model) throw new Error("请先拉取并选择模型");

  const runTool = createToolRunner(ctx);
  const allowSearch = !!String(agent.tavilyApiKey || "").trim() && opts.allowSearch !== false;
  const tools = TOOL_DEFS.filter((t) => t.name !== "web_search" || allowSearch);

  const history = Array.isArray(opts.history) ? opts.history.slice(-12) : [];
  const messages = [{ role: "system", content: SYSTEM_PROMPT }, ...history];

  const userContent = [{ type: "text", text: userMessage }];
  if (model.supportsVision && opts.attachNoteImages) {
    const recent = (ctx.notes || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 1);
    for (const n of recent) {
      for (const img of (n.images || []).slice(0, 2)) {
        try {
          const dataUrl = await readNoteImageDataUrl(img.path);
          if (dataUrl) userContent.push({ type: "image_url", image_url: { url: dataUrl } });
        } catch (_) {}
      }
    }
  }
  messages.push({
    role: "user",
    content: userContent.length === 1 ? userMessage : userContent,
  });

  const citations = [];
  const usedNotes = [];

  for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
    const result = await chatCompletion({
      agent,
      model,
      messages,
      tools: model.supportsTools ? tools : null,
      toolChoice: model.supportsTools ? "auto" : "none",
    });

    if (!result.tool_calls?.length) {
      return {
        ok: true,
        content: String(result.content || "").trim(),
        citations,
        usedNotes,
      };
    }

    messages.push({
      role: "assistant",
      content: result.content || "",
      tool_calls: result.tool_calls,
    });

    for (const tc of result.tool_calls) {
      const name = tc.function?.name;
      let args = {};
      try {
        args = JSON.parse(tc.function?.arguments || "{}");
      } catch {
        args = {};
      }
      const toolResult = await runTool(name, args);
      if (name === "web_search" && toolResult?.ok && Array.isArray(toolResult.results)) {
        for (const r of toolResult.results) {
          if (r.url) citations.push({ title: r.title, url: r.url });
        }
      }
      if (name === "get_recent_notes" && toolResult?.ok && Array.isArray(toolResult.notes)) {
        for (const n of toolResult.notes) usedNotes.push(n);
      }
      messages.push({
        role: "tool",
        tool_call_id: tc.id,
        content: JSON.stringify(toolResult),
      });
    }
  }

  return {
    ok: true,
    content: "这一轮工具调用较多，先停在这里。你可以换个更具体的问题再问我。",
    citations,
    usedNotes,
  };
}
