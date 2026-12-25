// Draws the app icon (three toy blocks, the top one with eyes) as PNGs, with no dependencies. Run: node tools/make-icons.mjs
import { writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

const INK = [23, 25, 28];
const WHITE = [255, 255, 255];

// Shapes in the same 64-unit square as favicon.svg, drawn in order.
const rect = (x, y, w, h, color) => ({ color, hit: (px, py) => px >= x && px < x + w && py >= y && py < y + h });
const dot = (cx, cy, r, color) => ({ color, hit: (px, py) => Math.hypot(px - cx, py - cy) < r });
const SHAPES = [
  rect(10, 36, 21, 18, [47, 107, 255]),
  rect(33, 36, 21, 18, [31, 168, 106]),
  rect(21, 16, 22, 18, [255, 196, 46]),
  dot(28, 25, 3.5, WHITE),
  dot(37, 25, 3.5, WHITE),
  dot(28.5, 25.5, 1.8, INK),
  dot(37.5, 25.5, 1.8, INK),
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
        const color = SHAPES.findLast((s) => s.hit(x, y))?.color ?? INK;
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
