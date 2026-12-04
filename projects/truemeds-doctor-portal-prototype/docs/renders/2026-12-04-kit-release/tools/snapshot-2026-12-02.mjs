// Kit 2026-12-04: take the 2 Dec kit (as released: the handoff/ folder on main, commit 255e9b2 (the D-123 update of 3a1a202), tag kit-2026-12-02 on GitLab)
// once, as the baseline for this kit's changes.json and as the frozen 2 Dec section of CHANGES.md:
//   scripts/kit-changes/kit-2026-12-02.json      snapshotKit() of that kit (the same function the build runs on the new kit)
//   scripts/kit-changes/history-2026-12-02.md    its CHANGES.md from "## 2026-12-02" down (the 10 Nov history included),
//                                                with its "New in this kit, read first" lines kept under the 2 Dec heading
// Run from the project folder: node docs/renders/2026-12-04-kit-release/tools/snapshot-2026-12-02.mjs
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import { snapshotKit } from "../../../../scripts/build-handoff.release.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../..");
const C = "255e9b2";
const git = (...a) => execFileSync("git", a, { cwd: ROOT, maxBuffer: 1 << 28 });
const files = git("ls-tree", "-r", "--name-only", C, "--", "handoff/").toString().trim().split("\n").map((f) => f.replace(/^handoff\//, ""));
const read = (f) => { try { return git("show", `${C}:./handoff/${f}`); } catch { return null; } };
const snap = snapshotKit(read, files);
const head = git("rev-parse", C).toString().trim();
fs.writeFileSync(path.join(ROOT, "scripts/kit-changes/kit-2026-12-02.json"), JSON.stringify({ about: `The 2 Dec kit (version 2026-12-02, as released; GitLab tag kit-2026-12-02), reduced by snapshotKit() in scripts/build-handoff.release.mjs. Taken from git ${head} (handoff/) by docs/renders/2026-12-04-kit-release/tools/snapshot-2026-12-02.mjs. Source for changes.json; never edit by hand.`, commit: head, ...snap }, null, 1) + "\n");
const md = read("CHANGES.md").toString("utf8");
const a = md.indexOf("**New in this kit, read first:**"), b = md.indexOf("\n## 2026-12-02\n");
if (a < 0 || b < 0) throw new Error("2 Dec CHANGES.md shape changed");
const readFirst = md.slice(a, b).trim().replace("**New in this kit, read first:**", "**New in the 2 Dec kit, read first:**");
const rest = md.slice(b + 1).split("\n");   // "## 2026-12-02", "", "Previous: …", …
const i = rest.findIndex((l, n) => n > 0 && l.startsWith("Previous:"));
rest[i] = rest[i].replace("As data: `changes.json`.", "As data: that kit's `changes.json` (GitLab tag `kit-2026-12-02`).");
rest.splice(i + 1, 0, "", readFirst);
fs.writeFileSync(path.join(ROOT, "scripts/kit-changes/history-2026-12-02.md"), rest.join("\n").trimEnd() + "\n");
console.log(`files ${snap.files.length}, messages ${Object.keys(snap.messages).length}, blocks ${Object.keys(snap.blocks).length}, screens ${Object.values(snap.screens).reduce((n, s) => n + Object.keys(s).length, 0)} states`);
