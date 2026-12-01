# Run k1 "kit data": report (2026-12-01, unattended)

Source: `docs/proposals/2026-12-01-kit-release-final.md` (approved, wins), with `docs/runs/RULINGS.md` 2026-12-01 (close-ups are k2's; nothing deployed, merged or sent; `copy-kit.sh` untouched). Brief: `TERMINAL-BRIEF.md`. What the build produces (the tests' contract): `CONTRACT.md`.

**Result: DONE.** Gate passed at the start (`--check` up to date). Tests were written first by Codex (`codex-tests.log`, `tests/codex/kit-release/`, 14 tests), then the design system, web fixes and kit data were built, then the checks. 14 / 14 new tests pass. Two failures remain in older suites; neither is caused by this run's logic (see Checks).

## Decision rows covered by this run (final page §1)

| # | Decision | | Evidence |
|---|---|---|---|
| 2 | All 34 answers approved; DS23 option A ("Opens Prescribe.", `case.editMedicineHint`); DS31 option A (no swipe-down, OPEN with Design) | ✅ | `handoff/DECIDED.md` `ds-01`…`ds-34` (section "Design system (DS1–DS34)"), quoted from the answers file by `scripts/build-handoff.kit-data.mjs`; ds-23 hint, ds-31 "No swipe-down in this release"; `handoff/OPEN.md` `o29` (owner Design). Test C. |
| 3 | Toast 10 s: `duration.toast` = 10000; `settings.js toastDuration`; RULES §9.5; DS21 | ✅ | `design-system/tokens/truemeds.json` → `truemeds.css` `--tm-duration-toast: 10000ms`, `native/tokens.ts|json` `duration.toast: 10000`; `app/core/settings.js` `toastDuration: 10000`; RULES §9.5 "10 seconds (`--tm-duration-toast`)"; ds-21 / ds-03 say 10000 and no 4000. Test F. |
| 4 | The 10 new values approved | ✅ | Each marked "**New value (approved 2026-12-01)**" in its DS entry (ds-02, 03, 05, 08, 10, 21, 26, 28, 30, 31, 32); written into RULES §9.1 (pressed fills, on-dark / destructive disabled, pair stacking), §9.2 (chip pressed, toggle disabled + motion), §9.4 (option pressed, focus after close), §9.5 (toast 10 s + fade), §9.8 (wheel adjustable, viewer zoom, status bar area); `beyond-salt.md`. Test C. |
| 5 | Every answer in DECIDED under its DS id with its source; open items in OPEN with an owner | ✅ | Each DS entry: answer + `**Source:**` line, why + source; animation rows inside ds-03; backend question 1 = `be-01` (D-120); `o28` backend text format (owner: backend team), `o29` swipe-down (owner: Design). Tests C. |
| 6 | Every state written, for every design-system block | ✅ | `stateSpec` on all **63** design-system blocks in the kit (atom 22 + molecule 34 + template 7): default / pressed / focus / disabled, value or "no change". The **10 interactive** blocks (button, chip, toggle, field, otp-slots, row, option, link, sheet, wheel) carry the DS answers, plus busy (button), error (field, OTP), selected (chip, option), read-only (field, row). `motion` on sheet, overlay, toast, toggle, wheel, both skeletons, button, spinner, status line. Test B. |
| 8 | `layer` on every block; rx → molecule; 11 new blocks layered by the same rules | ✅ | `scripts/kit-changes/layers.json` (their list verbatim + override + new blocks) → `layer` on all **140** block files (atom 22, molecule 34, template 7, app 44, not-built 33); their 138 names with rx moved = 67 / 71. A block with no layer fails the build. Test A. |
| 9 | Old block names: 4 renames deprecated (only in changes data, no files); 14 merges old → new with a parts map | ✅ (data) | `scripts/kit-changes/blocks.json`: 4 renames (`deprecated: true`, removed in the next kit), 14 merges each with `parts` (old part → `entry-band.*` / `srow.*` / …). The build checks every old name is gone and every target block + part exists. Held as data for **k2's `changes.json`** (k2 writes the file). Test D. |
| 10 | The 9 removed copy keys stay this kit, marked deprecated | ✅ | Kit `foundation/messages.ts` = source + the 9 keys with their 10 Nov wording; `foundation/message-source.json|ts` `deprecated` with `replacedBy` + note (`scripts/kit-changes/messages-deprecated.json`). Not put back into the app's copy registry. Test D. |
| 11 | Backend / app map as plain data; Q1 answered (fallback, D-120); Q2 OPEN (backend team) | ✅ | `foundation/message-source.json` + `.ts` (plain exports `messageSource`, `deprecatedMessages`): 399 keys, **12 app-side** (6 offline keys incl. `case.offlineAction`, sign-in empty / short / long / prefix, OTP empty / short, `common.fallback`), the rest backend. `be-01`, `o28`. Test E. |
| 14 | (part) DS10: the two-button bar stacks when a label doesn't fit; text up to 1.3 | ✅ | `.tm-btn-pair--stack` (design system) + `app/shell/btn-pair-fit.js`; ds-06 / ds-10. Test G: at 360 with 1.3× button text, Callback / Unavailable stack in order, full width, no clipping; side by side at normal size. |
| 15 | Web prototype fixes | ✅ | see below |

