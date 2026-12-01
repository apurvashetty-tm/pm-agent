// k2 step 7: one picture for Apurva's morning look — the viewer's first screen (version at the top) + every close-up.
//   node docs/renders/2026-12-01-k2-kit-release/tools/kit-overview.mjs
import fs from "node:fs"; import path from "node:path";
import { ROOT, K2, launch } from "./lib.mjs";
const DIR = path.join(ROOT, "scripts/kit-changes/closeups");
const idx = JSON.parse(fs.readFileSync(path.join(DIR, "closeups.json"), "utf8"));
const b = await launch();
// 1. the viewer's first screen, opened from disk like the app team does
const v = await b.newPage({ viewport: { width: 1280, height: 700 }, deviceScaleFactor: 1 });
await v.goto("file://" + path.join(ROOT, "handoff/viewer/index.html") + "#start"); await v.waitForTimeout(800);
const ver = await v.evaluate(() => document.getElementById("kit-version")?.innerText);
const viewerPng = (await v.screenshot()).toString("base64");
// 2. the page: viewer shot, then the contact sheet grouped by block
const groups = {}; for (const s of idx.shots) (groups[s.block] ||= []).push(s);
const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const img = (f) => "data:image/png;base64," + fs.readFileSync(path.join(DIR, f)).toString("base64");
const html = `<!doctype html><meta charset="utf-8"><style>
body{margin:0;padding:28px;font:13px/1.35 -apple-system,Helvetica,sans-serif;background:#F3F4F6;color:#111;width:1300px}
h1{font-size:24px;margin:0 0 4px} h2{font-size:17px;margin:22px 0 8px} p.s{margin:0 0 14px;color:#555}
.viewer{border:1px solid #ccc;border-radius:10px;overflow:hidden;width:1280px;box-shadow:0 2px 10px rgba(0,0,0,.08)} .viewer img{display:block;width:1280px}
.g{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start} figure{margin:0;background:#fff;border:1px solid #ddd;border-radius:8px;padding:8px}
figure img{display:block;zoom:.5} figcaption{margin-top:5px;font-size:12px} figcaption small{color:#666;display:block}</style>
<h1>Kit release: morning look</h1><p class="s">Viewer (opened from disk): <b>${esc(ver)}</b>. Below: the ${idx.shots.length} new close-ups, generated from the prototype at 2× (shown at 1×).</p>
<div class="viewer"><img src="data:image/png;base64,${viewerPng}"></div>
${Object.entries(groups).map(([blk, list]) => `<h2>${esc(blk)} (${list.length})</h2><div class="g">${list.map((s) => `<figure><img src="${img(s.file)}"><figcaption><b>${esc(s.state)}</b><small>${esc(s.from)}${s.forced ? " · " + esc(s.forced.join(" ")) : ""}${s.set ? " · set " + esc(s.set) : ""}</small></figcaption></figure>`).join("")}</div>`).join("")}`;
const p = await b.newPage({ viewport: { width: 1356, height: 900 }, deviceScaleFactor: 1 });
await p.setContent(html); await p.waitForTimeout(500);
await p.screenshot({ path: path.join(K2, "kit-overview.png"), fullPage: true });
await b.close();
console.log("kit-overview.png", ver);
