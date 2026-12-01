// k2 shared helpers: serve app/ on a free port, open Chrome (the installed one), open a state like the kit build does.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import url from "node:url";
import { createRequire } from "node:module";
export const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "../../../..");
export const K2 = path.join(ROOT, "docs/renders/2026-12-01-k2-kit-release");
const require = createRequire(path.join(ROOT, "tests/package.json"));
export const { chromium } = require("playwright");
export const { PNG } = require("pngjs");
const APP = path.join(ROOT, "app");
const TYPES = { ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".json": "application/json" };
export async function serve() {
  const srv = http.createServer((q, r) => {
    const p = path.join(APP, decodeURIComponent(new URL(q.url, "http://x").pathname));
    const f = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "index.html") : p;
    if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; }
    r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  }).listen(0, "127.0.0.1");
  await new Promise((ok) => srv.on("listening", ok));
  return { base: `http://127.0.0.1:${srv.address().port}/`, close: () => srv.close() };
}
export const launch = () => chromium.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
// open one state the way the kit build captures it (fixed clock, capture mode, 390 wide), timers frozen
export async function openState(browser, base, id, { w = 390, h = 844, scale = 2 } = {}) {
  const pg = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const errs = []; pg.on("pageerror", (e) => errs.push(e.message));
  await pg.clock.setFixedTime(new Date("2026-10-28T15:00:00"));
  await pg.goto(`${base}?capture=1&s=${id}&w=${w}`);
  await pg.evaluate(() => document.fonts && document.fonts.ready);
  await pg.waitForTimeout(450);
  await pg.evaluate(() => { const top = setTimeout(() => {}, 0); for (let i = Math.max(0, top - 5000); i <= top + 50; i++) { clearTimeout(i); clearInterval(i); } });
  return { pg, errs };
}
export function stateIds() {
  const src = fs.readFileSync(path.join(ROOT, "app/state-map.js"), "utf8");
  const m = JSON.parse(src.slice(src.indexOf("{"), src.lastIndexOf("}") + 1));
  return m.pictures.map((p) => p.id);
}
