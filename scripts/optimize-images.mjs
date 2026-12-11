// One-time image optimisation for a Vercel-friendly static site.
// Converts the site's PNG/JPG files in public/ to WebP, sized to about twice their on-screen size,
// then deletes the originals. Re-run after adding new images: node scripts/optimize-images.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

// [file, max width in px, webp quality]. Logos keep their transparency (WebP supports alpha).
const JOBS = [
  ["public/brand/uday-logo-dark.png", 600, 90],
  ["public/brand/uday-logo-light.png", 600, 90],
  ["public/partners/binaytara.png", 520, 90],
  ["public/partners/janakpur-literature-festival.png", 520, 90],
  ["public/partners/leo-325f.png", 520, 90],
  ["public/partners/restless-development.png", 520, 90],
  ["public/partners/travel-janakpur.jpg", 520, 85],
  ["public/work/janakpur-literature-festival-website.jpg", 1440, 78],
  ["public/work/karkhana-documentary.jpg", 1440, 78],
  ["public/work/travel-janakpur.jpg", 1440, 78],
  ["public/janakpur.png", 880, 80],
];

let before = 0, after = 0;
for (const [file, width, quality] of JOBS) {
  if (!fs.existsSync(file)) { console.log("skip (missing)", file); continue; }
  const out = file.replace(/\.(png|jpe?g)$/i, ".webp");
  const { size } = fs.statSync(file);
  const info = await sharp(file)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6, alphaQuality: 100 })
    .toFile(out);
  fs.unlinkSync(file);
  before += size; after += info.size;
  console.log(`${path.basename(file).padEnd(44)} ${String(Math.round(size / 1024)).padStart(5)} KB -> ${String(Math.round(info.size / 1024)).padStart(4)} KB  (${info.width}x${info.height})`);
}
console.log(`total ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