Rows 1, 7, 12, 13, 16 are k2's (kit.json, close-ups, `changes/`, CHANGES.md / changes.json, viewer version, zip).

### Web fixes (row 15)

| Fix | Where | Evidence |
|---|---|---|
| Toast 10 s | `app/core/settings.js` | test F; run-A / run-B pass |
| Leftover 8 toast offset | `app/screens/case.css` `.case-toast` (placement only in `task-gaps.css`: 16 above the bar) | compare: no picture changed |
| Prescribe toggle switch role | `app/screens/prescribe.js` `#ps-sos` `role="switch"` | test G |
| Profile header edge | `app/screens/home.css` (page-margin padding + the compact header's −14 Back offset: glyph on 16, title at 54) | **visible**: 6 pictures re-rendered (below); f03 3 / 3 |
| Disabled toggle look | `design-system/src/components.css` `.tm-toggle:disabled` (opacity disabled) | no approved state shows it (Profile toggle while saving): no picture to re-render |
| Zoom-limit state | `app/screens/rx-viewer.js`: zoom-out disabled at 50 %, zoom-in at 400 % (on-dark disabled look); the % label is the polite live region, switched off for pinch / double-tap / reset, so only a zoom **button** tap is announced | test G; app-logic §9 line updated. No approved state is at a limit: no picture to re-render |
| Focus return when a sheet closes | `app/shell/sheet-focus.js` (opener remembered by id or role + text; else the screen title; only when nothing else took focus; no scroll) | run-A / run-B / run-checks pass (no focus regressions) |
| Medicine row name + hint | `app/screens/parts.js`: `aria-label` = the visible text ("Metformin 500mg, Qty 60, Prescribed"), `aria-describedby` → one hidden "Opens Prescribe." (`case.editMedicineHint`, new key in `messages.json` / `metadata.json`) | test G |
| Two-button bar stacking | as row 14 | test G |
| (also) pressed fills from DS2 / DS26 | `components.css` `:active` on quiet, destructive, on-dark, chip (not selected), option | no picture shows a pressed state |

**Pictures re-rendered (the one visible fix):** `ui-screens/home/home_profile`, `home_profile-case-open`, `home_logout-confirm`, at 360 and 390, with r2's renderer from the Home reference page (which loads `home.css`). Changed pixels only in the header row (x 19–117, y 20–37 CSS px: Back arrow and "Profile" title, 2 px left) — `logs/picture-changes.log`. Contact sheets in `ui-screens/_qa/` were not rebuilt.

## Checks (`logs/final-checks.txt`, one log per check in `logs/`)

| Check | Result |
|---|---|
| New tests `tests/codex/kit-release/` | **14 / 14** |
| Token guard | pass |
| `tests/run-checks.mjs` | 95 / 95 |
| `docs/renders/2026-11-09-build-fast/run-checks.sh` | entry 61 / 61, run-checks 95 / 95, layout pass, locked specs 0, check-sources pass, lockup OK, scan 0, state map 0 drift, compare step 1 86 / 86 exact — but its `layout --app` line exit 1 (below) |
| `check-locked-specs.py` | 0 failures, 152 states × 3 sizes |
| `docs/layout_check.py` | ALL PASS |
| `docs/layout_check.py --app` | **exit 1**: times out waiting for `#screen > *` on `?s=unlock_fingerprint` at 1920 × 1080 (23 earlier checks pass). The state renders with no errors in a fresh page (`tools/probe-state.mjs`). r4's run also ended with `layout-app` exit 1. Not resolved; see NEEDS-APURVA 5. |
| `build-handoff.mjs --check` | up to date (652 generated files, 406 sources, 11 quoted documents) |
| Kit tests `tests/codex/handoff/` | 37 / 38: **H02 fails by design** (decision 10: the kit's `messages.ts` has the 9 deprecated keys) — `test-disputes.md` 1. H23 ("order" wording) failed once, fixed (DS10's quote says "sequence"). |
| entry journeys · f03 Profile back · wheel-keyboard | 61 / 61 · 3 / 3 · 15 / 15 |
| Codex run-A | **313 / 315**: `S-360/390-case.rx-several` "No picture stand-in" — `?s=case.rx-several` shows the screen host's picture stand-in (`app/shell/screen-host.js`); from the 29 Nov several-prescriptions work, not this run. |
| Codex run-B | 99 / 99 |
| Picture compare | step 1: 86 / 86 exact; steps 2–6: 214 pictures, **0 with any changed pixel** (the 6 Profile pictures after re-render) |

No Codex review in k1 (the brief lists none; k2 does one review against the app team's two files).

## Files

- **Design system (commit 1):** `tokens/truemeds.json`, `truemeds.css`, `native/tokens.ts|json`, `preview.html` (generated), `src/components.css`, `RULES.md`, `beyond-salt.md`.
- **Project (commit 2):** `app/` (settings, boot, case.css/js, home.css/js, parts.js, prescribe.js, rx-viewer.js, new `shell/sheet-focus.js`, `shell/btn-pair-fit.js`); `ui-screens/feedback/messages.json|js`, `metadata.json`, `native/messages.ts`, `app-logic.md` (§9 zoom line), 6 Profile pictures; `scripts/build-handoff.mjs`, new `build-handoff.kit-data.mjs`, `kit-changes/layers.json|blocks.json|messages-deprecated.json`, manifest; `handoff/` (regenerated); `tests/codex/kit-release/`; this folder; `docs/context/session_handoff.md`; `docs/runs/STATUS.md`.

## Readings taken (unattended)

1. **Where the merges live:** the brief says "held as data for k2's changes.json"; k1 keeps them in `scripts/kit-changes/blocks.json` (checked by the build) and writes no `changes.json`.
2. **Deprecated keys:** kept in the kit's `messages.ts` only, not in the app's copy registry (the app doesn't show them). This makes old test H02 fail (dispute filed).
3. **Decision numbers on DS entries:** sub-sessions don't write the decision log, so a DS entry whose source names no D-number shows the generator's existing default "D-78 (the approved screens and app logic)" (needed by kit test H21).
4. **Toggle focus:** no DS answer gives a toggle focus look (DS2 lists buttons, chips, rows, options, links); its spec says "the platform's own focus indicator".
5. **"Every state for every block"** read as the 63 design-system blocks (row 6 says "for each of the 66 design-system blocks"; 66 is the 10 Nov count, 63 are in today's kit); app / not-built blocks get a layer only.
6. **The drafted answers' "we fix it on our side"** lines are rewritten in the kit to "fixed on the web, 2026-12-01", since this run did the fixes.
7. **`case.editMedicine`** ("Edit {name}") is no longer used by the app but kept as a key (removing it would be a 10th deprecation); k2 / the next kit can retire it.

## NEEDS-APURVA

1. **A decision number for the kit release decisions** (main thread): DS entries without their own D-number cite the D-78 default (reading 3).
2. **Kit test H02** (main thread): update it to allow exactly the 9 deprecated keys this kit (`test-disputes.md`).
3. **The 11 new blocks' layers** are our proposal for the app team to confirm (`scripts/kit-changes/layers.json` → `newBlocks`), e.g. `lbl-row` as molecule though `adjust-row` was app.
4. **Approve the 6 re-rendered Profile pictures** (header row 2 px left, on the B-07 edge).
5. **`layout_check.py --app`** times out on `unlock_fingerprint` (also failed in r4); needs a look by the main thread.
6. **run-A `case.rx-several`** stand-in (pre-existing since 29 Nov).
