// The homework editor, used inside a session and on the Homework screen.
import { h, copyButton } from '../ui.js';
import { blankItem, feedbackPrompt, hwKey } from '../homework.js';

export function homeworkEditor(ctx, n, session) {
  const { state } = ctx;
  const item = () => state.homework[hwKey(n)] ?? blankItem();
  const update = (patch) => {
    state.homework = { ...state.homework, [hwKey(n)]: { ...item(), ...patch } };
    ctx.commit();
  };

  const answer = h('textarea', {
    class: 'input',
    rows: 5,
    maxlength: 6000,
    'aria-label': 'Your answer',
    placeholder: 'Write your answer or paste a link to it',
    'data-key': `answer-${n}`,
    oninput: (e) => update({ answer: e.target.value }),
  });
  answer.value = item().answer;

  return h('div', { class: 'homework-editor' },
    h('p', { class: 'task' }, session.hw.task),
    answer,
    h('ul', { class: 'checklist' }, session.hw.check.map((text, i) => h('li', {}, h('label', {},
      h('input', {
        type: 'checkbox',
        checked: item().checks[i],
        onchange: (e) => {
          update({ checks: item().checks.map((v, k) => (k === i ? e.target.checked : v)) });
          if (e.target.checked) document.dispatchEvent(new CustomEvent('kubi', { detail: 'nod' }));
        },
      }),
      h('span', {}, text))))),
    h('details', { class: 'model' }, h('summary', {}, 'Show a model answer'), h('p', { class: 'pre' }, session.hw.model)),
    h('div', { class: 'row' },
      copyButton('Copy for feedback', () => feedbackPrompt(session, item().answer)),
      h('p', { class: 'hint' }, 'Paste it into Claude to get your work reviewed.')));
}
