# CHANGES

**Kit 2026-12-04** · previous 2026-12-02 · **breaking: no**. One section per version below, newest first. Started from an earlier kit? Apply every Must and Looks row from that kit's version up; `QA-CHECKLIST.md` tests them.

## 2026-12-04

Previous: 2026-12-02. Breaking: no. As data: `changes.json` (this kit against 2026-12-02).

### Changes

| # | Change | Kind |
|---|---|---|
| L1 | **Screens tabs follow the case journey** in the viewer, in the same groups and sequence as the prototype's Jump to a state: Case, Prescribe, Call · Cat4, Call · Pilot, Case finished (Request next case · Back to Home), Case sheets, Transfer (later). The Calling tab is gone. Screen files and state ids are unchanged: `screens/case.json` still holds every case and calling state (D-124). | No work |
| L2 | **State removed: `home_profile-case-open`** ("Profile during a case"). It can't happen: Profile opens only from Home, and Home always reopens an open case first. Profile always ends with Log out; if you built the "You can log out after this case is closed." notice on Profile, remove it (D-124). | Must |
| L3 | Copy key `profile.logoutBlocked` is deprecated (still in `messages.ts`, removed in a later kit). The 9 keys deprecated in the 2 Dec kit stay one more kit too. No other text, design value, icon or block changed. Also regenerated: `DECIDED.md` `home-27` (the Profile rule, D-124 added) and, on Prescribe `d-notes-keyboard`, the three layout containers behind the open sheet now record screen-reader role `none` (a difference in the measuring browser; the screen and its behaviour are unchanged, nothing to build). | No work |

States added: none. Removed: `home_profile-case-open`.

## 2026-12-02

Previous: 2026-11-10. Breaking: yes. As data: that kit's `changes.json` (GitLab tag `kit-2026-12-02`).

**New in the 2 Dec kit, read first:**
- `kit.json` (the version) and `changes.json` (every change below as data, generated with the kit) are new at the root. No folder and no foundation file was renamed or moved. **Block files did change:** 4 renamed and 14 merged; their old files are gone, with no stub files (old → new, with part maps, in `changes.json` → `blocks`).
- The `changes/` folder holds before / after pictures of each screen that changed. It stays in the kit.
- **Close-up pictures only where a state looks different, on blocks the doctor can tap** (59 in `components/pictures/`, generated from the prototype); every state of every block is still written down in its spec. Blocks that never change (text, icons, logo, layout): see the screen pictures. The list: `components/pictures/pictures.md`.
- **Testing what changed:** `QA-CHECKLIST.md` gives every Must and Looks row below as a manual check (how to reach it in the app, what you should see, a link to the state in the viewer, a box to tick).

### Kit release (design system answers, DS1–DS34)

| # | Change | Kind |
|---|---|---|
| K1 | **A toast stays 10 seconds**: new token `duration.toast` = 10000. | Must |
| K2 | Every block has a `layer` (atom, molecule, template, app, not-built); `rx` is a molecule now (merged into `srow`, DS24). | No work |
| K3 | Every design-system block lists every state (default, pressed, focus, disabled, plus busy / error / selected / read-only where they apply) in `stateSpec`, "no change" where it looks like default; motion has its duration and easing tokens. | Must |
| K4 | All 34 answers are in `DECIDED.md` under `ds-01` … `ds-34`, each with your question id and its source; the backend answers under `be-01` (missing text) and `be-02` (text arrives as templates with `{placeholders}`, D-123). | Must |
| K5 | `foundation/message-source.ts` (and `.json`): who sends each text, `"backend"` or `"app"` (D-120). | Must |
| K6 | Renamed blocks (deprecated, removed in the next kit): `panel` → `entry-panel`, `lk` → `link`, `adjust-row` → `lbl-row`, `helper` → `hint`. Merged: `band` → `entry-band`, `header` → `entry-band`, `header-actions` → `entry-band`, `logo` → `entry-band`, `login-logo` → `entry-band`, `head` → `entry-band`, `top` → `entry-band`, `intro` → `entry-band`, `sub` → `entry-band`, `grp` → `entry-panel`, `rx` → `srow`, `timer-row` → `srow`, `timer-label` → `srow`, `adjust` → `lbl`; part maps in `changes.json`. | No work |
| K7 | 9 copy keys are deprecated (still in `messages.ts`, removed in the next kit): `home.adjust`, `home.minimum`, `home.expiredPending`, `home.titleEnded`, `offer.faceIdLine`, `offer.fingerprintLine`, `offer.screenLockLine`, `unlock.notYou`, `unlock.switchAccount`. New: `case.editMedicineHint` ("Opens Prescribe."). | No work |
| K8 | Design values: 1 added (`duration.toast`), 0 changed, none removed or renamed. Icons: 0 added, 0 changed, none removed. | Must |

### Screens, wording and values since 2026-11-10

**What changed since the kit you started from (10 November 2026, "kit v1").** This kit replaces it. Read this page first: if you have built a screen from v1, the rows below are all you need to change. Nothing else moved.

**How to read it.** **Must** = behaviour, rule or wording: build it. **Looks** = spacing or size only. **No work** = a file or part was renamed. Before / after pictures: [`changes/`](changes/). Exact wording differences are in the table at the end.

**States:** 153 (v1: 149). Removed: `home_expired-pending` (H11). Added: `home_limit-reached`, `home_outside-shift` (H12), `home_unassigned` (H13), `home_released-inactive` (H14), `a-rx-viewer-several` (C9). **Same as v1:** every other state name, every design value (none removed or changed; one token added in this release, `duration.toast` = 10000, row K1), and the calling flow.

**Using an AI coding tool?** Give it this file and say: "Apply every Must and Looks row to the screens we already built; use `screens/<screen>.json` in this kit for the values."

### Every screen

| # | Change | Kind |
|---|---|---|
| A1 | Gaps are measured between what the eye sees (text, shapes, borders), never layout boxes: **8** joins parts of one thing, **16** separates items in a group, **32** separates different things. Tap areas and empty message lines add no visible space. | Looks |
| A2 | Sheets: the subtitle sits 8 under the title, inside the header. Header to content is a visible 16. | Looks |
| A3 | The keyboard never covers the focused field or the main button: the field and button scroll into the space above it, the button at least 16 clear. | Must |
| A4 | One band for sign-in, OTP, faster sign-in offer, unlock and Home: logo 16 from the top · logo to title 16 · title to subtitle 8 · subtitle to panel 32. | Looks |
| A5 | **All wording comes from the backend (D-120).** Every word, button labels and titles included, is sent by the backend under the keys in `foundation/messages.ts`; that file is the reference wording, not text to hard-code. Build screens against the keys. App-side only: offline messages, phone-number and OTP format errors, and the generic fallback `common.fallback` ("Something went wrong. Try again.") for a missing message or a failed call. | Must |

### Sign-in

| # | Change | Kind |
|---|---|---|
| S1 | Wording: "We’ll send you an OTP by SMS."; "Couldn’t send the OTP." | Must |
| S2 | Field and helper, then 32, then Send OTP. A result notice sits 16 under the field and 32 above Send OTP. | Looks |
| S3 | "Sign up" is a link with a 48 tap area that adds no height. | Looks |
| S4 | Opened from unlock ("Use OTP instead", or three failed unlocks): the number is filled in; no SMS is sent until Send OTP. | Must |

### OTP

| # | Change | Kind |
|---|---|---|
| O1 | Spacing: boxes (message 8 under) · 32 · Resend line · 32 · legal line · 8 · Verify. The message line takes no space when empty, so Verify moves down by one line when a message shows. | Looks |
| O2 | "Change", "Resend code" and "call Doctor Ops" are inline links with a 48 tap area. | Must |
| O3 | "New code sent." | Must |

### Faster sign-in offer

| # | Change | Kind |
|---|---|---|
| F1 | Shown after an OTP sign-in while faster sign-in is off, **up to 3 times in total** (setting `fasterOfferMax`; "not available" counts). v1: once. | Must |
| F2 | Title "Skip OTPs next time"; first point "Sign in with one touch" (Face ID "with a glance", screen lock "with your PIN or pattern") and "No SMS to wait for."; point titles semibold. | Must |
| F3 | Tile to points 32, points 16 apart. | Looks |

### Returning unlock

| # | Change | Kind |
|---|---|---|
| U1 | Two buttons: Unlock and Use OTP instead. "Not you? Switch account" is removed. | Must |
| U2 | The phone's unlock prompt opens by itself once when the app opens here; cancelling leaves the screen as it is; Unlock retries. The automatic prompt counts as a try. | Must |
| U3 | Three failed tries do the same as Use OTP instead (S4). | Must |
| U4 | Tile to caption 8. | Looks |

### Home and Profile

