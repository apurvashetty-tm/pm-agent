# Run k1 of 2: kit data (overnight, 2026-12-01)

Folder: the project folder (project branch). Evidence goes in this folder. **Aim: 2–3 hours.**

**Read first, in this order:**
1. `docs/runs/RULINGS.md`
2. `docs/proposals/2026-12-01-kit-release-final.md`. This is **the** source; it wins over everything else.
3. `docs/proposals/2026-12-01-ds-answers-draft.md` (the approved answers; the toast is 10 s, not 4)
4. `docs/proposals/2026-12-01-kit-release-checklist.md` (sections A–F)
5. The app team's two files in `docs/inputs/app-team/`
6. `handoff/README.md`, `scripts/build-handoff.mjs` and `scripts/build-handoff.manifest.json`

**Gate:** if `node scripts/build-handoff.mjs --check` doesn't say "up to date" at the start, fix only that (a stray `app/kit` copy: `rm -r app/kit`; it is git-ignored). If it still fails, write `STOPPED k1-kit-data: kit check fails at start` and stop.

## Order
1. **Codex writes the tests first** (`tests/codex/kit-release/`):
   - every block spec has a `layer` from the 5 allowed values, and the counts match the app team's list plus the 11 new blocks (rx → molecule);
   - every interactive design-system block lists default, pressed, focus and disabled (plus busy / error / selected where they apply), and each state has a value or "no change";
   - every `[RECOMMENDED — new value]` and DS answer appears in `DECIDED.md` with its DS id;
   - the 4 renames and 9 removed keys are present and marked deprecated;
   - the message-source map has every key in `messages.ts`, each `"backend"` or `"app"`;
   - `duration.toast` = 10000;
   - the medicine row's name is its visible text, plus the hint "Opens Prescribe.";
   - the two-button bar stacks at 1.3 text size at 360;
   - the toast stays 10 s.
2. **Record:** DS1–DS34 and the animation rows go in `handoff/DECIDED.md` (ids `ds-01`…`ds-34`, each quoting the DS id and the source). Add the OPEN items (backend text format, owner backend team; swipe-down, owner Design) to `handoff/OPEN.md`.
3. **Design system** (its own commit): `duration.toast` = 10000 in the tokens (web and native). RULES §9.5: "about 4 seconds" → "10 seconds". The new values from decision 4 go where the rules list them.
4. **Web fixes** (decision 15). Tokens only; run the token check after every CSS edit.
5. **Kit data** through the generator (`scripts/build-handoff.mjs` and its manifest), never by hand-editing generated files:
   - `layer` on every block;
   - every state for every block;
   - the motion tokens;
   - the message-source map as plain data (e.g. `foundation/message-source.ts` and `.json`);
   - the deprecated names and keys, with what replaces them;
   - the 14 merges with their parts map, held as data for k2's `changes.json`.
6. **Checks:**
   - the new tests;
   - `python3 ../../design-system/scripts/check_tokens.py`;
   - `node tests/run-checks.mjs`;
   - `docs/renders/2026-11-09-build-fast/run-checks.sh`;
   - `ui-screens/feedback/check-locked-specs.py`;
   - `python3 docs/layout_check.py`;
   - `node scripts/build-handoff.mjs --check`;
   - the picture compare. It must pass on every state except the ones a visible fix changes, and those are listed.

## Rules for this run
- Don't reopen decisions. If something can't be built as written, take the closest reading, note it, and list it under NEEDS-APURVA.
- No new pictures beyond the states the fixes change (k2 makes the close-ups).
- Don't deploy, don't merge, don't push to Confluence, don't message anyone.

## End
- Write `REPORT.md` here: every decision row from the final page that this run covers, marked ✅ / ❌ with evidence, the check results, and NEEDS-APURVA.
- Append `DONE k1-kit-data` (or `STOPPED k1-kit-data: …`) to `docs/runs/STATUS.md`.
- Publish: design-system first, then the project. Then stop.
