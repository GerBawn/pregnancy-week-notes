import { httpRequest } from "./native.js";

export const PROVIDERS = {
  openai: {
    id: "openai",
    name: "OpenAI",
    modelsUrl: "https://api.openai.com/v1/models",
    chatBase: "https://api.openai.com/v1",
  },
  "opencode-go": {
    id: "opencode-go",
    name: "OpenCode Go",
    modelsUrl: "https://opencode.ai/zen/go/v1/models",
    // Inference base comes from each model's recommended_api metadata.
    listBase: "https://opencode.ai/zen/go/v1",
  },
};

export const EFFORT_LABELS = {
  minimal: "最低",
  low: "低",
  medium: "中",
  high: "高",
  xhigh: "很高",
  max: "最高",
};

const EFFORT_ORDER = ["minimal", "low", "medium", "high", "xhigh", "max"];

const OPENAI_CHAT_RE =
  /^(gpt-4o|gpt-4\.1|gpt-4-turbo|gpt-4(?!\d)|gpt-5|gpt-3\.5|chatgpt|o1|o3|o4)/i;
const OPENAI_EXCLUDE_RE =
  /(embed|whisper|tts|dall-e|davinci|babbage|moderation|realtime|audio|transcribe|image|codex-mini)/i;

/** OpenAI models known to accept reasoning_effort in the API. */
const OPENAI_REASONING = [
  { re: /^o1/, efforts: ["low", "medium", "high"] },
  { re: /^o3/, efforts: ["low", "medium", "high"] },
  { re: /^o4/, efforts: ["low", "medium", "high"] },
  { re: /^gpt-5/, efforts: ["minimal", "low", "medium", "high"] },
];

function providerKey(agent) {
  return agent?.provider === "opencode-go" ? agent.opencodeGoApiKey : agent.openaiApiKey;
}

export function hasModelKey(agent) {
  return !!(agent && String(providerKey(agent) || "").trim());
}

export function normalizeEffortList(list) {
  if (!Array.isArray(list)) return [];
  const set = new Set(list.map(String));
  return EFFORT_ORDER.filter((e) => set.has(e));
}

export function parseOpenAIModels(payload) {
  const data = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];
  const out = [];
  for (const m of data) {
    const id = String(m.id || "");
    if (!id || !OPENAI_CHAT_RE.test(id) || OPENAI_EXCLUDE_RE.test(id)) continue;
    let efforts = [];
    for (const rule of OPENAI_REASONING) {
      if (rule.re.test(id)) {
        efforts = rule.efforts.slice();
        break;
      }
    }
    const vision = /gpt-4o|gpt-4\.1|gpt-5|o4|chatgpt-4o/i.test(id);
    out.push({
      id,
      name: id,
      provider: "openai",
      api: "chat-completions",
      baseUrl: "https://api.openai.com/v1",
      supportsTools: true,
      supportsVision: vision,
      supportsThinking: efforts.length > 0,
      efforts,
    });
  }
  out.sort((a, b) => a.id.localeCompare(b.id));
  return out;
}

export function parseOpenCodeGoModels(payload) {
  const data = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];
  const out = [];
  for (const m of data) {
    if (String(m.type || "") !== "chat") continue;
    const id = String(m.id || "");
    if (!id) continue;
    const recommended = String(m.recommended_api || "chat-completions");
    // Skip exotic APIs we do not implement
    if (!["chat-completions", "messages", "responses"].includes(recommended)) continue;
    const apiMeta = (m.api && m.api[recommended]) || {};
    const baseUrl = String(apiMeta.base_url || "").replace(/\/$/, "");
    if (!baseUrl) continue;
    const modalities = m.modalities?.input || [];
    const supportsVision = modalities.some((x) => String(x).startsWith("image"));
    const reasoning = m.capabilities?.reasoning || {};
    const efforts = reasoning.supported ? normalizeEffortList(reasoning.effort) : [];
    const tools = m.capabilities?.tools;
    const supportsTools = !!(tools && (tools.supported === true || tools === true));
    out.push({
      id,
      name: String(m.name || id),
      provider: "opencode-go",
      api: recommended,
      baseUrl,
      supportsTools,
      supportsVision,
      supportsThinking: efforts.length > 0,
      efforts,
      raw: undefined,
    });
  }
  out.sort((a, b) => a.name.localeCompare(b.name, "zh"));
  return out;
}

export async function fetchModels(agent) {
  const provider = agent?.provider === "opencode-go" ? "opencode-go" : "openai";
  const key = String(providerKey(agent) || "").trim();
  if (!key) throw new Error("请先填写 API key");
  const conf = PROVIDERS[provider];
  const res = await httpRequest({
    method: "GET",
    url: conf.modelsUrl,
    headers: authHeaders(key, {}, agent),
  });
  let payload;
  try {
    payload = JSON.parse(res.body || "{}");
  } catch {
    throw new Error("模型列表返回无法解析");
  }
  if (res.status < 200 || res.status >= 300) {
    const msg = payload?.error?.message || payload?.message || "拉取模型失败（" + res.status + "）";
    throw new Error(msg);
  }
  return provider === "opencode-go" ? parseOpenCodeGoModels(payload) : parseOpenAIModels(payload);
}

