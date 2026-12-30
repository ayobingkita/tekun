// One lesson: five steps, one screen at a time, then a short wrap-up.
// Learn tells one story: a card per idea, the common mistake, then a recap with a worked example.
import { h, icon, button, linkButton, choices, copyButton, newId, formatDate, toast } from '../ui.js';
import { completed, doneMinutes, nextPlannedDay, splitMinutes, suggestAdvance, STEPS, STEP_NAMES } from '../schedule.js';
import { getSession, unitOf } from '../course.js';
import { t } from '../i18n.js';
import { glossed } from './gloss.js';
import { held } from '../blocks.js';
import { recallFor, recordAnswer, shuffledOrder } from '../quiz.js';
import { assign } from '../homework.js';
import { kubi, react } from '../kubi.js';
import { hueOf } from '../tiles.js';
import { diagram, field, langSwitch, track } from './parts.js';
import { homeworkEditor } from './work.js';

const freshDraft = (session, today) => ({
  session,
  date: today,
  step: 0,
  page: 0,
  done: Object.fromEntries(STEPS.map((s) => [s, false])),
  answers: {},
});

/** One card's words, with its terms explained on tap. `seen` keeps each term to one link per screen. */
const words = (card, seen = new Set()) => card.p.map((text) => h('p', {}, glossed(text, seen)));

