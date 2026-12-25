// One lesson: five steps, one screen at a time, then a short wrap-up.
import { h, icon, button, linkButton, choices, copyButton, newId, formatDate, toast } from '../ui.js';
import { completed, doneMinutes, nextPlannedDay, splitMinutes, suggestAdvance, STEPS, STEP_NAMES } from '../schedule.js';
import { getSession, unitOf } from '../course.js';
import { held } from '../blocks.js';
import { recallFor, recordAnswer, shuffledOrder } from '../quiz.js';
import { assign } from '../homework.js';
import { kubi, react } from '../kubi.js';
import { hueOf } from '../tiles.js';
import { diagram, field } from './parts.js';
import { homeworkEditor } from './work.js';

const freshDraft = (session, today) => ({
  session,
  date: today,
  step: 0,
  done: Object.fromEntries(STEPS.map((s) => [s, false])),
  answers: {},
});

/** A question with shuffled options. `chosen` is 0 for the right option. */
function question(q, chosen, onpick) {
  const [text, ...rest] = q;
  const options = rest.slice(0, 3);
  const why = rest[3];
  const list = h('div', { class: 'options' });
  const feedback = h('p', { class: 'why', role: 'status' });
  const order = shuffledOrder(3);

  const reveal = (pick) => {
    for (const btn of list.children) {
      const i = Number(btn.dataset.option);
      btn.disabled = true;
      if (i === 0) {
        btn.classList.add('right');
        btn.prepend(icon('check'));
      } else if (i === pick) {
        btn.classList.add('wrong');
        btn.prepend(icon('cross'));
      }
    }
    feedback.textContent = `${pick === 0 ? 'Correct.' : 'Not quite.'} ${why}`;
  };

  for (const i of order) {
    list.append(h('button', {
      type: 'button',
      class: 'option',
      'data-option': i,
      onclick: () => {
        reveal(i);
        onpick(i);
        react(i === 0 ? 'cheer' : 'think');
      },
    }, h('span', {}, options[i])));
  }
  if (chosen !== undefined) reveal(chosen);
  return h('div', { class: 'question' }, h('p', { class: 'q-text' }, text), list, feedback);
}

