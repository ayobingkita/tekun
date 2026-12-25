// Draws the app icon (Kubi on a blue tile) as PNGs, with no dependencies. Run: node tools/make-icons.mjs
import { writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

const BLUE = [36, 87, 245];
const YELLOW = [255, 197, 46];
const AMBER = [226, 163, 10];
const WHITE = [255, 255, 255];
const INK = [27, 26, 46];

// Shapes in the same 64-unit square as favicon.svg, drawn in order. The square itself is filled
// edge to edge so launchers can crop it (maskable).
const round = (x, y, w, h, r, color) => ({
  color,
  hit: (px, py) => Math.hypot(Math.max(x + r - px, 0, px - (x + w - r)), Math.max(y + r - py, 0, py - (y + h - r))) <= r
    && px >= x && px <= x + w && py >= y && py <= y + h,
});
const dot = (cx, cy, r, color) => ({ color, hit: (px, py) => Math.hypot(px - cx, py - cy) < r });
// The smile: the same curve as the SVG, drawn as a run of dots.
const smile = Array.from({ length: 13 }, (_, i) => dot(26 + i, 39 + 10 * (i / 12) * (1 - i / 12), 1.5, INK));
const SHAPES = [
  round(14, 14, 36, 36, 11, AMBER),
  round(14, 14, 36, 31, 11, YELLOW),
  round(20, 49, 9, 7, 3, AMBER),
  round(35, 49, 9, 7, 3, AMBER),
  dot(25, 28, 6, WHITE),
  dot(39, 28, 6, WHITE),
  dot(26, 29, 3, INK),
  dot(40, 29, 3, INK),
  ...smile,
];

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), body.length + 4);
  return out;
};

function png(size) {
  const rows = [];
  for (let py = 0; py < size; py += 1) {
    const row = Buffer.alloc(1 + size * 3);
    for (let px = 0; px < size; px += 1) {
      const sum = [0, 0, 0];
      // 3x3 samples per pixel for smooth edges
      for (let i = 0; i < 9; i += 1) {
        const x = ((px + (i % 3 + 0.5) / 3) / size) * 64;
        const y = ((py + (Math.floor(i / 3) + 0.5) / 3) / size) * 64;
        const color = SHAPES.findLast((s) => s.hit(x, y))?.color ?? BLUE;
        for (let c = 0; c < 3; c += 1) sum[c] += color[c];
      }
      row.set(sum.map((v) => Math.round(v / 9)), 1 + px * 3);
    }
    rows.push(row);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header), chunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

for (const [name, size] of [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
  writeFileSync(new URL(`../icons/${name}.png`, import.meta.url), png(size));
  console.log(`icons/${name}.png`);
}
