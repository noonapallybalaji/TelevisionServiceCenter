/**
 * Image pipeline: converts source photos in assets-src/raw into responsive
 * AVIF + WebP (+ JPEG fallback) files in public/images.
 *
 * Usage: npm run images
 *
 * Each entry: output name, source file, aspect ratio (w/h), focal position, widths.
 * All sources are Pexels/Unsplash licensed photos (see IMAGE_CREDITS.md).
 */
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'assets-src/raw';
const OUT = 'public/images';

const images = [
  // name, file, aspect, position, widths
  ['hero-tv-repair', 'px-38264252.jpg', 4 / 3, 'centre', [640, 960, 1280, 1600]],
  ['tv-board-testing', 'px-38264253.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['technician-tv-panel', 'px-37492292.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['technician-tv-panel-tall', 'px-37492292.jpg', 3 / 4, 'centre', [480, 800]],
  ['circuit-board-macro', 'px-37340089.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['tv-mainboard-closeup', 'us-1620283085439.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['repair-workstation', 'px-7639432.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['soldering-board', 'px-9242896.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['diagnostic-testing', 'px-33531809.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['led-tv-living-room', 'us-1461151304267.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['smart-tv-remote', 'us-1560169897.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['android-tv-apps', 'us-1593359677879.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['oled-tv-living-room', 'us-1772475329856.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  // Wide, full-bleed hero backgrounds
  ['hero-wide', 'px-38264252.jpg', 16 / 9, 'centre', [768, 1280, 1800]],
  ['page-hero-pcb', 'atr-pcb-tweezers.jpg', 16 / 7, 'centre', [768, 1280, 1920]],
  // Photos supplied from the business's existing website (authorisedtvrepair.com)
  ['technician-tv-shop', 'atr-technician-tv-shop.avif', 4 / 3, 'centre', [480, 720]],
  ['technician-tv-board', 'atr-technician-tv-board.webp', 4 / 3, 'centre', [480, 800, 1076]],
  ['technician-screwdriver', 'atr-technician-screwdriver.jpg', 4 / 3, 'centre', [480, 800, 1200]],
  ['soldering-station', 'atr-soldering-station.jpg', 4 / 3, 'centre', [480]],
];

// Brand logos: trim surrounding whitespace, fit into a uniform box, export PNG + WebP.
const BRANDS = [
  ['samsung', 'brands__Samsung_Logo.svg'],
  ['sony', 'brands__sony-logo-png_seeklogo-129420.png'],
  ['panasonic', 'brands__Panasonic-logo.png'],
  ['xiaomi', 'brands__Xiaomi-logo.png'],
  ['oneplus', 'brands__OnePlus_LU_Black_RGB.jpg'],
  ['tcl', 'brands__tcl.png'],
  ['toshiba', 'brands__Toshiba-Logo.png'],
  ['vu', 'brands__Vu_Televisions.png'],
];

fs.mkdirSync(OUT, { recursive: true });

for (const [name, file, aspect, position, widths] of images) {
  const input = path.join(SRC, file);
  for (const w of widths) {
    const h = Math.round(w / aspect);
    const base = sharp(input).rotate().resize(w, h, { fit: 'cover', position });
    await base.clone().avif({ quality: 50, effort: 4 }).toFile(path.join(OUT, `${name}-${w}.avif`));
    await base.clone().webp({ quality: 72 }).toFile(path.join(OUT, `${name}-${w}.webp`));
    if (w === widths[widths.length - 1] || w === 800) {
      await base.clone().jpeg({ quality: 76, mozjpeg: true }).toFile(path.join(OUT, `${name}-${w}.jpg`));
    }
  }
  console.log('✓', name);
}

fs.mkdirSync(path.join(OUT, 'brands'), { recursive: true });
for (const [name, file] of BRANDS) {
  // Flatten onto white first (sharp would otherwise trim before flattening transparent logos).
  const flat = await sharp(path.join('assets-src/brands', file), { density: 300 }).flatten({ background: '#ffffff' }).png().toBuffer();
  const trimmed = await sharp(flat).trim({ background: '#ffffff', threshold: name === 'vu' ? 70 : 25 }).toBuffer();
  const boxed = sharp(trimmed).resize(320, 96, { fit: 'inside', withoutEnlargement: false });
  await boxed.clone().png({ compressionLevel: 9 }).toFile(path.join(OUT, 'brands', `${name}.png`));
  await boxed.clone().webp({ quality: 85 }).toFile(path.join(OUT, 'brands', `${name}.webp`));
  const m = await sharp(path.join(OUT, 'brands', `${name}.png`)).metadata();
  console.log('✓ brand', name, `${m.width}x${m.height}`);
}

// Open Graph share image (1200x630 JPEG)
await sharp(path.join(SRC, 'px-38264252.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(OUT, 'og-image.jpg'));
console.log('✓ og-image');
