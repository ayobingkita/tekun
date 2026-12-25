// Draws the app icon (Kubi, a yellow cube, on a blue tile) as PNGs, with no dependencies. Run: node tools/make-icons.mjs
import { writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';

const BLUE = [36, 87, 245];
const YELLOW = [255, 196, 46];
const TOP = [255, 224, 138];
const SIDE = [217, 154, 6];
const INK = [27, 26, 51];

// The same shapes as favicon.svg, in its 64-unit square, drawn in order. The square itself is filled
// edge to edge so launchers can crop it (maskable).
const polygon = (points, color) => ({
  color,
  hit: (px, py) => points.reduce((inside, [x, y], i) => {
    const [x2, y2] = points[(i + 1) % points.length];
    return (y > py) !== (y2 > py) && px < x + ((py - y) / (y2 - y)) * (x2 - x) ? !inside : inside;
  }, false),
});
const oval = (cx, cy, rx, ry, color) => ({ color, hit: (px, py) => ((px - cx) / rx) ** 2 + ((py - cy) / ry) ** 2 < 1 });
const line = (x1, x2, y, r, color) => ({ color, hit: (px, py) => Math.hypot(px - Math.max(x1, Math.min(x2, px)), py - y) < r });
const SHAPES = [
  polygon([[14, 21.5], [22, 13.5], [50, 13.5], [42, 21.5]], TOP),
  polygon([[42, 21.5], [50, 13.5], [50, 42.5], [42, 50.5]], SIDE),
  polygon([[14, 21.5], [42, 21.5], [42, 50.5], [14, 50.5]], YELLOW),
  oval(24, 32.5, 2.5, 3.4, INK),
  oval(32, 32.5, 2.5, 3.4, INK),
  line(26, 31, 40.5, 1.2, INK),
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
