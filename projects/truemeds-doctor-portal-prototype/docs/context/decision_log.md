# Decision log — Truemeds Doctor Portal prototype

Why the prototype looks and behaves the way it does. Each entry records what was decided, why, what was
considered and rejected, and where it lives. Decisions were taken with Apurva (Product) in working sessions;
the reasoning is kept so nobody re-opens a settled question without new information.

**How to use this file**
- Read it before changing any screen it covers. If you disagree with an entry, raise it — don't silently undo it.
- When a decision changes, **edit the entry** (mark what replaced it and why). Don't leave wrong guidance behind.
- `session_handoff.md` says what is built right now; `open_questions.md` holds what is still undecided.

---

## Layout and brand

### D-01 · Desktop shows the app as a 9:16 phone frame — 2026-10-07
- **Decision:** At 768px and wider, the app sits in a centred phone-shaped frame with one scroll area. Bottom
  sheets, the Rx viewer, the Prescribe screen and toasts open inside the frame. Below 768px the app is the screen.
- **Why:** The earlier desktop layout (narrow column + side panel) felt cramped, lost natural scrolling, and bottom
  sheets kept mis-aligning — the same bug was fixed several times.
- **Rejected:** a wide desktop page; sheets turned into centred dialogs on desktop.
- **Where:** `design-system/RULES.md` §7 (applies to every phone prototype); `docs/layout_check.py` must pass.

### D-02 · Logo: the approved "truemeds for doctors" lockup, kept in the project — 2026-10-07
- **Decision:** The header shows the lockup (original Truemeds logo + lowercase "for doctors"). It lives in
  `brand/`, not in the design system. The original Truemeds logo and icon stay untouched in `design-system/logo/`.
- **Why:** The lockup is specific to this product; the design system holds only what every project shares.
  The separate "Doctor Portal" text in the header was dropped because the lockup already says it.
- **Rejected:** a custom icon + doctor badge; keeping the lockup in the design system.
- **Where:** `brand/check_lockup.py` checks the lockup still embeds the original logo unchanged.

### D-03 · Medicine-form icons — 2026-10-07
- **Decision:** Tablet = round, scored circle. Capsule = diagonal pill.
- **Why:** Tablets and capsules looked the same in the list.
- **Rejected:** a horizontal capsule (read as another tablet).

---

## Medicine list (case page)

### D-04 · Quantity: the doctor never sets it — 2026-10-07
- **Decision:** No quantity on the Prescribe screen, editable or read-only. The medicine row shows the
  customer's **cart** quantity, read-only, and doctor edits never change it.
- **Why:** Two quantities exist. The cart quantity is the customer's; the prescription quantity is the
  backend's job. The backend pre-fills frequency and duration for the configured maximum (Ongoing = 6 months),
  stores the quantity, and recalculates it if the doctor changes frequency or duration.
