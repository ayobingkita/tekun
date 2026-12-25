// The level colour of each unit, its two-tone icon, and the navigation icons.
import { svg } from './ui.js';

const HUES = ['blue', 'green', 'coral']; // beginner, intermediate, advanced
export const hueOf = (unit) => HUES[Math.floor((unit - 1) / 6) % HUES.length];

// One icon per unit, drawn in a 32 by 32 space. Each echoes the unit's demo. [main, soft]
const ICONS = [
  ['M2 12h8v8H2zM12 12h8v8h-8z', 'M22 12h8v8h-8z'], // next word
  ['M3 4h26v18H15l-7 6v-6H3zM8 9v3h16V9zM8 15v3h10v-3z', ''], // prompt
  ['M2 23h28v4H2zM6 14h9v8H6zM17 10h9v12h-9z', 'M20 1l8 3-3 8-8-3z'], // desk, one paper falling
  ['M5 3h18v12a7 7 0 0 0-8 11H5zM9 8v3h10V8z', 'M22 15a7 7 0 1 0 .1 0zM26 26l3-3 3 3-3 3z'], // claim and magnifier
  ['M2 4h28v6H2zM6 15h20v4H6z', 'M2 10h28v18H2zM10 22h12v4H10z'], // page
  ['M3 7h26v4H3zM3 21h16v4H3z', 'M8 13h18v6H8z'], // redaction
  ['M2 14h9v4H2zM11 9h8v14h-8zM19 11h4v3h-4zM19 18h4v3h-4z', 'M25 6h6v20h-6z'], // plug and socket
  ['M16 3a13 13 0 0 1 13 13h-5a8 8 0 0 0-8-8zM12 12h8v8h-8z', 'M29 16A13 13 0 0 1 4 21l5-2a8 8 0 0 0 15-3zM4 21a13 13 0 0 1 12-18v5a8 8 0 0 0-7 11z'], // loop
  ['M3 5h18v5H3zM9 14h20v5H9z', 'M9 23h14v5H9z'], // code
  ['M3 5h26v8H3zm4 3v2h8V8z', 'M3 19h26v8H3z'], // a change to accept
  ['M3 8h18V3l9 8-9 8v-5H3z', 'M29 20H11v-4l-9 8 9 8v-5h18z'], // request and reply
  ['M5 2h16l6 6v22H5zM9 19v4h14v-4z', 'M9 9h12v3H9zM9 14h14v3H9z'], // a found passage
  ['M5 14h9v16H5zM18 4h9v26h-9z', 'M5 7h9v4H5z'], // two scores
  ['M2 8h8v16H2zM22 8h8v16h-8z', 'M12 8h8v16h-8z'], // three tools
  ['M3 20h6v10H3zM13 14h6v16h-6z', 'M23 4h6v26h-6z'], // rising cost
  ['M16 2l12 5v9c0 7-5 11-12 14C9 27 4 23 4 16V7z', 'M10 15h12v4H10z'], // shield over a line
  ['M5 3h22v26H5zM9 8v7h7V8z', 'M19 9h4v3h-4zM9 19h14v3H9zM9 23h10v3H9z'], // CV
  ['M8 3h3v27H8zM11 4h17l-5 6 5 6H11z', 'M3 27h13v3H3z'], // flag
];

export const unitIcon = (unit) => {
  const [main, soft] = ICONS[unit - 1];
  return svg('svg', { viewBox: '0 0 32 32', class: 'unit-icon', 'data-hue': hueOf(unit), 'aria-hidden': 'true' },
    soft && svg('path', { d: soft, class: 'soft' }), svg('path', { d: main, class: 'main', 'fill-rule': 'evenodd' }));
};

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
