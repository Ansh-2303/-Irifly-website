// Runs after `next build`. On Windows, Next.js writes the per-page prefetch files of a static
// export into folders (out\services\__next.services\__PAGE__.txt) instead of one flat file
// (out/services/__next.services.__PAGE__.txt), so the browser's prefetches get 404s.
// This flattens any such folder back into the file names the browser asks for.
// On macOS and Linux (and in the GitHub build) there is nothing to fix and it does nothing.
import fs from "node:fs/promises";
import path from "node:path";

const out = path.resolve(process.argv[2] ?? "out");
let moved = 0;

async function files(dir) {
  const list = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) list.push(...(await files(p)));
    else list.push(p);
  }
  return list;
}

async function walk(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(dir, e.name);
    if (e.name.startsWith("__next.")) {
      for (const f of await files(p)) {
        const rel = path.relative(p, f).split(path.sep).join(".");
        await fs.rename(f, path.join(dir, `${e.name}.${rel}`));
        moved++;
      }
      await fs.rm(p, { recursive: true, force: true });
    } else {
      await walk(p);
    }
  }
}

await walk(out);
console.log(moved ? `fix-export: flattened ${moved} prefetch files` : "fix-export: nothing to fix");
