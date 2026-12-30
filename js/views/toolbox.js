// Tools and free courses, one line each on when to use them.
import { h, extLink, icon, formatDate } from '../ui.js';
import TOOLBOX from '../data/toolbox.js';
import { MODELS, CHECKED } from '../facts.js';
import { kubi } from '../kubi.js';
import { t } from '../i18n.js';

export function toolboxView() {
  return {
    title: t('Toolbox', 'Alat'),
    el: h('div', { class: 'page narrow' },
      h('header', { class: 'page-head' },
        h('h1', {}, t('Toolbox', 'Alat')),
        h('p', { class: 'muted' }, t(`Checked on ${formatDate(CHECKED, 'long')}. Free plans and prices change, so confirm on the site.`, `Dicek pada ${formatDate(CHECKED, 'long')}. Paket gratis dan harga bisa berubah, jadi pastikan lagi di situsnya.`))),
      TOOLBOX.map(([group, rows], i) => h('section', {},
        h('h2', {}, group),
        i === 0 && h('div', { class: 'perch on-title' }, kubi({ cls: 'kubi-small' })),
        h('ul', { class: 'rows' }, rows.map(([name, url, use, cost]) => h('li', {},
          extLink(url, { class: 'row-link' },
            h('span', { class: 'what' }, h('strong', {}, name), h('span', { class: 'hint' }, use)),
            h('span', { class: 'cost' }, cost),
            icon('external'))))))),
      h('section', {},
        h('h2', {}, t('Claude models', 'Model Claude')),
        h('div', { class: 'table-wrap', tabindex: 0 }, h('table', {},
          h('thead', {}, h('tr', {}, ['Model', t('Good for', 'Cocok untuk'), t('In', 'Masuk'), t('Out', 'Keluar')].map((label) => h('th', { scope: 'col' }, label)))),
          h('tbody', {}, MODELS.map((m) => h('tr', {}, h('th', { scope: 'row' }, m.name.replace('Claude ', '')), h('td', {}, m.use), h('td', { class: 'num' }, `$${m.input}`), h('td', { class: 'num' }, `$${m.output}`)))))),
        h('p', { class: 'hint' }, t('API price in US dollars per million tokens. Chat plans are billed differently.', 'Harga API dalam dolar AS per satu juta token. Paket chat ditagih dengan cara lain.')))),
  };
}