| # | Change | Kind |
|---|---|---|
| H1 | Setup: "Start taking cases" / "You can add time or stop anytime."; Quick picks, then Custom (the wheel, always shown); "Available until {time}" 8 above Set availability. "Adjust duration", "Minimum 15 minutes" and the count are gone from setup. | Must |
| H2 | **10 hours in total** (set and added; setting `availabilityMaximum`). v1: no maximum. The wheel stops at 15 minutes and 10 hours and swipes and snaps. | Must |
| H3 | Available: "You can take cases" / "Request a case now, or whenever you’re ready."; one card with Time remaining and Prescriptions written today. | Must |
| H4 | **Add time always shows and is always tappable** while available (greyed only offline). If less than 15 minutes fit, the tap opens no sheet; the bar says "You can be available for up to 10 hours at a time." (or, with shift hours, "Cases are assigned until {time}."). v1: only near the end. | Must |
| H5 | Prescriptions written today opens Profile. | Must |
| H6 | Add time sheet: title "Add time"; same picker; "Up to 10 hours in total"; "Add 9 h 45 min" from 60 minutes; the error is pinned, 16 above Add. | Must |
| H7 | End sheet: "You won’t get new cases after this. A case already assigned to you stays with you.". | Must |
| H8 | After availability ends: the count is one row above the picker, number on the label's line, so the whole wheel shows at 390 × 844. | Must |
| H9 | Profile shows Prescriptions written today (read only). Cards to Log out 32. | Must |
| H11 | Ended notices: "Your availability ended." / "You ended your availability." and, on its own line, **"Set it again to get new cases."** (was "You won’t get new cases."). **The "Availability ended" screen (`home_expired-pending`) is removed:** if time runs out during Requesting…, the Requesting… loader stays until the answer; a case opens as normal; no case (or the request failed) → toast **"No cases right now."** then the ended Home. Copy removed: "Your last request is still active.", the "Availability ended" title. | Must |
| H12 | **Shift hours, only when the backend sends them.** None sent → no shift limit (24×7). Sent → setup and Add time stop at the smaller of the 10 hours and the shift end; outside the shift, Set availability starts nothing and the bar says "Cases are assigned from {time}." ("Available until" hidden). Shifts may cross midnight. New pictures: `home_limit-reached`, `home_outside-shift`. | Must |
| H10 | **A new OTP sign-in opens a fresh Home** ("Start taking cases", no old notice). Availability, its "ended" notice and any case request left from an earlier session that was never logged out (app closed, sign-in expired) are cleared, and the backend ends that availability. Prescriptions written today stays; an open case still reopens first. Log out already ends availability. v1: not covered. | Must |
| H13 | **Unassigned by a Super Doctor.** Allowed only before Call patient or while the call is stuck (“Still on the call?”, result not received); the backend refuses it otherwise. The case goes back to the pool for another doctor. On the phone the case closes; Home opens with availability still running and the grey notice "You’ve been unassigned from your last case." until Request a case, Set or End availability (instead of an "ended" notice); offline → shown on reconnect. New picture: `home_unassigned`. New copy key `home.unassigned`. | Must |
| H14 | **Released for inactivity.** Before Confirm, 10 minutes (backend setting) without activity on the doctor's turn → the backend releases the case to the pool (also after a valid call). Any touch, scroll or key counts; the clock is held while a call is live or the app waits for the system. Home: availability still running, grey notice "Your last case was released because there was no activity." (same clearing as H13). New picture: `home_released-inactive`. New copy key `home.releasedInactive`. | Must |

### Case page and calling

| # | Change | Kind |
|---|---|---|
| C1 | Status tags are 14 (were 12). | Looks |
| C2 | Card title to content 16; note fields 32 apart; order details rows 16 apart; patient name to age 8; toast 16 above the bar, at the page margins. | Looks |
| C3 | Bar: "Are you still on the call?" to its buttons 16; "Checking for a Health Advisor…" 8 above Skip HA. | Looks |
| C4 | Case closed and availability has ended: "Your availability has ended." above Back to Home. | Must |
| C5 | Callback sheet: while saving the button reads "Scheduling…"; failure reads "Couldn’t schedule the callback. Your chosen time is kept." and is pinned with the button, 16 above it. | Must |
| C6 | Rx viewer: hint to paper 8; tools row 8 under the title row, ✕ keeps its whole tap area. | Looks |
| C7 | A patient name on two lines grows the header; the age line stays 8 under it. | Looks |
| C8 | Case loading: no Back button, but the **phone's back** (button or gesture) opens "Leave this case?" (Release case · Stay). | Must |
| C9 | **Several prescriptions in one viewer.** PDFs and photos alike, as uploaded; title "Prescription 1 of 2"; Previous / Next in a bar under the document, disabled at the ends; sideways swipe at 100 % also moves; moving resets zoom, rotation, position. One prescription: unchanged. The viewer shows the customer's uploaded file as it is (PDF or photo); the drawn samples in the picture (`rx-paper*`) are not built. New picture: `a-rx-viewer-several` (2 of 3). New copy keys `rx.titleOf`, `rx.previous`, `rx.next`, `rx.previousShort`, `rx.nextShort`. | Must |

### Prescribe

| # | Change | Kind |
|---|---|---|
| P1 | **Duration numbers are 1 to 12** for Days, Weeks and Months (v1: 1–7, 10, 14, 15). Ongoing is unchanged. | Must |
| P2 | Duration picker: chips 12 in, on the edge of the field's text; value, numbers and units 16 apart. | Looks |
| P4 | Prescribe: the "On prescription" band turns a deeper blue for a moment when its text changes (none with reduced motion); after Prescribe or Disable, focus returns to that medicine's row; an open overlay keeps focus inside it. | Must |
| P3 | Field groups 32 apart; helper and error lines 8 under their field; disabled notice to card 32. | Looks |

### Wording: every difference

| Key | v1 | Now |
|---|---|---|
| `signin.smsHelper` | We’ll send you a verification code by SMS. | We’ll send you an OTP by SMS. |
| `signin.couldntSend` | Couldn’t send the code. | Couldn’t send the OTP. |
| `otp.newSent` | New code sent | New code sent. |
| `home.noCasesEnded` | — (new) | No cases right now. |
| `home.capReached` | — (new) | You can be available for up to 10 hours at a time. |
| `home.shiftEnds` | — (new) | Cases are assigned until {time}. |
| `home.shiftStarts` | — (new) | Cases are assigned from {time}. |
| `home.idleExpired` | Your availability ended. You won’t get new cases. | Your availability ended.<br>Set it again to get new cases. |
| `home.manuallyEnded` | You ended your availability. You won’t get new cases. | You ended your availability.<br>Set it again to get new cases. |
| `home.unassigned` | — (new) | You’ve been unassigned from your last case. |
| `home.releasedInactive` | — (new) | Your last case was released because there was no activity. |
| `case.callbackFailed` | Couldn’t schedule the callback. Your time is kept. | Couldn’t schedule the callback. Your chosen time is kept. |
| `offer.fingerprintPoint` | — (new) | Sign in with one touch |
| `offer.faceIdPoint` | — (new) | Sign in with a glance |
| `offer.screenLockPoint` | — (new) | Sign in with your PIN or pattern |
| `offer.title` | Skip the OTP next time | Skip OTPs next time |
| `offer.pointNoWait` | No more waiting for SMS codes | No SMS to wait for. |
| `common.fallback` | — (new) | Something went wrong. Try again. |
| `home.titleSetup` | Consult on your schedule | Start taking cases |
| `home.subSetup` | Choose how long you’re available today. | You can add time or stop anytime. |
| `home.titleActive` | You’re available for consultations | You can take cases |
| `home.subActive` | Request a case whenever you have a moment. | Request a case now, or whenever you’re ready. |
| `home.rxToday` | Prescriptions today | Prescriptions written today |
| `home.addTime` | + Add time | Add time |
| `home.custom` | — (new) | Custom |
| `home.addHint` | — (new) | Up to 10 hours in total |
| `home.quickPicks` | — (new) | Quick picks |
| `home.availableUntil` | — (new) | Available until {time} |
| `home.addTitle` | Add availability | Add time |
| `home.addConfirm` | Add {n} minutes | Add {duration} |
| `home.durMinutes` | — (new) | {m} min |
| `home.durHours` | — (new) | {h} h |
| `home.durHoursMinutes` | — (new) | {h} h {m} min |
| `home.endSub` | You won’t receive new cases after this. A case already assigned to you stays with you. | You won’t get new cases after this. A case already assigned to you stays with you. |
| `case.editMedicineHint` | — (new) | Opens Prescribe. |
| `case.availabilityEnded` | — (new) | Your availability has ended. |
| `rx.titleOf` | — (new) | Prescription {n} of {total} |
| `rx.previous` | — (new) | Previous prescription |
| `rx.next` | — (new) | Next prescription |
| `rx.previousShort` | — (new) | Previous |
| `rx.nextShort` | — (new) | Next |
| `callback.scheduling` | — (new) | Scheduling… |
| `home.expiredPending` | Your last request is still active. | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `offer.fingerprintLine` | Unlock the app with one touch, not an OTP. | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `offer.faceIdLine` | Unlock the app with a glance, not an OTP. | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `offer.screenLockLine` | Unlock the app with your PIN or pattern, not an OTP. | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `unlock.notYou` | Not you? | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `unlock.switchAccount` | Switch account | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `home.titleEnded` | Your availability has ended | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `home.adjust` | Adjust duration | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |
| `home.minimum` | Minimum 15 minutes | — (deprecated: still in messages.ts with its 10 Nov wording, no longer shown; removed in the next kit) |

