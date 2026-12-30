import test from 'node:test';
import assert from 'node:assert/strict';
import pretest, { pretest as pretestIn } from '../js/data/pretest.js';
import toolbox from '../js/data/toolbox.js';
import { UNITS } from '../js/course.js';
import { LEVELS, SKILLS } from '../js/placement.js';

const load = async (lang) => (await Promise.all(Array.from({ length: 18 }, (_, i) => import(`../js/data/${lang}/unit${String(i + 1).padStart(2, '0')}.js`))))
  .flatMap((m) => m.default);
const sessions = await load('en');
const indonesian = await load('id');
const BOTH = [['en', sessions], ['id', indonesian]];
// Every session is told as a story and ends with a recap and a worked example.
const words = (card) => [...card.p, card.next ?? ''].join(' ').split(/\s+/).filter(Boolean).length;
const PICS = ['flow', 'stack', 'cycle', 'vs'];
const LABS = ['predict', 'context', 'prompt', 'model', 'agent', 'team', 'meaning', 'grader', 'inject'];
const filled = (s) => typeof s === 'string' && s.trim().length > 0;
const unique = (items) => new Set(items.map((s) => s.trim().toLowerCase())).size === items.length;

test('18 units of 4 sessions cover 72 sessions in both languages', () => {
  assert.equal(UNITS.length, 18);
  assert.deepEqual(UNITS.flatMap((u) => u.sessions), Array.from({ length: 72 }, (_, i) => i + 1));
  for (const [, list] of BOTH) assert.equal(list.length, 72);
});

test('every session is complete', () => {
  for (const [lang, list] of BOTH) list.forEach((s, i) => {
    const at = `${lang} session ${i + 1}`;
    for (const key of ['t', 'goal']) assert.ok(filled(s[key]), `${at}: ${key}`);
    assert.ok(SKILLS.includes(s.f), `${at}: skill`);
    assert.ok(s.cards.length >= 3 && s.cards.length <= 6 && s.cards.every((c) => filled(c.h) && c.p.length && c.p.every(filled)), `${at}: cards`);
    assert.ok(s.slip.p.length && s.slip.p.every(filled), `${at}: slip`);
    assert.ok(PICS.includes(s.pic[0]) && s.pic.length >= 4, `${at}: diagram`);
    assert.equal(s.q.length, 3, at);
    for (const q of s.q) assert.ok(q.length === 6 && q.slice(0, 5).every(filled) && unique(q.slice(1, 4)) && s.cards[q[5]], `${at}: question`);
    assert.ok(filled(s.real.s) && s.real.steps.length >= 3 && filled(s.real.prompt) && filled(s.real.free), `${at}: practise`);
    assert.ok(filled(s.hw.task) && s.hw.check.length === 3 && filled(s.hw.model), `${at}: homework`);
    if (s.lab) assert.ok(LABS.includes(s.lab), `${at}: lab`);
  });
});

test('a story session has screens of a readable length that lead into each other', () => {
  for (const [lang, list] of BOTH) list.forEach((s, i) => {
    const at = `${lang} session ${i + 1}`;
    assert.ok(s.recap, `${at}: not rewritten as a story`);
    assert.equal(s.recap.length, 3, at);
    assert.ok(filled(s.example.q) && filled(s.example.a), `${at}: example`);
    for (const card of s.cards) {
      assert.ok(words(card) >= 40 && words(card) <= 110, `${at}, ${card.h}: ${words(card)} words`);
      assert.ok(filled(card.next), `${at}, ${card.h}: no bridge`);
    }
    assert.ok(s.cards.some((c) => c.pic), `${at}: the diagram is on no card`);
  });
});

test('both languages match card for card', () => {
  sessions.forEach((en, i) => {
    const id = indonesian[i];
    const shape = (s) => [s.f, s.lab ?? '', s.cards.map((c) => [Boolean(c.pic), Boolean(c.lab), Boolean(c.next)]), s.pic.length, s.q.map((q) => q[5]), Boolean(s.recap), Boolean(s.real.code)];
    assert.deepEqual(shape(id), shape(en), `session ${i + 1}`);
  });
});

test('each lab appears once on one card, and every fourth session is a project', () => {
  assert.deepEqual(sessions.filter((s) => s.lab).map((s) => s.lab).sort(), [...LABS].sort());
  for (const s of sessions) assert.equal(s.cards.filter((c) => c.lab).length, s.lab ? 1 : 0, s.t);
  sessions.forEach((s, i) => {
    if (i % 4 === 3) assert.match(s.t, /^(Project|Capstone)/, `session ${i + 1}`);
  });
});

test('no repeated titles or questions', () => {
  assert.ok(unique(sessions.map((s) => s.t)));
  assert.ok(unique([...sessions.flatMap((s) => s.q.map((q) => q[0])), ...pretest.map((q) => q.q)]));
});

test('the pre-test has two sets of six per level covering every skill', () => {
  assert.equal(pretest.length, 36);
  for (const level of LEVELS) for (const n of [0, 1]) {
    const set = pretest.filter((q) => q.level === level && q.set === n);
    assert.equal(set.length, 6);
    assert.deepEqual([...new Set(set.map((q) => q.skill))].sort(), [...SKILLS].sort(), `${level} ${n}`);
  }
  for (const q of pretest) assert.ok(q.options.length === 3 && q.options.every(filled) && unique(q.options), q.q);
});

test('the right answer cannot be spotted by its length', () => {
  for (const [lang, list] of BOTH) {
    const rows = [...list.flatMap((s) => s.q.map((q) => q.slice(1, 4))), ...pretestIn(lang).map((q) => q.options)];
    const longest = rows.filter(([right, ...wrong]) => wrong.every((w) => right.length > w.length)).length;
    assert.ok(longest / rows.length < 0.5, `${lang}: right answer is longest in ${longest} of ${rows.length}`);
  }
});

test('toolbox links are https and unique', () => {
  const rows = toolbox.flatMap(([, list]) => list);
  assert.ok(rows.length >= 25);
  assert.ok(rows.every((r) => r.length === 4 && r[1].startsWith('https://')));
  assert.ok(unique(rows.map((r) => r[1])));
});
