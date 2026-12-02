# Next hand-off kit: release checklist and to-do list

**Goal:** one clean hand-off. The app team imports the new kit and starts work at once. It has a new version, every change is listed, every one of their questions is answered (or open with an owner), and every block has its states, pictures and layer.

**Built from the app team's two files:**
1. **Change rules** (`Hand-off Kit Change Rules.md`, received 2026-11-29): Rules 1–8 and the "Before you send a kit" list.
2. **Their reply** (`DS_KIT_DOUBTS_Document.md`, 2026-11-30): the layer list, questions DS1–DS34, the animation table, confirmations and two new questions.

**Status words:** ✅ done · ⚠️ partly done · ❌ not done · ❓ needs a decision first (see section F).

**Checked on 2026-12-01, against the kit on the project branch and the 10 Nov kit (commit 65cabc7).**

---

## A. Their change rules, one by one

| Rule | What they ask | Where we are | To do |
|---|---|---|---|
| 1. Keep the kit's shape | Same folders and file names. Tell them first if a path changes, and say so at the top of `CHANGES.md`. | ⚠️ Every path from 10 Nov is still there. One folder is **new**: `changes/` (before / after pictures). | ❓ F5: keep `changes/` and announce it at the top of `CHANGES.md`, or move the pictures into `viewer/`. |
| 2. A version for every kit | `kit.json` at the root, e.g. `{ "version": "2026-12-xx.1", "previous": "2026-11-10", "breaking": true }`. Never reuse a version. | ❌ No `kit.json`. | Generate `kit.json` from the build. Set the version on the day we send it. |
| 3. List every change, in words and as data | `CHANGES.md`: one section per version, newest first. Plus a generated `changes.json` (tokens, messages, icons, blocks, screens, decided). | ❌ `CHANGES.md` was **rewritten** as one "since v1" page; the 10 Nov history is gone from it. No `changes.json`. | Put the 10 Nov history back under the new top section. Write `changes.json` with a script that compares against the 10 Nov kit (kept as a snapshot). |
| 4. Never rename or remove silently | Preferred: keep the old name for one more kit, marked deprecated. At least: old → new, plus `"breaking": true`. A wording change keeps its key and is listed under `messages.changed`. | ❌ Not listed as data yet. The old → new map for the 18 blocks exists in `docs/proposals/2026-11-26-kit-v1-block-map.md`. | See B5 (blocks) and A4a (messages). |
| 4a. Messages since 10 Nov | Same rule for copy keys. | ❌ 24 keys added, 9 removed, 17 reworded. Removed: `home.adjust`, `home.expiredPending`, `home.minimum`, `home.titleEnded`, `offer.faceIdLine`, `offer.fingerprintLine`, `offer.screenLockLine`, `unlock.notYou`, `unlock.switchAccount`. | Check which of the 9 are renames (old → new) and which are true removals. ❓ F4: keep the 9 for one more kit, marked deprecated? |
| 5. Foundation files stay plain data | `tokens.ts`, `messages.ts`, `icons.ts`: only exported values, the types and the `message()` helper. No imports, no other functions. Icons are plain SVG. | ✅ Checked: no imports, the only function is `message()`, and the icons have no scripts, links or images. `tokens.ts` changed only in its "built on" date line. | Keep this check in the build. Add the backend / app mark as plain data (B6). |
| 6a. Every state of every interactive block | Default, pressed, focus, disabled, plus busy, error or selected where they apply. Write "no change" instead of leaving a state out. | ❌ Only **1 of 140** blocks (`button`) lists pressed, focus and disabled. Most blocks list only `default`. | List the interactive blocks. For each one, take the state from the prototype or write "no change". Where the prototype has no look yet, it becomes a DS2 / DS5 / DS26 answer (section C). |
| 6b. Animation tokens | Duration and easing for sheet open / close, toast, toggle and wheel snap. | ⚠️ Tokens exist: `duration.fast 150`, `medium 250`, `spinner 800`, `pulse 1200`; `easing.standard`, `easing.sheet`. Not tied to blocks. | Answer the animation table (section D), add any new tokens, and name them in each block's spec. |
| 6c. A picture for every state of every design-system block | Cropped, one per state. | ❌ 15 pictures, covering 7 blocks. | Render cropped pictures for every state of the 66 (or 67) design-system blocks. This is the largest single job. |
| 6d. `layer` field on every block | `atom` / `molecule` / `template` / `app` / `not-built`. | ❌ No `layer` field yet. Their list matches the 10 Nov kit name for name (138 blocks, no unknown names). | Add `layer` from their list. For the 11 new blocks and 9 new sample-paper parts, see B1. |
| 7. Answers in `DECIDED.md`, open items in `OPEN.md` | Every answer has an id and a source. When we answer their question, quote their DS id. Open items keep the current assumption and who answers. | ⚠️ The format is there (ids, sources, owners). No DS ids yet. | Add DS1–DS34 (section C). |
| 8. Tell them when a kit is ready | Deploy the viewer with the same version as the zip, then post in the group in their format. GitLab tags can wait (their answer 7). | ❌ The viewer doesn't show a version. `/kit` on the site is held on the 10 Nov kit until this release. | Show the version in the viewer. Rebuild the zip. Point `scripts/copy-kit.sh` at the release commit. Deploy only when you say so. Draft the group post. |

