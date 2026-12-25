// Tiny DOM helpers. User text only ever goes in as text nodes, never as HTML.
import { toUTC } from './schedule.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === false || value === null || value === undefined) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), value);
    else if (key === 'class') el.className = value;
    else if (key in el && typeof value !== 'string') el[key] = value;
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== false && c !== null && c !== undefined && c !== ''));
  return el;
}

export function svg(tag, props = {}, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(props)) {
    if (value !== false && value !== null && value !== undefined) el.setAttribute(key, value);
  }
  el.append(...children.flat(Infinity).filter(Boolean));
  return el;
}

const PATHS = {
  today: 'M4 5h7v7H4zM13 5h7v4h-7zM13 11h7v8h-7zM4 14h7v5H4z',
  course: 'M3 14h8v6H3zM13 14h8v6h-8zM8 5h8v6H8z',
  homework: 'M6 3h9l4 4v14H6zM14 3v5h5M9 14l2 2 4-4',
  toolbox: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16M11 12v3h2v-3',
  progress: 'M5 20v-6M12 20V9M19 20V4',
  check: 'M5 12.5l4.5 4.5L19 7',
  cross: 'M7 7l10 10M17 7L7 17',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  back: 'M20 12H5M11 6l-6 6 6 6',
  external: 'M14 5h5v5M19 5l-8 8M11 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-5',
  copy: 'M9 9h10v11H9zM5 15V4h10v2',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
  again: 'M19 12a7 7 0 1 1-2.2-5.1M19 3v4h-4',
  plus: 'M12 6v12M6 12h12',
  // The five steps of a session.
  'step-recall': 'M19 12a7 7 0 1 1-2.2-5.1M19 3v4h-4',
  'step-learn': 'M12 7c-2-1.6-5-2-8-1v12c3-1 6-.6 8 1 2-1.6 5-2 8-1V6c-3-1-6-.6-8 1zM12 7v12',
  'step-check': 'M4 7l2 2 3-4M4 16l2 2 3-4M13 8h7M13 17h7',
  'step-practise': 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3',
  'step-homework': 'M4 11l8-7 8 7M6 10v10h12V10M10 20v-5h4v5',
  // Toolbox groups.
  'tool-0': 'M4 5h16v11H10l-5 4v-4H4z',
  'tool-1': 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',
  'tool-2': 'M9 8l-5 4 5 4M15 8l5 4-5 4',
  'tool-3': 'M13 3L5 14h6l-1 7 8-11h-6z',
  'tool-4': 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  'tool-5': 'M2 9l10-4 10 4-10 4zM6 11v5c4 3 8 3 12 0v-5',
};

export const icon = (name) =>
  svg('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', class: `icon icon-${name}` }, svg('path', { d: PATHS[name] }));

export const button = (label, { variant = 'primary', iconName, before = false, onclick, ...rest } = {}) =>
  h('button', { type: 'button', class: `btn btn-${variant}`, onclick, ...rest },
    iconName && before && icon(iconName), h('span', {}, label), iconName && !before && icon(iconName));

export const linkButton = (label, href, { variant = 'primary', iconName = 'arrow', before = false, ...rest } = {}) =>
  h('a', { class: `btn btn-${variant}`, href, ...rest },
    iconName && before && icon(iconName), h('span', {}, label), iconName && !before && icon(iconName));

export const extLink = (href, props, ...children) =>
  h('a', { href, target: '_blank', rel: 'noopener noreferrer', ...props }, ...children);

/** A row of choices where one is pressed (or several, when `multi`). */
export function choices(label, options, value, onchange, { multi = false, keyPrefix = label, cls = 'segmented' } = {}) {
  const picked = new Set(multi ? value : value === null || value === undefined ? [] : [value]);
  const group = h('div', { class: cls, role: 'group', 'aria-label': label });
  for (const [optionValue, content] of options) {
    const btn = h('button', {
      type: 'button',
      'aria-pressed': String(picked.has(optionValue)),
      'data-key': `${keyPrefix}-${optionValue}`,
      onclick: () => {
        if (!multi) picked.clear();
        if (multi && picked.has(optionValue)) picked.delete(optionValue);
        else picked.add(optionValue);
        [...group.children].forEach((b, i) => b.setAttribute('aria-pressed', String(picked.has(options[i][0]))));
        onchange(multi ? [...picked].sort() : optionValue);
      },
    }, content);
    group.append(btn);
  }
  return group;
}

/** A button that needs a second tap before doing something destructive. */
export function confirmButton(label, confirmLabel, action, { variant = 'quiet', ...rest } = {}) {
  let armed = false;
  let timer = null;
  const text = h('span', {}, label);
  const btn = h('button', {
    type: 'button',
    class: `btn btn-${variant}`,
    ...rest,
    onclick: () => {
      if (armed) {
        clearTimeout(timer);
        action();
        return;
      }
      armed = true;
      text.textContent = confirmLabel;
      btn.classList.add('armed');
      timer = setTimeout(() => {
        armed = false;
        text.textContent = label;
        btn.classList.remove('armed');
      }, 4000);
    },
  }, text);
  return btn;
}

const DATE_FORMATS = {
  weekday: { weekday: 'short' },
  date: { day: 'numeric', month: 'short' },
  full: { weekday: 'short', day: 'numeric', month: 'short' },
  long: { weekday: 'long', day: 'numeric', month: 'long' },
};

export const formatDate = (key, style = 'full') => new Intl.DateTimeFormat('en-GB', { ...DATE_FORMATS[style], timeZone: 'UTC' }).format(toUTC(key));

export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function toast(message) {
  const host = document.getElementById('toast');
  host.replaceChildren(h('p', {}, message));
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => host.replaceChildren(), 4500);
}

export async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const area = h('textarea', { class: 'sr-only' });
    area.value = value;
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

/** A copy button that shows it worked. */
export function copyButton(label, getText, { variant = 'quiet' } = {}) {
  const text = h('span', {}, label);
  const btn = h('button', {
    type: 'button',
    class: `btn btn-${variant}`,
    onclick: async () => {
      const ok = await copyText(typeof getText === 'function' ? getText() : getText);
      text.textContent = ok ? 'Copied' : 'Select the text and copy it';
      if (ok) document.dispatchEvent(new CustomEvent('kubi', { detail: 'nod' }));
      btn.classList.toggle('copied', ok);
      setTimeout(() => {
        text.textContent = label;
        btn.classList.remove('copied');
      }, 2200);
    },
  }, icon('copy'), text);
  return btn;
}

export function download(name, type, content) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
