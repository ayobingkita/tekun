// Kubi, a small yellow cube with ink limbs. It breathes and blinks, watches the pointer, and reacts to what you do.
import { svg, reducedMotion } from './ui.js';

const DURATION = { hop: 580, cheer: 1700, nod: 580, think: 2400 };
const timers = new WeakMap();

const path = (d, cls) => svg('path', { d, class: cls });
const eye = (cx) => svg('ellipse', { cx, cy: 66, rx: 4, ry: 5.5, class: 'k-ink' });

/** A new Kubi. `mood` is where it rests: 'idle', 'nap' or 'carry'. `pose: 'reach'` holds the right arm out. */
export function kubi({ mood = 'idle', cls, pose, held } = {}) {
  const el = svg('svg', { viewBox: '0 0 120 130', class: ['kubi', cls].filter(Boolean).join(' '), 'aria-hidden': 'true', 'data-mood': mood, 'data-rest': mood, 'data-pose': pose },
    svg('ellipse', { cx: 60, cy: 121, rx: 34, ry: 4, class: 'k-shadow' }),
    svg('g', { class: 'k-all' },
      path('M40 101v18h-8M70 101v18h8', 'k-limb'),
      path('M26 72q-13 5-13 20', 'k-limb k-arm-l'),
      path('M98 66q13 4 13 20', 'k-limb k-arm-r'),
      path('M26 62q-17-6-14-32M98 54q15-7 12-32', 'k-limb k-up'),
      path('M97 68q12-1 21-8', 'k-limb k-reach'),
      path('M26 44l16-16h56l-16 16z', 'k-top'),
      path('M82 44l16-16v58l-16 16z', 'k-side'),
      svg('rect', { x: 26, y: 44, width: 56, height: 58, class: 'k-face' }),
      svg('g', { class: 'k-eyes' }, svg('g', { class: 'k-pupils' }, eye(54), eye(70))),
      path('M49 66q5 5 10 0M65 66q5 5 10 0', 'k-mouth k-closed'),
      path('M58 82h9', 'k-mouth m-rest'),
      path('M54 78q8 15 17 0z', 'k-ink m-open'),
      path('M57 84q6-5 11 0', 'k-mouth m-think'),
      path('M98 76q8 22-22 14', 'k-limb k-chin')),
    held ?? svg('rect', { x: 34, y: 2, width: 56, height: 22, rx: 4, class: 'k-held' }),
    svg('g', { class: 'k-zzz' }, path('M100 8h11l-11 11h11', '')));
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

/** Small cubes that burst from behind Kubi. */
function confetti(el) {
  if (reducedMotion() || !el.animate) return;
  const fills = ['var(--hue)', 'var(--kubi)', 'var(--hue-mid)'];
  for (let i = 0; i < 12; i += 1) {
    const bit = svg('rect', { x: 55, y: 56, width: 9, height: 9 });
    bit.style.fill = fills[i % fills.length];
    el.append(bit);
    const angle = (Math.PI * 2 * i) / 12 - Math.PI / 2;
    const reach = 68 + (i % 3) * 16;
    bit.animate([
      { transform: 'translate(0, 0)', opacity: 1 },
      { transform: `translate(${Math.cos(angle) * reach}px, ${Math.sin(angle) * reach}px)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${Math.cos(angle) * reach * 1.1}px, ${Math.sin(angle) * reach + 36}px)`, opacity: 0 },
    ], { duration: 1000, delay: i * 16, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }).finished.then(() => bit.remove()).catch(() => bit.remove());
  }
}

/** Play a mood ('hop', 'cheer', 'nod' or 'think') on every Kubi inside `root`, the whole page by default. */
export function react(mood, root = document) {
  for (const el of root.querySelectorAll('.kubi')) {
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
    const reach = Math.min(3.5, length / 32);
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
