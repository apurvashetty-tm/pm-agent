// k2: open the built viewer from disk (as the app team does: double-click), screenshot a page.
//   node tools/viewer-shot.mjs <out.png> [hash] [width] [height] [fullPage]
import path from "node:path";
import { ROOT, launch } from "./lib.mjs";
const [out, hash = "start", w = "1280", h = "860", full] = process.argv.slice(2);
const b = await launch();
const pg = await b.newPage({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1 });
const errs = []; pg.on("pageerror", (e) => errs.push(e.message));
await pg.goto("file://" + path.join(ROOT, "handoff/viewer/index.html") + "#" + hash);
await pg.waitForTimeout(800);
const ver = await pg.evaluate(() => document.getElementById("kit-version")?.innerText || null);
await pg.screenshot({ path: out, fullPage: !!full });
console.log(JSON.stringify({ version: ver, errors: errs }));
await b.close();
