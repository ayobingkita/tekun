// Tools and free courses, one line each on when to use them.
import { h, extLink, icon, formatDate } from '../ui.js';
import TOOLBOX from '../data/toolbox.js';
import { MODELS, CHECKED } from '../facts.js';
import { kubi } from '../kubi.js';
import { hueOf } from '../tiles.js';

export function toolboxView() {
  return {
    title: 'Toolbox',
    el: h('div', { class: 'page narrow' },
      h('header', { class: 'page-head' },
        kubi({ cls: 'kubi-small', prop: 'case' }),
        h('h1', {}, 'Toolbox'),
        h('p', { class: 'muted' }, `Checked on ${formatDate(CHECKED, 'long')}. Free plans and prices change, so confirm on the site.`)),
      TOOLBOX.map(([group, rows], i) => h('section', { 'data-hue': hueOf(i + 1) },
        h('h2', { class: 'group-title' }, group),
        h('ul', { class: 'rows' }, rows.map(([name, url, use, cost]) => h('li', {},
          extLink(url, { class: 'row-link' },
            h('span', { class: 'tile tile-small letter', 'aria-hidden': 'true' }, icon(`tool-${i}`)),
            h('span', { class: 'what' }, h('strong', {}, name), h('span', { class: 'hint' }, use)),
            h('span', { class: 'cost' }, cost),
            icon('external'))))))),
      h('section', {},
        h('h2', {}, 'Claude models'),
        h('div', { class: 'table-wrap', tabindex: 0 }, h('table', {},
          h('thead', {}, h('tr', {}, ['Model', 'Good for', 'In', 'Out'].map((t) => h('th', { scope: 'col' }, t)))),
          h('tbody', {}, MODELS.map((m) => h('tr', {}, h('th', { scope: 'row' }, m.name.replace('Claude ', '')), h('td', {}, m.use), h('td', { class: 'num' }, `$${m.input}`), h('td', { class: 'num' }, `$${m.output}`)))))),
        h('p', { class: 'hint' }, 'API price in US dollars per million tokens. Chat plans are billed differently.'))),
  };
}
