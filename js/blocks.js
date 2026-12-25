// The toy-block structures: one per unit, four pieces each, one piece per finished session.
import { svg, reducedMotion } from './ui.js';

const R = (x, y, w, height, c) => ['rect', { x, y, width: w, height, rx: 3, class: `c-${c}` }];
const P = (d, c) => ['path', { d, class: `c-${c}` }];
const C = (cx, cy, r, c) => ['circle', { cx, cy, r, class: `c-${c}` }];
const arch = (x, w, h, c) => P(`M${x} 140v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`, c);

// [eyes x, eyes y], then the four pieces from first built to last. Ground is y = 140.
const SHAPES = [
  [[85, 99], [R(50, 90, 70, 50, 'y')], [arch(72, 26, 33, 'r')], [R(122, 105, 34, 35, 'b')], [P('M42 90L85 50l43 40z', 'g')]], // 1 house
  [[100, 60], [R(64, 108, 72, 32, 'b')], [R(72, 76, 56, 32, 'y')], [R(80, 46, 40, 30, 'g')], [P('M74 46l26-30 26 30z', 'r')]], // 2 tower
  [[100, 82], [R(30, 90, 28, 50, 'r')], [R(142, 90, 28, 50, 'r')], [R(20, 74, 160, 16, 'y')], [P('M52 74c14-52 82-52 96 0h-16c-12-32-52-32-64 0z', 'b')]], // 3 bridge
  [[100, 62], [R(44, 105, 14, 35, 'b'), R(142, 105, 14, 35, 'b')], [R(32, 90, 136, 15, 'y')], [R(68, 40, 64, 42, 'g'), R(92, 82, 16, 8, 'g')], [C(154, 62, 12, 'r'), R(151, 72, 6, 18, 'r')]], // 4 desk
  [[100, 84], [P('M36 140c16-24 36-28 64-24 28-2 48 8 64 24z', 'g')], [P('M80 117l6-57h28l6 57z', 'y')], [R(82, 40, 36, 20, 'b')], [P('M76 40l24-22 24 22z', 'r')]], // 5 lighthouse
  [[100, 104], [R(40, 72, 32, 68, 'b')], [R(128, 72, 32, 68, 'b')], [P('M72 140V92h56v48h-12v-16a16 16 0 0 0-32 0v16z', 'y')], [R(40, 58, 11, 14, 'r'), R(61, 58, 11, 14, 'r'), R(128, 58, 11, 14, 'r'), R(149, 58, 11, 14, 'r')]], // 6 gate
  [[140, 74], [C(62, 130, 10, 'g'), C(90, 130, 10, 'g'), C(126, 130, 10, 'g'), C(154, 130, 10, 'g')], [R(46, 94, 58, 28, 'b')], [R(108, 90, 60, 32, 'r'), R(122, 60, 36, 30, 'r')], [R(54, 70, 42, 24, 'y')]], // 7 train
  [[100, 54], [R(72, 118, 20, 22, 'b'), R(108, 118, 20, 22, 'b')], [R(64, 72, 72, 46, 'y')], [R(72, 36, 56, 36, 'g')], [R(97, 20, 6, 16, 'r'), C(100, 16, 8, 'r')]], // 8 robot
  [[130, 92], [R(30, 118, 40, 22, 'b')], [R(70, 96, 40, 44, 'y')], [R(110, 74, 40, 66, 'g')], [R(150, 52, 30, 88, 'r')]], // 9 stairs
  [[100, 114], [P('M62 140l24-44v44zM138 140l-24-44v44z', 'r')], [R(84, 66, 32, 62, 'b')], [C(100, 88, 10, 'y')], [P('M84 66l16-44 16 44z', 'g')]], // 10 rocket
  [[100, 96], [P('M72 140l14-72h28l14 72z', 'y')], [arch(90, 20, 26, 'b')], [P('M78 70l22-24 22 24z', 'r')], [P('M96 58L62 28l8-8 34 30zM104 58l30-34 8 8-34 30zM104 64l34 30-8 8-30-34zM96 64l-30 34-8-8 34-30z', 'g')]], // 11 windmill
  [[77, 54], [R(40, 128, 120, 12, 'b')], [R(50, 90, 18, 38, 'r'), R(70, 98, 16, 30, 'g'), R(88, 84, 20, 44, 'y')], [R(40, 72, 120, 12, 'b')], [R(60, 38, 34, 34, 'g'), C(128, 58, 14, 'r')]], // 12 shelf
  [[100, 132], [R(66, 124, 68, 16, 'b')], [R(94, 50, 12, 74, 'y')], [R(36, 40, 128, 11, 'r')], [P('M26 88h44c0 12-10 18-22 18s-22-6-22-18zM130 88h44c0 12-10 18-22 18s-22-6-22-18zM47 51h2v37h-2zM151 51h2v37h-2z', 'g')]], // 13 scales
  [[68, 56], [R(40, 122, 56, 18, 'b')], [R(58, 40, 20, 82, 'y')], [R(40, 26, 132, 14, 'r')], [R(154, 40, 3, 36, 'g'), R(140, 76, 30, 26, 'g')]], // 14 crane
  [[88, 93], [P('M30 108h140l-22 32H52z', 'b')], [R(62, 80, 52, 28, 'y')], [R(124, 32, 6, 76, 'g')], [P('M132 38l44 56h-44z', 'r')]], // 15 boat
  [[100, 72], [R(46, 96, 108, 44, 'b')], [R(26, 66, 32, 74, 'g'), R(142, 66, 32, 74, 'g')], [R(74, 56, 52, 40, 'y')], [R(98, 20, 4, 36, 'r'), P('M102 20l28 9-28 9z', 'r')]], // 16 fortress
  [[100, 100], [R(74, 82, 52, 58, 'y')], [R(24, 106, 50, 34, 'b')], [R(126, 116, 50, 24, 'g')], [P('M84 38h32v8c0 10-7 18-16 18s-16-8-16-18zM96 62h8v10h-8zM86 72h28v10H86z', 'r')]], // 17 podium
  [[89, 70], [R(30, 82, 34, 58, 'b')], [R(70, 50, 38, 90, 'y')], [R(114, 72, 30, 68, 'g')], [R(150, 96, 28, 44, 'r'), C(160, 30, 13, 'r')]], // 18 city
];

