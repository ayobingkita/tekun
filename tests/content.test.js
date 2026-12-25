import test from 'node:test';
import assert from 'node:assert/strict';
import level1 from '../js/data/level1.js';
import level2 from '../js/data/level2.js';
import level3 from '../js/data/level3.js';
import pretest from '../js/data/pretest.js';
import toolbox from '../js/data/toolbox.js';
import { UNITS } from '../js/course.js';
import { LEVELS, SKILLS } from '../js/placement.js';

const sessions = [...level1, ...level2, ...level3];
const PICS = ['flow', 'stack', 'cycle', 'vs'];
const LABS = ['predict', 'context', 'prompt', 'model', 'agent', 'team', 'meaning', 'grader', 'inject'];
const filled = (s) => typeof s === 'string' && s.trim().length > 0;
const unique = (items) => new Set(items.map((s) => s.trim().toLowerCase())).size === items.length;

test('18 units of 4 sessions cover 72 sessions, 24 a level', () => {
  assert.equal(UNITS.length, 18);
  assert.deepEqual(UNITS.flatMap((u) => u.sessions), Array.from({ length: 72 }, (_, i) => i + 1));
  for (const level of [level1, level2, level3]) assert.equal(level.length, 24);
});

test('every session is complete', () => {
  sessions.forEach((s, i) => {
    const at = `session ${i + 1}`;
    for (const key of ['t', 'goal', 'slip', 'id']) assert.ok(filled(s[key]), `${at}: ${key}`);
    assert.ok(SKILLS.includes(s.f), `${at}: skill`);
    assert.ok(s.cards.length >= 3 && s.cards.length <= 4 && s.cards.every((c) => c.every(filled)), `${at}: cards`);
    assert.ok(PICS.includes(s.pic[0]) && s.pic.length >= 4, `${at}: diagram`);
    assert.equal(s.q.length, 3, at);
    for (const q of s.q) assert.ok(q.length === 5 && q.every(filled) && unique(q.slice(1, 4)), `${at}: question`);
    assert.ok(filled(s.real.s) && s.real.steps.length >= 3 && filled(s.real.prompt) && filled(s.real.free), `${at}: practise`);
    assert.ok(filled(s.hw.task) && s.hw.check.length === 3 && filled(s.hw.model), `${at}: homework`);
    if (s.lab) assert.ok(LABS.includes(s.lab), `${at}: lab`);
  });
});

test('each lab appears once, and every fourth session is a project', () => {
  assert.deepEqual(sessions.filter((s) => s.lab).map((s) => s.lab).sort(), [...LABS].sort());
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
  const rows = [...sessions.flatMap((s) => s.q.map((q) => q.slice(1, 4))), ...pretest.map((q) => q.options)];
  const longest = rows.filter(([right, ...wrong]) => wrong.every((w) => right.length > w.length)).length;
  assert.ok(longest / rows.length < 0.5, `right answer is longest in ${longest} of ${rows.length}`);
});

test('toolbox links are https and unique', () => {
  const rows = toolbox.flatMap(([, list]) => list);
  assert.ok(rows.length >= 25);
  assert.ok(rows.every((r) => r.length === 4 && r[1].startsWith('https://')));
  assert.ok(unique(rows.map((r) => r[1])));
});
