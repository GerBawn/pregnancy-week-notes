/** Reminders: Android bridge when embedded; else in-app / browser Notification. */
function parseYMD(s) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function ymd(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

function atTime(date, hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m, 0, 0);
}

function addDaysLocal(date, days) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() + days);
  return d;
}

function hasAndroidBridge() {
  return typeof window !== "undefined" && !!(window.AndroidBridge && window.AndroidBridge.scheduleReminders);
}

export function notificationSupported() {
  if (hasAndroidBridge()) return true;
  return typeof window !== "undefined" && "Notification" in window;
}

export async function ensurePermission() {
  if (hasAndroidBridge()) {
    try {
      const r = window.AndroidBridge.requestNotificationPermission();
      return r === "granted" || r === true || r === "true" ? "granted" : r || "granted";
    } catch {
      return "granted";
    }
  }
  if (!notificationSupported()) return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  try {
    return await Notification.requestPermission();
  } catch {
    return "denied";
  }
}

export function showLocalNotification(title, body) {
  if (hasAndroidBridge()) {
    try {
      window.AndroidBridge.notifyNow(title, body);
      return true;
    } catch {
      return false;
    }
  }
  if (!notificationSupported() || Notification.permission !== "granted") return false;
  try {
    new Notification(title, { body, tag: "pregnancy-app" });
    return true;
  } catch {
    return false;
  }
}

export function buildDueReminders({ setup, appointments, reminders, gestation, now = new Date() }) {
  const due = [];
  if (!setup) return due;

  if (reminders.weeklyEnabled && gestation) {
    const week = gestation.weeks;
    const today = ymd(now);
    const fireAt = atTime(now, reminders.weeklyTime || "08:00");
    if (now >= fireAt && reminders.lastWeeklyWeek !== week) {
      due.push({
        type: "weekly",
        key: "weekly-" + week + "-" + today,
        title: "本周要点",
        body: "孕 " + week + " 周：打开孕周手记查看本周要做和注意事项。",
        mark: { lastWeeklyWeek: week },
      });
    }
  }

  for (const ap of appointments || []) {
    const apDate = parseYMD(ap.date);
    const [ah, am] = (ap.time || "09:00").split(":").map(Number);
    const apDateTime = new Date(apDate.getFullYear(), apDate.getMonth(), apDate.getDate(), ah, am);
    const eve = addDaysLocal(apDate, -1);
    const eveTime = reminders.apptEveTime || "20:00";
    const dayTime = reminders.apptDayTime || "07:30";
    const dayFire = atTime(apDate, dayTime);
    const skipDay = apDateTime <= dayFire;

    if (reminders.apptEveEnabled) {
      const eveFire = atTime(eve, eveTime);
      if (now >= eveFire && now < apDateTime) {
        due.push({
          type: "appt-eve",
          key: "appt-eve-" + ap.id + "-" + ymd(eve),
          title: "明天有产检",
          body: (ap.note || "产检") + " · " + ap.date + " " + (ap.time || ""),
        });
      }
    }
    if (reminders.apptDayEnabled && !skipDay) {
      if (now >= dayFire && now < apDateTime) {
        due.push({
          type: "appt-day",
          key: "appt-day-" + ap.id + "-" + ymd(apDate),
          title: "今天有产检",
          body: (ap.note || "产检") + " · " + (ap.time || ""),
        });
      }
    }
  }
  return due;
}

/** Push schedule to Android AlarmManager so reminders work when the app is closed. */
export function scheduleNativeReminders({ setup, appointments, reminders, gestation, now = new Date() }) {
  if (!hasAndroidBridge() || !setup) return { scheduled: 0 };
  const items = [];

  if (reminders.weeklyEnabled) {
    const fireAt = atTime(now, reminders.weeklyTime || "08:00");
    let start = fireAt;
    if (start <= now) start = addDaysLocal(start, 1);
    for (let i = 0; i < 21; i++) {
      const when = atTime(addDaysLocal(start, i), reminders.weeklyTime || "08:00");
      items.push({
        id: 1000 + i,
        title: "本周要点",
        body: "打开孕周手记，查看本周要做和注意事项。",
        at: when.getTime(),
        type: "weekly",
      });
    }
  }

  let apBase = 2000;
  for (const ap of appointments || []) {
    const apDate = parseYMD(ap.date);
    const [ah, am] = (ap.time || "09:00").split(":").map(Number);
    const apDateTime = new Date(apDate.getFullYear(), apDate.getMonth(), apDate.getDate(), ah, am);
    if (apDateTime <= now) continue;
    const eve = addDaysLocal(apDate, -1);
    if (reminders.apptEveEnabled) {
      const eveFire = atTime(eve, reminders.apptEveTime || "20:00");
      if (eveFire > now) {
        items.push({
          id: apBase++,
          title: "明天有产检",
          body: (ap.note || "产检") + " · " + ap.date + " " + (ap.time || ""),
          at: eveFire.getTime(),
          type: "appt-eve",
        });
      }
    }
    if (reminders.apptDayEnabled) {
      const dayFire = atTime(apDate, reminders.apptDayTime || "07:30");
      if (dayFire > now && dayFire < apDateTime) {
        items.push({
          id: apBase++,
          title: "今天有产检",
          body: (ap.note || "产检") + " · " + (ap.time || ""),
          at: dayFire.getTime(),
          type: "appt-day",
        });
      }
    }
  }

  try {
    window.AndroidBridge.scheduleReminders(JSON.stringify(items));
    return { scheduled: items.length };
  } catch (e) {
    console.warn(e);
    return { scheduled: 0 };
  }
}

const FIRED_KEY = "pregnancy-app-fired-v1";

export function loadFired() {
  try {
    return new Set(JSON.parse(localStorage.getItem(FIRED_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

export function markFired(key) {
  const s = loadFired();
  s.add(key);
  localStorage.setItem(FIRED_KEY, JSON.stringify([...s]));
}
