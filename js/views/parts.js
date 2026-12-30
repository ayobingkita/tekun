// Pieces shared by several screens.
import { h, icon, choices, button, download, formatDate, toast } from '../ui.js';
import { MINUTES } from '../store.js';
import { makeICS, validTime } from '../calendar.js';
import { SKILLS, SKILL_NAMES } from '../placement.js';
import { kubi } from '../kubi.js';
import { LANG, t } from '../i18n.js';

const DAYS = [t('Mon', 'Sen'), t('Tue', 'Sel'), t('Wed', 'Rab'), t('Thu', 'Kam'), t('Fri', 'Jum'), t('Sat', 'Sab'), t('Sun', 'Min')];

export const langSwitch = (ctx) =>
  choices(t('Language', 'Bahasa'), [['en', 'English'], ['id', 'Indonesia']], LANG, (lang) => {
    if (lang !== LANG) ctx.setLang(lang);
  }, { keyPrefix: 'lang', cls: 'segmented lang-switch' });

export const field = (label, control, hint) =>
  h('div', { class: 'field' }, h('p', { class: 'field-label' }, label), control, hint && h('p', { class: 'hint' }, hint));

/** A progress track with Kubi standing on the current part. `set(at, done)` walks it along. */
export function track(names, label, extra = () => null) {
  const walker = h('div', { class: 'walker' }, kubi());
  const list = h('ol', { 'aria-label': label });
  walker.style.setProperty('--of', names.length);
  const el = h('div', { class: 'track' }, walker, list);
  el.set = (at, done = names.map((_, i) => i < at)) => {
    walker.style.setProperty('--at', Math.min(at, names.length - 1));
    list.replaceChildren(...names.map((name, i) => h('li', {
      class: [done[i] && 'done', i === at && 'now'].filter(Boolean).join(' '),
      'aria-current': i === at ? 'step' : false,
    }, h('span', { class: 'seg', 'aria-hidden': 'true' }), h('span', {}, name), extra(i, at))));
  };
  return el;
}

/** The unit's working demo, loaded on demand into a space that is held for it. */
export function demoSlot(unit) {
  const slot = h('div', { class: 'demo-slot' });
  import('../demos.js')
    .then((demos) => slot.replaceChildren(demos.demo(unit)))
    .catch(() => slot.replaceChildren(h('p', { class: 'hint' }, t('The demo could not load. Check your connection, then reload.', 'Demo gagal dimuat. Cek koneksimu, lalu muat ulang.'))));
  return slot;
}

/** Days, minutes and reminder time. `plan` is edited in place; `onchange` runs after each edit. */
export function planForm(plan, onchange) {
  const count = h('p', { class: 'hint' });
  const tell = () => {
    const n = plan.weekdays.length;
    count.textContent = n
      ? t(`${n} ${n === 1 ? 'day' : 'days'} a week, about ${Math.ceil(72 / n)} weeks for the whole course`, `${n} hari seminggu, kira-kira ${Math.ceil(72 / n)} minggu untuk seluruh kursus`)
      : t('Pick at least one day', 'Pilih minimal satu hari');
  };
  tell();
  return h('div', { class: 'plan-form' },
    field(t('Which days', 'Hari apa saja'), choices(t('Learning days', 'Hari belajar'), DAYS.map((d, i) => [i, d]), plan.weekdays, (days) => {
      plan.weekdays = days;
      tell();
      onchange();
    }, { multi: true, keyPrefix: 'day', cls: 'segmented days' })),
    count,
    field(t('Minutes each time', 'Menit per sesi'), choices(t('Minutes', 'Menit'), MINUTES.map((m) => [m, String(m)]), plan.minutes, (m) => {
      plan.minutes = m;
      onchange();
    }, { keyPrefix: 'min' })),
    field(t('Reminder time', 'Jam pengingat'), h('input', {
      type: 'time',
      class: 'input time',
      'aria-label': t('Reminder time', 'Jam pengingat'),
      value: plan.time,
      onchange: (e) => {
        if (validTime(e.target.value)) plan.time = e.target.value;
        onchange();
      },
    })));
}

