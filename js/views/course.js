// The shelf of 18 units, and the demo and four sessions inside one unit.
import { h, icon, linkButton, plural } from '../ui.js';
import { UNITS, getSession } from '../course.js';
import { LEVELS, LEVEL_NAMES, START } from '../placement.js';
import { completed, nextSession } from '../schedule.js';
import { kubi } from '../kubi.js';
import { hueOf, unitIcon } from '../tiles.js';
import { demoSlot } from './parts.js';

// The tapped icon grows into the unit's heading where the browser supports view transitions.
const grow = (event) => {
  for (const el of document.querySelectorAll('.unit-icon')) el.style.viewTransitionName = '';
  event.currentTarget.querySelector('.unit-icon').style.viewTransitionName = 'unit-art';
};

function shelf(ctx) {
  const { state } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  return h('div', { class: 'page narrow' },
    h('header', { class: 'page-head' },
      h('h1', {}, 'Course'),
      h('p', { class: 'muted' }, `${plural(done.size, 'session')} of 72 finished. Each one adds a block.`)),
    LEVELS.map((level) => h('section', {},
      h('h2', { class: 'group-title' }, LEVEL_NAMES[level]),
      START[level] + 23 < state.start && h('p', { class: 'hint' }, 'Before your starting point. Open any unit if you want to review it.'),
      h('ul', { class: 'rows' }, UNITS.filter((u) => u.level === level).map((unit) => {
        const built = unit.sessions.filter((n) => done.has(n)).length;
        const current = unit.sessions.includes(next);
        return h('li', {},
          h('a', { href: `#course/${unit.n}`, class: 'row-link', 'data-key': `unit-${unit.n}`, onclick: grow },
            unitIcon(unit.n),
            h('span', { class: 'what' }, h('strong', {}, unit.title), h('span', { class: 'hint' }, current ? `You are here. ${unit.line}` : unit.line)),
            current && h('span', { class: 'row-kubi' }, kubi({ cls: 'kubi-small' })),
            built > 0 && h('span', { class: 'row-count num', 'aria-hidden': 'true' }, `${built}/4`),
            h('span', { class: 'sr-only' }, `${built} of 4 finished`)));
      })))));
}

function unitPage(ctx, unit) {
  const { state } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  const built = unit.sessions.filter((n) => done.has(n)).length;
  const mark = unitIcon(unit.n);
  mark.style.viewTransitionName = 'unit-art';
  return h('div', { class: 'page narrow', 'data-hue': hueOf(unit.n) },
    linkButton('Course', '#course', { variant: 'text', iconName: 'back', before: true }),
    h('header', { class: 'page-head' }, mark, h('h1', {}, unit.title), h('p', { class: 'muted' }, unit.line)),
    demoSlot(unit.n),
    h('p', { class: 'hint num' }, `${built} of 4 blocks built`),
    h('ol', { class: 'session-list' }, unit.sessions.map((n) => {
      const session = getSession(n);
      return h('li', { class: done.has(n) ? 'done' : n === next ? 'next' : '' },
        h('a', { class: 'row-link', href: `#session/${n}` },
          h('span', { class: 'mark', 'aria-hidden': 'true' }, done.has(n) ? icon('check') : h('span', { class: 'num' }, String(n))),
          h('span', { class: 'what' }, h('strong', {}, session.t), h('span', { class: 'hint' }, session.goal)),
          h('span', { class: 'sr-only' }, done.has(n) ? 'finished' : n === next ? 'next' : '')));
    })));
}

export function courseView(ctx) {
  const unit = UNITS[ctx.route.n - 1];
  return unit ? { title: unit.title, hue: hueOf(unit.n), el: unitPage(ctx, unit) } : { title: 'Course', el: shelf(ctx) };
}
