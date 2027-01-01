import { ICONS } from "./icons.js";
import {
  computeGestation,
  weekDateRange,
  formatCNDate,
  formatCNRange,
  formatCNMonthDay,
  formatWeekdayCN,
  formatYMD,
  eddFromLmp,
  lmpFromEdd,
} from "./gestation.js";
import { getWeekContent, URGENT_ITEMS, SOURCE_LINKS } from "./data.js";
import { getGrowth, getDiet } from "./growth-diet.js";
import { getSymptoms, getSymptom } from "./symptoms.js";
import { loadState, saveState, defaultReminders, defaultAgent, uid } from "./storage.js";
import { deleteNoteImage, pickNoteImage } from "./native.js";
import { generateWeekTip, runAssistantChat, fetchModels, hasModelKey, notesFingerprint } from "./agent.js";
import {
  renderTipCard,
  renderRecentNotesCard,
  renderNotesPage,
  renderNoteEdit,
  renderAssistant,
  renderAgentSettings,
  renderModelPicker,
} from "./assistant-ui.js";
import {
  notificationSupported,
  ensurePermission,
  showLocalNotification,
  buildDueReminders,
  scheduleNativeReminders,
  loadFired,
  markFired,
} from "./reminders.js";
import {
  updateSupported,
  readUpdateState,
  startUpdateCheck,
  startUpdateDownload,
  updateActionable,
} from "./update.js";

const app = document.getElementById("app");

const state = {
  setup: null,
  appointments: [],
  reminders: defaultReminders(),
  route: { name: "home", params: {} },
  setupMode: "lmp",
  setupLmp: "",
  setupEdd: "",
  toast: null,
  editingId: null,
  form: { date: "", time: "10:00", note: "" },
  confirmDelete: false,
  update: null,
  notes: [],
  agent: defaultAgent(),
  tipCache: null,
  tipBusy: false,
  chat: [],
  chatBusy: false,
  noteForm: null,
  modelsBusy: false,
  modelsError: null,
};

function hydrate() {
  const saved = loadState();
  if (saved) {
    state.setup = saved.setup;
    state.appointments = saved.appointments;
    state.reminders = saved.reminders;
    state.notes = saved.notes || [];
    state.agent = { ...defaultAgent(), ...(saved.agent || {}) };
    state.tipCache = saved.tipCache || null;
    state.chat = saved.chat || [];
    if (saved.setup) {
      state.setupMode = saved.setup.mode || "lmp";
      state.setupLmp = saved.setup.lmp || "";
      state.setupEdd = saved.setup.edd || "";
    }
  }
}

function persist() {
  saveState({
    setup: state.setup,
    appointments: state.appointments,
    reminders: state.reminders,
    notes: state.notes,
    agent: state.agent,
    tipCache: state.tipCache,
    chat: state.chat,
  });
  try {
    scheduleNativeReminders({
      setup: state.setup,
      appointments: state.appointments,
      reminders: state.reminders,
      gestation: gestation(),
    });
  } catch (_) {}
}

function today() {
  return new Date();
}

function gestation(todayDate = today()) {
  if (!state.setup) return null;
  return computeGestation({
    lmp: state.setup.lmp,
    edd: state.setup.edd,
    today: todayDate,
  });
}

function navigate(name, params = {}) {
  state.route = { name, params };
  state.confirmDelete = false;
  render();
  app.querySelector(".content")?.scrollTo(0, 0);
}

function handleAndroidBack() {
  if (state.confirmDelete) {
    const cancel = app.querySelector('.confirm [data-action="cancel-delete"]');
    if (cancel) cancel.click();
    else {
      state.confirmDelete = false;
      render();
    }
    return true;
  }

  const name = state.route.name;
  if (["home", "appointments", "assistant", "reminders", "setup"].includes(name)) {
    return false;
  }

  // The system back key uses the same control as the page's back or close button.
  const button = app.querySelector(".topbar [data-go]");
  if (button) {
    button.click();
    return true;
  }
  if (name === "setup-edit") {
    navigate("reminders");
    return true;
  }
  if (name === "browse") {
    const current = app.querySelector(".browse .step.back");
    if (current) current.click();
    else navigate("home");
    return true;
  }
  navigate(state.setup ? "home" : "setup");
  return true;
}
window.handleAndroidBack = handleAndroidBack;

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function navBar(active) {
  return `<nav class="nav">
    <button type="button" class="navitem ${active === "home" ? "on" : ""}" data-go="home">
      <span class="navind">${ICONS.navHome}</span><span>本周</span>
    </button>
    <button type="button" class="navitem ${active === "appointments" ? "on" : ""}" data-go="appointments">
      <span class="navind">${ICONS.navAppt}</span><span>产检</span>
    </button>
    <button type="button" class="navitem ${active === "assistant" ? "on" : ""}" data-go="assistant">
      <span class="navind">${ICONS.navAssistant}</span><span>助手</span>
    </button>
    <button type="button" class="navitem ${active === "reminders" ? "on" : ""}" data-go="reminders">
      <span class="navind">${ICONS.navRemind}${updateDot()}</span><span>提醒</span>
    </button>
  </nav>`;
}

function topBack(go, close = false, week = null) {
  return `<header class="topbar">
    <button type="button" class="iconbtn ${close ? "close" : ""}" data-go="${escapeHtml(go)}" ${week != null ? 'data-week="' + escapeHtml(week) + '"' : ""}>${close ? ICONS.close : ICONS.back}</button>
  </header>`;
}

function nextAppointment(now = today()) {
  const list = [...state.appointments].sort((a, b) =>
    (a.date + "T" + (a.time || "00:00")).localeCompare(b.date + "T" + (b.time || "00:00"))
  );
  const nowMs = now.getTime();
  return list.find((a) => {
    const [y, m, d] = a.date.split("-").map(Number);
    const [hh, mm] = (a.time || "23:59").split(":").map(Number);
    return new Date(y, m - 1, d, hh, mm).getTime() >= nowMs;
  });
}

function splitAppointments(now = today()) {
  const upcoming = [];
  const past = [];
  const nowMs = now.getTime();
  for (const a of state.appointments) {
    const [y, m, d] = a.date.split("-").map(Number);
    const [hh, mm] = (a.time || "00:00").split(":").map(Number);
    const t = new Date(y, m - 1, d, hh, mm).getTime();
    if (t >= nowMs) upcoming.push(a);
    else past.push(a);
  }
  upcoming.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  past.sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  return { upcoming, past };
}

function todoIcon(kind) {
  const map = {
    check: ICONS.ticonCheck,
    clip: ICONS.ticonClip,
    appt: ICONS.ticonAppt,
    scan: ICONS.ticonScan,
    pill: ICONS.ticonPill,
    book: ICONS.ticonBook,
    move: ICONS.ticonMove,
    vaccine: ICONS.ticonVaccine,
    prepare: ICONS.ticonPrepare,
  };
  const color = {
    check: "c-todo",
    clip: "c-todo",
    appt: "c-appt",
    scan: "c-growth",
    pill: "c-diet",
    book: "c-week",
    move: "c-baby",
    vaccine: "c-mom",
    prepare: "c-symptom",
  }[kind] || "c-todo";
  const svg = map[kind] || ICONS.ticonCheck;
  return svg.replace('class="icon ticon"', 'class="icon ticon ' + color + '"');
}

function appointmentsForWeek(week) {
  if (!state.setup || !state.setup.lmp) return [];
  const range = weekDateRange(state.setup.lmp, week);
  const start = formatYMD(range.start);
  const end = formatYMD(range.end);
  return [...state.appointments]
    .filter((a) => a.date >= start && a.date <= end)
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.time || "").localeCompare(String(b.time || "")));
}

function todosForWeek(week) {
  const content = getWeekContent(week);
  const base = content?.todos ? [...content.todos] : [];
  const appts = appointmentsForWeek(week).map((a) => {
    const [y, m, d] = a.date.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return {
      id: "user-appt-" + a.id,
      title: "已安排产检：" + formatCNDate(dt, { withYear: false }) + " " + (a.time || ""),
      summary: a.note ? a.note : "你手动设置的产检时间",
      icon: "appt",
      appointmentId: a.id,
      sourceDetail: "这是你在应用里手动设置的产检。改期或删除请打开这条。后面的产检不会自动顺延。",
      sources: [],
    };
  });
  return appts.concat(base);
}