---

## B. Their reply: answers 1, 4–7 and the extra asks

| # | Item | To do |
|---|---|---|
| B1 | **Layer list** (66 design-system, 72 app or not-built; `rx` → molecule proposed in DS24) | Apply their list to the 138 old names. Propose a layer for the **11 new blocks** (`entry-band`, `srow`, `link`, `hint`, `lbl`, `lbl-row`, `entry-panel`, `bar-caption`, `group`, `pt-txt`, `until`) from the blocks they replace, and mark them for the team to confirm. The **9 new sample-paper parts** (`rx-paper-hand*`) are `not-built`, like the other paper parts. `rx` was merged into `srow`, so DS24 is answered through `srow`. Recount the totals. |
| B4 | **Version:** previous `2026-11-10`, breaking | Covered by A2. |
| B5 | **Renames and merges:** 4 renames kept one more kit as deprecated; 14 merged blocks listed old → new; **no pointer (stub) files**; map each old block's **parts** to the parts of `entry-band` / `srow` | Write the 14 merges and their parts map into `changes.json` and `CHANGES.md`. ❓ F3: what "keep the old name, deprecated" means for a block when stubs aren't allowed. |
| B6 | **Backend wording:** a machine-readable mark per key, not comments | Add a plain-data map (e.g. `messageSource: { "key": "backend" \| "app" }`). App-side only: offline messages, number and OTP format errors, and the generic fallback (D-120). Answer their 2 questions: **no text from the backend** (D-120 and the built app say: generic fallback) and **finished text or `{placeholders}`** (❓ F7). |
| B7 | **Viewer version and group post** | Covered by A8. |

---

## C. Their questions DS1–DS34

**For every question:**
1. Find what the kit and the prototype already say.
2. Where they say nothing, propose an answer for you to approve.
3. Write it in `DECIDED.md` with the DS id, or in `OPEN.md` with an owner.
4. Update the block's spec and pictures.

"Likely source" is where the answer should come from. It is **not the answer**; each one gets checked before anything is written.