/** A question with shuffled options. `chosen` is 0 for the right option. */
function question(source, index, chosen, onpick) {
  const [text, right, wrong1, wrong2, why, ref] = source.q[index];
  const options = [right, wrong1, wrong2];
  const card = source.cards[ref];
  const list = h('div', { class: 'options' });
  const feedback = h('p', { class: 'why', role: 'status' });
  const again = h('div', {});
  const order = shuffledOrder(3);

  // After a wrong answer the card that explains it opens right here.
  const offerCard = () => {
    const body = h('div', { class: 'reread', hidden: true }, h('h3', {}, card.h), words(card));
    const toggle = button(t('Read that part again', 'Baca lagi bagian itu'), {
      variant: 'quiet',
      'aria-expanded': 'false',
      onclick: () => {
        body.hidden = !body.hidden;
        toggle.setAttribute('aria-expanded', String(!body.hidden));
      },
    });
    again.replaceChildren(toggle, body);
  };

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
    feedback.textContent = `${pick === 0 ? t('Correct.', 'Benar.') : t('Not quite.', 'Belum tepat.')} ${why}`;
    if (pick !== 0 && card) offerCard();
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
  return h('div', { class: 'question' }, h('p', { class: 'q-text' }, text), list, feedback, again);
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
  // How many Learn screens: the cards, the common mistake, and the recap where there is one.
  const learnScreens = session.cards.length + 1 + (session.recap ? 1 : 0);

  const stepper = track(STEPS.map((s) => STEP_NAMES[s]), t('Steps in this session', 'Langkah di sesi ini'),
    (i, at) => i === at && h('span', { class: 'sr-only' }, t(`, about ${parts[STEPS[i]]} minutes`, `, sekitar ${parts[STEPS[i]]} menit`)));
  const panel = h('div', { class: 'panel' });
  const actions = h('div', { class: 'actions' });

  // How many screens each step has.
  const screens = () => ({
    recall: Math.max(1, recall.length),
    learn: learnScreens,
    check: session.q.length,
    practise: 1,
    homework: 1,
  })[STEPS[step]];

  const save = () => {
    draft.step = step;
    draft.page = page;
    draft.date = today;
    state.draft = draft;
    ctx.commit();
  };

  function lessonCard(card) {
    const seen = new Set();
    let lab = null;
    if (card.lab) {
      const host = h('div', { class: 'lab' }, h('p', { class: 'hint' }, t('Loading', 'Memuat')));
      import('../labs.js')
        .then((labs) => host.replaceChildren(labs.lab(session.lab)))
        .catch(() => host.replaceChildren(h('p', {}, t('The exercise could not load. Check your connection.', 'Latihan gagal dimuat. Cek koneksimu.'))));
      lab = [h('p', { class: 'look' }, card.lab), host];
    }
    return h('article', { class: 'lesson' },
      h('h2', {}, card.h),
      words(card, seen),
      card.pic && diagram(session.pic),
      lab,
      card.next && h('p', { class: 'bridge' }, glossed(card.next, seen)));
  }

  function recapScreen() {
    const { example } = session;
    const answer = example && h('div', { class: 'reread', hidden: true, role: 'status' }, h('p', {}, example.a));
    const reveal = example && button(t('Show how to think it through', 'Lihat cara memikirkannya'), {
      variant: 'quiet',
      onclick: () => {
        answer.hidden = false;
        reveal.hidden = true;
        react('nod');
      },
    });
    return h('article', { class: 'lesson' },
      h('h2', {}, t('What you now know', 'Yang sekarang kamu tahu')),
      h('ol', { class: 'numbered' }, session.recap.map((line) => h('li', {}, line))),
      example && [h('h3', {}, t('One together, before the questions', 'Satu contoh bareng, sebelum soal')), h('p', {}, example.q), reveal, answer]);
  }

  function content() {
    const name = STEPS[step];
    if (name === 'recall') {
      if (!recall.length) {
        return h('div', {}, h('h2', {}, t('Before you start', 'Sebelum mulai')),
          h('p', { class: 'lead' }, t('After this session you will be able to:', 'Setelah sesi ini kamu akan bisa:')),
          h('p', {}, session.goal),
          h('p', { class: 'hint' }, t('You do not need to know anything about it yet. Take one screen at a time.', 'Kamu belum perlu tahu apa-apa soal ini. Pelan-pelan saja, satu layar satu langkah.')));
      }
      const item = recall[page];
      const source = getSession(item.session);
      return h('div', {}, h('h2', {}, t('From an earlier session', 'Dari sesi sebelumnya')), h('p', { class: 'hint' }, source.t),
        question(source, item.q, recallChoices[page], (pick) => {
          recallChoices[page] = pick;
          state.review = recordAnswer(state.review, item.session, item.q, pick === 0);
          ctx.commit();
          answered();
        }));
    }
    if (name === 'learn') {
      if (page < session.cards.length) return lessonCard(session.cards[page]);
      if (page === session.cards.length) {
        const seen = new Set();
        return h('article', { class: 'lesson' },
          h('h2', {}, session.slip.h ?? t('The common mistake', 'Kesalahan yang sering terjadi')),
          session.slip.p.map((text) => h('p', {}, glossed(text, seen))));
      }
      return recapScreen();
    }
    if (name === 'check') {
      return h('div', {}, h('h2', {}, t(`Question ${page + 1} of ${session.q.length}`, `Soal ${page + 1} dari ${session.q.length}`)),
        question(session, page, draft.answers[page], (pick) => {
          draft.answers[page] = pick;
          state.review = recordAnswer(state.review, n, page, pick === 0);
          save();
          answered();
        }));
    }
    if (name === 'practise') {
      const { real } = session;
      return h('div', { class: 'practise' },
        h('h2', {}, t('Use it for real', 'Pakai sungguhan')),
        h('p', { class: 'lead' }, real.s),
        h('ol', { class: 'numbered' }, real.steps.map((line) => h('li', {}, line))),
        h('div', { class: 'prompt' },
          h('p', { class: 'prompt-label' }, t('Paste this into an AI chat', 'Tempel ini ke chat AI')),
          h('pre', { tabindex: 0 }, real.prompt), copyButton(t('Copy', 'Salin'), real.prompt)),
        h('p', {}, h('strong', {}, t('Free: ', 'Gratis: ')), real.free),
        real.paid && h('p', { class: 'muted' }, h('strong', {}, t('Optional, paid: ', 'Opsional, berbayar: ')), real.paid),
        real.code && h('details', { class: 'code-peek' },
          h('summary', {}, t('See the code (you can skip this)', 'Lihat kodenya (boleh dilewati)')),
          real.codeNote && h('p', {}, real.codeNote),
          h('div', { class: 'prompt' }, h('pre', { tabindex: 0 }, real.code), copyButton(t('Copy code', 'Salin kode'), real.code))));
    }
    const due = nextPlannedDay(state.weekdays, today, true);
    return h('div', {},
      h('h2', {}, t('Homework', 'PR')),
      h('p', { class: 'hint' }, t(`Due ${formatDate(state.homework[n]?.due ?? due)}${state.homework[n]?.due ? '' : ', your next learning day'}`, `Tenggat ${formatDate(state.homework[n]?.due ?? due)}${state.homework[n]?.due ? '' : ', hari belajarmu berikutnya'}`)),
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
    const label = name === 'practise' ? t('I did it', 'Sudah kucoba') : name === 'homework' ? t('Finish', 'Selesai') : t('Continue', 'Lanjut');
    actions.replaceChildren(
      step > 0 || page > 0 ? button(t('Back', 'Kembali'), { variant: 'quiet', onclick: back }) : h('span'),
      h('div', { class: 'row' },
        last && (name === 'practise' || name === 'homework') && button(name === 'practise' ? t('Skip for now', 'Lewati dulu') : t('Do it later', 'Kerjakan nanti'), { variant: 'text', onclick: skip }),
        button(label, { iconName: 'arrow', disabled: Boolean(waiting), onclick: next, 'data-key': 'continue' })));
  }

  function drawStepper() {
    stepper.hidden = step >= STEPS.length; // the wrap-up has its own Kubi
    stepper.set(step, STEPS.map((s) => draft.done[s]));
  }

  function wrapUp() {
    const right = session.q.filter((_, i) => draft.answers[i] === 0).length;
    const answered = Object.keys(draft.answers).length;
    let rating = 'right';
    let counted = suggestAdvance(draft.done, rating);
    let note = '';
    let chose = false;
    const moveOn = h('div', {});
    const drawMove = () => moveOn.replaceChildren(choices(t('Next time', 'Berikutnya'), [[true, t('Move to the next session', 'Lanjut ke sesi berikutnya')], [false, t('Repeat this one', 'Ulangi sesi ini')]], counted, (v) => {
      counted = v;
      chose = true;
    }, { keyPrefix: 'move' }));
    drawMove();

    return h('div', { class: 'wrap-up' },
      h('div', { class: 'page-head' }, kubi({ mood: 'carry', held: held(unit.n, Math.min(3, unit.sessions.filter((x) => x !== n && completed(state.log).has(x)).length)) }), h('h2', {}, t('Lay your block', 'Pasang balokmu'))),
      answered > 0 && h('p', { class: 'num' }, t(`Quiz: ${right} of ${session.q.length}`, `Kuis: ${right} dari ${session.q.length}`)),
      field(t('How was it', 'Rasanya gimana'), choices(t('How was it', 'Rasanya gimana'), [['easy', t('Easy', 'Mudah')], ['right', t('About right', 'Pas')], ['hard', t('Hard', 'Susah')]], rating, (v) => {
        rating = v;
        if (!chose) {
          counted = suggestAdvance(draft.done, rating);
          drawMove();
        }
      }, { keyPrefix: 'rate' })),
      field(t('Next time', 'Berikutnya'), moveOn),
      field(t('One thing to remember (optional)', 'Satu hal untuk diingat (opsional)'), h('input', { class: 'input', maxlength: 500, 'aria-label': t('Note', 'Catatan'), oninput: (e) => { note = e.target.value; } })),
      h('div', { class: 'row' },
        button(t('Back', 'Kembali'), { variant: 'quiet', onclick: () => { step = STEPS.length - 1; page = 0; draw('prev'); } }),
        button(t('Save session', 'Simpan sesi'), {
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
            if (!counted) toast(t('Saved. This session stays next so you can repeat it.', 'Tersimpan. Sesi ini tetap jadi yang berikutnya supaya bisa diulang.'));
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

  // Come back to the screen you left, even after closing the app or switching language.
  page = Math.max(0, Math.min(draft.page ?? 0, (screens() ?? 1) - 1));
  draw();

  return {
    title: session.t,
    hue: hueOf(unit.n),
    el: h('div', { class: 'page narrow session', 'data-hue': hueOf(unit.n) },
      h('div', { class: 'session-head' },
        linkButton(t('Close', 'Tutup'), '#today', { variant: 'text', iconName: 'cross', before: true }),
        langSwitch(ctx)),
      h('h1', {}, session.t),
      h('p', { class: 'unit-line' }, t(`${unit.title}, session ${n}`, `${unit.title}, sesi ${n}`)),
      stepper,
      panel,
      actions),
  };
}
