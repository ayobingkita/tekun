// First run: three questions, the pre-test, then the weekly plan. Also used to retake the test.
import { h, button, choices } from '../ui.js';
import POOL from '../data/pretest.js';
import { LEVEL_NAMES, LEVELS, START, nextLevel, placeLevel, pickSet, skillScores } from '../placement.js';
import { shuffledOrder } from '../quiz.js';
import { firstGoals } from '../schedule.js';
import { kubi, react } from '../kubi.js';
import { unitIcon } from '../tiles.js';
import { UNITS } from '../course.js';
import { calendarButton, demoSlot, field, langSwitch, planForm, skillBars, track } from './parts.js';
import { LANG, t } from '../i18n.js';
import { restorePicker } from './progress.js';

const GOAL_OPTIONS = [['job', t('Get a job that uses AI', 'Dapat kerja yang memakai AI')], ['project', t('Build my own thing', 'Membuat karyaku sendiri')], ['work', t('Do better at work or study', 'Lebih baik di kerja atau kuliah')]];
const USED_OPTIONS = [
  ['none', t('Almost nothing yet', 'Hampir belum pernah')],
  ['chat', t('I chat with AI sometimes', 'Kadang-kadang ngobrol dengan AI')],
  ['files', t('I use files, Projects or AI in daily work', 'Sudah pakai berkas, Projects, atau AI sehari-hari')],
  ['code', t('I write code or have used an AI API', 'Aku menulis kode atau pernah pakai API AI')],
];
const SELF_OPTIONS = [
  ['beginner', t('Beginner', 'Pemula'), t('New to using AI well', 'Baru belajar memakai AI dengan benar')],
  ['intermediate', t('Intermediate', 'Menengah'), t('Comfortable, ready to build', 'Sudah nyaman, siap membuat sesuatu')],
  ['advanced', t('Advanced', 'Lanjutan'), t('I have built with AI and want to engineer it', 'Sudah pernah membuat dengan AI dan ingin mendalami')],
];
const SELF_FROM_USED = { none: 'beginner', chat: 'beginner', files: 'intermediate', code: 'advanced' };