| # | Block | They ask | Likely source | Owner |
|---|---|---|---|---|
| DS1 | — | Do any OPEN items touch a design-system block? | Read `OPEN.md` against the layer list | Us |
| DS2 | Button, Chip, ListRow, OptionRow | Exact pressed and focus tokens (only primary pressed is set) | Prototype CSS and design system; gaps need values | Apurva; design team if SALT changes (F1) |
| DS3 | Sheet, Toast, Toggle, Wheel, Skeleton | Motion tokens | Section D | Apurva (F1) |
| DS4 | — | How are kit updates announced? | Their Rule 8 (agreed in their answer 7) | Us |
| DS5 | Link, Toggle, Check, Toast, Card | No disabled state: use the general disabled style? | Prototype: is any of these ever disabled? | Us → Apurva |
| DS6 | All | Light theme only? Largest system font size? | Product call | **Apurva** (F6) |
| DS7 | Button | Busy look for secondary and destructive | Prototype: where these get busy | Us → Apurva |
| DS8 | Button | Disabled look for destructive and on-dark | Design system | Us → Apurva |
| DS9 | Button | Quiet 48 button label: 14 or 16? | Design system CSS | Us |
| DS10 | Button | "Unavailable" cut off at 360 in the two-button bar | **Check at 360 first.** If true, fix the prototype, then answer | Us (fix) → Apurva |
| DS11 | Spinner | The 18 spinner belongs in the spinner spec | Needs only a yes after checking | Us |
| DS12 | Chip | Is an `md` chip needed? | Prototype use | Us |
| DS13 | Toggle | Knob colour and shadow | Design system / SALT | Apurva; design team if new (F1) |
| DS14 | Check | Checkbox outline, radius, tick. Which Prescribe control uses it? | Prototype | Us |
| DS15 | Thumb | Icon size (built at 24) and the medicine form → icon map | Prototype data | Us; the form list may be backend data |
| DS16 | CodeSlot | OTP box disabled and focus, digit weight | Prototype CSS | Us |
| DS17 | Field | Read-only and disabled token names. Prefix in the small field | Design system | Us |
| DS18 | OtpInput | Should boxes shrink for 6 digits? | **The kit says 4 digits** (DECIDED `otp-01`, D-32). Answer with that; ask where they saw 6 (F2) | Us |
| DS19 | OtpInput | After a wrong code: does Backspace clear the whole code or one digit? | Prototype behaviour and app logic | Us → Apurva if it isn't written down |
| DS20 | Notice | Title? Icon on the plain notice? | Design system rules §9.5 | Us |
| DS21 | Toast | Token for the 4 s; offset above the bar: 16 or 8 | Rules §9.5 (`--tm-toast-offset`) and section D | Us |
| DS22 | StatusCard | Neutral and warning icon colours; message colour | Design system CSS | Us |
| DS23 | Card, ListRow | Card layout, row chevron, divider, read-only look. "Edit {name}" fails WCAG 2.5.3 | Prototype. **Check the accessibility point first**; fix if true | Us (fix) → Apurva |
| DS24 | KeyValueRow | `rx` into the design system? Timer row gap and value style | `rx` and timer row are now `srow` (B1, B5) | Us |
| DS25 | Chip groups | Radios / checkboxes or toggle buttons for screen readers? | Prototype markup (`aria-pressed`) versus their build | Us → Apurva |
| DS26 | OptionRow | Disabled, pressed, focus. Is an option ever disabled? | Prototype | Us |
| DS27 | ActionBar | Top line plus shadow? Status line in a button's place: keep 56 high? | Design system CSS and rules | Us |
| DS28 | ScreenShell | Status-bar colour, Android keyboard edge-to-edge, gap above the bar | Rules §7 and §8. Android details are partly theirs | Us; app team for platform specifics |
| DS29 | Header, HeroBand, Logo | Should the "truemeds for doctors" logo move to the app layer? | Project rule: the lockup is project-level, not in the design system | Us → Apurva |
| DS30 | Task / Edit / Viewer headers | Profile header alignment; announce zoom changes; zoom-limit look | Prototype and rules §8.5 | Us |
| DS31 | Sheet | How it closes (no drag for now); focus on close; SheetLabel; space above an error | Rules §9.4 and prototype | Us → Apurva if drag-to-close is wanted |
| DS32 | DurationWheel | Accessibility model, divider, snap feel, maximum hours | Prototype; the 10-hour maximum is in the rules (D-109) | Us |
| DS33 | EntryLayout, HeroLayout | Scroll and keyboard; subtitle width; OTP "Change" link height | Prototype and D-107 / D-108 | Us |
| DS34 | OtpInput | Closed (their bug) | Note it as closed | Us |