const CALENDAR_ICON = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>`;
const CLOCK_ICON = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`;

function cnDateLabel(ymd) {
  if (!ymd) return "请选择日期";
  const [y, m, d] = ymd.split("-").map(Number);
  if (!y || !m || !d) return "请选择日期";
  return formatCNDate(new Date(y, m - 1, d));
}

function time24(value) {
  const m = String(value || "").match(/^(\d{1,2}):(\d{2})/);
  if (!m) return "";
  return String(m[1]).padStart(2, "0") + ":" + m[2];
}

function dateField(name, value) {
  const empty = !value;
  return `<span class="fv picker ${empty ? "ph" : ""}">
    <span class="picktext">${escapeHtml(cnDateLabel(value))}</span>
    ${CALENDAR_ICON}
    <input type="date" name="${name}" value="${escapeHtml(value || "")}" aria-label="选择日期" />
  </span>`;
}

function timeField(name, value) {
  return `<span class="fv picker">
    <span class="picktext">${escapeHtml(time24(value))}</span>
    ${CLOCK_ICON}
    <input type="time" name="${name}" value="${escapeHtml(value || "")}" aria-label="选择时间" />
  </span>`;
}

function timeChip(name, value) {
  return `<span class="timechip timefield">
    <span class="picktext">${escapeHtml(time24(value))}</span>
    <input type="time" name="${name}" value="${escapeHtml(value || "")}" aria-label="修改提醒时间" />
  </span>`;
}

function sourceLinks(item) {
  const keys = item.sources && item.sources.length ? item.sources : [item.source];
  return [...new Set(keys)].map((k) => sourceLink(k)).join("");
}


function growthSection(week) {
  const g = getGrowth(week);
  let body = "";
  if (!g || !g.available) {
    body = '<p class="empty">暂无该周发育数据</p>';
  } else {
    const cells = [];
    if (g.size) {
      cells.push('<div class="gcell"><span class="gk">大小对照</span><span class="gv">' + escapeHtml(g.size) + '</span></div>');
    }
    if (g.length) {
      const measure = g.length.label && g.length.label !== "身长" ? g.length.label : "身长";
      cells.push('<div class="gcell"><span class="gk">' + escapeHtml(measure) + '</span><span class="gv">约 ' + escapeHtml(g.length.value) + ' ' + escapeHtml(g.length.unit) + '</span></div>');
    }
    if (g.weight) {
      cells.push('<div class="gcell"><span class="gk">体重</span><span class="gv">约 ' + escapeHtml(g.weight.value) + ' ' + escapeHtml(g.weight.unit) + '</span></div>');
    }
    body = '<div class="growdata compact">' + cells.join("") + '</div>';
  }
  return '<div class="chg growthsec">' +
    '<div class="ch"><span class="cl c-growth">' + ICONS.growth + '发育数据</span><span class="cr">仅供参考</span></div>' +
    body +
    '</div>';
}

function dietCard(week) {
  const d = getDiet(week);
  if (!d) return "";
  return '<section class="card dietcard">' +
    '<div class="ch"><span class="cl c-diet">' + ICONS.diet + '饮食建议</span><span class="cr">' + escapeHtml(d.label) + '</span></div>' +
    '<ul class="dietlist">' + d.items.map((it) => '<li>' + escapeHtml(it.text) + '</li>').join("") + '</ul>' +
    '<p class="gnote ref">一般饮食建议，不替代医生或营养指导。</p>' +
    '</section>';
}

function growthSourceCard(week) {
  const g = getGrowth(week);
  if (!g) return "";
  const summary = g.available
    ? [g.size, g.length ? g.length.label + '约 ' + g.length.value + ' ' + g.length.unit : '', g.weight ? '体重约 ' + g.weight.value + ' ' + g.weight.unit : ''].filter(Boolean).join('，')
    : '暂无该周发育数据';
  return '<section class="card">' +
    '<div class="ch"><span class="cl c-growth">' + ICONS.growth + '发育数据</span></div>' +
    '<article class="sitem"><h2>' + escapeHtml(summary) + '</h2><p>' + escapeHtml(g.sourceDetail) + '</p>' + sourceLinks(g) + '</article>' +
    '</section>';
}

function dietSourceCard(week) {
  const d = getDiet(week);
  if (!d) return "";
  return '<section class="card">' +
    '<div class="ch"><span class="cl c-diet">' + ICONS.diet + '饮食建议</span><span class="cr">' + escapeHtml(d.range) + '</span></div>' +
    d.items.map((it) => '<article class="sitem"><h2>' + escapeHtml(it.text) + '</h2><p>' + escapeHtml(it.detail) + '</p>' + sourceLinks(it) + '</article>').join("") +
    '</section>';
}

function symptomsCard(week, from) {
  const s = getSymptoms(week);
  if (!s || !s.items.length) return "";
  const fromAttr = from ? ' data-from="' + escapeHtml(from) + '"' : "";
  return '<section class="card symptomcard">' +
    '<div class="ch"><span class="cl c-symptom">' + ICONS.symptom + '常见不适</span><span class="cr">' + escapeHtml(s.label) + '</span></div>' +
    '<ul class="symlist">' +
    s.items.map((it) =>
      '<li><a href="#" data-go="symptom" data-id="' + escapeHtml(it.id) + '" data-week="' + escapeHtml(week) + '"' + fromAttr + '>' +
      '<span>' + escapeHtml(it.name) + '</span>' + ICONS.chevRight +
      '</a></li>'
    ).join("") +
    '</ul>' +
    '<p class="gnote ref">一般生活护理建议，不替代医生诊断。</p>' +
    '</section>';
}

function symptomSourceCard(week) {
  const s = getSymptoms(week);
  if (!s || !s.items.length) return "";
  return '<section class="card">' +
    '<div class="ch"><span class="cl c-symptom">' + ICONS.symptom + '常见不适</span><span class="cr">' + escapeHtml(s.range) + '</span></div>' +
    s.items.map((it) =>
      '<article class="sitem"><h2>' + escapeHtml(it.name) + '</h2><p>' + escapeHtml(it.detail) + '</p>' + sourceLinks(it) + '</article>'
    ).join("") +
    '</section>';
}

function renderTodoList(todos, from, week) {
  if (!todos || !todos.length) {
    return `<p class="empty">暂无该周说明</p>`;
  }
  return `<ul class="tl">${todos
    .map((t) => {
      const isAppt = Boolean(t.appointmentId);
      const go = isAppt ? "edit-appointment" : "sources-todo";
      const extra = isAppt
        ? ` data-id="${escapeHtml(t.appointmentId)}"`
        : ` data-id="${escapeHtml(t.id ?? "")}" data-week="${week}" data-from="${from}"`;
      const summary = t.summary
        ? `<span class="tsum">${escapeHtml(t.summary)}</span>`
        : "";
      return `<li><a href="#" data-go="${go}"${extra}>
      ${todoIcon(t.icon)}
      <span class="ttext"><span class="ttitle">${escapeHtml(t.title)}</span>${summary}</span>
      ${ICONS.chevRight}
    </a></li>`;
    })
    .join("")}</ul>`;
}

