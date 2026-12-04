## 2026-10-15 — A–D promoted to ui-screens/ (single copy of pictures; old material in docs/_superseded/)

- Screens: `ui-screens/sign-in/`, `otp/`, `faster-signin-offer/`, `returning-unlock/`, `home/` (A–C, fixed in place) and `ui-screens/case/case.html` (D, moved from the concept). Pictures: one copy in `ui-screens/` (263 files moved from `docs/renders/…/final/`). Phase text in `ui-screens/_qa/`.
- Old 13 Oct screenshots and reviews: `docs/_superseded/ui-screens-2026-10-13/`.
- QA: 222 of 228 pictures identical to the baseline; 6 differ inside the busy-button spinner only (decision for Apurva). Guard 0 failures; sources check PASS; 0 console errors. Report: `docs/renders/2026-10-15-standards/promotion-report.md`.
- Still open: native `messages.ts`; Profile / Logout sheet; keyboard check on a device; `index.html` rebuild from `ui-screens/case/case.html`.

---

## 2026-10-15 — Round 17 (last D fixes from the full-size audit)

- Executed `docs/reviews/2026-10-15-round-17-fixes.md` (R17-1 to R17-4). Report: `docs/renders/2026-10-15-standards/round-17-report.md`; measured proofs: `round-17-proofs/proofs.json`.
- Call card moves up only while live or after the HA question; hidden when empty (ended early). Duration units are a wrapping chip group; numbers grid at the shared chip size; picker scrolled into view for capture; local time-chip padding removed.
- Full guard round 17: 0 failures (A, B, C, D; 114 states × 390 / 360 / 430). Captured: D round 17 (56 states × 390 / 360). `D/final/` refreshed with contact sheets.
- Still open: native `messages.ts` regeneration (native team).

---

## 2026-10-15 — Round 16: D-54 open items approved (D-55)

- D-55 recorded. Done: option grids at M/A/N chip width starting at the label edge; R3 exemptions (icon-led text, right-aligned helper, centred titles); "Call didn't connect" keeps the case open (app `timeout` path); superseded renders moved to `docs/_superseded/`.
- Not done here: grid-chip padding for four-column grids (design team, `design-system/`); native `messages.ts` regeneration (native owner); Profile/Logout sheet (not in Home files, not built).
- Guard round 16: A 0, B 0, C 0, D 4 (duration picker, central item). Report: `docs/renders/2026-10-15-standards/round-16-report.md`.

---

## 2026-10-15 — Round 15 (D-54 fixes): report in renders

- Executed `docs/reviews/2026-10-15-round-15-fixes.md`. Result per item: `docs/renders/2026-10-15-standards/round-15-report.md` (PASS/FAIL with proof files; measured proofs in `round-15-proofs/proofs.json`).
- Done: D1–D16, A1–A3, the new Prescribe states, call-did-not-connect, injection doses, bar and row fixes, checks R1–R7 in the guard.
- Guard round 15: 94 failures (B R3 72, C R3 15, D 5.4 6, D 5.3 1). A clean.
- Open for Apurva (`<phase>/NEEDS-APURVA.md`): grid chip sizes vs indent rule; duration picker clipped "Ongoing" at 360 (central chip padding); R3 designs (offer points, unlock greeting, wheel helper); Profile/Logout sheet not in Home files; didn't-connect path; native messages not regenerated; old renders not moved (D-54 #10).
- Not edited: index.html, design-system, RULES.md, decision log, native. No git, no deletes.

---

## 2026-10-15 — Standards pass, round 10 (D-53): guards pass

**Status: Reviewed — yet to be approved by Apurva. Not promoted. `index.html` not edited. Nothing committed.**

- Decision log: D-53 added. Timer h:mm:ss from one hour (Home only; OTP m:ss). Approved copy kept (2 tries left; unlock unavailable). The ten new-state copy approved (metadata marks changed). Back to Home primary only when availability ended. Offline and confirm-failed notices inside the pinned bar. Concept loads `concept-styles.css` (styles.css copy with central restyles removed).
- Central changes used (design system, not edited): field gap 8, field control 48, read-only classes, notice icon 20, chip grid --3, compact task header, link 48.
- Guard: zero failures at 390, 360 and 430 for A–D (round 14); zero console errors.
- Codex: one check per changed journey (case/call ×3 rounds, sheets/Prescribe, endings/new/stress, sign-in/OTP, Home). Last check of the case/call journey was the third run; its blockers were fixed; no further check was run on the last change to it (hidden chevrons, 5.6). Stated honestly in changes.md.
- Open for Apurva (`<phase>/NEEDS-APURVA.md`): 360 secondaries stack (18px labels); local 8px padding on time chips until the central chip padding changes; index.html rebuild (to retire styles.css); native messages.ts regeneration; design-system RULES §9.7 timer text; keyboard device check.
- Next step: Apurva decides the open items. Then rebuild index.html from the concept, or fix the central chip padding first.

---

## 2026-10-15 — Standards pass, phases A–D (layout v2, final render)

**Status: Reviewed — yet to be approved by Apurva. Not promoted to `ui-screens/`. `index.html` not edited. Nothing committed.**

- Guard: `ui-screens/feedback/check-locked-specs.py` now runs every checklist "auto" line on every state at 390, 360 and 430 (failures tagged with the checklist line). Coverage matrix: `docs/renders/2026-10-15-standards/README.md` (104 states, each once).
- Renders: `docs/renders/2026-10-15-standards/<A|B|C|D>/round-N/` (rounds 1–9), capture with `capture.py`, contact sheets with `contact.py`, checklist results with `results.py`. Finals: `<phase>/final/` (contact sheets grouped by journey, PNGs, metrics, guard JSON, `changes.md`, `NEEDS-APURVA.md`).
- Guard result (round 9): **B and C pass every auto line. A fails 2 (central: sign-in field gap, notice icon). D fails 3 kinds: 5.5 tag reserved width and 4.1 other-dose input (central gaps), 5.12 (19 `styles.css` rules, which index.html shares, plus 2 concept rules).** Nothing claims more than the guard shows.
- Codex (read-only, per journey): rounds 1–7; each blocker either fixed, rejected with reason, or routed to Apurva as copy or a central gap (see `changes.md`).
- Central gaps reported, not edited (`design-system/` off limits): tag reserved width; `.tm-field` gap 4 vs 8; `.tm-notice` icon size; `.tm-field__control input` height; four-column chip padding (time slots wrap); read-only variant for closed cases; compact task header class. Details: `<phase>/NEEDS-APURVA.md`.
- Decisions taken this pass (confirm): End call = call-end (solid red, D-52); HA notice stays dropped; offline/confirm-failed notices at the top of content, not under the pinned bar; Back to Home quiet in all endings; Try again pinned in the bar on load/Rx failure; order details + View Rx on one white card; Cat4 mock dates 14/17 Oct 2026; B12 Rx line monthly.
- Copy: nine proposed case/Rx strings added to `ui-screens/feedback/messages.json` (+ `metadata.json`), built into `messages.js`. `ui-screens/native/messages.ts` was restored by hand (rule: no native changes), so it is out of date: `home.added` and the new keys need regenerating by the native owner.
- Next step: Apurva decides the Needs Apurva items (central gaps first, then copy: "2 tries left", unlock unavailable, rx.loadFailed). After the central fixes, rerun `capture.py --round N`, `results.py`, then `contact.py --final`.

---

## 2026-10-12 — Format-check timing on sign in and OTP (D-39)

- `phoneFormatError()` orders checks empty → first digit → length; first digit 1–5 errors live; leading 0 allowed.
  Once a format error shows (sign in or OTP) it is re-checked live until valid. e2e 556/556 pass.
- For review: "more than 10 digits" error (`docs/renders/2026-10-12/01`); entries are still cut to 10 until approved.

---

## 2026-10-12 — Sign-in, OTP and returning unlock built (draft branch)

- Built the approved sign-in (12 states), OTP (13 states) and returning-unlock (3 variants) screens into
  `index.html` / `app.js` / `styles.css` (D-38). Old 6-digit OTP, Request access and fingerprint set-up screens removed.
- `goApp()` screens are now signin, otp, unlock, home. `?start=otp` opens OTP for 9876543210. Per-number OTP state
  lives in `localStorage['tmd.otp.v1']`; session in `tmd.auth.v1`. Demo controls list the test numbers and codes.
- Tests: e2e (app flow rewritten) 536/536 pass on 390 and 1280; `docs/layout_check.py` updated for the inline-button
  auth layout, all pass.
- Not merged to `main`: Home is still the interim D-31 screen. Next step: Home state 1 ("Not taking cases") review.

---

## 2026-10-12 — Inactive sign-in filed; faster-sign-in recovery sheet dropped

- Added Inactive account to approved `ui-screens/sign-in/sign-in.html` selector and saved `sign-in_inactive.png` at
  390 × 844, 2×. Red notice reads “This account is inactive.”; primary action reads “Call Doctor Ops.” The Ops
  number remains an implementation dependency. Other sign-in states are unchanged.
- Apurva removed the “Finish setting up faster sign-in” Home sheet from native-app scope. Updated D-37, OTP spec and
  Home jobs. The interrupted draft stayed outside the project and was discarded; no sheet entered `ui-screens/`.
- Next step: Home state 1 (“Not taking cases”) remains next screen for review.

---

## 2026-10-12 — Production platform: React Native

- Production doctor app is native Android + iOS in React Native. Prototype and `ui-screens/` are design references.
- Passkeys via Credential Manager / Authentication Services; the "Finish setting up faster sign-in" sheet is
  web-prototype only. Crash reports: Sentry + Crashlytics. Contacts: sign-up URL and Doctor Ops number in OQ-021.
- Platform notes added to the OTP spec and Home jobs doc.

---

## 2026-10-12 — Home scope agreed (jobs to be done)

- Final Home jobs, rules, states and open questions in `docs/concepts/2026-10-12-home-jtbd.md`; summary in D-36.
  The 2026-10-09 Home draft is marked superseded.
- Callbacks go to the pool (no callback card on Home). Help icon on Home and in the case header; bell on Home only;
  WhatsApp support hand-off v1; today's count = prescriptions generated.
- New open questions OQ-019 … OQ-022. No Home screens rendered or built yet.
- Next step: render Home state 1 ("Not taking cases" + end-time sheet) for review.

---

## 2026-10-12 — Returning doctor unlock variants approved

- Apurva approved Fingerprint, Face ID, and Screen lock variants. Added one editable source at `ui-screens/returning-unlock/returning-unlock.html` and three 390 × 844, 2× PNGs. Each final-source Chrome capture matches its reviewed image by SHA-256.
- Layout keeps “Hello, Dr. Apurva.” on one line at standard phone width, uses a larger greeting and subtitle, adds space between “Ready when you are” and Unlock, and tightens Unlock to “Use OTP instead.” A 320 × 640 view was checked without clipped controls.
- The approved Face ID glyph now lives in the shared icon library as `[PROPOSED]` `face-id`; the handoff HTML uses that icon. Its capture remains pixel-identical to the approved PNG. Buttons are visual references; authentication behavior is not implemented here.
- Next step: continue approved auth-screen handoff or move to Home screen design; do not build auth behavior from the mockup alone.

---

## 2026-10-10 — Five wrong OTP submissions lock mobile number

- Apurva set the number-lock threshold at 5 server-confirmed wrong OTP submissions. Updated D-34, OTP spec, OQ-017, and `ui-screens/README.md`; older handoff references to 5 as a mock placeholder are superseded.
- Wrong-try count survives code resend and sign-in restart. Counting/reset window and lock duration remain backend/ops decisions. No approved screen visual changed.

---

## 2026-10-10 — OTP locked number approved

- Apurva approved Locked number. Added it to `ui-screens/otp/otp.html` and `otp_locked.png`; saved PNG matches reviewed capture by SHA-256. `ui-screens/README.md` updated.
- Clarified separate controls: D-35 limits issued OTP codes (initial 4 per number/window); D-34 locks code verification after too many wrong entries on the attempted mobile number. Too many resends leaves the last valid code usable; number lock disables entry and verification until countdown ends. Wrong-entry threshold remains backend/ops open (5 is mock placeholder).
- Remaining OTP spec states are passkey setup cancelled/failed (doctor still lands on Home) and SMS autofill (OS behavior). Neither has an approved visual render yet.

---

## 2026-10-10 — OTP too many resends approved; number lock in review

- Apurva approved Too many resends. Added it to `ui-screens/otp/otp.html` and `otp_too-many-resends.png`; saved PNG matches reviewed capture by SHA-256. `ui-screens/README.md` updated.
- D-35 records configurable OTP issue cap, initially 4 codes per mobile number within a server-enforced window (initial send plus up to 3 resends). Window length and reset rule remain open; sign-in restart must not bypass the cap. Updated OTP spec and OQ-017.
- Next review render: too many wrong OTP attempts lock attempted number; entry, faster sign-in card, and Verify button are disabled until countdown expires. Change number stays available. Review PNG stays outside `ui-screens/` pending approval.
- Next step: await Apurva's verdict on Locked, then add only that approved state.

---

## 2026-10-10 — OTP couldn't verify approved; too many resends in review

- Apurva approved Couldn't verify. Added it to `ui-screens/otp/otp.html` and `otp_couldnt-verify.png`; saved PNG matches reviewed capture by SHA-256. `ui-screens/README.md` updated.
- Next review render: too many resends shows a yellow notice, resend wait, and Doctor Ops action; the last valid code remains usable. Review PNG stays outside `ui-screens/` pending approval.
- CTA copy decision: keep sentence case “Verify & sign in” for consistency with “Send OTP.”
- Next step: await Apurva's verdict on Too many resends, then add only that approved state and render the following state.

---

## 2026-10-10 — OTP code expired approved; couldn't verify in review

- Apurva approved Code expired. Added it to `ui-screens/otp/otp.html` and `otp_code-expired.png`; saved PNG matches reviewed capture by SHA-256. `ui-screens/README.md` updated.
- Next review render: after a network or server error, entered `4827` and faster sign-in selection remain; red notice offers retry with Verify & sign in. Review PNG stays outside `ui-screens/` pending approval.
- Next step: await Apurva's verdict on Couldn't verify, then add only that approved state and render the following state.

---

## 2026-10-10 — OTP new code sent approved; code expired in review

- Apurva approved New code sent. Added it to `ui-screens/otp/otp.html` and `otp_new-code-sent.png`; saved PNG matches reviewed capture by SHA-256. `ui-screens/README.md` updated.
- Next review render: expired code `4827` stays visible in red field with “This code has expired. Get a new one.” and an immediate Resend code action. Review PNG stays outside `ui-screens/` pending approval.
- Next step: await Apurva's verdict on Code expired, then add only that approved state and render the following state.

---

## 2026-10-10 — OTP resend available approved; new-code-sent in review

- Apurva approved Resend available. Added it to `ui-screens/otp/otp.html` and `otp_resend-available.png`; PNG matches reviewed direct capture by SHA-256. `ui-screens/README.md` updated.
- Next review render: after tapping Resend code, a green “New code sent.” confirmation appears below the field and resend wait restarts at 01:00. Temporary image remains outside `ui-screens/` until approval.
- Validation: direct capture is 780 × 1688; `git diff --check` passes.
- Next step: await Apurva's verdict on New code sent, then file it and render the next state.

---

## 2026-10-10 — OTP two-tries-left approved; resend available in review

- Apurva approved two tries left. Added it to `ui-screens/otp/otp.html` and `otp_two-tries-left.png`; PNG matches reviewed direct capture by SHA-256. `ui-screens/README.md` updated.
- Next review render: after resend timer expires, “Resend code” replaces countdown as a semantic button. Review PNG stays temporary until approval.
- Validation: review capture is 780 × 1688; `git diff --check` passes.
- Next step: await Apurva's verdict on resend available, then file it and render the next state.

---

## 2026-10-10 — OTP wrong-code approved; two-tries-left in review

- Apurva approved Wrong code. Added it to `ui-screens/otp/otp.html` and `otp_wrong-code.png`; PNG matches the reviewed direct capture by SHA-256. `ui-screens/README.md` updated.
- Next review render: two remaining OTP tries. Rejected code clears, keyboard reopens, faster sign-in stays selected, and field says “That code isn’t right. 2 tries left.” Review PNG remains temporary until approval.
- Validation: direct capture is 780 × 1688; `git diff --check` passes.
- Next step: await Apurva's verdict on two-tries-left, then file it and render the next state.

---

## 2026-10-10 — OTP verifying approved; wrong-code state in review

- Apurva approved the OTP verifying state. Added it to `ui-screens/otp/otp.html` and `otp_verifying.png`; PNG matches the reviewed direct Chrome render by SHA-256. `ui-screens/README.md` updated.
- Next review render: server rejects the code. Entry clears, code field shows “That code isn’t right. Try again.”, keyboard reopens, and faster sign-in selection remains checked. Review image stays temporary until approved.
- Validation: approved source capture is 780 × 1688 and pixel-identical to reviewed image; `git diff --check` passes.
- Next step: await Apurva's verdict on wrong-code state, then file it and render the next state.

---

## 2026-10-10 — OTP two-digit state approved; verifying in review

- Apurva approved the too-short OTP state shown with “48.” Added it to `ui-screens/otp/otp.html` and `otp_too-short.png`; PNG matches the reviewed direct capture. `ui-screens/README.md` updated.
- Next review render: verifying a complete four-digit code. Selected faster sign-in card, code field and button show locked/progress states. Review image stays temporary until approved.
- Validation: approved two-digit PNG matches reviewed image by SHA-256; verifying capture is 780 × 1688; `git diff --check` passes.
- Next step: await Apurva's verdict on verifying, then file it and render the next OTP error state.

---

## 2026-10-10 — OTP empty-code state approved; two-digit state in review

- Apurva approved the empty-code OTP error. Added it to `ui-screens/otp/otp.html` selector and `otp_empty-tap.png`; PNG is pixel-identical to the reviewed capture. Default PNG remains pixel-identical after the HTML update. `ui-screens/README.md` updated.
- Next review render: Verify tapped with two digits (“48”) shows “Enter all 4 digits.”, keeps entered digits, focuses the field, and opens the numeric keyboard. Temporary PNG remains outside `ui-screens/` until approval.
- Validation: both approved captures match reviewed images by SHA-256; next review capture is 780 × 1688 pixels; `git diff --check` passes.
- Next step: await Apurva's verdict on the two-digit state, then file it and render the following state.

---

## 2026-10-10 — OTP default approved; empty-tap state in review