---

## D. Animations (their table)

Each row ends as a token named in the block's spec. Existing tokens: `duration.fast` 150, `duration.medium` 250, `duration.spinner` 800, `duration.pulse` 1200; `easing.standard`, `easing.sheet`.

| Animation | Built today (their side) | To decide (Apurva) |
|---|---|---|
| Sheet open and close, with the overlay fade | `duration.medium` + `easing.sheet` | Confirm, or add a sheet token |
| Toast enter and leave | No animation | Duration and easing |
| How long a toast stays (about 4 s) | The app passes the time | New token, e.g. `duration.toast` |
| Toggle knob | Jumps | Duration, or "none" |
| DurationWheel snap | The platform's scroll snap | Confirm, or a duration |
| Skeleton | Static | Pulse or not (`duration.pulse` is unused) |
| Busy spinner, "Requesting…" loader | Spinner, `duration.spinner` | Nothing; already set |
| Reduce-motion setting | All motion stops (DECIDED `o24`) | Confirm it covers every new animation |

---

## E. To-do list, in order

1. **You answer the doubts** in section F.
2. **Check the two possible prototype bugs** (DS10 at 360, DS23 accessible name). Fix them if real, then run the usual checks and re-render the affected pictures.
3. **Draft DS1–DS34 and the animation values** as proposals, with sources. **You approve them.**
4. **Record the approved answers.**
   - Product decisions go in the decision log.
   - Each answer goes in `DECIDED.md` with its DS id, or in `OPEN.md` with an owner.
   - Add any new tokens to the design system. If shared files change, that is a `shared/` PR.
5. **Build the kit data:**
   - the `layer` field on every block;
   - every state on every interactive block ("no change" written out);
   - animation tokens per block;
   - the backend / app map for messages;
   - deprecated old names (as agreed in F3 and F4).
6. **Render pictures:** a cropped picture for every state of every design-system block.
7. **Generate the release files:**
   - `kit.json`;
   - `changes.json`, compared against the 10 Nov snapshot, with the 14 merges and their parts map;
   - `CHANGES.md`, with a new top section and the 10 Nov history restored;
   - a viewer that shows the version;
   - a fresh zip.
8. **Checks:**
   - the kit build and `--check`;
   - kit tests;
   - a new automatic test that every rule in section A passes, so the "Before you send a kit" list is checked by the build and not by hand;
   - the usual project checks.
9. **One Codex review** of the kit against their two files. Then one fix pass.
10. **You approve**, then publish:
    - merge and deploy with `[deploy]`, with `/kit` pointed at the release commit;
    - check the live viewer shows the version;
    - draft the group post for you to send.

**Done means:** every row in section A is ✅, B is complete, every DS id is in `DECIDED.md` or `OPEN.md`, section D is filled in, and their "Before you send a kit" list passes in the build.

---

## F. Doubts for you before we start

