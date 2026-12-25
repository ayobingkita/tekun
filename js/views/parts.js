// Pieces shared by several screens.
import { h, icon, choices, button, download, formatDate, toast } from '../ui.js';
import { MINUTES } from '../store.js';
import { makeICS, validTime } from '../calendar.js';
import { SKILLS, SKILL_NAMES } from '../placement.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const field = (label, control, hint) =>
  h('div', { class: 'field' }, h('p', { class: 'field-label' }, label), control, hint && h('p', { class: 'hint' }, hint));

/** Days, minutes and reminder time. `plan` is edited in place; `onchange` runs after each edit. */
export function planForm(plan, onchange) {
  const count = h('p', { class: 'hint' });
  const tell = () => {
    const n = plan.weekdays.length;
    count.textContent = n ? `${n} ${n === 1 ? 'day' : 'days'} a week, about ${Math.ceil(72 / n)} weeks for the whole course` : 'Pick at least one day';
  };
  tell();
  return h('div', { class: 'plan-form' },
    field('Which days', choices('Learning days', DAYS.map((d, i) => [i, d]), plan.weekdays, (days) => {
      plan.weekdays = days;
      tell();
      onchange();
    }, { multi: true, keyPrefix: 'day', cls: 'segmented days' })),
    count,
    field('Minutes each time', choices('Minutes', MINUTES.map((m) => [m, String(m)]), plan.minutes, (m) => {
      plan.minutes = m;
      onchange();
    }, { keyPrefix: 'min' })),
    field('Reminder time', h('input', {
      type: 'time',
      class: 'input time',
      'aria-label': 'Reminder time',
      value: plan.time,
      onchange: (e) => {
        if (validTime(e.target.value)) plan.time = e.target.value;
        onchange();
      },
    })));
}

export const calendarButton = (getPlan, today, variant = 'quiet') =>
  button('Add to calendar', {
    variant,
    iconName: 'calendar',
    before: true,
    onclick: () => {
      const plan = getPlan();
      if (!plan.weekdays.length) return toast('Pick at least one day first.');
      download('tekun-learning-days.ics', 'text/calendar', makeICS({ ...plan, today }));
      toast('Open the downloaded file to add the weekly reminder.');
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
      h('span', { class: 'num' }, total ? `${right}/${total}` : 'not asked'));
  }));
}

/** The small drawing that goes with a lesson: ['flow'|'cycle'|'stack'|'vs', ...labels]. */
export function diagram([kind, ...items]) {
  if (kind === 'vs') {
    const column = (title, list) => h('div', {}, h('p', { class: 'vs-title' }, title), h('ul', {}, list.split('|').map((t) => h('li', {}, t))));
    return h('figure', { class: 'pic pic-vs' }, column(items[0], items[1]), column(items[2], items[3]));
  }
  const list = h('ol', {}, items.map((text, i) => {
    const li = h('li', {}, text);
    li.style.setProperty('--i', i);
    return li;
  }));
  return h('figure', { class: `pic pic-${kind}` }, list,
    kind === 'cycle' && h('figcaption', {}, icon('again'), 'then round again'));
}

export const dueLabel = (item, today) => {
  if (item.done) return `Done ${formatDate(item.done)}`;
  if (!item.due) return 'No date';
  if (item.due === today) return 'Due today';
  return item.due < today ? `Late, was due ${formatDate(item.due)}` : `Due ${formatDate(item.due)}`;
};