export function sessionView(ctx) {
  const { state, today } = ctx;
  const n = ctx.route.n;
  const session = getSession(n);
  const unit = unitOf(n);
  if (state.draft?.session !== n) state.draft = freshDraft(n, today);
  const draft = state.draft;
  const parts = splitMinutes(state.minutes);
  const recall = recallFor(state.review, completed(state.log), n);
  const recallChoices = {};

  let step = draft.step;
  let page = 0;

  const stepper = h('ol', { class: 'stepper' });
  const panel = h('div', { class: 'panel' });
  const actions = h('div', { class: 'actions' });

  // How many screens each step has.
  const screens = () => ({
    recall: Math.max(1, recall.length),
    learn: session.cards.length + (session.lab ? 1 : 0) + 1,
    check: session.q.length,
    practise: 1,
    homework: 1,
  })[STEPS[step]];

  const save = () => {
    draft.step = step;
    draft.date = today;
    state.draft = draft;
    ctx.commit();
  };

  function content() {
    const name = STEPS[step];
    if (name === 'recall') {
      if (!recall.length) {
        return h('div', {}, h('h2', {}, 'Before you start'),
          h('p', { class: 'lead' }, 'Think for a moment: what would you like to be able to do after this session?'),
          h('p', {}, session.goal));
      }
      const item = recall[page];
      const source = getSession(item.session);
      return h('div', {}, h('h2', {}, 'From an earlier session'), h('p', { class: 'hint' }, source.t),
        question(source.q[item.q], recallChoices[page], (pick) => {
          recallChoices[page] = pick;
          state.review = recordAnswer(state.review, item.session, item.q, pick === 0);
          ctx.commit();
          answered();
        }));
    }
    if (name === 'learn') {
      if (page < session.cards.length) {
        const [title, body] = session.cards[page];
        return h('article', { class: 'lesson' }, h('h2', {}, title), h('p', { class: 'lead pre' }, body), page === 1 && diagram(session.pic));
      }
      if (session.lab && page === session.cards.length) {
        const host = h('div', { class: 'lab' }, h('p', { class: 'hint' }, 'Loading'));
        import('../labs.js')
          .then((labs) => host.replaceChildren(labs.lab(session.lab)))
          .catch(() => host.replaceChildren(h('p', {}, 'The exercise could not load. Check your connection.')));
        return h('article', { class: 'lesson' }, h('h2', {}, 'Try it'), host);
      }
      return h('article', { class: 'lesson' },
        h('h2', {}, 'The common mistake'),
        h('p', { class: 'lead' }, session.slip),
        state.help && h('div', { class: 'indo', lang: 'id' }, h('h3', {}, 'Dalam bahasa Indonesia'), h('p', {}, session.id)));
    }
    if (name === 'check') {
      return h('div', {}, h('h2', {}, `Question ${page + 1} of ${session.q.length}`),
        question(session.q[page], draft.answers[page], (pick) => {
          draft.answers[page] = pick;
          state.review = recordAnswer(state.review, n, page, pick === 0);
          save();
          answered();
        }));
    }
    if (name === 'practise') {
      const { real } = session;
      return h('div', { class: 'practise' },
        h('h2', {}, 'Use it for real'),
        h('p', { class: 'lead' }, real.s),
        h('ol', { class: 'numbered' }, real.steps.map((s) => h('li', {}, s))),
        h('div', { class: 'prompt' }, h('pre', { tabindex: 0 }, real.prompt), copyButton('Copy', real.prompt)),
        h('p', {}, h('strong', {}, 'Free: '), real.free),
        real.paid && h('p', { class: 'muted' }, h('strong', {}, 'Optional, paid: '), real.paid));
    }
    const due = nextPlannedDay(state.weekdays, today, true);
    return h('div', {},
      h('h2', {}, 'Homework'),
      h('p', { class: 'hint' }, state.homework[n]?.due ? `Due ${formatDate(state.homework[n].due)}` : `Due ${formatDate(due)}, your next learning day`),
      homeworkEditor(ctx, n, session));
  }

  /** Answering disables the options, so move keyboard focus on to Continue. */
  function answered() {
    drawActions();
    actions.querySelector('[data-key="continue"]').focus({ preventScroll: true });
  }

  function next() {
    const name = STEPS[step];
    if (page < screens() - 1) {
      page += 1;
    } else {
      draft.done[name] = true;
      step += 1;
      page = 0;
    }
    save();
    draw('next');
  }

  function back() {
    if (page > 0) {
      page -= 1;
    } else {
      step -= 1;
      page = 0;
      page = screens() - 1;
    }
    save();
    draw('prev');
  }

  function skip() {
    step += 1;
    page = 0;
    save();
    draw('next');
  }

  function drawActions() {
    const name = STEPS[step];
    if (!name) {
      actions.replaceChildren();
      return;
    }
    const waiting = (name === 'check' && draft.answers[page] === undefined) || (name === 'recall' && recall.length && recallChoices[page] === undefined);
    const last = page === screens() - 1;
    const label = name === 'practise' ? 'I did it' : name === 'homework' ? 'Finish' : 'Continue';
    actions.replaceChildren(
      step > 0 || page > 0 ? button('Back', { variant: 'quiet', onclick: back }) : h('span'),
      h('div', { class: 'row' },
        last && (name === 'practise' || name === 'homework') && button(name === 'practise' ? 'Skip for now' : 'Do it later', { variant: 'text', onclick: skip }),
        button(label, { iconName: 'arrow', disabled: Boolean(waiting), onclick: next, 'data-key': 'continue' })));
  }

  function drawStepper() {
    stepper.replaceChildren(...STEPS.map((s, i) => h('li', {
      class: [draft.done[s] && 'done', i === step && 'now'].filter(Boolean).join(' '),
      'aria-current': i === step ? 'step' : false,
    }, h('span', { class: 'seg', 'aria-hidden': 'true' }, h('span')), h('span', { class: 'label' }, STEP_NAMES[s]), i === step && h('span', { class: 'sr-only' }, `, about ${parts[s]} minutes`))));
  }

  function wrapUp() {
    const right = session.q.filter((_, i) => draft.answers[i] === 0).length;
    const answered = Object.keys(draft.answers).length;
    let rating = 'right';
    let counted = suggestAdvance(draft.done, rating);
    let note = '';
    let chose = false;
    const moveOn = h('div', {});
    const drawMove = () => moveOn.replaceChildren(choices('Next time', [[true, 'Move to the next session'], [false, 'Repeat this one']], counted, (v) => {
      counted = v;
      chose = true;
    }, { keyPrefix: 'move' }));
    drawMove();

    return h('div', { class: 'wrap-up' },
      h('div', { class: 'page-head' }, kubi({ mood: 'carry', held: held(unit.n, Math.min(3, unit.sessions.filter((x) => x !== n && completed(state.log).has(x)).length)) }), h('h2', {}, 'Lay your block')),
      answered > 0 && h('p', { class: 'num' }, `Quiz: ${right} of ${session.q.length}`),
      field('How was it', choices('How was it', [['easy', 'Easy'], ['right', 'About right'], ['hard', 'Hard']], rating, (v) => {
        rating = v;
        if (!chose) {
          counted = suggestAdvance(draft.done, rating);
          drawMove();
        }
      }, { keyPrefix: 'rate' })),
      field('Next time', moveOn),
      field('One thing to remember (optional)', h('input', { class: 'input', maxlength: 500, 'aria-label': 'Note', oninput: (e) => { note = e.target.value; } })),
      h('div', { class: 'row' },
        button('Back', { variant: 'quiet', onclick: () => { step = STEPS.length - 1; page = 0; draw('prev'); } }),
        button('Save session', {
          iconName: 'check',
          onclick: () => {
            state.log = [...state.log, {
              id: newId(),
              date: today,
              session: n,
              minutes: doneMinutes(draft.done, parts),
              rating,
              counted,
              note,
              quiz: answered ? { right, total: session.q.length } : null,
            }];
            state.homework = assign(state.homework, n, state.weekdays, today);
            state.draft = null;
            ctx.commit();
            ctx.flash({ session: n, counted });
            if (!counted) toast('Saved. This session stays next so you can repeat it.');
            ctx.go('#today');
          },
        })));
  }

  function draw(direction) {
    drawStepper();
    const body = step >= STEPS.length ? wrapUp() : content();
    const screen = h('div', { class: direction ? `screen slide-${direction}` : 'screen' }, body);
    panel.replaceChildren(screen);
    drawActions();
    if (direction) {
      window.scrollTo(0, 0);
      const heading = screen.querySelector('h2');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({ preventScroll: true });
    }
  }

  draw();

  return {
    title: session.t,
    hue: hueOf(unit.n),
    el: h('div', { class: 'page narrow session', 'data-hue': hueOf(unit.n) },
      h('div', { class: 'session-head' },
        linkButton('Close', '#today', { variant: 'text', iconName: 'cross', before: true })),
      h('div', { class: 'session-title' },
        h('div', {}, h('h1', {}, session.t), h('p', { class: 'unit-line' }, `${unit.title}, session ${n}`)),
        kubi({ cls: 'kubi-small' })),
      stepper,
      panel,
      actions),
  };
}
