import { ICONS } from "./icons.js";
import { noteImageSrc } from "./native.js";
import { PROVIDERS, EFFORT_LABELS, findCachedModel, hasModelKey } from "./agent-providers.js";
import { formatCNDate, formatYMD } from "./gestation.js";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function maskKey(key) {
  const s = String(key || "");
  if (!s) return "";
  if (s.length <= 8) return "••••••••";
  return "••••" + s.slice(-4);
}

export function sortNotes(notes) {
  return (notes || [])
    .slice()
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
}

export function renderTipCard(state, tipBusy) {
  const configured = hasModelKey(state.agent) && state.agent.modelId;
  const text = state.tipCache?.text || "";
  if (!configured) {
    return `<section class="card tipcard soft">
      <div class="ch"><span class="cl c-tip">${ICONS.tip}给你的提示</span>
        <button type="button" class="linkish" data-go="agent-settings">去设置</button></div>
      <p class="tipmute">填写模型 API key 并选择模型后，这里会根据本周内容和你的笔记生成短提示。</p>
    </section>`;
  }
  if (tipBusy) {
    return `<section class="card tipcard">
      <div class="ch"><span class="cl c-tip">${ICONS.tip}给你的提示</span></div>
      <p class="tipbody muted">正在生成…</p>
    </section>`;
  }
  if (!text) {
    return `<section class="card tipcard soft">
      <div class="ch"><span class="cl c-tip">${ICONS.tip}给你的提示</span>
        <button type="button" class="linkish" data-action="refresh-tip">生成</button></div>
      <p class="tipmute">打开应用或保存笔记后，会在这里生成陪伴提示。</p>
    </section>`;
  }
  return `<section class="card tipcard">
    <div class="ch"><span class="cl c-tip">${ICONS.tip}给你的提示</span></div>
    <p class="tipbody">${escapeHtml(text)}</p>
  </section>`;
}

export function renderRecentNotesCard(notes) {
  const list = sortNotes(notes).slice(0, 3);
  const items = list.length
    ? list
        .map((n) => {
          const thumbs = (n.images || [])
            .slice(0, 3)
            .map((img) => `<span class="thumbsq" style="background-image:url('${escapeHtml(noteImageSrc(img))}')"></span>`)
            .join("");
          return `<button type="button" class="noterow" data-go="note-edit" data-id="${escapeHtml(n.id)}">
            <div class="noterow-main">
              <div class="notedate">${escapeHtml(n.date)}</div>
              <div class="notetext">${escapeHtml((n.text || "").slice(0, 60) || "（图片笔记）")}</div>
            </div>
            ${thumbs ? `<div class="thumrow">${thumbs}</div>` : ""}
          </button>`;
        })
        .join("")
    : `<p class="empty">还没有笔记。写下最近的感受后，提示会更贴你。</p>`;
  return `<section class="card">
    <div class="ch">
      <span class="cl c-note">${ICONS.note}最近感受</span>
      <button type="button" class="linkish" data-go="notes">全部</button>
    </div>
    <div class="notelist">${items}</div>
    <button type="button" class="secondarybtn" data-go="note-edit">写一条</button>
  </section>`;
}

export function renderNotesPage(state) {
  const list = sortNotes(state.notes);
  const items = list.length
    ? list
        .map((n) => {
          const thumbs = (n.images || [])
            .map((img) => `<span class="thumbsq big" style="background-image:url('${escapeHtml(noteImageSrc(img))}')"></span>`)
            .join("");
          return `<article class="card notecard">
            <button type="button" class="blockbtn" data-go="note-edit" data-id="${escapeHtml(n.id)}">
              <div class="notedate">${escapeHtml(n.date)}</div>
              <div class="notetext">${escapeHtml(n.text || "（图片笔记）")}</div>
              ${thumbs ? `<div class="thumrow">${thumbs}</div>` : ""}
            </button>
          </article>`;
        })
        .join("")
    : `<section class="card"><p class="empty">还没有笔记</p></section>`;
  return `
  <header class="topbar">
    <button type="button" class="iconbtn" data-go="home">${ICONS.back}</button>
    <span class="toptitle">笔记</span>
  </header>
  <main class="content notespage">
    <h1 class="lt">最近感受</h1>
    ${items}
  </main>
  <button type="button" class="fab" data-go="note-edit">${ICONS.plus}写一条</button>`;
}