### Parts and values

- Design values changed: none. Values used now that no screen used in v1: none. No longer used: `tokens.font.lineHeight.xs`, `tokens.font.size.body.xs`.
- Building-block files in this kit that v1 didn't have: `bar-caption`, `entry-band`, `entry-panel`, `group`, `hint`, `lbl`, `lbl-row`, `link`, `pt-txt`, `srow`, `until`.
- Sample prescription parts new in this kit (`rx-paper*`): the drawn stand-in for the customer's uploaded file. **Not built:** the app shows the uploaded image or PDF itself. `rx-paper-hand`, `rx-paper-hand-doctor`, `rx-paper-hand-head`, `rx-paper-hand-list`, `rx-paper-hand-med`, `rx-paper-hand-patient`, `rx-paper-hand-quals`, `rx-paper-hand-rx`, `rx-paper-hand-sign`.
- In v1 and gone (replaced or renamed, see the screen's file): `adjust`, `adjust-row`, `band`, `grp`, `head`, `header`, `header-actions`, `helper`, `intro`, `lk`, `login-logo`, `logo`, `panel`, `rx`, `sub`, `timer-label`, `timer-row`, `top`.
- States added: `home_limit-reached`, `home_outside-shift`, `home_released-inactive`, `home_unassigned`, `a-rx-viewer-several`. Removed: `home_expired-pending`.

## 2026-11-10

The kit you have (previous version). Its CHANGES.md exactly as it was sent. It had 19 sections, all headed with a date (2026-11-10 or 2026-11-09), one per time the kit was generated before it was sent; they are numbered here so they can be told apart, newest first. All of them together are version 2026-11-10.

### Generation 19 · 2026-11-10


- Screen state changed: otp_code-expired
- Screen state changed: otp_cooldown-reconciling
- Screen state changed: otp_couldnt-verify
- Screen state changed: otp_default
- Screen state changed: otp_empty-tap
- Screen state changed: otp_expired-and-resend-limited
- Screen state changed: otp_locked
- Screen state changed: otp_new-code-sent
- Screen state changed: otp_offline
- Screen state changed: otp_resend-available
- Screen state changed: otp_resend-failed
- Screen state changed: otp_resending
- Screen state changed: otp_too-many-resends
- Screen state changed: otp_too-short
- Screen state changed: otp_two-tries-left
- Screen state changed: otp_verifying
- Screen state changed: otp_wrong-code
- Screen state changed: offer_enable-failed
- Screen state changed: offer_offline
- Screen state changed: unlock_cancelled
- Screen state changed: unlock_face
- Screen state changed: unlock_fingerprint
- Screen state changed: unlock_pending
- Screen state changed: unlock_platform-retry
- Screen state changed: unlock_screen-lock
- Screen state changed: unlock_unavailable
- Screen state changed: home_add-failed
- Screen state changed: home_add-wheel
- Screen state changed: home_adding
- Screen state changed: home_idle-expired
- Screen state changed: home_logout-confirm
- Screen state changed: home_manually-ended
- Screen state changed: home_profile
- Screen state changed: home_profile-case-open
- Screen state changed: home_setting
- Screen state changed: home_setup-failed
- Screen state changed: home_setup-wheel
- Screen state changed: a-back-blocked
- Screen state changed: a-confirm-busy
- Screen state changed: a-confirm-failed
- Screen state changed: a-leave-sheet
- Screen state changed: a-load-failed
- Screen state changed: a-long-content
- Screen state changed: a-no-medicines
- Screen state changed: a-notes-typing
- Screen state changed: a-offline
- Screen state changed: a-offline-action
- Screen state changed: a-order-details
- Screen state changed: a-release-failed
- Screen state changed: a-releasing
- Screen state changed: a-rx-viewer
- Screen state changed: a-scrolled
- Screen state changed: a-top
- Screen state changed: c-callback
- Screen state changed: c-callback-error
- Screen state changed: c-callback-failed
- Screen state changed: c-callback-refused
- Screen state changed: c-skip-ha
- Screen state changed: e-availability-ended
- Screen state changed: e-callback-scheduled
- Screen state changed: g0-calling-pilot
- Screen state changed: g1-generic-confirm
- Screen state changed: g2-checking-ha
- Screen state changed: g3b-after-hangup
- Screen state changed: g3b-forwarded
- Screen state changed: s-10-medicines
- Screen state changed: s-medicine-disabled
- Screen state changed: s-optional-empty
- Screen state changed: s7a-calling
- Screen state changed: s7b-still-on-call
- Screen state changed: s7d-result-missing
- Screen state changed: s7d-result-missing-pilot
- Screen state changed: s7d-unavailable-sheet
- Screen state changed: s7e-leave-sheet
- Screen state changed: s7f-submitted
- Screen state changed: t01-ready
- Screen state changed: t02-calling
- Screen state changed: t03-not-through
- Screen state changed: t04-doctor-missed
- Screen state changed: t05-result-wait
- Screen state changed: t06-ended-early
- Screen state changed: t08a-valid-cat4
- Screen state changed: t08c-confirm-blocked
- Screen state changed: t09-patient-unavailable
- Screen state changed: t10a-confirmed
- Screen state changed: t10b-forwarded
- Screen state changed: t13-connecting-ha
- Screen state changed: t14-transferred
- Screen state changed: t15-after-hangup
- Screen state changed: t15-ha-no-join
- Screen state changed: t16-transfer-missed
- Screen state changed: t16b-transfer-missed-patient
- Screen state changed: t16c-transfer-missed-unknown
- Screen state changed: t17-skip-ha-wait
- Screen state changed: d-alt-days
- Screen state changed: d-cream
- Screen state changed: d-default
- Screen state changed: d-disable-sheet
- Screen state changed: d-disabled
- Screen state changed: d-discard-sheet
- Screen state changed: d-drops
- Screen state changed: d-duration-picker
- Screen state changed: d-error-dose
- Screen state changed: d-error-other
- Screen state changed: d-every-x-hours
- Screen state changed: d-food-selected
- Screen state changed: d-header-white
- Screen state changed: d-inhaler
- Screen state changed: d-injection-default
- Screen state changed: d-monthly
- Screen state changed: d-notes-keyboard
- Screen state changed: d-rx-failed
- Screen state changed: d-scrolled
- Screen state changed: d-sos-on
- Screen state changed: d-sos-only
- Screen state changed: d-syrup
- Screen state changed: d-weekly
- Copy added: case.disabledMedicine
- Copy added: case.orderMeta
- Copy added: print.applyMAN
- Copy removed: case.patientMeta
- Copy removed: prescribe.unitHint
- Copy removed: print.amount
- Copy removed: profile.amount
- Copy removed: rx.zoom

### Generation 18 · 2026-11-10


- Screen state changed: d-alt-days
- Screen state changed: d-cream
- Screen state changed: d-default
- Screen state changed: d-disable-sheet
- Screen state changed: d-disabled
- Screen state changed: d-discard-sheet
- Screen state changed: d-drops
- Screen state changed: d-duration-picker
- Screen state changed: d-error-dose
- Screen state changed: d-error-other
- Screen state changed: d-every-x-hours
- Screen state changed: d-food-selected
- Screen state changed: d-header-white
- Screen state changed: d-inhaler
- Screen state changed: d-injection-default
- Screen state changed: d-monthly
- Screen state changed: d-notes-keyboard
- Screen state changed: d-rx-failed
- Screen state changed: d-scrolled
- Screen state changed: d-sos-on
- Screen state changed: d-sos-only
- Screen state changed: d-syrup
- Screen state changed: d-weekly

### Generation 17 · 2026-11-10


- Block changed: logo-header
- Screen state changed: a-back-blocked
- Screen state changed: a-confirm-busy
- Screen state changed: a-confirm-failed
- Screen state changed: a-leave-sheet
- Screen state changed: a-load-failed
- Screen state changed: a-loading
- Screen state changed: a-long-content
- Screen state changed: a-no-medicines
- Screen state changed: a-notes-typing
- Screen state changed: a-offline
- Screen state changed: a-offline-action
- Screen state changed: a-order-details
- Screen state changed: a-release-failed
- Screen state changed: a-releasing
- Screen state changed: a-rx-viewer
- Screen state changed: a-scrolled
- Screen state changed: a-top
- Screen state changed: c-callback
- Screen state changed: c-callback-error
- Screen state changed: c-callback-failed
- Screen state changed: c-callback-refused
- Screen state changed: c-skip-ha
- Screen state changed: e-availability-ended
- Screen state changed: e-callback-scheduled
- Screen state changed: g0-calling-pilot
- Screen state changed: g1-generic-confirm
- Screen state changed: g2-checking-ha
- Screen state changed: g3b-after-hangup
- Screen state changed: g3b-forwarded
- Screen state changed: s-10-medicines
- Screen state changed: s-medicine-disabled
- Screen state changed: s-optional-empty
- Screen state changed: s7a-calling
- Screen state changed: s7b-still-on-call
- Screen state changed: s7d-result-missing
- Screen state changed: s7d-result-missing-pilot
- Screen state changed: s7d-unavailable-sheet
- Screen state changed: s7e-leave-sheet
- Screen state changed: s7f-submitted
- Screen state changed: t01-ready
- Screen state changed: t02-calling
- Screen state changed: t03-not-through
- Screen state changed: t04-doctor-missed
- Screen state changed: t05-result-wait
- Screen state changed: t06-ended-early
- Screen state changed: t08a-valid-cat4
- Screen state changed: t08c-confirm-blocked
- Screen state changed: t09-patient-unavailable
- Screen state changed: t10a-confirmed
- Screen state changed: t10b-forwarded
- Screen state changed: t13-connecting-ha
- Screen state changed: t14-transferred
- Screen state changed: t15-after-hangup
- Screen state changed: t15-ha-no-join
- Screen state changed: t16-transfer-missed
- Screen state changed: t16b-transfer-missed-patient
- Screen state changed: t16c-transfer-missed-unknown
- Screen state changed: t17-skip-ha-wait

### Generation 16 · 2026-11-09


- Screen state changed: a-rx-viewer

### Generation 15 · 2026-11-09


- Screen state changed: otp_code-expired
- Screen state changed: otp_couldnt-verify
- Screen state changed: otp_default
- Screen state changed: otp_empty-tap
- Screen state changed: otp_new-code-sent
- Screen state changed: otp_offline
- Screen state changed: otp_resend-failed
- Screen state changed: otp_resending
- Screen state changed: otp_too-short
- Screen state changed: otp_two-tries-left
- Screen state changed: otp_verifying
- Screen state changed: otp_wrong-code
- Screen state changed: home_active
- Screen state changed: home_add-failed
- Screen state changed: home_add-wheel
- Screen state changed: home_added
- Screen state changed: home_adding
- Screen state changed: home_end-confirmation
- Screen state changed: home_expired-pending
- Screen state changed: home_idle-expired
- Screen state changed: home_manually-ended
- Screen state changed: home_near-expiry
- Screen state changed: home_no-cases
- Screen state changed: home_offline
- Screen state changed: home_request-failed
- Screen state changed: home_requesting
- Screen state changed: home_setting
- Screen state changed: home_setup-failed
- Screen state changed: home_setup-wheel
- Screen state changed: home_stop-pending
- Screen state changed: home_unknown-result
- Screen state changed: a-rx-viewer
- Screen state changed: d-alt-days
- Screen state changed: d-default
- Screen state changed: d-disable-sheet
- Screen state changed: d-disabled
- Screen state changed: d-discard-sheet
- Screen state changed: d-drops
- Screen state changed: d-duration-picker
- Screen state changed: d-error-dose
- Screen state changed: d-error-other
- Screen state changed: d-every-x-hours
- Screen state changed: d-food-selected
- Screen state changed: d-header-white
- Screen state changed: d-inhaler
- Screen state changed: d-injection-default
- Screen state changed: d-monthly
- Screen state changed: d-scrolled
- Screen state changed: d-sos-on
- Screen state changed: d-sos-only
- Screen state changed: d-syrup
- Screen state changed: d-weekly

### Generation 14 · 2026-11-09


- Block changed: actionbar
- Block changed: button
- Block changed: case-scroll
- Block changed: check
- Block changed: consent
- Block changed: ct-details
- Block changed: field
- Block changed: header-actions
- Block changed: header-edit
- Block changed: icon
- Block changed: lk
- Block changed: muted
- Block changed: notice
- Block changed: pdb-expand-label
- Block changed: points
- Block changed: profile-earnings-row
- Block changed: profile-row-label
- Block changed: ps-dur-val
- Block changed: pt-d
- Block changed: pt-t
- Block changed: readonly
- Block changed: rs
- Block changed: rx-paper-patient-row
- Block changed: rx-paper-symbol
- Block changed: status-card
- Block changed: timer
- Block changed: timer-label
- Screen state changed: sign-in_default
- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive
- Screen state changed: otp_code-expired
- Screen state changed: otp_cooldown-reconciling
- Screen state changed: otp_couldnt-verify
- Screen state changed: otp_default
- Screen state changed: otp_empty-tap
- Screen state changed: otp_expired-and-resend-limited
- Screen state changed: otp_locked
- Screen state changed: otp_new-code-sent
- Screen state changed: otp_offline
- Screen state changed: otp_resend-available
- Screen state changed: otp_resend-failed
- Screen state changed: otp_resending
- Screen state changed: otp_too-many-resends
- Screen state changed: otp_too-short
- Screen state changed: otp_two-tries-left
- Screen state changed: otp_verifying
- Screen state changed: otp_wrong-code
- Screen state changed: offer_enable-failed
- Screen state changed: offer_enabling
- Screen state changed: offer_face-id
- Screen state changed: offer_fingerprint
- Screen state changed: offer_offline
- Screen state changed: offer_screen-lock
- Screen state changed: offer_unavailable
- Screen state changed: unlock_cancelled
- Screen state changed: unlock_face
- Screen state changed: unlock_fingerprint
- Screen state changed: unlock_pending
- Screen state changed: unlock_platform-retry
- Screen state changed: unlock_screen-lock
- Screen state changed: unlock_unavailable
- Screen state changed: home_active
- Screen state changed: home_add-failed
- Screen state changed: home_add-wheel
- Screen state changed: home_added
- Screen state changed: home_adding
- Screen state changed: home_end-confirmation
- Screen state changed: home_expired-pending
- Screen state changed: home_idle-expired
- Screen state changed: home_logout-confirm
- Screen state changed: home_manually-ended
- Screen state changed: home_near-expiry
- Screen state changed: home_no-cases
- Screen state changed: home_offline
- Screen state changed: home_profile
- Screen state changed: home_profile-case-open
- Screen state changed: home_request-failed
- Screen state changed: home_requesting
- Screen state changed: home_setting
- Screen state changed: home_setup-failed
- Screen state changed: home_setup-wheel
- Screen state changed: home_stop-pending
- Screen state changed: home_unknown-result
- Screen state changed: a-back-blocked
- Screen state changed: a-confirm-busy
- Screen state changed: a-confirm-failed
- Screen state changed: a-leave-sheet
- Screen state changed: a-long-content
- Screen state changed: a-no-medicines
- Screen state changed: a-notes-typing
- Screen state changed: a-offline
- Screen state changed: a-offline-action
- Screen state changed: a-order-details
- Screen state changed: a-release-failed
- Screen state changed: a-releasing
- Screen state changed: a-rx-viewer
- Screen state changed: a-scrolled
- Screen state changed: a-top
- Screen state changed: c-callback
- Screen state changed: c-callback-error
- Screen state changed: c-callback-failed
- Screen state changed: c-callback-refused
- Screen state changed: c-skip-ha
- Screen state changed: e-availability-ended
- Screen state changed: e-callback-scheduled
- Screen state changed: g0-calling-pilot
- Screen state changed: g1-generic-confirm
- Screen state changed: g2-checking-ha
- Screen state changed: g3b-after-hangup
- Screen state changed: g3b-forwarded
- Screen state changed: s-10-medicines
- Screen state changed: s-medicine-disabled
- Screen state changed: s-optional-empty
- Screen state changed: s7a-calling
- Screen state changed: s7b-still-on-call
- Screen state changed: s7d-result-missing
- Screen state changed: s7d-result-missing-pilot
- Screen state changed: s7d-unavailable-sheet
- Screen state changed: s7e-leave-sheet
- Screen state changed: s7f-submitted
- Screen state changed: t01-ready
- Screen state changed: t02-calling
- Screen state changed: t03-not-through
- Screen state changed: t04-doctor-missed
- Screen state changed: t05-result-wait
- Screen state changed: t06-ended-early
- Screen state changed: t08a-valid-cat4
- Screen state changed: t08c-confirm-blocked
- Screen state changed: t09-patient-unavailable
- Screen state changed: t10a-confirmed
- Screen state changed: t10b-forwarded
- Screen state changed: t13-connecting-ha
- Screen state changed: t14-transferred
- Screen state changed: t15-after-hangup
- Screen state changed: t15-ha-no-join
- Screen state changed: t16-transfer-missed
- Screen state changed: t16b-transfer-missed-patient
- Screen state changed: t16c-transfer-missed-unknown
- Screen state changed: t17-skip-ha-wait
- Screen state changed: d-alt-days
- Screen state changed: d-cream
- Screen state changed: d-default
- Screen state changed: d-disable-sheet
- Screen state changed: d-disabled
- Screen state changed: d-discard-sheet
- Screen state changed: d-drops
- Screen state changed: d-duration-picker
- Screen state changed: d-error-dose
- Screen state changed: d-error-other
- Screen state changed: d-every-x-hours
- Screen state changed: d-food-selected
- Screen state changed: d-header-white
- Screen state changed: d-inhaler
- Screen state changed: d-injection-default
- Screen state changed: d-monthly
- Screen state changed: d-notes-keyboard
- Screen state changed: d-rx-failed
- Screen state changed: d-scrolled
- Screen state changed: d-sos-on
- Screen state changed: d-sos-only
- Screen state changed: d-syrup
- Screen state changed: d-weekly
- Copy added: signin.signup

### Generation 13 · 2026-11-09


- Token removed: tokens.text.bodySm.fontSize
- Token removed: tokens.text.bodySm.fontWeight
- Token removed: tokens.text.bodySm.lineHeight
- Token removed: tokens.text.titleLg.fontSize
- Token removed: tokens.text.titleLg.fontWeight
- Token removed: tokens.text.titleLg.lineHeight
- Block changed: band
- Block changed: consent
- Block changed: head
- Block changed: rx-paper
- Block changed: rx-paper-address
- Block changed: rx-paper-body
- Block changed: rx-paper-clinic
- Block changed: rx-paper-doctor
- Block changed: rx-paper-label
- Block changed: rx-paper-letterhead
- Block changed: rx-paper-med
- Block changed: rx-paper-med-details
- Block changed: rx-paper-med-name
- Block changed: rx-paper-med-note
- Block changed: rx-paper-med-number
- Block changed: rx-paper-medicines
- Block changed: rx-paper-patient
- Block changed: rx-paper-patient-row
- Block changed: rx-paper-quals
- Block changed: rx-paper-symbol
- Block changed: rx-paper-value
- Block changed: top
- Screen state changed: otp_code-expired
- Screen state changed: otp_cooldown-reconciling
- Screen state changed: otp_couldnt-verify
- Screen state changed: otp_default
- Screen state changed: otp_empty-tap
- Screen state changed: otp_expired-and-resend-limited
- Screen state changed: otp_locked
- Screen state changed: otp_new-code-sent
- Screen state changed: otp_offline
- Screen state changed: otp_resend-available
- Screen state changed: otp_resend-failed
- Screen state changed: otp_resending
- Screen state changed: otp_too-many-resends
- Screen state changed: otp_too-short
- Screen state changed: otp_two-tries-left
- Screen state changed: otp_verifying
- Screen state changed: otp_wrong-code
- Screen state changed: offer_enable-failed
- Screen state changed: offer_enabling
- Screen state changed: offer_face-id
- Screen state changed: offer_fingerprint
- Screen state changed: offer_offline
- Screen state changed: offer_screen-lock
- Screen state changed: offer_unavailable
- Screen state changed: unlock_cancelled
- Screen state changed: unlock_face
- Screen state changed: unlock_fingerprint
- Screen state changed: unlock_pending
- Screen state changed: unlock_platform-retry
- Screen state changed: unlock_screen-lock
- Screen state changed: unlock_unavailable
- Screen state changed: home_active
- Screen state changed: home_add-failed
- Screen state changed: home_add-wheel
- Screen state changed: home_added
- Screen state changed: home_adding
- Screen state changed: home_end-confirmation
- Screen state changed: home_expired-pending
- Screen state changed: home_idle-expired
- Screen state changed: home_manually-ended
- Screen state changed: home_near-expiry
- Screen state changed: home_no-cases
- Screen state changed: home_offline
- Screen state changed: home_request-failed
- Screen state changed: home_requesting
- Screen state changed: home_setting
- Screen state changed: home_setup-failed
- Screen state changed: home_setup-wheel
- Screen state changed: home_stop-pending
- Screen state changed: home_unknown-result
- Screen state changed: a-rx-viewer

### Generation 12 · 2026-11-09


- Token added: tokens.text.bodySm.fontSize
- Token added: tokens.text.bodySm.fontWeight
- Token added: tokens.text.bodySm.lineHeight
- Token added: tokens.text.titleLg.fontSize
- Token added: tokens.text.titleLg.fontWeight
- Token added: tokens.text.titleLg.lineHeight
- Block changed: band
- Block changed: case-scroll
- Block changed: case-skel
- Block changed: case-skeleton
- Block changed: chip
- Block changed: chip-grid
- Block changed: consent
- Block changed: field
- Block changed: head
- Block changed: open
- Block changed: ps-sub
- Block changed: rx-paper
- Block changed: rx-paper-body
- Block changed: rx-paper-medicines
- Block changed: status-card
- Block changed: system-keyboard
- Block changed: tag
- Block changed: top
- Screen state changed: otp_code-expired
- Screen state changed: otp_cooldown-reconciling
- Screen state changed: otp_couldnt-verify
- Screen state changed: otp_default
- Screen state changed: otp_empty-tap
- Screen state changed: otp_expired-and-resend-limited
- Screen state changed: otp_locked
- Screen state changed: otp_new-code-sent
- Screen state changed: otp_offline
- Screen state changed: otp_resend-available
- Screen state changed: otp_resend-failed
- Screen state changed: otp_resending
- Screen state changed: otp_too-many-resends
- Screen state changed: otp_too-short
- Screen state changed: otp_two-tries-left
- Screen state changed: otp_verifying
- Screen state changed: otp_wrong-code
- Screen state changed: offer_enable-failed
- Screen state changed: offer_enabling
- Screen state changed: offer_face-id
- Screen state changed: offer_fingerprint
- Screen state changed: offer_offline
- Screen state changed: offer_screen-lock
- Screen state changed: offer_unavailable
- Screen state changed: unlock_cancelled
- Screen state changed: unlock_face
- Screen state changed: unlock_fingerprint
- Screen state changed: unlock_pending
- Screen state changed: unlock_platform-retry
- Screen state changed: unlock_screen-lock
- Screen state changed: unlock_unavailable
- Screen state changed: home_active
- Screen state changed: home_add-failed
- Screen state changed: home_add-wheel
- Screen state changed: home_added
- Screen state changed: home_adding
- Screen state changed: home_end-confirmation
- Screen state changed: home_expired-pending
- Screen state changed: home_idle-expired
- Screen state changed: home_manually-ended
- Screen state changed: home_near-expiry
- Screen state changed: home_no-cases
- Screen state changed: home_offline
- Screen state changed: home_request-failed
- Screen state changed: home_requesting
- Screen state changed: home_setting
- Screen state changed: home_setup-failed
- Screen state changed: home_setup-wheel
- Screen state changed: home_stop-pending
- Screen state changed: home_unknown-result
- Screen state changed: a-back-blocked
- Screen state changed: a-confirm-busy
- Screen state changed: a-confirm-failed
- Screen state changed: a-leave-sheet
- Screen state changed: a-loading
- Screen state changed: a-long-content
- Screen state changed: a-notes-typing
- Screen state changed: a-offline
- Screen state changed: a-offline-action
- Screen state changed: a-order-details
- Screen state changed: a-release-failed
- Screen state changed: a-releasing
- Screen state changed: a-rx-viewer
- Screen state changed: a-scrolled
- Screen state changed: a-top
- Screen state changed: c-callback
- Screen state changed: c-callback-error
- Screen state changed: c-callback-failed
- Screen state changed: c-callback-refused
- Screen state changed: c-skip-ha
- Screen state changed: e-availability-ended
- Screen state changed: e-callback-scheduled
- Screen state changed: g0-calling-pilot
- Screen state changed: g1-generic-confirm
- Screen state changed: g2-checking-ha
- Screen state changed: g3b-after-hangup
- Screen state changed: g3b-forwarded
- Screen state changed: s-10-medicines
- Screen state changed: s-medicine-disabled
- Screen state changed: s-optional-empty
- Screen state changed: s7a-calling
- Screen state changed: s7b-still-on-call
- Screen state changed: s7d-result-missing
- Screen state changed: s7d-unavailable-sheet
- Screen state changed: s7e-leave-sheet
- Screen state changed: s7f-submitted
- Screen state changed: t01-ready
- Screen state changed: t02-calling
- Screen state changed: t03-not-through
- Screen state changed: t04-doctor-missed
- Screen state changed: t06-ended-early
- Screen state changed: t08a-valid-cat4
- Screen state changed: t08c-confirm-blocked
- Screen state changed: t09-patient-unavailable
- Screen state changed: t10a-confirmed
- Screen state changed: t10b-forwarded
- Screen state changed: t13-connecting-ha
- Screen state changed: t14-transferred
- Screen state changed: t15-after-hangup
- Screen state changed: t15-ha-no-join
- Screen state changed: t17-skip-ha-wait
- Screen state changed: d-alt-days
- Screen state changed: d-cream
- Screen state changed: d-default
- Screen state changed: d-disable-sheet
- Screen state changed: d-disabled
- Screen state changed: d-discard-sheet
- Screen state changed: d-drops
- Screen state changed: d-duration-picker
- Screen state changed: d-error-dose
- Screen state changed: d-error-other
- Screen state changed: d-every-x-hours
- Screen state changed: d-food-selected
- Screen state changed: d-header-white
- Screen state changed: d-inhaler
- Screen state changed: d-injection-default
- Screen state changed: d-monthly
- Screen state changed: d-notes-keyboard
- Screen state changed: d-rx-failed
- Screen state changed: d-scrolled
- Screen state changed: d-sos-on
- Screen state changed: d-sos-only
- Screen state changed: d-syrup
- Screen state changed: d-weekly

### Generation 11 · 2026-11-09


- Token added: tokens.color.border.disabled
- Token added: tokens.color.content.success
- Token added: tokens.controlHeight.lg
- Token added: tokens.font.size.title.md
- Token added: tokens.font.weight.medium
- Token added: tokens.space.xs
- Token added: tokens.iconSize.lg
- Token added: tokens.iconSize.xl
- Token added: tokens.iconTile.size
- Token added: tokens.layer.sticky
- Token added: tokens.shadow.bar
- Token added: tokens.borderWidth.thick
- Token added: tokens.color.border.selected
- Token added: tokens.color.border.subtle
- Token added: tokens.color.surface.inverse
- Token added: tokens.font.lineHeight.lg
- Token added: tokens.font.size.title.sm
- Token added: tokens.layer.overlay
- Token added: tokens.layer.raised
- Token added: tokens.layer.sheet
- Token added: tokens.layer.toast
- Token added: tokens.overlayOpacity.subtle
- Token added: tokens.shadow.buttonSecondary
- Token added: tokens.shadow.card
- Token added: tokens.shadow.secondary
- Token added: tokens.sheet.maxHeight
- Token added: tokens.spinner.sizeLg
- Token added: tokens.toggle.height
- Token added: tokens.toggle.width
- Token added: tokens.color.border.warning.strong
- Token added: tokens.color.content.successStrong
- Token added: tokens.color.content.tertiary
- Token added: tokens.color.content.warning
- Token added: tokens.color.surface.brand.dark
- Token added: tokens.color.surface.brand.strong
- Token added: tokens.color.surface.success.medium
- Token added: tokens.color.surface.success.subtle
- Token added: tokens.color.surface.tertiary
- Token added: tokens.color.surface.warning.subtle
- Token added: tokens.font.lineHeight.xs
- Token added: tokens.font.size.body.xs
- Token added: tokens.iconSize.sm
- Token added: tokens.opacity.disabled
- Token added: tokens.overlayOpacity.default
- Token added: tokens.radius.sm
- Token added: tokens.space.2xs
- Token added: tokens.thumb.size
- Token added: tokens.font.weight.regular
- Token added: tokens.shadow.header
- Block added: actionbar
- Block added: adjust
- Block added: adjust-row
- Block added: band
- Block added: btn-pair
- Block added: callback-notice
- Block added: card
- Block added: case-screen
- Block added: case-scroll
- Block added: case-skel
- Block added: case-skeleton
- Block added: case-toast
- Block added: check
- Block added: chip
- Block added: chip-grid
- Block added: chip-group
- Block added: code-slot
- Block added: col-heads
- Block added: columns
- Block added: consent
- Block added: ct-details
- Block added: ct-row
- Block added: grp
- Block added: head
- Block added: header
- Block added: header-actions
- Block added: header-edit
- Block added: header-task
- Block added: header-task--compact
- Block added: header-viewer
- Block added: helper
- Block added: hero-ic
- Block added: hero-wrap
- Block added: home-bg
- Block added: home-screen
- Block added: icon
- Block added: intro
- Block added: lk
- Block added: login-logo
- Block added: logo
- Block added: muted
- Block added: offer-screen
- Block added: open
- Block added: option
- Block added: otp-screen
- Block added: otp-slots
- Block added: overlay
- Block added: panel
- Block added: pcb-body
- Block added: pcb-text
- Block added: pdb-expand-item
- Block added: pdb-expand-label
- Block added: pdb-expand-value
- Block added: picker
- Block added: points
- Block added: presets
- Block added: profile-avatar
- Block added: profile-body
- Block added: profile-earnings-row
- Block added: profile-label
- Block added: profile-logout
- Block added: profile-page
- Block added: profile-row
- Block added: profile-row-label
- Block added: prompt
- Block added: prompt-icon
- Block added: ps-chips
- Block added: ps-dur-field
- Block added: ps-dur-panel
- Block added: ps-dur-toggle
- Block added: ps-dur-units
- Block added: ps-dur-val
- Block added: ps-grid
- Block added: ps-helper
- Block added: ps-keep
- Block added: ps-rx-label
- Block added: ps-section
- Block added: ps-slot
- Block added: ps-slot-key
- Block added: ps-slots
- Block added: ps-sub
- Block added: ps-unit
- Block added: pt-d
- Block added: pt-t
- Block added: readonly
- Block added: reason-list
- Block added: row
- Block added: rs
- Block added: rx
- Block added: rx-paper
- Block added: rx-paper-address
- Block added: rx-paper-body
- Block added: rx-paper-clinic
- Block added: rx-paper-doctor
- Block added: rx-paper-label
- Block added: rx-paper-letterhead
- Block added: rx-paper-med
- Block added: rx-paper-med-details
- Block added: rx-paper-med-name
- Block added: rx-paper-med-note
- Block added: rx-paper-med-number
- Block added: rx-paper-medicines
- Block added: rx-paper-patient
- Block added: rx-paper-patient-row
- Block added: rx-paper-quals
- Block added: rx-paper-symbol
- Block added: rx-paper-value
- Block added: rx-stack
- Block added: s1
- Block added: scroll
- Block added: section-title
- Block added: sheet
- Block added: shell-main
- Block added: shell-screen
- Block added: status-card
- Block added: status-line
- Block added: sub
- Block added: system-keyboard
- Block added: tag
- Block added: thumb
- Block added: timer
- Block added: timer-label
- Block added: timer-row
- Block added: toast
- Block added: toggle
- Block added: top
- Block added: unlock-screen
- Block added: value-display
- Block added: wheel
- Block added: wheel-band
- Block added: wheel-item
- Block changed: button
- Block changed: field
- Block changed: notice
- Block changed: spinner
- Screen state added: otp_code-expired
- Screen state added: otp_cooldown-reconciling
- Screen state added: otp_couldnt-verify
- Screen state added: otp_default
- Screen state added: otp_empty-tap
- Screen state added: otp_expired-and-resend-limited
- Screen state added: otp_locked
- Screen state added: otp_new-code-sent
- Screen state added: otp_offline
- Screen state added: otp_resend-available
- Screen state added: otp_resend-failed
- Screen state added: otp_resending
- Screen state added: otp_too-many-resends
- Screen state added: otp_too-short
- Screen state added: otp_two-tries-left
- Screen state added: otp_verifying
- Screen state added: otp_wrong-code
- Screen state added: offer_enable-failed
- Screen state added: offer_enabling
- Screen state added: offer_face-id
- Screen state added: offer_fingerprint
- Screen state added: offer_offline
- Screen state added: offer_screen-lock
- Screen state added: offer_unavailable
- Screen state added: unlock_cancelled
- Screen state added: unlock_face
- Screen state added: unlock_fingerprint
- Screen state added: unlock_pending
- Screen state added: unlock_platform-retry
- Screen state added: unlock_screen-lock
- Screen state added: unlock_unavailable
- Screen state added: home_active
- Screen state added: home_add-failed
- Screen state added: home_add-wheel
- Screen state added: home_added
- Screen state added: home_adding
- Screen state added: home_end-confirmation
- Screen state added: home_expired-pending
- Screen state added: home_idle-expired
- Screen state added: home_logout-confirm
- Screen state added: home_manually-ended
- Screen state added: home_near-expiry
- Screen state added: home_no-cases
- Screen state added: home_offline
- Screen state added: home_profile
- Screen state added: home_profile-case-open
- Screen state added: home_request-failed
- Screen state added: home_requesting
- Screen state added: home_setting
- Screen state added: home_setup-failed
- Screen state added: home_setup-wheel
- Screen state added: home_stop-pending
- Screen state added: home_unknown-result
- Screen state added: a-back-blocked
- Screen state added: a-confirm-busy
- Screen state added: a-confirm-failed
- Screen state added: a-leave-sheet
- Screen state added: a-load-failed
- Screen state added: a-loading
- Screen state added: a-long-content
- Screen state added: a-no-medicines
- Screen state added: a-notes-typing
- Screen state added: a-offline
- Screen state added: a-offline-action
- Screen state added: a-order-details
- Screen state added: a-release-failed
- Screen state added: a-releasing
- Screen state added: a-rx-viewer
- Screen state added: a-scrolled
- Screen state added: a-top
- Screen state added: c-callback
- Screen state added: c-callback-error
- Screen state added: c-callback-failed
- Screen state added: c-callback-refused
- Screen state added: c-skip-ha
- Screen state added: e-availability-ended
- Screen state added: e-callback-scheduled
- Screen state added: g0-calling-pilot
- Screen state added: g1-generic-confirm
- Screen state added: g2-checking-ha
- Screen state added: g3b-after-hangup
- Screen state added: g3b-forwarded
- Screen state added: s-10-medicines
- Screen state added: s-medicine-disabled
- Screen state added: s-optional-empty
- Screen state added: s7a-calling
- Screen state added: s7b-still-on-call
- Screen state added: s7d-result-missing
- Screen state added: s7d-result-missing-pilot
- Screen state added: s7d-unavailable-sheet
- Screen state added: s7e-leave-sheet
- Screen state added: s7f-submitted
- Screen state added: t01-ready
- Screen state added: t02-calling
- Screen state added: t03-not-through
- Screen state added: t04-doctor-missed
- Screen state added: t05-result-wait
- Screen state added: t06-ended-early
- Screen state added: t08a-valid-cat4
- Screen state added: t08b-valid-forward
- Screen state added: t08c-confirm-blocked
- Screen state added: t09-patient-unavailable
- Screen state added: t10a-confirmed
- Screen state added: t10b-forwarded
- Screen state added: t11-calling-transfer
- Screen state added: t12-transfer-ready
- Screen state added: t13-connecting-ha
- Screen state added: t14-transferred
- Screen state added: t15-after-hangup
- Screen state added: t15-ha-no-join
- Screen state added: t16-transfer-missed
- Screen state added: t16b-transfer-missed-patient
- Screen state added: t16c-transfer-missed-unknown
- Screen state added: t17-skip-ha-wait
- Screen state added: d-alt-days
- Screen state added: d-cream
- Screen state added: d-default
- Screen state added: d-disable-sheet
- Screen state added: d-disabled
- Screen state added: d-discard-sheet
- Screen state added: d-drops
- Screen state added: d-duration-picker
- Screen state added: d-error-dose
- Screen state added: d-error-other
- Screen state added: d-every-x-hours
- Screen state added: d-food-selected
- Screen state added: d-header-white
- Screen state added: d-inhaler
- Screen state added: d-injection-default
- Screen state added: d-monthly
- Screen state added: d-notes-keyboard
- Screen state added: d-rx-failed
- Screen state added: d-scrolled
- Screen state added: d-sos-on
- Screen state added: d-sos-only
- Screen state added: d-syrup
- Screen state added: d-weekly
- Screen state changed: sign-in_default
- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive
- Copy added: call.calling
- Copy added: call.checkingHa
- Copy added: call.connectingHa
- Copy added: call.doctorMissed
- Copy added: call.endedEarly
- Copy added: call.forwardedTell
- Copy added: call.notThrough
- Copy added: call.resultMissing
- Copy added: call.resultWait
- Copy added: call.scriptCat4
- Copy added: call.scriptNeutral
- Copy added: call.skipHa
- Copy added: call.stillOnCall
- Copy added: call.submittedText
- Copy added: call.submittedTitle
- Copy added: call.transferFailed
- Copy added: call.transferMissed
- Copy added: call.transferMissedDoctor
- Copy added: call.transferMissedPatient
- Copy added: call.waitingForHangup
- Copy added: callback.confirm
- Copy added: callback.date
- Copy added: callback.notReached
- Copy added: callback.scheduled
- Copy added: callback.time
- Copy added: callback.title
- Copy added: callback.today
- Copy added: callback.tomorrow
- Copy added: case.backBlocked
- Copy added: case.backToHome
- Copy added: case.callAgain
- Copy added: case.callEnded
- Copy added: case.callPatient
- Copy added: case.callback
- Copy added: case.callbackFailed
- Copy added: case.callbackPickBoth
- Copy added: case.confirmBlocked
- Copy added: case.confirmFailed
- Copy added: case.confirmForward
- Copy added: case.confirmPrescription
- Copy added: case.confirmedTitle
- Copy added: case.confirming
- Copy added: case.doctorNotesLabel
- Copy added: case.doctorNotesPlaceholder
- Copy added: case.editMedicine
- Copy added: case.expectedDelivery
- Copy added: case.forwardedTitle
- Copy added: case.leaveSub
- Copy added: case.leaveTitle
- Copy added: case.loadFailed
- Copy added: case.loadingLabel
- Copy added: case.medicinesCount
- Copy added: case.medicinesTitle
- Copy added: case.medicinesTitleClosed
- Copy added: case.noMedicines
- Copy added: case.notesTitle
- Copy added: case.offline
- Copy added: case.offlineAction
- Copy added: case.orderCreated
- Copy added: case.orderDetails
- Copy added: case.patientMeta
- Copy added: case.payment
- Copy added: case.qty
- Copy added: case.releaseCase
- Copy added: case.releaseFailed
- Copy added: case.releasing
- Copy added: case.requestNext
- Copy added: case.scriptTitle
- Copy added: case.skipHa
- Copy added: case.statusDisabled
- Copy added: case.statusPending
- Copy added: case.statusPrescribed
- Copy added: case.stay
- Copy added: case.stillTalking
- Copy added: case.symptomsLabel
- Copy added: case.symptomsPlaceholder
- Copy added: case.transferredTitle
- Copy added: case.unavailable
- Copy added: case.unavailableTitle
- Copy added: case.viewRx
- Copy added: common.back
- Copy added: common.close
- Copy added: common.help
- Copy added: form.capsule
- Copy added: form.cream
- Copy added: form.drops
- Copy added: form.inhaler
- Copy added: form.injection
- Copy added: form.syrup
- Copy added: form.tablet
- Copy added: home.addConfirm
- Copy added: home.addFailed
- Copy added: home.addSub
- Copy added: home.addTime
- Copy added: home.addTitle
- Copy added: home.added
- Copy added: home.adding
- Copy added: home.adjust
- Copy added: home.cancel
- Copy added: home.endAvailability
- Copy added: home.endSub
- Copy added: home.endTitle
- Copy added: home.ending
- Copy added: home.endingSoon
- Copy added: home.expiredPending
- Copy added: home.hours
- Copy added: home.idleExpired
- Copy added: home.keepAvailable
- Copy added: home.manuallyEnded
- Copy added: home.minimum
- Copy added: home.minutes
- Copy added: home.noCases
- Copy added: home.notifications
- Copy added: home.offline
- Copy added: home.presetHour
- Copy added: home.presetHours
- Copy added: home.presetMinutes
- Copy added: home.profile
- Copy added: home.requestCase
- Copy added: home.requestFailed
- Copy added: home.requesting
- Copy added: home.rxToday
- Copy added: home.setAvailability
- Copy added: home.setting
- Copy added: home.setupFailed
- Copy added: home.stopPending
- Copy added: home.subActive
- Copy added: home.subNoNewCases
- Copy added: home.subSetup
- Copy added: home.timeRemaining
- Copy added: home.titleActive
- Copy added: home.titleEnded
- Copy added: home.titleSetup
- Copy added: home.titleStopping
- Copy added: home.unknownResult
- Copy added: offer.continue
- Copy added: offer.enableFailed
- Copy added: offer.faceIdLine
- Copy added: offer.faceIdSub
- Copy added: offer.faceIdTrust
- Copy added: offer.fingerprintLine
- Copy added: offer.fingerprintSub
- Copy added: offer.fingerprintTrust
- Copy added: offer.notNow
- Copy added: offer.offline
- Copy added: offer.pointChange
- Copy added: offer.pointChangeLine
- Copy added: offer.pointNoWait
- Copy added: offer.pointStored
- Copy added: offer.retry
- Copy added: offer.screenLockLine
- Copy added: offer.screenLockSub
- Copy added: offer.screenLockTrust
- Copy added: offer.submit
- Copy added: offer.submitBusy
- Copy added: offer.title
- Copy added: otp.change
- Copy added: otp.checking
- Copy added: otp.codeLabel
- Copy added: otp.couldntVerify
- Copy added: otp.didntReceive
- Copy added: otp.empty
- Copy added: otp.expired
- Copy added: otp.newSent
- Copy added: otp.privacy
- Copy added: otp.resendCode
- Copy added: otp.resendFailed
- Copy added: otp.resending
- Copy added: otp.sentTo
- Copy added: otp.short
- Copy added: otp.submit
- Copy added: otp.submitBusy
- Copy added: otp.terms
- Copy added: otp.title
- Copy added: otp.triesLeft
- Copy added: otp.wrong
- Copy added: prescribe.afterFood
- Copy added: prescribe.afternoon
- Copy added: prescribe.alsoSos
- Copy added: prescribe.altDays
- Copy added: prescribe.apply
- Copy added: prescribe.beforeFood
- Copy added: prescribe.daily
- Copy added: prescribe.days
- Copy added: prescribe.default
- Copy added: prescribe.disable
- Copy added: prescribe.disableSub
- Copy added: prescribe.disableTitle
- Copy added: prescribe.discard
- Copy added: prescribe.discardSub
- Copy added: prescribe.discardTitle
- Copy added: prescribe.dose
- Copy added: prescribe.doseError
- Copy added: prescribe.doseUnits
- Copy added: prescribe.duration
- Copy added: prescribe.durationNumber
- Copy added: prescribe.durationUnit
- Copy added: prescribe.emptyStomach
- Copy added: prescribe.every
- Copy added: prescribe.everyXHours
- Copy added: prescribe.food
- Copy added: prescribe.hoursAria
- Copy added: prescribe.hoursChip
- Copy added: prescribe.howOften
- Copy added: prescribe.keepEditing
- Copy added: prescribe.keyAfternoon
- Copy added: prescribe.keyMorning
- Copy added: prescribe.keyNight
- Copy added: prescribe.maxDoses
- Copy added: prescribe.maxExtra
- Copy added: prescribe.monthly
- Copy added: prescribe.months
- Copy added: prescribe.morning
- Copy added: prescribe.night
- Copy added: prescribe.notesHelper
- Copy added: prescribe.notesPlaceholder
- Copy added: prescribe.onPrescription
- Copy added: prescribe.ongoing
- Copy added: prescribe.ongoingValue
- Copy added: prescribe.optional
- Copy added: prescribe.other
- Copy added: prescribe.otherInvalid
- Copy added: prescribe.otherPlaceholder
- Copy added: prescribe.prescribe
- Copy added: prescribe.reasonContra
- Copy added: prescribe.reasonContraDesc
- Copy added: prescribe.reasonDeclined
- Copy added: prescribe.reasonDeclinedDesc
- Copy added: prescribe.reasonDuplicate
- Copy added: prescribe.reasonDuplicateDesc
- Copy added: prescribe.reasonRemote
- Copy added: prescribe.reasonRemoteDesc
- Copy added: prescribe.reasonStrength
- Copy added: prescribe.reasonStrengthDesc
- Copy added: prescribe.slotAria
- Copy added: prescribe.slotNone
- Copy added: prescribe.sosHelp
- Copy added: prescribe.sosOnly
- Copy added: prescribe.timesADay
- Copy added: prescribe.unitHint
- Copy added: prescribe.weekly
- Copy added: prescribe.weeks
- Copy added: print.amount
- Copy added: print.unit.units
- Copy added: profile.amount
- Copy added: profile.doctorName
- Copy added: profile.earned
- Copy added: profile.earnings
- Copy added: profile.fasterSignIn
- Copy added: profile.incentive
- Copy added: profile.logout
- Copy added: profile.logoutBlocked
- Copy added: profile.logoutConfirm
- Copy added: profile.logoutTitle
- Copy added: profile.staySignedIn
- Copy added: profile.userManual
- Copy added: rx.hint
- Copy added: rx.loadFailed
- Copy added: rx.reset
- Copy added: rx.rotate
- Copy added: rx.title
- Copy added: rx.zoom
- Copy added: rx.zoomIn
- Copy added: rx.zoomOut
- Copy added: skipHa.declined
- Copy added: skipHa.declinedDesc
- Copy added: skipHa.notRequired
- Copy added: skipHa.notRequiredDesc
- Copy added: skipHa.repeat
- Copy added: skipHa.repeatDesc
- Copy added: skipHa.title
- Copy added: unavailable.noAnswer
- Copy added: unavailable.noAnswerDesc
- Copy added: unavailable.notReachable
- Copy added: unavailable.notReachableDesc
- Copy added: unavailable.title
- Copy added: unavailable.wrongNumber
- Copy added: unavailable.wrongNumberDesc
- Copy added: unlock.greeting
- Copy added: unlock.notYou
- Copy added: unlock.ready
- Copy added: unlock.submitBusy
- Copy added: unlock.submitFace
- Copy added: unlock.submitFingerprint
- Copy added: unlock.submitScreenLock
- Copy added: unlock.subtitle
- Copy added: unlock.switchAccount
- Copy added: unlock.unavailable
- Copy added: unlock.useOtp
- Copy removed: signin.signup

### Generation 10 · 2026-11-09


- Token added: tokens.duration.spinner
- Token added: tokens.target.min
- Block changed: field
- Block changed: spinner
- Screen state changed: sign-in_default
- Screen state changed: sign-in_keyboard-open
- Screen state changed: sign-in_empty-tap
- Screen state changed: sign-in_too-short
- Screen state changed: sign-in_wrong-first-digit
- Screen state changed: sign-in_pasted-cleaned
- Screen state changed: sign-in_sending
- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive

### Generation 9 · 2026-11-09


- Block changed: spinner
- Screen state changed: sign-in_sending

### Generation 8 · 2026-11-09


- Block changed: button
- Block changed: field
- Block changed: notice
- Block changed: spinner
- Block changed: logo-header
- Block changed: sign-up-option
- Block changed: entry-layout

### Generation 7 · 2026-11-09


- Token added: tokens.borderWidth.default
- Token added: tokens.iconSize.md
- Token added: tokens.logoLockup.width
- Token added: tokens.radius.full
- Token added: tokens.spinner.ring
- Token added: tokens.spinner.size
- Block changed: button
- Block changed: field
- Block changed: notice
- Block changed: spinner
- Block changed: logo-header
- Block changed: sign-up-option
- Block changed: entry-layout
- Screen state changed: sign-in_default
- Screen state changed: sign-in_keyboard-open
- Screen state changed: sign-in_empty-tap
- Screen state changed: sign-in_too-short
- Screen state changed: sign-in_wrong-first-digit
- Screen state changed: sign-in_pasted-cleaned
- Screen state changed: sign-in_sending
- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive
- Copy added: signin.phonePrefix
- Copy added: signin.logoAlt

### Generation 6 · 2026-11-09


- Token added: tokens.color.content.placeholder
- Block changed: field
- Screen state changed: sign-in_default
- Screen state changed: sign-in_keyboard-open
- Screen state changed: sign-in_empty-tap
- Screen state changed: sign-in_too-short
- Screen state changed: sign-in_wrong-first-digit
- Screen state changed: sign-in_pasted-cleaned
- Screen state changed: sign-in_sending
- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive

### Generation 5 · 2026-11-09


- Screen state changed: sign-in_default
- Screen state changed: sign-in_keyboard-open
- Screen state changed: sign-in_empty-tap
- Screen state changed: sign-in_too-short
- Screen state changed: sign-in_wrong-first-digit
- Screen state changed: sign-in_pasted-cleaned
- Screen state changed: sign-in_sending
- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive

### Generation 4 · 2026-11-09


- Screen state changed: sign-in_not-registered
- Screen state changed: sign-in_offline
- Screen state changed: sign-in_couldnt-send
- Screen state changed: sign-in_too-many-tries
- Screen state changed: sign-in_inactive

### Generation 3 · 2026-11-09


- Block changed: field
- Block changed: logo-header
- Block changed: entry-layout

### Generation 2 · 2026-11-09


- Block changed: button
- Block changed: field
- Block changed: notice
- Block changed: spinner
- Block changed: logo-header
- Block changed: sign-up-option
- Block changed: entry-layout

### Generation 1 · 2026-11-09


- First generation of the kit (Sign-in).
