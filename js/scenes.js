// One animated scene per unit: its structure, Kubi, and a short story about the topic.
import { svg, reducedMotion } from './ui.js';
import { build, held } from './blocks.js';
import { kubi, react } from './kubi.js';
import { hueOf } from './tiles.js';

const r = (x, y, width, height, cls, rx = 5) => svg('rect', { x, y, width, height, rx, class: cls });
const c = (cx, cy, radius, cls) => svg('circle', { cx, cy, r: radius, class: cls });
const p = (d, cls) => svg('path', { d, class: cls });

/** Animated group. `a` names a keyframe; the rest set delay, duration, repeats and travel. */
function act(a, { d = 0, t, n, e, x, y, len } = {}, ...children) {
  const g = svg('g', { class: 'act', 'data-a': a }, children);
  const vars = { a: `a-${a}`, d: `${d}ms`, t: t && `${t}ms`, n, e, x: x !== undefined && `${x}px`, y: y !== undefined && `${y}px`, len };
  for (const [key, value] of Object.entries(vars)) if (value || value === 0) g.style.setProperty(`--${key}`, value);
  return g;
}
const draw = (d, len, delay) => act('draw', { d: delay, t: 600, len, e: 'ease-out' }, svg('path', { d, class: 'a-line', 'stroke-dasharray': len }));
const pop = (delay, ...children) => act('pop', { d: delay, t: 520 }, ...children);
const fall = (delay, ...children) => act('fall', { d: delay, t: 640, e: 'ease-in' }, ...children);
const float = (delay, ...children) => act('float', { d: delay, t: 3200, n: 'infinite', e: 'ease-in-out' }, ...children);
const magnifier = (x, y) => [c(x, y, 17, 'a-card'), p(`M${x + 12} ${y + 12}l15 15`, 'a-line'), p(`M${x - 8} ${y - 3}a9 9 0 0 1 7-7`, 'a-line')];
const mini = (x, y) => [r(x, y, 24, 24, 'k-edge', 8), r(x, y - 2, 24, 23, 'k-face', 8), c(x + 8, y + 9, 4, 'k-white'), c(x + 17, y + 9, 4, 'k-white'), c(x + 9, y + 9, 2, 'k-dot'), c(x + 18, y + 9, 2, 'k-dot')];
const gear = (x, y, radius) => [
  ...[0, 45, 90, 135].map((a) => svg('rect', { x: x - radius - 5, y: y - 4, width: radius * 2 + 10, height: 8, rx: 3, class: 'a-fill', transform: `rotate(${a} ${x} ${y})` })),
  c(x, y, radius, 'a-fill'), c(x, y, radius / 2.4, 'a-white'),
];