function renderHome() {
  const g = gestation();
  const week = g.weeks;
  const content = getWeekContent(week);
  const next = nextAppointment();
  let nextCard = "";
  if (next) {
    const [y, m, d] = next.date.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    nextCard = `<a class="card" href="#" data-go="edit-appointment" data-id="${escapeHtml(next.id)}">
      <div class="ch">
        <span class="cl c-appt">${ICONS.appt}下一次产检</span>
        <span class="cr">${formatCNDate(dt, { withYear: false })}${ICONS.chevRight}</span>
      </div>
      <div class="ap-main"><span class="ap-date">${formatWeekdayCN(dt)} ${escapeHtml(next.time || "")}</span></div>
      ${next.note ? `<div class="ap-note">${escapeHtml(next.note)}</div>` : ""}
    </a>`;
  }

  let changesCard = "";
  if (content && !content.combined) {
    const momHtml = content.mom.lines
      .map((l) => {
        if (l.includes("请立即联系产科")) {
          const head = l.replace("请立即联系产科。", "").replace(/，$/, "，");
          return "<p>" + escapeHtml(head) + "<br>请立即联系产科。</p>";
        }
        return "<p>" + escapeHtml(l) + "</p>";
      })
      .join("");
    changesCard = `<section class="card changes">
      <div class="chg">
        <div class="ch"><span class="cl c-baby">${ICONS.baby}宝宝变化</span></div>
        <div class="nb">${content.baby.lines.map((l) => "<p>" + escapeHtml(l) + "</p>").join("")}</div>
      </div>
      ${growthSection(week)}
      <div class="chg">
        <div class="ch"><span class="cl c-mom">${ICONS.mom}妈妈变化</span></div>
        <div class="nb">${momHtml}</div>
      </div>
    </section>`;
  } else if (content && content.combined) {
    changesCard = `<section class="card">
      <div class="ch"><span class="cl c-baby">${ICONS.baby}<span class="c-baby">宝宝变化</span> <span class="c-sep">·</span> <span class="c-mom">妈妈变化</span></span></div>
      <div class="nb">
        ${content.combined.lines.map((l) => "<p>" + escapeHtml(l) + "</p>").join("")}
        ${
          content.combined.pending
            ? `<p class="pending"><span class="ptag">待确认</span>${escapeHtml(content.combined.pending)}</p>`
            : ""
        }
      </div>
      ${growthSection(week)}
    </section>`;
  } else {
    changesCard = `<section class="card">
      <div class="ch"><span class="cl c-baby">${ICONS.baby}宝宝变化 · 妈妈变化</span></div>
      <p class="empty">暂无该周说明</p>
    </section>`;
  }

  const todos = todosForWeek(week);
  const todoLabel = "本周要做";

  return `
  <main class="content home">
    <h1 class="lt">本周</h1>
    <section class="card wkcard">
      <div class="ch">
        <span class="cl c-week">${ICONS.week}当前孕周</span>
        <span class="steps">
          <button type="button" class="step" data-go="browse" data-week="${week - 1}">${ICONS.chevLeft}上一周</button>
          <button type="button" class="step" data-go="browse" data-week="${week + 1}">下一周${ICONS.chevRight}</button>
        </span>
      </div>
      <div class="metric wkmetric">
        <div class="wktext">
          <div class="wkline">
            <span class="m-pre">孕</span><span class="m-num">${g.weeks}</span><span class="m-unit">周</span>
            <span class="m-days"><span class="m-plus">+</span><span class="m-dnum">${g.days}</span><span class="m-dunit">天</span></span>
          </div>
          <span class="duein">距离预产期还有 <b>${g.daysUntilEdd}</b> 天</span>
        </div>
        ${ICONS.babyart}
      </div>
      <div class="cfoot"><span>预产期　<b>${formatCNDate(g.edd)}</b></span><span>今天 ${formatCNDate(today(), { withYear: false })}</span></div>
    </section>
    ${nextCard}
    ${renderTipCard(state, state.tipBusy)}
    ${renderRecentNotesCard(state.notes)}
    <section class="card">
      <div class="ch">
        <span class="cl c-todo">${ICONS.todo}${todoLabel}</span>
        <span class="cr">${todos.length} 项</span>
      </div>
      ${todos.length ? renderTodoList(todos, "home", week) : '<p class="empty">暂无该周说明</p>'}
    </section>
    ${changesCard}
    ${dietCard(week)}
    ${symptomsCard(week, "home")}
    <a class="card urow" href="#" data-go="urgent">
      <span class="cl warn c-urgent">${ICONS.urgent}需要尽快就医的情况</span>
      ${ICONS.chevRight}
    </a>
    <div class="metaline">
      <span>一般提醒，不能替代医嘱</span>
      <a href="#" data-go="sources-home">来源</a>
    </div>
  </main>
  ${navBar("home")}`;
}

function renderBrowse() {
  const g = gestation();
  let week = Number(state.route.params.week);
  if (!Number.isFinite(week)) week = g.weeks;
  week = Math.max(0, Math.min(42, week));
  const range = weekDateRange(g.lmp, week);
  const content = getWeekContent(week);
  const isCurrent = week === g.weeks;

  let changesCard = "";
  if (content && content.combined) {
    changesCard = `<section class="card">
      <div class="ch"><span class="cl c-baby">${ICONS.baby}<span class="c-baby">宝宝变化</span> <span class="c-sep">·</span> <span class="c-mom">妈妈变化</span></span></div>
      <div class="nb">
        ${content.combined.lines.map((l) => "<p>" + escapeHtml(l) + "</p>").join("")}
        ${
          content.combined.pending
            ? `<p class="pending"><span class="ptag">待确认</span>${escapeHtml(content.combined.pending)}</p>`
            : ""
        }
      </div>
      ${growthSection(week)}
    </section>`;
  } else if (content && !content.combined) {
    changesCard = `<section class="card changes">
      <div class="chg">
        <div class="ch"><span class="cl c-baby">${ICONS.baby}宝宝变化</span></div>
        <div class="nb">${content.baby.lines.map((l) => "<p>" + escapeHtml(l) + "</p>").join("")}</div>
      </div>
      ${growthSection(week)}
      <div class="chg">
        <div class="ch"><span class="cl c-mom">${ICONS.mom}妈妈变化</span></div>
        <div class="nb">${content.mom.lines.map((l) => "<p>" + escapeHtml(l) + "</p>").join("")}</div>
      </div>
    </section>`;
  } else {
    changesCard = `<section class="card">
      <div class="ch"><span class="cl c-baby">${ICONS.baby}<span class="c-baby">宝宝变化</span> <span class="c-sep">·</span> <span class="c-mom">妈妈变化</span></span></div>
      <p class="empty">暂无该周说明</p>
    </section>`;
  }

  const todos = todosForWeek(week);

  return `
  <main class="content home browse">
    <h1 class="lt">孕周</h1>
    <section class="card wkcard">
      <div class="ch">
        <span class="cl c-week">${ICONS.week}浏览孕周</span>
      </div>
      <div class="metric wkmetric">
        <div class="wktext">
          <div class="wkline"><span class="m-pre">孕</span><span class="m-num">${week}</span><span class="m-unit">周</span></div>
        </div>
        ${ICONS.babyart}
      </div>
      <div class="cfoot"><span>${formatCNRange(range.start, range.end)}</span></div>
      <div class="weeknav">
        <span class="steps" style="width:100%;justify-content:space-between">
          <button type="button" class="step" data-go="browse" data-week="${week - 1}">${ICONS.chevLeft}上一周</button>
          <button type="button" class="step back" data-go="home">回到当前孕周</button>
          <button type="button" class="step" data-go="browse" data-week="${week + 1}">下一周${ICONS.chevRight}</button>
        </span>
      </div>
    </section>
    <section class="card">
      <div class="ch">
        <span class="cl c-todo">${ICONS.todo}该周要做</span>
        <span class="cr">${todos.length} 项</span>
      </div>
      ${todos.length ? renderTodoList(todos, "browse", week) : '<p class="empty">暂无该周说明</p>'}
    </section>
    ${changesCard}
    ${dietCard(week)}
    ${symptomsCard(week, "browse")}
    <a class="card urow" href="#" data-go="urgent">
      <span class="cl warn c-urgent">${ICONS.urgent}需要尽快就医的情况</span>
      ${ICONS.chevRight}
    </a>
    <div class="metaline">
      <span>一般提醒，不能替代医嘱</span>
      <a href="#" data-go="sources-other" data-week="${week}">来源</a>
    </div>
  </main>
  ${navBar("home")}`;
}

function renderUrgent() {
  return `
  ${topBack(state.route.params.from || "home", false, state.route.params.from === "browse" ? state.route.params.week : null)}
  <main class="content urgentpage">
    <h1 class="lt">需要尽快就医的情况</h1>
    <section class="card callout">${ICONS.callout}<span>如情况危急，请立即拨打 120<br>或前往急诊。</span></section>
    <section class="card">
      <div class="ch"><span class="cl warn c-urgent">${ICONS.urgent}出现以下情况时</span></div>
      <ul class="ul">
        ${URGENT_ITEMS.map((it) => `<li><h2>${escapeHtml(it.title)}</h2><p>${escapeHtml(it.detail)}</p></li>`).join("")}
      </ul>
    </section>
    <p class="fine left">此清单未列出所有异常情况，如有不适请联系医生。</p>
    <div class="metaline">
      <span>一般提醒，不能替代医嘱</span>
      <a href="#" data-go="sources-urgent">来源</a>
    </div>
  </main>`;
}

