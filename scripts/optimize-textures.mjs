// Usage: node scripts/optimize-textures.mjs
// Reads assets/textures-original/*.png (or assets/textures-preview/*.png as a fallback),
// writes public/textures/<slug>-<width>.avif and .webp
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const src = existsSync("assets/textures-original")
  ? "assets/textures-original"
  : "assets/textures-preview";
const out = "public/textures";
const widths = [144, 360, 540, 720, 1080, 1440, 1920];
await mkdir(out, { recursive: true });

for (const file of (await readdir(src)).filter((f) => f.endsWith(".png"))) {
  const slug = path.parse(file).name;
  const meta = await sharp(path.join(src, file)).metadata();
  for (const w of widths) {
    if (!meta.width || w > meta.width) continue; // never upscale
    const img = sharp(path.join(src, file)).resize({ width: w });
    const avifQuality = w <= 144 ? 46 : w <= 360 ? 40 : 34;
    const webpQuality = w <= 144 ? 60 : 52;
    await img
      .clone()
      .avif({ quality: avifQuality, effort: 6 })
      .toFile(path.join(out, `${slug}-${w}.avif`));
    await img
      .clone()
      .webp({ quality: webpQuality })
      .toFile(path.join(out, `${slug}-${w}.webp`));
  }
  console.log(`${slug}: sizes up to ${Math.min(meta.width || 0, 1920)}px`);
}
