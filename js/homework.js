// Homework rules. An item exists once a learner writes in it or finishes the session;
// it only counts as set once it has an assigned date.
import { nextPlannedDay } from './schedule.js';
import { t } from './i18n.js';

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
  t('You are a fair, direct reviewer of my AI course homework.', 'Kamu penilai PR kursus AI saya: adil dan terus terang. Saya pemula, pakai bahasa sehari-hari.'),
  `${t('Lesson', 'Pelajaran')}: ${session.t}`,
  `${t('Task', 'Tugas')}: ${session.hw.task}`,
  t('Checklist:', 'Daftar periksa:'),
  ...session.hw.check.map((c, i) => `${i + 1}. ${c}`),
  '',
  t('My answer:', 'Jawaban saya:'),
  answer.trim() || t('(paste your answer here)', '(tempel jawabanmu di sini)'),
  '',
  t('For each checklist item say met or not met, with one sentence of evidence from my answer. Then give the single change that would improve it most. Do not rewrite it for me.',
    'Untuk setiap butir, bilang terpenuhi atau belum, dengan satu kalimat bukti dari jawaban saya. Lalu sebutkan satu perubahan yang paling berpengaruh. Jangan tulis ulang jawaban saya.'),
].join('\n');
