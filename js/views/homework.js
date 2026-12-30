// Open and finished homework, and links to the things you made.
import { h, icon, button, extLink, confirmButton, newId, toast } from '../ui.js';
import { getSession, unitOf } from '../course.js';
import { kubi } from '../kubi.js';
import { hueOf, unitIcon } from '../tiles.js';
import { openItems, hwKey } from '../homework.js';
import { t } from '../i18n.js';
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
      button(item.done ? t('Reopen', 'Buka lagi') : t('Mark as done', 'Tandai selesai'), {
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
  const title = h('input', { class: 'input', maxlength: 120, placeholder: t('Name, for example Prompt kit', 'Nama, misalnya Kit prompt'), 'aria-label': t('Project name', 'Nama proyek') });
  const url = h('input', { class: 'input', type: 'url', inputmode: 'url', placeholder: 'Link', 'aria-label': t('Project link', 'Link proyek'), required: true });
  return h('section', {},
    h('h2', {}, t('Projects', 'Proyek')),
    h('p', { class: 'muted' }, t('Every fourth session is a project. Save its link here for your CV.', 'Setiap sesi keempat adalah proyek. Simpan link-nya di sini untuk CV-mu.')),
    state.projects.length > 0 && h('ul', { class: 'projects' }, state.projects.map((p) => h('li', {},
      extLink(p.url, {}, h('span', {}, p.title), icon('external')),
      confirmButton(t('Remove', 'Hapus'), t('Tap again to remove', 'Ketuk lagi untuk menghapus'), () => {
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
          toast(t('That does not look like a web link.', 'Itu tidak terlihat seperti link web.'));
          return;
        }
        state.projects = [...state.projects, { id: newId(), title: title.value.trim() || new URL(safe).hostname, url: safe }];
        ctx.commit();
        ctx.render();
      },
    }, title, url, h('button', { type: 'submit', class: 'btn btn-quiet' }, icon('plus'), h('span', {}, t('Add link', 'Tambah link')))));
}

export function homeworkView(ctx) {
  const all = ctx.state.homework;
  const open = openItems(all);
  const done = Object.entries(all)
    .filter(([, item]) => item.assigned && item.done)
    .map(([key, item]) => ({ session: Number(key), ...item }))
    .sort((a, b) => b.done.localeCompare(a.done));
  return {
    title: t('Homework', 'PR'),
    el: h('div', { class: 'page narrow' },
      h('header', { class: 'page-head' },
        h('h1', {}, t('Homework', 'PR')),
        !open.length && h('p', { class: 'muted' }, t('Nothing open. Homework appears here when you finish a session.', 'Tidak ada yang tertunda. PR muncul di sini setelah kamu menyelesaikan sesi.'))),
      !open.length && h('div', { class: 'nap' }, kubi({ mood: 'nap' })),
      open.length > 0 && h('section', {}, h('div', { class: 'perch' }, kubi({ cls: 'kubi-small' })), open.map((item) => entry(ctx, item.session, item))),
      done.length > 0 && h('details', { class: 'finished', open: done.some((d) => d.session === ctx.route.n) },
        h('summary', {}, `${t('Finished', 'Selesai')} (${done.length})`),
        done.map((item) => entry(ctx, item.session, item))),
      projects(ctx)),
  };
}