export function renderNoteEdit(state) {
  const f = state.noteForm || { id: null, date: formatYMD(new Date()), text: "", images: [] };
  const imgs = (f.images || [])
    .map(
      (img, idx) => `<div class="picwrap">
        <span class="pic" style="background-image:url('${escapeHtml(noteImageSrc(img))}')"></span>
        <button type="button" class="picx" data-action="note-remove-image" data-idx="${idx}" aria-label="删除图片">×</button>
      </div>`
    )
    .join("");
  const canAdd = (f.images || []).length < 3;
  return `
  <header class="topbar">
    <button type="button" class="iconbtn close" data-go="notes">${ICONS.close}</button>
    <span class="toptitle">${f.id ? "编辑笔记" : "写笔记"}</span>
  </header>
  <main class="content noteedit">
    <section class="card">
      <label class="frow"><span class="fk">日期</span>
        <input type="date" name="note-date" value="${escapeHtml(f.date || "")}" />
      </label>
      <label class="farea">
        <span class="fk">最近的感受</span>
        <textarea name="note-text" rows="6" placeholder="比如今天的身体感受、心情或想记下的小事">${escapeHtml(f.text || "")}</textarea>
      </label>
      <div class="fk">图片（最多 3 张）</div>
      <div class="pics">
        ${imgs}
        ${
          canAdd
            ? `<button type="button" class="addpic" data-action="note-add-image">${ICONS.photo}<span>相册</span></button>
               <button type="button" class="addpic" data-action="note-add-camera">${ICONS.camera}<span>拍照</span></button>`
            : ""
        }
      </div>
    </section>
    <div class="btnrow">
      <button type="button" class="btn primary" data-action="note-save">保存</button>
      ${f.id ? '<button type="button" class="btn text danger" data-action="note-ask-delete">删除</button>' : ""}
    </div>
    ${
      state.confirmDelete
        ? `<div class="confirm">
          <div class="confirmbox">
            <h2>删除这条笔记？</h2>
            <p>图片也会从本机删除。</p>
            <div class="btnrow">
              <button type="button" class="btn" data-action="cancel-delete">取消</button>
              <button type="button" class="btn danger" data-action="note-confirm-delete">删除</button>
            </div>
          </div>
        </div>`
        : ""
    }
  </main>`;
}

export function renderAssistant(state) {
  const msgs = Array.isArray(state.chat) ? state.chat : [];
  const bubbles = msgs.length
    ? msgs
        .map((m) => {
          if (m.role === "user") {
            return `<div class="bubble me"><div class="btext">${escapeHtml(m.content || "")}</div></div>`;
          }
          const cites = (m.citations || [])
            .map((c) => `<a class="cite" href="${escapeHtml(c.url)}" target="_blank" rel="noopener">${escapeHtml(c.title || c.url)}</a>`)
            .join("");
          const notes = (m.usedNotes || [])
            .map((n) => `<span class="noteref">参考笔记 · ${escapeHtml(n.date)}</span>`)
            .join("");
          return `<div class="bubble bot">
            <div class="btext">${escapeHtml(m.content || "")}</div>
            ${notes ? `<div class="metarefs">${notes}</div>` : ""}
            ${cites ? `<div class="metarefs">${cites}</div>` : ""}
          </div>`;
        })
        .join("")
    : `<div class="askempty">
        <p class="hello">想问这一周的事，<br>或聊聊最近的感受。</p>
        <p class="lead">会结合当前孕周和你的笔记来回答。</p>
        <section class="card ask">
          <div class="ch"><span class="cl">可以这样问</span></div>
          <button type="button" class="q" data-action="ask-suggest" data-text="本周要注意什么"><span><span class="t">本周要注意什么</span><span class="s">按当前孕周说明</span></span><span class="chev">›</span></button>
          <button type="button" class="q" data-action="ask-suggest" data-text="看看我最近的笔记"><span><span class="t">看看我最近的笔记</span><span class="s">结合你记下的感受</span></span><span class="chev">›</span></button>
          <button type="button" class="q" data-action="ask-suggest" data-text="这周有哪些要做的事"><span><span class="t">这周有哪些要做的事</span><span class="s">对照本周要做</span></span><span class="chev">›</span></button>
        </section>
        <p class="note">只给出一般说明，不能替代医生。</p>
      </div>`;

  const busy = state.chatBusy;
  return `
  <main class="content assistant">
    <div class="barrow">
      <h1 class="lt tight">助手</h1>
      <button type="button" class="gear" data-go="agent-settings">设置</button>
    </div>
    <div class="chatscroll" id="chatscroll">${bubbles}${busy ? '<div class="bubble bot"><div class="btext muted">正在思考…</div></div>' : ""}</div>
    <form class="composer" data-action="chat-send">
      <input type="text" name="chat-input" placeholder="问问本周或你的笔记" autocomplete="off" ${busy ? "disabled" : ""} />
      <button type="submit" class="sendbtn" aria-label="发送" ${busy ? "disabled" : ""}>${ICONS.send}</button>
    </form>
  </main>`;
}