1. **Who approves design values?** DS2 (pressed and focus), DS13 (toggle knob) and the animation values may need new values that aren't in SALT, the Truemeds Figma library. Do you approve them yourself as `[RECOMMENDED]`, or does the Truemeds design team sign off first?
2. **DS18 is based on 6 digits.** The kit says 4 (`otp-01`). We answer "4 digits, no shrinking". Should we also ask them where they saw 6, in case something in the kit misled them?
3. **"Keep the old name, deprecated" for the 4 renamed blocks, but "no stub files".** We read it as: the old name stays **in `changes.json`** as a deprecated alias of the new block, with no extra file under the old name. Or should the old file stay as a full copy of the new spec? Worth a one-line confirmation from them.
4. **The 9 removed message keys.** Keep them for one more kit, marked deprecated (their preferred way), or remove them now and mark the kit breaking? Recommended: keep the ones that are renames as deprecated aliases. Remove the ones whose screen no longer exists (for example `home.expiredPending`).
5. **The new `changes/` folder.** Keep it and announce it at the top of `CHANGES.md`, or move the before / after pictures into `viewer/` so the kit's shape is unchanged?
6. **Font size and theme (DS6).** Light theme only? What is the largest phone text size the app must support? Your product call.
7. **Finished text or `{placeholders}` from the backend.** The backend team has to agree. Do you take this to them, or should we write "templates with `{placeholders}`, same keys" as the assumption in `OPEN.md`, with the backend as owner?
8. **Release timing.** Picture rendering for every state of 66 blocks is the biggest job. Do you want everything in one kit, as their rules ask? Or one kit now with the data (versions, changes, DS answers, layers) and the full picture set in the next one?

### Answers so far (Apurva, 2026-12-01)

| # | Answer | Status |
| --- | --- | --- |
| F1 | Apurva and Claude approve design values together, as `[RECOMMENDED]` with the source written next to each. No separate design-team sign-off. | Decided |
| F2 | Answer DS18 with "The code is 4 digits (`otp-01`, D-32). Boxes don't shrink." No follow-up question to the app team. | Decided |
| F3 | Explained in simple words. Recommendation: the old name appears only in `changes.json` as `deprecated`, pointing at the new name, with no file under the old name. It is removed in the kit after this one. | Decided (Apurva, 2026-12-01) |
| F4 | Explained in simple words. Recommendation: keep all 9 keys for this one kit, each marked `deprecated` with what replaces it (or "no longer shown"). Remove them in the kit after this one. The release then breaks nothing in copy. | Decided (Apurva, 2026-12-01) |
| F5 | Keep `changes/` and announce it at the top of `CHANGES.md`. | Decided |
| F6 | Light theme only: the design system has no dark colour set, so dark mode would mean a second set of colours for every block and a second set of every picture. Text size: Claude's call (Apurva delegated it). `[RECOMMENDED]` follow the phone's text size up to 1.3 times normal, and cap it there; check every screen at 360 and 1.3. Revisit after the pilot. | Decided: light only; text size capped at 1.3 (Apurva agreed) |
| F7 | Apurva has already told the backend team that the messages come from the backend. Still needed from them: one line saying whether they send finished sentences or sentences with `{placeholders}` that the app fills in. Until they answer, `OPEN.md` carries it with the backend team as owner. | Waiting for the backend team |
| F8 | Explained in simple words. Recommendation: one kit, pictures included (Apurva wants one clean handover). | Decided (Apurva, 2026-12-01) |

### Step 2 results: the two possible prototype bugs (2026-12-01)

- **DS10: real at bigger text sizes.** In the two-button bar at 360, each button is 160 wide, which leaves 128 inside its padding. "Unavailable" (icon, gap and text) needs 120 at normal size, so 8 px spare, and about 150 at 1.3 times. On a phone with a slightly wider font, or at any larger text size, it gets cut off. Proposed rule: button labels never wrap or shrink. If either label doesn't fit on one line, the two buttons stack, each full width, in the same order. Goes into DS10's answer.
- **DS23: real.** The medicine row's accessible name is "Edit {name}" (`case.editMedicine`, `app/screens/parts.js:80`). The row shows "Metformin 500mg · Qty 60 · Prescribed", and WCAG 2.5.3 says the name must contain the visible text. Proposed fix: the accessible name is the visible text, and "opens Prescribe" moves into an accessibility hint. The hint's wording needs Apurva's approval. The code fix lands with the approved DS answers.