export function findCachedModel(agent) {
  const list = Array.isArray(agent?.modelsCache) ? agent.modelsCache : [];
  return list.find((m) => m.id === agent.modelId) || null;
}

const OPENCODE_SESSION_KEY = "pregnancy-opencode-session";

function openCodeSessionId() {
  try {
    let id = localStorage.getItem(OPENCODE_SESSION_KEY);
    if (!id) {
      id = (globalThis.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : "pwn-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(OPENCODE_SESSION_KEY, id);
    }
    return id;
  } catch (_) {
    return "pwn-session";
  }
}

function authHeaders(key, extra = {}, agent = null) {
  const headers = {
    Authorization: "Bearer " + key,
    "Content-Type": "application/json",
    Accept: "application/json",
    ...extra,
  };
  if (agent?.provider === "opencode-go") {
    headers["x-opencode-session"] = openCodeSessionId();
    headers["User-Agent"] = "pregnancy-week-notes/1.8.2";
  }
  return headers;
}

function extractOpenAIMessage(payload) {
  const choice = payload?.choices?.[0];
  const msg = choice?.message || {};
  return {
    role: "assistant",
    content: msg.content || "",
    tool_calls: Array.isArray(msg.tool_calls) ? msg.tool_calls : [],
    reasoning: msg.reasoning_content || "",
  };
}

function extractAnthropicMessage(payload) {
  const content = Array.isArray(payload?.content) ? payload.content : [];
  const texts = [];
  const tool_calls = [];
  for (const part of content) {
    if (part.type === "text" && part.text) texts.push(part.text);
    if (part.type === "tool_use") {
      tool_calls.push({
        id: part.id || "tool-" + tool_calls.length,
        type: "function",
        function: {
          name: part.name,
          arguments: JSON.stringify(part.input || {}),
        },
      });
    }
  }
  return { role: "assistant", content: texts.join("\n"), tool_calls, reasoning: "" };
}

function extractResponsesMessage(payload) {
  // OpenAI Responses API: output array with message / function_call items
  const output = Array.isArray(payload?.output) ? payload.output : [];
  const texts = [];
  const tool_calls = [];
  for (const item of output) {
    if (item.type === "message") {
      const parts = Array.isArray(item.content) ? item.content : [];
      for (const p of parts) {
        if (p.type === "output_text" && p.text) texts.push(p.text);
        if (p.type === "text" && p.text) texts.push(p.text);
      }
    } else if (item.type === "function_call") {
      tool_calls.push({
        id: item.call_id || item.id || "tool-" + tool_calls.length,
        type: "function",
        function: {
          name: item.name,
          arguments: typeof item.arguments === "string" ? item.arguments : JSON.stringify(item.arguments || {}),
        },
      });
    }
  }
  if (!texts.length && payload?.output_text) texts.push(payload.output_text);
  return { role: "assistant", content: texts.join("\n"), tool_calls, reasoning: "" };
}

function toAnthropicMessages(messages) {
  const systemParts = [];
  const out = [];
  for (const m of messages) {
    if (m.role === "system") {
      systemParts.push(typeof m.content === "string" ? m.content : "");
      continue;
    }
    if (m.role === "tool") {
      out.push({
        role: "user",
        content: [
          {
            type: "tool_result",
            tool_use_id: m.tool_call_id,
            content: typeof m.content === "string" ? m.content : JSON.stringify(m.content),
          },
        ],
      });
      continue;
    }
    if (m.role === "assistant" && Array.isArray(m.tool_calls) && m.tool_calls.length) {
      const content = [];
      if (m.content) content.push({ type: "text", text: m.content });
      for (const tc of m.tool_calls) {
        let input = {};
        try {
          input = JSON.parse(tc.function?.arguments || "{}");
        } catch {
          input = {};
        }
        content.push({ type: "tool_use", id: tc.id, name: tc.function?.name, input });
      }
      out.push({ role: "assistant", content });
      continue;
    }
    if (Array.isArray(m.content)) {
      out.push({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content.map((p) => {
          if (p.type === "image_url") {
            return {
              type: "image",
              source: {
                type: "base64",
                media_type: (p.image_url?.url || "").match(/^data:([^;]+);/)?.[1] || "image/jpeg",
                data: (p.image_url?.url || "").replace(/^data:[^;]+;base64,/, ""),
              },
            };
          }
          return { type: "text", text: p.text || "" };
        }),
      });
    } else {
      out.push({ role: m.role === "assistant" ? "assistant" : "user", content: m.content || "" });
    }
  }
  return { system: systemParts.filter(Boolean).join("\n\n"), messages: out };
}

function toResponsesInput(messages) {
  const input = [];
  for (const m of messages) {
    if (m.role === "system") {
      input.push({ role: "system", content: [{ type: "input_text", text: m.content || "" }] });
      continue;
    }
    if (m.role === "tool") {
      input.push({
        type: "function_call_output",
        call_id: m.tool_call_id,
        output: typeof m.content === "string" ? m.content : JSON.stringify(m.content),
      });
      continue;
    }
    if (m.role === "assistant" && Array.isArray(m.tool_calls) && m.tool_calls.length) {
      if (m.content) {
        input.push({ role: "assistant", content: [{ type: "output_text", text: m.content }] });
      }
      for (const tc of m.tool_calls) {
        input.push({
          type: "function_call",
          call_id: tc.id,
          name: tc.function?.name,
          arguments: tc.function?.arguments || "{}",
        });
      }
      continue;
    }
    const role = m.role === "assistant" ? "assistant" : "user";
    if (Array.isArray(m.content)) {
      input.push({
        role,
        content: m.content.map((p) => {
          if (p.type === "image_url") {
            return { type: "input_image", image_url: p.image_url?.url };
          }
          return { type: role === "assistant" ? "output_text" : "input_text", text: p.text || "" };
        }),
      });
    } else {
      input.push({
        role,
        content: [{ type: role === "assistant" ? "output_text" : "input_text", text: m.content || "" }],
      });
    }
  }
  return input;
}

function toOpenAITools(tools) {
  return (tools || []).map((t) => ({
    type: "function",
    function: { name: t.name, description: t.description, parameters: t.parameters },
  }));
}

function toAnthropicTools(tools) {
  return (tools || []).map((t) => ({
    name: t.name,
    description: t.description,
    input_schema: t.parameters,
  }));
}

function toResponsesTools(tools) {
  return (tools || []).map((t) => ({
    type: "function",
    name: t.name,
    description: t.description,
    parameters: t.parameters,
  }));
}

export async function chatCompletion({ agent, model, messages, tools = null, toolChoice = "auto" }) {
  const key = String(providerKey(agent) || "").trim();
  if (!key) throw new Error("请先填写 API key");
  if (!model) throw new Error("请先选择模型");

  const effort =
    model.supportsThinking && agent.reasoningEffort && model.efforts.includes(agent.reasoningEffort)
      ? agent.reasoningEffort
      : null;

  if (model.api === "messages") {
    const converted = toAnthropicMessages(messages);
    const body = {
      model: model.id,
      max_tokens: 2048,
      messages: converted.messages,
    };
    if (converted.system) body.system = converted.system;
    if (tools?.length && model.supportsTools) {
      body.tools = toAnthropicTools(tools);
      body.tool_choice = toolChoice === "none" ? { type: "none" } : { type: "auto" };
    }
    if (effort) body.thinking = { type: "enabled", effort };
    const res = await httpRequest({
      method: "POST",
      url: model.baseUrl + "/messages",
      headers: authHeaders(key, { "anthropic-version": "2023-06-01" }, agent),
      body: JSON.stringify(body),
    });
    const payload = JSON.parse(res.body || "{}");
    if (res.status < 200 || res.status >= 300) {
      throw new Error(payload?.error?.message || payload?.message || "对话失败（" + res.status + "）");
    }
    return extractAnthropicMessage(payload);
  }

  if (model.api === "responses") {
    const body = {
      model: model.id,
      input: toResponsesInput(messages),
    };
    if (tools?.length && model.supportsTools) {
      body.tools = toResponsesTools(tools);
      body.tool_choice = toolChoice === "none" ? "none" : "auto";
    }
    if (effort) body.reasoning = { effort };
    const res = await httpRequest({
      method: "POST",
      url: model.baseUrl + "/responses",
      headers: authHeaders(key, {}, agent),
      body: JSON.stringify(body),
    });
    const payload = JSON.parse(res.body || "{}");
    if (res.status < 200 || res.status >= 300) {
      throw new Error(payload?.error?.message || payload?.message || "对话失败（" + res.status + "）");
    }
    return extractResponsesMessage(payload);
  }

  // Default: OpenAI-compatible chat completions
  const body = {
    model: model.id,
    messages,
  };
  if (tools?.length && model.supportsTools) {
    body.tools = toOpenAITools(tools);
    body.tool_choice = toolChoice;
  }
  if (effort) body.reasoning_effort = effort;
  const res = await httpRequest({
    method: "POST",
    url: model.baseUrl + "/chat/completions",
    headers: authHeaders(key, {}, agent),
    body: JSON.stringify(body),
  });
  const payload = JSON.parse(res.body || "{}");
  if (res.status < 200 || res.status >= 300) {
    throw new Error(payload?.error?.message || payload?.message || "对话失败（" + res.status + "）");
  }
  return extractOpenAIMessage(payload);
}
