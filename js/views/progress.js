// Weeks, skills, session log, settings and backup.
import { h, button, linkButton, choices, confirmButton, download, formatDate, toast, svg } from '../ui.js';
import { plural, t, LANG } from '../i18n.js';
import { completed, history, setGoal, weekStart, TOTAL_SESSIONS } from '../schedule.js';
import { getSession, UNITS } from '../course.js';
import { LEVEL_NAMES } from '../placement.js';
import { defaultState, exportJSON, importJSON } from '../store.js';
import { build } from '../blocks.js';
import { kubi } from '../kubi.js';
import { hueOf } from '../tiles.js';
import { calendarButton, field, langSwitch, planForm, skillBars } from './parts.js';

/** Twelve weeks as stacks of blocks: filled for each day practised, outlined for what the goal still asked. */
function chart(ctx) {
  const weeks = history(ctx.state.log, ctx.state.goalHistory, ctx.today);
  const bars = h('ol', { class: 'chart', 'aria-label': t('Days practised in the last 12 weeks', 'Hari latihan selama 12 minggu terakhir') }, weeks.map((w) => {
    // Weeks before the first visit had no goal to meet.
    const planned = !ctx.state.since || w.weekStart >= weekStart(ctx.state.since);
    const label = `${t('Week of', 'Minggu')} ${formatDate(w.weekStart, 'date')}: ${plural(w.practiced, 'day', 'hari')}${planned ? `, ${t('goal', 'target')} ${w.goal}` : ''}`;
    // Weeks before the first visit have nothing to show.
    const total = planned ? Math.max(w.goal, w.practiced) : w.practiced;
    return h('li', { class: [w.met && 'met', !total && 'blank'].filter(Boolean).join(' '), title: label },
      Array.from({ length: total }, (_, day) => h('span', { class: day < w.practiced ? 'slot on' : 'slot', 'aria-hidden': 'true' })),
      h('span', { class: 'sr-only' }, label),
      w === weeks.at(-1) && kubi({ cls: 'kubi-small' }));
  }));
  return h('div', {}, bars,
    h('p', { class: 'chart-axis', 'aria-hidden': 'true' }, h('span', {}, formatDate(weeks[0].weekStart, 'date')), h('span', {}, t('This week', 'Minggu ini'))));
}

/** The units with at least one block, drawn as they stand. */
function structures(done) {
  const started = UNITS.map((unit) => ({ unit, built: unit.sessions.filter((n) => done.has(n)).length })).filter((u) => u.built);
  if (!started.length) return null;
  return h('section', {},
    h('h2', {}, t('What you have built', 'Yang sudah kamu bangun')),
    h('ul', { class: 'built' }, started.map(({ unit, built }) => h('li', { 'data-hue': hueOf(unit.n) },
      h('a', { href: `#course/${unit.n}` },
        svg('svg', { viewBox: '10 0 180 146', 'aria-hidden': 'true' }, build(unit.n, built)),
        h('span', {}, unit.title),
        h('span', { class: 'hint num' }, t(`${built} of 4`, `${built} dari 4`)))))));
}

export function restorePicker(ctx, variant = 'quiet') {
  const input = h('input', {
    type: 'file',
    accept: 'application/json,.json',
    hidden: true,
    onchange: async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        // The language on screen stays; a backup only brings progress.
        ctx.replaceState({ ...importJSON(await file.text(), ctx.today), lang: LANG });
        toast(t('Backup restored.', 'Cadangan dipulihkan.'));
        ctx.go('#today');
      } catch (error) {
        toast(error.message);
      }
    },
  });
  return h('span', {}, input, button(t('Restore a backup', 'Pulihkan cadangan'), { variant, onclick: () => input.click() }));
}

