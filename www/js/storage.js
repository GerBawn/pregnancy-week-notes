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

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return {
      setup: data.setup || null,
      appointments: Array.isArray(data.appointments) ? data.appointments : [],
      reminders: { ...DEFAULT_REMINDERS, ...(data.reminders || {}) },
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
  };
  localStorage.setItem(KEY, JSON.stringify(payload));
}

export function defaultReminders() {
  return { ...DEFAULT_REMINDERS };
}

export function uid() {
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}
