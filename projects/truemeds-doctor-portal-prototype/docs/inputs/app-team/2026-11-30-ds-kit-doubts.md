# Doctor app kit: our answers before the next kit

From the design system team, 2026-11-30. In reply to your note of 2026-11-29.

## What you asked us to send

### 1. Layer list

There are 66 design-system blocks and 72 app or not-built blocks, the same counts as yours. For the
`layer` field, please use one of these values: `atom`, `molecule`, `template`, `app`, `not-built`.

**atom (21):** helper, muted, pt-d, pt-t, section-title, sub, icon, spinner, button, lk, chip, tag,
toggle, check, thumb, login-logo, logo, code-slot, case-skel, case-skeleton, overlay

**molecule (35):** field, otp-slots, notice, toast, status-line, status-card, card, row,
pdb-expand-item, timer-label, timer-row, value-display, chip-group, chip-grid, presets, option,
reason-list, sheet, actionbar, btn-pair, header, header-actions, logo-header, band, home-bg,
header-task, header-task--compact, header-edit, header-viewer, col-heads, columns, picker, wheel,
wheel-band, wheel-item

**template (10):** scroll, shell-main, shell-screen, entry-layout, head, panel, top, hero-ic,
hero-wrap, intro

**app (48):**
- Sign-in / OTP: consent, grp, otp-screen, rs, s1, sign-up-option, timer
- Home: adjust, adjust-row, home-screen, rx
- Case: callback-notice, case-screen, case-scroll, case-toast, ct-details, ct-row, open, pcb-body,
  pcb-text, pdb-expand-label, pdb-expand-value, readonly
- Prescribe: ps-chips, ps-dur-field, ps-dur-panel, ps-dur-toggle, ps-dur-units, ps-dur-val,
  ps-grid, ps-helper, ps-keep, ps-rx-label, ps-section, ps-slot, ps-slot-key, ps-slots, ps-sub,
  ps-unit
- Rx viewer: rx-stack
- Profile: profile-avatar, profile-body, profile-earnings-row, profile-label, profile-logout,
  profile-page, profile-row, profile-row-label

**not-built (24):**
- Faster sign-in, after UAT: offer-screen, points, prompt, prompt-icon, unlock-screen
- Mock prescription paper: rx-paper and its 17 `rx-paper-*` parts
- The phone's own keyboard: system-keyboard

We propose moving `rx` from app to molecule (see DS24). If you agree, the counts become 67 and 71.

### 2. Our questions

The ids run from **DS1 to DS34**. Status:

- DS1–DS10 and DS12–DS33 are open.
- DS11 only needs a yes.
- DS34 is closed: it was our bug.

Each question is summarised in one line below. Please quote the id and record the answer in
`DECIDED.md`.

### 3. Animations that need tokens

| Animation | Built for now | We need |
| --- | --- | --- |
| Sheet open and close, with the overlay fade | `duration.medium` + `easing.sheet` | Confirm, or a sheet token |
| Toast enter and leave | No animation | Duration and easing |
| How long a toast stays ("about 4 s") | The app passes the time | A token, e.g. `duration.toast` |
| Toggle knob | Jumps, no animation | Duration, or confirm none |
| DurationWheel snap | The platform's own scroll snap | Confirm, or a duration |
| Skeleton | Static | Pulse or not? `duration.pulse` is unused |

The button busy spinner and the "Requesting…" loader both use the Spinner, which already has
`duration.spinner`. All motion stops when the phone's reduce-motion setting is on (o24).

## What you asked us to confirm

**4. Kit version.** Yes, we have `2026-11-10`. Please use it as `previous`; `"breaking": true` is
fine.

**5. Renames and merges.** Your plan works for us:
- Keep the old names of the 4 renames for one more kit, marked deprecated.
- List the 14 merged blocks old → new in `changes.json`.
- **Please send no stub files.** Our import reads `changes.json` and reports removed blocks, and a
  stub would hide a removal.
- Please also map each old block's parts to the parts of `entry-band` / `srow`.

