# Run k2 of 2: kit release package (overnight, 2026-12-01)

Folder: the project folder (project branch). Evidence goes in this folder. **Aim: 2–3 hours.**

**Read first:** `docs/runs/RULINGS.md`, `docs/proposals/2026-12-01-kit-release-final.md` (the source; it wins), `docs/renders/2026-12-01-k1-kit-data/REPORT.md`, and the app team's two files in `docs/inputs/app-team/`.

**Gate:** if the last `DONE` / `STOPPED` line in `docs/runs/STATUS.md` isn't `DONE k1-kit-data`, write `STOPPED k2-kit-release: k1 not done` and stop.

## Order
1. **Close-up pictures** (decision 7). Generate them from the prototype at 2× in `handoff/components/pictures/<block>_<state>.png`, cropped to the block with 8 px around it. Make one only for each state that looks different, on the tappable blocks. Force pressed and focus with the same CSS the app uses; don't fake them in an image editor. Expect about 60–80. List every block and state in `pictures.md` as made or "no change, see screen pictures". Each block spec links its pictures.
2. **Release files:**
   - `handoff/kit.json`: `{version: release date, previous: "2026-11-10", breaking: true}`.
   - `changes.json` (generated): tokens / messages / icons / blocks / screens / decided, with renames and merges old → new, the parts map and deprecations.
   - `CHANGES.md`: one section per version, newest first; the 10 Nov history restored from `scripts/kit-changes/v1.json` and git (commit 65cabc7); the new `changes/` folder and the picture rule announced at the top.
3. **Viewer:** show the version at the top. Rebuild the zip in `viewer/downloads`.
4. **Draft the group post** in the app team's format (their rule 8) as `GROUP-POST.md` here. Don't send it.
5. **Checks:**
   - every k1 check again;
   - a new test, `tests/codex/kit-release/before-you-send.test.mjs`. It ticks each item of the app team's "Before you send a kit" list automatically: paths kept vs 65cabc7, `kit.json` fields, `CHANGES.md` newest first, `changes.json` groups, no stub files, deprecations, plain-data foundation files, states and layers, DECIDED / OPEN ids, viewer version.
6. **One Codex review** of the whole kit against the app team's two files and the final page. Correctness only. Then one fix pass, then all checks again. A second review only if there are blockers.
7. Make one picture, `kit-overview.png`: the viewer's first screen with the version shown, plus a contact sheet of the new close-ups. This is for Apurva's morning look.

## Rules for this run
- Don't change `scripts/copy-kit.sh` (the site keeps the 10 Nov kit until Apurva says "release"). Don't deploy, merge, send or push to Confluence.
- Don't reopen decisions. List any reading you had to take under NEEDS-APURVA.

## End
- Write `REPORT.md` here. Start with a five-line **Morning summary** for Apurva in plain words: ready or not, what's left, what to look at.
- Then every decision row ✅ / ❌ with evidence, the "Before you send" results, the Codex findings and how each was judged, and NEEDS-APURVA.
- Append `DONE k2-kit-release` (or `STOPPED k2-kit-release: …`) to `docs/runs/STATUS.md`. Publish, then stop.
