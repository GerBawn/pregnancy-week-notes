const KEY = "pregnancy-app-v1";

const DEFAULT_REMINDERS = {
  weeklyEnabled: true,
  weeklyTime: "08:00",
  apptEveEnabled: true,
  apptEveTime: "20:00",
  apptDayEnabled: true,
  apptDayTime: "07:30",
  lastWeeklyWeek: null,
  notificationPermissionAsked: false,
};

const DEFAULT_AGENT = {
  provider: "openai",
  openaiApiKey: "",
  opencodeGoApiKey: "",
  modelId: "",
  reasoningEffort: "",
  tavilyApiKey: "",
  modelsCache: [],
  modelsCachedAt: 0,
  modelsProvider: "",
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return {
      setup: data.setup || null,
      appointments: Array.isArray(data.appointments) ? data.appointments : [],
      reminders: { ...DEFAULT_REMINDERS, ...(data.reminders || {}) },
      notes: Array.isArray(data.notes) ? data.notes : [],
      agent: { ...DEFAULT_AGENT, ...(data.agent || {}) },
      tipCache: data.tipCache || null,
      chat: Array.isArray(data.chat) ? data.chat : [],
    };
  } catch {
    return null;
  }
}

export function saveState(state) {
  const payload = {
    setup: state.setup,
    appointments: state.appointments || [],
    reminders: { ...DEFAULT_REMINDERS, ...(state.reminders || {}) },
    notes: Array.isArray(state.notes) ? state.notes : [],
    agent: { ...DEFAULT_AGENT, ...(state.agent || {}) },
    tipCache: state.tipCache || null,
    chat: Array.isArray(state.chat) ? state.chat.slice(-40) : [],
  };
  localStorage.setItem(KEY, JSON.stringify(payload));
}

export function defaultReminders() {
  return { ...DEFAULT_REMINDERS };
}

export function defaultAgent() {
  return { ...DEFAULT_AGENT };
}

export function uid() {
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}