- Apurva approved the OTP default screen. `ui-screens/otp/otp.html` and `ui-screens/otp/otp_default.png` now form its editable source and matching 390 × 844, 2× capture. The PNG is pixel-identical to the approved direct Chrome render. `ui-screens/README.md` indexes it.
- Next review render: tapping Verify with no code focuses the code field, shows “Enter the 4-digit code.” and the numeric keyboard. This review PNG is temporary, outside `ui-screens/`; it is not approved yet.
- Validation: approved source opened with all local assets resolved; direct Chrome capture confirmed 780 × 1688 pixels; `git diff --check` passes.
- Next step: await Apurva's verdict on the empty-tap state, then add only that approved state to the OTP handoff source and move to the following state.

---

## 2026-10-10 — OTP number lock; default screen in review

- D-34 locks only the attempted mobile number after too many wrong OTPs. Change number remains available; another number signs in only after Doctor Ops approves it for that doctor. Updated OTP spec and narrowed OQ-017 accordingly.
- Rendered the OTP default state from `docs/concepts/2026-10-09-otp-v2.html` at 390 × 844 CSS pixels (2× capture) for Apurva's review. The capture is temporary and has not been added to `ui-screens/`.
- Validation: screenshot inspected; logo, shared styles, icons and 4-digit field are visible. `git diff --check` passes.
- Known gap: this concept still has exploratory local styles and placeholder legal links. OTP error states and final handoff source remain unapproved.
- Next step: wait for Apurva's review of the OTP default render; revise or approve it, then move to the next state one at a time.

---

## 2026-10-10 — OTP concept source repaired

- Repaired `docs/concepts/2026-10-09-otp-v2.html`: shared CSS and icons now resolve from the repository, logo uses the approved project lockup, and the file shows its default biometric card when opened directly.
- Back and Change number now navigate to the approved sign-in reference; the verification label targets its input. This is a source repair, not an approved OTP screen or a new auth flow.
- Validation: all local asset links resolve, `git diff --check` passes, and the default concept rendered in Chrome with styles, logo, and icons present.
- Known gap: the concept still has local exploratory CSS and placeholder Terms/Privacy links. Final approved OTP handoff should use shared components and confirmed destinations.
- Next step: resume OTP UI/UX and design-system review findings with Apurva before rendering states, one at a time.

---

## 2026-10-09 — Sign-in screen approval in progress

- Apurva approved first-time default, keyboard-open, empty-tap, too-short, wrong-first-digit, pasted-and-cleaned, Sending OTP, Not registered, Offline, Couldn’t send, and Too many tries states. `ui-screens/sign-in/sign-in.html` switches among all eleven and generates one PNG for each (390 × 844 CSS pixels, 2× capture).
- Other sign-in states remain unapproved and outside the handoff set.
- Locked sign-in subtitle recorded in D-33: “Your partner in thoughtful, affordable care.”
- Next step: review the Inactive state; add it only after approval.

---

## 2026-10-09 — Approved UI screen handoff folder

- Created `ui-screens/README.md` as the approved screen index. No mockups or PNGs added yet.
- Future screen states: render, review with Apurva, then add PNG plus editable HTML and note viewport/behavior.
- `docs/renders/` remains historical review archive; current app behavior and auth implementation were not changed.
- Next step: re-render first sign-in state for review; store it only after explicit approval.

---

# session_handoff.md — Truemeds Doctor Portal Prototype

**Purpose:** Captures all decisions, agreements, and pending work so a new Claude session on any machine can pick up exactly where things left off.

**Last updated:** 2026-10-08
**Session status:** Prescribe redesign built; pinned main action (D-22); UI audit fixes done (D-23 … D-26). Open: medicine form icon (audit #11) — options in docs/concepts/2026-10-08-medicine-form-icons.png, Apurva's call.
**Why things are the way they are:** `docs/context/decision_log.md` (D-01 … D-32) — read it before changing any
screen it covers. This file says what is built; the decision log says why.
**Case page main action (2026-10-08, D-22):** `#case-actionbar` (`.tm-actionbar`) pinned to the bottom holds
`#call-initiate-btn` and `#main-cta-btn`; `syncCaseActionBar()` hides the bar when both are hidden and sets `--ab-h`
(page bottom padding, toast offset). `scrollToActionZone()` replaces `scrollIntoView` (which also scrolled the desktop
frame and pushed the header out of view). `layout_check.py` checks both.
**UI audit fixes (2026-10-08, D-23/D-24):** every sheet = title + `.sheet-close` (`tm-btn--quiet tm-btn--icon`),
no handle; callback chips in `.chip-grid` (`--cols`); action card closed state = `#az-closed` notice (text from
`DOCTOR_STATE.closedNote`); `#next-order-btn` pinned only when unavailable. No black toasts at all (D-27).
**App shell (2026-10-09, D-31, D-32):** the app opens on Sign in (or Welcome back with fingerprint, or Home if signed
in). `goApp(screen)` shows one `.app-screen` (`#scr-signin`, `#scr-otp`, `#scr-signup`, `#scr-signup-done`,
`#scr-bio-setup`, `#scr-unlock`, `#scr-home`) or the order page (`case`) via `body[data-app]`. Doctors pull orders:
`requestNextOrder()` → order page, or Home "No orders right now". Session in `localStorage['tmd.auth.v1']`.
`?start=case` opens the order page directly (used by `layout_check.py` and the e2e tests). App demo controls:
left panel on desktop, top of the demo bar on phones.
**All call actions pinned (2026-10-08, D-28):** `#case-actionbar` = `#ab-secondary` (pre-gate callback, Mark
Unavailable, Schedule Callback, Skip HA — side by side) + the main button. `#action-zone` has no buttons; no
auto-scroll (`scrollToActionZone` removed). `#az-phase2` removed.
**Call didn't connect (2026-10-08, D-26):** `#az-missed` notice + `#az-unavail-btn` in the Call card and "Call Again"
pinned for `no_answer` / `hold`; no call timer in the doctor UI (`#cs-timer-badge` removed; demo controls keep theirs).
**Renders (every session):** every image shown in a review is saved in `docs/renders/YYYY-MM-DD/NN_name.png` and
listed in `docs/renders/README.md` in the same turn. Doctor research files: `docs/research/`.
**Live link:** https://doctor-portal-prototype.netlify.app — Netlify deploys every push to `main` (base = repo root,
publish = this folder). The root `netlify.toml` copies `design-system/` next to `index.html` at deploy time so the
`../../design-system/…` links resolve. Work on a branch, then merge to `main` to update the live link.

---

> **2026-10-08 — Sticky header fix.** The app header always stays on top; once the patient block scrolls away, a compact
> patient strip (name, age/gender, order, order value, View Rx) appears under it. The strip now OVERLAYS the content
> (absolute, fades in) instead of being inserted into the page: inserting it changed the header height, shifted the page
> and made the browser jump the scroll position by ~50–70px (header looked "half closing" when scrolling up, on phone
> widths). `docs/layout_check.py` now fails on any such jump.
> Same day: the case page no longer scrolls on past the Call / Confirm actions. `#main-scroll` had a permanent 144px
> bottom padding; it is now 32px (as on the Prescribe screen), with the extra room added only while the "Order Confirmed"
> snackbar is showing. `docs/layout_check.py` checks the scroll ends right after the last action.

---

> **Prescribe screen — CURRENT STATE (agreed with Apurva 2026-10-07/08, built 2026-10-08).** Reasons and rejected
> options: `decision_log.md` D-10 … D-20. Concept render (pre-review): `docs/concepts/2026-10-07-prescribe-screen.png`.
> Full-screen view over the case (inside the phone frame), one scroll area, every section open with backend defaults.
> 1. App bar: cross (close) · medicine name with the form in grey under it ("Tablet") · small red "Disable".
> 2. "On prescription" (was "Prints as"; D-25): the exact printed line, live, pinned under the app bar in one header
>    block (`#ps-top` = `#ps-bar` + `#ps-rx`), 16px semibold on a brand-blue band, flashes on change (`setPrintLine()`).
>    Ongoing prints its period ("6 months"); on screen "Ongoing (6 months)".
> 3. How often: Daily · Every X hours (4/6/8/12 h, round the clock) · Alt days · Weekly · Monthly · SOS only.
> 4. Dose: heading "Dose"; unit shown only where the form doesn't say it ("Dose (ml)" syrups, "Dose (puffs)" inhalers).
>    Daily = M / A / N rows (no evening slot). Choices: tablet/capsule 0 ½ 1 2; syrup 0 2.5 5 10 ml (single-dose
>    schedules add "Other" = number in ml); inhaler 0 1 2; drops 0 1 2 3; injection 1 (+ "Other" = units); cream Apply / —.
> 5. Also as needed (SOS): switch + helper "Extra doses only when needed, on top of the schedule above"; when on, its
>    own Dose and "Max extra doses a day" (1–4). "SOS only" asks Dose + "Max doses a day". Prints "1-0-1 + SOS 1 tablet (max 2/day)".
> 6. Duration: dropdown-style field (value + "Default"/"Changed from default" + chevron); tap the row to open/close the
>    picker: 1–7, 10, 14, 15 + Days · Weeks · Months · Ongoing. Always has a value.
> 7. Food (optional): After food · Before food · Empty stomach, one row, single-select, tap again to clear, no default,
>    printed only if chosen. Shown for every form.
> 8. Additional instructions: optional, printed (tapers, "shake well", "stop if rash"…).
> 9. Prescribe (primary, large) in a bottom bar pinned to the screen, always active (D-22). Body is grey with one
>    white card per block (Schedule · SOS · Duration · Food · Additional instructions), like the case page.
> Errors (only two, inline, on Prescribe): 0-0-0 → notice under the dose grid; empty "Other" → field error.
> Closing: instant if nothing changed, otherwise "Discard changes?" (Discard / Keep editing). Tab stays inside the
> screen; choice groups labelled for screen readers. Disabled medicine: warning note "Disabled: reason. Prescribing it
> will enable it again." and no Disable button. Disable opens the reason sheet over the screen; cancel returns to it.
> Code: `#prescribe-screen` (index.html), "PRESCRIBE SCREEN" (styles.css), "PRESCRIBE SCREEN — model + text" and
> "MEDICINE EDIT" (app.js). Chips use `.tm-chip--lg` (design system [PROPOSED]).
> Demo data: no food preselected; Antacid daily slots in ml (0-10-10); Salbutamol = SOS only, 2 puffs, max 4/day;
> B12 = 1 dose monthly. View Rx shows each medicine's frozen `rx_line` (customer's Rx). `docs/layout_check.py` covers
> the screen (fills frame, scrolls, Prescribe reachable).
> Still open: OQ-014 (pack vs dose units for quantity, non-tablet forms).

---

> **2026-10-07 — Prescription changes, part 1 (quantity and price).** Agreed with Apurva and built:
> (1) the medicine editor has no quantity at all (stepper removed; the doctor never sees prescription quantity);
> (2) the medicine row shows the customer's cart "Qty" read-only, unchanged by doctor edits, and no longer shows a
> line-item price; (3) Add medicine (button, sheet, code) is removed — the doctor cannot add medicines;
> (4) order value (patient block and compact strip) and View Rx are unchanged. Backend rule: frequency and duration are
> preselected for the configured maximum (6 months, Ongoing), the backend stores the quantity, and recalculates and prints
> it on the prescription if the doctor changes frequency or duration. Deferred: OQ-014 (pack vs dose units for non-tablet
> forms) and OQ-015 (per-medicine detail view with price and image). Frequency and duration: see Part 2 above. Note: the restyle rollback restores pre-restyle files, so it would also undo these product changes.
> Product doubt to raise: the disable reason "Wrong strength" hints "Will disable and add correct one", but adding is gone.

---

> **2026-10-07 — medicine-form icons and audit withdrawal.** Apurva clarified that visible Rx is customer-uploaded
> source material, not a live prescription generated by the doctor. The Codex source-only UI/UX audit that called
> flows broken was withdrawn; do not use it as a defect backlog. Medicine-form icons (final): tablet = round scored
> `tablet-round` ([PROPOSED] custom icon built in `design-system/scripts/build-icons.mjs`), capsule = Tabler `pill`
> (diagonal). The earlier `capsule-horizontal` + divider experiment was rejected and removed. Desktop layout: see the
> PHONE FRAME note below (supersedes any earlier desktop-layout wording).

---

> **2026-10-07 — design system change.** The prototype's local design system is
> superseded by the central Truemeds design system (`../../design-system/`, from SALT).
> **Update (restyle done):** `index.html` / `styles.css` / `app.js` are now on `truemeds.css` + `icons.js`
> (see RESTYLE note below). Call Patient was NOT pinned (decision D4). Remaining UI work is functional
> and awaits product answers: login + working hours, end-of-session extend/logout, Prescription changes (part 1 done, see top note).

---

