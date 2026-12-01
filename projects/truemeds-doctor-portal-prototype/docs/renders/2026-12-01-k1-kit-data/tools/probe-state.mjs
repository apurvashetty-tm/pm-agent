// k1 probe: open one state (?s=<id>) in the built app, print page errors and what #screen holds.
//   node docs/renders/2026-12-01-k1-kit-data/tools/probe-state.mjs <state id> [width] [height]
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import url from "node:url";
import { createRequire } from "node:module";
const ROOT = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), "../../../..");
const { chromium } = createRequire(path.join(ROOT, "tests/package.json"))("playwright");
const APP = path.join(ROOT, "app");
const TYPES = { ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json" };
const srv = http.createServer((q, r) => { const p = path.join(APP, decodeURIComponent(new URL(q.url, "http://x").pathname)); const f = fs.existsSync(p) && fs.statSync(p).isDirectory() ? path.join(p, "index.html") : p;
  if (!fs.existsSync(f)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "content-type": TYPES[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); }).listen(0, "127.0.0.1");
await new Promise((ok) => srv.on("listening", ok));
const b = await chromium.launch({ executablePath: process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" });
const pg = await b.newPage({ viewport: { width: Number(process.argv[3] || 390), height: Number(process.argv[4] || 844) } });
const errs = []; pg.on("pageerror", (e) => errs.push(String(e))); pg.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
await pg.goto(`http://127.0.0.1:${srv.address().port}/?s=${process.argv[2]}`);
await pg.waitForTimeout(1500);
console.log(JSON.stringify({ errs, screen: await pg.evaluate(() => { const s = document.querySelector("#screen"); return s ? s.innerHTML.slice(0, 300) : "no #screen"; }), notice: await pg.evaluate(() => document.body.innerText.slice(0, 300)) }, null, 1));
await b.close(); srv.close();
