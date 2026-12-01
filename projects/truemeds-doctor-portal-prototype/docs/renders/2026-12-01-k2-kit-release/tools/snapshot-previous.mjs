// k2: take the 10 Nov kit (as shipped in git 65cabc7, the deploy-1 merge) once, as sources for the kit build:
//   scripts/kit-changes/kit-2026-11-10.json   snapshotKit() of that kit (the same function the build runs on the new kit)
//   scripts/kit-changes/history-2026-11-10.md  its CHANGES.md history, as one "## 2026-11-10" section (generations numbered)
// Run from the project folder: node docs/renders/2026-12-01-k2-kit-release/tools/snapshot-previous.mjs
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { ROOT } from "./lib.mjs";
import { snapshotKit } from "../../../../scripts/build-handoff.release.mjs";
const C = "65cabc7";
const git = (...a) => execFileSync("git", a, { cwd: ROOT, maxBuffer: 1 << 28 });
const files = git("ls-tree", "-r", "--name-only", C, "--", "handoff/").toString().trim().split("\n").map((f) => f.replace(/^handoff\//, ""));
const read = (f) => { try { return git("show", `${C}:./handoff/${f}`); } catch { return null; } };
const snap = snapshotKit(read, files);
const head = git("rev-parse", C).toString().trim();
fs.writeFileSync(path.join(ROOT, "scripts/kit-changes/kit-2026-11-10.json"), JSON.stringify({ about: `The 10 Nov kit (version 2026-11-10, the one the app team uses), reduced by snapshotKit() in scripts/build-handoff.release.mjs. Taken from git ${head} (handoff/) by docs/renders/2026-12-01-k2-kit-release/tools/snapshot-previous.mjs. Source for changes.json; never edit by hand.`, commit: head, ...snap }, null, 1) + "\n");
// history: the sections of the 10 Nov CHANGES.md, newest first, under one version heading
const md = read("CHANGES.md").toString("utf8");
const parts = md.split(/^## /m), sections = parts.slice(1);
const out = ["## 2026-11-10", "", `The kit you have (previous version). Its CHANGES.md exactly as it was sent. It had ${sections.length} sections, all headed with a date (2026-11-10 or 2026-11-09), one per time the kit was generated before it was sent; they are numbered here so they can be told apart, newest first. All of them together are version 2026-11-10.`, ""];
sections.forEach((s, i) => { const nl = s.indexOf("\n"); out.push(`### Generation ${sections.length - i} · ${s.slice(0, nl).trim()}`, s.slice(nl).replace(/^### /gm, "#### ").trimEnd(), ""); });
fs.writeFileSync(path.join(ROOT, "scripts/kit-changes/history-2026-11-10.md"), out.join("\n").trimEnd() + "\n");
console.log(`files ${snap.files.length}, tokens ${Object.keys(snap.tokens).length}, messages ${Object.keys(snap.messages).length}, icons ${Object.keys(snap.icons).length}, blocks ${Object.keys(snap.blocks).length}, screens ${Object.keys(snap.screens).length} (${Object.values(snap.screens).reduce((n, s) => n + Object.keys(s).length, 0)} states), decided ${Object.keys(snap.decided).length}, history sections ${sections.length}`);
