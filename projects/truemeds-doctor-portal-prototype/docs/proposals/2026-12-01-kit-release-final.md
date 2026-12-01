# Kit release (next version): final decisions, in one place

**Approved by Apurva, 2026-12-01.** This page is the single source for the overnight build. Where it differs from the checklist or the draft answers, this page wins.

Inputs:
- The app team's rules: `docs/inputs/app-team/2026-11-29-handoff-kit-change-rules.md`
- The app team's reply: `docs/inputs/app-team/2026-11-30-ds-kit-doubts.md`
- The checklist: `docs/proposals/2026-12-01-kit-release-checklist.md` (sections A–F)
- The answers to DS1–DS34: `docs/proposals/2026-12-01-ds-answers-draft.md`, approved **with the changes below**

## 1. Decisions

| # | Decision |
| --- | --- |
| 1 | Release **one kit** with everything. `kit.json` gets `version` = release date, `previous` = `2026-11-10` and `breaking` = `true`. |
| 2 | **All 34 answers are approved** as drafted, with the change in row 3. DS23 uses option A: the hint is "Opens Prescribe." (new key `case.editMedicineHint`). DS31 uses option A: no swipe-down in this release. Swipe-down goes in `OPEN.md` with Design as owner. |
| 3 | **A toast stays 10 seconds**, not 4: new token `duration.toast` = 10000. Change the app (`app/core/settings.js` `toastDuration`), the design-system rule (`design-system/RULES.md` §9.5, "about 4 seconds" → "10 seconds") and DS21's answer. |
| 4 | All 10 new values in the draft are approved, with `duration.toast` = 10000. |
| 5 | Every answer goes into `handoff/DECIDED.md` under its DS id, with its source. Open items (backend text format, swipe-down) go into `handoff/OPEN.md` with an owner. |
| 6 | **Every state written down, for every block.** For each of the 66 design-system blocks: default, pressed, focus and disabled, plus busy, error or selected where they apply. Where a state looks like default, write "no change". |
| 7 | **Close-up pictures only where a state looks different**, on blocks the doctor can tap: button, chip, toggle, field, OTP box, list row, option row, link, and the sheet ✕. That comes to roughly 60–80 pictures. They are generated from the prototype, not drawn. Blocks that never change (text, icons, logo, layout) get no new close-up; the screen pictures show them. `CHANGES.md` and the group post say this in one line. |
| 8 | Every block gets a `layer` field, using the app team's list. `rx` becomes a molecule (as `srow`, DS24). The 11 new blocks get a layer from the same rules. |
| 9 | **Old block names:** the 4 renamed blocks appear only in `changes.json`, marked `deprecated` and pointing at the new name. No file stays under an old name. The old names are removed in the next kit. The 14 merged blocks are listed old → new, with a map of their parts to the parts of `entry-band` / `srow`. |
| 10 | **Removed copy keys:** the 9 removed keys stay in this kit, each marked `deprecated` with what replaces it (or "no longer shown"). They are removed in the next kit. |
| 11 | **Backend or app text:** a plain-data map, one entry per key: `"backend"` or `"app"`. App-side only: offline messages, number and OTP format errors, the generic fallback (D-120). Backend question 1 is answered: the generic fallback (D-120). Backend question 2 (finished text or `{placeholders}`) is OPEN, with the backend team as owner. |
| 12 | Keep the `changes/` folder. Announce it at the top of `CHANGES.md`. |
| 13 | `CHANGES.md`: one section per version, newest first. Bring back the 10 Nov history. `changes.json` is generated, with the groups tokens / messages / icons / blocks / screens / decided. |
| 14 | Light theme only. Text follows the phone's setting up to 1.3 times normal. DS10: the two-button bar stacks when a label doesn't fit. |
| 15 | Web prototype fixes: toast 10 s; the leftover 8 toast offset (`case.css:56`); the switch role on the Prescribe toggle; the Profile header edge; the disabled toggle look; the zoom-limit state; focus return when a sheet closes; the medicine row's name and hint (DS23); the two-button bar stacking (DS10). None of these changes an approved picture, except where a fix is visible (disabled toggle, zoom limit), and those pictures are re-rendered. |
| 16 | The viewer shows the kit version. The zip is rebuilt. **Nothing is deployed, nothing is merged, and nothing is sent to the app team until Apurva says "release".** |

## 2. How it runs

Overnight, two unattended runs, one after the other (`scripts/run-chain.sh`, queue in `docs/runs/QUEUE.md`):

- **Run k1, "kit data":** rows 2–6 and 8–11, plus the web fixes (row 15). Tests first, then the build, then the checks.
- **Run k2, "kit release":** the pictures (row 7), the release files (rows 1, 12, 13 and 16), the full checks, an automatic test of the app team's "Before you send a kit" list, one Codex review against their two files, and one fix pass.

Each run ends with a `REPORT.md` and a DONE or STOPPED line. In the morning, Apurva reads one summary, looks at the kit in the viewer, and says "release".