const piece = (shapes, cls) => svg('g', { class: cls }, shapes.map(([tag, props]) => svg(tag, props)));

function eyes([x, y], blink) {
  const eye = (cx) => [
    svg('circle', { cx, cy: y, r: 7, class: 'eye-white' }),
    svg('circle', { cx: cx + 1.5, cy: y + 1.5, r: 3.2, class: 'eye-dot' }),
  ];
  return svg('g', { class: blink ? 'eyes blink' : 'eyes' }, eye(x - 9), eye(x + 9));
}

/** A block falls, squashes, bounces once and settles. */
function drop(el, delay) {
  if (reducedMotion() || !el.animate) return;
  el.animate([
    { transform: 'translateY(-110px) scale(0.96, 1.06)', opacity: 0, offset: 0, easing: 'cubic-bezier(0.55, 0, 0.9, 0.6)' },
    { opacity: 1, offset: 0.15 },
    { transform: 'translateY(0) scale(1.1, 0.8)', offset: 0.55, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
    { transform: 'translateY(-7px) scale(0.97, 1.05)', offset: 0.76, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' },
    { transform: 'none', opacity: 1, offset: 1 },
  ], { duration: 640, delay, fill: 'backwards' });
}

/**
 * The structure for a unit with `built` of 4 pieces in place; the rest are dashed outlines.
 * With `dropLast` the newest piece falls into place.
 */
export function structure(unit, built, { dropLast = false, label, small = false } = {}) {
  const [face, ...pieces] = SHAPES[unit - 1];
  const root = svg('svg', {
    viewBox: '0 0 200 150',
    class: `blocks${small ? ' blocks-small' : ''}`,
    role: label ? 'img' : null,
    'aria-label': label ?? null,
    'aria-hidden': label ? null : 'true',
  }, svg('path', { d: 'M8 141h184', class: 'ground' }));
  pieces.forEach((shapes, i) => {
    const el = piece(shapes, i < built ? 'piece' : 'piece ghost');
    root.append(el);
    if (dropLast && i === built - 1) drop(el, 250);
  });
  // The face appears once the piece it sits on is in place, and wakes up when the unit is complete.
  if (built >= 4) root.append(eyes(face, true));
  return root;
}
