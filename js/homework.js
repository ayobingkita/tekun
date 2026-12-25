// Homework rules. An item exists once a learner writes in it or finishes the session;
// it only counts as set once it has an assigned date.
import { nextPlannedDay } from './schedule.js';

export const hwKey = (n) => String(n);
export const blankItem = () => ({ assigned: null, due: null, done: null, answer: '', checks: [false, false, false] });

/** Due on the next planned day after the session. Repeating a session does not move it. */
export function assign(all, n, weekdays, today) {
  const key = hwKey(n);
  const item = all[key] ?? blankItem();
  if (item.assigned) return all;
  return { ...all, [key]: { ...item, assigned: today, due: nextPlannedDay(weekdays, today, true) } };
}

export function status(item, today) {
  if (item.done) return 'done';
  if (!item.due || item.due > today) return 'open';
  return item.due === today ? 'today' : 'late';
}

export const openItems = (all) =>
  Object.entries(all)
    .filter(([, item]) => item.assigned && !item.done)
    .map(([key, item]) => ({ session: Number(key), ...item }))
    .sort((a, b) => String(a.due).localeCompare(String(b.due)) || a.session - b.session);

/** A prompt the learner can paste into their own AI to get the homework reviewed. */
export const feedbackPrompt = (session, answer) => [
  'You are a fair, direct reviewer of my AI course homework.',
  `Lesson: ${session.t}`,
  `Task: ${session.hw.task}`,
  'Checklist:',
  ...session.hw.check.map((c, i) => `${i + 1}. ${c}`),
  '',
  'My answer:',
  answer.trim() || '(paste your answer here)',
  '',
  'For each checklist item say met or not met, with one sentence of evidence from my answer. Then give the single change that would improve it most. Do not rewrite it for me.',
].join('\n');