function apptCard(a, { past = false, next = false } = {}) {
  const [y, m, d] = a.date.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const md = formatCNMonthDay(dt);
  return `<a class="card acard ${past ? "past" : ""} ${next ? "next" : ""}" href="#" data-go="edit-appointment" data-id="${escapeHtml(a.id)}">
    <span class="adate"><span>${md.month}</span><b>${md.day}</b></span>
    <span class="atext">
      <span class="atitle">${escapeHtml(a.note || "产检")}</span>
      <span class="ameta">${formatWeekdayCN(dt)} ${escapeHtml(a.time || "")}</span>
    </span>
    ${ICONS.chevRight}
  </a>`;
}

function renderAppointments() {
  const { upcoming, past } = splitAppointments();
  return `
  <main class="content apptspage">
    <h1 class="lt">产检</h1>
    <h2 class="gh gh-appt c-appt">${ICONS.ghAppt}即将到来</h2>
    ${
      upcoming.length
        ? upcoming.map((a, i) => apptCard(a, { next: i === 0 })).join("")
        : '<p class="empty">暂无即将到来的产检</p>'
    }
    <h2 class="gh">已过时间</h2>
    ${past.length ? past.map((a) => apptCard(a, { past: true })).join("") : '<p class="empty">暂无已过产检</p>'}
  </main>
  <button type="button" class="fab" data-go="add-appointment">${ICONS.plus}添加产检</button>
  ${navBar("appointments")}`;
}

function reminderPreviewText(dateStr, timeStr) {
  const g = state.reminders;
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const eve = new Date(y, m - 1, d - 1);
  const [hh, mm] = (timeStr || "09:00").split(":").map(Number);
  const apDt = new Date(y, m - 1, d, hh, mm);
  const dayParts = (g.apptDayTime || "07:30").split(":").map(Number);
  const dayFire = new Date(y, m - 1, d, dayParts[0], dayParts[1]);
  const skipDay = apDt <= dayFire;
  if (skipDay || !g.apptDayEnabled) {
    return `保存后，将在 ${formatCNDate(eve, { withYear: false })} ${g.apptEveTime || "20:00"} 提醒。`;
  }
  return `保存后，将在 ${formatCNDate(eve, { withYear: false })} ${g.apptEveTime || "20:00"} 和 ${formatCNDate(dt, { withYear: false })} ${g.apptDayTime || "07:30"} 提醒。`;
}

function renderApptForm(mode) {
  const f = state.form;
  const title = mode === "add" ? "添加产检" : "编辑产检";
  const saveLabel = mode === "add" ? "保存产检" : "保存修改";
  const notePh = mode === "add";
  const preview =
    f.date && (state.reminders.apptEveEnabled || state.reminders.apptDayEnabled)
      ? reminderPreviewText(f.date, f.time)
      : "保存后，将在前一天 20:00 和当天 07:30 提醒。";

  return `
  ${topBack("appointments", true)}
  <main class="content formpage">
    <h1 class="lt">${title}</h1>
    <div class="card form">
      <label class="frow"><span class="fk">产检日期</span>
        ${dateField("date", f.date)}
      </label>
      <label class="frow"><span class="fk">产检时间</span>
        ${timeField("time", f.time)}
      </label>
      <label class="frow"><span class="fk">备注（选填）</span>
        <input type="text" name="note" value="${escapeHtml(f.note)}" placeholder="例如：第五次产检或检查项目" />
      </label>
    </div>
    <section class="card">
      <div class="ch"><span class="cl c-appt">${ICONS.appt}产检提醒</span></div>
      <div class="remindnote"><span>${escapeHtml(preview)}</span></div>
    </section>
    <div class="formfoot">
      <button type="button" class="btn primary big" data-action="save-appointment">${saveLabel}</button>
      ${
        mode === "edit"
          ? '<button type="button" class="btn text danger" data-action="ask-delete">删除产检</button>'
          : ""
      }
    </div>
  </main>
  ${
    state.confirmDelete
      ? `<div class="confirm"><div class="dialog">
          <h2>删除这次产检？</h2>
          <p>对应的提醒也会一并取消。</p>
          <div class="dactions">
            <button type="button" class="btn text cancel" data-action="cancel-delete">取消</button>
            <button type="button" class="btn text danger" data-action="confirm-delete">删除</button>
          </div>
        </div></div>`
      : ""
  }`;
}

function renderSetup() {
  const mode = state.setupMode;
  const lmp = state.setupLmp;
  const edd = state.setupEdd;
  let preview = null;
  if (mode === "lmp" && lmp) {
    preview = computeGestation({ lmp, today: today() });
  } else if (mode === "edd" && edd) {
    preview = computeGestation({ edd, today: today() });
  }
  const canStart = !!preview && preview.totalDays >= 0;

  return `
  <main class="content setup">
    <h1 class="lt tight">设置孕周</h1>
    <p class="sub">填写末次月经或预产期中的一项。</p>
    <div class="seg">
      <button type="button" class="segbtn ${mode === "lmp" ? "on" : ""}" data-action="setup-mode" data-mode="lmp">末次月经</button>
      <button type="button" class="segbtn ${mode === "edd" ? "on" : ""}" data-action="setup-mode" data-mode="edd">预产期</button>
    </div>
    <div class="card form">
      ${
        mode === "lmp"
          ? `<label class="frow"><span class="fk">末次月经第一天</span>
              ${dateField("setup-lmp", lmp)}</label>`
          : `<label class="frow"><span class="fk">预产期</span>
              ${dateField("setup-edd", edd)}</label>`
      }
    </div>
    <p class="hint">${
      mode === "lmp" ? "预产期按末次月经第一天加 280 天计算。" : "从预产期往前推 280 天，作为孕周起算日。"
    }</p>
    ${
      preview
        ? `<section class="card wkcard">
            <div class="ch">
              <span class="cl c-week">${ICONS.week}当前孕周</span>
              <span class="cr">今天 ${formatCNDate(today(), { withYear: false })}</span>
            </div>
            <div class="metric">
              <span class="m-pre">孕</span><span class="m-num">${preview.weeks}</span><span class="m-unit">周</span>
              <span class="m-days"><span class="m-plus">+</span><span class="m-dnum">${preview.days}</span><span class="m-dunit">天</span></span>
            </div>
            <div class="cfoot"><span>${
              mode === "lmp" ? "预产期" : "孕周起算日"
            }　<b>${
              mode === "lmp" ? formatCNDate(preview.edd) : formatCNDate(preview.lmp)
            }</b></span></div>
          </section>`
        : ""
    }
    <div class="setupfoot">
      <button type="button" class="btn primary big" data-action="start" ${canStart ? "" : "disabled"} style="${canStart ? "" : "opacity:.45"}">开始使用</button>
      <p class="fine">仅提供一般提醒，不能替代医生诊断或医嘱。</p>
    </div>
  </main>`;
}

function updateDot() {
  if (!updateActionable(state.update) || state.route.name === "reminders") return "";
  return '<span class="updot" aria-label="有新版本"></span>';
}

function updateCard() {
  if (!updateSupported()) return "";
  const s = state.update || { status: "idle", currentVersion: "" };
  const cur = escapeHtml(s.currentVersion || "");
  const latest = escapeHtml(s.latestVersion || "");
  let text = "";
  let buttons = "";
  const checkBtn = '<button type="button" class="btn text upbtn" data-action="check-update">检查更新</button>';
  const installBtn = (label) => '<button type="button" class="btn primary upbtn" data-action="install-update">' + label + '</button>';
  switch (s.status) {
    case "checking":
      text = "正在检查更新…";
      break;
    case "latest":
      text = "已是最新版本。";
      buttons = checkBtn;
      break;
    case "available":
      text = "发现新版本 " + latest + "。下载后会打开系统安装界面，需要你确认安装。";
      buttons = installBtn("下载并安装");
      break;
    case "downloading":
      text = "正在下载新版本 " + latest + (s.progress >= 0 ? " · " + s.progress + "%" : "…");
      break;
    case "verifying":
      text = "正在核对安装包…";
      break;
    case "needInstallPermission":
      text = escapeHtml(s.message || "需要先允许「孕周手记」安装应用。");
      buttons = installBtn("继续安装");
      break;
    case "installerOpened":
      text = escapeHtml(s.message || "已打开系统安装界面，请在系统界面中确认安装。");
      buttons = installBtn("重新打开安装界面");
      break;
    case "error":
      text = escapeHtml(s.message || "更新失败，请稍后再试。");
      buttons = (s.latestVersion && latest !== cur ? installBtn("重新下载") : "") + checkBtn;
      break;
    case "checkFailed":
      text = escapeHtml(s.message || "暂时无法检查更新：未获取到具体原因，请稍后再试。");
      buttons = checkBtn;
      break;
    default:
      text = "打开应用时会自动检查是否有新版本。";
      buttons = checkBtn;
  }
  const highlight = s.status === "available" ? " hasupdate" : "";
  return '<section class="card updatecard' + highlight + '">' +
    '<div class="ch"><span class="cl c-update">应用更新</span><span class="cr">当前版本 ' + cur + '</span></div>' +
    '<p class="uptext">' + text + '</p>' +
    (buttons ? '<div class="upactions">' + buttons + '</div>' : "") +
    '</section>';
}

