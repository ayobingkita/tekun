// The one scripted moment: after a session, Kubi carries its block in and lays it.
import { svg, reducedMotion } from './ui.js';
import { build, held } from './blocks.js';
import { kubi, react } from './kubi.js';
import { hueOf } from './tiles.js';

export function dropScene(unit, built, { label } = {}) {
  const carrying = !reducedMotion();
  const hero = kubi({ mood: carrying ? 'carry' : 'idle', held: carrying ? held(unit, Math.max(0, built - 1)) : undefined });
  hero.setAttribute('x', 24);
  hero.setAttribute('y', 58);
  hero.setAttribute('width', 100); // CSS sizing is ignored on a nested drawing
  hero.setAttribute('height', 108);
  const art = svg('svg', { viewBox: '0 0 360 170', role: 'img', 'aria-label': label },
    svg('path', { d: 'M8 160h344', class: 'ground' }),
    svg('g', { transform: 'translate(150 20)' }, build(unit, built, { dropLast: true, delay: 1000, from: [-68, 50] })),
    svg('g', { class: carrying ? 'walk' : '' }, hero));
  const wrap = document.createElement('div');
  wrap.className = 'drop-scene';
  wrap.dataset.hue = hueOf(unit);
  wrap.append(art);
  if (carrying) {
    // Hand over the block as it starts to fall, then cheer once it has landed.
    setTimeout(() => { hero.dataset.mood = hero.dataset.rest = 'idle'; }, 1000);
    setTimeout(() => { if (wrap.isConnected) react('cheer', wrap); }, 1800);
  }
  return wrap;
}
