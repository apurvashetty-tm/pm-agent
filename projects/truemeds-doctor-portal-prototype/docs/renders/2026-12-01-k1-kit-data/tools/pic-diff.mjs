// k1: for each changed picture, the box of changed pixels vs HEAD (CSS px at 2x), to prove a fix moved only what it should.
//   node docs/renders/2026-12-01-k1-kit-data/tools/pic-diff.mjs <png> [<png> ...]
import { execFileSync } from "node:child_process"; import fs from "node:fs"; import path from "node:path"; import url from "node:url";
import { createRequire } from "node:module";
const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "../../../..");
const { PNG } = createRequire(path.join(ROOT, "tests/package.json"))("pngjs");
for (const f of process.argv.slice(2)) {
  const rel = path.relative(execFileSync("git", ["rev-parse", "--show-toplevel"], { cwd: ROOT }).toString().trim(), path.resolve(ROOT, f));
  const a = PNG.sync.read(execFileSync("git", ["show", `HEAD:${rel}`], { cwd: ROOT, maxBuffer: 1 << 28 })), b = PNG.sync.read(fs.readFileSync(path.resolve(ROOT, f)));
  if (a.width !== b.width || a.height !== b.height) { console.log(f, "size changed", a.width, a.height, "->", b.width, b.height); continue; }
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) { const i = (y * a.width + x) * 4;
    if (Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]) > 6) { n++; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } }
  console.log(path.basename(f), n ? `changed px ${n}, box (css) x ${x0 / 2}-${(x1 + 1) / 2}, y ${y0 / 2}-${(y1 + 1) / 2}` : "identical");
}