function toggleClass(on) {
  return on ? "toggle" : "toggle off";
}

function renderReminders() {
  const r = state.reminders;
  const g = gestation();
  const isAndroid = !!window.AndroidBridge;
  let perm;
  let permText;
  if (isAndroid) {
    permText = "提醒需开启手机通知权限，按手机当地时间发送。";
    perm = "default";
    try {
      if (typeof window.AndroidBridge.getNotificationPermission === "function") {
        perm = window.AndroidBridge.getNotificationPermission();
      } else if (typeof Notification !== "undefined") {
        perm = Notification.permission;
      }
    } catch (_) {}
  } else {
    perm = notificationSupported()
      ? Notification.permission
      : "unsupported";
    permText =
      "浏览器通知需要保持本页打开或允许通知权限，不能保证在后台准时推送。";
    if (perm === "granted") permText = "已允许浏览器通知。仍需在提醒时间附近打开本应用，才能尽量按时提醒；无法保证后台准时推送。";
    else if (perm === "denied") permText = "通知权限已被拒绝。可在浏览器设置中开启，或到点打开本应用查看。无法做系统级后台推送。";
    else if (perm === "unsupported") permText = "当前环境不支持浏览器通知。请到点打开本应用查看提醒。";
  }

  return `
  <main class="content remindpage">
    <h1 class="lt">提醒</h1>
    <section class="card">
      <div class="ch"><span class="cl c-week">${ICONS.week}每周提醒</span></div>
      <div class="grow">
        <span class="gtext"><span class="gtitle">提醒本周要点</span></span>
        <button type="button" class="${toggleClass(r.weeklyEnabled)}" data-action="toggle" data-key="weeklyEnabled"><span></span></button>
      </div>
      <div class="grow">
        <span class="gtext">
          <span class="gtitle">提醒时间</span>
          <span class="gmeta">每进入新的一周发送一次。</span>
        </span>
        ${timeChip("weeklyTime", r.weeklyTime)}
      </div>
    </section>
    <section class="card">
      <div class="ch"><span class="cl c-appt">${ICONS.appt}产检提醒</span></div>
      <div class="grow">
        <span class="gtext"><span class="gtitle">前一天晚上</span></span>
        ${timeChip("apptEveTime", r.apptEveTime)}
        <button type="button" class="${toggleClass(r.apptEveEnabled)}" data-action="toggle" data-key="apptEveEnabled"><span></span></button>
      </div>
      <div class="grow">
        <span class="gtext"><span class="gtitle">当天早上</span></span>
        ${timeChip("apptDayTime", r.apptDayTime)}
        <button type="button" class="${toggleClass(r.apptDayEnabled)}" data-action="toggle" data-key="apptDayEnabled"><span></span></button>
      </div>
      <p class="fine left">若产检早于当天提醒时间，只在前一天晚上提醒。</p>
    </section>
    <a class="card linkcard" href="#" data-go="setup-edit">
      <span class="gtext">
        <span class="cl c-week">${ICONS.week}孕周设置</span>
        <span class="gtitle">末次月经 / 预产期</span>
        <span class="gmeta">预产期 ${g ? formatCNDate(g.edd) : "未设置"}</span>
      </span>
      ${ICONS.chevRight}
    </a>
    <p class="fine left">${escapeHtml(permText)}</p>
    ${
      perm === "default" || (isAndroid && perm === "denied")
        ? '<button type="button" class="btn text" data-action="ask-notify" style="width:100%">' +
          (isAndroid ? "开启手机通知权限" : "申请浏览器通知权限") +
          '</button>'
        : ""
    }
      ${updateCard()}
  </main>
  ${navBar("reminders")}`;
}

function sourceLink(key) {
  const s = SOURCE_LINKS[key];
  if (!s) return "";
  return `<a class="slink" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)}${ICONS.external}</a>`;
}

function renderSourcesHome() {
  const g = gestation();
  const week = g.weeks;
  const content = getWeekContent(week);
  let body = "";
  if (!content) {
    body = '<section class="card"><p class="empty">暂无该周说明与来源</p></section>';
  } else if (content.combined) {
    body = `
    <section class="card">
      <div class="ch"><span class="cl c-todo">${ICONS.todo}本周要做</span></div>
      ${content.todos
        .map(
          (t) => `<article class="sitem"><h2>${escapeHtml(t.title)}</h2><p>${escapeHtml(t.sourceDetail)}</p>${sourceLinks(t)}</article>`
        )
        .join("")}
    </section>
    <section class="card">
      <div class="ch"><span class="cl c-baby">${ICONS.baby}<span class="c-baby">宝宝变化</span> <span class="c-sep">·</span> <span class="c-mom">妈妈变化</span></span>
      </div>
      <article class="sitem"><h2>${escapeHtml(content.combined.sourceTitle)}</h2><p>${escapeHtml(content.combined.sourceDetail)}</p>${sourceLinks(content.combined)}</article>
      ${
        content.combined.pending
          ? `<article class="sitem pendingitem"><h2><span class="ptag">待确认</span>${escapeHtml(content.combined.pending)}</h2><p>${escapeHtml(content.combined.pendingDetail)}</p></article>`
          : ""
      }
    </section>`;
  } else {
    body = `
    <section class="card">
      <div class="ch"><span class="cl c-todo">${ICONS.todo}本周要做</span></div>
      ${content.todos
        .map(
          (t) => `<article class="sitem"><h2>${escapeHtml(t.title)}</h2><p>${escapeHtml(t.sourceDetail)}</p>${sourceLinks(t)}</article>`
        )
        .join("")}
    </section>
    <section class="card">
      <div class="ch"><span class="cl c-baby">${ICONS.baby}宝宝变化</span></div>
      <article class="sitem"><h2>${escapeHtml(content.baby.sourceTitle)}</h2><p>${escapeHtml(content.baby.sourceDetail)}</p>${sourceLinks(content.baby)}</article>
    </section>
    <section class="card">
      <div class="ch"><span class="cl c-mom">${ICONS.mom}妈妈变化</span></div>
      <article class="sitem"><h2>${escapeHtml(content.mom.sourceTitle)}</h2><p>${escapeHtml(content.mom.sourceDetail)}</p>${sourceLinks(content.mom)}</article>
    </section>`;
  }
  return `
  ${topBack("home")}
  <main class="content sources">
    <h1 class="lt">来源与说明</h1>
    <section class="card wkcard">
      <div class="ch"><span class="cl c-week">${ICONS.week}当前孕周</span></div>
      <div class="srcweek"><span>孕</span><b>${week}</b><span>周</span></div>
    </section>
    ${body}
    ${growthSourceCard(week)}
    ${dietSourceCard(week)}
    ${symptomSourceCard(week)}
    <p class="fine left">以上为一般健康提醒，不能替代医生诊断或医嘱。<br>具体安排请以医生建议为准。<br>产检时间表以国内来源为准；WHO 建议仅作营养等一般说明的补充，不另列其 8 次产检日程。</p>
  </main>`;
}

