// Pure date, week, streak and course-position logic. No DOM, no storage.
// Dates are 'YYYY-MM-DD' strings in the user's local calendar; arithmetic is done in UTC so DST cannot drift.
import { t } from './i18n.js';

export const TOTAL_SESSIONS = 72;
export const STEPS = ['recall', 'learn', 'check', 'practise', 'homework'];
export const STEP_NAMES = { recall: t('Recall', 'Ingat'), learn: t('Learn', 'Pelajari'), check: t('Check', 'Cek'), practise: t('Practise', 'Praktik'), homework: t('Homework', 'PR') };

const pad = (n) => String(n).padStart(2, '0');

export const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const toUTC = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

export const addDays = (key, n) => {
  const d = toUTC(key);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** 0 = Monday … 6 = Sunday */
export const weekdayIndex = (key) => (toUTC(key).getUTCDay() + 6) % 7;

export const weekStart = (key) => addDays(key, -weekdayIndex(key));

export const weekDays = (start) => Array.from({ length: 7 }, (_, i) => addDays(start, i));

export function goalFor(history, week) {
  let goal = history[0]?.goal ?? 3;
  for (const h of history) if (h.from <= week) goal = h.goal;
  return goal;
}

export function setGoal(history, todayKey, goal) {
  const from = weekStart(todayKey);
  return [...history.filter((h) => h.from < from), { from, goal }];
}

/** A first week started late only asks for the planned days still ahead. */
export function firstGoals(weekdays, todayKey) {
  const from = weekStart(todayKey);
  const left = weekdays.filter((d) => d >= weekdayIndex(todayKey)).length;
  const full = { from: addDays(from, 7), goal: weekdays.length };
  return [{ from, goal: Math.max(1, left) }, full];
}

export function daysPracticed(log, start) {
  const end = addDays(start, 6);
  return [...new Set(log.filter((e) => e.date >= start && e.date <= end).map((e) => e.date))].sort();
}

/** Consecutive weeks that met their goal. The running week only ever adds to it. */
export function streak(log, goalHistory, todayKey) {
  const current = weekStart(todayKey);
  const met = (w) => daysPracticed(log, w).length >= goalFor(goalHistory, w);
  let count = met(current) ? 1 : 0;
  for (let w = addDays(current, -7); met(w); w = addDays(w, -7)) count += 1;
  return count;
}

export const completed = (log) => new Set(log.filter((e) => e.counted).map((e) => e.session));

/** First session not yet done, from the placed start point. Null when the path is finished. */
export function nextSession(log, start = 1, total = TOTAL_SESSIONS) {
  const done = completed(log);
  for (let n = start; n <= total; n += 1) if (!done.has(n)) return n;
  return null;
}

/** This week, day by day: what was done, and which session waits on each planned day still ahead. */
export function planWeek({ log, weekdays, start }, todayKey) {
  const done = completed(log);
  let upcoming = start;
  const take = () => {
    while (upcoming <= TOTAL_SESSIONS && done.has(upcoming)) upcoming += 1;
    return upcoming <= TOTAL_SESSIONS ? upcoming++ : null;
  };
  return weekDays(weekStart(todayKey)).map((key, i) => {
    const sessions = [...new Set(log.filter((e) => e.date === key).map((e) => e.session))];
    const planned = weekdays.includes(i);
    return {
      key,
      planned,
      sessions,
      done: sessions.length > 0,
      today: key === todayKey,
      past: key < todayKey,
      next: planned && key >= todayKey && !sessions.length ? take() : null,
    };
  });
}

export function splitMinutes(total) {
  const recall = Math.max(2, Math.round(total * 0.1));
  const learn = Math.round(total * 0.3);
  const check = Math.max(2, Math.round(total * 0.1));
  const homework = Math.round(total * 0.15);
  return { recall, learn, check, practise: total - recall - learn - check - homework, homework };
}

export function nextPlannedDay(weekdays, todayKey, practicedToday) {
  for (let i = practicedToday ? 1 : 0; i <= 7; i += 1) {
    const key = addDays(todayKey, i);
    if (weekdays.includes(weekdayIndex(key))) return key;
  }
  return null;
}

export function history(log, goalHistory, todayKey, weeks = 12) {
  const current = weekStart(todayKey);
  return Array.from({ length: weeks }, (_, i) => {
    const start = addDays(current, -7 * (weeks - 1 - i));
    const end = addDays(start, 6);
    const rows = log.filter((e) => e.date >= start && e.date <= end);
    const practiced = new Set(rows.map((e) => e.date)).size;
    const goal = goalFor(goalHistory, start);
    return { weekStart: start, goal, practiced, met: practiced >= goal, minutes: rows.reduce((a, e) => a + e.minutes, 0) };
  });
}

export const doneMinutes = (done, parts) => STEPS.reduce((sum, s) => sum + (done[s] ? parts[s] : 0), 0);

/** Default for "move on?" when a session is finished. The learner can override it. */
export const suggestAdvance = (done, rating) => rating !== 'hard' && done.learn && done.check;
