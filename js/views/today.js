// The dashboard: what to do now, something to try, this week, and anything due.
import { h, icon, linkButton, formatDate } from '../ui.js';
import { plural, t } from '../i18n.js';
import { completed, nextPlannedDay, nextSession, planWeek, streak, weekStart, daysPracticed, goalFor, STEP_NAMES, STEPS } from '../schedule.js';
import { getSession, unitOf } from '../course.js';
import { openItems } from '../homework.js';
import { dropScene } from '../scenes.js';
import { hueOf, unitIcon } from '../tiles.js';
import { demoSlot, dueLabel } from './parts.js';

function hero(ctx, flash) {
  const { state, today } = ctx;
  const done = completed(state.log);
  const next = nextSession(state.log, state.start);
  const doneToday = state.log.some((e) => e.date === today);
  // Right after finishing, show the unit that just gained a block.
  const finished = flash?.counted ? unitOf(flash.session) : null;
  const built = finished?.sessions.filter((n) => done.has(n)).length;
  const moment = finished && dropScene(finished.n, built, { label: t(`${finished.title}: ${built} of 4 blocks built`, `${finished.title}: ${built} dari 4 balok terpasang`) });

  if (!next) {
    return h('section', { class: 'today-main' }, moment,
      h('h1', {}, t('You built the whole course', 'Seluruh kursus sudah kamu bangun')),
      h('p', {}, t('All 72 sessions are done. Your project links are under Homework.', 'Semua 72 sesi selesai. Link proyekmu ada di menu PR.')),
      linkButton(t('See your projects', 'Lihat proyekmu'), '#homework'),
      demoSlot(18));
  }

  const session = getSession(next);
  const unit = unitOf(next);
  const draft = state.draft?.session === next ? state.draft : null;
  const planned = nextPlannedDay(state.weekdays, today, doneToday);
  const label = draft && draft.step > 0 ? t('Continue session', 'Lanjutkan sesi') : doneToday ? t('Do one more session', 'Tambah satu sesi') : t('Start session', 'Mulai sesi');
  const where = finished ? `${built === 4 ? t('Unit finished', 'Unit selesai') : t('Block added', 'Balok bertambah')}. ${t('Next in', 'Berikutnya di')} ${unit.title}`
    : doneToday ? `${t('Done for today. Next:', 'Hari ini beres. Berikutnya:')} ${formatDate(planned)}`
      : `${unit.title}, ${t(`session ${next} of 72`, `sesi ${next} dari 72`)}`;
  const doing = draft && draft.step > 0 ? `${t('You are on:', 'Kamu sedang di:')} ${STEP_NAMES[STEPS[Math.min(draft.step, STEPS.length - 1)]].toLowerCase()}.` : t('A short lesson, a quiz and one real task.', 'Pelajaran singkat, kuis, dan satu tugas nyata.');

  return h('section', { class: 'today-main', 'data-hue': hueOf(unit.n) },
    moment,
    h('p', { class: 'unit-line' }, where),
    h('h1', {}, session.t),
    h('p', {}, session.goal),
    h('p', { class: 'hint num' }, `${t(`About ${state.minutes} minutes.`, `Sekitar ${state.minutes} menit.`)} ${doing}`),
    h('p', {}, linkButton(label, `#session/${next}`, { variant: doneToday ? 'quiet' : 'primary', 'data-key': 'start' })),
    demoSlot(unit.n));
}

function week(ctx) {
  const { state, today } = ctx;
  const start = weekStart(today);
  const goal = goalFor(state.goalHistory, start);
  const count = daysPracticed(state.log, start).length;
  const weeks = streak(state.log, state.goalHistory, today);
  // Days from before the first visit were never missed, so they are left out.
  const rows = planWeek(state, today).filter((d) => (d.planned && d.key >= state.since) || d.done || d.today);
  const fill = h('span', { class: 'bar-fill' });
  fill.style.setProperty('--v', Math.min(1, count / goal));

  return h('section', { class: 'week' },
    h('h2', {}, t('This week', 'Minggu ini')),
    h('p', { class: 'week-count num' }, h('span', {}, `${count} ${t('of', 'dari')} ${plural(goal, 'day', 'hari')}`), weeks > 0 && h('span', {}, `${plural(weeks, 'week', 'minggu')} ${t('in a row', 'berturut-turut')}`)),
    h('span', { class: 'bar', role: 'progressbar', 'aria-label': t('Weekly goal', 'Target mingguan'), 'aria-valuemin': 0, 'aria-valuemax': goal, 'aria-valuenow': Math.min(count, goal) }, fill),
    h('ul', { class: 'days-list' }, rows.map((day) => {
      const n = day.done ? day.sessions.at(-1) : day.next;
      const title = n ? getSession(n)?.t ?? `${t('Session', 'Sesi')} ${n}` : null;
      const note = title ?? (day.today ? t('Rest day', 'Hari libur') : day.past ? t('Missed. It is still waiting for you', 'Terlewat. Masih menunggumu') : '');
      return h('li', { class: [day.done && 'done', day.today && 'today', !day.done && day.past && 'past'].filter(Boolean).join(' ') },
        h('span', { class: 'mark', 'aria-hidden': 'true' }, day.done && icon('check')),
        h('span', { class: 'day' }, formatDate(day.key, 'weekday'), h('span', { class: 'sr-only' }, day.done ? t(' done', ' selesai') : '')),
        h('span', { class: 'what' }, note));
    })));
}

function due(ctx) {
  const items = openItems(ctx.state.homework).slice(0, 2);
  if (!items.length) return null;
  return h('section', { class: 'due' },
    h('h2', {}, t('Homework', 'PR')),
    h('ul', { class: 'rows' }, items.map((item) => h('li', {},
      h('a', { class: 'row-link', href: `#homework/${item.session}` },
        unitIcon(unitOf(item.session).n),
        h('span', { class: 'what' },
          h('strong', {}, getSession(item.session)?.t ?? `${t('Session', 'Sesi')} ${item.session}`),
          h('span', { class: item.due && item.due <= ctx.today ? 'hint alert' : 'hint' }, dueLabel(item, ctx.today))))))));
}

export function todayView(ctx) {
  const flash = ctx.takeFlash();
  return {
    title: t('Today', 'Hari ini'),
    el: h('div', { class: 'page dashboard' }, hero(ctx, flash), h('div', { class: 'side' }, week(ctx), due(ctx))),
  };
}