- **Rejected:** a quantity stepper; a read-only "Qty 60 (auto)" (noise the doctor can't act on).
- **Open:** OQ-014 — does the prescription quantity count packs or doses for syrups, injections and creams?

### D-05 · No line-item price on the medicine row — 2026-10-07
- **Decision:** Price is removed from each medicine row. The **order value** stays (patient block and compact strip).
- **Why:** A ₹ figure beside each medicine invites cost-based clinical choices and can look like selling.
- **Rejected:** keeping price on the row (even in grey); listing item prices inside the order-details (ⓘ) panel.
- **Later:** a per-medicine detail view (eye icon on the row) showing price and product image — OQ-015, not designed.

### D-06 · The doctor cannot add medicines — 2026-10-07
- **Decision:** "Add medicine" (button, sheet, logic) is removed. The doctor can prescribe or disable what is in the order.

### D-07 · Sticky header and compact patient strip — 2026-10-08
> **2026-10-14: strip retired by D-49** (the compact tinted case header carries the patient identity). The no-jump rule below still holds.
- **Decision:** The app header always stays on top. Once the patient block scrolls away, a compact strip (name,
  age/gender, order, order value, View Rx) appears under it. The strip overlays the content; it is never inserted
  into the page.
- **Why:** Inserting it changed the header height and made the page jump 50–70px on phones (header looked
  "half closing" when scrolling up).
- **Where:** `layout_check.py` fails on any scroll jump.

### D-08 · The case page stops scrolling after the last action — 2026-10-08
- **Decision:** 32px of space below the last block (same as the Prescribe screen). Extra room appears only while
  the "Order Confirmed" bar is showing.
- **Why:** A permanent 144px gap let the page keep scrolling into empty space.

### D-09 · View Rx is the customer's source material — 2026-10-08
- **Decision:** View Rx shows each medicine exactly as the customer's prescription had it; doctor edits never change it.

---

## Prescribe screen (opening a medicine)

### D-10 · A full-screen view, not a bottom sheet — 2026-10-07 (button placement revised 2026-10-08, see D-22)
- **Decision:** Opens full screen over the case (like the Rx viewer), one scroll area, laid out like the case page:
  grey background, one white card per block (Schedule · SOS · Duration · Food · Additional instructions).
- **Why:** A long form inside a bottom sheet means two scroll areas, accidental dismissal (losing edits) and no
  proper header. Cards match the case page and make each block easy to find while scrolling.
- **Superseded:** "Prescribe at the end, not pinned, so the doctor scrolls past every section" — replaced by D-22.

### D-11 · Every section open with backend defaults; no collapsed summary — 2026-10-07
- **Decision:** All sections are visible and pre-filled; the doctor reads through them and changes what's wrong.
- **Why:** Apurva wants the doctor to see every field before prescribing.
- **Rejected:** a one-tap summary card ("1-0-1 daily · Change").

### D-12 · Header: medicine name, form under it, Disable on the right, cross to close — 2026-10-07 / 08
- **Decision:** Title = medicine name; grey line under it = **form only** ("Tablet"). Small red "Disable" in the
  header. A **cross** closes the screen.
- **Why:** Form explains the dose and identifies medicines whose names don't say it (e.g. "Metformin 500mg").
  "Prescribe" under the name was redundant. Disable is a different decision from prescribing, made first, so it
  sits away from the Prescribe button (one main action per screen). A cross means "close this task without
  saving"; a back arrow would wrongly suggest edits are kept.
- **Rejected:** "Tablet · Prescribe" subtitle; a coloured form tag (colour is only for status); full-width Disable
  beside Prescribe; a back arrow.

### D-13 · "Prints as" line at the top — 2026-10-07 (revised by D-25: now "On prescription", pinned under the app bar)
- **Decision:** One line showing exactly what will print, updating live.
- **Ongoing:** shown on screen as "Ongoing (6 months)"; the print shows the **period** ("6 months"). Confirmed with
  the medical team. The period is the backend's configured default (per medicine if that ever differs).

### D-14 · How often — 2026-10-07
- **Decision:** Daily · Every X hours (4 / 6 / 8 / 12, round the clock) · Alt days · Weekly · Monthly · SOS only.
- **Why:** Covers more than three doses a day without a fourth slot. Round the clock is the default meaning of
  "every X hours"; exceptions go in the note.

### D-15 · Dose — 2026-10-07 / 08
- **Decision:** One heading, "Dose", for every schedule. Daily shows three rows, **M / A / N** (no evening slot).
  The unit appears only when the form doesn't already say it: syrups "Dose (ml)", inhalers "Dose (puffs)";
  tablets, capsules, drops and injections just "Dose". Creams: "Apply" / "—". Syrup "Other" = a number in ml;
  injection "Other" = units.
- **Why:** Doctors read M / A / N and 1-0-1 every day. The form under the name and the unit are different facts
  (what the medicine is vs. what the numbers count) and only repeat for tablets/capsules/drops — so the unit is
  shown only where it adds information.
- **Rejected:** "Morning · Afternoon · Night (tablets)" heading; full words in the rows; a fourth (evening) slot,
  and evening placed last (prints out of time order, e.g. 1-0-1-1 — a misreading risk); "Schedule" as the heading
  (that's "How often").
- **Tapers and changing doses:** go in Additional instructions; quantity falls back to the backend default.

### D-16 · SOS — 2026-10-07 / 08
- **Decision:** "Also as needed (SOS)" switch under the regular schedule, explained in place ("Extra doses only
  when needed, on top of the schedule above"). When on: its own **Dose** and **Max extra doses a day** (1–4).
  Prints "1-0-1 + SOS 1 tablet (max 2/day)". "SOS only" (no regular schedule) asks Dose and **Max doses a day**.
- **Why:** Regular + SOS is common (e.g. paracetamol). Dose and a daily cap keep quantity calculable.

### D-17 · Duration — 2026-10-07 / 08
- **Decision:** A dropdown-style field (same border as the other fields) showing the value — "Ongoing (6 months)"
  with "Default", or "Changed from default" — and a chevron. Tapping anywhere opens the picker in place:
  numbers 1–7, 10, 14, 15 and Days / Weeks / Months / Ongoing. Tapping the same row closes it. Always has a value.
- **Why:** Most medicines keep the default, so it stays compact. Number + unit covers almost every duration
  without a custom entry. The dropdown look says "editable"; whether it *needs* changing is a clinical call the
  UI makes visible (bold value, "Default" label, Prints as) rather than forcing.
- **Rejected:** a long quick-pick list + Custom; a stepper or keyboard entry; "until next review" (not relevant to
  an e-pharmacy prescription); an underlined "Change" link; a "Change" button inside a tappable card (mixed signal);
  a "confirm duration" prompt (would become a reflex tap).

### D-18 · Food — 2026-10-07 / 08
- **Decision:** After food · Before food · Empty stomach, on one row. Shown for **every** form, optional,
  single-select (tap again to clear), **no default**, printed only if chosen. Label: "Food (optional)".
- **Why:** A rule hiding it by form would be clinically wrong (insulin needs it). A default would print "After food"
  on medicines meant for an empty stomach. Advice data is not used anywhere else, so other advice chips were dropped.
- **Rejected:** multi-select advice chips; hiding by form; "(optional, pick one)".

### D-19 · Additional instructions — 2026-10-07
- **Decision:** Optional free text, printed. Holds tapers, varying doses, "shake well", "rinse mouth", "stop if rash".
- **Why:** Structured fields drive quantity; free text alone can't be calculated and is easy to misread.

### D-20 · Errors and closing — 2026-10-07 / 08
- **Decision:** Required choices always keep a value, so only two errors exist, shown in place when Prescribe is
  tapped: no dose at all (0-0-0) and an empty "Other" amount. Closing after edits asks "Discard changes?"
  (Discard / Keep editing); closing without edits is instant. Tab stays inside the screen; choice groups are
  labelled for screen readers. A disabled medicine shows "Disabled: reason. Prescribing it will enable it again."
- **Rejected:** pop-up error messages; a confirmation on every close.

---

### D-22 · Main action pinned to the bottom, always active — 2026-10-08 (extended by D-28: secondary actions pinned too)
- **Decision:** The one main action sits in a bottom bar on both screens: the case page (Call Patient → Calling… /
  End Call / Call Again → Confirm Order / Transfer / Forward) and the Prescribe screen (Prescribe). Always active.
  Status, briefing script and secondary actions (Schedule Callback, Skip HA) stay in the action card. The bar
  hides when there is nothing to do (case completed / unavailable) and steps aside while typing on a phone.
- **Why:** A button that simply ends where the content ends looks out of place and moves around; a pinned bar is the
  standard mobile pattern (`.tm-actionbar`) and keeps the main action in thumb reach. Verification before Prescribe
  comes from the "On prescription" line pinned under the app bar (D-25), which shows the whole prescription in one line.
- **Rejected:** pinned but greyed out until the doctor scrolls to the bottom — forcing a scroll doesn't make anyone
  read; a disabled button with no reason confuses mid-call; the scroll rule breaks whenever content height changes
  (duration open, errors, SOS, rotation, keyboard, tall phones) and fails keyboard/screen-reader users.
- **Also rejected:** drawing the phone's back / home / recent buttons in the prototype — real phones already show
  their own, fake buttons get tapped, and the 9:16 frame already reads as a phone.

### D-23 · UI audit fixes — 2026-10-08
Own audit of both screens against the design system; Apurva asked to fix everything except the tablet icon (#11, his call).
- **Sheets:** one template everywhere — title + grey cross (close) on the right, no drag handle; optional grey subtitle;
  labels use `tm-field__label`. Discard sheet: Keep editing first, Discard (red) second. Skip HA sheet gets a
  "Select reason" subtitle. Customer-unavailable sheet uses the same template (no big icon).
- **Callback chips:** an even grid (2 columns for dates, 3 for times) with `tm-chip--lg`, so rows don't wrap ragged.
- **Action card:** titled "Call" like the other section titles; the "Post-call action" label is gone. Schedule
  Callback / Skip HA are full-width small secondary buttons, stacked.
- **Closed states:** after Unavailable, Callback or a completed action, the card shows one plain notice
  ("Patient unavailable — case returned to the queue." / "Callback scheduled — …") instead of an empty card.
  Unavailable also pins **Next Order** in the bottom bar (revises D-22, which hid the bar there) so the doctor
  always has a way forward.
- **Patient line:** age and gender only.
- **Disabled medicine row:** only the icon and text fade; the row's own actions stay full strength.
- **Toasts:** one line, short text ("Call ended before 50s", "HA call skipped", …); long text is cut with "…".
- **Prescribe:** labels use `tm-field__label`; SOS "Max doses a day" puts the label above its chips like every other
  field; long medicine names stay on one line in the app bar; text boxes can't be resized by dragging.
- **Rx viewer:** controls use the new on-dark button so they read on the dark surface.
- **Why:** each was a one-off style next to a design-system one, or a state that left the doctor with nothing to do.

### D-25 · "On prescription" line pinned under the app bar — 2026-10-08
- **Problem it solves:** with Prescribe always active (D-22), this line is the doctor's only check of what the patient
  will get. It has two jobs: show the effect of every tap while editing, and be the last thing read before Prescribe.
  As a card at the top of the scroll it disappeared as soon as the doctor scrolled to the fields they were changing,
  and it was styled like a hint (small grey label, regular text).
- **Decision:**
  - **Pinned:** joined to the app bar as one header block (one shadow under both), so it never scrolls away. The
    medicine name above it and the line below read like the entry on the prescription itself.
  - **Name:** "On prescription" (with the Rx icon) instead of "Prints as". The patient mostly gets the prescription
    in the app, not on paper, and "On prescription" says whose document this is.
  - **Visibility:** the line is the strongest text on the screen (16px semibold, dark) on a light brand-blue band;
    the label is small and blue. It briefly turns a deeper blue when the text changes, so a tap lower down is visibly
    reflected (no animation with reduced motion).
  - **Length:** wraps in full; only a long "Additional instructions" text is cut at 3 lines, since the doctor is
    looking at that text in its own box.
- **Rejected:** pinning it above Prescribe at the bottom — on a phone the bottom bar steps aside while typing, so the
  line would vanish exactly when the doctor types instructions that print; it also stacks two bands in the thumb zone.
  Keeping it as a scrolling card — fails the "see the effect while editing" job.

### D-26 · Call didn't connect; no call timer for the doctor — 2026-10-08
- **Decision:** After "didn't pick up" or "call didn't connect", closing the sheet (cross or tap outside) is allowed and
  loses nothing: the Call card says what happened, keeps **Mark as Unavailable**, and the pinned button reads
  **Call Again**. The end-of-call script is hidden until the doctor calls again. The sheet title no longer says
  "Webhook timed out" (system language) — it says "Call didn't connect".
- **Decision:** No call timer anywhere in the doctor's view (removed from the patient strip). The 50s rule still runs in
  the background and unlocks the actions; the timer stays only in the demo controls.
- **Rejected:** making the sheet impossible to close — it blocks the doctor from checking the case before deciding.
- **Kept:** the card title stays "Call" (not "Call actions"): the card holds the call's status and script as well as
  actions, and the main action now sits in the pinned bar outside the card.

### D-27 · No black toasts — 2026-10-08
- **Decision (Apurva):** the small black pop-up messages are gone everywhere; they don't exist in the real app. Each
  outcome now shows where it happens:
  - call ended before 50s → a note in the Call card ("call again or schedule a callback");
  - Schedule Callback without a date/time → red text in the sheet, naming what is missing;
  - prescribed / disabled → the row's tag; HA skipped → Skip HA disappears and the button becomes Confirm Order;
  - 50s passed → the pinned button changes; demo fast-forward and "Logout" say nothing.
- **Kept:** the white confirmation card with Next Order after a completed case.
- Overrides the "toast system must not change" line in `session_handoff.md` §3 (explicit instruction).

### D-28 · Every call action pinned; the page never scrolls by itself — 2026-10-08
- **Problem:** only the main button was pinned (D-22). Schedule Callback, Skip HA and Mark as Unavailable sat in the
  Call card, the last card on the page, so they were off-screen whenever the doctor was at Medicines or Notes. An
  auto-scroll to the card patched this in one moment only (50s passed), so the page sometimes jumped and sometimes didn't.
- **Decision:** secondary call actions sit in the pinned bar, side by side above the main button (one = full width):
  during the call Schedule Callback · End Call; after 50s Schedule Callback + Skip HA · Confirm & Transfer;
  after a missed call Mark Unavailable · Call Again. The Call card keeps only status notes and the script.
  The page never scrolls by itself.
- **Script:** one small label "End-of-call script" and the quote. Dropped the second heading ("Live HA Transfer" /
  "HA Follow-up" / "Closing Script") and its icon — the script and the main button already say which case it is.
- **Trade-off accepted:** the script is no longer pulled into view at 50s; the Call card is last on the page, which is
  the natural end of the consultation, and the pinned button changing marks the moment.
- **Rejected:** auto-scrolling on every action — it yanks the doctor away from notes they are typing mid-call.

### D-29 · New medicine form icons — 2026-10-09
- **Decision (Apurva):** tablet = a tablet drawn at an angle with its score line; syrup = bottle + measuring cup;
  drops = tilted dropper bottle + drop; cream = tube; inhaler = L-shaped puffer. Capsule (`pill`) and injection
  (`vaccine`) unchanged. Drawn from Apurva's reference images, not copied; same grid and stroke as Tabler.
- **Why:** the old tablet (circle with a bar) read as "no entry"; wind lines for inhaler, a test tube for cream and a
  plain drop for eye drops were the wrong objects.
- **Rejected:** flat tablets — a circle with a full bar reads as "no entry", with a short bar as a "minus / remove"
  button, with a side edge as coins; a blister strip reads as a dice face (render 2026-10-09/02).
- **Design-system rule:** RULES.md rule 4 now says one-colour line drawings at an angle are fine; shading, gradients
  and rendered 3D are not. Open: confirm with the design team which icon set SALT uses (README says Tabler; not yet
  verified in Figma).
- Doctor research (icons vs text labels) uses these icons in version A.

### D-30 · Review fixes: dose input, Wrong strength copy, focus — 2026-10-09
From an external (ChatGPT) review, each point verified before acting.
- **Other dose:** the whole entry must be a plain positive number ("7", "7.5", ".5"). "7..5", "7abc", "7,5", "1e2",
  "0", "-2" are rejected in place ("Use numbers only, e.g. 7.5 units"); what the doctor typed is kept; nothing saves.
  Before, "7..5" silently saved 7 units.
- **Wrong strength:** hint was "Will disable and add correct one", but adding medicines was removed. Now it only
  describes the reason ("The ordered strength isn't right"). **Open:** who corrects a wrong strength, and how.
- **Focus:** after Prescribe or Disable, keyboard focus returns to that medicine's row (the list is rebuilt).
- **Not changed:** the review said the pinned Prescribe contradicts "see every section first". That rule was replaced
  by D-22 at Apurva's request; a stale code comment saying "not pinned" was corrected.

### D-31 · Doctors pull orders; "no order" lands on Home — 2026-10-09
> **2026-10-14: wording and exits updated by D-48** — "case", not "order"; "Next Order" → "Request next case"; "Back to Home" after every case; Back before the first call releases the case.
- **Fact (Apurva):** Truemeds can't assign orders to a doctor. The doctor asks for one ("Get next order" on Home,
  "Next Order" after closing an order). Supersedes the push model in `docs/proposals/2026-10-09-sign-in-shift-home.md`.
- **Decision:** a minimal **Home** is where the doctor sits when not on an order: greeting, a "Ready for your next
  order?" card, today's count, pinned **Get next order**. Asking for an order shows "Finding an order…".
  - An order is waiting → the order page opens.
  - **Nothing waiting** (from Home or from Next Order) → Home shows "No orders right now · New orders come in through
    the day" with the time last checked, and the button becomes **Check again**. Never an error, never a dead end.
- **Why:** a failed request is a normal moment (quiet hours), not an error; the doctor needs one obvious next step.
- **Open:** auto re-check every N seconds while on "No orders right now" (would feel like push without backend change);
  earnings on Home; shift capture (next step).

### D-32 · Sign in, request access, OTP, fingerprint unlock — 2026-10-09
> **Partly replaced by D-33 (sign-in screen) and `concepts/2026-10-09-otp-screen-spec.md` (OTP and faster sign-in).**
> Changed: OTP is 4 digits; sign-up opens the existing web form (no Request access, no "under review" state);
> fingerprint unlock is a passkey offered as a checkbox on the OTP screen. The code on this branch still follows D-32.
- **Sign in:** mobile number (+91) → **Get OTP** → 6-digit OTP (one input drawn as boxes, so SMS autofill works; the
  6th digit verifies by itself). Resend after 30 s, then 1 min, then 2 min; 5 wrong tries lock for 15 min with a
  "Call Doctor Ops" line. Unregistered numbers are told so and offered **Request access**; numbers under review are
  told it is being checked. (Telling a stranger whether a number is registered is accepted for a doctor-only app.)
- **Sign up = Request access,** not self-serve: name, mobile, registration number, medical council → the number is
  verified by OTP → "Request received, we'll call you within 2 working days". Ops verifies the registration against
  the medical register before the account works (Telemedicine Practice Guidelines: platforms must verify every RMP).
- **Fingerprint / face unlock:** offered once after the first OTP sign-in ("Sign in faster next time"). When on, opening
  the app shows **Welcome back** and the phone's fingerprint prompt straight away, no SMS. 3 failed tries → "Use OTP
  instead". "Not you?" forgets the account on this phone. Saves SMS cost; OTP only for a new phone, a switched account
  or a failed fingerprint. Production: WebAuthn passkey (works in mobile web and native).
- **Log out:** from the profile sheet, with a confirm; hidden while an order is open ("You can log out after this
  order is closed"). After log out with fingerprint on → Welcome back screen.
- **Prototype rules [MOCK]:** any 6 digits work; 000000 wrong; 111111 expired; numbers starting 90 aren't registered;
  9111111111 is under review. The session is kept on the device, so a refresh doesn't sign the doctor out.
  `?start=case|home|signin|…` opens a given screen (tests use `?start=case`).
- **Design system [PROPOSED]:** `.tm-otp`, `.tm-field__prefix`, `.tm-empty`; icons fingerprint, user-plus, inbox.

### D-33 · Sign-in screen final (replaces the sign-in part of D-32) — 2026-10-09
- **Screen:** Apurva's layout as is. Logo, "Welcome, Doctor.", subtitle "Your partner in thoughtful, affordable care.", Mobile number (+91), helper "We'll send you a verification code by SMS.", **Send OTP**, footer
  "New to Truemeds? Sign up" (opens the existing web sign-up form; no in-app form, no Request access).
- **Errors:** typing problems turn the field red and replace the helper line (empty, under 10 digits, first digit
  not 6–9). Problems after sending show a notice in the same spot and leave the field neutral: not registered
  (info), offline (warning), couldn't send (error), too many requests (warning + button counts down), inactive
  account (error + Call Doctor Ops). No toasts. Pasted or autofilled numbers are cleaned to 10 digits.
- **Not registered:** sign-up requests aren't stored, so one message serves new and pending doctors: "New here? Sign
  up below. Already applied? Our team will call you once you're approved." The keyboard closes on this answer so the
  footer Sign up is visible. Sign up appears once.
- **Accepted trade-off:** the screen reveals whether a number is registered; rate limiting stops bulk checking.
- **Build:** built 2026-10-12 on the draft branch (D-38); merges to `main` with the Home screens.
- **Look:** blue top (brand subtle) with logo and heading, white panel with rounded top for the form, shared with
  the OTP and Welcome back screens. ~~Work screens (the order page) stay plain white.~~ Replaced 2026-10-14 by D-49 (compact tinted case header); logo only on home-base screens (D-42).
- Final renders: `renders/2026-10-09/28`–`29`. Detail: `concepts/2026-10-09-signin-screen-evaluation.md`.
  OTP screen: `concepts/2026-10-09-otp-screen-spec.md`, renders `25`–`27`.

### D-34 · OTP lock applies to mobile number — 2026-10-10
- **Decision:** 5 server-confirmed wrong OTP submissions lock the attempted mobile number, not the doctor's account. The OTP screen keeps **Change number** available during the lock. Resending a code or restarting sign-in does not reset the wrong-try count.
- **Access rule:** A doctor may sign in using another number only after Doctor Ops approves that number for the doctor. Changing number does not itself grant access.
- **Screen consequence:** Keep the locked number's countdown and Doctor Ops action visible; disable OTP entry and verification for that number until its lock expires. Do not present this as an account-wide suspension.

### D-35 · Configurable OTP issue cap — 2026-10-10
- **Decision:** OTP issue cap is configurable. Start at 4 codes per mobile number in a server-enforced limit window, counting initial code and up to 3 resends. Do not reset count when the doctor restarts sign-in or changes number and returns.
- **Open implementation detail:** Set limit-window length and reset rule with backend/ops. Keep wait time server-driven; the 09:42 screen timer is illustrative.

### D-36 · Home screen scope: jobs, rules and what's out — 2026-10-12
- **Detail:** `concepts/2026-10-12-home-jtbd.md` (final jobs to be done, Home states, open questions). Screens not
  yet designed; items marked Proposed there still need Apurva's yes.
- **Home's question:** "Am I taking cases right now, and what do I do next?" Anything else lives in the profile menu.
- **Taking cases:** means the doctor *may request* a case; nothing is pushed. Named "Taking cases", not "Online".
- **Availability setup (2026-10-12):** Show duration choices directly on Home when no availability is active.
- **Duration controls (2026-10-13):** Apurva prefers inline plus/minus controls over wheels or keyboard fields.
  No tap-to-type; keep the keyboard closed. Quick picks use 15 / 30 / 45 minutes in one row and 1 / 2 / 3 hours
  in the next, synchronised with Hours and Minutes controls. Enforce the 15-minute minimum. This approves the
  interaction direction, not the final visual render.
  **Set availability** confirms the duration and starts the countdown. Remove the extra setup-opening CTA and
  setup bottom sheet. After confirmation, show active Home with the next-case action. Returning doctors with
  time remaining see active Home directly. This supersedes the earlier setup-sheet proposal.
- **Duration (clarified 2026-10-12):** Available 24/7. Doctor may start at any time and choose any duration of at least
  15 minutes. Select duration, not a clock end time; show time remaining on Home. "24/7" does not imply a 24-hour
  duration cap. This supersedes earlier end-time chips and "Until 6:00 PM" copy.
- **Next order:** pull model. A request made before the window ends is honoured even if the case arrives after.
- **Window ends during a case:** the case is never interrupted; back on Home, Next order is replaced by Extend or
  Done for now.
- **Today's count:** count only, no earnings. A case counts when its prescription is generated (Confirm).
- **Wallet placeholder (2026-10-12):** Apurva requested a placeholder for future earnings withdrawals, KYC and payouts.
  Show **Wallet · Coming soon**; recommended placement is the profile menu. Current scope is an informational
  placeholder, without balance, money movement or KYC collection. Detailed financial flows remain future scope.
- **Help:** a help icon in the shared header (left of profile) on Home and inside a case. Support v1 is a WhatsApp
  hand-off; calling ops is hidden during a live patient call. App crash / freeze (ANR) reports go to tech.
- **Notifications:** a bell for ops announcements and incentives, on Home only, never inside a case.
- **One phone at a time:** a doctor may sign in on any phone; only one is active.
- **Background:** the app may go to the background during a live case; the case continues.
- **Callbacks go to the pool** (2026-10-10), as the system works today. No callback card on Home; same-doctor
  callbacks parked.
- **Out of scope:** case → Home → case navigation during a live case (still true; leaving before the first call and after closing is defined in D-48); history, statistics, training on Home.
- **Later:** Uber-style case offers (accept/decline, background alerts, explicit opt-in); in-app support chat;
  push alerts for announcements.
- **To verify:** "Looking for a case" auto re-check (OQ-019).
- **Clarified 2026-10-12:** Signed-in session stays valid through an open case; no OTP sheet over a live case.
  Help offers an explicit app-issue report action. Automatic crash/freeze logging continues; app team owns
  technical triage. If Stop is tapped while a Next order request from Home or the prior case page is pending,
  honour the request already sent, block further requests, and stop after it resolves and any assigned case closes.
  If no case is assigned, stop when the request resolves. Show a pending-stop status, not an error. Window expiry
  alone follows the agreed last-second rule and never interrupts a case.

### D-37 · No faster-sign-in recovery sheet in native app — 2026-10-12
- **Decision (Apurva):** Drop the “Finish setting up faster sign-in” Home sheet. Production doctor app is React Native;
  the sheet existed to recover from a Safari web-prompt timing concern and is not part of the native flow.
- **Flow:** After correct OTP, invoke the phone's passkey setup prompt for doctors who opted in. If cancelled or
  failed, let the doctor reach Home; OTP remains available next time. Do not nag on Home.
- **Handoff:** The older concept HTML and render 30 remain historical references, not approved UI screens.

### D-38 · Sign-in, OTP and returning unlock built into the prototype — 2026-10-12
> **Partly replaced by D-44 (OTP keyboard, wrong code, layout) and D-45 (faster sign-in moved off OTP), 2026-10-14.**

- **What:** `#scr-signin`, `#scr-otp` and `#scr-unlock` now follow the approved `ui-screens/` (all states). The old
  6-digit OTP, in-app Request access screens and fingerprint set-up screen are removed. Home is unchanged (interim).
- **Behaviour:** paste-safe number and code fields; keyboard closes on "not registered" and on the 4th code digit;
  Sending / Verifying keep the brand colour with a spinner; the faster-sign-in card is unticked by default and only
  shown where passkeys are supported; a correct code with the card ticked opens the phone's passkey prompt
  (stand-in sheet), and cancelling it still signs the doctor in (D-37). Wrong tries, codes issued and the lock are
  kept per mobile number, so going back or restarting sign-in doesn't reset them (D-34, D-35).
- **Returning doctor:** opens on Unlock; the phone's prompt opens when the doctor taps Unlock (no automatic prompt,
  matching the approved "Ready when you are" screen). Three failed tries close the prompt; "Use OTP instead" stays.
- **[MOCK ASSUMPTION] demo values:** numbers starting 90 not registered, 9222222222 inactive, 9333333333 can't send,
  9444444444 too many codes; codes 0000 wrong, 1111 expired, 2222 can't verify, any other 4 digits work; resend
  waits 30 s / 60 s / 120 s; issue-cap window 10 min; lock 15 min (OQ-017). Demo controls add Offline, Passkey
  supported, unlock method (fingerprint / Face ID / screen lock) and Unlock fails.
- **Contacts:** Sign up → onboarding web form; Call Doctor Ops → +91 86524 24617; Terms and Privacy dummy (OQ-021).
- **Known differences from the handoff:** notice icons use the shared icon set instead of the ⓘ / ⚠ text glyphs;
  sign-in notices are larger than OTP notices, as in the approved renders (worth unifying later).

### D-39 · Format checks (regex) on sign in and OTP: when they show — 2026-10-12
- **Decision (Apurva):** format errors follow one pattern. Impossible input is blocked silently (digits only,
  maximum length). A value that can still become right shows no error while typing; it is checked on Send OTP /
  Verify. A value that can never be right (mobile number starting 1–5) shows its error at once. When two things are
  wrong, the more basic one shows first (first digit before length). Once an error shows, it is re-checked on
  every keystroke and stays until the value is valid.
- **Leading 0** is a dialling habit, not an error; it is dropped once all 10 digits are in ("0 + 9 digits" →
  "Enter all 10 digits.").
- **Server answers** (wrong code, tries left, expired) are not format checks; they clear when the doctor types a
  new attempt.
- **For review:** "That’s more than 10 digits. Check the number." instead of silently cutting an 11+ digit entry
  that isn't a +91 / 0 prefix (`renders/2026-10-12/01`). Not built until approved.

### D-40 · Wheel is the final availability control — 2026-10-13
- **Decision (Apurva):** use the wheel for initial availability setup and Add availability. Remove the tap/plus-minus alternative from active UI handoff and source selectors.
- Keep the quick presets, 15-minute minimum and 15-minute increments. Show “Minimum 15 minutes” once on setup; no repeated reminder on the add-time sheet.
- Existing wheel renders remain approved. Historical comparisons are superseded, not alternative build instructions.
- Error feedback is being audited separately; recommendations are not approved design changes yet. D-39 timing remains in force.

### D-41 · Feedback rules and representative render workflow — 2026-10-13
- **Direction (Apurva):** create thorough shared rules and state mapping first; require README before each render batch; avoid separate images for copy-only states.
- Canonical references: `docs/feedback-rules.md`, `docs/feedback-state-map.md`, `docs/renders/RENDER-README-TEMPLATE.md`. CLAUDE.md and handoff READMEs link these as prerequisites.
- Two error structures: field error and action notice; existing warning/status/success/loading patterns remain distinct semantic feedback. Preserve D-39 timing and D-40 wheel selection.
- Every state requires source/behavior coverage; representative images cover visual/interaction changes and wrapping boundaries. One shared copy registry is the implementation target for HTML/native; not yet migrated.
- Rules/mapping created now. Representative capture plan and repaired visuals await implementation/review; no error screens or shared component tokens changed in this documentation pass.

### D-42 · Two header types; logo only on home-base screens — 2026-10-14
- **Decision (Apurva):** the app has two header types, used by screen type.
  - **Home-base header** — logo on the left (D-02 lockup), actions on the right. Used on **sign-in** and **Home** (all its states).
  - **Task header** — Back + screen title, **no logo**. (2026-10-14: Back only where there is a previous screen — none on the faster sign-in offer or returning unlock, D-47; the case page's Back follows D-48; hero vs compact size, D-49.) Used on **OTP**, the **faster sign-in offer**, **returning unlock**, the **case page** and every other step or task screen.
- **Why:** consistency comes from a predictable header per screen type, not from repeating the logo. Sign-in needs the logo for trust before a doctor types their number; Home is the screen doctors return to all day. On step and task screens the space is worth more for the task (OTP fits above the keyboard only without the logo; the case page needs it for patient context).
- **Rejected:** logo on every screen (costs space where it's needed most); logo on no screen (loses trust on sign-in and identity on Home).
- **Changes:** D-33 "Look" — the blue band + white panel stays shared with OTP and returning unlock, but the logo no longer appears on those screens. D-02 (which lockup) unchanged.

### D-43 · Screen layout and type scale — 2026-10-14
- **Decision (Apurva):** every mobile screen follows the central layout rules in `design-system/RULES.md` §8:
  - **Type scale, 4 levels:** L1 screen title 32/40 semibold · L2 key content 16/24 · L3 supporting 14/20 secondary colour · L4 fine print 12/16 secondary colour. Only the screen title is large; buttons keep their design-system style.
  - **Spacing:** one side margin (24) on every screen; only three gaps — tight 8 (label↔field, field↔helper), related 16 (within a group), section 32 (between groups). Spare space goes between content and a pinned button, never inside a group.
  - **Button placement:** on screens where the doctor types (sign-in, OTP), the main button sits **inline, directly under the content**, so it stays visible above the keyboard without moving. On screens without typing (faster sign-in offer, Home), the main button is **pinned to the bottom**.
- **Why:** spacing and text sizes had been set by eye per screen, so screens drifted and nothing led the eye. A pinned button on typing screens either jumps with the keyboard or leaves a gap above it (tested in concepts v2a).
- **Rejected:** pinned bottom button on sign-in/OTP; auto-opening the keyboard on sign-in (D-33 layout kept as approved).

### D-44 · OTP screen v2 — 2026-10-14
- **Decision (Apurva):**
  - **Header:** task header (D-42). Title "Verify your number"; one line "Sent to +91 98765 43210 · **Change**".
  - **Code:** four boxes over one real input (no visible "Verification code" label; the screen-reader label stays).
  - **Keyboard:** opens when the screen loads and **stays open** after the 4th digit.
  - **No auto-verify:** the doctor taps **Verify & sign in**.
  - **Wrong code:** the entered digits **stay visible** with red borders and the error below; no blue focus box. The **first new keystroke replaces the whole code** and clears the error. Keyboard stays open.
  - **Notice:** directly under the boxes. **Resend line** under the notice, one centred line: while waiting "Didn't receive it? **Resend in 0:30**" (timer slightly heavier, fixed-width digits, not tappable); when available "Didn't receive it? **Resend code**" (brand link, 44pt tap area).
  - **When to show resend:** whenever the doctor can still act (typing, wrong code, couldn't verify, expired — on expired "Resend code" is available at once). **Hidden** when resend is blocked (too many resends) or the number is locked.
  - **Consent line** (Terms / Privacy) sits directly above the button and shows **only when Verify is possible** — hidden when locked.
  - **Locked:** keyboard closes, boxes disabled, warning notice carries the countdown and "call Doctor Ops", Verify shown disabled so nothing jumps when the lock ends. No resend line, no consent line.
  - **Faster sign-in card removed** from OTP (see D-45).
- **Why:** the old screen stacked 11 items of similar weight above the button and floated the button mid-screen. Keeping the wrong digits lets the doctor spot a typo or an old SMS; replace-on-first-keystroke keeps retyping instant.
- **Rejected:** auto-verify on the 4th digit; closing the keyboard on the 4th digit; clearing the boxes on a wrong code (empty red boxes signal an error with nothing in them, and blue + red sends mixed signals); keeping the logo on OTP.
- **Changes:** D-38 "keyboard closes … on the 4th code digit" and "faster-sign-in card … ticked" are replaced. `concepts/2026-10-09-otp-screen-spec.md` is historical for layout. D-34, D-35, D-39 unchanged.

### D-45 · Faster sign-in offered on its own screen after sign-in — 2026-10-14
- **Decision (Apurva):** after the **first successful OTP sign-in on a device**, if the phone supports it and faster sign-in isn't on, show one screen: "Skip the OTP next time" with three short reassurances, **Turn on faster sign-in** (primary, pinned) and **Not now** (quiet).
  - Turn on → phone's own prompt → Home. Cancelled or failed prompt → Home, no error (D-37 still holds: no nagging on Home).
  - Not now → Home. Offered again later (when: OQ-023) and always available in Profile. No Back on this screen; the phone's back gesture = Not now (D-47).
  - Wording matches the phone: "Face ID" on Face-ID iPhones, "fingerprint" on fingerprint phones; never suggest Truemeds stores biometric data.
- **Why:** it can't go unnoticed, so it drives adoption (the point is cutting SMS OTP cost); a pre-ticked or easy-to-miss checkbox on OTP risks a sneaky opt-in; the phone's prompt makes sense right after a deliberate "Turn on". It also declutters OTP.
- **Rejected:** checkbox card on OTP (approved 2026-10-09, now replaced); light opt-in row on OTP.
- **Changes:** replaces the OTP opt-in in D-38 and the OTP spec. D-32's original "offered once after the first OTP sign-in" idea is effectively restored, as a native screen.

### D-46 · Phase A review decisions; locked layout specs — 2026-10-14
- **Decision (Apurva), LOCKED:** these are fixed in the design system and must not be changed per screen. Guard: `ui-screens/feedback/check-locked-specs.py` (fails on any violation). Rules: `design-system/RULES.md` §8, "Locked specs".
  - **L1** OTP code boxes: square 56×56, 24px digits, one tight centred group, gap 8. Never stretched, never 16px digits.
  - **L2** Loading primary buttons: brand-blue fill, white label, white spinner, on every screen. Never grey or pale.
  - **L3** OTP keyboard stays open during "Verifying" (D-44). Only locked and expired-and-resend-limited close it.
  - **L4** Field helper and field error text: 14/20.
  - **L5** Notice text: 14/20.
  - **L6** Sign-in logo-to-title gap: 48 (3xl), home-base hero gap.
- **Other phase A decisions:**
  - Disabled buttons keep the design-system disabled style. They are exempt from contrast (WCAG 1.4.3).
  - too-many-resends: Verify stays enabled; an empty tap shows the empty-code error. No change.
  - expired-and-resend-limited: locked treatment (empty disabled boxes, keyboard closed, Verify disabled, no consent, no resend line). Copy: "This code has expired. Request a new code in 9:42, or call Doctor Ops." (messages.json, approved).
  - Timer format is m:ss with no leading zero (9:42, never 09:42), everywhere.
  - Keep at least 16px between the inline main button and the keyboard. If content does not fit, it scrolls.
- **Changes:** D-43 helper and notice sizes superseded by L4 and L5 (14/20). D-44 slot sizing superseded by L1.

### D-47 · Phases A–C final review decisions — 2026-10-14
- **Decision (Apurva), from the final review of the layout-v2 renders** (`docs/reviews/2026-10-14-final-review-ABCD.md`):
  - **Locked, added to D-46's list:**
    - **L7** Field helper/error text aligns with its field: left under full-width fields (sign-in), **centred under the centred OTP code boxes**.
    - **L8** Screen titles wrap **balanced** (no single word alone on the last line, e.g. "Skip the OTP next / time").
    - **L9** **Value display** (e.g. Home "Time remaining" value): 32/40 semibold, fixed-width digits. A component, like the OTP digits — not screen text, so outside the four-level type scale.
  - **Titles never end with a full stop** ("Welcome, Doctor", "Hello, Dr. Apurva", "Consult on your schedule", "Ending availability").
  - **Faster sign-in offer (B):** **no Back** — it appears right after sign-in, so there is nothing to go back to; "Not now" is the exit and the phone's back gesture = Not now. Copy approved as drafted. The three reassurance icons are **neutral grey** (blue means "tap me"); the hero icon tile stays blue. Enabling: brand busy primary, "Not now" disabled.
  - **Returning unlock (B):** **no Back** — it's the first screen when the app opens; "Not you? Switch account" leads to sign-in. Title is the greeting "Hello, Dr. Apurva". Unavailable notice: "Faster sign-in isn't available on this phone right now." (no repeat of the "Use OTP instead" button).
  - **Home (C):**
    - Bug: helper text ("Minimum 15 minutes") must never be clipped or hidden under a notice; content scrolls. The guard checks for clipped text.
    - **Ending availability (stop-pending): no "Time remaining" row** — the title, subtitle and notice already explain; a 0:00 or live timer would contradict "ending".
    - The quiet "Ending…" action has **no spinner**; spinners belong to the primary loading button (L2).
    - Copy: noCases "No cases right now. Try again in a minute." · stopPending "Finishing your last request. Availability ends after that." · expiredPending "Availability has ended. Your last request is still active." · unknownResult "Checking whether your case request went through…" · idleExpired and manuallyEnded approved as drafted.
- **Why:** each point came from reviewing the rendered screens; locking L7–L9 stops the review loop re-arguing them.
- **Amended after the final renders (Apurva, 2026-10-14):**
    - Home stop-pending and expired-pending: the hero subtitle repeated the notice. Subtitle becomes **"You won't get new cases."**; the notice keeps the D-47 copy.
    - Returning unlock unavailable: the notice is **neutral information (N1), not a red error** — the doctor did nothing wrong and "Use OTP instead" is right below.
    - Home expired-pending: the title already says availability has ended, so the notice becomes **"Your last request is still active."**
    - **Wheel regression fixed back to D-40:** the layout-v2 rebuild replaced the approved wheel (one light-blue selection band across both columns, large blue selected values — `ui-screens/home/availability_wheel.png`) with grey boxes and small dark values. Not a decision; restore the approved wheel everywhere it appears (setup, setup failed, idle expired, manually ended, Add availability sheet). When the doctor spins the wheel instead of tapping a chip, the band is the only sign of the selection.
- **Changes:** D-42 task header Back is now "Back where there is a previous screen" (see D-49). D-45 offer has no Back.

### D-48 · Leaving a case: Back by stage, end-of-case exits, "case" wording — 2026-10-14
- **Problem (Apurva):** once a doctor opens a case there is no way back to Home — the case page only moves forward, and "Next Order" chains case to case. Home now holds availability (time left, Add time, End availability), so the doctor must be able to reach it.
- **Decision (Apurva):** the case page has a **Back** in its header, and the phone's back gesture behaves the same. Back always means "leave this case"; the outcome depends on the stage:

  | Stage | Back (header or phone gesture) |
  |---|---|
  | Case assigned, **no call attempted** | Confirmation sheet → **release the case** → Home |
  | Call **attempted or connected**, until the case is closed | **Blocked.** Header Back is hidden; the back gesture shows a calm, neutral message (not an error): "Finish this case first. Then you can go back to Home." |
  | **Case closed** | Straight to Home, no sheet |

  - **Release only before the first attempted call.** Once a call is attempted (even if not connected), the case is closed through the flow (no pickup, callback, etc.), never released.
  - **Confirmation sheet:** title "Leave this case?" · text "It goes back to the queue for another doctor." · primary "Release case" · quiet "Stay on this case".
  - **End of a case:** primary **"Request next case"** + secondary **"Back to Home"**, stacked in the pinned bar (as on Home). The completion confirmation sits at the top of the content, medicines shown as prescribed, and its title names the path just taken (2026-10-14): **"Prescription confirmed"** (Cat4, HA skipped) · **"Transferred to HA"** (value meds) · **"Forwarded to HA"** (non-value meds). If availability ended during the case, only **"Back to Home"** (Home then shows the expired state; D-36: a case is never interrupted).
  - **App closed / phone off mid-case:** reopening goes **straight back into the open case**.
  - **Help** stays in the case header at every stage (support while stuck); no logo, no profile button (logout is already blocked during a case, D-32).
  - **Wording: "case", never "order",** for the doctor's unit of work in the UI ("Request next case", "Release case", "Leave this case?"). The customer order ID stays ("Order 12345"); final CTA labels are in D-50.
- **Why:** Back is the control every doctor already knows, and the native back gesture must do something; the confirmation sheet guards against accidental releases. In a pull model an untouched case should return to the pool quickly rather than sit parked. Blocking during a call protects the locked consultation flow and the valid-call gate.
- **Rejected:** a separate "Release" header button (Back is clearer); parking a case and resuming from Home (patients wait, doctors hoard); a visible Back that only errors during a call (feels broken).
- **Backend dependency:** releasing (unassigning) a case and restoring an open case after reopening — OQ-024, OQ-025.
- **Changes:** D-31 "Next Order" → "Request next case", and Home is reachable after every case. D-36 "Out of scope: case → Home → case navigation during a live case" still holds (no leaving mid-case); leaving before the first call and after closing is now in scope.

### D-49 · Case page header: compact blue-tinted task header — 2026-10-14
- **Decision (Apurva):** the case page continues the blue-tint theme with a **compact** task header: brand-subtle tinted, sticky, holding **Back** (per D-48 stage), the **patient's name** (20/28 semibold, `.tm-text-h1`), age/gender and the case number underneath, and **Help** on the right. No logo, no profile button. Content scrolls on white with its cards.
  - Task headers come in two sizes: **hero** (sign-in flow, OTP, unlock, faster sign-in offer — 32/40 title in a tall band) and **compact** (dense work screens such as the case page — 20/28 title in a short sticky band). RULES.md §8.5.
  - **Meta on two lines** (Apurva, 2026-10-14): "54 · Male" / "Order <id> · <value>", inside the same fixed header height — one line truncated the order value at 360 wide.
  - **Order details row:** "Order details ⓘ" (one tap target, left) + "View Rx" (right) sit in a slim row at the top of the content and scroll away. "Order details" because it opens order data (created, delivery, payment). "View Rx" and "Back to Home" keep their wording.
  - The compact header carries the patient identity, so the **D-07 compact strip is retired**; D-07's no-jump rule still applies (the header never changes height while scrolling).
- **Why:** a tall hero band and a 32px name would push medicines and call actions down on the busiest screen; a compact tinted header keeps the app's look without costing space.
- **Process:** concept renders first (top, scrolled, during a call, the Leave sheet, end of case, end of case with availability ended) for Apurva's review; build only after approval. Header, type and spacing only — no consultation logic, CTA or flow changes.
  - **Concepts use the real case page** (Apurva, 2026-10-14): a copy of `index.html` with only the header changed, driven by its own scenarios and states — real medicines, notes, Call card, script and pinned action bar (D-22, D-28). No invented sections or buttons. The first concept round invented content and an in-call "Prescribe" button and was rejected.
- **Changes:** D-33 "Work screens (the order page) stay plain white" is replaced by this entry. D-07 strip retired.

### D-50 · Final case CTAs: labels and tracking — 2026-10-14
- **Decision (Apurva):** the final button labels change; the routing matrix (`project_truth.md` §5) does not.

  | Case type / HA status | Old label | New label |
  |---|---|---|
  | Cat4 | Confirm Order | **Confirm prescription** |
  | Pilot, HA already skipped | Confirm Order | **Confirm prescription** |
  | Pilot, value meds + HA required | Confirm & Transfer | **Confirm & transfer** |
  | Pilot, non-value meds + HA required | Confirm & Forward | **Confirm & forward** |
  | Skip HA (secondary) | Skip HA Call | **Skip HA call** |

  - **Transfer / forward stay as two verbs.** The case always goes to an HA, and nothing changes on screen for the doctor, but the verb (with the end-of-call script) tells the doctor which journey to explain to the customer. No "to HA" suffix — always HA, so it adds length for nothing.
  - **Order ID stays:** the case-page line keeps "Order 12345 · ₹1,240" — the order ID is the reference shared by the customer's order and the doctor's case.
  - **Sentence case** on all buttons, like every other button in the app.
- **Tracking (Apurva):** each of the four paths (Cat4 · Pilot value-meds HA · Pilot non-value-meds HA · Pilot HA skipped) must be distinguishable in analytics, because each path has different later steps in the funnel. Cat4 and HA-skipped share a label, so the event can never be derived from the button text. Renaming a label never renames an event. Separate events vs one event with a flow field: Engineering's choice.
- **Why:** "Confirm Order" names the customer's order, not the doctor's act; the act is issuing the prescription (D-36 counts a case as done at that point). "Confirm the case" was considered and rejected — vague, reads like accepting the case.
- **Changes:** resolves OQ-026. Labels in `index.html` change only when the case page is rebuilt after Apurva approves the D-49 concepts.

### D-51 · Phase D concept review — 2026-10-14
- **Decision (Apurva), from the full phase D concept renders** (`docs/concepts/2026-10-14-case-page/v2/full/`):
  - **Button order (RULES §8):** in the case page's pinned bar the **primary sits on top**, at thumb reach; secondary actions sit **below** it (two secondaries side by side in one row). Applies to every bar state: during the call, after 50s, after a missed call. **Replaces D-28's "secondary actions above the main button".**
  - **Prescribe screen header:** keep the **white** header (name, form, Disable, cross). The tinted header proposal is rejected — taller, empty space, and it merges with the tinted "On prescription" band into one blue block. The band keeps its normal colour in every state (incl. dose error).
  - **HA transfer banner on mobile:** shown as a neutral notice above the medicines on Pilot HA-required cases. Display only, no logic change.
  - **Patient unavailable:** no sheet; go straight to the end-of-case card "Patient unavailable" with a **neutral icon** (not a green tick) and the usual exits. "Patient", never "customer".
  - **Callback scheduled card** shows the time: "Callback today at 3:00 PM".
  - End-of-case is the **card** (D-48); D-23's "one plain notice in the action card" is superseded on this point.
  - **Closed case:** header Back is **hidden** ("Back to Home" in the bar is the exit; phone back gesture → Home). The case content becomes **read-only and muted** (no chevrons, nothing tappable) but stays readable; the card and the bar are the only live elements. Replaces D-48's "Case closed: header Back straight to Home".
  - Closed medicines: prescribed ones show Prescribed, disabled ones Disabled. "Back to Home", "View Rx", "Prescription confirmed" confirmed.
  - Fixes: stray blue outline on bottom sheets and the glow ring on "Calling…" removed; Order details labels in sentence case; Prescribe Duration card gap matches other cards; pinned-bar secondary buttons 44px tall; "On prescription" band text/background pair fixed centrally to AA.
  - Out of this pass: transfer-failed alert (needs its own spec — open question), desktop side panel. Keyboard states checked on device later. Mock Rx paper exempt from contrast.

- **Addendum (Apurva, 2026-10-14): concepts approved; phase D is rendered from the concept file.**
  - The phase D concepts are approved by Apurva. Phase D is rendered and reviewed from `docs/concepts/2026-10-14-case-page/v2/concept.html` (the screen file, like `ui-screens/*.html` for A–C).
  - `index.html` is **not** edited in this loop. It will be rebuilt fresh from the approved concepts as a separate, planned step after A–D are approved, keeping the existing consultation logic.

### D-52 · Design system review adopted; doctor-portal specifics and phase D fixes — 2026-10-15
- **Decision (Apurva):** the design-system review (`docs/reviews/2026-10-15-design-system-review.md`) is adopted. Common rules now live centrally in `design-system/RULES.md` §8.5–8.6 and **§9 (Components and states)** and `beyond-salt.md`: four button roles + call end, one button height per group, **48px tap targets**, chips wrap / one grid size, read-only rows, reserved tag width, status card, **one bottom-sheet template** (no drag handle), **dark toast** only where nothing on screen can show the result, edit-screen and viewer headers, states checklist, formats, accessibility, out of scope.
- **Doctor-portal specifics (this project only):**
  - Status tags: **Prescribed** = success · **Pending** = warning · **Disabled** = neutral. "Pending" stays on cases closed without a prescription (e.g. patient unavailable).
  - Status card titles by ending: Prescription confirmed · Transferred to HA · Forwarded to HA · Callback today at 3:00 PM (chosen date/time) · Patient unavailable (neutral icon).
  - **End call** uses the call-end role (solid red). Mark as unavailable and Disable use the destructive role (red outline).
  - Quiet role: Back to Home, Stay on this case, Not now, End availability.
  - Sheets on the template: Leave this case · Missed call · Schedule callback · Skip HA call · Disable medicine · Discard changes · Add availability · End availability · Profile / Logout.
  - Header use: Prescribe = edit-screen header (white, ✕, Disable); Rx viewer = viewer header.
  - **D-27 adjusted:** the principle stays (show the outcome where it happens), but a **dark toast** is allowed where nothing on screen can show it: "Time added" (Home) and "Finish this case first. Then you can go back to Home." (phone back during a call).
  - **D-51 changed:** the HA transfer notice on the case page is **dropped** — the button label and the end-of-call script already tell the doctor.
  - Clinical options (dose values, injection "1 / Other", error copy that adapts to ml / units) stay as they are; the doctor chooses. Only their look changes.
- **Phase D fixes (from the round-3 audit):** compact header content moves to the left margin when Back is hidden; no icons on side-by-side bar buttons; SOS grids use the same chip size as the dose grid (3 options in the 4-column grid, not stretched); food chips wrap at 390 with normal padding ("Empty stomach" to the second line); Rx viewer title never overlaps the zoom tools; Disable sheet titled "Disable Metformin 500mg" (sentence case, no repeated line); order details expanded inside a white card; tag width reserved; mock data consistent (order dates current, B12 Rx line matches its schedule); missed-call sheet stays, on the template.
- **Missing phase D states to design and render:** case loading · case failed to load · offline during a case · Confirm in progress · Confirm failed · Release failed · callback failed to save · Rx failed to load · order with no medicines · very long patient and medicine names (360).
- **Process:** the central components are updated once, then phases A–D are all re-checked against RULES §9 and re-rendered; **A–D are promoted to `ui-screens/` together** after Apurva's approval (A–C promotion paused until then).

### D-53 · Standards pass decisions; timer format; copy approved — 2026-10-15
- **Decision (Apurva):**
  1. **Timer format:** availability timer shows h:mm:ss from one hour up (1:00:00, 2:30:00); m:ss below an hour (9:42, 30:00). OTP and other timers stay m:ss. This amends D-46 (which said m:ss everywhere) for the Home availability timer only.
  2. **Approved copy kept:** "That code isn’t right. 2 tries left." (OTP, D-44) and "Faster sign-in isn’t available on this phone right now." (unlock unavailable, D-47). No next-step wording added.
  3. **Proposed copy approved as written:** the ten new case and Rx states (`case.loadFailed`, `case.offline`, `case.offlineAction`, `case.confirming`, `case.confirmFailed`, `case.releaseFailed`, `case.callbackFailed`, `rx.loadFailed`, `case.noMedicines`, plus the new "Time added" toast). "Proposed" marks removed from `feedback-state-map.md` and `messages.json` metadata.
  4. **Section C calls of the standards pass accepted, with two changes:**
     - (a) **Back to Home** is the **primary** when availability has ended (the only action). In every other ending it stays quiet.
     - (b) **Offline and confirm-failed notices sit inside the pinned bar**, directly above the buttons, so they are visible without scrolling (7b.4).
  5. **Concept styles:** the concept loads its own copy of the shared stylesheet (`docs/concepts/2026-10-14-case-page/v2/concept-styles.css`) with every rule that restyles a central component removed. `styles.css` and `index.html` are unchanged.
- **Why:** the timer needs the hour form to stay readable past an hour; approved copy should not be re-argued; the ending and bar decisions follow the 7b.4 and 7.6 checks.
- **Central changes used (design system, rebuilt 2026-10-15):** `.tm-field` gap 8; `.tm-field__control` min 48 with the input filling it; `.tm-field--readonly` and `.tm-readonly`; `.tm-notice .tm-icon` 20px; `.tm-chip-grid--3`; `.tm-header-task--compact` (+ `__row`, `__title`, `__meta`, `--no-back`); `.tm-btn--link` min 48.
- **Changes:** amends D-46 (timer format, Home only). Replaces the D-51/D-52 wording on Back to Home in endings (primary only when availability has ended) and the placement of offline and confirm-failed notices (in the bar).

### D-54 · Full audit fixes: case bar, medicine rows, call outcome, sheets, offline, copy — 2026-10-15
- **Source:** Apurva's review of the round-14 renders and Claude's full audit (`docs/reviews/2026-10-15-full-audit.md`, 104 states at 360 and 390). Option renders: `docs/renders/2026-10-15-standards/D/options-case-bar/`.
- **Decision (Apurva):**
  1. **Case bar after the HA question:** primary on top (Confirm & transfer / Confirm & forward / Confirm prescription), then one row of two equal secondaries with icons: **📅 Callback** · **⏭ Skip HA** (calendar, player-track-next). No three-button stack at any width. **📅 Callback** also replaces "Schedule callback" on the on-call and call-ended-early bars (full width when alone). The sheet it opens keeps its title "Schedule callback". Replaces the D-50 labels "Schedule callback" / "Skip HA call" on buttons; tracking events unchanged (D-50: renaming a label never renames an event).
  2. **Medicine rows on the case page (live and closed):** line 1 the medicine name, full width; line 2 **Qty** (14/20 semibold, secondary) on the left and the status tag on the right. No dose, frequency or duration on the case page — that lives on the Prescribe screen.
  3. **Injection dose options:** 1 · 2 · 3 · Other (was 1 · Other). Daily slots for injections: 0 · 1 · 2 · 3.
  4. **Call outcome in the bar:** when a call ends early, isn't picked up or doesn't connect, the reason sits as a warning notice inside the pinned bar, directly above the buttons: "Call ended before 50 seconds." · "Patient didn't pick up." · "Call didn't connect." (the old "— call again or schedule a callback" ending is dropped; the buttons say it).
  5. **Call card position:** before the call, the medicines come first. **From the moment the call connects** (on call, after the HA question), the Call card with the end-of-call script moves above the medicines.
  6. **Confirmation sheets, one rule:** the action the sheet asks about on top — red outline if it can't easily be undone, primary otherwise — and "stay" as quiet text below. Leave case and End availability unchanged; **Discard changes?** becomes Discard (red outline) on top + Keep editing (quiet). Missed call is a choice, not a confirmation, and stays.
  7. **Offline is a warning (yellow) everywhere** — it blocks the main action. The case page changes from neutral to warning; sign-in, OTP and Home already use it. Neutral stays for side information only.
  8. **Copy:** "Please" dropped from three messages — "We couldn't send the code. Try again." · "We couldn't send a new code. Try again." · "Couldn't request a case. Try again." ("Too many attempts on this number. Please wait before trying again." keeps it.) Busy labels end with "…": **"Verifying…"**, **"Sending OTP…"**.
  9. **Home after availability ends:** "Time remaining 0:00" stays.
  10. Old phase D renders moved to `docs/_superseded/`; one current set: `docs/renders/2026-10-15-standards/D/final/`.
- **Design system (central, done by Claude 2026-10-15):** focus outline only on buttons, links and tappable rows (text fields and the OTP code use their own border; sheets focused by script show none) — fixes the blue frame round the OTP boxes, the blue line on every sheet and the square ring inside focused fields; icons on a side-by-side pair when both carry one; row second line `.tm-row__line` / `.tm-row__fact`; RULES §9.1–9.5, 9.8 updated (busy "…", grids start at their label, confirmation sheets, notice types).
- **Why:** each point fixes a fault found in the full-size audit or a clearer pattern Apurva chose from rendered options.
- **Changes:** D-50 button labels (secondaries only), D-51/D-52 "no icons on side-by-side bar buttons", D-52 injection "1 / Other", D-53 case offline pattern (neutral → warning).

### D-55 · Approval of the D-54 open items — 2026-10-15
- **Decision (Apurva), approving the open items listed in `<phase>/NEEDS-APURVA.md` after round 15:**
  1. **Grid chip sizes:** every option grid in a section has the M/A/N chip width (63px at 390) and starts at its label's left edge. Reconciles D-54 D6 (no indent) with checklist 5.4 (one chip size per screen). The indent rule for these grids is removed; the M/A/N grid is unchanged.
  2. **Duration picker and time chips at 360:** the central grid-chip padding (8px sides) is done (Claude, 2026-10-15). Duration **units** (Days · Weeks · Months · Ongoing) are words, so they become free chips that wrap; duration **numbers** stay grid chips at the shared size. The local time-chip padding is removed. (Corrected by Claude, 2026-10-15: the first wording deferred this to the design team.)
  3. **Side margin (R3):** exempt text after a leading icon (the offer points, where the icon is the left edge), right-aligned helper text (the Home wheel helper) and centred titles (the unlock greeting). Designs unchanged.
  4. **Profile / Logout sheet:** not built. It is not in the Home screen files; per D-54 it is built only when it exists there.
  5. **"Call didn't connect":** the call did not connect and the case stays open. The retry sheet shows "Call didn't connect" (app `timeout` path); the retry sheet offers Retry call / Mark as unavailable, the same as no pickup.
  6. **Native copy:** `ui-screens/native/messages.ts` is regenerated by the native owner, not here (no native changes in this pass).
  7. **Old renders:** superseded phase D renders moved (not deleted) to `docs/_superseded/`: the standards-pass rounds 1–14 to `2026-10-15-phase-D-rounds/`, and the 2026-10-14 layout-v2 D renders to `2026-10-14-layout-v2-D/`. Current set: `docs/renders/2026-10-15-standards/D/final/` plus `options-case-bar/` and `round-15/`.
- **Why:** the grid and R3 items were conflicts between checklist lines and the approved designs; the others were open questions with a stated recommendation.
- **Changes:** D-54 D6 (indent removed, start at label edge kept); checklist 5.4 and R3 exemptions apply to the guard only.
- **Addendum (Claude, 2026-10-15, round-16 audit):** when a call ends early the script is hidden, so the Call card would be empty; the Call card therefore moves above the medicines only while the call is live or after the HA question, and is hidden when it has nothing to show.

### D-56 · Rebuild from scratch; app logic extracted; calling model — 2026-10-16
- **Decision (Apurva):**
  1. **Rebuild the prototype from scratch** (not by extending `index.html` / `app.js`, which were not built to scale). Order: approve `ui-screens/app-logic.md` (the rules, extracted from the old code) → redesign the calling screens → rebuild checklist → build → check against the approved pictures.
  2. **Confirm is blocked while any medicine is Pending** (all three confirm buttons). The button stays tappable; on tap a notice in the bar says "Prescribe or disable {n} medicines first." and the page scrolls to the first Pending medicine. Callback, Skip HA and Mark as unavailable stay allowed.
  3. **Phone switched off / wrong number:** the case closes as **Patient unavailable**; the doctor gets Request next case; the lead resurfaces later (backend). No reason line on the card — the doctor heard it on the call and hang-up causes can't be relied on.
  4. **No queue message:** the case does go back to the queue, but the doctor is never told.
  5. **Calling, first release = Knowlarity click-to-call:** the doctor's phone rings first, the doctor ends the call on the phone; **no End call in the app**. New state: doctor didn't answer (leg 1 not connected) — to confirm with Knowlarity. In-app (VoIP) calling explored later (OQ-027). The approved calling screens (D-48–D-54) are redesigned in a separate thread.
  6. **Demo:** one prototype with a demo switch between the calling modes; only the calling part differs.
  7. **Quantity (clarified):** the Prescribe screen shows **no Qty** (the doctor doesn't set it, D-06); Qty is shown **read-only on the case page rows** (D-54).
- **Why:** the old prototype had grown by patching; the rules are kept, the code is not. The calling screens assumed the app controls the call, which isn't true with click-to-call.
- **Changes:** D-48/D-51/D-54 calling states (Calling, On call with End call) to be redesigned; everything else in D-42–D-55 stands.

### D-57 · project_truth rewritten; transfer vs forward defined — 2026-10-16
- **Decision (Apurva):**
  1. **`project_truth.md` rewritten** (v2.0) as a one-page description of what we're building: what it is, who uses it, the doctor's day, current rules, calling, where detail lives. "LOCKED" and "never" wording dropped — rules are the current rules until Apurva changes them. The old v1.0 scope line ("consultation workflow only") was a set-up default, never Apurva's decision. Old §7 test scenarios live in `ui-screens/app-logic.md` §11; old §9 "never invent" moved to `CLAUDE.md`.
  2. **Transfer vs forward (answers OQ-007):** *transfer* = the patient is handed to an HA on the same call; *forward* = an HA calls the patient back separately. **If a transfer fails, the case goes as a forward.** What the doctor sees when a transfer fails stays open.
  3. **Later, not this version:** earnings (Wallet in Profile), pushed cases (may be explored; today cases are only requested), calling inside the app. Prescriptions-today count stays on Home.
- **Why:** the old file described the June single-screen prototype and mixed product truth with instructions to Claude and test setup.

### D-58 · Calling with a telecom partner (click-to-call): states, gate and ways out — 2026-10-19
- **Decision (Apurva):**
  1. **Telecom partner, one at a time** (Ozonetel or Knowlarity; no automatic fallback between them). Leg 1 = doctor, leg 2 = patient; the partner reports each leg separately. The doctor ends the call on the phone; **no End call in the app**.
  2. **Attempted call = leg 2 answered.** A failed request, a doctor who didn't answer, or a patient who didn't answer is not an attempted call.
  3. **Gate time is a setting** (today 50 s); copy reads it.
  4. **Transfer cases:** our app counts from the moment the patient answers; Confirm & transfer appears on the live call. Our count is the truth; the partner's duration is for reporting only. **Other cases:** next actions unlock only after the partner's result.
  5. **Leg 2 failed** (no answer, busy, rejected, unreachable, invalid) → the case closes as **Patient unavailable** automatically; Request next case. Busy/rejected treated as no answer, accepted risk for simplicity.
  6. **Every call that isn't valid** (before the gate, dropped, or result not received) → **Call again · Callback · Unavailable**; no retry limit. "Not interested" is not a new outcome — Unavailable is the way out.
  7. **Result not received:** backend asks the partner first; then Confirm is **not shown**. A late result updates the screen. Repeated problems → the doctor uses **Help**. No outage mode.
  8. **Transfer:** hung up after the gate before transferring → goes as a forward with an explanation; HA didn't join → live notice, then "Prescription confirmed. The HA will call the patient later." Skip HA during a transfer call → "HA call will be skipped."; Confirm shows busy until the result.
  9. **On call:** Callback only on transfer calls (other cases schedule after the call). Bar for other cases = **"On call…"** busy button, static phone icon, no animation.
  10. **Three actions** use the case page's existing pattern: primary on top, two secondaries side by side (**Callback · Unavailable**).
  11. **Release** (Back before the first attempted call, D-48) is **not decided** — it was discussed, never agreed. Parked with `a-leave-sheet`.
  12. **Order categories (answers OQ-009/OQ-010):** Cat4 (= doctor category 4) — doctor call only · Valid Rx — HA call only (does not reach the doctor app) · Pilot — doctor and HA: **Value Meds** = one call, doctor transfers to the HA; **Non-Value Meds** = two separate calls; which one depends on HA availability.
  13. **Misuse of Unavailable** is handled by ops (per-doctor rate, SOP), not by app friction.
  14. **Update 2026-10-23 — simplified flow (temporarily approved; Apurva to verify with Engineering and Ops):**
     - During the call the bar shows the existing busy **"Calling {name}…"** button for the whole call; separate "Connecting" and "On call" states are dropped. New layouts reduce to the three actions (layout 3).
     - **Transfer cases:** Confirm & transfer is shown only after the backend confirms the call is valid — at least the gate time since the patient answered (Ozonetel `customerAnswered`) and the call still live. Not shown greyed out; no error in the normal case. A last check on tap covers a call that ended in between. (Today's system counts 50 s from the tap; this replaces it.)
     - **Requirement:** the app shows the call's current status within about 5 seconds of the telecom partner reporting it — doctor/patient didn't answer, dropped, ended, valid. How (app checks the backend every few seconds, or the backend pushes) is Engineering's call (OQ-030).
     - **No response at all:** when the doctor returns to the app the backend asks the partner for the call status; otherwise after a maximum call length the app shows "We didn't get the call result" (layout 3). Wait time and maximum call length are settings Engineering measures from today's call logs (OQ-030).
     - **Unavailable** keeps the approved button style (red outline, destructive), label "Unavailable" so it fits beside Callback.
     - Ozonetel webhook reference: `reference/telephony/ozonetel-webhook-reference.md`.
     - Still to confirm: Callback during the call for all cases (proposed: yes, same bar everywhere); script visible from the tap on Call (proposed); which partner handles Cat4 and Non-Value Meds, and whether it sends live events.
  15. **Update 2026-10-24 — final button for Pilot cases (Apurva):**
     - **Target (A): HA reserved at the start of the call** (to discuss with Engineering). The route is known before the tap, so there is **one button labelled by route** — Confirm & transfer or Confirm & forward (D-50 labels kept) — and no second sheet. The script matches the route from the start; the label teaches the doctor what to say. After the tap: "Connecting the HA…", then Transferred; if the HA doesn't join, the case is forwarded.
     - **Fallback (B), documented: HA checked at the tap** (today). One generic **Confirm prescription** button and a neutral script ("Our Health Advisor will help you with the next steps."); after the tap "Checking for a Health Advisor…", then either the script changes to "stay on the line" while the HA connects, or the case is forwarded with what to tell the patient.
     - **Closed card carries the line for the patient** as a second line under the title (one card at the top, read in one scan). A failed transfer shows the card in **amber (warning)** — the prescription is confirmed, nothing to retry, but the doctor must tell the patient. Normal forward stays green.
     - Design system: `.tm-status-card` warning variant is **[PROPOSED]** (not yet in `components.css`).
     - Rejected: two buttons shown before the route is known; the patient line as a separate notice below Order details (split one message across two cards); red error for a failed transfer (nothing to retry).
     - Renders: `docs/renders/2026-10-22-calling/round-1/storyboard-A-reserved.png`, `storyboard-B-current.png`.
  16. **Update 2026-10-24 — case page layout (Apurva):** **Order details always first**; directly under it **one slot for "what to say / what happened"** — the script during the call, then the outcome card in the same place once the case closes (replaces "status card on top" from the approved closed screens). The script card has **one title, "End-of-call script"** (the separate "Call" title is dropped — the card holds only the script since D-28 moved the buttons to the bar).
  17. **Update 2026-10-24 — what happened vs what to say (Apurva):** two cards with two jobs, stacked in the slot under Order details: the **outcome card** says what happened ("Forwarded to HA"; **amber** with "The HA couldn't join." when a transfer fails), and the **End-of-call script** card says what to say ("Our Health Advisor will call you shortly."). The script card always looks the same (never amber) so doctors recognise it; amber belongs to the event. Replaces the "line inside the outcome card" in point 15.
  18. **Update 2026-10-24 (Apurva):** **Callback during the call in all cases** — the bar is the same during every call ("Calling {name}…" + Callback). **The End-of-call script shows from the tap on Call patient** until the call ends, in the slot under Order details (the D-55 rule that the Call card sits above the medicines while the call is live still applies). Unavailable keeps the approved destructive style (red outline, phone-off icon). Full draft: `docs/renders/2026-10-22-calling/storyboard-all-states.png` (states in `round-2/`, local).
  19. **Update 2026-10-24 (Apurva, agreed with Engineering):** the app gets the call status by **polling** the backend while a call is active (Engineering sets the interval; ~3 s discussed), with an immediate check when the doctor returns to the screen; it stops at the outcome. Engineering implements it in **both the current web portal and the new app**, so both behave the same (no GTM split). Answers the method part of OQ-030.
  20. **Update 2026-10-24 — no call result (state 7), Apurva:** replaces the earlier "result not received" rule. **Release (Back) is decided:** before an attempted call, Back opens "Leave this case?" and Release returns the case to the queue immediately; Back also shows during "Calling…" (7a, 7b). **At 3 minutes with no result** (backend timer, repeats every 3 min) the bar asks **"Are you still on the call?"** · Yes, still talking / No, call ended. "No" is the active trigger for the backend's fallback check with the partner; if nothing comes back: **"We didn't get the call result."** · **Confirm prescription** · Callback · Unavailable (no Back — the attempt must be recorded). Confirm here shows a grey **"Prescription submitted — It will be confirmed once we receive the call record."** card; the backend confirms when the record arrives (50 s or more); a record that never arrives goes to the Ops review queue (OQ-033); a late record showing under 50 s or no answer is to be decided separately. No Confirm is ever shown on a timer at 50 s without proof. A result at any point goes straight to its outcome. Rejected: patient verification code, short re-call, ops-only route, daily cap and declaration sheet (too complex), Call again in 7d (Callback covers it). Storyboard: `docs/renders/2026-10-22-calling/storyboard-state-7.png`.
  21. **Update 2026-10-24 — End-of-call scripts (Apurva):** before the tap, "I'm writing your prescription now…" + the next step (Cat4: track your order in the Truemeds app · transfer: stay on the line, I'll connect you to our Health Advisor · forward: our Health Advisor will call you shortly · fallback B: …will help you with the next steps). After the tap, when no HA is free or the transfer fails: card "Forwarded to HA · HA unavailable right now." and script "I've written your prescription. Our Health Advisor isn't available right now — they'll call you back shortly." Same verb ("write"), tense follows the moment; "Health Advisor" spelled out for the patient, "HA" only on the doctor's card. Copy keys `call.script*`, `call.forwardedTell`, `call.transferFailed`.
  Also: **icon rule for buttons** added to `design-system/RULES.md` §9.1 (OQ-034 answered; current screens already comply).
  22. **Update 2026-10-24 — dropped calls: talk time adds up (Apurva, option A):** the 50-second gate counts the **total connected talk time across calls on the same case**, not one call. Guards (settings; starting values for Engineering): only connected calls of **at least ~10 s** count; only calls on the same case **within ~30 min** count together. The doctor is never shown the maths — state 6 says "Call too short to write a prescription. Call again to continue." Also settles a submitted case whose late record shows under 50 s: it is judged on the total. Answers OQ-001. Rejected: a shorter second-call gate (two numbers, arbitrary); keeping every call at 50 s (today's frustration).
  23. **Update 2026-10-24 — final review fixes (Apurva):** (1) **State 6 drops Unavailable** — the patient did pick up; Call again finds out, and an unanswered call closes as unavailable automatically: **Call again · Callback**. (2) **"Health Advisor" spelled out everywhere** (cards, notices, scripts) — "HA" no longer shown to the doctor. (3) **State 16 names who ended the call** when the backend knows (Ozonetel `HANGUP` = doctor, `DIAL` = patient, or CDR `Comments`): doctor → "You ended the call before the transfer. Next time, stay on the line until the Health Advisor joins…"; patient → "The patient ended the call before the transfer…"; unknown → neutral. (4) **15 and B3 tell the doctor to end the call**: "…Read the script, then end the call."
  24. **Update 2026-10-25 — round-4 review (Apurva):** (1) **Callback in every live call until the doctor taps a confirm button** — none in 13 Transferring, B2 Checking for a Health Advisor, or the 7b question; added to 17 (Skip HA, waiting). (2) **Script hidden on 8a/8b** — the result arrives only after the call has ended; kept on 12 (transfer, call live). (3) **Skip HA shown after a missed transfer** (16, 16b, 16c) — "no other conditions" applies. (4) **15 and B3 stay as they are**: closed card + "Read the script, then end the call" + Request next case. Already decided, docs corrected: Cat4 script (point 21), no Unavailable on 6 (23), Confirm on 7d (20), Skip HA during a transfer call waits for the result (14). Rebuild items logged: labels typed inline in the render recipes (use `MSG()`); closed/after-confirm states must render View Rx, medicines and notes read-only.
  25. **Update 2026-10-25 — round-5 answers (Apurva):** t17 (Skip HA during a live transfer call) **keeps the script** — the call is live; point 24-2 only hides it once the call has ended. No Callback on 7b, 13 and B2 confirmed as intended exceptions.
- **Why:** the approved screens assumed the app controls the call; with click-to-call it doesn't. One rule per outcome keeps the doctor's choices few and the screens alike.
- **Rejected:** automatic vendor fallback (one vendor at a time); an ops "outage mode" letting Confirm work without a result (would bypass the gate); a "Patient not interested" outcome; Mark as unavailable as red text below the buttons (breaks the existing three-action pattern); an animated call icon; a retry cap; a separate "Call Doctor Ops" link (Help covers it).
- **Changes:** D-48 (Release reopened), D-51/D-54 calling states (End call removed; failed-call sheets retired), D-26 (didn't-connect sheet replaced by notices). State table: `ui-screens/app-logic.md` §5.

### D-59 · Notes, Skip HA, disable and Value Meds answers — 2026-10-22
- **Decision (Apurva):**
  1. **Notes:** editable from the moment the case opens until Confirm; saved only when the prescription is confirmed (lost on Callback or Unavailable — they are consultation notes, not a call log); locked after Confirm. **Symptoms printed on the prescription; Doctor notes internal** (doctor, HA, ops, pharmacy). (OQ-005, OQ-006)
  2. **Skip HA:** allowed on both Pilot types whenever an HA call follows the doctor call; no other conditions. (OQ-008)
  3. **Disable:** the medicine is removed from the order; the order ships without it; if none is left the order is cancelled later. No extra warning for the last medicine. (OQ-004, OQ-011)
  4. **Value vs Non-Value Meds:** ideal is Value Meds (transfer on the same call); fallback Non-Value Meds — set either before the doctor call (no dedicated HA for the category) or at the moment of transfer (no HA free). To confirm with Engineering and Ops. (OQ-009)
- **Why:** keep the doctor's flow simple; notes wait for Confirm because only a confirmed prescription needs them.
- **Rejected:** notes only after the call connects (needless complication); a last-medicine warning (extra friction, no value); printing Doctor notes on the prescription (private clinical notes).
- **Closed by earlier decisions:** OQ-002 (D-58), OQ-003 (D-31/D-36), OQ-012 (D-36).

### D-61 · Entry screens: logo, OTP Back, unlock buttons, faster sign-in offer — 2026-10-25
- **Decision (Apurva):**
  1. **Logo on every screen except the case page and task overlays** — on sign-in, OTP (all states), returning unlock, the faster sign-in offer and Home; not on the case page, Prescribe, bottom sheets, the Rx viewer or other full-screen task overlays. **Replaces D-42's "logo only on home-base screens".** D-42's space reason no longer holds: the faster sign-in card moved off OTP (D-44/D-45) and OTP loses its header Back. Check during the render: OTP with the keyboard open at 360 still shows the code boxes, the error line and Verify; if not, back to Apurva.
  2. **OTP has no header Back** — "Change" next to the number and the phone's back gesture cover it; the "Back" text label beside the arrow was also inconsistent with the rest of the app.
  3. **Returning unlock: "Use OTP instead" becomes a quiet button** (it is a fallback, not a real alternative), matching the faster sign-in offer's "Not now". Order: Unlock with fingerprint (primary) · Use OTP instead (quiet) · Not you? Switch account.
  4. **Faster sign-in offer:** add the missing states — enabling failed (notice; try again or Not now), prompt cancelled by the doctor (back to the offer, no error), no fingerprint/face set up on the phone (don't offer it, or point to phone settings — to agree in the screen pass), offline. **Hero icon placement aligned with returning unlock** (same tile, same place on both sibling screens).
- **Why:** sibling screens should look and behave alike; one control per action; error states are part of done.
- **Rejected:** keeping D-42's logo rule (space argument outdated); logo on the case page (patient context needs the space); "Use OTP instead" as an outlined secondary (competes with the main action).
- **Next:** a full pass over all approved screens against the standards checklist plus these points, findings to Apurva before any render.

### D-62 · Outcome cards tinted; 7b stays neutral; no overlay on closed cases — 2026-10-25
- **Decision (Apurva):** (1) **Status cards are tinted by outcome** — success (light green: confirmed, transferred, forwarded), neutral (light grey: prescription submitted, patient unavailable), warning (amber: Health Advisor unavailable). Plain white outcome cards looked like content and were easy to miss; the tint also separates the result from the small green "Prescribed" tags. Design system: `.tm-status-card--success / --neutral / --warning` [PROPOSED], RULES §9.3, beyond-salt.md. Affects approved closed screens (`e-*`) — re-rendered in the full screen pass. (2) **7b "Are you still on the call?" stays neutral** (amber only for problems); its notice must not look like an input field — fix in the screen pass. (3) **No grey overlay behind a closed case** — content stays readable, shown read-only and muted (rebuild item: View Rx, medicines, notes read-only).
- **Rejected:** amber for 7b (dilutes amber); overlay on closed cases (modal metaphor; doctor may review what was prescribed).
- **Update 2026-10-25 (Apurva, after a one-screen experiment — `docs/renders/2026-10-25-card-tray-experiment/`):** (4) **Card look = C5**: tint + 1px edge in the tone colour, no drop shadow. Neutral keeps a **grey-100 fill** with a grey-200 edge (grey-50 is the page colour; grey-200 reads disabled). Rejected: tint only (success too pale on the grey page), left accent bar (weak, bends at the corner), border only (looks like a selected field — same problem as 7b), white card with icon chip (looks like content). (5) **Bottom action bar = T3**: hairline top edge + soft upward shadow; SALT's shadow points down, so the bar merged with white cards. Rejected: upward shadow only (soft), grey bar (reads disabled, buttons compete). (6) 7b question shown as plain text, no box. (8) **Tray depth = option B** (Apurva, 2026-10-26): same hairline and shape, deeper upward shadow (0 -8px 24px, 10%). Rejected: side shadows (a full-width bar has no sides to cast from), floating bar with margins (breaks the 7b pair at 360, content shows around it, reads as a half-open sheet), square corners (no gain). `exp-tray-shape-w360.png`. (7) **B3 is amber, like 15** (Apurva, 2026-10-26): same outcome and same action for the doctor (forwarded, read the script, end the call); amber = done but you still have to act. Replaces the earlier green. Research: Polaris / Atlassian / Material 3 tint + icon for status; iOS / Material bars use an edge or upward shadow.

### D-63 · Request next case checks the call has ended (15, B3) — 2026-10-25
- **Decision (Apurva):** on the two closed screens where the doctor is still on the line — **15** (transfer failed) and **B3** (forwarded, no Health Advisor free) — tapping **Request next case** asks the backend whether the call has finished (Ozonetel `callFinished`). Finished → the next case loads. Still live → nothing loads; a line in the action bar: "End the call to get your next case." The button stays enabled (the doctor learns why on tap). Back to Home stays available.
- **Why only these two:** Cat4 and Non-Value Meds unlock Confirm only after the call result arrives, i.e. after the call has ended (app-logic §4); in a successful transfer (14) the doctor leaves the call. Both 15 and B3 are Ozonetel flows, so the live/finished signal exists — no Knowlarity "unknown" case.
- **Rejected:** blocking on every closed state (not needed); disabling the button until the call ends (no reason shown).

### D-64 · Round-7 answers, confirm-blocked state, faster sign-in without biometrics — 2026-10-26
- **Decision (Apurva):**
  1. **No Callback on 15, 15b, B3** — the doctor already tapped a confirm button; D-58 24-1 ("Callback until a confirm tap") is met, not broken.
  2. **15b covers B3** — same line, same place; no separate B3 render.
  3. **Medicines may be Pending before confirm** (doctors prescribe during the call). **Every confirm button checks that no medicine is Pending** (Prescribed or Disabled) — Flag 5 (2026-10-16): button stays tappable; on tap a red line in the bar "Prescribe or disable {n} medicines first." and the page scrolls to the first Pending medicine. It had no copy key and no render: added `case.confirmBlocked` and calling state **8c** (`t08c-confirm-blocked`).
  4. **Faster sign-in offer without fingerprint / face:** offer the **phone's screen lock (PIN / pattern / password)** instead; **skip the offer only if the phone has no screen lock at all**. Returning unlock already has a screen-lock variant ("Unlock with screen lock"); the offer gets one too (`offer_screen-lock`).
- **Why:** a prescription must not go out with unreviewed medicines; most doctors' phones have at least a screen lock, so they still get faster sign-in.

### D-65 · Messages don't repeat buttons; faster sign-in offer copy — 2026-10-26
- **Decision (Apurva):** (1) **A message says what happened (and what is safe or kept); it does not repeat a button already on screen.** Instructions only when no control does it, to explain a blocked button, or to add timing. Rule in `docs/feedback-rules.md` §4. (2) **16 messages shortened** after an audit of all 70: sign-in offline / couldn't send; OTP wrong / expired / couldn't verify / resend failed; Home set-up / add time / request failed; case offline action / confirm / release / callback failed; call didn't go through / you didn't answer / call too short. `call.transferReady` → "Stay on the call while you confirm." (3) **Kept:** "Read the script, then end the call", "End the call to get your next case", "Nothing was lost" and similar reassurance, "…or call Doctor Ops", "Try again in a minute", "Reconnect to request a case". (4) **Faster sign-in offer copy:** screen-lock variant mirrors the fingerprint / Face ID lines; enabling failed = "Couldn't turn on faster sign-in." (Try again · Not now carry the action); offline = "You're offline. Reconnect to turn on faster sign-in." Failed stays on the offer (D-61 replaces D-45 here); cancelling the phone prompt returns to the offer with no message.
- **Why:** repeating the button doubles the reading on a busy screen and adds nothing; the doctor already sees the action.
- **Affects approved screens:** sign-in, OTP, Home, case and calling renders that show these messages — re-rendered in the entry + design-system pass.

### D-66 · Entry + design-system pass, round-1 answers — 2026-10-26
- **Decision (Apurva):**
  - **A. Outcome card under Order details** on every closed case (D-58 point 16 stands); the approved `e-*` file is out of date — fix.
  - **B. Icon rule = labelled buttons only.** Header icons, the close ×, status and notice icons are out of scope; "Add time" keeps its plus (scheduling). RULES §9.1.
  - **C. Copy:** `offer.offline` → "You're offline. Check your connection." (same as sign-in, OTP); `signin.tooMany` → "Too many attempts on this number." (the countdown button already says wait). Kept: `case.offline` (explains blocked buttons), "Couldn't confirm / release / schedule…" (naming what failed is not a repeat). Rule wording tightened in feedback-rules §4.
  - **D. Availability-ended card is success (green)** — the case was confirmed; title stays "Prescription confirmed". The D-62 brief listed it as neutral by mistake.
  - **E. Entry screens keep their panel footer** — no action-bar edge where nothing scrolls under the buttons. RULES action-bar row.
  - **F. `call.transferReady` retired** — unused; 12's script asks the patient to stay on the line, 16 covers the doctor hanging up early.
  - **G. Back controls unchanged** — case page Back before a call (opens Leave this case?), Prescribe and medicine overlays use a close ×. Only OTP lost its Back (D-61).
  - **Returning unlock, unavailable state: "Use OTP instead" becomes the primary button** — it is the only way forward there (main-thread review of batch A, replacing the Codex batch that couldn't run).

### D-67 · Page margin 16 everywhere — 2026-10-26
- **Decision (Apurva, with the Truemeds design team):** the **page margin is 16px on every mobile screen** — content, header (patient name, back and help icons), bottom sheets — and the **action bar has 16px padding on all four sides** (plus the phone's safe area at the bottom). Cards keep their 16px inner padding. Replaces the 24px side margin (RULES §8 item 2, §9.4) and the 12px action-bar top (D-62).
- **Why:** the design team's standard (simpler native hand-off); the action bar's top gap matched neither side (team review); at 360 the extra 16px of width helps the two-button pairs, scripts and long medicine names. Checked on 12 and 7b at 360 (`docs/renders/2026-10-25-card-tray-experiment/exp-16-everywhere-w360.png`).
- **Rejected:** 24 on top and sides (C) — fine on its own but not the team standard; 16 on the action bar only — buttons would stick out 8px past the cards.
- **Design system:** new token `--tm-space-page` (16); `.tm-actionbar` and `.tm-sheet` use it; RULES and beyond-salt updated. Desktop web layer (`.tm-page`) unchanged.
- **Affects every approved and calling screen** — one mechanical re-render round before promotion; layout guards that lock 24 are updated at promotion.

### D-68 · Keep "Confirm prescription"; 7f wording; disabled-medicine state — 2026-10-27
- **Decision (Apurva):**
  1. **The final button stays "Confirm prescription"** (and Confirm & transfer / Confirm & forward). Considered after a designer suggested "Create prescription". Ratings: Confirm 8 · Submit 7 · Create 3. "Create" reads as starting something (the doctor has already prescribed each medicine) and breaks the siblings; "Submit" works but is a new word for doctors who know "Confirm" from the current portal and would need 4–5 messages reworded.
  2. **7f wording:** title **"Waiting for the call record"**, line **"Your prescription is saved. We'll confirm it once the record arrives."** (`call.submittedTitle`, `call.submittedText`). Names the real reason it is pending; doesn't start with "Prescription…", so it can't be mistaken for the green "Prescription confirmed". **Rejected:** "under review" — most of these confirm automatically when the record arrives; it reads like an audit of the doctor.
  3. **New state `s-medicine-disabled`** (case page with a Disabled medicine: struck-through name, grey row and tag, arrow kept to re-enable) — it was missing from the approved set. Contrast of the greyed name to be checked at promotion (RULES item 7); darken if it fails.

### D-69 · Final-audit answers; Profile ported; navigation later — 2026-10-27
- **Decision (Apurva):**
  1. **Amber card on 15 / B3** keeps the rendered text (D-58 points 21, 23): "Forwarded to Health Advisor · Health Advisor unavailable right now. Read the script, then end the call." Point 17's "The HA couldn't join" is superseded; `call.haNoJoin` removed (no separate state — 15 is it).
  2. **Copy removed:** `call.callingYou`, `call.connecting` (retired by D-58 point 14), `call.stayOnLine` (no state; the transfer script covers it), `case.callEndedEarly` (retired with `b-ended-early`; contains "50") — removed **at promotion**, together with `b-ended-early`, so the old approved file never shows a missing message. **Kept:** `case.offlineAction` (the offline-action notice, G12). "Try again in a minute" stays (D-65, timing).
  3. **Inline links** (Terms, Privacy, call Doctor Ops in a sentence) are exempt from the 48px tap rule (RULES item 6 already says so).
  4. **No picture needed** for: cancelled faster-sign-in prompt, no-screen-lock skip (behaviour only); the **unclear confirm result** — the button stays on "Confirming…" (same as `a-confirm-busy`) while the app checks.
  5. **Disabled medicine name** darkened to reach AA (it measured ~2.2:1) — D-68 point 3.
  6. **Profile sheet ported as is** from the current app with design-system fixes only, **plus a Faster sign-in on/off row** (the offer promises "Turn it off from your profile"). Entry point = the profile icon on Home. Logout confirmation sheet ported as is. Proper redesign of Profile and the content of **Help** → next design round (backlog).
  7. **Navigation:** no change now. When a second real destination is approved (e.g. diagnostic tests, consultations), use a **bottom tab bar**, not a hamburger; no navigation inside a case. Logged as a next-version idea.
  8. `app-logic.md` §2 brought up to date with D-61 / D-64 / D-65 / D-66; §6 outcome names spell out "Health Advisor".

### D-70 · Profile is a page; Skip HA sheet wording; fix-round answers — 2026-10-28
- **Decision (Apurva):**
  1. **Profile opens as a page**, not a bottom sheet: task header with Back and the title "Profile" (no logo); grey page with white cards at the 16 margin — name and role · Today's earnings · User manual and Faster sign-in rows · **Log out last in the content** (not pinned: not the page's main action; fewer accidental taps). Open case → the "You can log out after this case is closed." note. **Log out? stays a sheet** (confirmations are sheets). Scales to Help, settings, earnings history later.
  2. **Log out is a text button with no icon** — icon-only buttons are kept for back, close and help; a logout icon is ambiguous and the action has a cost; §9.1 gives finalising actions no icon.
  3. **Skip HA sheet wording** (Health Advisor spelled out, D-58 point 23; the button keeps "Skip HA"): title "Skip the Health Advisor call"; "Patient declined the Health Advisor call — The patient didn't want the call"; "Clinically not required — Health Advisor counselling isn't needed"; "Repeat patient, familiar with the medicines — Counselled in an earlier order". Reason codes sent to the backend unchanged.
  4. **Callback and Skip HA sheets open over the new calling screens** (callback over 7a Calling, Skip HA over 12) — the old call card no longer shows behind them.
  5. **Callback errors moved into the registry** ("Pick a date and a time." / "Pick a date." / "Pick a time."); wiring them in code is a rebuild item.
  6. **Faster sign-in toggle behaviour** defined (app-logic §3); no extra picture.
  7. **Dose choices stay by medicine form** (tablet ½·1·2, syrup 2.5·5·10 ml, drops 1·2·3, inhaler 1·2 puffs, injection, cream) — a fixed 7-row table keyed by form, not per-medicine logic; "Max doses a day" (1–4), "Every X hours" (4·6·8·12) and durations are already one standard list.
  8. Mock name/role in Profile are prototype data; User manual link → backlog. Option rows may wrap at 360 (the one-line rule is for buttons).

### D-71 · Promotion answers: one case page, calling markup wins — 2026-10-29
- **Decision (Apurva, on the main thread's recommendation):**
  1. **One case page file**, not two. The **calling markup is the approved one** (D-58 points 16, 17, 21): the live-call card is titled **"End-of-call script"** and the label inside the script box is hidden. The entry-pass "Call" heading is a leftover from before D-58.
  2. **No script card before the doctor taps Call** (D-58 point 18). If an approved `a-*`, `d-*`, `e-*` or `s-*` picture shows a card in the ready state, that picture is stale.
  3. **The 8px offset is a leftover 24px margin** in one of the two stylesheets; **16 is correct** (D-67). Fix the leftover, don't keep both.
  4. Pictures that change **only** because of points 1–3 are re-rendered and the new picture replaces the approved one. Any other difference stops the round.
  5. The callback and Skip HA sheet pictures are replaced by the new renders over 7a and 12 (D-70 point 4) — intended.
  6. Busy / spinner differences (`a-confirm-busy`, `a-releasing`, `a-rx-viewer`): compare with animations frozen; spinner-frame-only differences are accepted.
  7. **`g3a-connecting-ha` is not promoted** — fallback B's transfer path reuses state 13 (app-logic §5).

### D-72 · After the screens: prototype first; demo and hosting; open questions in the PRD — 2026-10-29
- **Decision (Apurva):**
  1. **Order:** prototype rebuild → token inspector → PRD and the rest.
  2. **The prototype covers everything**: all order types (Cat4, Pilot Value / Non-Value Meds, HA skipped, fallback B) and every state in app-logic. **Only the phone demo** (the installable UI/UX touch-and-feel test) is limited to **Cat4, happy path**: sign-in → Home → case → call → Prescription confirmed → next case. Review controls only in review mode.
  3. **The rebuilt prototype lives at a new Netlify link alongside the current site** until Apurva approves it; installable from the link (opens full screen from the home screen).
  4. **Open engineering / ops questions (OQ-030 → OQ-033) go into the PRD as open questions.** Until answered, **polling is the working assumption** (app requests status from the backend), clearly marked as an assumption.
  5. **Prototype build plan** (architecture for the prototype only — not the production HLD/LLD, which is Engineering's) written in parallel with the promotion, agreed before building.

### D-73 · Ops rules for calls without a record (provisional); promotion close-out — 2026-10-29
- **Decision (Apurva):**
  1. **Calls without a record → Ops review queue after 30 minutes** from the doctor's confirm, **configurable** (a backend setting). Approved.
  2. **Provisionally approved (Ops SOP, to confirm after the first weeks):** Ops checks the call in the telecom partner's portal — found and ≥ 50 s → confirm; not found or unclear → Ops calls the patient: consultation happened → confirm; didn't → cancel the prescription, send the case back to the queue, Ops tells the patient. The order is held until confirmed; Ops clears the queue within 2 working hours. **Monitoring (owner: Doctor Ops):** rolling 7 days, at least 10 attempted cases — Patient unavailable rate > 2× team average, or ≥ 3 confirmed without a record → flag; first time coaching, repeat within 30 days written warning, third time new cases paused pending review. **Earnings** count only once a case is confirmed — by the record or by Ops; cancelled cases don't count.
  3. **Health Advisor reservation** stays with Apurva's separate HA allocation work; the fallback flow applies until then.
  4. **Promotion close-out:** guard 5.12 fixed in the design system, not as exceptions — `.tm-header-task--compact` follows the 16 page margin (D-67) and `.tm-notice--question` is the 7b question (D-62 pt 2); the case page drops its local overrides. Profile: the promoted code is the approved look (D-70 page); pictures re-baselined. Sheet labels typed in code are accepted for now (rebuild item; the error lines are already in the registry). Log out has no icon (D-70). `home/availability.html` and `home/add-availability.html` are retired — `home.html` covers the same states; NATIVE-HANDOFF points there. Captures use a fixed clock date so pictures don't change daily.

### D-74 · Long waits are status text, not buttons — 2026-10-30
- **Decision (Apurva):** a wait that lasts longer than a moment after a tap is shown as a **status line** — plain text with a small spinner, no button shape or fill (`.tm-status-line`, option B of `docs/renders/2026-10-25-card-tray-experiment/exp-busy-status.png`). Applies to **2 / 7a / 11 "Calling {name}…"**, **5 / 17 "Getting call result…"**, **7c "Checking call result…"**, **B2 "Checking for a Health Advisor…"**. Callback stays as the only button where it was. **Busy buttons stay** for short waits right after the doctor's own tap: Confirming…, Transferring…, Sending OTP…, Verifying…, Releasing…, Unlocking…, Turning on….
- **Why:** a full blue button that stayed for a whole call looked tappable and did nothing — a false affordance on the most-used screen. Plain text = information, buttons = actions (same as the 7b question, D-62).
- **Rejected:** A (today's busy button), C (tinted status strip — reads like the script card, could still look tappable).
- **Follow-up:** an affordance audit of every approved screen (things that look tappable but aren't, and the reverse) before the freeze.

### D-75 · Affordance-audit answers; Unavailable asks for a reason — 2026-10-31
- **Decision (Apurva):**
  1. **Mark unavailable opens a reason sheet** (same pattern as Disable and Skip HA): title **"Mark patient unavailable"**, label "Select reason", options — **Didn't answer** · *Rang with no answer, or the line was busy*; **Not reachable** · *Phone switched off or out of coverage*; **Wrong number** · *Invalid or not the patient's number*. (Busy counts as no answer, as in app-logic §5; switched off is a different signal for Ops.) Choosing a reason applies it at once (it is the confirmation); × backs out with no change. Only where the doctor marks it by hand (7d); an automatic leg-2 failure uses the partner's reason, no sheet. Reasons feed the Ops monitoring (D-73). "Not interested" stays out.
  2. **Skip HA: no extra confirmation** — Skip HA → reason, then the doctor still taps Confirm prescription; enough deliberate steps.
  3. **D-74 also behind sheets:** 7e leave sheet and the three callback sheets show the Calling status line behind them. **Home "Checking…"** (unknown request result) becomes one status line with the existing message — no busy button, no duplicate notice. "Ending…" stays a busy button (short wait after a tap).
  4. **Closed cases: medicine rows read-only, no arrow** (app-logic §8 already says so) — pictures fixed.
  5. Reference pages are picture references: buttons without handlers there are expected; the prototype rebuild wires them. Exception fixed: Log out in the confirm sheet.
  6. **Help and Notifications** have no defined behaviour yet → next design round (backlog), icons stay as entry points.

### D-76 · View Rx looks the same on every state — 2026-10-31
- **Decision (Apurva):** **View Rx is the outlined button on every case state, including closed cases.** It still works after a case closes (the doctor may check the prescription), so it must not look disabled. Closed cases stay read-only for medicines and notes (D-62 point 3, D-75 point 4); View Rx only opens the viewer.
- **Why:** found in the visual affordance pass — the same action looked active on open cases and grey (disabled-looking) on closed ones.

### D-77 · 7b answer labels; back-blocked toast; "order" for the patient's order — 2026-10-31
- **Decision (Apurva):**
  1. **7b answers: "Still talking" / "Call ended"** (were "Yes, still talking" / "No, call ended"). Side by side at 360 (the longer label was 3 px too wide for half the bar); the question above already asks "Are you still on the call?", so "Yes"/"No" repeated it.
  2. **Back-blocked stays a toast.** Inline notices answer an on-screen action; the back-blocked message answers a **system** action (phone back button / swipe) with no on-screen control to sit next to, and the header Back is hidden after an attempted call (D-58). A short toast is the platform pattern for that (feedback rules: toasts for brief information needing no action). Android: shown on the system back. iOS: the back swipe can be switched off during a call, so it rarely shows.
  3. **"Order" stays where it means the patient's order**: "No medicines on this order." (`case.noMedicines`) and the Skip HA reason "Counselled in an earlier order". The case-wording rule ("case", not "order") is for the doctor's unit of work; the patient's purchase is an order, as in "Order details".

### D-78 · Screens and app logic approved and frozen — 2026-10-31
- **Decision (Apurva):** the screens in `ui-screens/` (sign-in, OTP, returning unlock, faster sign-in offer, Home + Profile, case incl. calling, `prescribe/` — 144 states, 390 and 360) and `ui-screens/app-logic.md` are **approved and frozen**, covering decisions D-56 → D-77. Evidence: promotion and close-out reports (`docs/renders/2026-10-28-promotion/REPORT.md`), status-line rounds 1–3 + D-77 (`docs/renders/2026-10-30-status-line/REPORT.md`), four guards at 0 failures over all 144 states, main-thread visual checks.
- **From here:** anything new is a bug (fix only where it occurs) or a next-version idea (backlog §4b). Next work (D-72): prototype rebuild → token inspector → PRD.
- **Known and accepted:** sheet labels typed in code, the reference pages' unwired buttons, the 1.1 s window after Confirm in the reference — all handled in the prototype rebuild (backlog §3).

### D-79 · Logic-review fixes; test numbers; review link; new order of work and document set — 2026-10-31
- **Decision (Apurva):**
  1. **`app-logic.md` internal contradictions fixed as bugs** (no rule changed; the text now matches D-58 pts 14/18/23/24, D-74, D-75): §4 stage table (one Calling row for the whole call; Transfer ready; Call not valid with no script — 6 = Call again · Callback, 7d = Confirm prescription · Callback + Unavailable; Valid, call ended with no script); Back during Calling works until the backend reports the patient answered, then hides (as `t02-calling` / `a-back-blocked` already show); §5 Dependency rewritten around polling; §6 failed transfer goes straight to state 15 (`call.ha-no-join` was a leftover); §7 Unavailable opens the reason sheet (7d only) and saves the reason. `feedback-state-map.md` faster sign-in offer rows aligned with app-logic (cancelled → back to the offer, failed → stays with notice, offline, screen-lock fallback); rebuild checklist §0 row 7b.3 aligned with D-75.
  2. **Test numbers and OTP codes** for sign-in / OTP server states — app-logic §11 (9000000001–05; OTP 1234 correct, 0000 expired, 9999 couldn't verify). Prototype only.
  3. **P3:** the plain prototype link opens **review** (panel beside the phone); demo via `?demo=1`; the installed app opens demo. **P8:** after Apurva approves the new site, the old Netlify link is retired (redirect to the new link recommended — Apurva to confirm when we get there).
  4. **New order of work (replaces D-72's order):** (a) independent five-lens audit of the frozen screens — words, structure as information, basic quality, usability heuristics, clinical risk — reported as bug / next version / no change; (b) Apurva + Claude storyboard review journey by journey (one storyboard per use case: approved pictures in order with the reasoning under each step), entry → Home → case + Prescribe → calling (incl. Apurva's walkthrough misses); fixes in one pass per journey; freeze rule still applies; (c) as each journey closes, three documents are drafted from it: **PRD** (Product — main screens, job of each, one picture per screen, other states as text with their messages; lean PRD guide), **prototype engineering spec** (SDE — derived from the PRD; absorbs the build plan; its shared foundation can be written early), **test cases** (QA — derived from the PRD; absorbs the rebuild checklist and the test numbers); (d) then the prototype rebuild, built from the spec and checked against the test cases by a separate QA agent; skeleton first, one journey at a time, each frozen before the next; (e) token inspector.
- **Why:** the calling walkthrough found real gaps, so every journey gets the same review before anything is written down or built; documents written after agreement aren't rewritten; test cases written before the build are its definition of done.
- **Rejected:** building the prototype straight away with several builder agents in parallel (shared core and shared files on one branch; Apurva's approval is the bottleneck, not build speed); auditing the frozen screens with the general UI-design skill as written (it pushes a new visual identity, against SALT); drafting the documents in parallel with the review (they'd document the old version); calling the engineering document "ERD" (engineers read it as an entity-relationship diagram).

### D-80 · Screen audit Part A: Release only before the call; SOS daily total; empty cases go to Ops — 2026-11-01
- **Decision (Apurva):**
  1. **Back / Release only before the call (C-01).** **Rule: Back is there whenever the screen offers a call button (Call patient or Call again); it disappears while a call is in progress and never comes back once the patient has been reached.** In states: Ready (1), and 3 Didn't go through / 4 You didn't answer — the patient was never reached and nothing is in progress, so these are "ready to call again"; without Back they would be a dead end (only Call again) or need a false Unavailable. From the tap on **Call patient** / **Call again** it is hidden for **every case type**; phone back shows the existing "Finish this case first…" toast. Back is kept (not removed): it is the way out for a doctor who took a case and has to leave before calling. **Backend guard:** Release is refused once our call request for the case is accepted by the telecom partner, unless the result is 3 or 4 — known from our own request, no partner webhook needed. Refused → "Couldn't release this case. You're still on it.", doctor stays where they were (also fixes C-02). Changes D-58 point 20 (Back during 7a / 7b).
  2. **Release is not Hold.** Release = "not me", the case goes back to the queue; Patient unavailable = today's 216 ORDER ON HOLD (automatic on a failed call, by hand only in 7d); Callback = talk later. All three kept, one job each. Ops tracks the release rate per doctor (misuse to skip hard cases), as with Unavailable (D-73).
  3. **SOS limit prints the daily total in the medicine's unit (P-01):** "2 puffs as needed (max 8 puffs/day)" (dose × max doses); cream "Apply as needed (max 3 times/day)". The doctor still enters dose and Max doses a day. Same for SOS only and "+ SOS". Changes D-16's printed format. The PRD carries the full medicine-type table (form · unit · dose options · printed-line examples), after P-02 / P-03 are settled in the Prescribe review.
  4. **A case with no medicines never reaches a doctor (C-06).** Backend keeps empty orders out of the doctor queue and sends them to Ops. App fallback if one arrives: no Call patient; message "There's nothing to prescribe on this order. Release it — Ops will check it." with **Release case** as the main button; a released empty case goes to Ops, not back to the queue. Not affected: a doctor who disables every medicine (D-59 — clinical judgment, can be confirmed).
- **Why:** Cat4's partner (Knowlarity) sends no live "patient answered" event, so Back during the call allowed releasing mid-consultation; "max 4/day" read as 4 puffs when 8 were meant; an empty case could be confirmed and paid with nothing prescribed.
- **Rejected:** removing Back entirely (no clean exit before calling; pushes false Unavailable); Back only hidden from 7b (first 3 minutes still open); relying only on a partner "call in progress" signal; Back replacing Unavailable (loses the call outcome, brings back C-01); "max 4 doses/day" (patient has to do the maths); asking the doctor for the daily maximum in units; calling an empty case and closing with Callback / Unavailable; leaving empty cases confirmable.
- **Applied in the journey passes** (with the pictures): app-logic §4/§5 + t02, s7a, s7b, s7e, a-releasing, a-release-failed (calling pass); app-logic §8 + d-inhaler, d-sos-only, d-sos-on (Prescribe pass); app-logic §4/§8 + `case.noMedicines` copy + a-no-medicines (case pass). Until then this entry wins over app-logic.

### D-81 · Screen audit Part B: 24 bug fixes agreed; keyboard rule — 2026-11-01
- **Decision (Apurva, reviewed group by group with Claude):** the 24 Part B findings of the five-lens audit (`docs/reviews/2026-10-31-screen-audit/`) are accepted as bugs, with these choices. Full list with the pictures to re-capture: backlog §2g.
  1. **Copy:** OTP wrong code becomes **"Wrong code." / "Wrong code. {n} tries left." / "Wrong code. 1 try left."** (replaces "That code isn't right." from D-44 / D-53; still no next-step wording, D-53 pt 2); singular "Prescribe or disable 1 medicine first."; all apostrophes curly, guarded in `check-sources`; one wording for 15 and B3 (`call.transferFailed`, `call.noHaFree` retired).
  2. **Entry:** the terms line stays during Verifying / Checking so Verify & sign in never moves (amends D-44 for those two states); sign-in on a locked number goes to OTP in the locked state; cooldown line shows "Checking…" alone, boxes stay focused; one shared header spacing for OTP, offer and unlock so the fingerprint tile sits in the same place (D-61 pt 4 kept).
  3. **Home:** sheet controls disabled while Adding… / Setting…; "Stay signed in" quiet text (RULES §9.4); Set availability pinned in every state (D-43); End availability greyed out offline; mock values fixed (35:00, Profile earnings).
  4. **Prescribe:** dose by form — tablets ½ · 1 · 2, capsules 1 · 2; Prescribe with an error **scrolls to the first error**, error text under its field (0-0-0 error becomes field text, no tinted box), no line in the bar — one shared scroll-to-error helper with 8c; new state `d-disabled` with "Disabled: {reason}. Prescribing it will enable it again." (D-20); duration picker chips share one inner edge; "Additional instructions (optional)" + "Printed on the prescription."; two pictures re-captured to show their state.
  5. **Case and calling:** rows and notes read-only and muted during Confirming… / Transferring…; View Rx stays the outlined button during Confirming… (D-76); "End the call to get your next case." becomes an amber warning (RULES §9.5); one icon size for secondary bar buttons, set centrally; loading skeleton shaped like the loaded page. C-02 is solved by D-80.
  6. **Keyboard rule (new):** on Prescribe (Other dose, Additional instructions) and the case page (Chief complaints, Doctor notes) the focused field scrolls into view above the keyboard with its label and helper; the pinned action bar hides while the keyboard is open and returns when it closes (same reason as D-43).
- **Why:** each contradicts an agreed rule or is a plain defect; Part C (changes to agreed design) is decided journey by journey in the storyboard review.
- **Rejected:** the OTP last-try wording "…before this number is locked" (D-53 pt 2: no next-step wording); unfocusing the OTP boxes during the cooldown check (doctor may already have the code); showing the Prescribe error by the button (message away from the field it is about); a failed End availability with an error instead of greying it out offline; keeping the action bar above the keyboard (cramped typing area at 360).
- **Applied:** in one fix round on the frozen screens (only the affected pictures and the new states), checked against a fix-round checklist, before the storyboard review.

### D-82 · Fix round closed (Rounds 1–6); design-system standards; screens frozen again — 2026-11-03
- **Decision (Apurva):** the fix round (`docs/renders/2026-11-01-fix-round/`, Rounds 1–6, report `REPORT.md`) is accepted and the screens and app logic are **frozen again**, now covering D-01 → D-82 (145 states, 390 and 360). It applied D-80 and D-81, plus:
  1. **Button icons by button type:** 56 px action buttons (18 px label) → 20 px icon; 48 px compact buttons (16 px label, e.g. View Rx) → 16 px; icon-only buttons (Back, Help, bell, Profile, close ×, viewer controls) → 20 px. Icons stay on the 16 / 20 / 24 scale; set centrally (RULES §9.1, beyond-salt). Rejected: 20 px on every button; icon = label size (an 18 px off-scale value); bigger labels to fit the icon scale.
  2. **Profile earnings: ₹20 per confirmed prescription** (prototype shows ₹60.00 for 3); the real amount comes from the backend (D-73).
  3. **One pinned action bar everywhere:** every pinned main action sits in `.tm-actionbar` — case page, Prescribe, Home, faster sign-in offer, returning unlock; content above it scrolls on short phones. Supersedes D-66 E ("entry screens keep their panel footer") for offer and unlock.
  4. **Notice placement:** a notice about the bar's own action — the result of the last tap or why the button is disabled now (offline, failures, no cases, ending soon, calling notices) — sits in the bar; the screen's general situation (unlock unavailable, availability ended, stop / expired pending) sits at the top of the panel. In a sheet, the message sits directly above the sheet's button (normal notice box).
  5. **Notice in the bar = edge-to-edge band forming the bar's top edge** (tone colour kept, nothing of the bar above it). Rejected: box inside the bar (looked like an extra button); toast outside the bar (persistent states, errors must not auto-dismiss); plain text without a box (warnings lose weight).
  6. **Consistency audit** (`CONSISTENCY-AUDIT.md`, 52 findings): all bugs and the recommended answers applied — card-to-card gap 16 on case / Prescribe; one logo lockup size 166 px, top 16; busy states keep the bar's height (Transferring keeps a greyed secondary row); OTP terms centred, "Terms & Conditions" on one line; OTP Verify never moves for one-line messages (reserved line under the boxes; notice-box states may move it); back / ✕ glyph on the 16 edge with the title after it in every header (B-07); text keyboard for notes; dose headings keep their form's unit ("Dose (ml)", "Dose (puffs)", injection "Dose" per D-15); Skip HA reason wording per D-70; duration chips at the label edge (D-55 kept).
  7. **Sheets always cover the pinned bar;** sheet buttons stay pinned at the sheet's bottom when a sheet is tall.
  8. **Small phones are a permanent check:** every state and open sheet at 360×640 in `check-locked-specs.py` (RULES §8.14). **Regression gate G7** for every future round: all standards, the final decisions (latest wins) and every fix round.
- **Why:** an independent audit and the walkthrough found defects the guards didn't catch; each round re-checked everything before and after.
- **From here:** anything new is a bug (fix where it occurs) or a next-version idea. Render only what is genuinely new (representative states), not the full set, unless a central change requires it.
- **Still open (not part of this freeze):** the calling walkthrough misses (separate review); screen-audit Part C (storyboard review); republish the Design System artifact and update the React Native hand-off notes (backlog).

### D-83 · Calling walkthrough decisions (CW-A1 … CW-F3) — 2026-11-03
- **Decision (Apurva):** his misses from the calling walkthrough were reviewed path by path and decided in `docs/reviews/2026-11-02-calling-walkthrough/README.md` (full reasons and rejected options there). Applied to the frozen screens by the calling round (`docs/renders/2026-11-03-calling-round/`). Latest wins over D-58, D-63, D-75 pt 3 and D-81 F26 where named.
  1. **Fallback B ships first; A later (CW-F1).** Rebuild, PRD and test cases build B first: a Pilot live call shows B1 Confirm prescription (neutral script) → B2 checking for an HA → 13 / 14 or B3. A (route-labelled Confirm & transfer on the live call, 11 / 12) stays documented as the later version. Changes D-58 pt 15.
  2. **Callback only after the call, and only on 6 Call too short and 7d Result not received (CW-A1, A2, C1, C3).** Removed from every live state (2 / 7a, 11, 12, 17, B1), from 5 and from 8a / 8b. Callback sheets open over a post-call state. **Backend refuses a callback unless the patient answered (leg 2)**; copy "Couldn't schedule a callback. The patient wasn't reached." On 7d Callback is judged by the call record. Changes D-58 pts 18, 24, 25 and D-75 pt 3.
  3. **After a valid call only the confirm button:** 8a Confirm prescription; 8b Confirm & forward · Skip HA; 12 Confirm & transfer · Skip HA; 16 Confirm & forward · Skip HA (no Callback, CW-A3). Call again after a valid call is a next-version idea, decided with call-log data (CW-C4).
  4. **Leaving a case:** Release returns to Home (CW-A5). **Empty case:** amber notice at the top of the panel "This order has no medicines. Release it — our Ops team will check it."; Release case releases directly, no sheet, no Call patient (CW-A6; destination open, OQ-035).
  5. **3 / 4 are only for the doctor's side; anything caused by the patient or their number → 9, whenever detected (CW-B1).**
  6. **Patient unavailable = hold, retried by the system by hangup cause (CW-B2):** busy / no answer / switched off / temporary network → retried after a gap; unknown cause → plain hold; invalid number → not retried, flagged for data cleanup. Gaps and attempts are settings for doctor cases. Nothing goes to Ops.
  7. **5 Getting call result only after a known hang-up (CW-C2):** Ozonetel (Pilot) yes; Knowlarity (Cat4) stays on Calling until the result. **7b only when the call can't be known ended (CW-D1)**; otherwise the 3-min timeout goes straight to 7c.
  8. **7d's main button follows the route (CW-D2):** Cat4 / HA skipped → Confirm prescription; Pilot → Confirm & forward; secondaries Callback + Unavailable; no Skip HA.
  9. **An unproven confirm is not confirmed (CW-D3, D4, F2):** record under the gate, patient never answered, or no record after a wait time (setting) → prescription not confirmed, case back through hold and retry, no ₹20, mismatch logged in an analytics table. Applies to 7f and to forwards from 15 and B3 (confirmed only on the partner's result). No Ops review queue (answers OQ-033; changes D-58 pt 20).
  10. **Transfer (CW-E1–E3):** 15 = the transfer couldn't start (no HA free / request failed), doctor still on the line; an HA not picking up is 14 for the doctor. 17 (Skip HA on a live call) shows "Calling {name}…" until the hang-up, then "Getting call result…", then Confirm prescription. **15 and B3 show only "Waiting for the call to end…" while the call is live; Request next case · Back to Home appear after the hang-up. 15b `call.endCallFirst` retired** (replaces D-63, D-81 F26).
  11. **16 copy (CW-F3):** one doctor line for A and B, unchanged — in B the Health Advisor joins only after Confirm, so it already reads right.
- **Why:** each button keeps one meaning; nothing lets a doctor close a case without speaking to the patient; only the partner's record proves the gate; patient-side failures are handled by the system, not Ops.
- **Engineering (backlog):** callback refusal without leg 2; hangup-cause mapping and doctor-case retry settings; does Knowlarity send a call-ended event; partner for Pilot Non-Value Meds; mismatch analytics table.

### D-84 · Copy standard adopted; copy fixes go to a PRD annex, not to the frozen pictures — 2026-11-03
- **Decision (Apurva):**
  1. **Copy rules v2** (`docs/reviews/2026-11-03-copy-audit/COPY-RULES.md`, 26 rules) are the standard for all app text. They were drafted from D-48 / D-65 / D-66 / D-77 / D-81 / D-83, checked against the Atlassian, Polaris, Apple HIG and Material writing guides, and revised after a Codex critique (`codex-report.md`). Pointer in `docs/feedback-rules.md` §11.
  2. **Audit only, no screen changes now.** A terminal audit logs every string that fails a rule, with the rule and a proposed fix, in `COPY-AUDIT.md`. Apurva decides the fixes there. They are applied while building the prototype (copy comes from `messages.json`), and the table is attached to the PRD as the copy annex. The frozen pictures are not re-rendered for copy; where they differ, the annex wins.
  3. The two fixes already agreed go into the annex: `callback.notReached` → "Couldn’t schedule the callback. The patient wasn’t reached."; `case.noMedicines` → "No medicines on this order. Our Ops team will check it."
- **Why:** copy fixes are one-line changes in the copy file; re-rendering 149 frozen states for wording would cost a full round each time. The prototype build touches every string anyway.
- **Amended same day (Apurva, 08:33):** some fixes change layout (outcome-card lines removed, a narrower button), and the prototype is checked against the pictures. So **all** decided copy fixes are applied in one terminal round, re-rendering only the affected states. The pictures stay the single source of truth; the annex (`COPY-ANNEX.md`) becomes the record of what changed. Order: audit run 2 on v2 → Apurva decides the final list → fix round.
- **Main-thread calls on the copy round's questions (Apurva delegated, 09:45):** outcome lines are fixed in the case page's relabel layer (`case.html`), not in the old prototype's `app.js`; "shortly" dropped from the forward scripts (no agreed callback time — rule 6); "Unavailable" kept as a fixed button name; timers stay "m:ss"; "Wrong code." and "Your selection is saved." kept (D-81 / D-65); "Not you? Switch account" kept (one button); no new screen for a missing record (D-83 pt 9: the doctor isn't interrupted; s7f says "It isn't confirmed until the call record arrives."); "Our Ops team" stays a placeholder (OQ-035); hidden legacy markup in `case.html` left for the rebuild; accessibility items F24–F26, F28 moved to the prototype build (backlog). Rules → v2.1.
- **Apurva (09:55), Fallback B review:** no text tells the patient or the doctor that a Health Advisor is "unavailable" — it signals we lack capacity. Patient script on 15 / B3: “I’ve written your prescription. Our Health Advisor will call you back to help with the next steps.” Doctor card while live: "Read the script, then end the call." (amber); after the hang-up: **title only, "Forwarded to Health Advisor"** (Apurva 10:01 — a body line would repeat the title; same as 10b) (neutral grey — nothing to act on, forward not yet confirmed, CW-F2).

### D-85 · Skip HA on a live call: one waiting screen, confirm on the result (17 changed) — 2026-11-03
- **Decision (Apurva, 10:23–10:26; first raised in the prototype-readiness thread):**
  1. **17 (B and A):** Skip HA → reason → back on the case with the grey note **"Health Advisor call will be skipped. End the call when you're done."** (`call.skipHa`), the no-HA script, Skip HA gone, and the bar showing one status line, **"Getting call result…"** (`call.resultWait`), from the moment Skip HA is chosen until the result arrives. No buttons while waiting. The instruction is allowed because no control in the app ends the call (copy rules rule 7).
  2. **The result decides the next screen**, the normal path: over the gate → **8a Confirm prescription** → 10a; too short → **6** (Call again · Callback); patient side failed → **9**; no result in 3 min → 7c / 7d (CW-D1).
  3. Skip HA on 16 is unchanged (call already over → reason → Confirm prescription → 10a).
- **Replaces** CW-E2's two-step status line ("Calling {name}…" until the hang-up, then "Getting call result…"): one line is simpler, and the note tells the doctor to end the call. An earlier draft of D-85 (confirm at once → "Waiting for the call record") was **rejected**: a call that turned out too short would be silently unconfirmed and the doctor couldn't recover it with Call again; confirming on the result routes every outcome to the right screen and needs no new state.
- **Still open in the readiness thread:** answered 2026-11-03 — see D-87.

### D-86 · The notice band inside the action bar is centred — 2026-11-03
- **Decision (Apurva, after a side-by-side render, `docs/reviews/2026-11-03-copy-audit/bar-notice-alignment.png`):** the result notice inside the pinned bar (`.tm-actionbar > .tm-notice`, D-82) is centred: icon and text centred as a group, wrapped lines centred and balanced. All other notices (top of the page, inside sheets, in content) stay left-aligned.
- **Why:** everything else in the bar is centred (button labels, status lines). The bar messages are short and fit on one line at 360, and balanced wrapping keeps a rare second line even. The band is already a bar-only variant, so the Notice component's alignment elsewhere doesn't change.
- **Applied:** one central CSS rule, RULES §9.5, beyond-salt, re-render of the states with a band in the bar (`docs/renders/2026-11-03-bar-notice-centre/`), then the Design System artifact.

### D-87 · Fallback B is the one Pilot flow; A-only screens later; calling-flow page for Engineering — 2026-11-03
- **Decision (Apurva, prototype-readiness thread):**
  1. **B is the one Pilot flow** for every Pilot case, Non-Value Meds included: the doctor confirms on the live call (B1), B2 checks for an HA → free: transfer (13 → 14), none: forward (B3). No separate Value / Non-Value Meds scenario at the start of the call.
  2. **A-only screens (11, 12, 8b) are left out of the first build**; built later as version A.
  3. **Calling-flow page** for Engineering (`calling-flow/`, live on the doctor-portal site at `/calling-flow/`): every calling state, trigger, button, event and rule from app-logic; solid = doctor action, dashed = backend event; **happy path** per case type (Cat4 / HA skipped → 10a; Pilot → 14 Transferred, not the forward) drawn blue, happy-path boxes filled (primary), others white (secondary); highlighting a case type numbers its happy path with Previous / Next. Checklist and results `docs/reviews/2026-11-03-calling-flow-site/CHECKLIST.md`.
- **Why:** B is what launches; one Pilot flow means one set of screens and tests. Engineering needs the whole flow, with actions and events apart, to agree the app ↔ backend contract.
- **Rejected:** happy path shown as solid vs dotted lines (would lose action vs event); greyed-out side branches (reads as "not applicable"); "no HA free → forwarded" as a second happy path.

### D-88 · Build readiness answered: v3 now, shell first; Part C closed; deploy on request; Help / bell placeholder — 2026-11-05
- **Decision (Apurva, prototype-build thread):**
  1. **Build order (Q1):** build plan + rebuild checklist **v3** now; they are the base of the engineering spec and the first draft of the test cases. Step 0 (shell) first, then one journey at a time, Fallback B before version A. PRD, engineering spec and test cases are not a gate for the build (replaces D-79 (c)–(d) order for the prototype).
  2. **Storyboard review Part C (Q5): closed.** Every journey was walked through; only the calling flow needed the long review (D-83). The open entries in the backlog and the readiness check were stale.
  3. **Preview site deploys (Q3):** `truemeds-doctor-app-preview` deploys only when Apurva asks (`[deploy]` in the PR title), as the current site.
  4. **Help and the bell (Q4, P9):** stay active where the pictures show them; tapping opens a blank placeholder page (`[OPEN DECISION]`). **Icon background (P6b):** no preference — white used as the default (the blue mark would disappear on a blue tile); change on request.
- **Why:** screens, app logic and the calling flow are frozen, so the plan and checklist won't be rewritten by the documents; deploys cost Netlify credits.
- **Rejected:** keeping D-79's documents-first gate (blocks a build whose inputs are already frozen); building all journeys at once; deploying on every push.

### D-89 · Pilot 7d ends on Forwarded; phone check at step 6; testing on a phone — 2026-11-05
- **Decision (Apurva, after the plan v3 review):**
  1. **Pilot 7d (Q-A):** after Confirm & forward on 7d and a call record over the gate, 7f ends on **10b Forwarded to Health Advisor**, not "Prescription confirmed". Cat4 7d still ends on 10a. No new picture. Fixes app-logic §5 row 7f and `calling-flow/data.js` C7f (step 0 staleness fixes).
  2. **Phone check at step 6 (Q-B):** yes — one preview deploy; Apurva plays the Pilot scenarios on his phone before step 7.
  3. **Testing on a phone** (clarified 2026-11-06: covers every journey — sign-in, OTP, unlock, Home, case, Prescribe and calling — and the drawer shows the controls for the current screen): the phone shows only the app. The story is set on the desktop review panel and sent by **QR code / play link** (no server); a small **hidden drawer** on the phone changes things mid-flow. A **live desktop remote** is a later option (backlog §4b).
- **Why:** each ending names what happened and D-50 keeps forward and confirm as separate outcomes; Pilot is the most changed journey; controls on top of the app make the phone test stop feeling like the real app.
- **Rejected:** "Prescription confirmed" for both 7d routes (counts a forward as a confirm); phone checks only at steps 5 and 8; review panel stacked above the app on a phone; live remote now (needs a relay — Netlify function credits or a third-party service — and more to build).

### D-90 · Build plan and rebuild checklist v3.2 approved; build starts at step 0 — 2026-11-06
- **Decision (Apurva):** `docs/proposals/2026-11-05-prototype-build-plan-v3.md` and `docs/reviews/2026-11-05-rebuild-checklist-v3.md` (v3.2, incl. D-88, D-89 and the independent review merged in `docs/reviews/2026-11-05-plan-v3-review/MERGE.md`) approved as the definition of done for the prototype build. P1–P6 as written. Build starts at step 0 (shell + the stale-line fixes in MERGE.md §4). Frozen from here: new findings are bugs or next-version ideas.
- Also done before approval: `a-confirm-failed` re-rendered without Callback (D-83 CW-C3; bug, backlog 2026-11-05).
- **Why:** inputs are frozen and both reviews' findings are applied; the checklist is the test-case base.

### D-91 · 7c "Checking call result" shows the same screen as 5 — 2026-11-06
- **Decision (Apurva):** 7c stays its own logic step — the app asks the backend for the call record; found → the normal result path, nothing found → 7d — but the doctor sees **the same screen as 5**: "Getting call result…" status line (`call.resultWait`), normal bar height, no script, no buttons. The `s7c-checking` pictures (390 + 360) are retired; 7c uses `t05-result-wait`. Copy key `call.checkingResult` retired. Replaces B-02 for 7c (B2 keeps it).
- **Why:** the old 7c picture kept the hidden 7b question for height and showed an empty half tray; the doctor has nothing to do on either screen, so one waiting screen is clearer.
- **Rejected:** keeping a separate "Checking call result…" screen; keeping the tall bar for height.

### D-92 · Sample doctor is "Dr. Kunal" (unlock greeting, Profile) — 2026-11-06
- **Decision (Apurva):** the sample doctor is **Dr. Kunal** — the returning-unlock greeting reads "Hello, Dr. Kunal" (was "Hello, Dr. Apurva") and the Profile page shows "Dr. Kunal Wani" with initials "KW" (was "Dr. Apurva Shetty", "AS"; Dr. Kunal Wani, Truemeds COO, who agreed (Apurva, 2026-11-06)). Re-rendered: returning-unlock (7 states) and the Home Profile pictures (3 states), 390 / 360; nothing else on them changes.
- **Why:** the sample doctor should not carry the product owner's name. His photo as the Profile avatar is a separate design change: render for approval after step 1 (backlog).
- **Rejected:** "Dr. Sachin" (either was fine; one name used everywhere).
- **Restored 2026-11-09** from the build thread's chat after the old Mac died before this entry was committed; the re-rendered pictures were lost too and are redone in the step 1 recovery round.

### D-93 · Faster sign-in offer: the phone can't do it at Turn on — 2026-11-09 (placement revised the same day)
- **Decision (Apurva):** if the phone answers "unavailable" when the doctor taps **Turn on** (e.g. fingerprints removed after the offer appeared), the offer screen **stays as it was**: title, subtitle, tile and the three points. The bar shows an **amber warning notice** ("Faster sign-in isn't available on this phone right now.", `unlock.unavailable`, `alert-triangle`) above a single primary **Continue** → Home. Not now is hidden. Faster sign-in is not enabled, and the offer is recorded as shown. New state `offer_unavailable` (390 / 360), plus one new label "Continue" (`offer.continue`). Approved concept: `docs/renders/2026-11-09-step1-recovery/session-5/d93/bar-proposal/`. Closes OQ-036.
- **Why:** it is the result of the Turn on tap, so under RULES §9.5 (A-19) the notice goes in the bar above the button, like the approved "Couldn't turn on" and Offline states. Warning, not error, because the phone is blocking the action rather than an action having failed. Keeping the screen unchanged shows what the doctor tried to turn on, so no content needs hiding. Neutral wording, because the phone gives no reason.
- **Rejected:** notice at the top of the panel (first D-93 version, rendered in session 5: that placement is for the screen's general situation, not the result of a tap); hiding the three points; a bottom sheet (sheets are for choices and confirmations, RULES §9.4, and a one-button sheet is just an alert); Try again (can't succeed); going to Home silently; "Biometrics is not enabled" (wrong in two of the three causes, and jargon); opening phone settings now (iOS can't open the Face ID / Touch ID page, and the web prototype can't open settings at all). Android "Set up on this phone" is logged in backlog §4b.

### D-94 · Approved pictures re-rendered on the new Mac (same designs) — 2026-11-09
- **Decision (Apurva):** after step 1, all 148 approved pictures are re-rendered from their approved sources on the new Mac, and screen captures are made repeatable. Each picture is checked to differ from the old one only by text-edge smoothing: no moved boxes, shifted rows or colour changes. The main thread reviews that evidence before the pictures replace the approved set. Then the anti-aliasing allow-list is removed, so app-vs-picture compares must match exactly, apart from listed, reasoned regions.
- **Why:** 128 pictures came from the old Mac and 20 (D-92) from the new one. The mix forced an anti-aliasing allow-list and capture retries, and that test debt would triple in step 2. No design changes.
- **Rejected:** keeping the allow-list (weaker test, and it grows with every step); refreshing during step 2 (mixes two kinds of change).

### D-96 · Native hand-off kit for the React Native team, piloted on Sign-in — 2026-11-09
- **Decision (Apurva):** the React Native team gets a **hand-off kit** in the repo (`handoff/`), not a token list or hand-written RN code. For people: foundation files (tokens, icons, messages, native fonts), a spec for each building block (parts × states → native token), a screen viewer (tap an element → block, tokens, spacing; "tokens used" table; raw values flagged red), behaviour links and a "what changed" list. For their AI: `AGENTS.md` + `CLAUDE.md`, a skill, one data file per screen, and `DECIDED.md` / `OPEN.md`. Everything factual is generated from files we already maintain. (1) The app team builds and owns the RN components and screens; we own the contract. (2) The October TSX and hand-off notes in `ui-screens/native/` are marked "don't use — see `handoff/`" once the kit is approved (backlog). (3) Pilot screen: Sign-in. Proposal: `docs/proposals/2026-11-09-native-handoff-kit.md` (§6 is the done-checklist). **Amended same day (Apurva):** built the D-95 fast-build way: Codex writes the checks from the proposal before the build and is the fresh-AI tester and the critic; tap-to-inspect at 390 only (360 as pictures); one evidence sheet; runs in parallel with the prototype build (own files only). (Numbered D-96: D-95 is the fast build.)
- **Why:** a new team on a new app. A token list says what exists but not where to use it; a PRD alone makes the engineers' AI ask questions that are already answered, because it can't tell decided from open. We are not on the same Claude account, so the kit travels as files in the repo, which their Claude, Codex or Cursor read on their own. Hand-written RN screens went stale within three weeks; generated files can't.
- **Rejected:** Figma Dev Mode (not our source of truth, no React Native names, paid seats); a Style Dictionary pipeline (native tokens are already generated); writing their RN components or screens; a per-screen token list alone (doesn't cover the components, which aren't exported to RN); shared Claude artifacts or projects (different accounts).

### D-95 · Fast build for steps 2–8: lift the approved HTML, test the logic, picture compare as a report — 2026-11-09
- **Decision (Apurva):** steps 2–8 are built in two terminal runs (A: steps 2–5, B: steps 6–8), aiming to finish today. The approved, audited HTML for every state is lifted into the app. The plan v3.2 build rules (B1–B14) stay. **Cut:** the per-state pixel gate (the compare runs once per run as a report, and only states over 1% different are looked at); per-session Codex loops. Instead, per run, **Codex writes the test cases and Playwright tests from the spec before the build**, and does one full critique at the end (Apurva: use Codex fully; tests written independently of the build); per-state tests for screens that only display (tests stay for gates, routing, outcomes, hold / retry, refusals, reopen); per-session screenshots. Brief: `docs/renders/2026-11-09-build-fast/TERMINAL-BRIEF.md`. Amends D-90 (plan v3.2 §5 and B15) for steps 2–8.
- **Why:** the screens are frozen and audited as HTML, so lifting the markup makes them right by construction. A prototype breaks in its wiring, not its pixels. Step 1's verification load (one session per journey, Codex each session, region-by-region compare) would put the rest at days, which is close to Engineering's own build time.
- **Rejected:** keeping v3.2's full verification for every step; a code-to-code (DOM) comparison (more work than lifting the markup, and lifting it is that check).

### D-97 · Desktop phone frame at the real phone shape; review controls in one right-hand column — 2026-11-09
- **Decision (Apurva):** the desktop preview frame is **390 : 844** (exactly 390 × 844 when the window allows, scaled down evenly otherwise), replacing 9:16 in the central design system (`design-system/RULES.md` §7, all projects). Review controls sit in **one column on the right**, top-aligned with the frame. "Test on phone" becomes the first folding row of the review panel (it was a separate card in the left gutter, session 4). Also: the QR / play link uses the Mac's network address when served locally, the default story is the happy path (patient answers, call over the gate), panel summaries wrap instead of being cut off, the **test numbers and codes** (app-logic §11) are listed in the Sign-in answers row (tap to fill), and "Settings" becomes **"Timings and limits"** in plain words with a Rule / Stand-in tag, moved with Event log under "Advanced" at the bottom.
- **Why:** the approved pictures are 390 × 844 (and 360 wide). The 9:16 frame was about 22% shorter for its width than a modern phone, and up to 450 px wide on big screens, so the prototype showed squashed screens that didn't match what was approved. The panel and the QR card were on opposite sides and didn't line up with the frame. The typed test inputs were invisible in the panel, and "Settings · 26 values" meant nothing to a reviewer. Screens are designed by width (RULES §8) and already pass at 360 × 640 to 430, so no screen or picture changes.
- **Rejected:** keeping 9:16 (doesn't match the approved pictures or real phones); a fixed 390 × 844 frame that doesn't scale (it would overflow short windows); the QR card in the left gutter (splits the controls).

### D-98 · Hand-off kit review: missing tokens added, countdown end, small rulings — 2026-11-09
- **Decision (Apurva):** (1) Sizes the Sign-in kit found with no token become design-system tokens (border width, focus ring width and offset, logo lockup width, icon sizes incl. the notice icon 20, spinner size and ring), listed in `beyond-salt.md` as `[PROPOSED]`; the "+91" prefix and the logo's accessible name "truemeds for doctors" become `messages.json` keys used through `MSG()`. No visual change. (2) When the "Try again in m:ss" countdown on Sign-in ends, the "Too many attempts" notice goes away and Send OTP works again (closes kit OPEN o06; app-logic §2).
- **Main thread rulings (bugs, fixed where they occur):** red in the kit means only a typed size, colour or word (layout keywords and zeros are shown, not flagged); the kit excludes the reference page's own review and capture scaffolding (H05); the notice sits 16 below the field as the approved pictures show, and RULES §8.3 wording is corrected; the busy spinner ring uses `--tm-content-inverse` instead of `#fff` (same white); RULES §8.13's stale "Sign-in is 174 today" line is removed; the native logo ships as PNG exports of the locked SVG (no redraw); the static font files from the font's upstream repository at the commit Google Fonts pins are accepted.
- **Why:** a one-time foundation fix serves every later screen and keeps engineers from inventing their own constants; a finished wait should leave the screen ready to try again.
- **Rejected:** one "named constants" file for token-less values (engineers would copy it as a pattern); keeping the notice until the number changes (the screen would keep reporting a wait that's over).

- **Follow-ups (main thread, after REPORT-2):** busy-spinner timing gets its token in the D-99 pass (`--tm-duration-spinner`); the 8-line `build.py` / `build_native.py` change that reads the `size` section is accepted; `.tm-btn--busy span > .tm-spinner { vertical-align: -3px }` stays as a `raw-ok` optical nudge; `feedback-state-map.md` placement rule now says 16 below the field / 8 below the button; one more fresh-AI check (Codex only) after D-99 for a strict pass.

### D-99 · Design-system token pass: every size, border, timing and layer gets a name — 2026-11-09
- **Decision (Apurva):** the design system gets the token families SALT never had — sizes, border widths, timing, layering, a bar shadow, disabled / pressed opacity, and web-only layout widths — all `[PROPOSED]` in `beyond-salt.md` (a section Apurva shares with the design team). Every raw value in `src/components.css` and `app/screens/` is replaced; what may stay raw carries a `raw-ok` marker or is a listed exception. RULES §2 rule 1 is widened to these kinds of value; §5 gains "Would the native app need a name for this value?". A guard (`design-system/scripts/check_tokens.py`) fails on any new raw value. No visual change (all approved pictures re-captured identical). Run A1 waits until this is done, and Runs A1 / A2 lift Home, Case and Prescribe with tokens only. Brief: `docs/renders/2026-11-09-token-pass/TERMINAL-BRIEF.md`; audit: `docs/reviews/2026-11-09-design-system-token-audit.md`. Target: under an hour.
- **Why:** the hand-off kit (D-98) found typed sizes; the audit found ~150 more. Root cause: RULES §2 only covered colour, spacing, radius and shadow (SALT's families), so typed sizes passed every review, and no one asked what native needs when `native/tokens.ts` was created (2026-10-30). Fixing before Home, Case and Prescribe are built avoids building them with typed values and redoing them.
- **Rejected:** fixing after the build (rework); a "constants file" per app (D-98); a 2–3 hour run (the token table was settled in the main thread, so the run only applies it).

### D-100 · Way of working: rails, one review, run chain — 2026-11-09
- **Decision (Apurva):** checking moves from repeated loops to rails and milestones, written centrally in `workflows/core/build-with-agents.md` (all projects) and applied here. (1) **Size the job:** small, mechanical fixes are done directly by the main thread with the one relevant check; terminal runs are for builds. (2) **Rules with no exceptions are tools:** a stylelint-based token check (`design-system/scripts/check_tokens.py`), run after every CSS edit by a Claude Code hook and at every commit by the git pre-commit gate. (3) **One review per run,** Codex against the spec, correctness only, style skipped; one fix pass; a second review only for blockers. (4) **Your eyes for looks:** one phone walkthrough per journey; your notes and review findings go on one list, fixed in one pass. (5) **Foundation check** before anything others build on: "who uses this next, and what will they need?" (6) **Every bug gets its smallest test.** (7) **Unattended chain:** `scripts/run-chain.sh` runs token pass → A1 → A2 → B, each in a fresh headless session with a turn cap, ending in `DONE` / `STOPPED` in `docs/runs/STATUS.md`; a main-thread scheduled check-in reviews each report and writes rulings to `docs/runs/RULINGS.md`. Set-up brief: `docs/renders/2026-11-09-rails/TERMINAL-BRIEF.md`.
- **Why:** reviews checked work against its brief, so a wrong rule passed every time (D-99); slow checks ran on every change while fast ones didn't exist; reviewers asked to find problems always find something, which caused loops. Sources: Anthropic's Claude Code best practices (hooks for no-exception rules; review against the spec, skip style), Pawel Huryn (review results, not code; smallest test per bug; human eyes for taste), Gabor Meyer via Aakash Gupta (effort in the spec; reviews before building).
- **Rejected:** a "can't finish until checks pass" Stop hook (several tabs share this folder, so one tab's half-done CSS would block another); a hand-written guard instead of stylelint; running the chain from a cloud scheduled task (it can't reach the Mac's Claude Code, Codex or Chrome).

### D-101 · Hand-off kit Product answers for Sign-in (o04–o26) — 2026-11-09
- **Decision (Apurva, on the main thread's recommendations):** (o04) more than 10 digits that aren't a +91 / 0 prefix → show "That’s more than 10 digits. Check the number." instead of cutting silently. (o05) no passive offline notice on Sign-in; the notice shows only after Send OTP. (o07) the logo's 16 from the top is measured from the **safe area** (below the status bar / notch). (o08) Android back on Sign-in (the first screen) **leaves the app**. (o10) coming back from OTP via Change keeps the number and it edits normally (the first typed digit does **not** replace it). (o11) Terms → `https://www.truemeds.in/legal/terms-and-conditions`, Privacy → `https://www.truemeds.in/legal/privacy-policy` (placeholders, linked from the live Terms page), configurable from the server, not typed into the app. (o17) Sign up opens a browser **inside the app** (with a close button). (o18) nothing is remembered per number; an earlier answer shows again only after a new Send OTP. (o25) "New to Truemeds? Sign up" becomes one copy entry with a `{link}` placeholder. (o26) "Call Doctor Ops" on a device that can't call → open WhatsApp to the same number; without WhatsApp, show the number with a copy button.
- **Amended same day (Apurva):** the kit is a hand-off of a **prototype with a fake backend**, so the Backend and Design items (o01, o02, o03, o12, o15, o16, o19, o21, o22, o24) are not left open either: each becomes DECIDED with **the prototype's own mock value or behaviour**, marked `[MOCK]` and "keep configurable" so nobody treats it as a production promise. o23 (Expo or plain React Native, navigation library) is the app team's choice and is stated as theirs, not as an open question. o09 stays a prototype-only note.
- **Why:** platform norms (Android back, safe area, in-app browser); a silent cut can hide a wrong digit; Change usually fixes one digit; one copy entry translates safely; the server stays the truth for attempts.
- **Rejected:** keeping the current build's assumptions for o04, o08 and o10.
- **Applied by:** the sign-in follow-up run (`docs/renders/2026-11-09-signin-d101/TERMINAL-BRIEF.md`) for o04, o10, o11, o25 in the prototype; the kit run moves all ten to DECIDED. o07, o08, o17, o26 are native-only (the web prototype has no status bar, app back, in-app browser or call capability).

### D-102 · Launch B: Transferring… (13) keeps the neutral script — 2026-11-10
- **Ruling (main thread, inside D-83 / D-85; run B review):** in launch B (Fallback B), 13 Transferring… keeps the neutral Pilot script `call.scriptNeutral`; `call.scriptTransfer` ("Please stay on the line…") is version A only (app-logic §4 script list; §5 "Transfer path in B reuses 13–15"). The approved `t13-connecting-ha` picture at 390 shows the version-A script and is re-rendered from the build (backlog §2l).
- **Why:** the build follows app-logic; the picture predates the Fallback B launch decision.

### D-103 · Hand-off kit viewer redesign and in-site downloads — 2026-11-10
- **Decision (Apurva, after reviewing a working preview):** the viewer is cut down to what helps an engineer build or helps Apurva walk them through it. Screens get a tab per screen, the phone fixed on the left and a right panel with "When this shows" (plain words) and the tapped element's details; Building blocks get "Where it's used" across screens, linked both ways; internal labels and section numbers go; duplicate tables and the extra pictures go; downloads (whole kit zip and key single files) live inside the site, not Google Drive. Proposal: `docs/proposals/2026-11-10-kit-viewer-cleanup.md`; reference: `docs/renders/2026-11-10-kit-cleanup/preview/`.
- **Why:** the pilot viewer overwhelmed on first open; an outside team can't use our internal codes; in-site downloads always match the viewer's version, Drive would fall behind and need per-person sharing.
- **Rejected:** a separate "components" tab (Building blocks already is that; it gains "Where it's used" instead); keeping the 360 picture (the 360 limit is stated instead); a "Behaviour" list of decision numbers per element (replaced by answered questions in plain words, once per state); Google Drive for downloads.

### D-104 · Faster sign-in offer: again at each OTP sign-in, at most 3 times — 2026-11-10
- **Decision (Apurva):** after "Not now" (or the phone's back gesture), the faster sign-in offer comes back at the doctor's next OTP sign-in, and the next, until faster sign-in is turned on — **at most 3 times in total** (a Product setting, starting value 3). After that it isn't shown again; Profile still turns it on. "Not available on this phone" counts as shown. Remembered per phone and mobile number, as today. Closes OQ-023; replaces D-45's "offered once".
- **Why:** the point is cutting SMS cost, and every OTP sign-in is an SMS sent — the right moment to ask again. Doctors stay signed in between sessions, so OTP sign-ins are rare and the re-ask isn't frequent; the cap stops nagging a doctor who has decided no.
- **Rejected:** never re-offering (placeholder; loses the SMS saving); offering at every app open (nags); no cap.

### D-105 · Returning unlock: two buttons; Use OTP opens sign-in with the number filled in — 2026-11-10
- **Decision (Apurva):** returning unlock drops "Not you? Switch account". It keeps **Unlock** (primary) and **Use OTP instead** (quiet). Use OTP instead, and the automatic fallback after 3 failed unlocks, open **Sign-in with the remembered number filled in** — no SMS until the doctor taps Send OTP. To change account, the doctor edits the number there. Sign-in reached this way follows the normal Sign-in rules: no Back button; the phone's back gesture leaves the app (D-101); reopening the app shows unlock again. Amends D-61 point 3.
- **Why:** three stacked buttons with two quiet ones looked odd; Switch account and Use OTP instead both led to sign-in, so one control now does both. Not sending the SMS straight away also avoids an SMS when the doctor only wanted to switch account.
- **Rejected:** keeping Switch account; a special back gesture from this Sign-in to unlock (rare mistake; reopening the app already returns to unlock; one Sign-in behaving differently is harder to build and explain).

### D-106 · Home v3: setup and available screens — 2026-11-11
- **Decision (Apurva):** Home's two main screens are rebuilt from the agreed building blocks (`docs/proposals/2026-11-11-home-building-blocks.md`, picture `docs/renders/2026-11-11-home-v3/home-v3-final.png`).
  - **Setup:** title "Start taking cases" · subtitle "You can add time or stop anytime." · "Quick picks" (the 6 chips) → "Custom" (the approved wheel, always shown) · "Available until {time}" above "Set availability". No range text and no "Minimum 15 minutes": the wheel stops at 15 min and 10 h. Prescriptions today is not on setup; on ended Home (idle-expired, manually ended) it shows as one row above the picker when the count is above 0.
  - **Available:** title "You can take cases" · subtitle "Request a case now, or whenever you're ready." · one `tm-card` (as on the case page) with two rows of one anatomy (grey icon · 16/24 regular label · L9 value): "Time remaining" with **+ Add time always shown** (compact secondary, like View Rx; greyed offline) on the value line, and "Prescriptions written today", which taps through to Profile (chevron). Replaces A-10 (labels 14 grey) and A-09's "Add time near expiry only".
  - **10-hour cap in total:** the setup wheel goes 0–10 h (at 10 h minutes 0 only; at 0 h 15/30/45); the add-time wheel tops out at what is left, hint "Up to 10 hours in total"; button "Add 9 h 45 min" (hours and minutes from 60 min up). Replaces D-36's "no maximum".
  - **Add-time sheet:** title "Add time", the same Quick picks / Custom picker; its error sits in the pinned actions, 16 above Add.
- **Why:** the old Home's band took ~30 % of the screen, setup had two controls and three competing labels for one value, and "Prescriptions today" read like fine print. Research + two Codex reviews (`docs/renders/2026-11-11-home-blocks-review/`, `2026-11-11-home-v3/`).
- **Rejected:** a setup bottom sheet (extra tap each session, D-36 still right); "You're taking cases" (reads as a case under way); "Ready to consult?" (question mark, Apurva); showing the 15 min–10 h range.

### D-107 · One band for every screen with the logo — 2026-11-11
- **Decision (Apurva):** sign-in, OTP, faster sign-in offer, returning unlock and Home share one band: logo 16 from the top (safe area) · **logo → title 16** · title L1 32/40, one line · title → subtitle 8 · subtitle L3 one line (20 box; nothing inside may grow it) · subtitle → panel 32 · panel radius 24, top padding 32. Panel top lands at 173 on every screen. A title carrying a name may wrap to two lines (unlock). Spec and evidence: `docs/renders/2026-11-11-band-audit/CONCLUSION.md`.
- **Replaces** L6 / D-46 (sign-in and Home 48). **Copy:** offer title "Skip OTPs next time"; Home expired-pending title "Availability ended"; OTP "Change" is an inline link with a 48 hit area that adds no height.
- **Why:** three band heights (173 / 201–213 / 245) made sibling screens look different.

### D-108 · Spacing is measured on what the eye sees; one screen standard below the band — 2026-11-11
- **Decision (Apurva):** gaps are measured between **visible** edges (text, shapes, borders), never between layout boxes. Tap areas and reserved message lines may not add visible space.
  - **8** joins parts of one thing: label ↔ field, field ↔ its helper, a legal line ↔ the button it describes, a picture tile ↔ its caption.
  - **16** separates items inside one group (chips, points, cards stacked, rows).
  - **32** separates different things: a field group, an error or notice box, a link line, a button, a hero tile and the content under it.
  - Notices: a message about one field sits 16 under that field and 32 above the next thing; a message about the whole screen (locked, unavailable) sits at the top of its content or under the thing it blocks, then 32 to the next thing. A notice inside the pinned bar keeps the bar's own spec (16 above its button).
  - Applied: sign-in field + helper → 32 → Send OTP; sign-in "Couldn't send the OTP." 16 under the field, 32 above Send OTP; OTP code boxes (+ message line) → 32 → "Didn't receive it? Resend" → 32 → legal line → 8 → Verify; OTP locked / expired-limited: boxes → 16 → notice → 32 → Verify; offer hero → 32 → points (16 apart); unlock tile → 8 → caption (corrected 2026-11-11 11:32: a tile and its caption join, 8). Visible gaps above and below text are trimmed of half-leading so the visible value is the rule value.
  - The rest of the screen standard is `docs/renders/2026-11-11-screens-audit/CONCLUSION.md` §1, with these visible-gap values replacing its box values where they differ (e.g. its OTP legal → Verify 16 becomes 8 visible; notice → button 8 becomes 32).
  - **An automatic check measures visible gaps on every screen and state**; a failing check stops the build.
- **Why:** both audits passed screens that looked cramped (sign-in) next to screens that looked airy (OTP) because they counted boxes: OTP's visible gaps were 59 / 47 while its box gaps were 8 / 16. Rules written screen by screen ("a notice sits 8 above its button") had no shared principle.

### D-109 · Copy batch, sheet subtitle, unlock prompt on arrival — 2026-11-11
- **Decision (Apurva, main thread's picks):**
  1. **Copy:** sign-in helper "We'll send you an OTP by SMS." · sign-in error "Couldn't send the OTP." · add-time sheet title "Add time" · end sheet "You won't get new cases…" · offer point 1 "Sign in with one touch" / "No SMS to wait for." (Face ID "with a glance", screen lock "with your PIN or pattern") · "New code sent." Vocabulary: **OTP** outside the OTP screen, **code** on it; **faster sign-in**; **availability** (window), **time** (length), **case**, **get** (new cases).
  2. **Sheets:** the subtitle sits 8 under the title inside the sheet header (design-system component).
  3. **Returning unlock:** the phone's fingerprint / Face ID / screen-lock prompt opens by itself once when the app opens; cancelling shows today's screen; the Unlock button stays for a retry. Amends D-38 / D-105.
- **Why:** consistent words across the entry screens; a floating sheet subtitle read as content; industry practice (prompt on arrival) saves a tap every open.

### D-110 · Duration numbers: 1–12 for every unit — 2026-11-25
- **Decision (Apurva):** numbers 1–12 for Days, Weeks and Months; numbers first, then units; Ongoing (6 months) unchanged. Amends the number list in D-17. Answers r3 Q1 (the unit-first proposal is not adopted).
- **Why:** the old list (1–7, 10, 14, 15) looked random; Apurva had asked for fewer, "only till 12". 14 days is 2 weeks.
- **Rejected:** 15 for Days only (tried the same day, then dropped: it sat alone on a fourth row and needed a reset rule).

### D-111 · Visible gaps on the work screens, and the r3 answers — 2026-11-25 · **Apurva (approved 2026-11-26: "Approve all")**
- **Built on Apurva's go-ahead to fix everything overnight as recommended answers; Apurva approved all of them on 2026-11-26.**
  1. **Spacing (r3 drift fixes; the conclusion says 24, its rows list 21: P1–P6, C1–C7, S1–S5, F2–F3, R1):** D-108 applied to the case page, Prescribe, sheets, Profile and Rx viewer (`app/screens/task-gaps.css`).
  2. **Profile** shows "Prescriptions written today" (Home's row, no chevron).
  3. **Closed case, availability ended:** bar caption "Your availability has ended." above Back to Home.
  4. **Status tags** 12 → **14** (`.tm-tag--md`, design system).
  5. **Callback times** stay 3 per row. **Copy:** busy "Scheduling…"; failure "Your chosen time is kept."
  6. **Rx viewer:** tools row 8 below the title row.
  7. **Calling-flow page:** internal desktop diagram; mobile rules §8 don't apply.
  8. **Home, ended:** the count sits on its label's line, so the whole wheel shows above the bar at 390 × 844 (adjusts D-106's row).
  9. **Reference:** `ui-screens/case/case.html` is generated from the app (`scripts/build-case-reference.mjs`).
- **Not changed:** "Time remaining 0:00" on Availability ended (D-53 stands; Apurva to say).

### D-112 · A new OTP sign-in opens a fresh Home — 2026-11-26 · **Apurva**
- **Decision (Apurva):** every new OTP sign-in lands on a fresh "Start taking cases" Home. Availability, its "ended" notice and any case request left from an earlier session that was never logged out (app closed, sign-in expired) are cleared; the backend ends that availability. Prescriptions written today stays; an open case still reopens first (OQ-025). Log out already ends availability and clears the session (B12). Returning unlock continues the same session (unchanged).
- **Why:** Apurva signed in on the local prototype and landed on "Your availability ended." from an old test session. A fresh sign-in should not show an earlier session's notice.
- Built: `app/core/session.js` `freshSignIn()`, called on OTP success (`app/screens/otp.js`). Check: `tests/work-screens.mjs` (18/18). Kit change H10.

### D-113 · Ended Home: no "0:00", notices point to setting it again — 2026-11-26 · **Apurva**
- **Decision (Apurva):** (1) Home "Availability ended" (ran out with a request still open) shows **no Time remaining row**: no "0:00" (replaces D-53's 0:00; CHECKIN 11). (2) The ended notices say what to do next, one sentence per line: "Your availability ended." / "You ended your availability." then "Set it again to get new cases." (was "You won’t get new cases."). The "Available until {time}" preview above Set availability stays as is (Apurva, same day).
- **Why:** a 0:00 timer adds nothing once the window has ended; the notice should lead to the picker and Set availability below it.
- Built: `app/screens/home.js`, `ui-screens/home/home-reference.js`, `app/screens/home.css` (line break), copy registry. Pictures `home_expired-pending`, `home_idle-expired`, `home_manually-ended` re-rendered (other Home pictures unchanged). Kit change H11.

### D-114 · No "Availability ended" screen: Requesting… stays until the answer — 2026-11-26 · **Apurva**
- **Decision (Apurva):** remove the Home "Availability ended" screen (`home_expired-pending`, "Your last request is still active."). If time runs out while **Requesting…** shows, nothing changes on screen: the Requesting… loader stays until the answer. A case → it opens as normal (an open case is never cut off; after it closes, the ended Home). No case, or the request failed → toast **"No cases right now."** then the ended Home ("Your availability ended." / "Set it again to get new cases."). Replaces the expired-pending parts of D-47, D-53, D-107 and D-113 (the 0:00 question no longer arises).
- **Why:** the screen only covered the few seconds between Request a case and the answer, had no action for the doctor and read as stuck; the existing Requesting… loader already covers that moment.
- Built: `app/screens/home.js` (loader kept, toast `home.noCasesEnded`), Home reference, copy registry (removed `home.expiredPending`, `home.titleEnded`), story option "Ended, request open" removed, state map 148 pictures; behaviour row `home.expired-pending` now opens Requesting…. Check: build-fast-a1 R03-e. Kit change H11.

### D-115 · Add time always tappable; shift hours only when sent — 2026-11-26 · **Apurva**
- **Decision (Apurva):** (1) **Add time** is always tappable while available (greyed only offline). If less than 15 minutes fit, the tap opens no sheet and the bar says why: "You can be available for up to 10 hours at a time." (2) **Shift hours** apply only when the backend sends them; none sent → no shift limit, 24×7. When sent, the most a doctor can pick (setup and Add time) is the smaller of the 10-hour total and what is left of the shift; Add time at the shift end says "Cases are assigned until {time}."; outside the shift, Set availability starts nothing and says "Cases are assigned from {time}." ("Available until" hidden). Shifts may cross midnight. No open questions: engineering consumes shift hours if the backend sends them, else no limit.
- **Also closed (Apurva):** a pre-filled duration above 12 cannot happen — without a valid prescription nothing is pre-filled; the doctor sets durations in the 1–12 picker (CHECKIN 13).
- **Why:** a greyed button with no reason is worse than a tap that explains; shift hours are a backend input, not a fixed rule.
- Built: `app/core/session.js` `shiftNow()`; `app/screens/home.js` limits and messages; review panel "Shift hours (from backend)": not sent / 10 AM – 10 PM / 10 PM – 6 AM; copy `home.capReached`, `home.shiftEnds`, `home.shiftStarts`; pictures `home_limit-reached`, `home_outside-shift` (150 states). Checks in `tests/work-screens.mjs`. Kit rows H4, H12.

### D-116 · Case loading: no Back button, phone back offers Release — 2026-11-26 · **Apurva**
- **Decision (Apurva):** while a case loads, the Back button stays hidden (no actions until loaded), but the phone's back button or gesture opens "Leave this case?" (Release case · Stay), so a doctor is never stuck on a case that doesn't load. Supersedes the old picture that showed Back (CHECKIN 12).
- Built: `app/screens/case.js` (phone back while loading). Check: `tests/work-screens.mjs`. Kit change C8.

### D-117 · Super Doctor unassign: only before Call patient or when stuck; the doctor lands on Home with a notice — 2026-11-29 · **Apurva**
- **Decision (Apurva):** a Super Doctor (Ops) can unassign a doctor's open case **only before Call patient**, or **while the call is stuck** ("Still on the call?" after 3 minutes with no result, or result not received). At every other stage the backend refuses it: a call in progress, prescribing or confirming after the call. Today Ops can unassign at any stage, which leaves the doctor on a dead case page.
- **The case:** goes back to the pool for another doctor (not left with anyone). Its place in the queue is the backend's rule.
- **What the doctor sees:** the case closes (with any open sheet or the prescription viewer) and Home opens with **availability still running**, plus a grey notice that stays: "You’ve been unassigned from this case." It goes when the doctor taps Request a case, Set availability or End availability. It is shown instead of an "ended" notice. Offline: shown when the app reconnects and finds the case gone. Notes typed so far are not kept.
- **Why:** reasons vary (doctor stuck on an error, can't attend, language barrier); every stage already has a way out for the doctor (Callback after a call), so blocking unassign mid-call loses nothing. A notice rather than a toast, because a doctor who was stuck or away may not be looking when it happens.
- **Rejected:** unassign at any stage (today's behaviour: loses calls and prescriptions); ending the doctor's availability on unassign (cases are pulled, so the next case doesn't come by itself; the CASS ETA cost is small). An optional "End this doctor's availability" tick on the Super Doctor portal is in the backlog for when that portal is worked on.
- **Left to Engineering:** how the app learns of the unassign (push or regular check). Wording is sent by the backend.
- Built: `app/core/session.js` (`unassignCase`), `app/screens/case.js` (review story "Super Doctor unassigns"), `app/screens/home.js` (notice); new picture `home_unassigned` (151 states). Kit change H13.

### D-118 · Inactivity: 10 minutes without activity releases the case to the pool — 2026-11-29 · **Apurva**
- **Decision (Apurva):** before Confirm is sent, if an open case has no activity for **10 minutes** (one backend setting for every stage), the backend releases it to the pool for another doctor. This includes a case where a valid call already happened: only the doctor who taps Confirm can issue the prescription, so it goes to another doctor (who calls again). After Confirm, never. **No warning** before the release. **Availability keeps running** (same as unassign): cases are pulled, so an available-but-away doctor gets nothing pushed; a doctor back from a short break just taps Request a case.
- **What the doctor sees:** Home with availability running and the grey notice "This case was released because there was no activity." until Request a case, Set or End availability.
- **Claude's calls (stated to Apurva):** any touch, scroll or key in the case counts as activity (else a doctor reading a long prescription loses the case); the app tells the backend it is still active, how is Engineering's. The clock is **held while a call is live or the app waits for the system** (a doctor on a call doesn't touch the phone) and starts again when it is the doctor's turn. Server-side, so a closed app or a dead phone is covered; this answers OQ-025's "doctor never returns".
- **Rejected:** a "Still working on this case?" warning (not needed when any touch counts); a separate flow for consulted cases (no ethical way to confirm for the doctor); ending availability (adds a setup step for no gain; ETA cost is capped by the window).
- **Amended (Apurva, 2026-11-29, after review):** "Still on the call?" (7b) is held like a live call (the 3-minute question keeps the doctor moving; a stuck case is Ops’ to unassign). A failed Confirm is the doctor’s turn again, so the 10 minutes apply ("never" means once Confirm has gone through). Loading counts (phone Back already offers Release). Notice wording: "Your last case was released because there was no activity." (and D-117: "You’ve been unassigned from your last case.").
- Built: `app/screens/case.js`, `app/core/session.js` (`releaseInactive`), `app/screens/home.js`; setting `inactivityRelease`; picture `home_released-inactive`. Kit change H14.

### D-119 · Several prescriptions in one viewer — 2026-11-29 · **Apurva** (design: Claude, approved to proceed)
- **Decision:** an order can carry several prescriptions, PDFs and photos alike. They open in the one full-screen viewer, in upload order. Title "Prescription 1 of 2"; **Previous** / **Next** in a bar under the document (never over it), disabled at the ends; a sideways swipe at 100 % also moves; moving resets zoom, rotation and position. One prescription: unchanged (title "Prescription", no bar).
- **Samples (Apurva, 2026-11-29):** customers mostly upload phone photos, so the review case "Several prescriptions (PDF + photos)" holds three, in every scenario: a clinic PDF, a phone photo of a handwritten prescription, and a phone photo of a medicine strip (always a tablet or capsule). All drawn; no real patient data. The picture shows 2 of 3 (the handwritten photo, both buttons on).
- **Why the bar:** arrows over the paper hid part of the prescription and were hard to see on the dark backdrop (tried first).
- Built: `app/screens/rx-viewer.js`, `app/data/cases.js` (review story case "Two prescriptions (PDF + photo)", [MOCK ASSUMPTION] data); picture `a-rx-viewer-several`. Kit change C9.

### D-120 · All wording comes from the backend — 2026-11-29 · **Apurva**
- **Decision (Apurva):** every piece of wording the app shows, including button labels and titles, is sent by the backend; the app hard-codes as little as possible. **App-side only:** offline messages (no server to ask), phone-number and OTP format errors, and one generic fallback "Something went wrong. Try again." when a message is missing or a call fails.
- **Claude's call (approved as stated):** the app downloads all wording when it opens and keeps the last copy on the phone; a copy of the kit's wording ships inside the app only for a first open with no connection. The kit's `messages.ts` is the **reference wording the backend sends**, under fixed keys; screens are built against the keys.
- **Kit:** each key to be marked backend or app-side in kit 2.0.0 (with the app team's rules).

### D-121 · 11 Nov entry and Home pictures approved — 2026-11-29 · **Apurva**
- **Decision (Apurva):** "we can lock the Nov 11 screens, things look fine." The r2-build pictures of sign-in, OTP, faster sign-in offer, returning unlock and Home (D-106 – D-109: one band, visible gaps, real-size 360 × 640 frames) are approved and locked, together with the Home states added since (D-113 – D-118). CHECKIN 1 closed.

### D-122 · Kit release 2026-12-02: the app team's questions answered — 2026-12-01 · **Apurva**
- **Decision (Apurva):** one kit with everything (version 2026-12-02, previous 2026-11-10, breaking). All 34 answers to the app team's design-system questions (DS1–DS34) approved as drafted; DS23 option A (the medicine row is named by its text, with the hint "Opens Prescribe."); DS31 option A (no swipe-down on sheets in this release, open with Design). The 10 new design values approved.
- **Toast (Apurva):** a toast stays **10 seconds**, not about 4 (new token `duration.toast` = 10000; app, design-system rule §9.5 and DS21 changed).
- **Other choices:** OTP is 4 digits; light theme only, text follows the phone's setting up to 1.3 times; the two-button bar stacks when a label doesn't fit (DS10). Every state written for every block; close-up pictures only where a state looks different on blocks the doctor taps (59). Renamed blocks and removed copy keys stay one kit, marked deprecated. Each copy key marked backend or app (D-120). `changes/` folder kept.
- **Open:** backend text format (finished text or `{placeholders}`), owner backend team (o28); sheet swipe-down, owner Design (o29).
- Source: `docs/proposals/2026-12-01-kit-release-final.md`. Built by runs k1 and k2 (`docs/renders/2026-12-01-k1-kit-data/`, `docs/renders/2026-12-01-k2-kit-release/`). Kit DECIDED ds-01…ds-34 and be-01 cite this number.

### D-123 · Wording arrives as templates — 2026-12-02 · **Apurva**
- **Decision (Apurva):** the backend sends each message as a template under its key, with `{placeholders}` the app fills in (for example "Prescription {n} of {total}"), not finished text. The industry standard; it also fits D-120 (the app downloads all wording when it opens and keeps the last copy, so one template serves every case).
- **Counts:** where the wording for 1 differs, it keeps its own key ending in `One` (for example `otp.triesLeftOne`), as the kit has it; no key changes.
- **Kit:** DECIDED `be-02`; the open item on text format is closed. Apurva tells the backend team.

### D-124 · Case screens grouped by journey; "Profile during a case" retired — 2026-12-03 · **Apurva**
- **Decision (Apurva: "Yes, regroup"):** the case screens are listed in the same groups, in the order a doctor meets them, in the prototype's Jump to a state and in the kit viewer: **Case page** · **Prescribe** · **Call · Cat4** · **Call · Pilot** · **Case finished** (Request next case · Back to Home: prescription confirmed, forwarded, transferred, patient unavailable, callback scheduled, availability ended during the case) · **Case sheets** · **Transfer (later)** (version A). Plain names, no state codes. One source: `app/review/state-names.js` (groups with `kit`); the kit build reads it (`scripts/build-handoff.when.mjs`).
- **Retired:** `home_profile-case-open` ("Profile during a case"). Profile opens only from Home, and Home always reopens an open case first, so the screen can never show; Log out is always on Profile. 152 picture states. Copy key `profile.logoutBlocked` is no longer used (deprecated in the next kit).
- **Why:** Apurva could not find the closed-case screens (they were in the kit, but its Calling tab listed 49 states A–Z by code, with case-page, sheet, finished and later states mixed in) and spotted the impossible Profile state.
- **Parked (Apurva, same day):** shift hours and the 10-hour limit ("maximum 10 hours in the same day" and "working hours 7 AM – 11 PM" are two rules): a separate discussion; today's messages stay until then.
- **Kit 2026-12-04 (Apurva, 2026-12-04: "build the 2026-12-04 kit now"):** a new version, not an edit of 2 Dec (a sent version never changes; GitLab keeps `kit-2026-12-02`, the compare between tags shows the difference). Previous 2026-12-02, breaking: no. The whole kit is rebuilt and published; only these changes differ. The 9 keys deprecated on 2 Dec stay one more kit (removing them now would only confuse; the team hasn't started); `profile.logoutBlocked` joins them.
- **Release tooling (same day):** each kit is compared with the previous kit as sent (`scripts/kit-changes/kit-<previous>.json`, taken once from git); CHANGES.md = a short new section (`notes-<version>.md`) on top of the previous CHANGES.md as sent (`history-<previous>.md`); QA-CHECKLIST.md covers every version with a `qa-<version>.json`, newest first.

## Design system changes made for this work

### D-60 · Secondary button without drop shadow (design system) — 2026-10-24 · **REVERTED same day**
- **Reverted (Apurva, 2026-10-24):** keep the secondary button as SALT has it today — white, grey border, brand label, drop shadow. The change below was undone; recorded so it isn't proposed again without new information.
- **Decision (Apurva):** `.tm-btn--secondary` keeps SALT's white fill, grey border (`--tm-border-default`) and brand label, but **drops SALT's drop shadow** (`--tm-shadow-button-secondary`). Fixed centrally in `design-system/src/components.css`; listed in `beyond-salt.md`; `RULES.md` wording corrected (it said "brand border", which never matched SALT or the code).
- **Why:** SALT gives only the secondary a shadow and the primary none, so secondaries looked raised above the main action. The doctor app is the design system's first project; a clear miss is fixed at the source.
- **Rejected:** keeping the shadow for parity with SALT; a blue border (never SALT).
- Render: `docs/renders/2026-10-22-calling/secondary-shadow-before-after.png`. Affects every screen with a secondary button (approved A–D renders show the old shadow until re-rendered).

### D-21 · Toggle fix and a large chip size — 2026-10-07
- **Decision:** Fixed a design-system bug (a checked toggle inside a label stayed grey). Added `.tm-chip--lg`
  ([PROPOSED], about 46px tall) for choices tapped during a call.
- **Why:** The standard chip is a compact filter chip, too small as a main tap target.

### D-24 · Quiet and on-dark buttons [PROPOSED] — 2026-10-08
- **Decision:** Added `.tm-btn--quiet` (grey, no fill — app-bar and sheet close) and `.tm-btn--on-dark` (light, no
  fill — controls on dark surfaces such as the Rx viewer). Both [PROPOSED] in `design-system/src/components.css`.
- **Why:** the existing ghost button is brand blue, which made a close cross look like the main action; and nothing
  existed for white controls on a dark background.
