// First run: three questions, the pre-test, then the weekly plan. Also used to retake the test.
import { h, button, linkButton, choices, icon } from '../ui.js';
import POOL from '../data/pretest.js';
import { LEVEL_NAMES, LEVELS, START, nextLevel, placeLevel, pickSet, skillScores } from '../placement.js';
import { shuffledOrder } from '../quiz.js';
import { firstGoals } from '../schedule.js';
import { kubi, react } from '../kubi.js';
import { arcTiles, tile } from '../tiles.js';
import { UNITS } from '../course.js';
import { rest } from '../scenes.js';
import { calendarButton, field, planForm, skillBars } from './parts.js';
import { restorePicker } from './progress.js';

const GOAL_OPTIONS = [['job', 'Get a job that uses AI'], ['project', 'Build my own thing'], ['work', 'Do better at work or study']];
const USED_OPTIONS = [
  ['none', 'Almost nothing yet'],
  ['chat', 'I chat with AI sometimes'],
  ['files', 'I use files, Projects or AI in daily work'],
  ['code', 'I write code or have used an AI API'],
];
const SELF_OPTIONS = [
  ['beginner', 'Beginner', 'New to using AI well'],
  ['intermediate', 'Intermediate', 'Comfortable, ready to build'],
  ['advanced', 'Advanced', 'I have built with AI and want to engineer it'],
];
const SELF_FROM_USED = { none: 'beginner', chat: 'beginner', files: 'intermediate', code: 'advanced' };

export function welcomeView(ctx) {
  const { state, today } = ctx;
  const retake = ctx.route.name === 'test';
  const answers = { goal: state.goal, used: state.used, self: state.self, help: state.help };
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
    h('h2', {}, 'What is inside'),
    LEVELS.map((l) => h('section', {},
      h('h3', { class: 'group-title' }, LEVEL_NAMES[l]),
      h('ul', { class: 'rows' }, UNITS.filter((u) => u.level === l).map((unit) => h('li', {},
        h('div', { class: 'row-link' },
          tile(unit.n),
          h('span', { class: 'what' }, h('strong', {}, unit.title), h('span', { class: 'hint' }, unit.line)))))))));

  function intro() {
    const art = rest(h('div', { class: 'arc' }, arcTiles(1), kubi()));
    show(h('div', { class: 'intro' }, art,
      h('h1', {}, 'Learn AI, one block at a time'),
      h('p', { class: 'lead' }, '72 short sessions, from your first prompt to a working project you can show. You choose the days.'),
      h('div', { class: 'row center' }, button('Start', { iconName: 'arrow', onclick: () => ask(1) })),
      h('p', { class: 'hint' }, 'Two minutes to set up. No account needed.'),
      h('p', {}, restorePicker(ctx, 'text')),
      inside()), false);
  }

  function ask(n) {
    const screens = {
      1: () => ['What do you want AI to do for you?', listChoice('goal', GOAL_OPTIONS, answers.goal, (v) => { answers.goal = v; ready(); }), () => answers.goal],
      2: () => ['What have you done with AI so far?', listChoice('used', USED_OPTIONS, answers.used, (v) => { answers.used = v; answers.self = SELF_FROM_USED[v]; ready(); }), () => answers.used],
      3: () => ['Where would you put yourself?', h('div', {},
        listChoice('self', SELF_OPTIONS, answers.self, (v) => { answers.self = v; ready(); }),
        field('Add a short Indonesian note to each lesson', choices('Indonesian notes', [[true, 'Yes'], [false, 'No']], answers.help, (v) => { answers.help = v; }, { keyPrefix: 'help' }))), () => answers.self],
    };
    const [title, control, value] = screens[n]();
    const forward = button(n === 3 ? 'Take the pre-test' : 'Continue', { iconName: 'arrow', onclick: () => (n === 3 ? startTest() : ask(n + 1)) });
    const ready = () => { forward.disabled = !value(); };
    ready();
    show(h('div', {},
      h('div', { class: 'q-kubi' },
        h('div', {}, h('h1', {}, title), h('p', { class: 'hint num' }, `${n} of 3`)),
        kubi({ cls: 'kubi-small' })),
      control,
      h('div', { class: 'actions' },
        button('Back', { variant: 'quiet', onclick: () => (n === 1 ? intro() : ask(n - 1)) }),
        h('div', { class: 'row' },
          n === 3 && button('Skip the test', { variant: 'text', onclick: () => { level = answers.self; placement = null; planStep(); } }),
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
      h('div', { class: 'q-kubi' },
        h('div', {}, h('h1', { class: 'q-title' }, item.q), h('p', { class: 'hint num' }, `Pre-test, question ${total * 6 + test.index + 1}. Guessing is not needed.`)),
        kubi({ cls: 'kubi-small' })),
      h('div', { class: 'options' }, shuffledOrder(3).map((i) =>
        h('button', { type: 'button', class: 'option', onclick: () => answer(i === 0) }, h('span', {}, item.options[i])))),
      h('div', { class: 'actions' },
        button('Stop the test', { variant: 'quiet', onclick: () => (retake ? ctx.go('#progress') : ask(3)) }),
        button('I don’t know', { variant: 'text', onclick: () => answer(false) }))));
  }

  function result() {
    level = placeLevel(test.results);
    placement = { date: today, level, set, skills: skillScores(test.answered) };
    const note = h('p', { class: 'lead' });
    const describe = (l) => { note.textContent = `You start at session ${START[l]}, ${LEVEL_NAMES[l]}.`; };
    describe(level);
    setTimeout(() => react('cheer'), 300);
    show(h('div', { class: 'result' },
      kubi(),
      h('h1', {}, `Your level: ${LEVEL_NAMES[level]}`),
      note,
      skillBars(placement.skills),
      field('Start somewhere else', choices('Starting level', LEVELS.map((l) => [l, LEVEL_NAMES[l]]), level, (v) => { level = v; describe(v); }, { keyPrefix: 'start' })),
      h('div', { class: 'actions' },
        button('Test again', { variant: 'quiet', onclick: startTest }),
        button(retake ? 'Use this result' : 'Plan my week', { iconName: 'arrow', onclick: () => (retake ? finishRetake() : planStep()) }))));
  }

  function finishRetake() {
    state.placement = placement;
    state.start = START[level];
    ctx.commit();
    ctx.go('#progress');
  }

  function planStep() {
    const plan = { weekdays: [...state.weekdays], minutes: state.minutes, time: state.time };
    const start = button('Start learning', {
      iconName: 'arrow',
      onclick: () => {
        Object.assign(state, plan, answers, {
          setup: true,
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
      h('h1', {}, 'Plan your week'),
      h('p', { class: 'muted' }, 'Pick the days you can keep. Three is a good start. A missed day never skips a lesson.'),
      planForm(plan, () => { start.disabled = !plan.weekdays.length; }),
      h('p', {}, calendarButton(() => plan, today)),
      h('div', { class: 'actions' }, button('Back', { variant: 'quiet', onclick: () => (placement ? result() : ask(3)) }), start)));
  }

  if (retake) startTest();
  else intro();

  return { title: retake ? 'Pre-test' : 'Start', el: root };
}