export function progressView(ctx) {
  const { state, today } = ctx;
  const done = completed(state.log);
  const minutes = state.log.reduce((sum, e) => sum + e.minutes, 0);
  const plan = { weekdays: [...state.weekdays], minutes: state.minutes, time: state.time };

  const savePlan = () => {
    if (!plan.weekdays.length) return;
    if (plan.weekdays.length !== state.weekdays.length) state.goalHistory = setGoal(state.goalHistory, today, plan.weekdays.length);
    Object.assign(state, plan);
    ctx.commit();
  };

  return {
    title: t('Progress', 'Progres'),
    el: h('div', { class: 'page narrow' },
      h('header', { class: 'page-head' },
        h('h1', {}, t('Progress', 'Progres')),
        h('p', { class: 'muted num' }, t(`${done.size} of ${TOTAL_SESSIONS} sessions, `, `${done.size} dari ${TOTAL_SESSIONS} sesi, `), minutes < 60 ? plural(minutes, 'minute', 'menit') : plural(Math.round(minutes / 60), 'hour', 'jam'), t(' of practice', ' latihan'))),
      structures(done),
      h('section', {}, h('h2', {}, t('Last 12 weeks', '12 minggu terakhir')), chart(ctx),
        h('p', { class: 'hint' }, t('Each block is a day you practised. Outlines are days still needed for that week’s goal. Green weeks reached it.', 'Satu balok artinya satu hari latihan. Garis kosong adalah hari yang masih kurang dari target minggu itu. Minggu hijau berarti tercapai.'))),

      state.placement && h('section', {},
        h('h2', {}, 'Pre-test'),
        h('p', {}, `${LEVEL_NAMES[state.placement.level]}, ${t('taken', 'diambil')} ${formatDate(state.placement.date)}`),
        skillBars(state.placement.skills)),
      h('p', {}, linkButton(state.placement ? t('Take the other version', 'Coba versi lainnya') : t('Take the pre-test', 'Ikut pre-test'), '#test', { variant: 'quiet' })),

      state.log.length > 0 && h('section', {},
        h('h2', {}, t('Recent sessions', 'Sesi terakhir')),
        h('ul', { class: 'log' }, state.log.slice(-8).reverse().map((e) => h('li', {},
          h('span', { class: 'hint num' }, formatDate(e.date)),
          h('a', { href: `#session/${e.session}` }, getSession(e.session)?.t ?? `${t('Session', 'Sesi')} ${e.session}`),
          h('span', { class: 'hint num' }, [`${e.minutes} ${t('min', 'menit')}`, e.quiz && `${t('quiz', 'kuis')} ${e.quiz.right}/${e.quiz.total}`, !e.counted && t('repeat', 'ulangan')].filter(Boolean).join(', ')),
          e.note && h('p', { class: 'note' }, e.note))))),

      h('section', {},
        h('h2', {}, t('Your plan', 'Rencanamu')),
        planForm(plan, savePlan),
        h('p', {}, calendarButton(() => plan, today)),
        field(t('Language', 'Bahasa'), langSwitch(ctx)),
        field(t('Theme', 'Tampilan'), choices(t('Theme', 'Tampilan'), [['light', t('Light', 'Terang')], ['dark', t('Dark', 'Gelap')], ['auto', t('Match device', 'Ikut perangkat')]], state.theme, (v) => { state.theme = v; ctx.commit(); }, { keyPrefix: 'theme' }))),

      h('section', {},
        h('h2', {}, t('Backup', 'Cadangan')),
        h('p', { class: 'muted' }, t('Progress is saved on this device only. Save a file to keep it safe or move it to another phone.', 'Progres hanya tersimpan di perangkat ini. Simpan sebuah berkas supaya aman atau untuk dipindahkan ke ponsel lain.')),
        h('div', { class: 'row' },
          button(t('Save backup', 'Simpan cadangan'), { variant: 'quiet', onclick: () => download(`senpai-backup-${today}.json`, 'application/json', exportJSON(state)) }),
          restorePicker(ctx)),
        h('p', {}, confirmButton(t('Erase all progress', 'Hapus semua progres'), t('Tap again to erase everything', 'Ketuk lagi untuk menghapus semuanya'), () => {
          ctx.replaceState({ ...defaultState(today), lang: LANG });
          ctx.go('#today');
        }, { variant: 'text' })))),
  };
}
