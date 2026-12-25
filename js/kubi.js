// Kubi, the block character. It breathes and blinks on its own, watches the pointer, and reacts to what you do.
import { svg, reducedMotion } from './ui.js';

const DURATION = { hop: 640, cheer: 1800, nod: 640, think: 2600 };
const timers = new WeakMap();

const path = (d, cls) => svg('path', { d, class: cls });
const eye = (cx) => svg('ellipse', { cx, cy: 60, rx: 11, ry: 13, class: 'k-white' });
const pupil = (cx) => [svg('circle', { cx, cy: 61, r: 6, class: 'k-dot' }), svg('circle', { cx: cx + 2, cy: 58, r: 2, class: 'k-white' })];

// Something for the right hand, so each screen's Kubi is doing something.
const PROPS = {
  book: () => [svg('rect', { x: 94, y: 82, width: 26, height: 30, rx: 4, class: 'k-prop' }), path('M101 91h12M101 99h12', 'k-prop-line')],
  pencil: () => [path('M102 68h12v34l-6 11-6-11z', 'k-prop'), path('M104 106l4 7 4-7z', 'k-dot'), path('M102 76h12', 'k-prop-line')],
  case: () => [path('M101 100v-5h14v5', 'k-prop-edge'), svg('rect', { x: 92, y: 100, width: 32, height: 22, rx: 5, class: 'k-prop' }), path('M92 109h32', 'k-prop-line')],
  flag: () => [path('M108 56v60', 'k-prop-edge'), path('M108 58h22l-6 9 6 9h-22z', 'k-prop')],
};

/** A new Kubi. `mood` is where it rests: 'idle', 'nap', 'think' or 'carry'. */
export function kubi({ mood = 'idle', cls, prop, held } = {}) {
  const el = svg('svg', { viewBox: '0 0 120 130', class: ['kubi', cls].filter(Boolean).join(' '), 'aria-hidden': 'true', 'data-mood': mood, 'data-rest': mood },
    svg('ellipse', { cx: 60, cy: 121, rx: 34, ry: 5, class: 'k-shadow' }),
    svg('g', { class: 'k-all' },
      svg('rect', { x: 34, y: 100, width: 18, height: 20, rx: 7, class: 'k-foot' }),
      svg('rect', { x: 68, y: 100, width: 18, height: 20, rx: 7, class: 'k-foot' }),
      svg('g', { class: 'k-down' }, path('M26 72q-16 6-14 24', 'k-limb'), svg('g', { class: 'k-down-r' }, path('M94 72q16 6 14 24', 'k-limb'))),
      svg('g', { class: 'k-up' }, path('M26 64q-18-6-16-32', 'k-limb'), path('M94 64q18-6 16-32', 'k-limb')),
      svg('rect', { x: 22, y: 30, width: 76, height: 80, rx: 22, class: 'k-halo' }),
      svg('rect', { x: 22, y: 34, width: 76, height: 76, rx: 22, class: 'k-edge' }),
      svg('rect', { x: 22, y: 30, width: 76, height: 74, rx: 22, class: 'k-face' }),
      path('M38 39h30', 'k-shine'),
      svg('g', { class: 'k-eyes' }, eye(46), eye(74), svg('g', { class: 'k-pupils' }, pupil(47), pupil(75))),
      path('M36 61q10 8 20 0M64 61q10 8 20 0', 'k-mouth k-closed'),
      path('M50 82q10 10 20 0', 'k-mouth m-smile'),
      path('M48 78h24q-2 18-12 18t-12-18z', 'k-mouth-open m-open'),
      path('M52 86h16', 'k-mouth m-flat'),
      svg('g', { class: 'k-chin' }, path('M96 74q10 24-20 20', 'k-limb')),
      prop && svg('g', { class: 'k-prop-hand' }, PROPS[prop]())),
    held ?? svg('rect', { x: 32, y: 2, width: 56, height: 24, rx: 7, class: 'k-held' }),
    svg('g', { class: 'k-zzz' }, path('M94 24h11l-11 11h11', ''), path('M106 4h8l-8 8h8', '')));
  el.addEventListener('click', () => {
    el.dataset.rest = el.dataset.rest === 'nap' ? 'idle' : el.dataset.rest;
    play(el, 'hop');
  });
  return el;
}

function play(el, mood) {
  clearTimeout(timers.get(el));
  el.dataset.mood = 'idle';
  el.getBoundingClientRect(); // restart the animation when the same mood plays twice
  el.dataset.mood = mood;
  timers.set(el, setTimeout(() => { el.dataset.mood = el.dataset.rest; }, DURATION[mood] ?? 1200));
}

/** Small blocks that burst from behind Kubi. */
function confetti(el) {
  if (reducedMotion() || !el.animate) return;
  const hues = ['#2457f5', '#ff6b4a', '#19b37a', '#f2609e', '#12a5b8', '#ff8a1f'];
  for (let i = 0; i < 14; i += 1) {
    const bit = svg('rect', { x: 55, y: 50, width: 10, height: 10, rx: 3, fill: hues[i % hues.length] });
    el.append(bit);
    const angle = (Math.PI * 2 * i) / 14 - Math.PI / 2;
    const reach = 70 + (i % 3) * 18;
    bit.animate([
      { transform: 'translate(0, 0) scale(0.4)', opacity: 1 },
      { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px) scale(1)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${Math.cos(angle) * reach * 1.15}px, ${Math.sin(angle) * reach + 40}px) scale(0.6)`, opacity: 0 },
    ], { duration: 1100, delay: i * 18, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'both' }).finished.then(() => bit.remove()).catch(() => bit.remove());
  }
}

/** Every Kubi on screen plays the mood: 'hop', 'cheer', 'nod' or 'think'. */
export function react(mood) {
  for (const el of document.querySelectorAll('.kubi')) {
    play(el, mood);
    if (mood === 'cheer') confetti(el);
  }
}

// Other modules ask for a reaction with an event, so they need not import this file.
document.addEventListener('kubi', (event) => react(event.detail));

// Eyes follow the pointer or finger.
let point = null;
function look() {
  for (const el of document.querySelectorAll('.kubi')) {
    const box = el.getBoundingClientRect();
    const dx = point.x - (box.left + box.width / 2);
    const dy = point.y - (box.top + box.height / 2);
    const length = Math.hypot(dx, dy) || 1;
    const reach = Math.min(4.5, length / 24);
    el.style.setProperty('--lx', `${(dx / length) * reach}px`);
    el.style.setProperty('--ly', `${(dy / length) * reach}px`);
  }
  point = null;
}
function watch(event) {
  if (reducedMotion()) return;
  if (!point) requestAnimationFrame(look);
  point = { x: event.clientX, y: event.clientY };
}
document.addEventListener('pointermove', watch, { passive: true });
document.addEventListener('pointerdown', watch, { passive: true });
