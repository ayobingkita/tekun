// The dashboard: what to do now, this week, and anything due.
import { h, icon, linkButton, formatDate, plural } from '../ui.js';
import { completed, nextPlannedDay, nextSession, planWeek, streak, weekStart, daysPracticed, goalFor, splitMinutes, STEPS, STEP_NAMES } from '../schedule.js';
import { getSession, unitOf } from '../course.js';
import { openItems } from '../homework.js';
import { kubi } from '../kubi.js';
import { arcTiles, hueOf, tile } from '../tiles.js';
import { rest, scene } from '../scenes.js';
import { dueLabel } from './parts.js';

/** The arc of unit tiles with Kubi in front. Kubi naps once today's learning is done. */
const arc = (unit, mood) => rest(h('div', { class: 'arc' }, arcTiles(unit), kubi({ mood })));

function hero(ctx, flash) {
  const { state, today } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  const doneToday = state.log.some((e) => e.date === today);
  // Right after finishing, show the unit that just gained a block.
  const unit = flash ? unitOf(flash.session) : unitOf(next ?? 72);
  const built = unit.sessions.filter((n) => done.has(n)).length;
  const art = flash?.counted
    ? scene(unit.n, built, { celebrate: true, label: `${unit.title}: ${built} of 4 blocks built` })
    : arc(unit.n, doneToday ? 'nap' : 'idle');

  if (!next) {
    return h('section', { class: 'today-main' }, art,
      h('h1', {}, 'You built the whole course'),
      h('p', {}, 'Every block is in place. Keep your eval, your projects and your next user.'),
      linkButton('See your projects', '#homework'));
  }

  const session = getSession(next);
  const nextUnit = unitOf(next);
  const draft = state.draft?.session === next ? state.draft : null;
  const parts = splitMinutes(state.minutes);
  const planned = nextPlannedDay(state.weekdays, today, doneToday);
  const label = draft && draft.step > 0 ? 'Continue' : doneToday ? 'Do one more' : 'Start';
  const where = flash ? `${built === 4 ? 'Unit finished' : 'Block added'}. Next in ${nextUnit.title}`
    : doneToday ? `Done for today. Next: ${formatDate(planned)}`
      : `${nextUnit.title}, session ${next} of 72`;

  return h('section', { class: 'today-main', 'data-hue': hueOf(nextUnit.n) },
    art,
    h('h1', {}, session.t),
    h('p', {}, session.goal),
    h('ol', { class: flash?.counted ? 'steps-preview still' : 'steps-preview', 'aria-label': 'Steps in this session' }, STEPS.map((s, i) => {
      const brick = h('span', { class: 'brick', 'aria-hidden': 'true' }, icon(draft?.done[s] ? 'check' : `step-${s}`));
      brick.style.setProperty('--i', i);
      return h('li', { class: draft?.done[s] ? 'done' : '' }, brick, h('span', {}, STEP_NAMES[s]), h('span', { class: 'num' }, `${parts[s]} min`));
    })),
    linkButton(`${label} session`, `#session/${next}`, { variant: doneToday ? 'quiet' : 'primary', 'data-key': 'start' }),
    h('p', { class: 'where' }, where));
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
        tile(unitOf(item.session).n, 'tile-small'),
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
