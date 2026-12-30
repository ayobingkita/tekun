// Holds the state, routes on the URL hash, and draws one view at a time.
import { dateKey, completed, nextSession, planWeek, TOTAL_SESSIONS } from './schedule.js';
import { load, save, KEY } from './store.js';
import { loadUnit, unitOf, UNITS } from './course.js';
import { LANG, LANGS, t } from './i18n.js';
import { recallFor } from './quiz.js';
import { h, toast, reducedMotion } from './ui.js';
import { hueOf, navIcon } from './tiles.js';
import { welcomeView } from './views/welcome.js';
import { todayView } from './views/today.js';
import { courseView } from './views/course.js';
import { sessionView } from './views/session.js';
import { homeworkView } from './views/homework.js';
import { toolboxView } from './views/toolbox.js';
import { progressView } from './views/progress.js';

// Touching localStorage itself throws when storage is blocked.
const storage = (() => {
  try {
    return window.localStorage;
  } catch {
    return { getItem: () => null, setItem: () => { throw new Error('blocked'); } };
  }
})();

const boot = load(storage);
let state = boot.state;
let warnedAboutStorage = false;
let flash = null;

// A link such as ?lang=id chooses the language; keep the choice and tidy the address.
if (LANGS.includes(new URLSearchParams(location.search).get('lang'))) {
  state.lang = LANG;
  save(storage, state);
  history.replaceState(null, '', location.pathname + location.hash);
}
document.documentElement.lang = LANG;
document.querySelector('.skip').textContent = t('Skip to content', 'Langsung ke isi');
document.getElementById('nav').setAttribute('aria-label', t('Main', 'Utama'));

function commit() {
  if (!save(storage, state) && !warnedAboutStorage) {
    warnedAboutStorage = true;
    toast(t('This browser is blocking storage, so progress will be lost when you close it.', 'Browser ini memblokir penyimpanan, jadi progres hilang saat ditutup.'));
  }
  applyTheme();
}

function applyTheme() {
  const root = document.documentElement;
  if (state.theme === 'auto') delete root.dataset.theme;
  else root.dataset.theme = state.theme;
  const page = getComputedStyle(root).getPropertyValue('--page').trim();
  if (page) document.querySelector('meta[name="theme-color"]').content = page;
}

const NAV = [['today', t('Today', 'Hari ini')], ['course', t('Course', 'Kursus')], ['homework', t('Homework', 'PR')], ['toolbox', t('Toolbox', 'Alat')], ['progress', t('Progress', 'Progres')]];
const VIEWS = { welcome: welcomeView, test: welcomeView, today: todayView, course: courseView, session: sessionView, homework: homeworkView, toolbox: toolboxView, progress: progressView };
const view = document.getElementById('view');
const nav = document.getElementById('nav');
let cleanup = null;
let shownRoute = null;
let shownDay = dateKey();
let drawCount = 0;

nav.append(...NAV.map(([route, label]) => h('a', { class: 'tab', href: `#${route}`, 'data-route': route }, navIcon(route), h('span', {}, label))));

const go = (hash) => {
  if (location.hash === hash) draw(true);
  else location.hash = hash;
};

function parseRoute() {
  const [name = 'today', a] = location.hash.slice(1).split('/');
  if (!state.setup) return { name: 'welcome' };
  const n = Number(a) || null;
  if (name === 'session') return Number.isInteger(n) && n >= 1 && n <= TOTAL_SESSIONS ? { name, n } : { name: 'today' };
  if (name === 'course') return { name, n: UNITS[n - 1] ? n : null };
  return { name: name !== 'welcome' && name in VIEWS ? name : 'today', n };
}

