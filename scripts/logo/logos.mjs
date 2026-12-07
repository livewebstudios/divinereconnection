// Logo star size, header PNG and social share image, in one command.
//
//   node scripts/logo/logos.mjs          # star at 1.7x (round 8, Stella 12-06)
//   node scripts/logo/logos.mjs 1.5      # any other size, same rules
//
// What it does, in order:
// 1. Sets the starburst between "Divine" and "ReConnection" to SCALE times
//    the original round 3 header star (43.3 units tall), in the nine
//    public/images/{wordmark,lockup,lockup-mobile}-*.svg files and in
//    scripts/logo/header-wordmark.svg (the header's wide-tracking wordmark).
//    The star keeps its left edge and its centre height. Only "ReConnection"
//    moves, right by however much the star grew, so the space on each side
//    of the star stays the same. Letters are never scaled. The viewBox grows
//    by the same amount (and a touch taller if the star would poke out).
//    Running it twice with the same SCALE changes nothing.
// 2. Renders public/images/logoRGB.png from header-wordmark.svg at the
//    round 3 pixel scale (115 px per 63.9 units), so letters keep their size.
// 3. Rebuilds public/images/og-default.jpg (1200 x 630): lockup-white.svg on
//    scripts/logo/og-background.png (the round 3 gradient with the old logo
//    taken out), centred, at the same letter size as before (0.7215 px/unit).
// Then it prints the new pixel sizes for Header.astro, Footer.astro and the
// Base.astro JSON-LD.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const SCALE = Number(process.argv[2] ?? 1.7);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const IMG = path.join(ROOT, 'public/images');
const PX = 115 / 63.9; // header PNG pixels per SVG unit
const ORIGINAL_H = 78 / PX; // the round 3 header star, in units
const OG_SCALE = 0.7215; // og image pixels per unit (round 3 letter size)
const PAD = 0.8; // units kept clear around the star inside the viewBox

const PUBLIC = ['wordmark', 'lockup', 'lockup-mobile'].flatMap((k) =>
  ['deep-purple', 'lavender', 'white'].map((c) => path.join(IMG, `${k}-${c}.svg`)),
);
const HEADER = path.join(HERE, 'header-wordmark.svg');

const STAR_RE = /(<path class="star"[^>]*transform=")translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)(")/;
const STAR_D = /<path class="star"[^>]*\bd="M[^"]*?"/;

function resize(file, isHeader) {
  let svg = fs.readFileSync(file, 'utf8');
  const m = svg.match(STAR_RE);
  if (!m) throw new Error(`no star in ${file}`);
  const tx = Number(m[2]);
  const k = Number(m[4]);
  const cy = Number(m[3]) + 50 * k;
  const nk = Number(((ORIGINAL_H * SCALE) / 100).toFixed(4));
  const ty = cy - 50 * nk;
  const delta = 100 * (nk - k);
  svg = svg.replace(STAR_RE, `$1translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${nk.toFixed(4)})$5`);

  if (isHeader) {
    // 18 letters, each in <g transform="translate(dx 0)">; ReConnection is 7 to 18
    let i = 0;
    svg = svg.replace(/<g transform="translate\(([-\d.]+) 0\)">/g, (all, dx) =>
      i++ >= 6 ? `<g transform="translate(${(Number(dx) + delta).toFixed(2)} 0)">` : all,
    );
    if (i !== 18) throw new Error(`expected 18 letters in ${file}, found ${i}`);
  } else {
    const g = /transform="translate\(([-\d.]+) -566\.90\)"/;
    if (!g.test(svg)) throw new Error(`no ReConnection group in ${file}`);
    svg = svg.replace(g, (all, x) => `transform="translate(${(Number(x) + delta).toFixed(2)} -566.90)"`);
  }

  // The starburst's tips reach 0.54 past its 0-100 box.
  const top = ty - 0.54 * nk;
  const bottom = ty + 100.54 * nk;
  svg = svg.replace(/viewBox="([^"]*)"/, (all, v) => {
    const [x, y, w, h] = v.split(/\s+/).map(Number);
    const y0 = Math.min(y, top - PAD);
    const y1 = Math.max(y + h, bottom + PAD);
    return `viewBox="${x.toFixed(1)} ${y0.toFixed(1)} ${(w + delta).toFixed(1)} ${(y1 - y0).toFixed(1)}"`;
  });
  if (!STAR_D.test(svg)) throw new Error(`star path lost in ${file}`);
  fs.writeFileSync(file, svg);
  const vb = svg.match(/viewBox="([^"]*)"/)[1];
  console.log(`${path.relative(ROOT, file).padEnd(44)} viewBox ${vb}  (+${delta.toFixed(2)})`);
  return vb.split(/\s+/).map(Number);
}

function sized(svg, w, h) {
  return Buffer.from(svg.replace(/<svg /, `<svg width="${w}" height="${h}" `));
}

console.log(`Star at ${SCALE}x the original (${(ORIGINAL_H * SCALE).toFixed(1)} units tall)\n`);
const dims = {};
for (const f of PUBLIC) {
  const vb = resize(f, false);
  dims[path.basename(f, '.svg')] = [Math.round(vb[2]), Math.round(vb[3])];
}
const hvb = resize(HEADER, true);

// 2. Header PNG
const hw = Math.ceil(hvb[2] * PX);
const hh = Math.round(hvb[3] * PX);
await sharp(sized(fs.readFileSync(HEADER, 'utf8'), hw, hh))
  .png({ compressionLevel: 9 })
  .toFile(path.join(IMG, 'logoRGB.png'));

// 3. Social share image
const lockup = fs.readFileSync(path.join(IMG, 'lockup-white.svg'), 'utf8');
const lvb = lockup.match(/viewBox="([^"]*)"/)[1].split(/\s+/).map(Number);
const lw = Math.ceil(lvb[2] * OG_SCALE);
const lh = Math.ceil(lvb[3] * OG_SCALE);
const layer = await sharp(sized(lockup, lw, lh)).png().toBuffer();
// centre the ink, not the viewBox
const { data, info } = await sharp(layer).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
for (let y = 0; y < info.height; y++)
  for (let x = 0; x < info.width; x++)
    if (data[(y * info.width + x) * 4 + 3] > 128) {
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
const left = Math.round(600 - (x0 + x1 + 1) / 2);
const topPx = Math.round(315.5 - (y0 + y1 + 1) / 2);
await sharp(path.join(HERE, 'og-background.png'))
  .composite([{ input: layer, left, top: topPx }])
  .jpeg({ quality: 88, progressive: true, mozjpeg: true })
  .toFile(path.join(IMG, 'og-default.jpg'));

console.log(`\nlogoRGB.png      ${hw} x ${hh}   -> Header.astro img width/height, Base.astro JSON-LD`);
for (const [k, [w, h]] of Object.entries(dims)) if (k.endsWith('white')) console.log(`${(k + '.svg').padEnd(24)} ${w} x ${h}   -> Footer.astro`);
console.log(`og-default.jpg   1200 x 630, lockup ink ${x1 - x0 + 1} x ${y1 - y0 + 1} px at (${left + x0}, ${topPx + y0})`);
