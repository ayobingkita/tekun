import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, completed, doneMinutes, firstGoals, history, nextPlannedDay, nextSession, planWeek, splitMinutes, streak, suggestAdvance, weekStart } from '../js/schedule.js';
import { nextLevel, placeLevel, skillScores } from '../js/placement.js';
import { recallFor, recordAnswer, shuffledOrder } from '../js/quiz.js';
import { assign, feedbackPrompt, openItems, status } from '../js/homework.js';
import { makeICS } from '../js/calendar.js';
import { defaultState, exportJSON, importJSON, load, safeUrl, sanitize, save, BACKUP_KEY, KEY } from '../js/store.js';

// 2026-12-28 is a Monday.
const MON = '2026-12-28';
const entry = (date, session, counted = true) => ({ date, session, counted, minutes: 30 });

test('weeks start on Monday and cross the year', () => {
  assert.equal(weekStart('2027-01-03'), MON);
  assert.equal(addDays(MON, 7), '2027-01-04');
});

test('next session skips done ones and respects the start point', () => {
  const log = [entry(MON, 25), entry(MON, 26, false)];
  assert.equal(nextSession(log, 25), 26);
  assert.equal(nextSession([], 49), 49);
  assert.equal(nextSession([entry(MON, 72)], 72), null);
  assert.deepEqual([...completed(log)], [25]);
});

test('a week plan puts upcoming sessions on the days ahead', () => {
  const state = { log: [entry(MON, 1)], weekdays: [0, 2, 4], start: 1 };
  const week = planWeek(state, addDays(MON, 1));
  assert.deepEqual(week[0].sessions, [1]);
  assert.equal(week[0].next, null);
  assert.equal(week[2].next, 2);
  assert.equal(week[4].next, 3);
  assert.equal(week[1].next, null);
});

test('a missed day never skips a session', () => {
  const week = planWeek({ log: [], weekdays: [0, 2], start: 1 }, addDays(MON, 1));
  assert.equal(week[0].next, null);
  assert.equal(week[2].next, 1);
});

test('the streak counts weeks that met their goal', () => {
  const goals = [{ from: addDays(MON, -14), goal: 2 }];
  const log = [-14, -13, -7, -5, 0].map((d) => entry(addDays(MON, d), 1));
  assert.equal(streak(log, goals, addDays(MON, 1)), 2);
  assert.equal(streak([...log, entry(addDays(MON, 1), 2)], goals, addDays(MON, 1)), 3);
  assert.equal(streak([], goals, MON), 0);
});

test('a first week started late asks only for the days left', () => {
  const [first, second] = firstGoals([0, 2, 4], addDays(MON, 3));
  assert.deepEqual(first, { from: MON, goal: 1 });
  assert.deepEqual(second, { from: addDays(MON, 7), goal: 3 });
});

test('history, planned day, minutes and move-on default', () => {
  assert.equal(history([entry(MON, 1)], [{ from: MON, goal: 1 }], MON).at(-1).met, true);
  assert.equal(nextPlannedDay([2], MON, false), addDays(MON, 2));
  assert.equal(nextPlannedDay([0], MON, true), addDays(MON, 7));
  for (const total of [20, 30, 45, 60]) {
    const parts = splitMinutes(total);
    assert.equal(doneMinutes({ recall: true, learn: true, check: true, practise: true, homework: true }, parts), total);
  }
  assert.equal(suggestAdvance({ learn: true, check: true }, 'right'), true);
  assert.equal(suggestAdvance({ learn: true, check: true }, 'hard'), false);
});

test('placement moves up on a pass, down on a fail, and places one above', () => {
  assert.equal(nextLevel({}, 'intermediate'), 'intermediate');
  assert.equal(nextLevel({ intermediate: 5 }, 'intermediate'), 'advanced');
  assert.equal(nextLevel({ intermediate: 4 }, 'intermediate'), 'beginner');
  assert.equal(nextLevel({ intermediate: 4, beginner: 6 }, 'intermediate'), null);
  assert.equal(placeLevel({ beginner: 3 }), 'beginner');
  assert.equal(placeLevel({ beginner: 5 }), 'intermediate');
  assert.equal(placeLevel({ intermediate: 6, advanced: 1 }), 'advanced');
  assert.equal(placeLevel({ advanced: 6 }), 'advanced');
  assert.deepEqual(skillScores([{ skill: 'agents', right: true }]).agents, [1, 1]);
});

test('missed questions come back until right', () => {
  let review = recordAnswer([], 1, 0, false);
  review = recordAnswer(review, 2, 1, false);
  assert.deepEqual(recallFor(review, new Set([1, 2]), 3), review);
  assert.equal(recordAnswer(review, 1, 0, true).length, 1);
  assert.equal(recallFor([], new Set(), 1).length, 0);
  assert.equal(recallFor([], new Set([1, 2]), 3).length, 1);
  assert.deepEqual([...shuffledOrder(3)].sort(), [0, 1, 2]);
});

test('homework is due on the next learning day and the feedback prompt carries the answer', () => {
  const all = assign({}, 1, [0, 2], MON);
  assert.equal(all['1'].due, addDays(MON, 2));
  assert.equal(assign(all, 1, [4], addDays(MON, 1)), all);
  assert.equal(status(all['1'], addDays(MON, 3)), 'late');
  assert.equal(openItems(all)[0].session, 1);
  const prompt = feedbackPrompt({ t: 'T', hw: { task: 'Do it', check: ['a', 'b', 'c'] } }, 'my words');
  assert.match(prompt, /my words/);
  assert.match(prompt, /1\. a/);
});

test('the calendar file repeats weekly on the chosen days', () => {
  const ics = makeICS({ weekdays: [4, 0, 2], time: '07:30', minutes: 30, today: addDays(MON, 1), now: new Date('2026-12-29T01:02:03Z') });
  assert.match(ics, /RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR\r\n/);
  assert.match(ics, /DTSTART:20261230T073000\r\n/);
  assert.match(ics, /DTSTAMP:20261229T010203Z\r\n/);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.endsWith('END:VCALENDAR\r\n'));
});

const memory = (seed = {}) => ({ data: { ...seed }, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = v; } });

test('state survives save, load, export and import', () => {
  const storage = memory();
  const state = { ...defaultState(MON), setup: true, log: [{ id: 'a', ...entry(MON, 3), rating: 'easy', note: '', quiz: { right: 2, total: 3 } }] };
  assert.equal(save(storage, state), true);
  assert.deepEqual(load(storage, MON).state.log, state.log);
  assert.deepEqual(importJSON(exportJSON(state), MON).log, state.log);
  assert.throws(() => importJSON('{"app":"lancar","data":{}}'), /not a SENP\.AI backup/);
  assert.throws(() => importJSON('nope'), /not a SENP\.AI backup/);
});

test('damaged or hostile data is cleaned, and a corrupt save is kept aside', () => {
  const clean = sanitize({ weekdays: [9, 'x'], minutes: 7, log: [{ date: 'no', session: 1 }, entry(MON, 999)], projects: [{ url: 'javascript:alert(1)' }], homework: { 80: {} } }, MON);
  assert.deepEqual(clean.weekdays, [0, 2, 4]);
  assert.equal(clean.minutes, 30);
  assert.deepEqual(clean.log, []);
  assert.deepEqual(clean.projects, []);
  assert.deepEqual(clean.homework, {});
  const storage = memory({ [KEY]: '{broken' });
  assert.equal(load(storage, MON).recovered, true);
  assert.equal(storage.data[BACKUP_KEY], '{broken');
  assert.equal(safeUrl('github.com/me'), 'https://github.com/me');
});
