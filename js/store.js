// Versioned localStorage with strict sanitising: whatever comes back out is safe to render.
// Other sites are served from the same web address, so every key here starts with "tekun:".
// "tekun" was the app's first name. Keys, cache names and the backup tag keep it so saved progress carries over.
import { dateKey, weekStart, STEPS, TOTAL_SESSIONS } from './schedule.js';
import { LEVELS, SKILLS, START } from './placement.js';
import { validTime } from './calendar.js';
import { t, LANGS } from './i18n.js';

export const VERSION = 1;
export const KEY = 'tekun:v1';
export const BACKUP_KEY = 'tekun:corrupt';
export const MINUTES = [20, 30, 45, 60];
export const THEMES = ['light', 'dark', 'auto'];
export const GOALS = ['job', 'project', 'work'];
export const USED = ['none', 'chat', 'files', 'code'];
export const RATINGS = ['easy', 'right', 'hard'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function defaultState(today = dateKey()) {
  return {
    v: VERSION,
    setup: false,
    since: today,
    goal: null,
    used: null,
    self: 'beginner',
    start: 1,
    lang: null,
    theme: 'light',
    weekdays: [0, 2, 4],
    minutes: 30,
    time: '19:00',
    goalHistory: [{ from: weekStart(today), goal: 3 }],
    log: [],
    homework: {},
    projects: [],
    review: [],
    placement: null,
    draft: null,
  };
}

const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
const list = (x) => (Array.isArray(x) ? x : []);
const text = (x, max) => (typeof x === 'string' ? x.slice(0, max) : '');
const date = (x) => (typeof x === 'string' && DATE.test(x) ? x : null);
const oneOf = (x, options, fallback) => (options.includes(x) ? x : fallback);
const validSession = (n) => Number.isInteger(n) && n >= 1 && n <= TOTAL_SESSIONS;
const validQuestion = (q) => Number.isInteger(q) && q >= 0 && q <= 2;

export function safeUrl(input) {
  const raw = String(input ?? '').trim();
  if (!raw || /\s/.test(raw)) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) return null;
    return url.href;
  } catch {
    return null;
  }
}

/** Questions waiting to come back, without duplicates. */
function reviewList(raw) {
  const seen = new Set();
  return list(raw)
    .filter((r) => isObj(r) && validSession(r.session) && validQuestion(r.q))
    .map(({ session, q }) => ({ session, q }))
    .filter((r) => {
      const key = `${r.session}:${r.q}`;
      return !seen.has(key) && seen.add(key);
    });
}

// Quiz choices in an unfinished session: question number -> chosen option (0 is the right one).
const answerMap = (raw) => Object.fromEntries(
  Object.entries(isObj(raw) ? raw : {}).filter(([q, a]) => validQuestion(Number(q)) && Number.isInteger(a) && a >= 0 && a <= 2));

function logRow(r) {
  if (!isObj(r) || !date(r.date) || !validSession(r.session)) return null;
  const quiz = r.quiz;
  const validQuiz = isObj(quiz) && Number.isInteger(quiz.total) && quiz.total >= 1 && quiz.total <= 3 && Number.isInteger(quiz.right) && quiz.right >= 0 && quiz.right <= quiz.total;
  return {
    id: text(r.id, 40) || `${r.date}-${r.session}`,
    date: r.date,
    session: r.session,
    minutes: Number.isFinite(r.minutes) && r.minutes >= 0 && r.minutes <= 600 ? Math.round(r.minutes) : 0,
    rating: oneOf(r.rating, RATINGS, null),
    counted: r.counted !== false,
    note: text(r.note, 500),
    quiz: validQuiz ? { right: quiz.right, total: quiz.total } : null,
  };
}

function homeworkMap(raw) {
  const out = {};
  for (const [key, item] of Object.entries(isObj(raw) ? raw : {})) {
    if (!validSession(Number(key)) || !isObj(item)) continue;
    out[Number(key)] = {
      assigned: date(item.assigned),
      due: date(item.due),
      done: date(item.done),
      answer: text(item.answer, 6000),
      checks: [0, 1, 2].map((i) => item.checks?.[i] === true),
    };
  }
  return out;
}

function projectRow(r) {
  if (!isObj(r)) return null;
  const url = safeUrl(r.url);
  if (!url) return null;
  return { id: text(r.id, 40) || url, title: text(r.title, 120) || new URL(url).hostname, url };
}

