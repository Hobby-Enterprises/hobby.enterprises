// Converts the original photos in art/ into web-sized WebP files in public/sauce-assets/.
// Run after adding or changing an image in art/:  npm run images
// Add an entry below for each new image. Originals stay in art/ and are not shipped.
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import sharp from 'sharp';

const SRC = 'art';
const OUT = 'public/sauce-assets';

// maxWidth caps the size at about 3x the largest on-screen size. lossless keeps text and QR
// codes sharp.
const images = [
  { src: 'wall-paneling.jpg', quality: 78 },
  { src: 'wall-paneling-full.jpg', quality: 78 },
  { src: 'carpet-shag.jpg', quality: 75 },
  { src: 'dog-cutout.png', quality: 85 },
  { src: 'dirt-smile.png', quality: 85 },
  { src: 'fridge-cutout.png', quality: 82, maxWidth: 700 },
  { src: 'pc-cutout.png', quality: 85 },
  { src: 'monitor-cutout.png', quality: 85 },
  { src: 'keyboard-cutout.png', quality: 85 },
  { src: 'mouse-cutout.png', quality: 85 },
  { src: 'buck-frame.jpg', quality: 80, maxWidth: 360 },
  { src: 'fish-frame.jpg', quality: 80, maxWidth: 240 },
  // Game cards: a screenshot of Whack-A-Vole and Pepper Patrol's own poster (both from hobby.enterprises).
  { src: 'games/whackavole.png', out: 'games/whackavole', quality: 78, maxWidth: 640 },
  { src: 'games/pepperpatrol.jpg', out: 'games/pepperpatrol', quality: 78, maxWidth: 640 },
  // Full-size Hobbypedia page for the overlay; the QR code must stay scannable.
  // 3D bottle renders with the real caps and labels (captured from the Hobby label archive's
  // bottle shelf, background removed). Shop product photos.
  ...[
    'tube-man',
    'vole',
    'toad',
    'oops',
    'j5',
    'juice4-2025',
    'toad-2024',
    'juic3-2024',
    'vole-2024',
    'sma-2024',
    // 8 oz swing tops, made by scripts/py/swing_top_bottles.py
    'tube-man-8oz',
    'vole-8oz',
    'toad-8oz',
  ].map((s) => ({
    src: `bottles/${s}.png`,
    out: `bottles/${s}`,
    quality: 84,
  })),
  { src: 'hobbypedia-screen.png', lossless: true },
  // Small copy shown on the monitor in the scene: the "Hobby 2026 Sauces" article (a 1000 px wide
  // screenshot of its draft page). The Hobby Party page above stays in the article's Release section.
  {
    src: 'hobbypedia-2026-sauces.png',
    out: 'hobbypedia-2026-sauces-small',
    quality: 85,
    maxWidth: 640,
  },
  // The real 2026 labels (from the Hobby label archive): the whole label for the sauce cards, and
  // its mascot box (extract, in label pixels) for the small bottles in the scene.
  { src: 'labels/tube-man.webp', out: 'labels/tube-man', quality: 82, maxWidth: 900 },
  {
    src: 'labels/tube-man.webp',
    out: 'labels/tube-man-front',
    quality: 88,
    extract: { left: 910, top: 154, width: 252, height: 397 },
  },
  { src: 'labels/vole.webp', out: 'labels/vole', quality: 82, maxWidth: 900 },
  {
    src: 'labels/vole.webp',
    out: 'labels/vole-front',
    quality: 88,
    extract: { left: 910, top: 154, width: 252, height: 375 },
  },
  { src: 'labels/toad.webp', out: 'labels/toad', quality: 82, maxWidth: 900 },
  {
    src: 'labels/toad.webp',
    out: 'labels/toad-front',
    quality: 88,
    extract: { left: 910, top: 154, width: 252, height: 359 },
  },
  { src: 'labels/oops.webp', out: 'labels/oops', quality: 82, maxWidth: 900 },
  {
    src: 'labels/oops.webp',
    out: 'labels/oops-front',
    quality: 88,
    extract: { left: 910, top: 154, width: 252, height: 303 },
  },
  { src: 'labels/j5.webp', out: 'labels/j5', quality: 82, maxWidth: 900 },
  {
    src: 'labels/j5.webp',
    out: 'labels/j5-front',
    quality: 88,
    extract: { left: 910, top: 154, width: 252, height: 359 },
  },
];

mkdirSync(OUT, { recursive: true });

for (const img of images) {
  const name = img.out ?? img.src.replace(/\.\w+$/, '');
  let pipeline = sharp(`${SRC}/${img.src}`);
  if (img.extract) pipeline = pipeline.extract(img.extract);
  if (img.maxWidth) pipeline = pipeline.resize({ width: img.maxWidth, withoutEnlargement: true });
  mkdirSync(dirname(`${OUT}/${name}`), { recursive: true });
  const info = await pipeline
    .webp(img.lossless ? { lossless: true } : { quality: img.quality, alphaQuality: 90 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${name}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}