**6. Backend wording.** This doesn't affect the design system: components take all text through
props. For the app, please make the backend / app-side mark machine-readable, for example a field
per key or a separate `{ key: "backend" | "app" }` map, not comments. Two questions:
- If the backend sends no text, does the app show the generic fallback or the reference wording?
- Does the backend send finished text, or templates with `{placeholders}`?

**7. Viewer and GitLab.** Yes to the version in the viewer and the group post. The GitLab repo
with a tag per version can wait.

## Appendix: our questions, one line each

| # | Component | Question |
| --- | --- | --- |
| DS1 | — | Do any of the kit's OPEN questions touch a DS component? |
| DS2 | Button, Chip, ListRow, OptionRow | Exact pressed and focus tokens. Only primary pressed is specified; the others dim to `pressed.dim`. |
| DS3 | Sheet, Toast, Toggle, Wheel, Skeleton | Motion tokens (section 3). |
| DS4 | — | How are kit updates announced? |
| DS5 | Link, Toggle, Check, Toast, Card | No disabled state in the kit. We use the general disabled style. Confirm. |
| DS6 | All | Light theme only? What is the maximum system font scale? |
| DS7 | Button | Busy look for secondary and destructive: spinner, or text only? |
| DS8 | Button | Disabled look for destructive and onDark. |
| DS9 | Button | Is the quiet 48 button's label 14 or 16? |
| DS10 | Button | "Unavailable" is cut off at 360 in the two-button bar. Wrap, shrink, or stack? |
| DS11 | Spinner | Confirm the 18 spinner (from your screen data) belongs in the `spinner` spec. |
| DS12 | Chip | Is a chip `md` size needed? Only `lg` exists. |
| DS13 | Toggle | Knob colour and shadow. |
| DS14 | Check | Checkbox outline, radius and tick. Which Prescribe control uses it? |
| DS15 | Thumb | Icon size (built at 24) and the medicine form → icon mapping. |
| DS16 | CodeSlot | OTP box disabled and focus styles, and the digit's weight. |
| DS17 | Field | Read-only and disabled token names. Prefix style in the smaller field. |
| DS18 | OtpInput | Should boxes shrink for a 6-digit code? 6 × 56 doesn't fit at 360. |
| DS19 | OtpInput | After a wrong code, does Backspace clear the whole code or delete one digit? |
| DS20 | Notice | Do notices need a title? Should the plain (brand) notice have an icon? |
| DS21 | Toast | A token for the 4 s, and the offset above the bar: 16 or 8? |
| DS22 | StatusCard | Icon colours for neutral and warning. Message colour: primary or secondary? |
| DS23 | Card, ListRow | Card layout. Row chevron, divider, read-only look. Accessible name "Edit {name}" fails WCAG 2.5.3. |
| DS24 | KeyValueRow | Can `rx` move to the design system? Timer row gap and value style. |
| DS25 | Chip groups | Should chips announce as radios / checkboxes (built) or toggle buttons (web)? |
| DS26 | OptionRow | Disabled, pressed and focus look. Is an option ever disabled? |
| DS27 | ActionBar | Top line plus shadow. Should a status line in a button's place keep 56 height? |
| DS28 | ScreenShell | Status bar area colour, keyboard on Android edge-to-edge, gap above the bar. |
| DS29 | Header, HeroBand, Logo | Should the "truemeds for doctors" logo move to the app (rule 2.8)? |
| DS30 | Task / Edit / Viewer headers | Profile header alignment. Announce zoom changes? Zoom-limit look. |
| DS31 | Sheet | How does it close (no drag, for now)? Focus on close, a SheetLabel, spacing above an error. |
| DS32 | DurationWheel | Accessibility model, divider line, snap feel, maximum hours. |
| DS33 | EntryLayout, HeroLayout | Scroll and keyboard behaviour. Subtitle width. OTP "Change" link height. |
| DS34 | OtpInput | Closed (our Android bug, fixed). |
