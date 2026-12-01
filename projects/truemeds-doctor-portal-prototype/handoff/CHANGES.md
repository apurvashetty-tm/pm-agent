# CHANGES

**What changed since the kit you started from (10 November 2026, "kit v1").** This kit replaces it. Read this page first: if you have built a screen from v1, the rows below are all you need to change. Nothing else moved.

**How to read it.** **Must** = behaviour, rule or wording: build it. **Looks** = spacing or size only. **No work** = a file or part was renamed. Before / after pictures: [`changes/`](changes/). Exact wording differences are in the table at the end.

**States:** 153 (v1: 149). Removed: `home_expired-pending` (H11). Added: `home_limit-reached`, `home_outside-shift` (H12), `home_unassigned` (H13), `home_released-inactive` (H14), `a-rx-viewer-several` (C9). **Same as v1:** every other state name, every design value (no token added, removed or changed), and the calling flow.

**Using an AI coding tool?** Give it this file and say: "Apply every Must and Looks row to the screens we already built; use `screens/<screen>.json` in this kit for the values."

## Every screen

| # | Change | Kind |
|---|---|---|
| A1 | Gaps are measured between what the eye sees (text, shapes, borders), never layout boxes: **8** joins parts of one thing, **16** separates items in a group, **32** separates different things. Tap areas and empty message lines add no visible space. | Looks |
| A2 | Sheets: the subtitle sits 8 under the title, inside the header. Header to content is a visible 16. | Looks |
| A3 | The keyboard never covers the focused field or the main button: the field and button scroll into the space above it, the button at least 16 clear. | Must |
| A4 | One band for sign-in, OTP, faster sign-in offer, unlock and Home: logo 16 from the top · logo to title 16 · title to subtitle 8 · subtitle to panel 32. | Looks |
| A5 | **All wording comes from the backend (D-120).** Every word, button labels and titles included, is sent by the backend under the keys in `foundation/messages.ts`; that file is the reference wording, not text to hard-code. Build screens against the keys. App-side only: offline messages, phone-number and OTP format errors, and the generic fallback `common.fallback` ("Something went wrong. Try again.") for a missing message or a failed call. | Must |

## Sign-in

| # | Change | Kind |
|---|---|---|
| S1 | Wording: "We’ll send you an OTP by SMS."; "Couldn’t send the OTP." | Must |
| S2 | Field and helper, then 32, then Send OTP. A result notice sits 16 under the field and 32 above Send OTP. | Looks |
| S3 | "Sign up" is a link with a 48 tap area that adds no height. | Looks |
| S4 | Opened from unlock ("Use OTP instead", or three failed unlocks): the number is filled in; no SMS is sent until Send OTP. | Must |

## OTP

| # | Change | Kind |
|---|---|---|
| O1 | Spacing: boxes (message 8 under) · 32 · Resend line · 32 · legal line · 8 · Verify. The message line takes no space when empty, so Verify moves down by one line when a message shows. | Looks |
| O2 | "Change", "Resend code" and "call Doctor Ops" are inline links with a 48 tap area. | Must |
| O3 | "New code sent." | Must |

## Faster sign-in offer

| # | Change | Kind |
|---|---|---|
| F1 | Shown after an OTP sign-in while faster sign-in is off, **up to 3 times in total** (setting `fasterOfferMax`; "not available" counts). v1: once. | Must |
| F2 | Title "Skip OTPs next time"; first point "Sign in with one touch" (Face ID "with a glance", screen lock "with your PIN or pattern") and "No SMS to wait for."; point titles semibold. | Must |
| F3 | Tile to points 32, points 16 apart. | Looks |

## Returning unlock

| # | Change | Kind |
|---|---|---|
| U1 | Two buttons: Unlock and Use OTP instead. "Not you? Switch account" is removed. | Must |
| U2 | The phone's unlock prompt opens by itself once when the app opens here; cancelling leaves the screen as it is; Unlock retries. The automatic prompt counts as a try. | Must |
| U3 | Three failed tries do the same as Use OTP instead (S4). | Must |
| U4 | Tile to caption 8. | Looks |

## Home and Profile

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

## Case page and calling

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

## Prescribe

| # | Change | Kind |
|---|---|---|
| P1 | **Duration numbers are 1 to 12** for Days, Weeks and Months (v1: 1–7, 10, 14, 15). Ongoing is unchanged. | Must |
| P2 | Duration picker: chips 12 in, on the edge of the field's text; value, numbers and units 16 apart. | Looks |
| P4 | Prescribe: the "On prescription" band turns a deeper blue for a moment when its text changes (none with reduced motion); after Prescribe or Disable, focus returns to that medicine's row; an open overlay keeps focus inside it. | Must |
| P3 | Field groups 32 apart; helper and error lines 8 under their field; disabled notice to card 32. | Looks |

## Wording: every difference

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
| `home.expiredPending` | Your last request is still active. | — (removed) |
| `offer.fingerprintLine` | Unlock the app with one touch, not an OTP. | — (removed) |
| `offer.faceIdLine` | Unlock the app with a glance, not an OTP. | — (removed) |
| `offer.screenLockLine` | Unlock the app with your PIN or pattern, not an OTP. | — (removed) |
| `unlock.notYou` | Not you? | — (removed) |
| `unlock.switchAccount` | Switch account | — (removed) |
| `home.titleEnded` | Your availability has ended | — (removed) |
| `home.adjust` | Adjust duration | — (removed) |
| `home.minimum` | Minimum 15 minutes | — (removed) |

## Parts and values

- Design values changed: none. Values used now that no screen used in v1: none. No longer used: `tokens.font.lineHeight.xs`, `tokens.font.size.body.xs`.
- Building-block files in this kit that v1 didn't have: `bar-caption`, `entry-band`, `entry-panel`, `group`, `hint`, `lbl`, `lbl-row`, `link`, `pt-txt`, `srow`, `until`.
- Sample prescription parts new in this kit (`rx-paper*`): the drawn stand-in for the customer's uploaded file. **Not built:** the app shows the uploaded image or PDF itself. `rx-paper-hand`, `rx-paper-hand-doctor`, `rx-paper-hand-head`, `rx-paper-hand-list`, `rx-paper-hand-med`, `rx-paper-hand-patient`, `rx-paper-hand-quals`, `rx-paper-hand-rx`, `rx-paper-hand-sign`.
- In v1 and gone (replaced or renamed, see the screen's file): `adjust`, `adjust-row`, `band`, `grp`, `head`, `header`, `header-actions`, `helper`, `intro`, `lk`, `login-logo`, `logo`, `panel`, `rx`, `sub`, `timer-label`, `timer-row`, `top`.
- States added: `home_limit-reached`, `home_outside-shift`, `home_released-inactive`, `home_unassigned`, `a-rx-viewer-several`. Removed: `home_expired-pending`.