export const calendarButton = (getPlan, today, variant = 'quiet') =>
  button(t('Add to calendar', 'Tambah ke kalender'), {
    variant,
    iconName: 'calendar',
    before: true,
    onclick: () => {
      const plan = getPlan();
      if (!plan.weekdays.length) return toast(t('Pick at least one day first.', 'Pilih minimal satu hari dulu.'));
      download('senpai-learning-days.ics', 'text/calendar', makeICS({ ...plan, today }));
      toast(t('Open the downloaded file to add the weekly reminder.', 'Buka berkas yang terunduh untuk memasang pengingat mingguan.'));
    },
  });

export function skillBars(skills) {
  return h('ul', { class: 'skills' }, SKILLS.map((skill) => {
    const [right, total] = skills[skill];
    const share = total ? right / total : 0;
    const fill = h('span', { class: 'bar-fill' });
    fill.style.setProperty('--v', share);
    return h('li', {},
      h('span', {}, SKILL_NAMES[skill]),
      h('span', { class: 'bar' }, fill),
      h('span', { class: 'num' }, total ? `${right}/${total}` : t('not asked', 'tidak ditanya')));
  }));
}

/** The drawing that goes with a lesson, built up one step at a time: ['flow'|'cycle'|'stack'|'vs', ...labels]. */
export function diagram([kind, ...items]) {
  let parts;
  let stage;
  if (kind === 'vs') {
    const column = (title, list) => h('div', { class: 'vs-col' }, h('p', { class: 'vs-title' }, title), h('ul', {}, list.split('|').map((item) => h('li', {}, item))));
    parts = [column(items[0], items[1]), column(items[2], items[3])];
    stage = h('div', { class: 'vs-grid' }, parts);
  } else {
    parts = items.map((text, i) => {
      const li = h('li', {}, text);
      li.style.setProperty('--i', i);
      return li;
    });
    stage = h('ol', {}, parts);
  }

  let at = 0;
  const count = h('span', {});
  const arrow = (name, label, move) => h('button', { type: 'button', class: 'round', 'aria-label': label, onclick: () => show(at + move) }, icon(name));
  const back = arrow('back', t('Previous step', 'Langkah sebelumnya'), -1);
  const next = arrow('arrow', t('Next step', 'Langkah berikutnya'), 1);

  function show(step) {
    at = Math.max(0, Math.min(parts.length - 1, step));
    parts.forEach((part, i) => {
      part.classList.toggle('on', i <= at);
      part.classList.toggle('at', i === at);
    });
    back.disabled = at === 0;
    next.disabled = at === parts.length - 1;
    count.textContent = `${t(`Step ${at + 1} of ${parts.length}`, `Langkah ${at + 1} dari ${parts.length}`)}${kind === 'cycle' && next.disabled ? t(', then round again', ', lalu berulang') : ''}`;
  }
  show(0);

  return h('figure', { class: `pic pic-${kind}` },
    h('div', { class: 'pic-stage', 'aria-live': 'polite' }, stage),
    h('figcaption', {}, count, h('span', { class: 'round-group' }, back, next)));
}

export const dueLabel = (item, today) => {
  if (item.done) return t(`Done ${formatDate(item.done)}`, `Selesai ${formatDate(item.done)}`);
  if (!item.due) return t('No date', 'Tanpa tanggal');
  if (item.due === today) return t('Due today', 'Dikumpulkan hari ini');
  return item.due < today
    ? t(`Late, was due ${formatDate(item.due)}`, `Terlambat, tenggatnya ${formatDate(item.due)}`)
    : t(`Due ${formatDate(item.due)}`, `Tenggat ${formatDate(item.due)}`);
};
