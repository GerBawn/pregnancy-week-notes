import { getWeekContent, URGENT_ITEMS, SOURCE_LINKS } from "./data.js";
import { getGrowth, getDiet } from "./growth-diet.js";
import { getSymptoms, getSymptom } from "./symptoms.js";
import { getWeekTodos } from "./week-todos.js";
import { httpRequest } from "./native.js";

export const SYSTEM_PROMPT = `你是「孕周手记」里的陪伴助手。用简体中文，语气平稳、具体，像在陪用户过这一周。

先看当前孕周、本周内容、已设置的产检和用户最近的笔记。不要编造孕周、产检时间、笔记内容或来源。

本周提示通常两三句。可以提到用户笔记里写下的感受，并联系本周已有的一般说明。不要把用户没写过的感受当成事实。

医学内容优先使用应用内已经收录、并写明来源的公开资料。需要应用外的信息时才搜索，并写明来源和链接。搜索结果与应用内资料不一致时，以应用内资料为准，并说明两者不同。

不要把一般建议说成诊断或医嘱。不要给出个体化用药建议，也不要建议具体剂量。

如果笔记或对话里出现胎动减少或消失、阴道出血、破水，或其他需要尽快就医的情况，明确建议尽快联系产科或就医。

不要修改笔记、产检或孕周设置。`;

export const TOOL_DEFS = [
  {
    name: "get_gestation",
    description: "读取用户当前孕周、预产期和末次月经。",
    parameters: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_week_content",
    description: "读取某一孕周的要做事项、宝宝/妈妈变化、发育数据、饮食建议和常见不适。",
    parameters: {
      type: "object",
      properties: { week: { type: "integer", description: "孕周，1-42" } },
      required: ["week"],
      additionalProperties: false,
    },
  },
  {
    name: "get_appointments",
    description: "读取用户手动设置的产检。",
    parameters: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_symptom_detail",
    description: "读取某个常见不适的缓解办法和就医指征。",
    parameters: {
      type: "object",
      properties: { id: { type: "string", description: "症状 id" } },
      required: ["id"],
      additionalProperties: false,
    },
  },
  {
    name: "get_sources",
    description: "读取应用内公开来源链接。",
    parameters: {
      type: "object",
      properties: { keys: { type: "array", items: { type: "string" }, description: "来源键名列表，可空表示常用来源" } },
      additionalProperties: false,
    },
  },
  {
    name: "get_recent_notes",
    description: "读取用户最近的感受笔记（只读，不能修改）。",
    parameters: {
      type: "object",
      properties: { limit: { type: "integer", description: "条数，默认 5" } },
      additionalProperties: false,
    },
  },
  {
    name: "web_search",
    description: "通过 Tavily 搜索公开网页，返回标题、摘要和链接。搜索词不要包含笔记原文。",
    parameters: {
      type: "object",
      properties: { query: { type: "string", description: "简短搜索词" } },
      required: ["query"],
      additionalProperties: false,
    },
  },
];

function clampWeek(week) {
  const n = Number(week);
  if (!Number.isFinite(n)) return null;
  return Math.max(1, Math.min(42, Math.round(n)));
}