function renderSourcesOther() {
  const g = gestation();
  let week = Number(state.route.params.week);
  if (!Number.isFinite(week)) week = g.weeks;
  state.route.params.week = week;
  const range = weekDateRange(g.lmp, week);
  const content = getWeekContent(week);
  let body = "";
  if (!content) {
    body = '<section class="card"><p class="empty">暂无该周说明与来源</p></section>';
  } else {
    body = `
    <section class="card">
      <div class="ch"><span class="cl c-todo">${ICONS.todo}该周要做</span></div>
      ${content.todos
        .map(
          (t) => `<article class="sitem"><h2>${escapeHtml(t.title)}</h2><p>${escapeHtml(t.sourceDetail)}</p>${sourceLinks(t)}</article>`
        )
        .join("")}
    </section>`;
    if (content.combined) {
      body += `<section class="card">
        <div class="ch"><span class="cl c-baby">${ICONS.baby}<span class="c-baby">宝宝变化</span> <span class="c-sep">·</span> <span class="c-mom">妈妈变化</span></span></div>
        <article class="sitem"><h2>${escapeHtml(content.combined.sourceTitle)}</h2><p>${escapeHtml(content.combined.sourceDetail)}</p>${sourceLinks(content.combined)}</article>
        ${
          content.combined.pending
            ? `<article class="sitem pendingitem"><h2><span class="ptag">待确认</span>${escapeHtml(content.combined.pending)}</h2><p>${escapeHtml(content.combined.pendingDetail)}</p></article>`
            : ""
        }
      </section>`;
    } else {
      body += `<section class="card">
        <div class="ch"><span class="cl c-baby">${ICONS.baby}宝宝变化</span></div>
        <article class="sitem"><h2>${escapeHtml(content.baby.sourceTitle)}</h2><p>${escapeHtml(content.baby.sourceDetail)}</p>${sourceLinks(content.baby)}</article>
      </section>
      <section class="card">
        <div class="ch"><span class="cl c-mom">${ICONS.mom}妈妈变化</span></div>
        <article class="sitem"><h2>${escapeHtml(content.mom.sourceTitle)}</h2><p>${escapeHtml(content.mom.sourceDetail)}</p>${sourceLinks(content.mom)}</article>
      </section>`;
    }
  }
  return `
  <header class="topbar">
    <button type="button" class="iconbtn" data-go="browse" data-week="${week}">${ICONS.back}</button>
  </header>
  <main class="content sources">
    <h1 class="lt">来源与说明</h1>
    <section class="card wkcard">
      <div class="ch">
        <span class="cl c-week">${ICONS.week}浏览孕周</span>
        <span class="cr">${formatCNRange(range.start, range.end)}</span>
      </div>
      <div class="srcweek"><span>孕</span><b>${week}</b><span>周</span></div>
    </section>
    ${body}
    ${growthSourceCard(week)}
    ${dietSourceCard(week)}
    ${symptomSourceCard(week)}
    <p class="fine left">以上为一般健康提醒，不能替代医生诊断或医嘱。<br>具体安排请以医生建议为准。<br>产检时间表以国内来源为准；WHO 建议仅作营养等一般说明的补充，不另列其 8 次产检日程。</p>
  </main>`;
}

function renderSourcesTodo() {
  const params = state.route.params || {};
  const week = params.week;
  const validWeek = Number.isInteger(week);
  const fromBrowse = params.from === "browse";
  const back = fromBrowse
    ? topBack("browse", false, validWeek ? Math.max(0, Math.min(42, week)) : gestation().weeks)
    : topBack("home");
  const content = validWeek ? getWeekContent(week) : null;
  const item = params.id
    ? content?.todos?.find((t) => t.id === params.id && !t.appointmentId)
    : null;
  const body = item
    ? `<article class="sitem"><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.sourceDetail)}</p>${sourceLinks(item)}</article>`
    : '<p class="empty">未找到该事项的说明，请返回后重试。</p>';
  return `
  ${back}
  <main class="content sources">
    <h1 class="lt">来源与说明</h1>
    <section class="card">${body}</section>
    <p class="fine left">以上为一般健康提醒，不能替代医生诊断或医嘱。<br>具体安排请以医生建议为准。</p>
  </main>`;
}

function renderSourcesUrgent() {
  return `
  ${topBack("urgent")}
  <main class="content sources">
    <h1 class="lt">就医提示的来源</h1>
    <section class="card">
      <div class="ch"><span class="cl warn c-urgent">${ICONS.urgent}就医提示</span></div>
      ${URGENT_ITEMS.map(
        (it) => `<article class="sitem"><h2>${escapeHtml(it.title)}</h2>${sourceLink(it.source)}</article>`
      ).join("")}
    </section>
    <p class="fine left">以上为一般健康提醒，不能替代医生诊断或医嘱。<br>具体安排请以医生建议为准。<br>产检时间表以国内来源为准；WHO 建议仅作营养等一般说明的补充，不另列其 8 次产检日程。</p>
  </main>`;
}


function renderSymptomDetail() {
  const id = state.route.params.id;
  const week = Number(state.route.params.week);
  const from = state.route.params.from || "home";
  const item = getSymptom(id);
  const stage = getSymptoms(Number.isFinite(week) ? week : gestation().weeks);
  const backGo = from === "browse" ? "browse" : "home";
  const backWeek = from === "browse" && Number.isFinite(week) ? week : null;
  if (!item) {
    return `${topBack(backGo, false, backWeek)}
  <main class="content symptompage">
    <h1 class="lt">常见不适</h1>
    <section class="card"><p class="empty">未找到该症状说明</p></section>
  </main>`;
  }
  return `${topBack(backGo, false, backWeek)}
  <main class="content symptompage sources">
    <h1 class="lt">${escapeHtml(item.name)}</h1>
    <section class="card">
      <div class="ch"><span class="cl c-symptom">${ICONS.symptom}常见不适</span>
        <span class="cr">${escapeHtml(stage ? stage.label : "")}</span></div>
      <p class="stagetag">${escapeHtml(stage ? stage.range : "")}</p>
      <div class="block"><h2>常见阶段</h2><p class="when">${escapeHtml(item.when)}</p></div>
      <div class="block"><h2>可以尝试的缓解办法</h2>
        <ul class="rlist">${item.relief.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      </div>
      <div class="block"><h2>什么情况需要就医</h2>
        <ul class="klist">${item.seek.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      </div>
      <div class="block"><h2>来源说明</h2>
        <p class="when">${escapeHtml(item.detail)}</p>
        ${sourceLinks(item)}
      </div>
      <p class="gnote ref">一般生活护理建议，不能替代医生诊断或医嘱。</p>
    </section>
  </main>`;
}

function render() {
  const name = state.route.name;
  const noNav = ["setup", "setup-edit", "urgent", "add-appointment", "edit-appointment", "sources-home", "sources-other", "sources-todo", "sources-urgent", "symptom", "notes", "note-edit", "agent-settings", "model-picker"].includes(name);
  const assistantLayout = name === "assistant";
  app.classList.toggle("page-assistant", assistantLayout);
  app.classList.toggle("page-no-nav", noNav);

  let html = "";
  switch (name) {
    case "setup":
    case "setup-edit":
      html = renderSetup();
      break;
    case "home":
      html = renderHome();
      break;
    case "browse":
      html = renderBrowse();
      break;
    case "urgent":
      html = renderUrgent();
      break;
    case "appointments":
      html = renderAppointments();
      break;
    case "add-appointment":
      html = renderApptForm("add");
      break;
    case "edit-appointment":
      html = renderApptForm("edit");
      break;
    case "reminders":
      html = renderReminders();
      break;
    case "sources-home":
      html = renderSourcesHome();
      break;
    case "sources-other":
      html = renderSourcesOther();
      break;
    case "sources-todo":
      html = renderSourcesTodo();
      break;
    case "sources-urgent":
      html = renderSourcesUrgent();
      break;
    case "symptom":
      html = renderSymptomDetail();
      break;
    case "notes":
      html = renderNotesPage(state);
      break;
    case "note-edit":
      html = renderNoteEdit(state);
      break;
    case "assistant":
      html = renderAssistant(state) + navBar("assistant");
      break;
    case "agent-settings":
      html = renderAgentSettings(state);
      break;
    case "model-picker":
      html = renderModelPicker(state);
      break;
    default:
      html = renderHome();
  }
  app.innerHTML = html;
  if (name === "assistant") {
    const sc = app.querySelector("#chatscroll");
    if (sc) sc.scrollTop = sc.scrollHeight;
  }
}

function onStart() {
  let lmp = state.setupLmp;
  let edd = state.setupEdd;
  if (state.setupMode === "lmp") {
    if (!lmp) return;
    edd = formatYMD(eddFromLmp(lmp));
  } else {
    if (!edd) return;
    lmp = formatYMD(lmpFromEdd(edd));
  }
  state.setup = { mode: state.setupMode, lmp, edd };
  persist();
  if (state.route.name === "setup-edit") navigate("reminders");
  else navigate("home");
  maybeAskNotify();
}

