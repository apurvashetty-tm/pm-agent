# k1 kit data: what the build produces (the contract the tests check)

Written by the run before the tests, from `docs/proposals/2026-12-01-kit-release-final.md` (the source; wins over everything), `docs/proposals/2026-12-01-ds-answers-draft.md` (approved, toast = 10 s), `docs/inputs/app-team/*.md`. File shapes below are the run's choices where the source names none.

## 1. `layer` on every block (decision 8)
- Every `handoff/components/<block>.json` has `"layer"`: one of `atom`, `molecule`, `template`, `app`, `not-built`.
- A block named in the app team's list (`docs/inputs/app-team/2026-11-30-ds-kit-doubts.md` §1) has that layer, except `rx` → `molecule` (DS24). `rx-paper*` parts → `not-built`.
- The 11 new blocks (`entry-band`, `srow`, `link`, `hint`, `lbl`, `lbl-row`, `entry-panel`, `bar-caption`, `group`, `pt-txt`, `until`) have a layer from the five; `srow` is `molecule`.
- Data source: `scripts/kit-changes/layers.json`. Counts over the app team's 138 names with rx moved: 67 design-system (atom + molecule + template) and 71 app / not-built. The kit has 140 block files (18 old names gone, 11 new, 9 new `rx-paper-hand*`).

## 2. Every state of every design-system block (decision 6)
- Every block whose layer is `atom`, `molecule` or `template` has `"stateSpec"`: an object with at least `default`, `pressed`, `focus`, `disabled`. Each value is the string `"no change"` or an object with a non-empty `look` (plain words) and `tokens` (array of `tokens.*` names, may be empty) and `source`.
- `"interactive": true` on the blocks the doctor can tap: `button`, `chip`, `toggle`, `field`, `otp-slots`, `row`, `option`, `link`, `sheet` (its ✕), `wheel`. Each of these has a non-"no change" `focus` (except where a source says otherwise) and, where they apply: `button` → `busy`; `field`, `otp-slots` → `error`; `chip`, `option` → `selected`.
- `"motion"` on `sheet`, `toast`, `toggle`, `wheel`, `case-skeleton`, `button`, `spinner`: `{ "<what>": { "duration": "tokens.duration.*" | "platform" | "none", "easing": "tokens.easing.*" | "linear" | "platform" | "none" } }`. Toast has `stay` with duration `tokens.duration.toast`.

## 3. DECIDED.md / OPEN.md (decisions 2, 5)
- `handoff/DECIDED.md` has entries `### ds-01 · …` to `### ds-34 · …` (in a `## Design system (DS1–DS34)` section). Entry `ds-NN` contains the text `DS<N>` (e.g. `DS2`) and a `Source:` line.
- Each of the 10 new values sits in its DS entry marked **New value (approved 2026-12-01)**: `duration.toast` = 10000 (ds-21 and ds-03), toast fade (ds-03), pressed fills (ds-02, ds-26), disabled toggle 50 % (ds-05), on-dark disabled (ds-08), two-button bar stacks (ds-10), status bar area (ds-28), zoom limits (ds-30), focus after a sheet closes (ds-31), wheel adjustable (ds-32).
- ds-23 says the hint is "Opens Prescribe." (`case.editMedicineHint`). ds-31 says no swipe-down in this release.
- `### be-01` answers backend question 1 (generic fallback, D-120).
- `handoff/OPEN.md` has `o28` (backend sends finished text or `{placeholders}`; owner: backend team) and `o29` (sheet swipe-down; owner: Design).

## 4. Tokens (decision 3)
- `duration.toast` = 10000 in `design-system/native/tokens.ts` / `tokens.json`, the web token `--tm-duration-toast: 10000ms`, and the kit's `foundation/tokens.ts`.
- `app/core/settings.js` `UI_TIMING.toastDuration` = 10000. `design-system/RULES.md` §9.5 says "10 seconds", not "about 4 seconds".

## 5. Renames, merges, removed keys (decisions 9, 10)
- `scripts/kit-changes/blocks.json`: `renamed` (4: panel → entry-panel, lk → link, adjust-row → lbl-row, helper → hint; each `deprecated: true`) and `merged` (14, each with a `parts` map `old part → "<new block>.<part>"`). No file under an old name in `handoff/components/`. Every target block and part exists in the kit.
- The 9 removed copy keys (`home.adjust`, `home.expiredPending`, `home.minimum`, `home.titleEnded`, `offer.faceIdLine`, `offer.fingerprintLine`, `offer.screenLockLine`, `unlock.notYou`, `unlock.switchAccount`) are in the kit's `foundation/messages.ts` `messages` with their 10 Nov wording, and in `foundation/message-source.json` under `deprecated` with `replacedBy` (array, may be empty) and `note`.

## 6. Message-source map (decision 11)
- `handoff/foundation/message-source.json` = `{ about, source: { "<key>": "backend" | "app" }, deprecated: { … } }` and `handoff/foundation/message-source.ts` exporting the same `messageSource` and `deprecatedMessages` as plain data (no imports, no functions).
- One entry per key in the kit's `messages.ts`. `app` exactly for: every key containing `offline` (incl. `case.offlineAction`), `signin.empty`, `signin.short`, `signin.long`, `signin.prefix`, `otp.empty`, `otp.short`, `common.fallback`. Everything else `backend`.

## 7. Web fixes (decision 15)
- Toast 10 s (settings). Leftover 8 toast offset in `app/screens/case.css` removed.
- Prescribe "Also give as SOS" toggle has `role="switch"`.
- Profile header: Back glyph on the 16 page margin (same edge as other task headers).
- Disabled toggle: whole toggle at `--tm-opacity-disabled`.
- Rx viewer: zoom-out button disabled at 50 %, zoom-in disabled at 400 %; after a zoom button tap the new "{n}%" is announced politely (`aria-live="polite"`).
- Sheet close returns focus to the control that opened it (or the screen title if gone).
- Medicine row: accessible name = its visible text (name + strength, Qty, status); hint "Opens Prescribe." via `aria-describedby` (key `case.editMedicineHint`).
- Two-button bar (`.tm-btn-pair` style bars, e.g. Callback / Unavailable on the case page): when either label doesn't fit on one line, both buttons stack full width, same order, 8 apart. At 360 wide with button text at 1.3 × size → stacked; at normal size → side by side.
