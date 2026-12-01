// k2: contact sheet of the close-ups (scripts/kit-changes/closeups) → <out.png>, grouped by block, captions = file name + source.
//   node docs/renders/2026-12-01-k2-kit-release/tools/contact-sheet.mjs <out.png> [block,block…]
import fs from "node:fs"; import path from "node:path";
import { ROOT, launch } from "./lib.mjs";
const DIR = path.join(ROOT, "scripts/kit-changes/closeups");
const idx = JSON.parse(fs.readFileSync(path.join(DIR, "closeups.json"), "utf8"));
const only = process.argv[3] ? new Set(process.argv[3].split(",")) : null;
const groups = {};
for (const s of idx.shots) if (!only || only.has(s.block)) (groups[s.block] ||= []).push(s);
const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:24px;font:13px/1.35 -apple-system,Helvetica,sans-serif;background:#F3F4F6;color:#111;width:1560px}
h1{font-size:22px;margin:0 0 4px} p.s{margin:0 0 16px;color:#555}
h2{font-size:16px;margin:18px 0 8px} .g{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}
figure{margin:0;background:#fff;border:1px solid #ddd;border-radius:8px;padding:8px}
figure img{display:block;width:auto;zoom:.5;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/16px 16px}
figcaption{margin-top:6px;font-size:12px} figcaption small{color:#666;display:block}</style>
<h1>Close-ups of the tappable blocks: ${idx.shots.length} pictures</h1><p class="s">Generated from the prototype at 2× (shown here at 1×), 8 px around each block. Pressed / focus forced with DevTools on the app's own CSS.</p>
${Object.entries(groups).map(([b, list]) => `<h2>${esc(b)} (${list.length})</h2><div class="g">${list.map((s) => `<figure><img src="file://${path.join(DIR, s.file)}"><figcaption><b>${esc(s.state)}</b><small>${esc(s.from)}${s.forced ? " · " + esc(s.forced.join(" ")) : ""}${s.set ? " · set " + esc(s.set) : ""}</small></figcaption></figure>`).join("")}</div>`).join("")}`;
const tmp = path.join(ROOT, "docs/renders/2026-12-01-k2-kit-release/tools/.contact.html");
fs.writeFileSync(tmp, html);
const b = await launch();
const pg = await b.newPage({ viewport: { width: 1608, height: 900 }, deviceScaleFactor: 1 });
await pg.goto("file://" + tmp); await pg.waitForTimeout(400);
await pg.screenshot({ path: process.argv[2], fullPage: true });
await b.close(); fs.rmSync(tmp);
console.log("wrote", process.argv[2]);