export function renderAgentSettings(state) {
  const a = state.agent || {};
  const provider = a.provider === "opencode-go" ? "opencode-go" : "openai";
  const key = provider === "opencode-go" ? a.opencodeGoApiKey : a.openaiApiKey;
  const model = findCachedModel(a);
  const efforts = model?.supportsThinking ? model.efforts || [] : [];
  const modelLabel = model ? model.name : a.modelId ? a.modelId : "未选择";
  return `
  <header class="topbar">
    <button type="button" class="iconbtn" data-go="assistant">${ICONS.back}</button>
    <span class="toptitle">助手设置</span>
  </header>
  <main class="content settings">
    <section class="card">
      <div class="ch"><span class="cl">服务商</span></div>
      <div class="seg">
        <button type="button" class="segbtn ${provider === "openai" ? "on" : ""}" data-action="agent-provider" data-provider="openai">OpenAI</button>
        <button type="button" class="segbtn ${provider === "opencode-go" ? "on" : ""}" data-action="agent-provider" data-provider="opencode-go">OpenCode Go</button>
      </div>
      <label class="keyfield"><span class="fk">API key</span>
        <input type="password" name="agent-key" value="${escapeHtml(key || "")}" placeholder="只存在这台手机" autocomplete="off" />
      </label>
      <button type="button" class="btn primary fetchbtn" data-action="fetch-models" ${state.modelsBusy ? "disabled" : ""}>${state.modelsBusy ? "拉取中…" : "拉取模型"}</button>
      ${state.modelsError ? `<p class="err">${escapeHtml(state.modelsError)}</p>` : ""}
      <p class="fine left">接口地址已内置。key 不会上传到我们的服务器。</p>
    </section>
    <section class="card">
      <div class="ch"><span class="cl">模型</span><span class="cr">${escapeHtml(modelLabel)}</span></div>
      <button type="button" class="rowbtn" data-go="model-picker">选择模型${ICONS.chevRight}</button>
    </section>
    ${
      efforts.length
        ? `<section class="card">
      <div class="ch"><span class="cl">思考强度</span><span class="cr">仅显示该模型支持的档位</span></div>
      <div class="chips">
        ${efforts
          .map(
            (e) =>
              `<button type="button" class="chip ${a.reasoningEffort === e ? "on" : ""}" data-action="agent-effort" data-effort="${escapeHtml(e)}">${escapeHtml(EFFORT_LABELS[e] || e)}</button>`
          )
          .join("")}
      </div>
    </section>`
        : ""
    }
    <section class="card">
      <div class="ch"><span class="cl">联网搜索</span><span class="tag">Tavily</span></div>
      <label class="keyfield"><span class="fk">Tavily API key</span>
        <input type="password" name="tavily-key" value="${escapeHtml(a.tavilyApiKey || "")}" placeholder="可选" autocomplete="off" />
      </label>
      <p class="fine left">不填也可以对话和生成本周提示，只是不能联网搜索。每月免费额度以 Tavily 当时的说明为准。</p>
    </section>
  </main>`;
}

export function renderModelPicker(state) {
  const list = Array.isArray(state.agent?.modelsCache) ? state.agent.modelsCache : [];
  const items = list.length
    ? list
        .map((m) => {
          const on = state.agent.modelId === m.id;
          const tags = [];
          if (m.supportsThinking) tags.push("支持思考强度");
          else tags.push("不支持选择思考强度");
          if (m.supportsVision) tags.push("可看图");
          return `<button type="button" class="modelrow ${on ? "on" : ""}" data-action="pick-model" data-id="${escapeHtml(m.id)}">
            <div>
              <div class="mtitle">${escapeHtml(m.name)}</div>
              <div class="msub">${escapeHtml(tags.join(" · "))}</div>
            </div>
            ${on ? '<span class="check">✓</span>' : ""}
          </button>`;
        })
        .join("")
    : `<p class="empty">还没有模型列表。请先填写 API key 并拉取模型。</p>`;
  return `
  <header class="topbar">
    <button type="button" class="iconbtn" data-go="agent-settings">${ICONS.back}</button>
    <span class="toptitle">选择模型</span>
  </header>
  <main class="content settings">
    <section class="card modellist">${items}</section>
  </main>`;
}

export { PROVIDERS, maskKey };
