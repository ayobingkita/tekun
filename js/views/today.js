// The dashboard: what to do now, something to try, this week, and anything due.
import { h, icon, linkButton, formatDate, plural } from '../ui.js';
import { completed, nextPlannedDay, nextSession, planWeek, streak, weekStart, daysPracticed, goalFor, STEP_NAMES, STEPS } from '../schedule.js';
import { getSession, unitOf } from '../course.js';
import { openItems } from '../homework.js';
import { dropScene } from '../scenes.js';
import { hueOf, unitIcon } from '../tiles.js';
import { demoSlot, dueLabel } from './parts.js';

function hero(ctx, flash) {
  const { state, today } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  const doneToday = state.log.some((e) => e.date === today);
  // Right after finishing, show the unit that just gained a block.
  const finished = flash?.counted ? unitOf(flash.session) : null;
  const built = finished?.sessions.filter((n) => done.has(n)).length;
  const moment = finished && dropScene(finished.n, built, { label: `${finished.title}: ${built} of 4 blocks built` });

  if (!next) {
    return h('section', { class: 'today-main' }, moment,
      h('h1', {}, 'You built the whole course'),
      h('p', {}, 'Every block is in place. Keep your eval, your projects and your next user.'),
      linkButton('See your projects', '#homework'),
      demoSlot(18));
  }

  const session = getSession(next);
  const unit = unitOf(next);
  const draft = state.draft?.session === next ? state.draft : null;
  const planned = nextPlannedDay(state.weekdays, today, doneToday);
  const label = draft && draft.step > 0 ? 'Continue' : doneToday ? 'Do one more' : 'Start';
  const where = finished ? `${built === 4 ? 'Unit finished' : 'Block added'}. Next in ${unit.title}`
    : doneToday ? `Done for today. Next: ${formatDate(planned)}`
      : `${unit.title}, session ${next} of 72`;
  const doing = draft && draft.step > 0 ? `You are on: ${STEP_NAMES[STEPS[Math.min(draft.step, STEPS.length - 1)]].toLowerCase()}.` : 'A short lesson, a quiz and one real task.';

  return h('section', { class: 'today-main', 'data-hue': hueOf(unit.n) },
    moment,
    h('p', { class: 'unit-line' }, where),
    h('h1', {}, session.t),
    h('p', {}, session.goal),
    h('p', { class: 'hint num' }, `About ${state.minutes} minutes. ${doing}`),
    h('p', {}, linkButton(`${label} session`, `#session/${next}`, { variant: doneToday ? 'quiet' : 'primary', 'data-key': 'start' })),
    demoSlot(unit.n));
}

function week(ctx) {
  const { state, today } = ctx;
  const start = weekStart(today);
  const goal = goalFor(state.goalHistory, start);
  const count = daysPracticed(state.log, start).length;
  const weeks = streak(state.log, state.goalHistory, today);
  // Days from before the first visit were never missed, so they are left out.
  const rows = planWeek(state, today).filter((d) => (d.planned && d.key >= state.since) || d.done || d.today);
  const fill = h('span', { class: 'bar-fill' });
  fill.style.setProperty('--v', Math.min(1, count / goal));

  return h('section', { class: 'week' },
    h('h2', {}, 'This week'),
    h('p', { class: 'week-count num' }, h('span', {}, `${count} of ${plural(goal, 'day')}`), weeks > 0 && h('span', {}, `${plural(weeks, 'week')} in a row`)),
    h('span', { class: 'bar', role: 'progressbar', 'aria-label': 'Weekly goal', 'aria-valuemin': 0, 'aria-valuemax': goal, 'aria-valuenow': Math.min(count, goal) }, fill),
    h('ul', { class: 'days-list' }, rows.map((day) => {
      const n = day.done ? day.sessions.at(-1) : day.next;
      const title = n ? getSession(n)?.t ?? `Session ${n}` : null;
      const note = title ?? (day.today ? 'Rest day' : day.past ? 'Missed, the session waits for you' : '');
      return h('li', { class: [day.done && 'done', day.today && 'today', !day.done && day.past && 'past'].filter(Boolean).join(' ') },
        h('span', { class: 'mark', 'aria-hidden': 'true' }, day.done && icon('check')),
        h('span', { class: 'day' }, formatDate(day.key, 'weekday'), h('span', { class: 'sr-only' }, day.done ? ' done' : '')),
        h('span', { class: 'what' }, note));
    })));
}

function due(ctx) {
  const items = openItems(ctx.state.homework).slice(0, 2);
  if (!items.length) return null;
  return h('section', { class: 'due' },
    h('h2', {}, 'Homework'),
    h('ul', { class: 'rows' }, items.map((item) => h('li', {},
      h('a', { class: 'row-link', href: `#homework/${item.session}` },
        unitIcon(unitOf(item.session).n),
        h('span', { class: 'what' },
          h('strong', {}, getSession(item.session)?.t ?? `Session ${item.session}`),
          h('span', { class: item.due && item.due <= ctx.today ? 'hint alert' : 'hint' }, dueLabel(item, ctx.today))))))));
}

export function todayView(ctx) {
  const flash = ctx.takeFlash();
  return {
    title: 'Today',
    el: h('div', { class: 'page dashboard' }, hero(ctx, flash), h('div', { class: 'side' }, week(ctx), due(ctx))),
  };
}
