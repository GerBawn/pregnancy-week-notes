/** Pregnancy week math. LMP day 0 = week 0 day 0. EDD = LMP + 280 days. */

export const PREGNANCY_DAYS = 280;

function toLocalDate(d) {
  if (typeof d === "string") {
    const [y, m, day] = d.split("-").map(Number);
    return new Date(y, m - 1, day);
  }
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function addDays(date, days) {
  const d = toLocalDate(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function diffDays(a, b) {
  const ms = toLocalDate(a) - toLocalDate(b);
  return Math.round(ms / 86400000);
}

export function lmpFromEdd(edd) {
  return addDays(edd, -PREGNANCY_DAYS);
}

export function eddFromLmp(lmp) {
  return addDays(lmp, PREGNANCY_DAYS);
}

/** @returns {{ weeks: number, days: number, totalDays: number, edd: Date, daysUntilEdd: number, lmp: Date }} */
export function computeGestation({ lmp, edd, today = new Date() }) {
  const lmpDate = lmp ? toLocalDate(lmp) : lmpFromEdd(edd);
  const eddDate = edd ? toLocalDate(edd) : eddFromLmp(lmpDate);
  const todayDate = toLocalDate(today);
  const totalDays = diffDays(todayDate, lmpDate);
  const weeks = Math.floor(totalDays / 7);
  const days = ((totalDays % 7) + 7) % 7;
  const daysUntilEdd = diffDays(eddDate, todayDate);
  return {
    weeks: totalDays >= 0 ? weeks : Math.ceil(totalDays / 7),
    days: totalDays >= 0 ? days : ((totalDays % 7) + 7) % 7,
    totalDays,
    edd: eddDate,
    daysUntilEdd,
    lmp: lmpDate,
  };
}

export function weekDateRange(lmp, weekIndex) {
  const start = addDays(lmp, weekIndex * 7);
  const end = addDays(start, 6);
  return { start, end };
}

export function formatYMD(date) {
  const d = toLocalDate(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

export function formatCNDate(date, { withYear = true } = {}) {
  const d = toLocalDate(date);
  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return withYear ? y + "年" + m + "月" + day + "日" : m + "月" + day + "日";
}

export function formatCNMonthDay(date) {
  const d = toLocalDate(date);
  return { month: d.getMonth() + 1 + "月", day: String(d.getDate()) };
}

export function formatWeekdayCN(date) {
  return ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][toLocalDate(date).getDay()];
}

export function formatCNRange(start, end) {
  const s = toLocalDate(start);
  const e = toLocalDate(end);
  if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) {
    return s.getFullYear() + "年" + (s.getMonth() + 1) + "月" + s.getDate() + "日 – " + e.getDate() + "日";
  }
  if (s.getFullYear() === e.getFullYear()) {
    return s.getFullYear() + "年" + (s.getMonth() + 1) + "月" + s.getDate() + "日 – " + (e.getMonth() + 1) + "月" + e.getDate() + "日";
  }
  return formatCNDate(s) + " – " + formatCNDate(e);
}
