// Unit colours and icons, the arc of tiles around Kubi, and the navigation icons.
import { svg } from './ui.js';

const HUES = ['blue', 'coral', 'green', 'pink', 'teal', 'orange'];
export const hueOf = (unit) => HUES[(unit - 1) % HUES.length];

// One glyph per unit, drawn inside -15..15. Each echoes the structure that unit builds. [main, soft]
const GLYPHS = [
  ['M-10 13V-1h20v14H4V6a4 4 0 0 0-8 0v7z', 'M-15 0L0-15 15 0z'], // house
  ['M-11 4h22v9h-22zM-8-6H8v8H-8z', 'M-6-15H6v7H-6z'], // tower
  ['M-15-6h30v6h-30zM-12 0h6v13h-6zM6 0h6v13H6z', 'M-10-8a10 9 0 0 1 20 0h-5a5 4 0 0 0-10 0z'], // bridge
  ['M-15 2h30v4h-30zM-12 6h4v8h-4zM8 6h4v8H8z', 'M-11-14h12v14h-12zM6-12h5v10l-2.5 3L6-2z'], // desk with paper and pencil
  ['M-7 14l2-18H5l2 18zM-5-11H5v6H-5zM-6-11L0-16l6 5z', 'M-7-8l-8-5v9zM7-8l8-5v9z'], // lighthouse
  ['M-14 13V-7h8v20zM6 13V-7h8v20z', 'M-6-3H6v16H2V8a2 2 0 0 0-4 0v5h-4zM-14-13h3v4h-3zM-9-13h3v4h-3zM6-13h3v4H6zM11-13h3v4h-3z'], // gate
  ['M-15-4h19v11h-19zM5-12h10v19H5z', 'M-12 7a4 4 0 1 0 .1 0zM-1 7a4 4 0 1 0 .1 0zM10 7a4 4 0 1 0 .1 0z'], // train
  ['M-11-8h22v19h-22zM-8-1a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0zM1-1a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0zM-5 5h10v3H-5z', 'M-1.5-15h3v7h-3zM-15-3h4v9h-4zM11-3h4v9h-4zM-8 11h5v4h-5zM3 11h5v4H3z'], // robot
  ['M5-4h9v18H5z', 'M-15 6h8v8h-8zM-5 1h8v13h-8zM-13 1L-2-10l-3-3h11v11l-3-3L-9 5z'], // stairs going up
  ['M-5 7V-6L0-15l5 9V7z', 'M-12 13l7-12v12zM12 13L5 1v12z'], // rocket
  ['M-4 15l2-15h4l2 15z', 'M-14-12l3-3L0-4l11-11 3 3L3-1l11 11-3 3L0 2l-11 11-3-3L-3-1z'], // windmill
  ['M-15-2h30v4h-30zM-15 11h30v4h-30z', 'M-12-14h6v12h-6zM-4-11h5v9h-5zM4-13h7v11H4zM-10 3h9v8h-9z'], // shelf
  ['M-1.5-13h3v25h-3zM-12-11h24v3h-24zM-8 12H8v3H-8z', 'M-15-1h12a6 6 0 0 1-12 0zM3-1h12a6 6 0 0 1-12 0z'], // scales
  ['M-11-10h5v25h-5zM-15-14h30v4h-30z', 'M9-10h2v10H9zM5 0h10v8H5z'], // crane
  ['M-15 4h30l-5 9h-20zM-1-14h2v18h-2z', 'M3-13L14 1H3z'], // boat
  ['M-13-4h26v17h-8V8a5 5 0 0 0-10 0v5h-8zM-13-12h6v8h-6zM7-12h6v8H7z', 'M-3-9h6v5h-6z'], // fortress
  ['M-5-2H5v15H-5zM-15 5h10v8h-10zM5 8h10v5H5z', 'M-6-15H6v3a6 6 0 0 1-12 0z'], // podium
  ['M-15-2h7v15h-7zM-6-11h9v24h-9z', 'M5-5h6v18H5zM12 3h3v10h-3zM11-14a3 3 0 1 0 .1 0z'], // city
];

const glyph = (unit) => GLYPHS[unit - 1].map((d, i) => d && svg('path', { d, class: i ? 'g2' : 'g' }));

export const tile = (unit, cls = '') =>
  svg('svg', { viewBox: '-24 -24 48 48', class: `tile ${cls}`.trim(), 'data-hue': hueOf(unit), 'aria-hidden': 'true' },
    svg('rect', { x: -24, y: -24, width: 48, height: 48, rx: 14, class: 'tile-bg' }), glyph(unit));

/** Nine unit tiles on an arc, the given unit at the top. */
export function arcTiles(unit) {
  const tiles = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((step, i) => {
    const n = ((unit - 1 + step + 18) % 18) + 1;
    const inner = svg('g', { class: 'arc-tile', 'data-hue': hueOf(n) },
      svg('rect', { x: -30, y: -30, width: 60, height: 60, rx: 17, class: 'tile-bg' }),
      svg('g', { transform: 'scale(1.25)' }, glyph(n)));
    inner.style.setProperty('--i', Math.abs(step));
    return svg('g', { transform: `rotate(${step * 14.5} 280 340) translate(280 56)`, class: 'tile' }, inner);
  });
  return svg('svg', { viewBox: '0 0 560 220', class: 'arc-tiles', 'aria-hidden': 'true' }, svg('g', { class: 'arc-spin' }, tiles));
}

const NAV_ICONS = {
  today: ['M4 4h7v7H4zM13 13h7v7h-7z', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
  course: ['M8 4h8v7H8z', 'M3 13h8v7H3zM13 13h8v7h-8zM8 4h8v7H8z'],
  homework: ['M6 3h9l4 4v14H6z', 'M6 3h9l4 4v14H6zM14 3v5h5M9 14l2 2 4-4'],
  toolbox: ['M4 8h16v12H4z', 'M4 8h16v12H4zM9 8V4h6v4M4 13h16M12 11v4'],
  progress: ['M9.5 9h5v11h-5z', 'M3 13h5v7H3zM9.5 9h5v11h-5zM16 4h5v16h-5z'],
};

export const navIcon = (name) =>
  svg('svg', { viewBox: '0 0 24 24', class: 'nav-icon', 'aria-hidden': 'true' },
    svg('path', { d: NAV_ICONS[name][0], class: 'soft' }), svg('path', { d: NAV_ICONS[name][1], class: 'line' }));