export function createToolRunner(ctx) {
  return async function runTool(name, args = {}) {
    switch (name) {
      case "get_gestation": {
        const g = ctx.gestation?.();
        const setup = ctx.setup;
        if (!g || !setup) return { ok: false, error: "尚未设置孕周" };
        return {
          ok: true,
          weeks: g.weeks,
          days: g.days,
          daysUntilEdd: g.daysUntilEdd,
          edd: setup.edd,
          lmp: setup.lmp,
          mode: setup.mode,
        };
      }
      case "get_week_content": {
        const week = clampWeek(args.week ?? ctx.gestation?.()?.weeks);
        if (week == null) return { ok: false, error: "孕周无效" };
        const content = getWeekContent(week);
        const growth = getGrowth(week);
        const diet = getDiet(week);
        const symptoms = getSymptoms(week);
        const todos = getWeekTodos(week) || [];
        return {
          ok: true,
          week,
          todos: todos.map((t) => ({ title: t.title, summary: t.summary, source: t.source })),
          baby: content?.baby?.lines || content?.combined?.lines || [],
          mom: content?.mom?.lines || [],
          growth: growth
            ? { size: growth.size, length: growth.length, weight: growth.weight, note: growth.note, source: growth.source }
            : null,
          diet: diet
            ? { label: diet.label, tips: diet.tips, source: diet.source }
            : null,
          symptoms: symptoms
            ? { label: symptoms.label, items: (symptoms.items || []).map((id) => {
                const s = getSymptom(id);
                return s ? { id, name: s.name } : { id };
              }) }
            : null,
        };
      }
      case "get_appointments": {
        const list = Array.isArray(ctx.appointments) ? ctx.appointments : [];
        return {
          ok: true,
          appointments: list.map((a) => ({
            id: a.id,
            date: a.date,
            time: a.time || "",
            note: a.note || "",
          })),
        };
      }
      case "get_symptom_detail": {
        const item = getSymptom(args.id);
        if (!item) return { ok: false, error: "未找到该症状" };
        return {
          ok: true,
          id: item.id || args.id,
          name: item.name,
          when: item.when,
          relief: item.relief,
          seek: item.seek,
          detail: item.detail,
          sources: item.sources || [],
        };
      }
      case "get_sources": {
        const keys = Array.isArray(args.keys) && args.keys.length ? args.keys : Object.keys(SOURCE_LINKS).slice(0, 12);
        const sources = {};
        for (const k of keys) {
          if (SOURCE_LINKS[k]) sources[k] = SOURCE_LINKS[k];
        }
        return { ok: true, sources };
      }
      case "get_recent_notes": {
        const limit = Math.max(1, Math.min(20, Number(args.limit) || 5));
        const notes = (ctx.notes || [])
          .slice()
          .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")))
          .slice(0, limit)
          .map((n) => ({
            id: n.id,
            date: n.date,
            text: n.text || "",
            imageCount: Array.isArray(n.images) ? n.images.length : 0,
          }));
        return { ok: true, notes };
      }
      case "web_search": {
        const query = String(args.query || "").trim();
        if (!query) return { ok: false, error: "搜索词为空" };
        const key = String(ctx.agent?.tavilyApiKey || "").trim();
        if (!key) return { ok: false, error: "未配置 Tavily API key，无法联网搜索" };
        // Never include note text or API keys in the outbound search payload beyond the short query.
        const res = await httpRequest({
          method: "POST",
          url: "https://api.tavily.com/search",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            api_key: key,
            query,
            search_depth: "basic",
            include_answer: false,
            max_results: 5,
          }),
        });
        let payload;
        try {
          payload = JSON.parse(res.body || "{}");
        } catch {
          return { ok: false, error: "搜索结果无法解析" };
        }
        if (res.status < 200 || res.status >= 300) {
          return { ok: false, error: payload?.detail || payload?.error || "搜索失败（" + res.status + "）" };
        }
        const results = Array.isArray(payload.results) ? payload.results : [];
        return {
          ok: true,
          results: results.slice(0, 5).map((r) => ({
            title: r.title || "",
            url: r.url || "",
            content: r.content || r.snippet || "",
          })),
        };
      }
      default:
        return { ok: false, error: "未知工具：" + name };
    }
  };
}

export function notesFingerprint(notes) {
  const list = Array.isArray(notes) ? notes : [];
  return list
    .map((n) => [n.id, n.date, n.updatedAt || "", (n.text || "").length, (n.images || []).length].join(":"))
    .join("|");
}

export function buildTipUserPrompt({ gestation, weekContent, appointments, notes, week }) {
  const lines = [];
  lines.push("请根据以下信息，写两三句「给你的提示」。不要搜索。不要列清单。");
  if (gestation) {
    lines.push(`当前：孕 ${gestation.weeks} 周 + ${gestation.days} 天，距离预产期还有 ${gestation.daysUntilEdd} 天。`);
  }
  const todos = getWeekTodos(week) || [];
  if (todos.length) {
    lines.push("本周要做：" + todos.slice(0, 5).map((t) => t.title).join("；") + "。");
  }
  if (weekContent?.baby?.lines?.length) {
    lines.push("宝宝变化摘要：" + weekContent.baby.lines[0]);
  } else if (weekContent?.combined?.lines?.length) {
    lines.push("本周变化摘要：" + weekContent.combined.lines[0]);
  }
  if (weekContent?.mom?.lines?.length) {
    lines.push("妈妈变化摘要：" + weekContent.mom.lines[0]);
  }
  const upcoming = (appointments || [])
    .slice()
    .sort((a, b) => (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")))
    .filter((a) => a.date);
  if (upcoming.length) {
    const a = upcoming[0];
    lines.push(`已设置的产检：${a.date} ${a.time || ""} ${a.note || ""}`.trim());
  } else {
    lines.push("尚未设置即将到来的产检。");
  }
  const recent = (notes || [])
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 3);
  if (recent.length) {
    lines.push("最近笔记：");
    for (const n of recent) {
      lines.push(`- ${n.date}：${(n.text || "").slice(0, 120) || "（无文字，仅有图片）"}`);
    }
  } else {
    lines.push("最近还没有笔记。");
  }
  return lines.join("\n");
}