// Coordinates are in a 360 by 220 stage. Kubi stands at the left, the structure from x 130 to 330.
const STORIES = [
  // 1 How AI works: tokens ride in, then the next one is guessed.
  () => [p('M16 84h150', 'a-thin'), ...[24, 58, 92].map((x, i) => act('from-left', { d: 200 + i * 320 }, r(x, 54, 27, 27, ['a-fill', 'a-mid', 'a-deep'][i]))),
    act('pop', { d: 1200 }, r(126, 54, 27, 27, 'a-card'), p('M135 63q4-6 9-2t-4 8v2', 'a-line'), c(140, 77, 2, 'a-deep')),
    fall(2300, r(126, 54, 27, 27, 'a-fill'), p('M133 68l5 5 9-10', 'k-mouth a-white-stroke'))],
  // 2 Prompts: Kubi says what it wants, clearly.
  () => [pop(250, r(24, 26, 104, 62, 'a-card', 18), p('M56 87l-6 17 22-17', 'a-card')), draw('M40 45h70', 70, 700), draw('M40 59h52', 52, 1100), draw('M40 73h62', 62, 1500),
    act('travel', { d: 2200, t: 900, x: 120, y: 40, e: 'ease-in-out' }, c(136, 60, 7, 'a-fill'))],
  // 3 Context: the desk can only hold so much.
  () => [...[[206, 74], [232, 62], [258, 76], [220, 48]].map(([x, y], i) => fall(200 + i * 260, r(x, y, 24, 20, ['a-mid', 'a-fill', 'a-deep', 'a-mid'][i]))),
    act('spill', { d: 1500, t: 1500, e: 'ease-in' }, r(286, 90, 24, 20, 'a-fill')), act('spill', { d: 2400, t: 1500, e: 'ease-in' }, r(280, 84, 24, 20, 'a-deep'))],
  // 4 Everyday work: papers arrive, a chart comes out.
  () => [...[0, 1, 2].map((i) => act('from-right', { d: 200 + i * 240 }, r(250 + i * 14, 18 + i * 9, 46, 56, 'a-card', 8), p(`M${259 + i * 14} ${34 + i * 9}h28M${259 + i * 14} ${46 + i * 9}h20`, 'a-line'))),
    ...[[28, 40], [54, 62], [80, 80]].map(([x, height], i) => act('rise', { d: 1200 + i * 220 }, r(x, 96 - height, 20, height, ['a-mid', 'a-fill', 'a-deep'][i]))), p('M22 98h86', 'a-line')],
  // 5 Making things: shapes pop into being.
  () => [pop(300, float(0, c(52, 56, 20, 'a-fill'))), pop(700, float(500, p('M106 24l24 40H82z', 'a-deep'))), pop(1100, float(900, r(286, 36, 34, 34, 'a-mid', 9))),
    pop(1500, float(1300, p('M250 20l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z', 'a-fill')))],
  // 6 Safe use: the shield goes up and gets its check.
  () => [pop(300, p('M62 24l38 12v24c0 24-18 36-38 44-20-8-38-20-38-44V36z', 'a-card')), draw('M46 62l12 12 22-24', 50, 900),
    act('flash', { d: 1500, t: 700 }, c(108, 34, 9, 'a-fill'))],
  // 7 Connectors: a new wagon rolls in and couples.
  () => [act('from-right', { d: 400, t: 900, e: 'ease-out' }, r(314, 164, 34, 22, 'a-fill'), c(322, 188, 7, 'a-deep'), c(340, 188, 7, 'a-deep'), p('M314 176h-9', 'a-line')),
    act('flash', { d: 1300, t: 700 }, c(309, 176, 7, 'a-mid')),
    r(262, 100, 14, 16, 'a-deep', 3), r(258, 94, 22, 8, 'a-fill', 4),
    ...[0, 1, 2].map((i) => pop(1700 + i * 300, float(i * 400, c(268 - i * 15, 82 - i * 17, 6 + i * 2, 'a-mid'))))],
  // 8 Agents: helpers go out and come back with the goods.
  () => [[20, 190, 28], [52, 240, -2], [84, 140, -20]].map(([x, dx, dy], i) => act('send', { d: 400 + i * 450, t: 2200, x: dx, y: dy, e: 'ease-in-out' }, mini(x, 50 + i * 4), r(x + 6, 36 + i * 4, 12, 12, ['a-fill', 'a-deep', 'a-mid'][i], 3))),
  // 9 Code: brackets and typed lines.
  () => [pop(200, r(18, 24, 116, 72, 'a-card', 14)), draw('M44 40L32 52l12 12', 36, 700), draw('M108 40l12 12-12 12', 36, 900), draw('M82 36L70 68', 36, 1100),
    draw('M32 80h52', 52, 1600), draw('M92 80h24', 24, 2100)],
  // 10 Claude Code: a terminal gives the word and the rocket lifts.
  () => [pop(200, r(18, 22, 118, 76, 'a-deep', 14), c(31, 35, 4, 'a-white'), c(44, 35, 4, 'a-white')),
    ...[[52, 72], [66, 50], [80, 86]].map(([y, w], i) => act('draw', { d: 700 + i * 450, t: 500, len: w, e: 'linear' }, svg('path', { d: `M32 ${y}h${w}`, class: 'k-mouth a-white-stroke', 'stroke-dasharray': w }))),
    pop(2100, float(0, p('M220 196q10 24 20 0 4 14-4 20h-12q-8-6-4-20z', 'a-warn')))],
  // 11 API: a request goes out, an answer comes back.
  () => [pop(200, r(30, 40, 54, 44, 'a-card', 12)), draw('M46 56h22M46 68h14', 40, 600), p('M92 62q60-50 120-10', 'a-thin'),
    act('send', { d: 900, t: 1800, x: 122, y: -10, e: 'ease-in-out' }, c(92, 62, 9, 'a-fill')),
    pop(2700, r(98, 22, 30, 24, 'a-fill', 9), p('M106 34l5 5 9-10', 'k-mouth a-white-stroke'))],
  // 12 Documents: search the shelf, pull the right page.
  () => [act('sweep', { d: 500, t: 2000, e: 'ease-in-out' }, magnifier(218, 62)),
    pop(2500, float(0, r(48, 28, 48, 62, 'a-card', 8), p('M58 46h28M58 58h28M58 70h16', 'a-line')))],
  // 13 Evals: two answers on the scales, one wins.
  () => [fall(300, r(166, 118, 28, 24, 'a-card'), p('M172 127h16M172 134h10', 'a-line')), fall(900, r(266, 118, 28, 24, 'a-card'), p('M272 127h16M272 134h14', 'a-line')),
    act('tilt', { d: 1600, t: 1600, e: 'ease-in-out' }, c(230, 44, 16, 'a-card'), p('M230 44v-10M230 44l7 5', 'a-line')),
    pop(3000, c(294, 110, 13, 'a-fill'), p('M288 110l4 5 8-9', 'k-mouth a-white-stroke'))],
  // 14 Production: the gears turn and the load holds steady.
  () => [act('turn', { d: 300, t: 2200, e: 'ease-in-out' }, gear(52, 52, 20)), act('turn', { d: 300, t: 2200, e: 'ease-in-out' }, gear(96, 80, 13)),
    pop(2400, r(108, 26, 46, 22, 'a-fill', 11), c(119, 37, 4, 'a-white'))],
  // 15 Shipping: it sails, and it counts the cost.
  () => [act('wave', { t: 3600, n: 'infinite', e: 'ease-in-out' }, p('M120 196q14-10 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0', 'a-line')),
    ...[0, 1, 2, 3].map((i) => fall(500 + i * 250, r(38, 84 - i * 13, 46, 11, i % 2 ? 'a-mid' : 'a-fill', 5.5)))],
  // 16 Security: a suspicious block is inspected and turned away.
  () => [act('bounce-off', { d: 500, t: 2600, e: 'ease-in-out' }, r(116, 140, 30, 30, 'a-warn', 8), p('M131 148v9M131 163v1', 'k-mouth a-white-stroke')),
    act('sweep', { d: 600, t: 1600, e: 'ease-in-out' }, magnifier(96, 66))],
  // 17 Career: up to the podium, flags out.
  () => [pop(300, float(0, p('M58 22l9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2z', 'a-fill'))),
    ...[[252, 40, 0], [296, 58, 300]].map(([x, y, d]) => pop(800 + d, p(`M${x} ${y}v46`, 'a-line'), p(`M${x} ${y}h28l-7 9 7 9h-28z`, 'a-mid')))],
  // 18 Capstone: the city lights up, window by window.
  () => [...[[170, 150], [182, 170], [212, 118], [224, 140], [212, 164], [254, 140], [260, 166], [288, 164]].map(([x, y], i) => pop(500 + i * 220, r(x, y, 9, 11, 'a-white', 2.5))),
    pop(2500, float(0, p('M76 26l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z', 'a-fill')))],
];

