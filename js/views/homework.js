// Open and finished homework, and links to the things you made.
import { h, icon, button, extLink, confirmButton, newId, toast } from '../ui.js';
import { getSession, unitOf } from '../course.js';
import { kubi } from '../kubi.js';
import { hueOf, unitIcon } from '../tiles.js';
import { openItems, hwKey } from '../homework.js';
import { safeUrl } from '../store.js';
import { dueLabel } from './parts.js';
import { homeworkEditor } from './work.js';

function entry(ctx, n, item) {
  const session = getSession(n);
  const body = h('div', { class: 'entry-body' });
  const box = h('details', {
    class: 'entry',
    'data-hue': hueOf(unitOf(n).n),
    open: ctx.route.n === n,
    ontoggle: () => {
      if (box.open && !body.firstChild) fill();
    },
  },
  h('summary', {},
    unitIcon(unitOf(n).n),
    h('span', { class: 'what' }, h('strong', {}, session.t), h('span', { class: !item.done && item.due && item.due <= ctx.today ? 'hint alert' : 'hint' }, dueLabel(item, ctx.today))),
    h('span', { class: 'chevron', 'aria-hidden': 'true' }, icon('arrow'))),
  body);

  function fill() {
    body.append(
      homeworkEditor(ctx, n, session),
      button(item.done ? 'Reopen' : 'Mark as done', {
        variant: item.done ? 'quiet' : 'primary',
        iconName: item.done ? 'again' : 'check',
        onclick: () => {
          const key = hwKey(n);
          ctx.state.homework = { ...ctx.state.homework, [key]: { ...ctx.state.homework[key], done: item.done ? null : ctx.today } };
          ctx.commit();
          ctx.render();
        },
      }));
  }
  if (box.open) fill();
  return box;
}

function projects(ctx) {
  const { state } = ctx;
  const title = h('input', { class: 'input', maxlength: 120, placeholder: 'Name, for example Prompt kit', 'aria-label': 'Project name' });
  const url = h('input', { class: 'input', type: 'url', inputmode: 'url', placeholder: 'Link', 'aria-label': 'Project link', required: true });
  return h('section', {},
    h('h2', {}, 'Projects'),
    h('p', { class: 'muted' }, 'Every fourth session makes something. Keep the links here for your CV.'),
    state.projects.length > 0 && h('ul', { class: 'projects' }, state.projects.map((p) => h('li', {},
      extLink(p.url, {}, h('span', {}, p.title), icon('external')),
      confirmButton('Remove', 'Tap again to remove', () => {
        state.projects = state.projects.filter((x) => x.id !== p.id);
        ctx.commit();
        ctx.render();
      }, { variant: 'text' })))),
    h('form', {
      class: 'add-project',
      novalidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        const safe = safeUrl(url.value);
        if (!safe) {
          url.setAttribute('aria-invalid', 'true');
          toast('That does not look like a web link.');
          return;
        }
        state.projects = [...state.projects, { id: newId(), title: title.value.trim() || new URL(safe).hostname, url: safe }];
        ctx.commit();
        ctx.render();
      },
    }, title, url, h('button', { type: 'submit', class: 'btn btn-quiet' }, icon('plus'), h('span', {}, 'Add link'))));
}

export function homeworkView(ctx) {
  const all = ctx.state.homework;
  const open = openItems(all);
  const done = Object.entries(all)
    .filter(([, item]) => item.assigned && item.done)
    .map(([key, item]) => ({ session: Number(key), ...item }))
    .sort((a, b) => b.done.localeCompare(a.done));
  return {
    title: 'Homework',
    el: h('div', { class: 'page narrow' },
      h('header', { class: 'page-head' },
        h('h1', {}, 'Homework'),
        !open.length && h('p', { class: 'muted' }, 'Nothing open. Homework appears here when you finish a session.')),
      !open.length && h('div', { class: 'nap' }, kubi({ mood: 'nap' })),
      open.length > 0 && h('section', {}, h('div', { class: 'perch' }, kubi({ cls: 'kubi-small' })), open.map((item) => entry(ctx, item.session, item))),
      done.length > 0 && h('details', { class: 'finished', open: done.some((d) => d.session === ctx.route.n) },
        h('summary', {}, `Finished (${done.length})`),
        done.map((item) => entry(ctx, item.session, item))),
      projects(ctx)),
  };
}