function placementRow(raw) {
  if (!isObj(raw) || !date(raw.date) || !LEVELS.includes(raw.level)) return null;
  const skills = Object.fromEntries(SKILLS.map((s) => {
    const [right, total] = list(raw.skills?.[s]);
    const ok = Number.isInteger(total) && total >= 0 && total <= 18 && Number.isInteger(right) && right >= 0 && right <= total;
    return [s, ok ? [right, total] : [0, 0]];
  }));
  return { date: raw.date, level: raw.level, set: raw.set === 1 ? 1 : 0, skills };
}

function draftRow(d) {
  if (!isObj(d) || !validSession(d.session) || !date(d.date)) return null;
  return {
    session: d.session,
    date: d.date,
    step: Number.isInteger(d.step) && d.step >= 0 && d.step <= STEPS.length ? d.step : 0,
    page: Number.isInteger(d.page) && d.page >= 0 && d.page < 20 ? d.page : 0,
    done: Object.fromEntries(STEPS.map((k) => [k, d.done?.[k] === true])),
    answers: answerMap(d.answers),
  };
}

export function sanitize(raw, today = dateKey()) {
  const base = defaultState(today);
  if (!isObj(raw)) return base;
  const weekdays = [...new Set(list(raw.weekdays).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6))].sort();
  const goalHistory = list(raw.goalHistory)
    .filter((h) => isObj(h) && date(h.from) && Number.isInteger(h.goal) && h.goal >= 1 && h.goal <= 7)
    .map((h) => ({ from: h.from, goal: h.goal }))
    .sort((a, b) => a.from.localeCompare(b.from));
  const log = list(raw.log).map(logRow).filter(Boolean);

  return {
    v: VERSION,
    setup: raw.setup === true,
    since: date(raw.since) ?? log.map((e) => e.date).sort()[0] ?? today,
    goal: oneOf(raw.goal, GOALS, null),
    used: oneOf(raw.used, USED, null),
    self: oneOf(raw.self, LEVELS, base.self),
    start: oneOf(raw.start, Object.values(START), 1),
    lang: oneOf(raw.lang, LANGS, null),
    theme: oneOf(raw.theme, THEMES, base.theme),
    weekdays: weekdays.length ? weekdays : base.weekdays,
    minutes: oneOf(raw.minutes, MINUTES, base.minutes),
    time: validTime(raw.time) ? raw.time : base.time,
    goalHistory: goalHistory.length ? goalHistory : base.goalHistory,
    log,
    homework: homeworkMap(raw.homework),
    projects: list(raw.projects).map(projectRow).filter(Boolean),
    review: reviewList(raw.review),
    placement: placementRow(raw.placement),
    draft: draftRow(raw.draft),
  };
}

export function load(storage, today = dateKey()) {
  let stored = null;
  try {
    stored = storage.getItem(KEY);
    if (stored === null) return { state: defaultState(today), recovered: false };
    const raw = JSON.parse(stored);
    if (!isObj(raw) || raw.v !== VERSION) throw new Error('unknown format');
    return { state: sanitize(raw, today), recovered: false };
  } catch {
    try {
      if (stored !== null) storage.setItem(BACKUP_KEY, stored);
    } catch { /* storage blocked: nothing more we can do */ }
    return { state: defaultState(today), recovered: stored !== null };
  }
}

export function save(storage, state) {
  try {
    storage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const exportJSON = (state) => JSON.stringify({ app: 'tekun', data: state }, null, 2);

export function importJSON(json, today = dateKey()) {
  let file;
  try {
    file = JSON.parse(json);
  } catch {
    throw new Error(t('That file is not a SENP.AI backup.', 'Berkas itu bukan backup SENP.AI.'));
  }
  if (file?.app !== 'tekun' || !isObj(file.data)) throw new Error(t('That file is not a SENP.AI backup.', 'Berkas itu bukan backup SENP.AI.'));
  if (file.data.v > VERSION) throw new Error(t('That backup was made by a newer version of SENP.AI. Reload the app, then import again.', 'Backup itu dibuat oleh SENP.AI versi lebih baru. Muat ulang aplikasi, lalu impor lagi.'));
  return sanitize(file.data, today);
}
