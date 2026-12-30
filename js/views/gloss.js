// Turns glossary terms inside lesson text into buttons that show what the word means.
import { h } from '../ui.js';
import { getGlossary } from '../course.js';

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Each glossary row is [meaning, form, other forms...]. */
function term(text, meaning) {
  const note = h('span', { class: 'term-note', hidden: true }, meaning);
  const btn = h('button', {
    type: 'button',
    class: 'term',
    'aria-expanded': 'false',
    onclick: () => {
      note.hidden = !note.hidden;
      btn.setAttribute('aria-expanded', String(!note.hidden));
    },
  }, text);
  return [btn, note];
}

export function glossed(text, seen = new Set()) {
  const rows = getGlossary();
  const forms = rows.flatMap((row) => row.slice(1).map((form) => [form.toLowerCase(), row]));
  if (!forms.length) return text;
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}_-])(${forms.map(([f]) => f).sort((a, b) => b.length - a.length).map(escape).join('|')})(?![\\p{L}\\p{N}_-])`, 'giu');
  const lookup = new Map(forms);
  return text.split(pattern).map((part, i) => {
    const row = i % 2 ? lookup.get(part.toLowerCase()) : null;
    if (!row || seen.has(row)) return part;
    seen.add(row);
    return term(part, row[0]);
  });
}