// Pause scenes and arcs that are off screen.
const watcher = typeof IntersectionObserver === 'function'
  ? new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('paused', !e.isIntersecting)))
  : null;
export const rest = (el) => { watcher?.observe(el); return el; };

/** Play the story again from the start. */
function replay(el) {
  if (reducedMotion()) return;
  for (const animation of el.getAnimations?.({ subtree: true }) ?? []) {
    if (animation.animationName?.startsWith('a-') && animation.animationName !== 'a-walk') {
      animation.currentTime = 0;
      animation.play();
    }
  }
}

/**
 * The scene for a unit with `built` of 4 pieces. With `celebrate`, Kubi carries the newest block in,
 * it drops into place and Kubi cheers.
 */
export function scene(unit, built, { celebrate = false, label } = {}) {
  const still = reducedMotion();
  const carrying = celebrate && !still;
  const hero = kubi({ mood: carrying ? 'carry' : celebrate ? 'cheer' : 'idle', held: carrying ? held(unit, Math.max(0, built - 1)) : undefined });
  hero.setAttribute('x', 16);
  hero.setAttribute('y', 98);
  hero.setAttribute('width', 100); // CSS sizing is ignored on a nested drawing
  hero.setAttribute('height', 108);
  const actor = celebrate && !still
    ? act('walk', { t: 1000, e: 'linear' }, hero)
    : hero;
  const art = svg('svg', { viewBox: '0 0 360 220', role: label ? 'img' : null, 'aria-label': label ?? null, 'aria-hidden': label ? null : 'true' },
    c(322, 40, 22, 'sun'),
    r(146, 22, 60, 16, 'cloud', 8), c(165, 24, 12, 'cloud'), c(185, 22, 8, 'cloud'), r(18, 34, 46, 12, 'cloud', 6), c(36, 35, 9, 'cloud'),
    p('M-200 196v-40q130-30 250-4t220-34q50-18 290 8v70z', 'hill'),
    p('M-200 196v-4q110 6 200-22 70-46 160-18t200-30q60-20 200-4v78z', 'hill'),
    p('M-200 196h760', 'ground'),
    svg('g', { transform: 'translate(130 55)' }, build(unit, built, { dropLast: celebrate, delay: 1000, from: [-64, 51] })),
    svg('g', { class: celebrate ? 'story still' : 'story' }, STORIES[unit - 1]()),
    actor);
  const wrap = document.createElement('div');
  wrap.className = 'scene';
  wrap.dataset.hue = hueOf(unit);
  wrap.append(art);
  wrap.addEventListener('click', (event) => {
    if (!event.target.closest('.kubi')) replay(wrap);
  });
  if (celebrate && !still) {
    // Hand over the block as it starts to fall, then cheer once it has landed.
    setTimeout(() => { hero.dataset.mood = hero.dataset.rest = 'idle'; }, 1000);
    setTimeout(() => { if (wrap.isConnected) react('cheer'); }, 1800);
  }
  return rest(wrap);
}
