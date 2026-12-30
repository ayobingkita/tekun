// Weeks, skills, session log, settings and backup.
import { h, button, linkButton, choices, confirmButton, download, formatDate, plural, toast, svg } from '../ui.js';
import { completed, history, setGoal, weekStart, TOTAL_SESSIONS } from '../schedule.js';
import { getSession, UNITS } from '../course.js';
import { LEVEL_NAMES } from '../placement.js';
import { defaultState, exportJSON, importJSON } from '../store.js';
import { build } from '../blocks.js';
import { kubi } from '../kubi.js';
import { hueOf } from '../tiles.js';
import { calendarButton, field, planForm, skillBars } from './parts.js';

/** Twelve weeks as stacks of blocks: filled for each day practised, outlined for what the goal still asked. */
function chart(ctx) {
  const weeks = history(ctx.state.log, ctx.state.goalHistory, ctx.today);
  const bars = h('ol', { class: 'chart', 'aria-label': 'Days practised in the last 12 weeks' }, weeks.map((w) => {
    // Weeks before the first visit had no goal to meet.
    const planned = !ctx.state.since || w.weekStart >= weekStart(ctx.state.since);
    const label = `Week of ${formatDate(w.weekStart, 'date')}: ${plural(w.practiced, 'day')}${planned ? `, goal ${w.goal}` : ''}`;
    // Weeks before the first visit have nothing to show.
    const total = planned ? Math.max(w.goal, w.practiced) : w.practiced;
    return h('li', { class: [w.met && 'met', !total && 'blank'].filter(Boolean).join(' '), title: label },
      Array.from({ length: total }, (_, day) => h('span', { class: day < w.practiced ? 'slot on' : 'slot', 'aria-hidden': 'true' })),
      h('span', { class: 'sr-only' }, label),
      w === weeks.at(-1) && kubi({ cls: 'kubi-small' }));
  }));
  return h('div', {}, bars,
    h('p', { class: 'chart-axis', 'aria-hidden': 'true' }, h('span', {}, formatDate(weeks[0].weekStart, 'date')), h('span', {}, 'This week')));
}

/** The units with at least one block, drawn as they stand. */
function structures(done) {
  const started = UNITS.map((unit) => ({ unit, built: unit.sessions.filter((n) => done.has(n)).length })).filter((u) => u.built);
  if (!started.length) return null;
  return h('section', {},
    h('h2', {}, 'What you have built'),
    h('ul', { class: 'built' }, started.map(({ unit, built }) => h('li', { 'data-hue': hueOf(unit.n) },
      h('a', { href: `#course/${unit.n}` },
        svg('svg', { viewBox: '10 0 180 146', 'aria-hidden': 'true' }, build(unit.n, built)),
        h('span', {}, unit.title),
        h('span', { class: 'hint num' }, `${built} of 4`))))));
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
        ctx.replaceState(importJSON(await file.text(), ctx.today));
        toast('Backup restored.');
        ctx.go('#today');
      } catch (error) {
        toast(error.message);
      }
    },
  });
  return h('span', {}, input, button('Restore a backup', { variant, onclick: () => input.click() }));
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
    title: 'Progress',
    el: h('div', { class: 'page narrow' },
      h('header', { class: 'page-head' },
        h('h1', {}, 'Progress'),
        h('p', { class: 'muted num' }, `${done.size} of ${TOTAL_SESSIONS} sessions, ${minutes < 60 ? plural(minutes, 'minute') : plural(Math.round(minutes / 60), 'hour')} of practice`)),
      structures(done),
      h('section', {}, h('h2', {}, 'Last 12 weeks'), chart(ctx),
        h('p', { class: 'hint' }, 'Each block is a day you practised. Outlines are days still needed for that week’s goal. Green weeks reached it.')),

      state.placement && h('section', {},
        h('h2', {}, 'Pre-test'),
        h('p', {}, `${LEVEL_NAMES[state.placement.level]}, taken ${formatDate(state.placement.date)}`),
        skillBars(state.placement.skills)),
      h('p', {}, linkButton(state.placement ? 'Take the other version' : 'Take the pre-test', '#test', { variant: 'quiet' })),

      state.log.length > 0 && h('section', {},
        h('h2', {}, 'Recent sessions'),
        h('ul', { class: 'log' }, state.log.slice(-8).reverse().map((e) => h('li', {},
          h('span', { class: 'hint num' }, formatDate(e.date)),
          h('a', { href: `#session/${e.session}` }, getSession(e.session)?.t ?? `Session ${e.session}`),
          h('span', { class: 'hint num' }, [`${e.minutes} min`, e.quiz && `quiz ${e.quiz.right}/${e.quiz.total}`, !e.counted && 'repeat'].filter(Boolean).join(', ')),
          e.note && h('p', { class: 'note' }, e.note))))),

      h('section', {},
        h('h2', {}, 'Your plan'),
        planForm(plan, savePlan),
        h('p', {}, calendarButton(() => plan, today)),
        field('Indonesian notes', choices('Indonesian notes', [[true, 'On'], [false, 'Off']], state.help, (v) => { state.help = v; ctx.commit(); }, { keyPrefix: 'help' })),
        field('Theme', choices('Theme', [['light', 'Light'], ['dark', 'Dark'], ['auto', 'Match device']], state.theme, (v) => { state.theme = v; ctx.commit(); }, { keyPrefix: 'theme' }))),

      h('section', {},
        h('h2', {}, 'Backup'),
        h('p', { class: 'muted' }, 'Progress is saved on this device only. Save a file to keep it safe or move it to another phone.'),
        h('div', { class: 'row' },
          button('Save backup', { variant: 'quiet', onclick: () => download(`senpai-backup-${today}.json`, 'application/json', exportJSON(state)) }),
          restorePicker(ctx)),
        h('p', {}, confirmButton('Erase all progress', 'Tap again to erase everything', () => {
          ctx.replaceState(defaultState(today));
          ctx.go('#today');
        }, { variant: 'text' })))),
  };
}