/** The units whose lesson text the screen needs. */
function unitsFor({ name, n }) {
  const sessions = [];
  if (name === 'session') {
    sessions.push(n, ...recallFor(state.review, completed(state.log), n).map((r) => r.session));
  } else if (name === 'course' && n) {
    sessions.push(...UNITS[n - 1].sessions);
  } else if (name === 'today') {
    sessions.push(nextSession(state.log, state.start) ?? TOTAL_SESSIONS);
    for (const day of planWeek(state, dateKey())) sessions.push(...day.sessions, ...(day.next ? [day.next] : []));
    sessions.push(...Object.keys(state.homework).map(Number));
  } else if (name === 'homework') {
    sessions.push(...Object.keys(state.homework).map(Number));
  } else if (name === 'progress') {
    sessions.push(...state.log.slice(-8).map((e) => e.session));
  }
  return [...new Set(sessions.map((n) => unitOf(n).n))];
}

function paint(route, isNewPage) {
  const focusKey = document.activeElement?.dataset?.key;
  const scroll = window.scrollY;
  cleanup?.();
  shownDay = dateKey();
  const ctx = {
    state,
    today: shownDay,
    route,
    commit,
    go,
    // A new address with ?lang= reloads the app in that language, even if storage is blocked.
    setLang: (lang) => location.replace(`?lang=${lang}${location.hash}`),
    render: () => draw(false),
    flash: (value) => { flash = value; },
    takeFlash() {
      const value = flash;
      flash = null;
      return value;
    },
    replaceState(next) {
      state = next;
      ctx.state = next;
      commit();
    },
  };
  const page = VIEWS[route.name](ctx);
  cleanup = page.cleanup ?? null;

  document.documentElement.dataset.route = route.name;
  // The whole screen takes the colour of the unit it is about, or of the unit you are on.
  document.documentElement.dataset.hue = page.hue ?? hueOf(unitOf(nextSession(state.log, state.start) ?? TOTAL_SESSIONS).n);
  document.title = `${page.title} · SENP.AI`;
  for (const tab of nav.querySelectorAll('.tab')) {
    if (tab.dataset.route === route.name) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  page.el.classList.toggle('enter', isNewPage);
  view.replaceChildren(page.el);

  if (isNewPage) {
    window.scrollTo(0, 0);
    if (shownRoute !== null) view.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, scroll);
    if (focusKey) view.querySelector(`[data-key="${CSS.escape(focusKey)}"]`)?.focus({ preventScroll: true });
  }
}

async function draw(forceNew) {
  const ticket = ++drawCount;
  const route = parseRoute();
  const id = `${route.name}/${route.n ?? ''}`;
  const isNewPage = forceNew || id !== shownRoute;
  try {
    await Promise.all(unitsFor(route).map(loadUnit));
  } catch {
    view.replaceChildren(h('div', { class: 'page' }, h('p', {}, t('The lessons could not load. Check your connection, then reload.', 'Pelajaran gagal dimuat. Cek koneksimu, lalu muat ulang.'))));
    return;
  }
  if (ticket !== drawCount) return; // a newer navigation won
  if (isNewPage && shownRoute !== null && document.startViewTransition && !reducedMotion()) {
    // A second tap mid-animation skips the first transition; the page still paints, so ignore that rejection.
    document.startViewTransition(() => paint(route, true)).ready.catch(() => {});
  } else {
    paint(route, isNewPage);
  }
  shownRoute = id;
}

document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault(); // keep the hash, which is the route
  view.focus();
});
window.addEventListener('hashchange', () => draw(false));
document.addEventListener('visibilitychange', () => {
  // Left open overnight: refresh the week, but never wipe a session or test in progress.
  if (document.visibilityState === 'visible' && dateKey() !== shownDay && !/^#(session|test)/.test(location.hash) && state.setup) draw(false);
});
window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return;
  state = load(storage).state; // another tab saved
  if (state.lang && state.lang !== LANG) return location.reload();
  applyTheme();
  draw(false);
});

// Browsers without View Transitions fade new pages in with CSS instead.
document.documentElement.classList.toggle('no-vt', !document.startViewTransition);
applyTheme();
draw(false);
if (boot.recovered) toast(t('Saved data could not be read, so SENP.AI started fresh. A copy was kept on this device.', 'Data tersimpan tidak bisa dibaca, jadi SENP.AI mulai dari awal. Salinannya tetap disimpan di perangkat ini.'));

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