export function welcomeView(ctx) {
  const { state, today } = ctx;
  const retake = ctx.route.name === 'test';
  const answers = { goal: state.goal, used: state.used, self: state.self };
  const root = h('div', { class: 'page welcome' });
  const set = retake && state.placement ? 1 - state.placement.set : 0;
  let test = null;
  let level = 'beginner';
  let placement = null;

  function show(body, focus = true) {
    const screen = h('div', { class: focus ? 'screen slide-next' : 'screen' }, body);
    root.replaceChildren(screen);
    if (focus) {
      window.scrollTo(0, 0);
      const heading = screen.querySelector('h1');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    }
  }

  const listChoice = (name, options, value, onpick) =>
    choices(name, options.map(([v, title, hint]) => [v, [h('strong', {}, title), hint && h('span', { class: 'hint' }, hint)]]), value, (v) => {
      onpick(v);
      react('nod');
    }, { keyPrefix: name, cls: 'cards-choice' });

  /** Every unit, so a first visit shows what the course holds. */
  const inside = () => h('section', { class: 'inside' },
    h('h2', {}, t('What is inside', 'Isi kursusnya')),
    h('div', { class: 'groups' }, LEVELS.map((l) => h('section', {},
      h('h3', { class: 'group-title' }, LEVEL_NAMES[l]),
      h('ul', { class: 'rows' }, UNITS.filter((u) => u.level === l).map((unit) => h('li', {},
        h('div', { class: 'row-link' },
          unitIcon(unit.n),
          h('span', { class: 'what' }, h('strong', {}, unit.title), h('span', { class: 'hint' }, unit.line))))))))));

  function intro() {
    show(h('div', { class: 'intro' },
      langSwitch(ctx),
      h('div', { class: 'intro-head' },
        h('div', {},
          h('h1', {}, t('Learn AI by trying it', 'Belajar AI sambil mencoba')),
          h('p', { class: 'lead' }, t('72 short sessions. You start with your first prompt and finish with a project you can show. You pick the days.', '72 sesi pendek. Mulai dari prompt pertamamu, selesai dengan proyek yang bisa dipamerkan. Harinya kamu yang pilih.')),
          h('p', {}, button(t('Start', 'Mulai'), { iconName: 'arrow', onclick: () => ask(1) })),
          h('p', { class: 'hint' }, t('Two minutes to set up. No account needed.', 'Persiapan dua menit. Tidak perlu akun.')),
          restorePicker(ctx, 'text')),
        demoSlot(1)),
      inside()), false);
  }

  function ask(n) {
    const screens = {
      1: () => [t('What do you want AI to do for you?', 'Kamu ingin AI membantu apa?'), listChoice('goal', GOAL_OPTIONS, answers.goal, (v) => { answers.goal = v; ready(); }), () => answers.goal],
      2: () => [t('What have you done with AI so far?', 'Sejauh ini sudah pakai AI untuk apa?'), listChoice('used', USED_OPTIONS, answers.used, (v) => { answers.used = v; answers.self = SELF_FROM_USED[v]; ready(); }), () => answers.used],
      3: () => [t('Where would you put yourself?', 'Menurutmu, kamu di tingkat mana?'), h('div', {},
        listChoice('self', SELF_OPTIONS, answers.self, (v) => { answers.self = v; ready(); })), () => answers.self],
    };
    const [title, control, value] = screens[n]();
    const forward = button(n === 3 ? t('Take the pre-test', 'Ikut pre-test') : t('Continue', 'Lanjut'), { iconName: 'arrow', onclick: () => (n === 3 ? startTest() : ask(n + 1)) });
    const ready = () => { forward.disabled = !value(); };
    ready();
    const steps = track(['', '', ''], t('Set-up questions', 'Pertanyaan persiapan'));
    steps.set(n - 1);
    show(h('div', {},
      steps,
      h('h1', {}, title),
      h('p', { class: 'hint num' }, t(`${n} of 3`, `${n} dari 3`)),
      control,
      h('div', { class: 'actions' },
        button(t('Back', 'Kembali'), { variant: 'quiet', onclick: () => (n === 1 ? intro() : ask(n - 1)) }),
        h('div', { class: 'row' },
          n === 3 && button(t('Skip the test', 'Lewati tes'), { variant: 'text', onclick: () => { level = answers.self; placement = null; planStep(); } }),
          forward))));
  }

  function startTest() {
    test = { results: {}, answered: [], level: nextLevel({}, answers.self), index: 0 };
    askTest();
  }

  function askTest() {
    const items = pickSet(POOL, test.level, set);
    const item = items[test.index];
    const total = Object.keys(test.results).length;
    const answer = (right) => {
      test.answered.push({ skill: item.skill, right, level: test.level });
      test.index += 1;
      setTimeout(() => react('nod'), 60);
      if (test.index < items.length) return askTest();
      test.results[test.level] = test.answered.filter((a) => a.level === test.level && a.right).length;
      const following = nextLevel(test.results, answers.self);
      if (following) {
        test.level = following;
        test.index = 0;
        return askTest();
      }
      return result();
    };
    show(h('div', {},
      h('h1', { class: 'q-title' }, item.q),
      h('p', { class: 'hint num' }, t(`Pre-test, question ${total * 6 + test.index + 1}. No need to guess.`, `Pre-test, soal ${total * 6 + test.index + 1}. Tidak perlu menebak.`)),
      h('div', { class: 'perch' }, kubi({ cls: 'kubi-small' })),
      h('div', { class: 'options' }, shuffledOrder(3).map((i) =>
        h('button', { type: 'button', class: 'option', onclick: () => answer(i === 0) }, h('span', {}, item.options[i])))),
      h('div', { class: 'actions' },
        button(t('Stop the test', 'Hentikan tes'), { variant: 'quiet', onclick: () => (retake ? ctx.go('#progress') : ask(3)) }),
        button(t('I don’t know', 'Aku belum tahu'), { variant: 'text', onclick: () => answer(false) }))));
  }

  function result() {
    level = placeLevel(test.results);
    placement = { date: today, level, set, skills: skillScores(test.answered) };
    const note = h('p', { class: 'lead' });
    const describe = (l) => { note.textContent = t(`You start at session ${START[l]}, ${LEVEL_NAMES[l]}.`, `Kamu mulai di sesi ${START[l]}, ${LEVEL_NAMES[l]}.`); };
    describe(level);
    setTimeout(() => react('cheer'), 300);
    show(h('div', { class: 'result' },
      kubi(),
      h('h1', {}, t(`Your level: ${LEVEL_NAMES[level]}`, `Levelmu: ${LEVEL_NAMES[level]}`)),
      note,
      skillBars(placement.skills),
      field(t('Start somewhere else', 'Mulai dari tempat lain'), choices(t('Starting level', 'Level awal'), LEVELS.map((l) => [l, LEVEL_NAMES[l]]), level, (v) => { level = v; describe(v); }, { keyPrefix: 'start' })),
      h('div', { class: 'actions' },
        button(t('Test again', 'Tes lagi'), { variant: 'quiet', onclick: startTest }),
        button(retake ? t('Use this result', 'Pakai hasil ini') : t('Plan my week', 'Atur mingguku'), { iconName: 'arrow', onclick: () => (retake ? finishRetake() : planStep()) }))));
  }

  function finishRetake() {
    state.placement = placement;
    state.start = START[level];
    ctx.commit();
    ctx.go('#progress');
  }

  function planStep() {
    const plan = { weekdays: [...state.weekdays], minutes: state.minutes, time: state.time };
    const start = button(t('Start learning', 'Mulai belajar'), {
      iconName: 'arrow',
      onclick: () => {
        Object.assign(state, plan, answers, {
          setup: true,
          lang: LANG,
          since: today,
          start: START[level],
          placement,
          goalHistory: firstGoals(plan.weekdays, today),
        });
        ctx.commit();
        ctx.go('#today');
      },
    });
    show(h('div', {},
      h('h1', {}, t('Plan your week', 'Atur minggumu')),
      h('p', { class: 'muted' }, t('Pick the days you can keep. Three is a good start. A missed day never skips a lesson.', 'Pilih hari yang sanggup kamu jalani. Tiga hari sudah bagus. Hari yang terlewat tidak akan membuat pelajaran terlompati.')),
      planForm(plan, () => { start.disabled = !plan.weekdays.length; }),
      h('p', {}, calendarButton(() => plan, today)),
      h('div', { class: 'actions' }, button(t('Back', 'Kembali'), { variant: 'quiet', onclick: () => (placement ? result() : ask(3)) }), start)));
  }

  if (retake) startTest();
  else intro();

  return { title: retake ? 'Pre-test' : t('Start', 'Mulai'), el: root };
}
