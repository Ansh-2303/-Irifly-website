// Converts the source PNGs in /source-images into responsive WebP files in /public/images
// and writes lib/images.generated.json, which the <Photo> component reads.
//
// To add a real image: save it in /source-images with the exact name from the brief
// (for example service-web.png), then run `npm run images` and rebuild.
// Any image whose source is missing gets a neutral blurred placeholder of the right size.

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const SRC = path.join(root, "source-images");
const OUT = path.join(root, "public", "images");
const MANIFEST = path.join(root, "lib", "images.generated.json");

// name, target width x height, focal point (0..1), and whether to trim the
// generator's mark from the bottom-right corner.
const IMAGES = [
  { name: "hero-workspace", w: 2400, h: 1350, fx: 0.5, fy: 0.45, gemini: true },
  // Square crop of the same photo for the desktop hero, where it sits beside the headline.
  { name: "hero-workspace-square", source: "hero-workspace", w: 1500, h: 1500, fx: 0.75, fy: 0, gemini: true },
  { name: "intro-whiteboard", w: 1600, h: 1200, fx: 0.5, fy: 0.5, gemini: true },
  // crm-device-dashboard.png = crm-device-mockup.png with the real crm-dashboard screenshot placed on the
  // blank laptop screen (scripts/composite.py, Python + Pillow). Re-run it if the dashboard screenshot changes.
  { name: "crm-device-dashboard", w: 2400, h: 1600, fx: 0.5, fy: 0.5, gemini: true },
  { name: "crm-sales-office", w: 2400, h: 1600, fx: 0.5, fy: 0.5, gemini: true },
  { name: "about-studio", w: 2400, h: 1350, fx: 0.5, fy: 0.6, gemini: true },
  { name: "contact-city", w: 2400, h: 1000, fx: 0.5, fy: 0.55, gemini: true },
  ...[
    "service-web",
    "service-custom-software",
    "service-mobile",
    "service-design",
    "service-ecommerce",
    "service-transformation",
    "service-api",
    "service-consulting",
  ].map((name) => ({ name, w: 1200, h: 900, fx: 0.4, fy: 0.5, gemini: true })),
  ...[
    "industry-real-estate",
    "industry-retail",
    "industry-healthcare",
    "industry-education",
    "industry-manufacturing",
    "industry-logistics",
    "industry-finance",
    "industry-hospitality",
  ].map((name) => ({ name, w: 1800, h: 1200, fx: 0.5, fy: 0.5, gemini: true })),
  // Real Irifly CRM screens. The crop removes the browser bookmarks bar, scrollbar and taskbar.
  { name: "crm-dashboard", crop: { left: 0, top: 28, width: 1899, height: 867 } },
  { name: "crm-properties", crop: { left: 0, top: 40, width: 1899, height: 847 } },
  { name: "crm-leads-board", crop: { left: 0, top: 0, width: 1899, height: 853 } },
];

const STEPS = [480, 800, 1200, 1600, 2400];

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function placeholder(w, h) {
  // Soft neutral field: two blurred Line/Mist blobs, no content.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="#E6EDF2"/>
    <ellipse cx="${w * 0.3}" cy="${h * 0.65}" rx="${w * 0.35}" ry="${h * 0.4}" fill="#D3DDE6"/>
    <ellipse cx="${w * 0.75}" cy="${h * 0.3}" rx="${w * 0.3}" ry="${h * 0.35}" fill="#EEF3F7"/>
  </svg>`;
  return sharp(Buffer.from(svg)).blur(Math.max(w, h) / 20);
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const manifest = {};
  for (const img of IMAGES) {
    const src = path.join(SRC, `${img.source ?? img.name}.png`);
    const real = await exists(src);
    let base;
    if (img.crop) {
      img.w = img.crop.width;
      img.h = img.crop.height;
    }
    if (real && img.crop) {
      base = sharp(src).extract(img.crop);
      img.maxW = img.w;
    } else if (real) {
      const meta = await sharp(src).metadata();
      const trim = img.gemini ? Math.round(Math.max(meta.width, meta.height) * 0.06) : 0;
      const aw = meta.width - trim;
      const ah = meta.height - trim;
      const ratio = img.w / img.h;
      let cw = aw;
      let ch = Math.round(aw / ratio);
      if (ch > ah) {
        ch = ah;
        cw = Math.round(ah * ratio);
      }
      const left = Math.round((aw - cw) * img.fx);
      const top = Math.round((ah - ch) * img.fy);
      base = sharp(src).extract({ left, top, width: cw, height: ch });
      img.maxW = Math.min(img.w, cw);
    } else {
      base = await placeholder(img.w, img.h);
      img.maxW = img.w;
    }
    const buf = await base.png().toBuffer();
    const widths = real
      ? [...STEPS.filter((s) => s < img.maxW), img.maxW]
      : [Math.min(800, img.w)]; // a placeholder needs one small file
    for (const width of widths) {
      const height = Math.round((width * img.h) / img.w);
      await sharp(buf)
        .resize(width, height, { fit: "cover", kernel: "lanczos3" })
        .webp({ quality: img.crop ? 82 : real ? 72 : 40, effort: 6 })
        .toFile(path.join(OUT, `${img.name}-${width}.webp`));
    }
    manifest[img.name] = { width: img.w, height: img.h, widths, placeholder: !real };
    console.log(`${real ? "image      " : "placeholder"}  ${img.name}  ${widths.join(", ")}`);
  }
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