async function maybeAskNotify() {
  // Android requests notification permission when the activity starts.
  if (window.AndroidBridge) return;
  if (!notificationSupported()) return;
  if (Notification.permission !== "default") return;
  if (state.reminders.notificationPermissionAsked) return;
  state.reminders.notificationPermissionAsked = true;
  persist();
  await ensurePermission();
  render();
}

function bind() {
  app.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go],[data-action]");
    if (!t) return;
    // The chat composer is a form marked data-action="chat-send".
    // A click on its send button matches that form, and preventDefault would cancel submit.
    if (t.tagName === "FORM") return;
    e.preventDefault();
    const go = t.getAttribute("data-go");
    const action = t.getAttribute("data-action");

    if (go === "home") navigate("home");
    else if (go === "appointments") navigate("appointments");
    else if (go === "assistant") navigate("assistant");
    else if (go === "reminders") navigate("reminders");
    else if (go === "notes") navigate("notes");
    else if (go === "note-edit") {
      const id = t.getAttribute("data-id");
      if (id) {
        const n = state.notes.find((x) => x.id === id);
        if (!n) return;
        state.noteForm = {
          id: n.id,
          date: n.date,
          text: n.text || "",
          images: (n.images || []).map((img) => ({ ...img })),
        };
      } else {
        state.noteForm = { id: null, date: formatYMD(today()), text: "", images: [] };
      }
      state.confirmDelete = false;
      navigate("note-edit");
    } else if (go === "agent-settings") {
      state.modelsError = null;
      navigate("agent-settings");
    } else if (go === "model-picker") navigate("model-picker");
    else if (go === "browse") {
      const w = t.getAttribute("data-week");
      navigate("browse", { week: w != null ? Number(w) : gestation().weeks });
    } else if (go === "urgent") {
      if (state.route.name === "sources-urgent") {
        navigate("urgent", { ...state.route.params });
      } else if (state.route.name === "browse") {
        navigate("urgent", { from: "browse", week: state.route.params.week });
      } else navigate("urgent", { from: "home" });
    } else if (go === "add-appointment") {
      const d = today();
      d.setDate(d.getDate() + 7);
      state.form = { date: formatYMD(d), time: "10:00", note: "" };
      state.editingId = null;
      navigate("add-appointment");
    } else if (go === "edit-appointment") {
      const id = t.getAttribute("data-id");
      const ap = state.appointments.find((a) => a.id === id);
      if (!ap) return;
      state.editingId = id;
      state.form = { date: ap.date, time: ap.time || "09:00", note: ap.note || "" };
      navigate("edit-appointment");
    } else if (go === "setup-edit") {
      state.setupMode = state.setup?.mode || "lmp";
      state.setupLmp = state.setup?.lmp || "";
      state.setupEdd = state.setup?.edd || "";
      navigate("setup-edit");
    } else if (go === "sources-home") navigate("sources-home");
    else if (go === "sources-other") {
      const w = t.getAttribute("data-week");
      navigate("sources-other", { week: w != null ? Number(w) : state.route.params.week });
    } else if (go === "sources-todo") {
      const w = t.getAttribute("data-week");
      navigate("sources-todo", {
        id: t.getAttribute("data-id"),
        week: w != null && w !== "" ? Number(w) : null,
        from: t.getAttribute("data-from"),
      });
    } else if (go === "sources-urgent") navigate("sources-urgent", { ...state.route.params });
    else if (go === "symptom") {
      const id = t.getAttribute("data-id");
      const w = t.getAttribute("data-week");
      const from = t.getAttribute("data-from") || (state.route.name === "browse" ? "browse" : "home");
      navigate("symptom", { id, week: w != null ? Number(w) : state.route.params.week, from });
    } else if (go === "setup") navigate("setup");

    if (action === "setup-mode") {
      state.setupMode = t.getAttribute("data-mode");
      render();
    } else if (action === "start") {
      onStart();
    } else if (action === "toggle") {
      const key = t.getAttribute("data-key");
      state.reminders[key] = !state.reminders[key];
      persist();
      render();
    } else if (action === "save-appointment") {
      if (!state.form.date || !state.form.time) return;
      if (state.editingId) {
        const ap = state.appointments.find((a) => a.id === state.editingId);
        if (ap) {
          ap.date = state.form.date;
          ap.time = state.form.time;
          ap.note = state.form.note.trim();
        }
      } else {
        state.appointments.push({
          id: uid(),
          date: state.form.date,
          time: state.form.time,
          note: state.form.note.trim(),
        });
      }
      persist();
      navigate("appointments");
    } else if (action === "ask-delete") {
      state.confirmDelete = true;
      render();
    } else if (action === "cancel-delete") {
      state.confirmDelete = false;
      render();
    } else if (action === "confirm-delete") {
      state.appointments = state.appointments.filter((a) => a.id !== state.editingId);
      state.editingId = null;
      state.confirmDelete = false;
      persist();
      navigate("appointments");
    } else if (action === "ask-suggest") {
      const text = String(t.getAttribute("data-text") || "").trim();
      if (!text || state.chatBusy) return;
      sendChat(text);
    } else if (action === "check-update") {
      startUpdateCheck();
    } else if (action === "install-update") {
      startUpdateDownload();
    } else if (action === "ask-notify") {
      if (
        window.AndroidBridge &&
        typeof window.AndroidBridge.openNotificationSettings === "function" &&
        window.AndroidBridge.getNotificationPermission() !== "granted"
      ) {
        window.AndroidBridge.openNotificationSettings();
      } else {
        ensurePermission().then(() => render());
      }
    } else if (action === "refresh-tip") {
      maybeGenerateTip({ force: true });
    } else if (action === "note-add-image") {
      addNoteImage(false);
    } else if (action === "note-add-camera") {
      addNoteImage(true);
    } else if (action === "note-remove-image") {
      const idx = Number(t.getAttribute("data-idx"));
      if (state.noteForm && Array.isArray(state.noteForm.images)) {
        const [removed] = state.noteForm.images.splice(idx, 1);
        // Only delete file immediately if it was newly added in this edit session without save? Keep until save/delete note.
        state.noteForm._removed = state.noteForm._removed || [];
        if (removed) state.noteForm._removed.push(removed);
        render();
      }
    } else if (action === "note-save") {
      saveNoteForm();
    } else if (action === "note-ask-delete") {
      state.confirmDelete = true;
      render();
    } else if (action === "note-confirm-delete") {
      deleteCurrentNote();
    } else if (action === "agent-provider") {
      const p = t.getAttribute("data-provider");
      if (p === "openai" || p === "opencode-go") {
        state.agent.provider = p;
        state.agent.modelId = "";
        state.agent.reasoningEffort = "";
        state.agent.modelsCache = [];
        state.modelsError = null;
        persist();
        render();
      }
    } else if (action === "fetch-models") {
      doFetchModels();
    } else if (action === "pick-model") {
      const id = t.getAttribute("data-id");
      const m = (state.agent.modelsCache || []).find((x) => x.id === id);
      if (m) {
        state.agent.modelId = m.id;
        if (m.supportsThinking && m.efforts?.length) {
          if (!m.efforts.includes(state.agent.reasoningEffort)) {
            state.agent.reasoningEffort = m.efforts.includes("medium")
              ? "medium"
              : m.efforts[Math.floor(m.efforts.length / 2)];
          }
        } else {
          state.agent.reasoningEffort = "";
        }
        persist();
        navigate("agent-settings");
      }
    } else if (action === "agent-effort") {
      const e = t.getAttribute("data-effort");
      state.agent.reasoningEffort = e || "";
      persist();
      render();
    }
  });

  app.addEventListener("submit", (e) => {
    const form = e.target.closest("form[data-action='chat-send']");
    if (!form) return;
    e.preventDefault();
    const input = form.querySelector('input[name="chat-input"]');
    const text = input ? String(input.value || "").trim() : "";
    if (!text || state.chatBusy) return;
    if (input) input.value = "";
    sendChat(text);
  });

  app.addEventListener("change", (e) => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement) && !(el instanceof HTMLTextAreaElement)) return;
    if (el.name === "setup-lmp") {
      state.setupLmp = el.value;
      if (el.value) state.setupEdd = formatYMD(eddFromLmp(el.value));
      render();
    } else if (el.name === "setup-edd") {
      state.setupEdd = el.value;
      if (el.value) state.setupLmp = formatYMD(lmpFromEdd(el.value));
      render();
    } else if (el.name === "date") {
      state.form.date = el.value;
      render();
    } else if (el.name === "time") {
      state.form.time = el.value;
      render();
    } else if (el.name === "note") {
      state.form.note = el.value;
    } else if (el.name === "weeklyTime" || el.name === "apptEveTime" || el.name === "apptDayTime") {
      state.reminders[el.name] = el.value;
      persist();
    } else if (el.name === "note-date") {
      if (state.noteForm) state.noteForm.date = el.value;
    } else if (el.name === "agent-key") {
      if (state.agent.provider === "opencode-go") state.agent.opencodeGoApiKey = el.value;
      else state.agent.openaiApiKey = el.value;
      persist();
    } else if (el.name === "tavily-key") {
      state.agent.tavilyApiKey = el.value;
      persist();
    }
  });

  app.addEventListener("input", (e) => {
    const el = e.target;
    if (el instanceof HTMLInputElement && el.name === "note") {
      state.form.note = el.value;
    } else if (el instanceof HTMLTextAreaElement && el.name === "note-text") {
      if (state.noteForm) state.noteForm.text = el.value;
    } else if (el instanceof HTMLInputElement && el.name === "agent-key") {
      if (state.agent.provider === "opencode-go") state.agent.opencodeGoApiKey = el.value;
      else state.agent.openaiApiKey = el.value;
    } else if (el instanceof HTMLInputElement && el.name === "tavily-key") {
      state.agent.tavilyApiKey = el.value;
    }
  });
}