> **2026-10-07 — RESTYLE VISUALLY COMPLETE (visual migration only).** Scope authorised by Apurva:
> design-system restyle only; every behaviour, the five scenarios, the 50s gate, CTA routing,
> callback, medicine edits, notes, Rx viewer and demo controls are unchanged.
> Branch `doctor-portal-restyle`. Verified: 212 checks x 390px/1280px, 0 page errors, static token/font/emoji audit clean. Decisions D1–D12 recorded in `docs/reviews/2026-10-07-restyle-audit.md`.
>
> ### ROLLBACK — say: "revert doctor portal restyle"
> Checkpoint tag: `checkpoint/doctor-portal-pre-restyle` = commit `3fa1fc8` (pushed to origin).
> When Apurva says that phrase, run this from the `pm-agent` root (via `device_bash`) — nothing else:
>
> 1. `git rev-parse checkpoint/doctor-portal-pre-restyle^{commit}` must print a hash starting `3fa1fc8`.
> 2. `git diff --stat checkpoint/doctor-portal-pre-restyle -- <RESTYLE FILES>` — show her what will be undone.
> 3. `git checkout checkpoint/doctor-portal-pre-restyle -- <RESTYLE FILES>`
> 4. `git diff --quiet checkpoint/doctor-portal-pre-restyle -- <RESTYLE FILES> && echo RESTORED`
> 5. Delete only the files in **Files created by the restyle** below (needs delete permission; ask once).
> 6. Tell her what was restored. Do NOT commit unless asked.
>
> **Never** use `git reset`, `git clean`, `git stash`, `git checkout .` or `git restore .` — the repo holds unrelated
> uncommitted work (AGENTS.md hunks, root CLAUDE.md, Roadmap, PRD workflows, ceo-discussions, valuemeds, post-order-aop,
> Claude outputs, and the untracked audit file) that must not be touched.
>
> **RESTYLE FILES** (paths relative to pm-agent root; keep this list current after every batch):
> `projects/truemeds-doctor-portal-prototype/index.html`
> `projects/truemeds-doctor-portal-prototype/styles.css`
> `projects/truemeds-doctor-portal-prototype/app.js`
> `design-system/src/components.css` `design-system/truemeds.css` `design-system/preview.html`
> `design-system/icons/icons.txt` `design-system/icons/icons.js` `design-system/RULES.md`
>
> **Files created by the restyle:** `projects/truemeds-doctor-portal-prototype/docs/layout_check.py` (layout regression check). Also `design-system/logo/truemeds-logo.svg` (same official file), `design-system/logo/truemeds-icon.svg` (icon-only, from Figma), `projects/truemeds-doctor-portal-prototype/brand/` (approved "truemeds for doctors" lockup `truemeds-for-doctors.{svg,png}` + `-preview.png`, developed with Codex; `brand.lock.json` and `check_lockup.py` lock it), `design-system/logo/logo.lock.json` + `design-system/scripts/check_logo.py` (logo lock: blue #1B69DE, green #22B573) and the logo rule 8 added to `design-system/RULES.md` (add RULES.md to the restore list).
>
> `[PROPOSED]` central design-system additions (flag to design owner): `.tm-btn--busy`, `.tm-tag--md` (12px), `.tm-snackbar`, `.tm-section-title` 16/24, 16 new Tabler icons.
>
> **LAYOUT (current, 2026-10-07) — PHONE FRAME.** Below 768px the app is the screen (window scrolls). At 768px and up it is a
> centred 9:16 phone frame (height = clamp(640px, 100vh - 48px, 800px)) with ONE scroll area (`#main-scroll`) and the header pinned.
> Bottom sheets, the Rx viewer and toasts live INSIDE the frame (they are DOM children of `#mobile-column`, which is a transform
> containing block), so they anchor to the frame bottom, never the browser window. The demo panel (>=1100px) floats beside the frame.
> Rule: `design-system/RULES.md` §7. Regression check: `python3 projects/truemeds-doctor-portal-prototype/docs/layout_check.py`.
> Earlier wordings ("720px consultation page", "centred dialogs", "430px column with window scroll") are WRONG and removed.
> **Logo:** the header uses the approved "truemeds for doctors" lockup, `projects/truemeds-doctor-portal-prototype/brand/truemeds-for-doctors.svg` (sha256 starts 51981c12; project-level, not a design-system file), via `<img>` at 147x36. It embeds the official Truemeds logo unchanged. The header no longer shows the separate "Doctor Portal" text; the canonical plain logo lives only in `design-system/logo/truemeds-logo.svg` (sha256 starts 1953a94b); the browser tab title is "Truemeds for Doctors".
>
> Docs (this handoff, audit, CLAUDE.md) are intentionally NOT rolled back.

---

## 1. What has been built (current state)

**Architecture:** the prototype is now **three files**, not one — `index.html` (structure), `styles.css` (all cosmetics), `app.js` (all logic). This is a deliberate `[USER-PROVIDED]` change from the original single-file V1 rule; see `docs/design_system.md` for why (button-style drift across the single file was the trigger). `CLAUDE.md` and `frontend_engineer.md` have been updated to match — see their diffs from this same pass.

- Central Truemeds design system (`../../design-system/truemeds.css`, `icons.js`) — restyle done 2026-10-07
- All 5 mock scenarios switchable via demo bar (mobile) / side panel (desktop)
- Valid-call gate at 50 seconds `[LOCKED, working]`
- CTA routing matrix `[LOCKED, working]` — Confirm Order / Confirm & Transfer / Confirm & Forward
- Pre-call briefing strip `#pre-call-brief` — Pilot + HA required only, two copy variants (value/non-value meds), hidden once the call ends early (bug fix this pass — briefing script used to stay visible after an early hangup)
- `#ha-attention-banner` — fully **removed from the DOM** (not just CSS-hidden as an earlier handoff stated)
- Rx overlay with dummy prescription, zoom/rotate/pan/pinch
- Desktop side panel with scenario switcher + demo webhook simulator (mirrors mobile demo bar)
- Fast-forward to 50s demo button — stuck-on-"Submitting" bug fixed (root cause: `innerHTML` replacement was destroying child spans the render function depended on)
- Bottom sheets: Hold, No Pickup, Skip HA, Schedule Callback, Disable reason, Discard changes. Medicine editing is the full-screen Prescribe screen (above); Add medicine was removed 2026-10-07
- Medicine cards: **entire card is tappable** (not just an edit icon), chevron (`›`) affordance, no separate edit button
- Sticky compact strip, patient detail block with `ⓘ` order-details expand, profile sheet with earnings/logout

### 1.1 Button / design system (HISTORY — superseded 2026-10-07 by the central design system; do not use `.btn`)

Every CTA now comes from one shared system: `class="btn btn-{size} btn-{variant}"` in `styles.css`, icons from one `ICONS` map in `app.js`. Full reference: `docs/design_system.md` — **read that file before adding any new CTA**, don't hand-roll button CSS again.

This replaced ~8 bespoke per-button CSS blocks that had drifted out of sync — the direct trigger was Schedule Callback having three different fonts/colors/icons across three placements. Do not reintroduce per-button cosmetic CSS.

### 1.2 Schedule Callback feature (new this pass)

- **Pre-gate, during live call**: quiet text link (`btn-sm btn-text`) below "End Call" — an escape hatch so a doctor doesn't have to wait for the gate to schedule instead.
- **Pre-gate, after an early hangup** (call ended before 50s): becomes a ghost button (`btn-md btn-ghost`) paired with a "Call Again" primary — this is the recovery path, see 1.3.
- **Post-gate**: compact chip (`btn-sm btn-ghost`) — paired side-by-side with Skip HA Call when both apply (label shortens to "Schedule"), full-width alone when Skip HA doesn't apply.
- **Confirming a callback is `[MOCK ASSUMPTION]` terminal** — it ends the doctor's session for that order: consultation state → `completed`, a success toast shows "Callback Scheduled — moved to callback queue," and the doctor proceeds via "Next Order." **This is not confirmed backend truth** — whether a scheduled callback should actually remove the case from this doctor's queue, or how a "callback queue" would really work, is unverified. See OQ-012.

### 1.3 Early call-end recovery flow (new this pass)

Previously: ending a call before the 50s gate reset to "assigned" with no distinct guidance. Now: consultation state tracks `DOCTOR_STATE.endedEarly`, and the idle call button becomes **"Call Again"** with the Schedule Callback ghost button appearing alongside it as an explicit second path. The closing-script briefing strip is hidden during this state (it re-appears once the doctor dials again) — this was a bug (`[FIXED]`, briefing strip used to keep showing stale script copy after the call had already ended).

This flow is a `[MOCK ASSUMPTION]` / `[RECOMMENDED]` UX pattern, not locked product truth — `project_truth.md` doesn't currently describe early call-end behavior at all. There's no retry limit implemented. See OQ-013.

### 1.4 Completed-state UI (changed this pass)

The old full-page blocking "Completed Overlay" is **gone**, replaced with a non-blocking **success toast** (`#success-toast`, `showSuccessToast(title, desc)`) anchored to the mobile column's actual position (fixes a desktop bug where the old overlay centered on the full viewport instead of the mobile column). Carries a "Next Order →" button. Used for both the normal Confirm-Order completion path and the Schedule-Callback terminal path (1.2).

---

## 2. Sections 2–4 (prior work, still accurate — condensed)

Structural rebuild (sticky header/compact strip, patient block with `ⓘ` expand, new medicine data format with M-A-N + qty + price (row shows cart qty only; price kept in data for the deferred OQ-015 detail view), edit/disable medicine sheets (add removed 2026-10-07), action zone phase1/phase2 merge, profile sheet with earnings/logout) — all complete and unchanged since the 2026-06-09 handoff. Pre-call briefing strip replacing the old post-call HA banner — complete, see 1.0 above for the one behavior fix (briefing strip now hides on early call-end).

Full original scope list preserved in git history (`c0e0ab2`, `2d2ad71`, `0a0fa4e` commits) if line-by-line detail is ever needed.

---

## 3. What must NOT be changed without explicit instruction

- `resolveCTA()` — CTA routing matrix
- `haSkipApplicable()` — Skip HA eligibility
- Valid-call gate at 50 seconds in `startCallTimer()`
- All 5 scenario IDs and their `case_type`, `ha_status`, `meds_type` fields
- Rx overlay, zoom, rotate, pan, pinch logic
- Success confirmation card (`showSuccessToast`). The black toast (`showToast`) was removed on Apurva's instruction (D-27); do not bring it back
- `switchScenario()` function structure
- Sheet overlay alignment in `openSheet()` using `getBoundingClientRect()`
- The `.btn` button system in `styles.css` and `ICONS` map in `app.js` — cosmetic changes go here, once, not per-button. See `docs/design_system.md`.

---

## 4. Design system

**Moved to `docs/design_system.md`** — that file is now the single source of truth for tokens, button sizes/variants, icons, and component patterns. Do not duplicate the token list here again; it will drift. Read `docs/design_system.md` before adding any new UI element.

Light theme is confirmed. Do not revert to dark theme.

---

## 5. Open questions status

Full detail in `docs/context/open_questions.md`.
- OQ-001 to OQ-011: still open, untouched by this pass.
- OQ-012 (new): Callback scheduling terminal behavior — `[MOCK ASSUMPTION]`, unverified against real backend.
- OQ-013 (new): Early call-end retry limit — unresolved, no cap implemented.

---

## 6. Git setup

- Remote: `git@github.com:apurvashetty-tm/truemeds-doctor-portal-prototype.git`
- Branch: `main`
- SSH key fingerprint: `SHA256:rpNSUQGp1H2ojI66wb9PTj4DiFCmVCau2MprBpJZKlU`
- Push: `git add . && git commit -m "message" && git push`
- New machine: `git clone git@github.com:apurvashetty-tm/truemeds-doctor-portal-prototype.git` + new SSH key

*(Unverified this pass — carried forward from the prior handoff as-is.)*

---

## 7. How to resume in a new session

1. Read this file (`session_handoff.md`), then `docs/context/project_truth.md`, `docs/context/open_questions.md`, `docs/design_system.md`.
2. Confirm current git state (`git status --short`) before assuming the working tree matches this handoff.
3. Continue from the "next step" below unless the user gives newer instructions.

**Next step:** No pending build work queued. Awaiting next user request — likely either (a) resolving OQ-012/OQ-013 with the user, or (b) new feature/polish requests on top of the current button-system baseline.

---

## 8. What is still NOT built

- Any multi-scenario state persistence across page reloads
- Any backend integration (intentionally out of scope for V1)
- Retry-limit logic for early call-end "Call Again" (OQ-013)
- Real callback-queue backend semantics (OQ-012)
- `?nodemo` URL param to hide demo controls for real-feel mobile testing (mentioned once by user, deferred — "this can be later")


## 2026-10-13 — Home alternatives saved; full flow review rendered

- User explicitly requested both wheel/tap availability renders saved. Exact PNGs in `ui-screens/home/`, SHA-256 verified. Alternatives for doctor testing; final control selection not locked.
- 43 new draft states and browsable image gallery: `docs/renders/2026-10-13-home-flow/index.html`. State manifest, FLOW.md and reproduction source included. Drafts are not approved renders.
- Proposed extension uses bottom sheet, adds selected duration to current deadline, and explicitly switches to restart wording if already expired. Pending requests remain protected through stop/expiry. Existing case-page Next order replacement documented in FLOW.md; clinical case UI not modified.
- Source limitation: programmatic PNGs, not browser captures or interactive prototypes. No browser file-policy workaround. Matching component HTML/RN remains necessary before complete engineering handoff.
- Validation: reviewed contact sheets; corrected stale secondary actions on ended states and loading feedback. New account/device policies remain proposals, not locked product changes. App code untouched.
- Next: Apurva reviews grouped states, tests doctor comprehension, chooses duration control; build matching interactive source before interaction testing.

## 2026-10-13 — Active Home/add sheet saved after audit

User accepted happy-flow screens2/3 and requested wheel version. Saved active Home and tap sheet byte-identical; generated/saved wheel alternative with footer pixel-identical, taller sheet. Exact new wheel visual awaits review. Existing setup files untouched and hashes verified. Setup CTA is56px lower than current Home and prescription typography differs; reported, not silently fixed. Audit in ui-screens/home/AUDIT-2026-10-13.md. Toast not approved/saved. Interactive tests and editable component source still missing.

## 2026-10-13 — Home editable source/native handoff repaired
User identified missing HTML/native linkage. Inspected actual sign-in and OTP HTML plus shared native README, tokens.ts/icons.ts. Added three Home HTML entries and shared JS/CSS, NATIVE-HANDOFF.md and home.native.ts contract. Reuses native exports; not a new CSS-only system or production RN screen. JS syntax, CSS token references, final relative paths checked. Original PNG hashes preserved. Browser visual parity and native runtime/accessibility checks remain outstanding.


## 2026-10-13 — Native UI handoff and scoped reminder correction

- User approved add-availability wheel. Approval recorded in ui-screens/home/manifest.json.
- Added actual TSX components under ui-screens/native for 12 sign-in, 12 OTP, 3 unlock and 5 Home/setup/add-time references. Shared native tokens/icons and canonical SVG used. No app dependency files changed.
- Corrected scope: setup keeps Minimum 15 minutes once; add-time sheet removes reminder. Four PNG replacements differ only in reminder region; active PNG unchanged. HTML and native copy aligned.
- Validation: strict TypeScript, duration/normalization/countdown/expiry-addition tests and Home JS syntax passed. Source audit: ui-screens/home/SOURCE-PARITY-2026-10-13.md.
- Gaps: browser local-file policy prevented visual parity review; HTML wheel remains listbox stand-in. Native font bundle, simulator/device rendering, gestures/accessibility, services and OS auth not validated. Setup CTA remains 56 points lower than active Home; no unapproved layout change made.
- Next: integrate native references in app sandbox with native fonts, compare device captures to approved PNGs, and close wheel/HTML visual parity before production handoff.


## 2026-10-13 — Wheel final; feedback consistency audit

- D-40: user selected wheel as sole availability control. Removed two tap PNGs from ui-screens/home, HTML tap states and native stepper branch; quick presets retained. Current handoff has 30 approved visual references.
- Source checks: wheel-only HTML syntax, native TypeScript, manifest/path checks. No new image render or device validation claimed.
- Saved docs/reviews/2026-10-13-feedback-consistency-audit.md. Reviewed all auth/Home source states and 16 historical Home draft states; visual spot checks explicitly listed. Consultation flow was not re-audited.
- Main findings: sign-in/OTP/native notice specs differ; field-border thickness differs; accessibility associations missing; native generic button errors lack shared ownership; native countdown enables before explicit eligibility and leading-zero normalisation differs from D-39. These remain recommendations/fixes pending review, not implemented changes to auth.
- Recommendation: two error structures (field and action/status notice), independent of before/after CTA timing; preserve D-39. Next: review representative error examples and then synchronize shared source/render/native specifications.


## 2026-10-13 — D-41 feedback rules and render policy

- Added docs/feedback-rules.md (canonical feedback, timing, toast, layout, copy ownership and QA contract), docs/feedback-state-map.md (auth/Home states and behavior combinations), and docs/renders/RENDER-README-TEMPLATE.md.
- Linked mandatory references from CLAUDE.md, render index, approved UI README and native README. Updated per-state PNG rule to representative capture policy; historical approvals retained.
- No renders, auth/UI behavior changes or shared design-system edits performed. Target shared copy registry is documented, not implemented.
- Next: migrate shared feedback/copy and repair audited source mismatches; create batch README before captures; review representative field/notice/toast examples. Initial mapping proposes up to nine captures, reusing existing proofs where sufficient; copy-only states stay in source fixtures.

## 2026-10-13 — Feedback source repair, visual review pending

- User authorized D-41 implementation. Batch README created before any capture attempt at `docs/renders/2026-10-13-feedback-review/README.md`.
- Added `ui-screens/feedback/` single copy registry, metadata, generated web/native adapters and source checker. Shared design-system CSS now has proposed four-slot OTP and neutral notice components; native Notice/Toast mirror token anatomy.
- Updated all approved sign-in and OTP HTML states plus returning unlock and Home editable references. OTP has four compact visual slots over one actual input. Home source includes representative setup/request/add failure, near-expiry and compact toast fixtures. React Native components consume same messages and correct locked/expired/leading-zero behavior.
- Passed registry build, 12 sign-in/12 OTP selector and asset checks, HTML/JS syntax, strict React Native type check and pure duration/number logic tests. Detailed audit: `docs/reviews/2026-10-13-feedback-repair-qa.md`.
- No new PNGs captured or promoted. Prior browser file-policy rejection barred local source capture and alternate capture workarounds. Existing approved PNGs are historical; changed HTML/native pixel parity, small screen/large text, native autofill and screen reader remain unverified. Proposed copy IDs marked in feedback metadata.
- Next: source-derived R01–R09 representative visual review when authorized browser capture is available. Replace only images that pass visual review; preserve copy-only siblings as fixtures. Host team must wire authoritative backend states and onActionError callbacks.

## 2026-10-13 — Feedback render review loop (3 rounds), approval pending

- README corrected: page-load smoke recorded as Pass (outside headless-Chromium check, 33 states, zero console/page errors); earlier "HTML/native copy and state mapping: Pass" marked as given before the `msg()` crash fix, now re-based on the page-load check.
- Captured R01–R09 from real HTML (`file://`, headless Chromium, playwright in scratchpad) at 390×844 @2×, 360 width and large text ×1.3. Folders: `docs/renders/2026-10-13-feedback-review/round-1..3/` (each with `metrics.json`, `codex-review.md`, `changes.md`). Round-3 is final.
- Codex (read-only) review: round 1 and 2 raised real blockers; round 3 reported BLOCKERS: none.
- Fixed in source (ui-screens/home only; no feedback copy or registry change):
  - Add-time wheel: native select replaced by centred shaded band + divider (matches approved `add-availability_wheel.png`). Shared by setup and add.
  - Add-time error: footer kept in approved position; notice slot between wheel and CTA. Error variant only: picker top 108px, adjust margins 12px.
  - Home toast raised to ~14px above Request a case.
- Rejected Codex claims: "+ Add time" missing on R08/R09 (by design: near-expiry ≤15 min only); preset corner shape (central chip component, out of feedback scope).
- Harness bugs found and fixed in scratchpad capture (360 frame width; compounding large-text scaling; metrics relative to #phone). Round-1 360/large frames superseded.
- Not promoted to `ui-screens/`. Not committed. Approved PNGs untouched. `decision_log.md` untouched.
- build-messages.mjs and check-sources.mjs: PASS after final change.
- Needs Apurva (also in batch README): (1) four-slot OTP anatomy approval; (2) add-time error-sheet spacing variant; (3) sheet CTA 4px variance vs approved (y=704 vs ≈708); (4) seven proposed copy IDs in metadata.json; (5) representatives for R08 toast / R09 request-failed; (6) preset corner treatment (central chip).
- Next exact step: Apurva reviews `round-3/*_w390.png` (and `_w360`, `_w390-large`) against `ui-screens/` approved references, decides Needs Apurva items, then approved representatives are promoted in a separate step.

## 2026-10-14 — Layout v2 loop, Step 0 partly applied, stopped on verification gate

- Loop: `docs/reviews/2026-10-14-layout-v2-loop.md`. Step 0 applied from `docs/reviews/2026-10-14-layout-v2-rules-review-copy.md`:
  - `docs/context/decision_log.md`: D-42, D-43, D-44, D-45 added; D-38 pointer line added.
  - `design-system/RULES.md`: §8 added; §5 checklist (3 lines) and §6 known gaps (2 bullets) added.
  - `design-system/src/components.css`: `.tm-text-title-lg` [PROPOSED] added; `build.py` run (truemeds.css, preview, native regenerated; logo lock OK).
  - `docs/feedback-rules.md` → v1.1 (§4 wrong-code bullet, §6 invariants). `docs/feedback-state-map.md` (OTP rows, opt-in wording removed, faster sign-in offer section).
  - `docs/context/open_questions.md`: OQ-023 added. `ui-screens/README.md`: layout-v2 and delegated-approval notes at top. `CLAUDE.md`: layout v2 line under D-41.
- **Blocked (not applied, asked Apurva):** loop Step 0.2 verification fails:
  - `--tm-content-brand` = `--tm-core-blue-500` (#266CE1, SALT). Loop expects blue-600.
  - `.tm-text-body-lg` = 16/20 in SALT (`extras.json`). RULES §8.1 L2 says 16/24.
  - `--tm-content-placeholder` does not exist; review copy uses `--tm-content-tertiary`.
  - `design-system/tokens/truemeds.json` (review says NEW) not created: build reads Core/Default/extras only.
- Not committed. Nothing promoted to `ui-screens/`. Steps 1–6 not started.

## 2026-10-14 — Layout v2 Step 0 applied (final copy)

- Applied final review copy (`docs/reviews/2026-10-14-layout-v2-rules-review-copy.md`) and loop (`…-loop.md`). Decisions: design-system folder is source of truth; brand text blue-600; placeholder grey-500; title 32/40 semibold; body-lg 16/24.
- `design-system/tokens/truemeds.json` (new), applied last by `scripts/build.py` and `scripts/build_native.py`. Buttons/surfaces stay blue-500 (SALT).
- Verified in build: `--tm-content-brand` = blue-600; `--tm-content-placeholder` = grey-500; `.tm-text-title-lg` 32/40/600; `.tm-text-body-lg` 16/24 (CSS and native `bodyLg`). Logo lock OK.
- RULES.md: opening (folder is source of truth), §8 (incl. §8.7 contrast), §5 checklist line added. `beyond-salt.md` and `design-system/README.md` updated.
- Decision log D-42–D-45 added (D-43 wording fixed); D-38 pointer. feedback-rules v1.1; state map OTP rows + offer section; OQ-023; CLAUDE.md line.
- ui-screens/README.md: layout-v2 note only; delegated-approval note removed (per Apurva).
- Not committed. Nothing promoted.

## 2026-10-14 — Layout v2 Step 1 done (coverage matrix), Step 2 not started

- `docs/renders/2026-10-14-layout-v2/README.md`: coverage matrix, 66 rows (sign-in 12, OTP 17, offer 8, unlock 7, Home 18, case 4); 36 planned own captures at 390×844 plus 360 checks where text wraps.
- Codex (read-only, one check): added unlock.cancelled / unlock.platform-retry, split Home idle-expired / manually-ended, corrected counts. Its blockers on otp.wrong-code, otp.default and home.no-cases are current-source gaps, so they are Step 2 build items, not matrix errors.
- Next exact step: Step 2 phase A. Update `ui-screens/otp/otp.html` (task header, four slots with digits visible on wrong code, keyboard open on load, resend line, consent line rules), then `ui-screens/sign-in/sign-in.html` (logo kept, inline button, title 32/40). Run `node ui-screens/feedback/check-sources.mjs`. Then Step 3 capture (Playwright installed outside the project, not yet installed).

## 2026-10-14 — Layout v2 phase A reviewed (awaiting Apurva OK before phase B)

- Built: `ui-screens/otp/otp.html` (task header, one-line "Sent to", four boxes over one input, keyboard open on load, replace-on-first-keystroke, one-line resend, consent only when Verify possible, offer card removed, five extra states added to the selector). `ui-screens/sign-in/sign-in.html` (title 32/40, 14/20 subtitle, gaps 8/16/32, sending button readable).
- Central changes (design-system, need Apurva OK): `.tm-field__helper` 14/20; `.tm-otp-slots` digits 16/24, boxes flex with 16px gap. Rebuilt; logo lock OK.
- Renders: `docs/renders/2026-10-14-layout-v2/A/` — rounds 1–3 + round-3-fix, contact sheets `contact-otp.png` and `contact-sign-in.png`, `NEEDS-APURVA.md`.
- Codex: round 3 no open blockers; rejected points in Needs Apurva. Sign-in gap fix after round 3 verified by DOM, not re-reviewed.
- Not committed. Not promoted to `ui-screens/`. Phase B waits for Apurva's OK.

## 2026-10-14 — Layout v2: phase A closed (D-46), phase B reviewed, phase C reviewed, phase D blocked

- Phase A: locked specs L1–L6 applied centrally (`design-system/src/components.css`, RULES §8 "Locked specs"), guard `ui-screens/feedback/check-locked-specs.py` (PASS: 17 OTP, 12 sign-in, 7 Home states). D-46 recorded. Final renders `A/round-4/`; Needs Apurva closed.
- Phase B: `ui-screens/faster-signin-offer/faster-signin-offer.html` (new), `ui-screens/returning-unlock/returning-unlock.html` (task header, pinned footer, pending busy, unavailable). Renders `B/round-1..3`; Needs Apurva `B/NEEDS-APURVA.md`. Codex round 3: no blockers.
- Phase C: `ui-screens/home/home.html`, `home-reference.js/css` rebuilt (19 states, pinned footer, hero gap 48, m:ss timers, 44pt targets). Five proposed + one more feedback messages in the registry. Renders `C/round-1..3`, `C/round-3-fix`. Codex round 3 blockers fixed and verified by measurement (not re-reviewed). Needs Apurva `C/NEEDS-APURVA.md`.
- Phase D: BLOCKED. `index.html` scr-home mixes the Home greeting with case sections. Need decisions: which screen is the case page, its title, and its Back target. Not started.
- Nothing committed. Nothing promoted to `ui-screens/`.


## 2026-10-14 — Final review decisions recorded (D-47–D-49); loop paused before phase D

- Apurva reviewed phases A–C with Claude (chat) and decided: L7 helper alignment, L8 balanced titles, L9 value display 32/40; no full stops on titles; no Back on the faster sign-in offer or returning unlock; neutral offer icons; unlock unavailable copy; Home clip bug fix; no time row on stop-pending; no spinner on quiet "Ending…"; Home copy. Recorded as **D-47**. Review notes: `docs/reviews/2026-10-14-final-review-ABCD.md`.
- Case page: **D-48** (Back by stage; release before the first attempted call with confirmation; blocked during the call; "Request next case" + "Back to Home" at the end; reopen into an open case; "case" wording) and **D-49** (compact blue-tinted sticky header; D-07 strip retired; D-33 plain-white rule replaced).
- Files updated (docs only, no code): decision_log.md, design-system/RULES.md (§8.5 header sizes, §8.10–12, locked L7–L9), feedback-state-map.md (offer/unlock no Back, stop-pending, new "Case page exits"), feedback-rules.md (L7, no clipping, spinner rule), open_questions.md (OQ-024 release backend, OQ-025 restore open case, OQ-026 "order" wording), CLAUDE.md, project_truth.md (leaving-a-case note), ui-screens/README.md.
- Not yet done: registry copy changes (messages.json + metadata) and all code; beyond-salt.md entries for L7–L9 and the compact header (add when built).
- **Next:** one fix pass for phases A–C (D-47) with one Codex check; then phase D **concepts only** for Apurva's review (D-49 process).

## 2026-10-14 — Final CTA labels and tracking (D-50); docs verified

- Apurva: order ID line stays ("Order 12345 · ₹1,240"); final CTAs renamed "Confirm prescription" (Cat4, Pilot HA-skipped), "Confirm & transfer", "Confirm & forward", "Skip HA call"; routing unchanged. The four paths must be distinguishable in analytics (never derived from the label). Recorded as **D-50**; OQ-026 answered (tracking method open for Engineering).
- Updated: decision_log (D-50, D-48 pointer), project_truth §4–5, open_questions OQ-026, CLAUDE.md, final review outcome, loop file phase D row.
- Not yet updated: `docs/Doctor_Portal_Developer_PRD.md` still uses the old labels (Apurva to decide); `index.html` labels change only when the case page is rebuilt after concept approval.
- **Next:** terminal runs the A–C fix pass (D-47) and phase D concepts (D-48–D-50).


## 2026-10-14 — Final pass (D-47) and case-page concepts (D-48–D-50)

- Part 1 (D-47): L7 (helper under OTP boxes, central `:has()` rule), L8 (balanced titles, central `text-wrap: balance`), L9 (`.tm-value-display`), no full stops on titles, offer and unlock have no Back, offer icons neutral grey, Home clipping fixed (minimum helper moved onto the Adjust row; scroll area checked), time remaining as value display, stop-pending has no time row, D-47 copy in `messages.json`. Guard `ui-screens/feedback/check-locked-specs.py` extended (L1–L9, titles, clipping, unlock/offer, 19 Home states): PASS. `check-sources.mjs`: PASS.
- Final renders: `docs/renders/2026-10-14-layout-v2/{A,B,C}/final/` with metrics and contact sheets. One Codex check per phase: no blockers. Batch README and NEEDS-APURVA files updated. Nothing promoted to `ui-screens/`.
- Part 2 (concepts, D-48–D-50): `docs/concepts/2026-10-14-case-page/` — concept.html, 11 states at 390 and 360 wide, contact-sheet.png, metrics.json, README.md. Codex: no blockers. `index.html` and consultation logic untouched.
- Sandbox blocked one cleanup (`rm` via shell variable) — the generated `_sheet*.html` helper files remain in the final folders and concept folder. Harmless; can be deleted by hand.
- Next: Apurva reviews the contact sheets and concept sheet, decides the open points in the concept README; then the case page build is a separate step.

## 2026-10-14 — Amendments applied; case page concept v2 (real page)

- Part 1: Home stop-pending and expired-pending subtitle "You won't get new cases." (notice unchanged). Returning unlock unavailable notice is neutral info (N1). check-locked-specs.py PASS; check-sources.mjs PASS. Changed states re-captured into `A|B|C/final/` (390 + 360) with metrics merged; B and C contact sheets refreshed.
- Part 2: `docs/concepts/2026-10-14-case-page/v2/` — concept.html is a copy of `index.html` (not edited), with the D-49 header, D-48 pieces, D-50 labels and the concept driver. 12 states × 390 and 360, `contact-sheet.png`, `metrics.json`, `README.md` with Needs Apurva. One Codex check: blockers (wording, sentence case) fixed and checked on rendered text.
- First-round README marked REJECTED. First-round files kept (no deletes).
- Open: Apurva's decisions in `v2/README.md` (Needs Apurva items 1–7). Case page build not started; index.html unchanged.
- Sandbox blocked one cleanup (shell-variable rm); `_sheet.html` helper files remain in final and concept folders.

## 2026-10-14 — Phase C wheel restored (D-40), expired-pending copy; case page v2 round 2

- Phase C: approved wheel restored in `ui-screens/home/home-reference.js/css` (one brand-subtle band across both columns with a divider, large brand-blue selected values, grey neighbours, no grey column boxes; tokens only). Used in setup, setup failed, idle expired, manually ended, Add availability (adding, add failed). "Minimum 15 minutes" stays visible on the Adjust row. expired-pending notice: "Your last request is still active." (registry + build).
- Guard `check-locked-specs.py` extended: wheel band and selected value match the tokens; no grey column boxes. Guard PASS; check-sources PASS.
- Re-captured the 9 affected Home states into `C/final/` (390 + 360), metrics merged, `contact-home.png` refreshed. One Codex check on the wheel states: no blockers.
- Case page v2 round 2 (`docs/concepts/2026-10-14-case-page/v2/`): two-line header at fixed 100 px; content row with Order details as one tap target and View Rx on the right; closed cards at the top of the content titled by path ("Prescription confirmed" / "Transferred to HA" / "Forwarded to HA"); pinned exits stacked (Request next case over Back to Home), availability-ended shows only Back to Home; missed-call sheet in sentence case; the scrolled render verified to differ from top. 14 states × 390 and 360, `contact-sheet.png`, `metrics.json`, README with Needs Apurva (6 items). One Codex check: no blockers.
- index.html unchanged; nothing promoted to ui-screens/; no git; no deletes.

## 2026-10-14 — Phase D full concept render (v2/full), for one review — not built

- Design system: success tags use `--tm-content-success-strong` (green-700, 6.7:1); fixes the "Prescribed" tag. Added to `tokens/truemeds.json` and `components.css`; rebuilt.
- Part 1 earlier this round: wheel restored to the approved look (guard checks it), expired-pending copy, Home C/final re-captured, contact-home refreshed, one Codex check (no blockers).
- Phase D: `docs/concepts/2026-10-14-case-page/v2/` — concept.html (copy of index.html; index.html and app.js untouched) with the full matrix (groups A–E, 34 states × 390/360, 68 renders), `full/metrics.json`, group sheets `full/contact-A-A-case-page.png`, `contact-B-B-call.png`, `contact-C-C-sheets.png`, `contact-D-D-prescribe.png`, `contact-E-E-end-of-case.png`. Codex: round 1 nine batches, round 2 two batches (cap 2); round 1 blockers fixed; round 2 one blocker fixed and DOM-verified. Coverage matrix and 13 Needs Apurva items in `v2/README.md`.
- Not reachable / not in page: HA transfer banner is desktop-only (side panel); transfer-failed alert has no page path; no on-screen keyboard in the page (focus states only).
- Stopped for Apurva's review. Nothing built into index.html; nothing promoted to ui-screens/; no git; no deletes (sandbox blocked one shell-variable cleanup; `_sheet*.html` helper files remain in full/ and v2/).

## 2026-10-14 — Phase D review decisions applied (D-51), concept v2 round 3

- Concept only (`docs/concepts/2026-10-14-case-page/v2/`): bar order (primary on top, secondaries below in one row, 44 px); closed case has no header Back, content muted and read-only (no chevrons, nothing tappable), card and bar live; Prescribe white header (proposal rejected), Duration label gap 24; "On prescription" band normal colour in every state; HA banner neutral above medicines on Pilot HA-required; patient unavailable is an end card (neutral icon, no sheet); callback card "Callback today at 3:00 PM"; no blue sheet outline, no Calling glow; Order details labels sentence case.
- Design system: `.tm-band--brand` (AA pair) added to `components.css`, rebuilt.
- 68 renders in `v2/full/` (390 + 360), five group sheets refreshed, `metrics.json`. One Codex check: two blockers, both fixed and checked in the DOM.
- `v2/README.md` updated: resolved Needs Apurva items removed; open: transfer-failed spec, keyboard states on device, desktop side panel.
- index.html and app.js unchanged; nothing promoted; no git; no deletes (the earlier `d-header-proposal_*` renders are superseded by `d-header-white_*`, not deleted).

## 2026-10-14 — Phase D reviewed from concept.html (D-51 addendum), three rounds

- Decision log: D-51 addendum — concepts approved; phase D rendered from `docs/concepts/2026-10-14-case-page/v2/concept.html`; `index.html` untouched and to be rebuilt fresh after A–D approval (keeping the existing logic).
- concept.html changes: End call full-width destructive on top, Schedule callback below; HA notice copy by meds type; Rx hint as its own row; closed fields read-only; Duration gap 8 px; injection heading "Dose"; bar focus rule restored; 24 px side margins (case, Prescribe, sheets); closed View Rx and Order details muted; releasing button full opacity, close and stay disabled while releasing; closed endings use "Medicines".
- Design system: destructive outline now `--tm-border-error-strong` (WCAG 1.4.11); rebuilt; checks PASS.
- Renders: `docs/renders/2026-10-14-layout-v2/D/round-1..3` (review rounds) and `D/final/` (68 renders, metrics, five contact sheets: contact-case-page, contact-call, contact-sheets, contact-prescribe, contact-end-of-case). Codex: nine batches per round, read-only; round 3 (cap) had one blocker, the mock-data alignment of the Rx and order dates, raised as Needs Apurva.
- Coverage matrix and Reviewed status: `docs/renders/2026-10-14-layout-v2/README.md` (section Phase D). Open decisions: `D/NEEDS-APURVA.md` (8 items).
- Nothing committed; nothing promoted to ui-screens/; index.html and app.js unchanged; no deletes (sandbox blocked one shell-variable cleanup; `_sheet-*.html` helper files remain in D/final/).

## 2026-10-15 — Design system review adopted (D-52)

- Central (`design-system/`): RULES.md §2.6, §2.8 (brand hex fixed), §3 table, §5 checklist, §8.5 (edit-screen and viewer headers, compact header with hidden Back), §8.6 (48px tap targets), new **§9 Components and states**; `beyond-salt.md` lists each rule with its implementation status (**pending** in `src/components.css`).
- Project: decision_log **D-52** (doctor-portal specifics, D-27 adjusted for dark toasts, D-51 HA notice dropped, phase D audit fixes, missing states); feedback-rules.md (toast spec and use); feedback-state-map.md (new "states still to design" table); CLAUDE.md pointer.
- Review copy: `docs/reviews/2026-10-15-design-system-review.md`.
- Not done yet: CSS implementation of §9, re-check of A–D, rendering of the missing D states. A–C promotion paused; A–D promote together after Apurva's approval. Nothing committed.
- **Update (same night): central implementation done by Claude.** `design-system/src/components.css` implements RULES §8.5, §8.6 and §9 (roles incl. `.tm-btn--call-end`, tertiary/ghost → quiet, 48px targets, `.tm-chip-group` / `.tm-chip-grid`, `.tm-row--readonly`, `.tm-tag--neutral` / `--fixed`, `.tm-status-card`, sheet template `.tm-sheet__*` + `.tm-option`, dark 14/20 toast, `.tm-btn-pair`, actionbar stacking, `.tm-header-edit`, `.tm-header-viewer`, focus ring, reduced motion). Rebuilt `truemeds.css` + `native/`; `preview.html` shows every role; renders in `design-system/build/preview-2026-10-15/`; contrast all AA. Truemeds Design System artifact republished (v5). Artifact build output now at `design-system/build/artifact-2026-10-15b/` (old `build/artifact/` and `build/artifact-2026-10-15/` are stale; deletes were blocked).
- **Effect on screens:** these central changes also change A–D screens (button roles, 48px heights, actionbar margins, toast). The A–D pass must re-render and run `check-locked-specs.py` / `check-sources.mjs` (could not run from this session: no Playwright here, and the mount layout breaks relative paths).

## 2026-10-16 — App logic draft and calling model
- `ui-screens/app-logic.md` drafted (not committed, not approved): every rule from the old prototype, checked against project_truth and D-01–D-55. Flags 2, 3, 5, 6 answered by Apurva.
- Calling: first release = Knowlarity click-to-call (doctor ends the call on the phone); VoIP later (OQ-027). Calling screens to be redesigned in a new thread, then the from-scratch rebuild (one prototype, demo switch between the two calling modes).

## 2026-10-16 — Documentation sweep
- Archived (moved, not deleted): the four role files → `docs/_superseded/roles-2026-06/` (pointer: `docs/roles/README.md`); `design_system.md` and the two August PRD copies → `docs/_superseded/docs-2026-08/`.
- `CLAUDE.md`: read-list, priority order and core rules updated for D-56 (rebuild from scratch; old prototype frozen); calling model added to "ask first".
- Developer PRD marked partly out of date; state map, concept and proposal statuses brought up to date.
- Qty clarified (Apurva, 2026-10-16): no Qty on the Prescribe screen; Qty shown read-only on the case page rows (D-54).
- Prepared for Apurva: `docs/reviews/2026-10-16-project-truth-review-copy.md` (proposed changes to the locked project_truth.md — not applied).

## 2026-10-16 — NEXT: plan agreed with Apurva (start here in the new thread)
1. **New thread: click-to-call screens** (D-56, OQ-027, `ui-screens/app-logic.md` §5a).
   - Agree the flow in words first: calling your phone ("answer the incoming call") · you didn't answer · connecting to the patient · patient didn't pick up / didn't connect (exist) · on call (timer + script, Callback, **no End call**) · call ended before 50 s · 50 s passed (final buttons) · returning to the app from the phone's call screen. Apurva approves states and copy → record as the next free D-number (D-57 was used for the project_truth rewrite).
   - Checklist first: existing design-system components only, 360 and 390, standards checklist, only the call states change.
   - Concept renders of the changed states only, side by side with today's approved ones; review one by one; full-size audit per decision.
   - On approval: pictures into `ui-screens/case/`; update `app-logic.md`, `docs/feedback-state-map.md`, `ui-screens/feedback/messages.json`; commit to `doctor-portal/sign-in`.
   - Out of scope there: in-app (VoIP) screens (parked), the docs rewrite, the rebuild. Knowlarity "leg 1 not connected = doctor didn't answer" is an assumption until confirmed.
2. **Then: one clean documentation rewrite around `ui-screens/`** (Apurva agreed 2026-10-16). Final set: `ui-screens/` + README · `app-logic.md` · `project_truth.md` rewritten short (fold in `docs/reviews/2026-10-16-project-truth-review-copy.md`; Apurva approves) · `messages.json` + `feedback-state-map.md` · `decision_log.md` (kept as is, append only) · `open_questions.md` (open items only) · `CLAUDE.md` (short) · `session_handoff.md` (fresh; this log archived). Everything else → `docs/_superseded/`.
3. **Then: rebuild from scratch** (D-56): rebuild checklist → build (one file per screen, one case state, mock data/calling separate with a Phone/VoIP demo switch, design-system only, text from messages.json) → photo comparison with `ui-screens/` → audit → Apurva approves.
- Git: commit only this project's paths, on `doctor-portal/sign-in` (see `AGENTS.md` → Git safety). Not merged to `main` yet; Netlify (main) still shows the old prototype.

---

### 2026-10-16 — project_truth.md rewritten (v2.0), D-57
- Apurva vetted and approved a one-page `project_truth.md`: what we're building, who uses it (freelance doctors), the doctor's day, current rules, calling (click-to-call), where detail lives. "Later" line: earnings (Wallet in Profile), pushed cases, in-app calling.
- D-57 logged: rewrite + transfer/forward meaning (transfer = handed to HA on the same call; forward = HA calls back; failed transfer → forward). OQ-007 answered. Transfer-failed screen still open.
- `docs/reviews/2026-10-16-project-truth-review-copy.md` superseded by the rewrite. The planned docs rewrite no longer needs to redo project_truth.
- Still to confirm by Apurva: the 12,000 orders / 300 doctors figures and their period.

---

### 2026-10-16 — Git: one `main` (no project branch any more)
- The doctor portal now lives on `main`; branch `doctor-portal/sign-in` was merged and deleted (backup tag `backup/pre-trunk/doctor-portal/sign-in`). The pm-agent folder stays on `main`.
- Publish with `scripts/publish.sh -m "message" <paths>` from the pm-agent folder. A commit check refuses commits touching two projects. Rules: repo `AGENTS.md` → Git safety ("One main, projects in folders", "Working in parallel").
- Netlify rebuilds this site only when this folder, `design-system/` or `netlify.toml` changes. Merged changes to the live files go live — build the rebuild in a new folder and switch only when Apurva approves.

### 2026-10-16 (later) — Git: project branch and folder
- Final model (supersedes the "lives on main" note above): this project lives on branch `project/truemeds-doctor-portal-prototype`, folder `pm-agent/.work/truemeds-doctor-portal-prototype` (`scripts/start-project.sh truemeds-doctor-portal-prototype`). Publish with `scripts/publish.sh`; changes reach `main` (and the live Netlify demo) only through a pull request Apurva merges.
- Next: check OQ-008 to OQ-010 (case type, Value Meds, HA rules) against tm-chotu v0.4.3 `tm-chotu-rx-cadence`; then the click-to-call screens thread.

---

### 2026-10-19 — Click-to-call: flow agreed (D-58); records written, not published
- Agreed with Apurva in words: 18 calling states, triggers and actions — state table in `ui-screens/app-logic.md` §5 (§4 stages and §7 updated; §5a folded in). D-58 logged. OQ-001/009/010/013 answered or partly; OQ-024 (Release) not decided; OQ-027 updated; OQ-030 (live call events, reconciliation, vendor mapping) and OQ-031 (mobile data during calls) added. `feedback-state-map.md` points to the table.
- 15 of 18 states reuse approved screens with copy changes; **3 new layouts**: (1) On call, other cases — bar = "On call…" busy, static phone icon; (2) On call, transfer — notice + Callback, no End call; (3) Ended early / Result not received — Call again, then Callback · Unavailable side by side.
- **Next:** (a) pass/fail checklist for the 3 layouts → Apurva OK; (b) Claude renders first versions of the 3 layouts into `docs/renders/2026-10-19-calling/`; (c) copy into `ui-screens/feedback/messages.json`; (d) terminal loop renders all 18 states at 360/390 and runs the checks; (e) Apurva approves → promote to `ui-screens/case/`.
- Git: work in `.work/truemeds-doctor-portal-prototype` on `project/truemeds-doctor-portal-prototype`; publish with `scripts/publish.sh`; `main` only via a PR Apurva merges.

### 2026-10-22 — Open questions round with Apurva (D-59)
- Answered: OQ-004/005/006/008/009/011; closed by earlier decisions: OQ-002/003/012. `app-logic.md` §3 (Source line replaces Flag 1), §6 Skip HA, §8 Disable, §9 Notes updated. OQ-029 (volume figures) left open — not needed now.
- Still unpublished (D-58 + D-59 records). Next: checklist for the 3 calling layouts → renders.

### 2026-10-23 — Simplified call flow (D-58 point 14, temporarily approved)
- During the call: busy "Calling {name}…" for the whole call; transfer button only after the backend confirms the call is valid; app reflects call status within ~5 s (Engineering picks polling/push, OQ-030). Ozonetel reference moved to `reference/telephony/`.
- Renders so far: `docs/renders/2026-10-22-calling/round-1/` (layouts, transfer bar before/at 50 s). Layout 3 still to re-render with the approved red-outline Unavailable.
- To confirm with Apurva: Callback during the call for all cases; script visible from the tap; partner for Cat4 / Non-Value Meds. Then: storyboard of all states → terminal loop.
- `.stage-tmp/` in the work folder is a temporary render bundle — never publish it.

### 2026-10-24 — Pilot final button: A target, B fallback (D-58 point 15)
- A (HA reserved at call start): one button labelled by route; B (HA checked at the tap): generic Confirm prescription. Closed card holds the line for the patient; failed transfer in amber ([PROPOSED] status-card warning). OQ-032 (HA reservation/allocation) added.
- Next: render the full storyboard of all calling states (target A), then the terminal loop at 360/390.

### 2026-10-24 — State 7 agreed (D-58 point 20); open before final render
- OQ-033 (Ops review for calls without a record) — lock with Ops before go-live.
- OQ-034 (one icon rule for buttons) — decide before the terminal's final render.
- Then: scripts → 50-second rule across dropped calls → final render → terminal brief.

### 2026-10-25 — Calling flow complete; handed to the terminal
- Decisions D-58 points 14–23 (polling, state 7, Release, scripts, icon rule, cumulative talk time, final review fixes). State table final in `ui-screens/app-logic.md` §5 (20 states + 3 fallback-B screens, state 16 in three variants).
- Pre-check render by the main thread: `docs/renders/2026-10-22-calling/storyboard-final-draft.png`. Next: terminal runs `docs/renders/2026-10-22-calling/TERMINAL-BRIEF.md` → `round-4/REPORT.md` → Apurva reviews → main thread records, promotes to `ui-screens/case/`, publishes.
- Open: OQ-030 (Engineering: polling interval, max call length, result wait, who-ended-the-call), OQ-032 (HA reservation), OQ-033 (Ops review queue), late record under 50 s on a submitted case (separate discussion). After the render: PRD outline (page by page, JTBD, use cases, screenshots).

### 2026-10-25 — Round-4 review answered (D-58 point 24)
- Rebuild checklist items (from round 4): all button labels through `MSG()`; after-confirm and closed states render View Rx, medicine rows and notes read-only (old `app.js` doesn't).
- Next: terminal round 5 (recipe + fixture fixes below), then Apurva's approval, promotion, publish.

## 2026-10-25 · D-62 tinted outcome cards
- Design system: `.tm-status-card--success` (green-50 + green-100 border), `--neutral` (grey-100), `--warning` (amber) [PROPOSED]; RULES §9.3, beyond-salt.md; build.py run.
- Calling working copy uses them: 9 and 7f neutral; 10a, 10b, 14, g3b success; 15 warning. 7b question shown as plain text (no box). Review sheet: `docs/renders/2026-10-22-calling/d62-tinted-cards.png`.
- Approved `e-*` closed screens still white — re-render in the full screen pass. No overlay on closed cases → rebuild item (read-only, muted).
- Next: Apurva's final approval of the calling storyboard → promote into `ui-screens/case/`.

## 2026-10-25 (eve) · C5 / T3 locked, D-63, backlog
- One-screen experiment (`docs/renders/2026-10-25-card-tray-experiment/`): Apurva chose **C5** (tint + tone edge, no shadow; neutral grey-100 fill) and **T3** (action bar hairline + upward shadow). Recorded under D-62; design system updated and rebuilt.
- **D-63:** Request next case on 15 and B3 checks the call has ended; new copy `call.endCallFirst`; app-logic row 15b.
- **New `docs/context/backlog.md`** — the single list of agreed-but-not-applied work, in working order. Start there next session.

## 2026-10-26 → 10-29 · Final screens, promotion in progress
- **Decisions D-64 → D-71** (all in `decision_log.md`): round-7 answers + 8c Confirm blocked + screen-lock fallback (D-64); messages don't repeat buttons (D-65); entry-pass answers (D-66); **page margin 16 everywhere** (D-67, design team standard); keep "Confirm prescription", 7f = "Waiting for the call record", disabled-medicine state (D-68); final-audit answers, Profile ported + faster sign-in toggle, bottom tabs later (D-69); **Profile is a page**, Skip HA wording, sheets over new calling screens (D-70); promotion answers — one case page, calling markup wins (D-71).
- **Design system:** status cards C5 (tint + tone edge, no shadow), action bar 16 all sides + hairline + upward shadow, `--tm-space-page` 16.
- **Renders:** calling `docs/renders/2026-10-22-calling/` (storyboard 31 states); entry/Home/case `docs/renders/2026-10-26-entry-ds-pass/src` + `2026-10-26-margin-16/round-1` (review page `REVIEW.html`); final audit `2026-10-27-final-audit/`; fix rounds `2026-10-27-fix-round/round-1,2`.
- **Now:** terminal is running the promotion (`docs/renders/2026-10-28-promotion/TERMINAL-BRIEF.md` + D-71 answers). Its `candidate/` folder is work in progress — don't publish it until the report is in.
- **Next:** check the promotion report (pixel compare, guards 0 failures) → mark frozen in the decision log → publish → open a new PR (PR #15 already merged) → Apurva merges. Then backlog §3 rebuild items, §4 engineering/ops questions, §4b next design round, §5 PRD.


## 2026-10-31 · Screens frozen (D-78); this thread and the render terminal retired
- **Done since 29 Oct:** status line for long waits (D-74); affordance audit + fixes, Unavailable reason sheet (D-75); View Rx same everywhere (D-76); six stale case states rebuilt from the calling helpers; guards now check all 144 states (0 failures); 7b answers "Still talking" / "Call ended", back-blocked toast, "order" wording (D-77); **screens and app logic approved and frozen (D-78)**; PR #16.
- **Central files updated:** design system (status line, question notice, compact header on the 16 edge, page margin token; `beyond-salt.md`, `RULES.md`), project `CLAUDE.md` current state, `project_truth.md` §4–§5.
- **Review aids:** `ui-screens/REVIEW.html` (all screens), `docs/renders/2026-10-26-margin-16/WALKTHROUGH.html` + `calling-flow.png` (calling walkthrough — note: Apurva found misses in this page; to review).
- **Next, in new threads:**
  1. **Logic review** — Apurva's list of misses from the walkthrough page → sort into drawing error vs real logic gap → she decides → fix `app-logic.md` in one pass → regenerate the flow diagram. Do this before building.
  2. **Prototype rebuild** — the other chat's build plan (`docs/proposals/2026-10-29-prototype-build-plan.md`) and checklist (`docs/reviews/2026-10-29-rebuild-checklist.md`) await her answers on P1–P8; app-logic §4 Release point there is already fixed.
  3. Token inspector → PRD (open questions with polling as the assumption).
- **Open for Apurva:** backlog 4c (live site exposes `docs/`).
- **Done (2026-10-31):** republished the **Truemeds Design System** Claude artifact (public link) to match the final system: patched 21 `project/` files (tokens.json, components/bundle.css, icons.js, RULES.md, beyond-salt.md; README + preview for Button, StatusCard, Notice, AppBar, ActionBar, BottomSheet, Toast and the new StatusLine), then the index `lastChange`. Live version 1793448055-b0e4. Source: `design-system/scripts/build_artifact.py`.


## 2026-10-31 (eve) · Logic-review fixes, D-79, new order of work
- **Done:** `app-logic.md` contradictions fixed (§4 stage table, §5 Dependency, §6 failed transfer, §7 Unavailable reason sheet) and §11 test numbers added; `feedback-state-map.md` offer rows aligned; rebuild checklist row 7b.3 aligned; **D-79** recorded (P3 review link / `?demo=1`, P8 retire old link, new order of work, PRD + prototype engineering spec + test cases).
- **Now:** five-lens audit of the frozen screens by a separate agent — findings in `docs/reviews/2026-10-31-screen-audit/`.
- **Next:** Apurva sorts audit findings → storyboard review starting with the entry screens (backlog §2e). Calling walkthrough misses come in the calling journey.

## 2026-11-01 · Screen audit done; Part A decided (D-80)
- **Done:** five-lens audit (`docs/reviews/2026-10-31-screen-audit/`, 73 findings); PR #19 merged. **D-80:** Release only before the call (backend guard), Release ≠ Hold, SOS daily total, empty cases to Ops (OQ-035). Changes are applied with their pictures in the journey passes (backlog §2f).
- **Next:** Apurva's answer on Part B (accept as a batch?) → storyboard review, entry journey first (sign-in, OTP, faster sign-in), with Part B entry bugs and Part C entry decisions.

## 2026-11-01 (late) · Part B decided (D-81)
- **Done:** all 24 Part B bugs agreed group by group + new keyboard rule (D-81, backlog §2g); review pictures in `docs/reviews/2026-10-31-screen-audit/b-group*.png`.
- **Next:** fix round on the frozen screens for D-80 + D-81 (only affected pictures + new states), against a fix-round checklist (to draft and agree first) → then storyboard review, entry first.

## 2026-11-02 (morning) · Fix round Rounds 2–4; thread handover
- **Fix round** (`docs/renders/2026-11-01-fix-round/`): Rounds 1–3 done, 0 failures (D-80 + D-81 fixes; button icons by button size 56 → 20, 48 → 16, icon-only → 20; Profile ₹20 per prescription). **Round 4 running in the terminal** (brief "Round 4" items 0–11: action bar on Home / offer / unlock, notice band in the bar, OTP terms centred, consistency-audit fixes `CONSISTENCY-AUDIT.md`, small-phone guard, regression gate G7 against all standards and final decisions). Terminal stops after its report; no polling. Nothing committed since PR #21.
- **Do not edit while Round 4 runs:** `ui-screens/**`, `app-logic.md`, `feedback-state-map.md`, `design-system/**`, `messages.json` — the terminal is changing them.
- **Next:** main thread verifies Round 4 → Apurva approves → record D-82 (backlog §2f–§2h + today's icon / earnings / design-system decisions), freeze, commit, PR, merge → republish the Design System artifact + native hand-off notes (backlog). Then storyboard review (Part C) and the **calling walkthrough misses** (new thread): decisions only, recorded in a review file; applied to app-logic and pictures in one final render after Round 4 is merged.

## 2026-11-02 (later) · Round 4 integration (lane D) — report in fix-round folder
- **Done:** Round 4 rendered (`docs/renders/2026-11-01-fix-round/after-r4/`, 290 pictures), promoted to `ui-screens/`, sheets / REVIEW / storyboard rebuilt, `before-after-r4/` built; small-phone pass at 360×640 added to the locked-specs guard (145 states, 0 failures); small-phone renders in `small-phone/` (39, not promoted). Fixes found while integrating: offer / unlock bars out of the scroll; Home setup `.picker` not closed (bar was inside the scroll); `syncCaseActionBar` undefined (mobile scroll end under the bar).
- **Open (report item 5d):** B-07 header / Rx-viewer icon and title positions not applied.
- **Needs Apurva:** REPORT.md NEEDS-APURVA 1–10 (injection heading "Dose" vs "Dose (units)"; OTP notice pushes Verify down 28–36 px; small-phone scroll cue; sign-in logo 166; decision-log entries for D-66 E, the Home setup bar and the offer / unlock scroll).
- **No commits.** Decision log, backlog, open questions and project truth not edited.


## 2026-11-03 (night) · Calling walkthrough review done (paths A–F); nothing committed
- **Done:** Apurva's calling-walkthrough misses reviewed path by path; all decisions agreed and recorded in `docs/reviews/2026-11-02-calling-walkthrough/README.md` (CW-A1…F3, with an apply list per path and one summary at the end). Backlog §2i has a line per path. Key: Callback only on 6 / 7d; **Fallback B ships first, A later (CW-F1)**; unproven confirms go back through hold and retry, nothing to Ops (CW-D3/D4, F2); 15 / B3 show buttons only after the hang-up, 15b retired (CW-E3).
- **Not done on purpose:** no edits to app-logic / ui-screens / messages / state map / design system (fix round still running — Round 6); **nothing committed** (publishing now would merge main into the folder Round 6 is working in; `backlog.md` also holds the fix round's uncommitted edits). `walkthrough-reference.html` (6 MB, stale pictures) is a viewing aid — don't commit it.
- **Next:** (1) draft `TERMINAL-BRIEF.md` + pass/fail `CHECKLIST.md` for the final round (apply CW decisions, only the touched screens) → Apurva approves; (2) after Round 6 is merged, she pastes "Run <brief>" in the terminal (brief stops if Round 6 isn't merged); (3) main thread verifies against the checklist, records the CW decisions in the decision log (terminal never writes it), separate-agent audit at 360/390, then one commit + PR (review folder + backlog lines + the round's files).

## 2026-11-03 · Fix round closed (D-82); screens frozen again
- **Done:** fix round Rounds 1–6 accepted (`docs/renders/2026-11-01-fix-round/REPORT.md`); **D-82** recorded; `CLAUDE.md` current state updated (frozen at D-82, 145 states). Guards incl. the permanent 360×640 small-phone pass: 0 failures. Committed and merged (PR below).
- **Next:** (1) republish the Design System artifact + React Native hand-off notes (backlog §2j); (2) calling walkthrough misses (separate thread, decisions in `docs/reviews/2026-11-02-calling-walkthrough/`); (3) storyboard review (Part C); then PRD / engineering spec / test cases and the prototype rebuild (D-79). Render only what is new.

## 2026-11-03 (late night) · D-83 recorded; calling round ready to run
- **Done:** the calling-walkthrough thread is closed (Apurva stopped working there); this thread owns the work. Restored path F + the summary in the review README (the other thread's write never reached the file). **D-83** recorded (CW-A1…F3). OQ-033 closed. Knowledge note `knowledge/context/doctor-portal-calling.md`. Audited the calling-round checklist: K1 now includes `a-back-blocked`; added **K12** (new B1 before-the-gate state `g0-calling-pilot`, since B is the launch flow) and **K13** (greyed busy row = Skip HA only on t13 / g2); T0 header to D-83; T7 adds the calling flow diagram; CW-F3 copy settled (unchanged). Brief: one round, report, stop — no polling.
- **Next:** Apurva pastes the calling-round prompt in the terminal → main thread checks `REPORT.md` and pictures against `CHECKLIST.md` → fix rounds if needed → commit + PR → then the Design System artifact republish and React Native notes in one go.

## 2026-11-03 (morning) · Calling round done (D-83 applied); copy audit next
- **Done:** terminal calling round, 1 round + MAIN-CHECK 1 (script hidden after the hang-up on 15 / B3, new key `call.forwardedAfterHangup`; t05 on the Pilot fixture; 15b mention removed). 149 states, guards 0, independent check 0. Report: `docs/renders/2026-11-03-calling-round/REPORT.md`. Committed and merged.
- **Apurva (07:14):** empty-case screen stays as it is (medicines card with title only is fine). Agreed two copy fixes: `callback.notReached` → "Couldn’t schedule the callback. The patient wasn’t reached."; `case.noMedicines` → "No medicines on this order. Our Ops team will check it." — **not applied yet**, folded into the copy audit round.
- **Next:** (1) write a copy standard ("Copy rules" in `docs/feedback-rules.md`) → Apurva approves; (2) audit every piece of text in the app against it (messages, button labels, titles, sheet text, scripts) → one decisions list; (3) one terminal round applies all copy changes + the two above; (4) Design System artifact republish + React Native notes.

## 2026-11-03 (08:05) · Copy rules v2 approved (D-84); copy audit running
- **Done:** copy rules drafted, researched (Atlassian, Polaris, Apple, Material), critiqued by Codex (`codex-report.md`), v2 approved → `docs/reviews/2026-11-03-copy-audit/COPY-RULES.md`; pointer in feedback-rules §11; D-84 recorded.
- **D-84:** audit only — fails + fixes logged in `COPY-AUDIT.md`, decided by Apurva, attached to the PRD as the copy annex, applied in the prototype build. Frozen pictures not re-rendered for copy; annex wins.
- **Next:** terminal runs `AUDIT-BRIEF.md` → main thread reviews `COPY-AUDIT.md` → Apurva decides → commit → DS artifact + native notes.

## 2026-11-03 (12:50) · Copy round done; D-85; screens frozen again
- **Done:** copy rules v2.1 (D-84), audit run 2, all copy fixes applied and re-rendered (main round + MAIN-CHECK 1 + 2): no "unavailable" wording to patient or doctor on 15 / B3, after-hang-up and t09 cards title only, 17 = note "…End the call when you’re done." + "Getting call result…" then confirm on the result (D-85). Copy checks now part of `check-sources.mjs`. 149 states, guards 0. Committed and merged.
- **Next:** (1) republish the Design System artifact + React Native hand-off notes (backlog); (2) prototype build in the readiness thread (`docs/proposals/2026-11-03-prototype-build-readiness.md`; open there: A-only screens in the first build, Non-Value Meds in B).

## 2026-11-03 (13:00) · Design System republished; native status note
- **Done:** Truemeds Design System artifact republished with D-82–D-85 (version 1793690601-476a; lastChange note set). Component guide text updated in `design-system/scripts/build_artifact.py`. React Native: `ui-screens/native/NATIVE-STATUS.md` (gap list since 2026-10-15; the full refresh comes from the built prototype) with "out of date" banners on the native README and the Home hand-off.
- **Apurva:** build starts with Fallback B (A-only screens later). Prototype build continues in the readiness thread.

## 2026-11-03 (afternoon) · Calling-flow page for Engineering — published
- **Done:** readiness checklist `docs/proposals/2026-11-03-prototype-build-readiness.md`; Pilot flow charts (B final, A later) in `docs/reviews/2026-11-03-pilot-flow-decision/`; Apurva fixed B as the one Pilot flow (Non-Value Meds go through the HA check). **Calling-flow page** `calling-flow/` — Overview (approved block diagram, `docs/reviews/2026-11-03-calling-flow-site/calling-flow-blocks.png`) + Screens tab, click any box for its logic; content only in `calling-flow/data.js`; checklist + results `docs/reviews/2026-11-03-calling-flow-site/CHECKLIST.md`; independent check done, findings fixed.
- **Final audit (13:40):** data.js re-checked against app-logic §4–§7 and D-80–D-86 — no drift (D-86 is visual only). Two stale lines found **inside app-logic** (backlog §2j). Apurva approved the page's look; committed + PR with `[deploy]` → live at `doctor-portal-prototype.netlify.app/calling-flow/` once she merges.
- **Next:** plan + checklist v3 for the prototype build (Fallback B first, A-only screens later — decided).

## 2026-11-03 (14:50) · D-86 bar notice centred
- **Done:** the notice band inside the action bar is centred (D-86); other notices stay left. 46 pictures re-rendered (28 states with a band), guards 0, rest pixel-identical. Design System artifact republished with it. Note: `t06-ended-early` is state 6 "Call too short" (historic id), not a mismatch.

## 2026-11-03 (evening) · Calling-flow page final; next = prototype build (new thread)
- **Done:** calling-flow page finished — happy path per case type (Cat4 / HA skipped → 10a, Pilot → 14), primary (filled blue) vs secondary (white) boxes, numbered step-through with Previous / Next; checklist line U6. Merged to main (deploy only when Apurva asks — the live page may still show the earlier version).
- **Not ours, left uncommitted in the folder:** another session's D-86 work (design-system centring, re-rendered pictures, decision log D-86).
- **Next (new thread):** prototype build. Read `docs/proposals/2026-11-03-prototype-build-readiness.md` **§11 first** (answers so far + still-open Q1, Q3–Q5), then write build plan + rebuild checklist **v3** (Fallback B first, A later), get them approved, then step 0.
- **Staleness sweep (20:55):** CLAUDE.md current state (149 states, D-83–D-87, next = build), D-87 recorded (B is the one Pilot flow; A-only later; calling-flow page), app-logic §4 / §5 stale lines fixed and §6 / §11 given the launch (B) flow above the version-A tables, backlog §2l, v2 build plan / checklist marked "to be replaced by v3", knowledge note `knowledge/context/doctor-portal-calling.md` updated.

## 2026-11-05 · Readiness answered (D-88); build plan + rebuild checklist v3 drafted
- **Done:** Q1 / Q3 / Q4 / Q5 answered and recorded as D-88 (Part C closed; v3 now, shell first; deploy on request; Help / bell blank placeholder; icon on white). Wrote `docs/proposals/2026-11-05-prototype-build-plan-v3.md` and `docs/reviews/2026-11-05-rebuild-checklist-v3.md` (Fallback B first, A as step 9, calling rows of the state map generated from `calling-flow/data.js`). v2 files marked superseded; backlog Part C ticked; readiness §11 updated.
- **Next:** Apurva approves plan + checklist v3 (§8 P1–P5) → step 0 (shell). Nothing built yet.
- **Review (23:40):** Claude Code + Codex reviewed plan / checklist v3 independently (`docs/reviews/2026-11-05-plan-v3-review/`); merged in `MERGE.md` and applied in one pass (v3.1, marked [R]): one owner per picture, behaviour-only states, Prescribe / Rx / entry / Home test lines, call simulator and settings completed, hosting spelled out, step column. Build map (every step as its real screens) in `build-map/`, script `ui-screens/_qa/build-map.py`. Open for Apurva: **Q-A** Pilot 7d ending (rec. 10b), **Q-B** phone check at step 6 (rec. yes), then approve P1–P5. Step 0 starts with the stale-line fixes in MERGE.md §4.
- **23:56 — D-89:** Q-A Pilot 7d → 10b; Q-B phone check at step 6; phone testing = play link (QR) + hidden drawer, live remote in backlog. Plan / checklist v3.2. Waiting: Apurva's approval of plan v3.2 → step 0.

## 2026-11-06 · Plan v3.2 approved (D-90); a-confirm-failed fixed
- **Done:** `a-confirm-failed` (390 + 360) re-rendered without Callback (recipe fix in `case.html`, terminal render on the Mac, guards 0, contact sheet + build map rebuilt; `docs/renders/2026-11-06-confirm-failed-fix/`). Backlog line ticked. Plan + checklist v3.2 approved (D-90).
- **Next:** step 0 — first the stale-line fixes (MERGE.md §4), then the shell, per plan §5. Brief for the terminal from the main thread.


## 2026-11-06 · Step 0 (shell) built — Part A fixes, app/, checks; not committed
- **Done (Part A, MERGE §4 items 1–12):** Back rule (D-80 pt 1) in app-logic §4 / state map; §5 transfer vs launch B rule; neutral script `call.scriptNeutral` added; 7f row and `data.js` C7f: Pilot route → 10b (D-89 Q-A, new edge J2 → E10b); "📅" removed; §12 OQ-021 ref removed; §13 Transferring: no Callback; "Skip HA call" → "Skip HA" (CLAUDE.md); no-medicines copy D-84; README 15b and "pending approval" fixed; OQ-002 superseded by D-83 pt 6; project_truth §3–5 version-A marked, Release wording, Ops escalation removed. `node calling-flow/check-coverage.mjs` PASS.
- **Done (Part B):** `app/` shell (modes review / demo / capture / play, navigation + phone back, state, storage per mode, clock, settings file (B10), `MSG()`, mock server + poller (B7), call simulator (B9), mock unlock (B14), play-link codec v2 covering every journey, review panel with per-journey controls, Test on phone QR (vendored qrcode-generator 2.0.4, MIT), phone drawer). `scripts/`: copy-shared.sh, build-state-map.mjs (→ app/state-map.js, docs/state-map.md), check-state-map.mjs, make-icons.mjs, scan in tests/. `tests/run-checks.mjs` (Node + Playwright 1.58.2 with the cached Chrome for Testing). `docs/layout_check.py --app`. `docs/guides/preview-site-setup.md`. `app/netlify.toml`.
- **Checks:** run-checks 61/61; layout_check --app ALL PASS (5 widths); scan PASS; state-map drift PASS (149 pictures); calling coverage PASS; deploy gate tested both ways; four guards: see REPORT.md.
- **Play link and drawer cover every journey (Apurva, 2026-11-06):** story v2 carries start point + sign-in / OTP / offer / unlock / availability / request / case / prescribe / call answers; drawer shows the current screen's section plus Jump and Restart. At step 0 no journey screens exist yet, so the drawer sections are controls only; each screen reads its story values in its own step.
- **Not done / gaps:** no journey screens (by design); `c-skip-ha` picture is version A and its re-render (plan §5 note) is not in step 0; feedback-state-map ↔ picture matching is by name and reviewed by eye only; Pilot retry normalisation is a note on the map rows, not separate edges. Nothing committed or pushed (main thread).
- **Next:** main thread reviews REPORT.md, commits on the project branch, then step 1 brief.
- **Main-thread review of step 0 (2026-11-06 01:00):** accepted and committed (3f93929). Text fixes checked against the decisions. project_truth edit is covered by D-90 (MERGE §4 item 10 was approved with the plan) — no question for Apurva. Panel usability fixes (plain labels, folded sections, live short QR, handle position) and the 1.3 by-eye check moved into the step 1 brief Part A (`docs/renders/2026-11-06-step1/BRIEF.md`).


## 2026-11-06 (01:15) · Calling-flow thread closed — the build thread owns the calling-flow page from here
- **Done in that thread (all committed on the project branch):** calling-flow page (`calling-flow/`) with happy path per case type (filled blue = primary, white = secondary), step-through, scroll-to-move / pinch-or-⌘-scroll-to-zoom, opens at 100 %, zoom presets, jump-to-lane; D-89 Pilot 7d → 10b written on the 7f join box (no overlapping arrow); overview picture `docs/reviews/2026-11-03-calling-flow-site/calling-flow-blocks.png`; state map rebuilt (drift check PASS).
- **Open, now with the build thread:** (1) **7c uses the same screen as 5** (Apurva, 2026-11-06) — record the decision and apply it (retire `s7c-checking`, `call.checkingResult` → `call.resultWait`, app-logic §5 row 7c + §13 B-02, state map, guards, `data.js` C7c); 7c stays its own logic step (backend record check, "nothing found" → 7d). (2) **Deploy** the calling-flow page with the next approved merge (`[deploy]` in that PR title); the live copy is the 3 Nov version. (3) Later ideas (backlog): mini-map, "Find a state" box.
- **Rule for the page:** content only in `calling-flow/data.js`; after any change run `node calling-flow/check-coverage.mjs` and `node scripts/build-state-map.mjs && node scripts/check-state-map.mjs`.

## 2026-11-06 (01:30) · Build thread owns calling-flow/; D-91 applied (7c = same screen as 5)
- **Done:** D-91 recorded and applied: `s7c-checking` (390 + 360) moved to `docs/_superseded/ui-screens-2026-11-06-s7c/`; `call.checkingResult` retired (messages / metadata / native regenerated, visible-strings pruned); app-logic §5 row 7c + §13, feedback-state-map, README, case.html recipe, guards' list, state map (148 pictures), data.js C7c (`t05-result-wait`, `call.resultWait`, D-91); plan / checklist / CLAUDE counts → 148. Checks run here: calling-flow coverage PASS, state-map drift PASS, check-sources PASS, lockup OK. `check-locked-specs.py` and `layout_check.py` need the Mac browser → first item of step 1 (brief Part A0).
- **Calling-flow page:** content only in `calling-flow/data.js`; after any change run `node calling-flow/check-coverage.mjs`, `node scripts/build-state-map.mjs`, `node scripts/check-state-map.mjs`. Deploy with the next approved merge (`[deploy]`); mini-map and "Find a state" in backlog.
- **Calling-flow page (01:45):** clicking a box now fits the whole flow beside the side panel and lifts the box (green, bigger, on top); closing the panel refits the flow and keeps the box marked with the dark border. Pinch / ⌘ + scroll outside the diagram no longer zooms the whole page (header and side panel stay put). `flow.js` / `flow.css` only; coverage + drift checks PASS. Not deployed yet.


## 2026-11-09 · Old Mac died — recovery done; step 1 rebuild in progress (sessions)
- **New Mac:** repo at `~/pm-agent` (was `~/src/pm-agent`); worktree `~/pm-agent/.work/truemeds-doctor-portal-prototype`. Older briefs say the old path — read with the new one. Git push works (repo-local credential helper, github.com only). Claude Code + Codex + plugins (caveman, superpowers, tm-chotu) reinstalled.
- **Lost and restored:** PRD files (restored by the PRD thread, now v0.3 on the branch); D-92 (sample doctor "Dr. Kunal" / "Dr. Kunal Wani", KW) and the Profile-photo backlog item; three `calling-flow/data.js` labels. **Lost for good:** step 1 rounds 1–3 code and the D-92 re-renders — being rebuilt; Kunal's photo file (Apurva to re-share).
- **Step 1 rebuild:** `docs/renders/2026-11-09-step1-recovery/TERMINAL-BRIEF.md`, run in **sessions** tracked in `SESSION-STATUS.md`. Session 1 (set-up) ✅, session 2 (sign-in + OTP, 34 journey tests, Codex clean on 3rd pass) ✅. Next: session 3 (offer + unlock + D-92), 4 (panel, 1.3 table, compare harness), 5 (final Codex + report).
- **How to run the terminal (lessons):** start it as `claude --model opus --dangerously-skip-permissions "<brief line> … unattended: never stop to ask"` from the project folder — a fresh install defaulted to **Haiku** and to permission prompts, which produced display-only screens and overnight stalls. Every session ends with a Codex critique + fixes and a `scripts/publish.sh` push (local commits alone don't count). Codex needs `< /dev/null`. Tests use the installed Chrome (`CHROME=` / `CHROMIUM=`), Playwright's own download stalls on this Mac.

## 2026-11-09 (21:50) · Build chain running (D-100): rails, token pass, A1 done; A2 running
- **Way of working (D-100):** `scripts/run-chain.sh` runs `docs/runs/QUEUE.md` unattended in a plain Terminal (fresh headless session per line, DONE / STOPPED in `docs/runs/STATUS.md`); main-thread rulings in `docs/runs/RULINGS.md`; hourly scheduled check-in logs to `docs/runs/CHECKIN.md`. Token linter (`design-system/scripts/check_tokens.py`), after-edit hook (`.claude/settings.json`, git-ignored, both folders) and commit gate are live.
- **Done today:** D-98 kit fixes; D-99 token pass (111 → 0 raw values, 25 `raw-ok`, 298 pictures identical, token tests 90 / 90 after the main-thread ruling); A1 (Home, case page, Prescribe / Disable: 132 pictures under 1 %, all checks pass, 4 Codex test disputes ruled and fixed, review passed).
- **Running:** A2 (calling, step 5), then B (Pilot). **Next for the main thread:** review A2 / B, add the "kit for all journeys" queue line, then Apurva's phone walkthrough (incl. A1 eye checks) and the 10 product questions in the kit's OPEN list.
- **Waiting on Apurva:** merge `shared/way-of-working` (central playbook); Product answers for the kit.

## 2026-11-09 (22:15) · Thread handover — start a new main thread
- **Chain:** A2 (calling) running since 21:36, then B (Pilot). Hourly check-in (scheduled task "Doctor portal — build chain check-in", :25 past each hour) reviews runs into `docs/runs/CHECKIN.md` / `RULINGS.md`. A1 reviewed and passed (21:50).
- **Git:** PR #36 (whole branch → `main`) closed unmerged on purpose (evidence stays on this branch). PR #37 (central playbook, docs only) merged to `main` at 21:44 by mistake mid-chain — harmless, left in place, logged. Central rule edits (run evidence, what goes to `main`, no merges during chains, archive tag before close; Netlify log) are on `shared/run-evidence-and-main`, **no PR yet — merge after the chain**. After-chain plan: backlog §2m.
- **Netlify (22:10):** deploy previews off for both sites; production deploys only with `[deploy]`. Logged in `docs/TEAM_GIT_WORKFLOW.md`.
- **Open for Apurva:** Product answers for the kit's OPEN list (10 items); phone walkthrough after the chain (incl. A1 eye checks); FE engineer walkthrough of the Sign-in kit.
- **Next main thread:** review A2 / B as they finish; add the "kit for all journeys" queue line before B ends; then §2m and the shared PR.

## 2026-11-09 (23:05) · New main thread — A2 reviewed (passed); D-101; queue extended
- **Chain:** A2 done and reviewed (passed; A0-happy-path test fixed, see RULINGS 23:05). B running. Queue after B: `signin-d101` (D-101 prototype bits: o04, o10, o11, o25), then `handoff-kit-all` (kit for every journey; moves the ten D-101 items to DECIDED).
- **D-101:** Apurva's answers to the Sign-in kit's ten Product questions (Terms / Privacy placeholder URLs included).
- **Archive tag:** only after Apurva approves everything (backlog §2m point 1 changed).
- **Logged:** review panel simplification, separate session (backlog §4b); keep the tray button in the installed app.
- **Installable demo:** the manifest already exists (standalone, `?demo=1`); install needs https (Netlify) or Chrome's insecure-origins flag for the LAN link.
- **Open:** FE delivery via GitLab (copy of the kit pushed to a GitLab repo; details pending with Apurva).

## 2026-11-10 · Run signin-d101 (unattended) — D-101 o04, o10, o11, o25 in the prototype
- **Built:** o04 more than 10 digits (after +91 / 0 cleaning) → field error `signin.long` "That’s more than 10 digits. Check the number." at once, same slot / style as `signin.short`, digits never cut (`app/core/auth.js`). o10 back from OTP (Change / phone back) keeps the number and edits normally (`app/screens/sign-in.js`; the pasted-picture first-digit replace is unchanged). o11 OTP Terms / Privacy open the D-101 URLs in a new tab, from `TERMS_URL` / `PRIVACY_URL` in `app/data/links.js` (`app/screens/otp.js`). o25 `signin.signup` = "New to Truemeds? {link}" (link text stays `signin.signupLink`); screen identical.
- **Docs:** `ui-screens/app-logic.md` §2 and the sign-in rows of `docs/feedback-state-map.md` (new behaviour rows `signin.too-long`, `signin.back-from-otp` → `app/state-map.js`, `docs/state-map.md` regenerated; jump-list names and jump targets added).
- **Checks:** see `docs/renders/2026-11-09-signin-d101/REPORT.md`. New test `tests/signin-d101.mjs`; `tests/entry-journeys.mjs` A1, B5g, B5h, B6 updated for D-101. New o04 picture (360 / 390) in the run folder for Apurva's phone walkthrough — not in `ui-screens/`.
- **Next:** the kit run (`handoff-kit-all`) — regenerates `handoff/` (still shows the old o04 / o10 / o25 code and copy until then).

## 2026-11-10 (00:35) · Scheduled check-in — run B reviewed (passed)
- **Chain:** B done and reviewed (passed): Pilot Fallback B plays end to end (B0/B1 gate from the answer, B2, 13 → 14, B3 / 15, 16 / 16b / 16c, 17, Pilot 7d) plus the step-7 cross-journey cases; final pass (copy parity 373 keys, all checks). `signin-d101` running since 00:12; then `handoff-kit-all`.
- **Rulings (RULINGS 00:35):** B-play dispute = test bug, fixed in `tests/codex/run-B/journeys.mjs`; t13 @390 diff accepted (13 keeps the neutral script in launch B, D-102); c-skip-ha diff accepted; B's mock assumptions → OQ-038.
- **Open:** re-render `t13-connecting-ha_w390`, `c-skip-ha-b1`, `c-skip-ha-16` (backlog §2l); Apurva's phone walkthrough (A1 eye checks + B-R07/09/10/11 + Q-B).
- **Next:** review `signin-d101`, then the kit run; then SUMMARY and the walkthrough.

## 2026-11-10 (11:00) · Released to main; deploy 1 live
- **Chain finished:** A2, B, signin-d101 and handoff-kit-all done and reviewed (kit: 7 journeys, 149 states, 138 blocks, D-103 viewer; own headless check clean).
- **Merged to `main` (Claude, on Apurva's go-ahead):** #38 shared git rules (+ ops log), #39 design tokens (no other project uses the central design system), #40 deliverables (everything except run evidence, from `deliver/truemeds-doctor-portal-prototype`).
- **Netlify:** new site **https://truemeds-doctor-app-preview.netlify.app** (base `app/`, kit copied to `/kit/` at build) — deploy 1 = its first build, 26 s, no errors. Checked live: app + review panel, `?demo=1`, `/kit` → viewer, 8 screen tabs, all 6 downloads 200, DECIDED reachable. Old `doctor-portal-prototype` site: builds stopped, live copy as on 6 Nov.
- **Next:** Apurva's engineer walkthrough with the kit; deploy 2 (final) after his approval; archive tag after approval of everything; GitLab copy last. Optional: turn off deploy previews on the new site (as on the other two).

## 2026-11-10 · Run d104 (unattended) — D-104 re-offer built; calling-flow page ready for the preview site
- **Built:** the offer is shown again at each OTP sign-in until faster sign-in is turned on, at most `fasterOfferMax` times (new setting, 3).
  - `app/core/faster-signin.js` now keeps a count, `offerCount`; an old stored `offered: true` reads as 1.
  - Each live showing counts once, including "not available" (`app/screens/faster-signin-offer.js`).
  - Turned on once means never offered again (`turnedOn`, a reading of D-104, NEEDS-APURVA to confirm).
  - The review panel's settings row line went from 16 to 15 px (`app/shell/shell.css`) so the panel stays inside 1280 × 800 with one more setting.
- **Kit:** o28 (OQ-023) moved from OPEN to DECIDED; offer-15 is `fasterOfferMax`; kit regenerated. `app-logic.md` §2 stale `[OPEN OQ-023]` text fixed.
- **Preview site:** the `app/netlify.toml` build now runs `scripts/copy-calling-flow.sh`, which copies the page, messages.js, the case pictures and a favicon (all git-ignored). The temp-copy build check passed: no 404s, no console errors, pictures load. **Not deployed.**
- **Checks:** all pass. See `docs/renders/2026-11-10-d104/REPORT.md`. Codex review found no blockers.
- **Next:** the main thread reviews d104; `/calling-flow/` goes live with the next `[deploy]`.

## 2026-11-10 · Run wheel-keyboard (unattended) — F-04 swipe wheel, F-05 keyboard
- **F-04 wheel:** each column (Home setup and the Add time sheet) is now a real wheel, in the new file `app/screens/wheel.js`:
  - touch swipe with momentum, mouse drag, mouse wheel and trackpad; it snaps to one row, and the row in the band is the value;
  - tapping the row above or below, and the arrow keys, each move one step;
  - busy (Setting… / Adding…) locks it; the 15-minute minimum and 15-minute steps are unchanged;
  - when both columns move at once, the last one to stop sets both values; Set availability / Add tapped before the wheel stops uses the value in the band.
  - Same look: the Home pictures compare within 1 %.
- **F-05 keyboard:** new `app/shell/keyboard.js`, mounted from `boot.js`, does this once for every screen:
  - on a phone, the app is sized to the space above the keyboard (`window.visualViewport`);
  - on focus, the field (with its label and helper) and the screen's main button scroll into that space, the button at least 16 px clear of the keyboard;
  - the OTP screen scrolls as one while the real keyboard is open (`html.phone-kb` in `otp.css`).
  - Desktop, capture and pinch-zoom are unchanged. On the case page and Prescribe the bar still hides while typing (D-81).
- **Kit:** plain-words rules added: Home "Availability wheel"; "Keyboard" on OTP, case, Prescribe and Sign-in (d30). Kit regenerated.
- **Checks:** all pass; new `tests/wheel-keyboard.mjs` 15 / 15. Codex: 2 blockers + 1 should-fix fixed; the second review found no blockers. Report: `docs/renders/2026-11-10-wheel-keyboard/REPORT.md`.
- **Next:** Apurva checks both on his phone through the local link (`scripts/serve.sh`) — an Android Chrome and an iOS Safari look, which headless tests can't give; then the final deploy (on request only).

## 2026-11-10 · Run d105 (unattended) — D-105 returning unlock with two buttons, D-104 / wheel leftovers
- **Unlock:** two buttons (Unlock · Use OTP instead); "Not you? Switch account" removed (screen file, prototype, copy registry, kit, PRD §5.4). Use OTP instead and the 3-failure fallback open Sign-in with the remembered number filled in, no SMS until Send OTP; that Sign-in is the normal root (no special back). New state-map behaviour row `unlock.sign-in-prefilled`.
- **Pictures:** 14 unlock pictures re-rendered in `ui-screens/returning-unlock/` (only the bar changes) — **awaiting Apurva's approval**: `docs/renders/2026-11-10-d105/before-after-390.png` / `-360.png`. `REVIEW.html` rebuilt (was stale since D-91 / D-93).
- **Leftovers:** D-104 wording in the state map, review state names and the OTP comment; app-logic §3 wheel behaviour line.
- **Checks:** entry-journeys 61/61, run-checks 95/95, step-1 compare exact 80 / accepted 6 / failed 0, kit --check + handoff 38/38, PRD 17/17, all guards pass. Codex 0 blockers, 0 should-fix. Report: `docs/renders/2026-11-10-d105/REPORT.md`.
- **Next:** Apurva approves the unlock pictures and checks Use OTP instead on his phone; then release D1 → D2 (final deploy, on request only).

## 2026-11-11 (18:10) · Scheduled check-in — r2-build and r3-rest-audit reviewed; chain finished
- **r2-build passed** (D-106–D-109 on sign-in, OTP, offer, unlock, Home + sheets): 29 final checks exit 0, visible gaps 126 / 126, r2 tests 27 / 27 incl. the OTP / sign-in keyboard fix, Codex 0 blockers. Readings accepted except reading 2 (Add time greyed < 15 min / none on ended) → Apurva. Checklist P5 corrected to 8.
- **r3-rest-audit accepted as a report:** 24 drift fixes on case, Prescribe, sheets, Profile, Rx viewer (~2–2.5 h run). Not queued: Q1–Q4, Q6–Q9 change it.
- **Queue finished.** `docs/runs/SUMMARY.md` written; NEEDS-APURVA in `docs/runs/CHECKIN.md` (10 yes / no).
- **Next:** Apurva answers the questions and does the phone walkthrough (F2); main thread writes the r3 fix-run brief; shared design-system commit (RULES + checker) still needs a PR (connector signed out); deploy only on request.

## 2026-11-25 · Duration numbers (D-110)
- **Changed:** `app/screens/prescribe.js` (numbers 1–12), decision log D-110, `docs/runs/CHECKIN.md` Q1 answered. Uncommitted.
- **Checked:** run-checks 95/95; picker tapped through at 360 and 390 (Chromium, capture mode): values and printed line correct.
- **Not done (fix run):** picker margins (P1), other places that still describe the old list (PRD, app-logic, kit), re-rendered pictures, kit regeneration and compare.
- **Next:** Apurva looks at it locally; remaining answers in CHECKIN; PR #41; fix run.

## 2026-11-25 · Team is building from kit v1
- **[USER-PROVIDED]** The engineers took the kit from the preview site and started building. Every change now needs an easy input: the difference from the kit they have.
- **Baseline (kit v1):** commit `963c2b5` (deploy 1, PR #40, 10 Nov). Checked 2026-11-25: 169 of 171 text files on the live `/kit` are byte-identical to it; the other two (`.gitignore`, the skill) aren't served. Pictures and zips not compared.
- **Gap:** `handoff/CHANGES.md` lists state names between kit generations, not a v1 → v2 change list an engineer can work from. Proposed: one change pack (per screen: before / after picture, what to change, exact values and copy), generated against `963c2b5`.
- 15 days dropped the same day (D-110); numbers are 1–12. run-checks 95/95 again.
- **Next:** Apurva OKs the change pack (format + build); then audit picks, PR #41, fix run, pack regenerated after it, release.

## 2026-11-25 (later) · Status dig (read only) and delivery format
- **Apurva:** the team gets the **upgraded kit plus the diff inside it**, not a separate change pack (replaces the proposal above).
- **Checked:** PR #41's `design-system/` files are identical to this branch's, and not on `main`; mergeable. r2-build has updated design system, rules, app, references, pictures, copy, kit and PRD on this branch only. r3 is an audit only: 24 fixes not built.
- **Ahead of process:** D-110 was edited straight into `app/`; app-logic, references, pictures, PRD and kit must follow in the fix run.
- **Next:** Apurva checks r2 pictures (`docs/renders/2026-11-11-r2-build/all-screens.png`), then the open audit questions, PR #41, fix run, approval, kit with v1 → v2 diff, release.

## 2026-11-26 · Overnight build r4 (D-110, D-111)
- Report: `docs/renders/2026-11-25-r4-rest-build/REPORT.md`. Built, rendered, audited; kit carries one diff against the 10 November kit; PRD file v0.7. Checks green (see the report for the two re-runs).
- **2026-11-26 · D-112 (Apurva):** a new OTP sign-in opens a fresh Home (old availability / "ended" notice / request cleared). `session.js` `freshSignIn()`, `otp.js`; app-logic §3; kit row H10; work-screens 18/18, entry 61/61. Kept as is (Apurva): "Available until {time}" preview on ended Home.
- **2026-11-26 · D-113 (Apurva):** no "0:00" row on Home expired-pending; ended notices "… / Set it again to get new cases." Kit H11; 6 Home pictures re-rendered.
- **2026-11-26 · D-114 (Apurva):** "Availability ended" Home screen removed; Requesting… stays through expiry; no case → toast "No cases right now." → ended Home. 148 pictures; kit H11.
- **2026-11-26 · D-115 (Apurva):** Add time always tappable (says why when nothing fits); shift hours only when the backend sends them (review panel switch). 2 new Home pictures, 150 states; kit H4, H12. CHECKIN 2 and 13 closed.
- **2026-11-26 · D-111 approved (Apurva: "Approve all").** Kit draft line removed; case and Prescribe pictures approved. Still open: CHECKIN 1 (r2 sign-in/OTP/offer/unlock/Home pictures), 12 (loading Back).
- **Next:** Apurva's sanity check (pictures, phone) and CHECKIN 1, 2, D-111, 11–13; then PR #41 + D-111's design-system edits (shared), project PR, release only when asked.

## 2026-11-26 · Kit rules from the app team; block map; learning saved
- **D-116 (Apurva):** phone Back while a case loads opens "Leave this case?" (Release / Stay). Committed `e1a64a0`.
- **[USER-PROVIDED] App team kit rules:** a `kit.json` version for every kit; `CHANGES.md` and `changes.json`; no silent renames (old → new, marked breaking); plain-data `tokens.ts`, `messages.ts` and `icons.ts`; every block state with a picture; answers in `DECIDED.md`; post the version and a summary. Their details page (claude.ai artifact) can't be opened yet. **Apurva asked them for access; wait before building kit 2.0.0.**
- **Block map:** `docs/proposals/2026-11-26-kit-v1-block-map.md`. It covers all 18 renamed or removed blocks since `963c2b5`, matched by screen position and copy key. 14 blocks were merged into `entry-band`, `srow` and others, so they can't go back to their old names. Recommended: keep the new names, ship the map, and release as 2.0.0 marked breaking (aliases optional).
- **Learning:** `knowledge/learnings/2026-11-26-handoff-kit-is-a-contract.md`.
- **Next:** read the app team's page, then build kit 2.0.0:
  - `kit.json`, `changes.json` and this map;
  - an automatic check against `scripts/kit-changes/v1.json`;
  - block-state pictures.

  Don't merge until Apurva says so.

## 2026-11-29 · Cases from the team meeting: unassign, inactivity, several prescriptions; wording rule
- **D-117 (Apurva):** a Super Doctor can unassign only before Call patient or while the call is stuck (7b / 7d). The case goes back to the pool; the doctor lands on Home with availability running and the notice "You’ve been unassigned from this case." Review story: "Super Doctor unassigns". Picture `home_unassigned`. Kit H13.
- **D-118 (Apurva):** 10 minutes without activity, before Confirm, releases the case to the pool (also after a valid call).
  - Any touch counts; the clock is held during a live call or a system wait.
  - No warning; availability keeps running; Home notice "This case was released because there was no activity."
  - Picture `home_released-inactive`; setting `inactivityRelease`. Kit H14. OQ-025 partly answered.
- **D-119:** several prescriptions in one viewer, with "Prescription 1 of 2" and Previous / Next in a bar under the document. Review case "Two prescriptions (PDF + photo)". Picture `a-rx-viewer-several`. Kit C9.
- **D-120 (Apurva):** all wording comes from the backend. App-side only: offline messages, number/OTP format errors and one generic fallback. Kit 2.0.0 is to mark each key.
- **States:** 153. Work-screen checks 30/30. The full check set and kit rebuild were run (see the commit).
- **Backlog:** Super Doctor portal "End this doctor's availability" tick (later).
- **Phone testing:** the preview was served on the Wi-Fi (`http://192.168.1.8:8080`) so the QR code works; switch it back to this Mac only when done.
- **Not merged.** Waiting on:
  - the app team's details page (kit 2.0.0);
  - the phone check (11 Nov pictures approved, D-121).

## 2026-11-29 (later) · Review round: Claude + Codex, fixes
- **Reviews:** Codex correctness review (`docs/reviews/2026-11-29-since-kit-v1/codex-review.log`) and a Claude consistency review. All findings fixed except the kit's version / changes.json / old → new map, which is the kit release (waiting for the app team's layer list and DS2–DS16).
- **Apurva's calls:**
  - "Still on the call?" holds the 10-minute clock.
  - A failed Confirm still counts toward the 10 minutes.
  - Loading counts toward the 10 minutes.
  - Notices read "your last case".
  - The drawn sample-prescription parts are listed in the kit as not built.
- **Code fixes:**
  - An unassign accepted offline is applied before a late call result.
  - Set availability is capped at the shift end when the save lands.
  - No "Time added" after availability ran out.
  - Any "Xam-Ypm" shift is read.
  - No double-tap zoom from two swipes.
  - A missing message shows the fallback (`common.fallback`) in demo and the installed app.
- **Several prescriptions:** the review case now has three (clinic PDF, handwritten-prescription photo, medicine-strip photo), in every scenario; the picture shows 2 of 3.
- **Docs:**
  - D-120 is in the rules, PRD and kit (row A5).
  - Stale H7 removed; counts fixed (153); wording table line breaks fixed.
  - PRD has an inactivity setting row.
  - Feedback map has a several-prescriptions row.
  - The draft message to the app team is `docs/proposals/2026-11-29-kit-questions-for-app-team.md` (not sent).
- **Checks:** all green.
  - layout-app needed a Node server, as usual.
- **Phone check (2026-11-30):** Apurva checked the several-prescriptions viewer on the phone: "that also looks fine". The 11 Nov screens were already approved (D-121). The preview is back on this Mac only (127.0.0.1:8080).
- **Next:** Apurva sends the app team message; kit release once their lists arrive; merge when Apurva says.

## 2026-12-01 · Preview site keeps the 10 Nov kit at /kit
- **Apurva:** deploy the updated prototype while the app team answers, but keep /kit on the 10 Nov kit (the one they have) until the next kit is released.
- **Changed:** `scripts/copy-kit.sh` (new) copies `handoff/` as it was at commit 65cabc7 (deploy 1, kit "2026-11-10", 149 states) into `app/kit/`; `app/netlify.toml` build uses it instead of `cp -R ../handoff kit`.
- **Checked:** run locally, `app/kit/` holds the 10 Nov kit (README says 149 approved states; viewer present; git-ignored).
- **Not checked:** a shallow clone on Netlify. The script fetches the one commit if it is missing; check /kit after the first deploy.
- **At the next kit release:** point `KIT_COMMIT` at the release commit.
- **Next:** see the deploy entry below.

## 2026-12-01 · Merged and deployed (deploy 2)
- **Apurva:** "Yes, merge and deploy".
- **Merged to main (merge commits):** #41 (design system: visible gaps), #43 (design system: D-111 edits + learning "hand-off kit is a contract"; no other project links the design system), #44 `[deploy]` (doctor portal deliverables, branch `deliver/truemeds-doctor-portal-prototype` from main; run evidence `docs/renders/**` and `*.log` left out).
- **Live:** https://truemeds-doctor-app-preview.netlify.app built in about a minute. Checked: new copy is live; `?s=a-rx-viewer-several` shows "Prescription 2 of 3" with Previous / Next; `/kit` opens and its README says 149 states (the 10 Nov kit).
- **Cleaned up:** deploy folder and `shared/design-system-d111` closed.
- **Next:** the app team's answers (layer list, DS2–DS16), then the kit release; at release, point `KIT_COMMIT` in `scripts/copy-kit.sh` at the release commit.

## 2026-12-01 · App team's reply received; kit release checklist
- **In:** the app team's reply (`~/Downloads/DS_KIT_DOUBTS_Document.md`): layer list (matches the 10 Nov kit name for name), questions DS1–DS34 (32 open), animation table, confirmations (previous 2026-11-10, breaking, renames plan, no stub files, parts map for merged blocks, machine-readable backend / app mark), and 2 wording questions.
- **Made:** `docs/proposals/2026-12-01-kit-release-checklist.md`. It covers every rule from both of their files, with status, a DS1–DS34 tracker (likely source and owner, no answers yet), the animation table, a 10-step to-do and 8 doubts for Apurva.
- **Found in checking:**
  - no `kit.json` or `changes.json`;
  - `CHANGES.md` lost its 10 Nov history;
  - only `button` lists pressed / focus / disabled;
  - 15 block pictures for 7 blocks;
  - no `layer` field;
  - messages: 24 added, 9 removed, 17 reworded;
  - foundation files are plain data;
  - the viewer shows no version.
- **Next:** Apurva answers section F, then step 2 (check DS10 and DS23).


## 2026-12-01 — Kit release checklist: Apurva's answers to the doubts

- Recorded in `docs/proposals/2026-12-01-kit-release-checklist.md`, section F, "Answers so far".
- Decided: F1 (Apurva and Claude approve design values), F2 (4 digits, no follow-up), F5 (keep `changes/`), F6 light theme only.
- Recommended, waiting for Apurva's yes: F3 (old block names only in `changes.json`), F4 (keep the 9 removed copy keys one more kit, marked deprecated), F6 text size capped at 1.3, F8 one kit with pictures.
- F7: waiting for the backend team (finished text or `{placeholders}`). Goes in `OPEN.md` until then.
- Next: once F3, F4 and F8 are confirmed, start to-do step 2 (check DS10 at 360 and DS23).

## 2026-12-01 — Doubts closed; DS10 / DS23 checked; DS1–DS34 answers drafted

- Apurva agreed to F3, F4, F8 and the 1.3 text-size cap. All F doubts are decided except F7 (waiting for the backend team).
- Step 2: DS10 is real at larger text sizes (measured: 128 available, 120 needed at normal size, about 150 at 1.3). DS23 is real (WCAG 2.5.3). Recorded in the checklist.
- Step 3: draft answers are in `docs/proposals/2026-12-01-ds-answers-draft.md`: 22 have a source, 10 add a new value, 2 need Apurva (DS23 hint wording, DS31 swipe-down). Nothing is recorded in the kit yet.
- Next: Apurva approves the 2 choices and the 10 new values. Then step 4: record them in `DECIDED.md` and `OPEN.md`, and make the web fixes listed at the end of the draft.

## 2026-12-01 — Kit release: final decisions approved; overnight runs queued

- Apurva approved everything, with one change: a toast stays **10 s**. Close-ups only where a state looks different (about 60–80), not about 300.
- Single source: `docs/proposals/2026-12-01-kit-release-final.md`. The app team's two files are copied into `docs/inputs/app-team/`.
- Queued in `docs/runs/QUEUE.md`: k1 (kit data, web fixes, tests) and k2 (close-ups, `kit.json` / `changes.json` / `CHANGES.md`, viewer version, zip, "Before you send" test, Codex review, group post draft). Ruling added to `RULINGS.md`.
- Next: start `scripts/run-chain.sh`. In the morning, read k2's `REPORT.md` "Morning summary". Release (deploy and send) only on Apurva's word.

## 2026-12-01 (night) — Run k1 "kit data" (unattended)

- **Done:** layers on all 140 blocks (app team's list, rx → molecule, 11 new blocks proposed); every state written for the 63 design-system blocks (10 interactive with real pressed / focus / disabled / busy / error / selected); motion per block; DS1–DS34 + animation rows in `handoff/DECIDED.md` (`ds-01`…`ds-34`, `be-01`); `o28` (backend text format, backend team) and `o29` (swipe-down, Design) in `OPEN.md`; `foundation/message-source.json` / `.ts` (399 keys, 12 app-side); the 9 removed keys kept as deprecated; 4 renames + 14 merges with parts map in `scripts/kit-changes/blocks.json` (for k2's `changes.json`).
- **Design system:** `duration.toast` = 10000 (web + native); RULES §9.1–9.8 carry the 10 new values; CSS pressed fills, on-dark disabled, disabled toggle, `.tm-btn-pair--stack`.
- **Web fixes (decision 15):** toast 10 s; leftover 8 toast offset removed; Prescribe toggle `role="switch"`; Profile header on the B-07 edge; zoom buttons disabled at 50 % / 400 % and a polite announcement after a button tap; focus back to the opener when a sheet closes (`app/shell/sheet-focus.js`); medicine row name = visible text + hint "Opens Prescribe." (`case.editMedicineHint`); two-button bar stacks when a label doesn't fit (`app/shell/btn-pair-fit.js`).
- **Evidence and NEEDS-APURVA:** `docs/renders/2026-12-01-k1-kit-data/REPORT.md`.
- **Next:** run k2 (close-ups, kit.json / changes.json / CHANGES.md, viewer version, zip, Codex review). Nothing deployed, merged or sent.

## 2026-12-02 (night) — Run k2 "kit release" (unattended)

- **Done:** 59 close-ups of the tappable blocks, taken from the prototype (`scripts/build-closeups.mjs`: real states at 2×, 8 px around the block, pressed / focus forced with the app's own CSS) in `handoff/components/pictures/` and linked from each block spec. `pictures.md` lists every block and state. `kit.json` is 2026-12-02 / previous 2026-11-10 / breaking. `changes.json` is generated against a snapshot of the 10 Nov kit as shipped. `CHANGES.md` has one section per version, newest first, with the 10 Nov history restored. The viewer shows the version in its top bar, and the zip is rebuilt. `GROUP-POST.md` is drafted, not sent.
- **Checks:** the "Before you send a kit" test passes 17 / 17 and the kit-release tests 31 / 31. The Codex review found 4 blockers and 7 should-fix: 9 fixed, 1 disagreed (merge targets), 1 pre-existing (unzipped viewer downloads, D-103). The old failures are unchanged: H02 (failing on purpose), run-A `case.rx-several`, `layout --app`.
- **Evidence and NEEDS-APURVA:** `docs/renders/2026-12-01-k2-kit-release/REPORT.md` (morning summary at the top); morning picture `kit-overview.png`.
- **Next:** Apurva checks `kit-overview.png` and the group post and confirms the version date. Then on "release": switch `copy-kit.sh` to this kit, deploy (`[deploy]` PR), and post. Nothing is deployed, merged or sent.

## 2026-12-02 — Kit clean-up before release

- **Done (Apurva: "Yes, clean up"):** kit test H02 now allows exactly the 9 deprecated keys; **D-122** (kit release decisions) in the decision log, cited by DECIDED ds-01…ds-34 and be-01; `layout_check.py --app` fixed (the Python test server stalled at random; it now serves `app/` itself with `scripts/serve-app-static.mjs`); `case.rx-several` opens its viewer state (run-A 315 / 315); the viewer opened from the kit folder says the download links only work on the hosted viewer and the files are in `foundation/`; group post asks the app team to confirm the 11 new blocks' layers.
- **Checks:** every check passes, nothing left failing: kit tests 38 / 38, kit-release 31 / 31, layout --app ALL PASS, run-A 315 / 315, run-B 99 / 99, compare 86 / 86 exact and 214 / 0 over 1 %, kit `--check` up to date. Report: `docs/renders/2026-12-02-kit-cleanup/REPORT.md`.
- **Next:** Apurva looks at `kit-overview.png` and `GROUP-POST.md`, confirms the send date and the 6 Profile pictures, then says "release" (switch `copy-kit.sh` to this kit, `[deploy]` PR, she posts). Nothing deployed, merged or sent.

## 2026-12-02 — Release prep: QA checklist, PRD v0.8, Confluence, /kit switch

- **Apurva:** "Okay to all your suggestions, publish the kit, update the PRD, sync to Confluence." GitLab later, once the eng team creates the project.
- **QA checklist (kit):** `handoff/QA-CHECKLIST.md`, generated from `scripts/kit-changes/qa.json` (51 checks: 36 Must, 15 Looks; No work K2, K6, K7 listed). Each row: how to reach it in the app, what to see, a kit-viewer link and the `?s=<state>` for the prototype (the kit may not name the host). The build fails if a Must / Looks row has no check. Test `tests/codex/kit-release/qa-checklist.test.mjs`. Announced in CHANGES.md, the viewer and the group post.
- **PRD v0.8** (`docs/prd/PRD.md` + `PRD.confluence.md`): D-112–D-120 and the product-level D-122 rules, each line tagged **[New in v0.8]** / **[Changed in v0.8]**; Annex C change log filled (v0.8, v0.7); open: backend wording format. check-prd 17/17.
- **Confluence synced** (Apurva said sync): Portal space page 2156789762 "Truemeds For Doctors – App PRD", now v0.8. The PROD-space page 1891303437 is an old July PRD; project CLAUDE.md now points at the right page.
- **/kit:** `scripts/copy-kit.sh` now copies `handoff/` as it is (the kit on main is the released kit); `app/netlify.toml` comment updated.
- **Checks:** kit --check up to date, kit tests 38/38, kit-release 32/32 (after the clean-up's full run: run-A 315/315, layout --app ALL PASS, compare exact).
- **Next:** design-system shared PR, then the `[deploy]` deliverables PR, merge (Apurva: "publish the kit"), check the live /kit; Apurva posts `GROUP-POST.md`. GitLab: when the project exists, push `handoff/` there with a version tag per release.

## 2026-12-02 — Kit 2026-12-02 released (merged and deployed)

- **Merged to main (merge commits, on Apurva's "publish the kit"):** #45 design system (toast 10 s, pressed / disabled looks, stacked pair; only additive states, the agreement-acceptance renders use none of them), #46 `[deploy]` deliverables (branch `deliver/doctor-kit-2026-12-02` from main; run evidence left out).
- **Live:** https://truemeds-doctor-app-preview.netlify.app/kit shows kit 2026-12-02 (version in the top bar, "test it with the QA checklist" on Start here); `/kit/QA-CHECKLIST.md` 200. Confluence PRD v0.8 synced.
- **Cleaned up:** deliver worktree removed; `shared/design-system-kit-2026-12-02` closed.
- **Apurva's next steps:** post `docs/renders/2026-12-01-k2-kit-release/GROUP-POST.md` in the app team's group. When the eng team creates the GitLab project, push `handoff/` there with a tag per kit version.
- **Open:** o28 backend wording format (backend team), o29 sheet swipe-down (Design).

## 2026-12-02 — Wording as templates (D-123); open items closed

- **Apurva:** templates (industry standard). Swipe-down: keep ✕, tap outside and Back as built; no decision recorded ("no need to confuse by recording an extra point").
- **Kit (same version 2026-12-02; the group post wasn't sent yet):** DECIDED `be-02` (templates with `{placeholders}`, counts keep their `…One` keys, D-123); OPEN has no backend or design-system item (o28 / o29 removed); DS1 / DS31 / Sheet wording no longer mention swipe-down as coming; K4 row, QA K4 and the group post updated. Tests updated (data C, before-you-send BYS-7 / BYS-14 / post facts): kit-release 32/32, kit tests 38/38, --check up to date.
- **PRD v0.8:** decided line for D-123 in §10; the open "Wording from the backend" item removed; change log says decided. check-prd 17/17.
- **Apurva:** tell the backend team: wording comes as templates with {placeholders}; the app fills them in.

## 2026-12-02 — Kit published to GitLab

- **Apurva:** posted the group message, told the backend team (templates), shared the GitLab project; signed in with `glab` on her Mac.
- **GitLab** `truemeds-dev-team/truemeds-dev-react/tm-app-design-system-kit` (private; Apurva is Maintainer): two commits on `main`, tags `kit-2026-11-10` (the 10 Nov kit, commit 65cabc7) and `kit-2026-12-02` (the released kit on main). The template README was replaced by the kit's. `viewer/downloads/` left out (the repository is the kit). Compare `kit-2026-11-10...kit-2026-12-02`: 708 files.
- **New:** `scripts/push-kit-gitlab.sh` (one command per release; stops if the tag exists); project CLAUDE.md "Kit releases" section.
- **Next:** none for this release. Next kit: build → `[deploy]` PR → `push-kit-gitlab.sh` → group post.

## 2026-12-02 — Releases now use scripts/deliver.sh

- **Why:** after a release (a copy of the project minus run evidence, so not a git merge), the project branch must take main back before writing anything else, or the next publish conflicts on `session_handoff.md`. Done in time on 1 Dec (clean); late on 10 Nov and twice on 2 Dec (conflicts, fixed by hand, nothing lost). The step was never written down. No rule changed (main approved-only, one branch per project, evidence off main all stay).
- **Done (Apurva: "merge it and run the test"):** #48 `scripts/deliver.sh` + AGENTS.md line. Test release #49 (`deliver.sh open`, then `deliver.sh merge`): 3 files (push-kit-gitlab.sh, CLAUDE.md, this file), evidence left out, merged, main synced back and pushed automatically. This note was then published with no conflict.
- **From now on:** `scripts/deliver.sh open <project> [--deploy]` → Apurva says merge → `scripts/deliver.sh merge <project>`; write the handoff note after the merge.

## 2026-12-03 — Case screens regrouped; Profile during a case retired (D-124)

- **Apurva asked:** shift-end screens (parked: shift hours and the 10-hour limit are a separate discussion, two rules: 10 hours a day, working hours 7 AM – 11 PM); closed-case screens "missing" from the kit (they were there, badly grouped); Profile during a case is wrong.
- **Done (prototype):** `app/review/state-names.js` new case groups (Case page, Prescribe, Call · Cat4, Call · Pilot, Case finished, Case sheets, Transfer (later)); plain names. `home_profile-case-open` removed (app/screens/home.js fixture and case-open branch, ui-screens/home pictures + reference + READMEs, app-logic Profile line, state map → 152 pictures, check-state-map count, check-locked-specs list, build-map, run-A cases, run-B journey B-open-profile).
- **Done (kit source, not rebuilt):** `scripts/build-handoff.when.mjs` takes the case tabs and their order from the jump list's groups; `build-handoff.mjs` sorts a tab's states by that order; viewer test H25 follows the groups and checks the order.
- **Not done:** `handoff/` is still the released 2 Dec kit, so `node scripts/build-handoff.mjs --check` reports it out of date until the next kit is built. The release tooling compares only against 10 Nov (`kit-2026-11-10.json`, `v1.json`, `since-v1.md`); the next kit needs it to compare against 2 Dec (a 2 Dec snapshot, a new CHANGES section, removing the 9 deprecated keys, deprecating `profile.logoutBlocked`, QA rows). Planned as one release run once the shift discussion lands.
- **Checks:** `docs/renders/2026-12-03-case-groups/` (tools/final-checks.sh minus the kit checks; logs).

## 2026-12-04 — Kit 2026-12-04 built (not released)

- **Apurva:** a new version rather than editing 2 Dec; whole kit rebuilt; keep the 9 old keys for now.
- **Kit:** `release.json` 2026-12-04 / previous 2026-12-02 / breaking false. changes.json against 2 Dec: state `home_profile-case-open` removed; `profile.logoutBlocked` deprecated (removed from ui-screens/feedback messages.json + metadata.json, kept in the kit's messages.ts); DECIDED `home-27` regenerated; Prescribe `d-notes-keyboard` records role `none` on 3 containers behind the sheet (measuring-browser difference, said so in CHANGES L3). Nothing else changed.
- **Tooling:** baseline `scripts/kit-changes/kit-2026-12-02.json` + `history-2026-12-02.md` from main commit 255e9b2 (`docs/renders/2026-12-04-kit-release/tools/snapshot-2026-12-02.mjs`); `notes-2026-12-04.md`, `qa-2026-12-04.json`; `qa.json` → `qa-2026-12-02.json`; renames/merges only reported by the kit that made them (`blocks.json` `version`); release checks (`tests/codex/kit-release/`) read the previous kit from its commit (`PREVS`).
- **Next (Apurva's yes each):** `scripts/deliver.sh open truemeds-doctor-portal-prototype --deploy` → merge → `deliver.sh merge` → `push-kit-gitlab.sh` (tag `kit-2026-12-04`) → group post `docs/renders/2026-12-04-kit-release/GROUP-POST.md`.

