import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { assetHash, assetList, root } from '../tools/stamp-sw.mjs';

const read = (path) => readFileSync(new URL(path, root));
const walk = (dir) => readdirSync(new URL(dir, root), { withFileTypes: true })
  .flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
const scripts = walk('js');
const assets = assetList().filter((p) => p !== './').map((p) => p.slice(2));
// Lessons and glossaries are fetched for the unit on screen.
const LAZY = ['js/demos.js', 'js/labs.js', ...scripts.filter((p) => /^js\/data\/(en|id)\//.test(p))];

test('every script parses', () => {
  for (const path of [...scripts, 'sw.js']) execFileSync(process.execPath, ['--check', fileURLToPath(new URL(path, root))]);
});

test('every cached file exists and every script is cached', () => {
  for (const path of assets) assert.ok(existsSync(new URL(path, root)), path);
  for (const path of scripts) assert.ok(assets.includes(path), `${path} is not cached`);
});

test('the offline cache version matches the files (run node tools/stamp-sw.mjs)', () => {
  assert.match(read('sw.js').toString(), new RegExp(`const VERSION = 'tekun-${assetHash()}';`));
});

test('every module is preloaded except the ones loaded on demand', () => {
  const html = read('index.html').toString();
  for (const path of scripts) assert.equal(html.includes(`href="${path}"`), !LAZY.includes(path), path);
});

test('manifest paths are relative so the site works in a subfolder', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const value of [manifest.start_url, manifest.scope, ...manifest.icons.map((i) => i.src)]) assert.ok(!value.startsWith('/'), value);
});

test('a first visit stays under 150 KB compressed', () => {
  // What the first screen loads: page, styles, scripts, its demo, fonts and the small icon.
  const first = ['index.html', 'css/app.css', ...scripts.filter((p) => !LAZY.includes(p)), 'js/demos.js', 'fonts/figtree-latin.woff2', 'fonts/figtree-latin-ext.woff2', 'icons/favicon.svg'];
  const bytes = first.reduce((sum, p) => sum + (p.endsWith('.woff2') ? read(p).length : gzipSync(read(p)).length), 0);
  assert.ok(bytes < 150_000, `${bytes} bytes`);
});

// WCAG contrast for the text colours in both themes.
const css = read('css/app.css').toString();
const tokens = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));
const light = tokens(css.match(/:root \{([\s\S]*?)\}/)[1]);
const dark = { ...light, ...tokens(css.match(/:root\[data-theme='dark'\] \{([\s\S]*?)\}/)[1]) };
const luminance = (hex) => [1, 3, 5]
  .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('text is readable in both themes', () => {
  for (const [name, t] of [['light', light], ['dark', dark]]) {
    for (const [fg, bg] of [['ink', 'page'], ['ink', 'card'], ['ink', 'good-bg'], ['ink', 'bad-bg'], ['ink', 'sunk'], ['muted', 'page'], ['muted', 'card'], ['muted', 'sunk'], ['alert', 'card'], ['on-primary', 'primary']]) {
      assert.ok(contrast(t[fg], t[bg]) >= 4.5, `${name}: ${fg} on ${bg} is ${contrast(t[fg], t[bg]).toFixed(2)}`);
    }
    // Control borders need 3:1 against what surrounds them.
    assert.ok(contrast(t['line-strong'], t.card) >= 3, `${name}: control border ${contrast(t['line-strong'], t.card).toFixed(2)}`);
  }
});

test('every level colour is readable in both themes', () => {
  for (const hue of ['blue', 'green', 'coral']) {
    const lightHue = tokens(css.match(new RegExp(`\\[data-hue='${hue}'\\] \\{([^}]*--hue:[^}]*)\\}`))[1]);
    const darkHue = { ...lightHue, ...tokens(css.match(new RegExp(`:root\\[data-theme='dark'\\]\\[data-hue='${hue}'\\] \\{([^}]*)\\}`))[1]) };
    for (const [name, t, h] of [['light', light, lightHue], ['dark', dark, darkHue]]) {
      for (const [label, fg, bg] of [['hue-ink on page', h['hue-ink'], t.page], ['hue-ink on card', h['hue-ink'], t.card], ['white on the demo stage', '#ffffff', h.stage], ['ink on pale', t.ink, h['hue-pale']]]) {
        assert.ok(contrast(fg, bg) >= 4.5, `${name} ${hue}: ${label} is ${contrast(fg, bg).toFixed(2)}`);
      }
    }
  }
});

test('every unit has its own demo', async () => {
  globalThis.document = { addEventListener() {} }; // enough for the modules to load without a browser
  const { DEMOS } = await import('../js/demos.js');
  const { UNITS } = await import('../js/course.js');
  assert.equal(new Set(DEMOS).size, UNITS.length);
});