function agentContext() {
  return {
    setup: state.setup,
    appointments: state.appointments,
    notes: state.notes,
    agent: state.agent,
    tipCache: state.tipCache,
    gestation,
  };
}

async function maybeGenerateTip({ force = false } = {}) {
  if (!state.setup) return;
  if (!hasModelKey(state.agent) || !state.agent.modelId) return;
  const g = gestation();
  if (!g) return;
  const fp = notesFingerprint(state.notes);
  if (
    !force &&
    state.tipCache &&
    state.tipCache.week === g.weeks &&
    state.tipCache.notesFingerprint === fp &&
    state.tipCache.text
  ) {
    return;
  }
  if (state.tipBusy) return;
  state.tipBusy = true;
  if (state.route.name === "home") render();
  try {
    const result = await generateWeekTip(agentContext());
    if (result.ok) {
      if (result.tipCache) state.tipCache = result.tipCache;
      else if (!result.cached) {
        state.tipCache = {
          week: g.weeks,
          notesFingerprint: fp,
          text: result.text,
          at: Date.now(),
        };
      }
      persist();
    }
  } catch (e) {
    console.info("[tip]", e?.message || e);
  } finally {
    state.tipBusy = false;
    if (state.route.name === "home") render();
  }
}

async function addNoteImage(fromCamera) {
  if (!state.noteForm) return;
  if ((state.noteForm.images || []).length >= 3) return;
  try {
    const img = await pickNoteImage({ fromCamera: !!fromCamera });
    if (!img) return;
    state.noteForm.images = state.noteForm.images || [];
    state.noteForm.images.push(img);
    render();
  } catch (e) {
    state.toast = e?.message || "添加图片失败";
    render();
  }
}

async function saveNoteForm() {
  const f = state.noteForm;
  if (!f || !f.date) return;
  const now = new Date().toISOString();
  if (f.id) {
    const n = state.notes.find((x) => x.id === f.id);
    if (n) {
      n.date = f.date;
      n.text = (f.text || "").trim();
      n.images = f.images || [];
      n.updatedAt = now;
    }
  } else {
    state.notes.push({
      id: uid(),
      date: f.date,
      text: (f.text || "").trim(),
      images: f.images || [],
      createdAt: now,
      updatedAt: now,
    });
  }
  // delete removed images from disk
  for (const img of f._removed || []) {
    try {
      await deleteNoteImage(img.path);
    } catch (_) {}
  }
  persist();
  state.confirmDelete = false;
  navigate("notes");
  maybeGenerateTip({ force: true });
}

async function deleteCurrentNote() {
  const f = state.noteForm;
  if (!f?.id) return;
  const n = state.notes.find((x) => x.id === f.id);
  state.notes = state.notes.filter((x) => x.id !== f.id);
  const imgs = [...(n?.images || []), ...(f.images || []), ...(f._removed || [])];
  const seen = new Set();
  for (const img of imgs) {
    const p = img?.path;
    if (!p || seen.has(p)) continue;
    seen.add(p);
    try {
      await deleteNoteImage(p);
    } catch (_) {}
  }
  persist();
  state.confirmDelete = false;
  state.noteForm = null;
  navigate("notes");
  maybeGenerateTip({ force: true });
}

async function doFetchModels() {
  state.modelsBusy = true;
  state.modelsError = null;
  persist();
  render();
  try {
    // persist key from input if focused
    const keyInput = app.querySelector('input[name="agent-key"]');
    if (keyInput) {
      if (state.agent.provider === "opencode-go") state.agent.opencodeGoApiKey = keyInput.value;
      else state.agent.openaiApiKey = keyInput.value;
    }
    const list = await fetchModels(state.agent);
    state.agent.modelsCache = list;
    state.agent.modelsCachedAt = Date.now();
    state.agent.modelsProvider = state.agent.provider;
    if (state.agent.modelId && !list.find((m) => m.id === state.agent.modelId)) {
      state.agent.modelId = "";
      state.agent.reasoningEffort = "";
    }
    persist();
    if (!list.length) state.modelsError = "没有可用的对话模型";
  } catch (e) {
    state.modelsError = e?.message || "拉取模型失败";
  } finally {
    state.modelsBusy = false;
    render();
  }
}

async function sendChat(text) {
  state.chat.push({ role: "user", content: text, at: Date.now() });
  state.chatBusy = true;
  persist();
  render();
  try {
    const history = state.chat
      .slice(0, -1)
      .filter((m) => m.role === "user" || m.role === "assistant")
      .map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.content || "" }));
    const result = await runAssistantChat(agentContext(), text, { history, allowSearch: true });
    state.chat.push({
      role: "assistant",
      content: result.content || "",
      citations: result.citations || [],
      usedNotes: result.usedNotes || [],
      at: Date.now(),
    });
  } catch (e) {
    state.chat.push({
      role: "assistant",
      content: e?.message || "暂时无法回答",
      at: Date.now(),
    });
  } finally {
    state.chatBusy = false;
    persist();
    render();
  }
}

function tickReminders() {
  if (!state.setup) return;
  const g = gestation();
  const due = buildDueReminders({
    setup: state.setup,
    appointments: state.appointments,
    reminders: state.reminders,
    gestation: g,
    now: new Date(),
  });
  const fired = loadFired();
  for (const item of due) {
    if (fired.has(item.key)) continue;
    const ok = showLocalNotification(item.title, item.body);
    markFired(item.key);
    if (item.mark) {
      Object.assign(state.reminders, item.mark);
      persist();
    }
    if (!ok) {
      // in-app toast fallback
      state.toast = item.title + "：" + item.body;
      console.info("[reminder]", item.title, item.body);
    }
  }
}

window.refreshAndroidReminderPermissions = function () {
  if (state.route.name === "reminders") render();
};

export function boot() {
  hydrate();
  bind();
  if (!state.setup) navigate("setup");
  else {
    navigate("home");
    maybeGenerateTip();
  }
  setInterval(tickReminders, 30000);
  tickReminders();
}

window.onAppForeground = function () {
  maybeGenerateTip();
};

window.onNativeUpdateState = function () {
  const next = readUpdateState();
  const prev = state.update;
  state.update = next;
  if (prev && next && prev.status === next.status && prev.progress === next.progress &&
      prev.latestVersion === next.latestVersion && prev.message === next.message) return;
  const active = document.activeElement;
  if (active && (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement)) return;
  render();
};

boot();

// Check for a newer GitHub release once when the app opens. Failures stay silent.
if (updateSupported()) {
  state.update = readUpdateState();
  render();
  startUpdateCheck();
}
