import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../js/', import.meta.url);
const files = [...readdirSync(root), ...readdirSync(new URL('views/', root)).map((f) => `views/${f}`)].filter((f) => f.endsWith('.js'));

/** The source without comments and without anything written inside t(...). */
function outsideT(source) {
  const code = source.replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '';
  let depth = 0;
  let quote = '';
  for (let i = 0; i < code.length; i += 1) {
    const c = code[i];
    if (!depth && !quote && c === 't' && code[i + 1] === '(' && !/[\w.]/.test(code[i - 1] ?? '')) {
      depth = 1;
      i += 1;
      continue;
    }
    if (depth) {
      if (quote) {
        if (c === '\\') i += 1;
        else if (c === quote) quote = '';
      } else if (c === '\'' || c === '"' || c === '`') quote = c;
      else if (c === '(') depth += 1;
      else if (c === ')') depth -= 1;
      continue;
    }
    out += c;
  }
  return out;
}

test('screen text is written in both languages', () => {
  const found = [];
  for (const file of files) {
    for (const [text] of outsideT(readFileSync(new URL(file, root), 'utf8')).matchAll(/(['`])[A-Z][a-z’]+ (?:[a-z’]+|\$\{)[^'`\n]*\1/g)) found.push(`${file}: ${text}`);
  }
  assert.deepEqual(found, []);
});
