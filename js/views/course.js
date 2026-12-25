// The shelf of 18 units, and the four sessions inside one unit.
import { h, icon, linkButton, plural } from '../ui.js';
import { UNITS, getSession } from '../course.js';
import { LEVELS, LEVEL_NAMES, START } from '../placement.js';
import { completed, nextSession } from '../schedule.js';
import { structure } from '../blocks.js';

function shelf(ctx) {
  const { state } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  return h('div', { class: 'page' },
    h('h1', {}, 'Course'),
    h('p', { class: 'muted' }, `${plural(done.size, 'session')} of 72 finished. Each one adds a block.`),
    LEVELS.map((level) => h('section', { class: 'level' },
      h('h2', {}, LEVEL_NAMES[level]),
      START[level] + 23 < state.start && h('p', { class: 'hint' }, 'Before your starting point. Open any unit if you want to review it.'),
      h('ul', { class: 'shelf' }, UNITS.filter((u) => u.level === level).map((unit) => {
        const built = unit.sessions.filter((n) => done.has(n)).length;
        const current = unit.sessions.includes(next);
        return h('li', {},
          h('a', { href: `#course/${unit.n}`, class: current ? 'unit current' : 'unit', 'data-key': `unit-${unit.n}` },
            structure(unit.n, built, { small: true }),
            h('span', { class: 'unit-name' }, unit.title),
            h('span', { class: 'hint num' }, current ? `You are here, ${built} of 4` : `${built} of 4`)));
      })))));
}

function unitPage(ctx, unit) {
  const { state } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  const built = unit.sessions.filter((n) => done.has(n)).length;
  return h('div', { class: 'page narrow' },
    linkButton('Course', '#course', { variant: 'text', iconName: 'back', before: true }),
    structure(unit.n, built, { label: `${built} of 4 blocks built` }),
    h('h1', {}, unit.title),
    h('p', { class: 'muted' }, unit.line),
    h('ol', { class: 'session-list' }, unit.sessions.map((n) => {
      const session = getSession(n);
      return h('li', { class: done.has(n) ? 'done' : n === next ? 'next' : '' },
        h('a', { href: `#session/${n}` },
          h('span', { class: 'mark', 'aria-hidden': 'true' }, done.has(n) ? icon('check') : h('span', { class: 'num' }, String(n))),
          h('span', { class: 'what' }, h('strong', {}, session.t), h('span', { class: 'hint' }, session.goal)),
          h('span', { class: 'sr-only' }, done.has(n) ? 'finished' : n === next ? 'next' : '')));
    })));
}

export function courseView(ctx) {
  const unit = UNITS[ctx.route.n - 1];
  return unit ? { title: unit.title, el: unitPage(ctx, unit) } : { title: 'Course', el: shelf(ctx) };
}
