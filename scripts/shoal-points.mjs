// Samples the Irifly logo into points for the "shoal" canvas on the home and About pages.
// Run: node scripts/shoal-points.mjs  (writes lib/shoal-points.json)
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const STEP = 6;
const { data, info } = await sharp(path.join(root, "public/images/irifly-logo.png"))
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const pts = [];
for (let y = 0; y < info.height; y += STEP) {
  for (let x = (y / STEP) % 2 ? STEP / 2 : 0; x < info.width; x += STEP) {
    const i = (Math.round(y) * info.width + Math.round(x)) * 4;
    if (data[i + 3] < 160) continue;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    // 0 = teal, 1 = blue, 2 = navy (drawn white on Ink)
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const tone = g > b * 0.85 ? 0 : lum > 70 ? 1 : 2;
    pts.push([Math.round(x), Math.round(y), tone]);
  }
}
await fs.writeFile(
  path.join(root, "lib/shoal-points.json"),
  JSON.stringify({ w: info.width, h: info.height, p: pts.flat() }),
);
console.log(`${pts.length} points`);
