# Added beyond SALT

Everything below is a **Truemeds decision on top of SALT, owned here** (approved by Apurva). Share it with the SALT
designers so Figma can catch up; the native app team treats it as final, not as proposals. Last updated 2026-11-11.

## Truemeds token and text-style decisions (`tokens/truemeds.json`, layout v2 · D-43)
Applied last by `scripts/build.py`; these override SALT values on purpose.

| Token / style | SALT value | Truemeds value | Why |
|---|---|---|---|
| `--tm-content-brand` (blue text, links, outline/ghost/link buttons, selected-chip text, blue icons) | blue-500 `#266CE1` | **blue-600 `#1D5DCF`** | blue-500 fails AA on the light-blue band (4.50) and the amber notice (4.19). Blue buttons/surfaces (`--tm-surface-brand-default`) and the logo are unchanged. |
| `--tm-content-placeholder` (new) | — (used `--tm-content-tertiary`, grey-400, 3.0:1) | **grey-500 `#6B7280`** (4.83:1) | Placeholder must be readable; still lighter than typed text. `--tm-content-tertiary` stays for decorative uses. |
| `.tm-text-title-lg` (new) | — (mobile headings stop at 20) | **32 / 40 / semibold** | Screen-title hierarchy (L1). Uses `--tm-font-size-title-lg`. |
| `.tm-text-body-lg` / `-strong` | 16 / **20** | **16 / 24** | 20px line height is tight once 16px text wraps. Affects every screen using this style. |

## Size tokens `[PROPOSED]` (`tokens/truemeds.json` → `size`, D-98, 2026-11-09)
SALT has no tokens for these; the React Native hand-off kit found them typed as raw px. Same values as before (no visual change). Native: `tokens.<group>.<name>`.

| Token | Value | Native | Used for |
|---|---|---|---|
| `--tm-border-width-default` | 1 | `tokens.borderWidth.default` | Field, notice and divider borders. |
| `--tm-focus-ring-width` | 2 | `tokens.focusRing.width` | Keyboard focus outline on buttons. |
| `--tm-focus-ring-offset` | 2 | `tokens.focusRing.offset` | Gap between a button and its focus outline. |
| `--tm-icon-size-sm` / `-md` / `-lg` | 16 / 20 / 24 | `tokens.iconSize.sm` / `.md` / `.lg` | The icon scale (§9.1); notice icon is `md`. |
| `--tm-spinner-size` | 16 | `tokens.spinner.size` | Busy-button spinner box. |
| `--tm-spinner-ring` | 2 | `tokens.spinner.ring` | Busy-button spinner ring width (colour `--tm-content-inverse`). |
| `--tm-logo-lockup-width` | 166 | `tokens.logoLockup.width` | The "truemeds for doctors" lockup on home-base screens (§8.13). |

## Proposed SALT additions (2026-11-09)
D-99 token pass: every value the components typed as a raw number now has a name, so web and native share it. Same
values as before (no visual change). Defined in `tokens/truemeds.json` (`size`, `scale`, `shadow`). All `[PROPOSED]`.

- `[PROPOSED]` `--tm-icon-size-xl` · 32 · `tokens.iconSize.xl` — large icon inside an empty-state tile.
- `[PROPOSED]` `--tm-icon-tile-size` · 64 · `tokens.iconTile.size` — round icon tile (empty state, offer hero, unlock prompt).
- `[PROPOSED]` `--tm-target-min` · 48 · `tokens.target.min` — minimum tap target (height / width of anything tappable).
- `[PROPOSED]` `--tm-thumb-size` · 48 · `tokens.thumb.size` — product thumbnail.
- `[PROPOSED]` `--tm-control-height-lg` · 56 · `tokens.controlHeight.lg` — large control: OTP slot, app bar, large button row.
- `[PROPOSED]` `--tm-spinner-size-lg` · 18 · `tokens.spinner.sizeLg` — status-line spinner.
- `[PROPOSED]` `--tm-check-size` · 18 · `tokens.check.size` — checkbox.
- `[PROPOSED]` `--tm-toggle-width` / `-height` / `-knob` · 36 / 20 / 16 · `tokens.toggle.*` — toggle track and knob (knob inset is `--tm-space-2xs`).
- `[PROPOSED]` `--tm-border-width-thick` · 2 · `tokens.borderWidth.thick` — thick ring or border (status-line spinner).
- `[PROPOSED]` `--tm-duration-fast` · 150ms · `tokens.duration.fast` — button and toggle transitions.
- `[PROPOSED]` `--tm-duration-medium` · 250ms · `tokens.duration.medium` — sheets and toasts (when built).
- `[PROPOSED]` `--tm-duration-spinner` · 800ms · `tokens.duration.spinner` — one spinner turn.
- `[PROPOSED]` `--tm-duration-pulse` · 1200ms · `tokens.duration.pulse` — busy pulse ring.
- `[RECOMMENDED]` `--tm-duration-toast` · 10000ms · `tokens.duration.toast` — how long a toast stays (2026-12-01, approved with the app team's DS answers, DS21; RULES §9.5).
- `[RECOMMENDED]` States added 2026-12-01 (DS2 / DS5 / DS8 / DS10 / DS26, RULES §9.1–9.4): pressed fills for quiet, destructive, on-dark, chip (not selected) and option row; on-dark disabled (dimmed icon, no fill); toggle disabled (`--tm-opacity-disabled`); `.tm-btn-pair--stack` (two-button bar stacks when a label doesn't fit).
- `[PROPOSED]` `--tm-easing-standard` · cubic-bezier(0.25, 0.1, 0.25, 1) · `tokens.easing.standard` — default curve (same as CSS `ease`).
- `[PROPOSED]` `--tm-easing-sheet` · cubic-bezier(0.32, 0.72, 0, 1) · `tokens.easing.sheet` — sheet open / close (when built).
- `[PROPOSED]` `--tm-layer-raised` · 2 · `tokens.layer.raised` — pinned header / actions inside a sheet.
- `[PROPOSED]` `--tm-layer-sticky` · 10 · `tokens.layer.sticky` — app bar, action bar, compact header.
- `[PROPOSED]` `--tm-layer-overlay` · 900 · `tokens.layer.overlay` — scrim behind a sheet.
- `[PROPOSED]` `--tm-layer-sheet` · 901 · `tokens.layer.sheet` — bottom sheet.
- `[PROPOSED]` `--tm-layer-snackbar` · 950 · `tokens.layer.snackbar` — snackbar.
- `[PROPOSED]` `--tm-layer-toast` · 1000 · `tokens.layer.toast` — toast (top of everything).
- `[PROPOSED]` `--tm-shadow-bar` · 0 -8px 24px 0 rgba(16, 24, 40, 0.10) · `tokens.shadow.bar` — upward shadow of the action bar and stuck sheet actions (D-62).
- `[PROPOSED]` `--tm-opacity-disabled` · 50% · `tokens.opacity.disabled` — disabled rows (Case, when built).
- `[PROPOSED]` `--tm-pressed-dim` · 0.92 · `tokens.pressed.dim` — pressed call-end button (web `brightness()`; native: darker fill).
- `[PROPOSED]` `--tm-layout-page-max` / `-narrow` / `-mobile` / `-sidenav` / `-sheet-max` / `-text-max` · 1280 / 720 / 420 / 240 / 640 / 300 · `tokens.layout.*` — web-only page and panel widths.
- `[PROPOSED]` `--tm-sheet-max-height` · 85vh · `tokens.sheet.maxHeight` — tallest a sheet gets (percent of the screen).

Mobile layout rules: `RULES.md` §8 (four type levels, one side margin, three gaps, button placement, two header types, contrast).

## Components (`src/components.css`)
| Item | Class | Why it exists |
|---|---|---|
| Tinted status cards | `.tm-status-card--success / --neutral / --warning` | Decided 2026-10-25 (D-62): a plain white outcome card looked like any other content card and was easy to miss on a closed case; the tint makes the result read at a glance and keeps it apart from small green status tags. Final look (C5): tint + 1px tone edge, no shadow; neutral = grey-100 fill + grey-200 edge. |
| Status line | `.tm-status-line` | Decided 2026-10-30 (D-74): a busy button that stayed for a whole call looked tappable but did nothing (false affordance). Long waits show plain status text; busy buttons only for short waits after a tap. |
| Question notice | `.tm-notice--question` | Decided 2026-10-26 (D-62 point 2): a question above two answers is plain text, not a boxed notice — a box made it read as an input field. |
| Button icon size by button size | `.tm-btn--lg > .tm-icon` 20px · compact `.tm-btn > .tm-icon` 16px (overrides markup sizes) | Decided 2026-11-02 (Apurva): SALT gives no icon size per button; buttons mixed 13, 16 and 20px. Icons stay on the 16/20/24 scale, one step per button size (56 → 20, 48 → 16). |
| Page margin 16 | `--tm-space-page` (= space-lg, 16) for screen, header, sheet and action-bar side margins; action bar padding 16 on all sides | Decided 2026-10-26 (D-67): the Truemeds design team's standard. Replaces the 24px side margin. Gives dense doctor screens more width at 360 (two-button pairs, scripts, long medicine names) and an even inset in the action bar. Desktop web layer (`.tm-page`) unchanged. |
| Action bar edge | `.tm-actionbar` box-shadow | Decided 2026-10-25 (D-62, T3): hairline top border + upward shadow (0 -8px 24px, 10%) — deepened 2026-10-26 (option B) because the softer one still read as the next card. SALT's shadow-primary is cast downward, so the bar merged with white cards behind it. Compared with upward shadow only and a grey bar (read as disabled). |
| Quiet button | `.tm-btn--quiet` | Grey text, no border: leave / cancel / dismiss / "not now" (RULES §9.1). Replaces tertiary, ghost and link-styled buttons. SALT's ghost button is brand blue and reads as the main action. |
| On-dark button | `.tm-btn--on-dark` | Light controls on a dark surface (prescription viewer). |
| Busy button | `.tm-btn--busy` | "Calling…", "Sending OTP": keeps the primary look while working; disabled grey reads as unavailable. |
| Field prefix | `.tm-field__prefix` | Fixed "+91" before the mobile-number input. |
| One-time code | `.tm-otp` | OTP boxes (one real input under the boxes, so SMS autofill and paste work). |
| Large chip | `.tm-chip--lg` | ~46px touch-size chip for choices tapped during a call (dose, interval, duration). |
| Medium tag | `.tm-tag--md` | 14px tag label (12 until 2026-11-25, D-111): a status the doctor acts on is at least 14; SALT's is 10px. |
| Snackbar | `.tm-snackbar` | Message + one action. Unused; a toast never carries an action (RULES §9.5). Candidate to drop. |
| Empty / waiting state | `.tm-empty` | Centred icon, title, line and optional action (e.g. "No cases right now"). |
| Web layer | `.tm-sidenav`, data table, `.tm-stat` | Internal desktop tools only; not needed in the native app. |

Fix (not new): checked toggle inside a label stayed grey (D-21).

## Locked specs (D-46, Apurva, 2026-10-14) — set in the components, never per screen
Guard: `projects/truemeds-doctor-portal-prototype/ui-screens/feedback/check-locked-specs.py` (fails on any violation).

| Item | Class | Locked value |
|---|---|---|
| OTP code boxes | `.tm-otp-slots`, `.tm-otp-slots__slot` | 56×56 square, 24px digits, one centred group, gap 8 (L1) |
| Loading primary | `.tm-btn--busy` (+ `.tm-spinner`) | brand-blue fill, white label and spinner, also when disabled (L2) |
| Field helper / error | `.tm-field__helper` | 14/20 (L4) |
| Notice text | `.tm-notice` | 14/20 (L5) |

Screen rules (not components): OTP keyboard stays open during verifying (L3); logo → title 16 on every screen with the logo (L6, D-107, 2026-11-11; was sign-in 48); 16px minimum between the inline button and the keyboard.

## Icons (`scripts/build-icons.mjs`)
| Icon | Why |
|---|---|
| `tablet`, `syrup`, `eye-drops`, `ointment-tube`, `inhaler` | Medicine forms Tabler doesn't have (approved 2026-10-09). |
| `face-id` | Returning-doctor unlock (approved 2026-10-12). |

## Screen patterns in approved doctor-app screens (not yet components)
Built with local styles in `projects/truemeds-doctor-portal-prototype/ui-screens/`:
- **Sign-in layout:** brand-subtle blue top with logo and heading, white panel with 24px rounded top for the form
  (sign-in, OTP, returning unlock).
- **Inline notices** in four tones (info, warning, error, success) that replace the field helper line. Toasts only where nothing on screen can show the result (RULES §9.5).
- **Info notice** (`.tm-notice--info`), used for "number not registered".
- **Task header** (Back + screen title, no logo) for OTP, faster sign-in offer, returning unlock and task screens (D-42).
- ~~Faster sign-in option card~~ dropped by D-45 (offer is its own screen).

## Component rules (2026-10-15, design-system review, approved by Apurva) — RULES.md §8.5, §8.6, §9
Checked against Material 3, Apple HIG and WCAG 2.2. Review copy: `projects/truemeds-doctor-portal-prototype/docs/reviews/2026-10-15-design-system-review.md`.

| Rule | Departure from SALT / previous state | Implementation in `src/components.css` |
|---|---|---|
| Four button roles + call end (§9.1) | SALT has eight button styles with no usage rule | Map tertiary/ghost/link-as-button to `.tm-btn--quiet`; add `.tm-btn--call-end` (solid red, only for ending a live call) — **done** |
| One height per group; 56px action buttons, 48px compact (§9.1) | `--sm` 40 and `--xs` 32 were used for tappable buttons | Stop using `--sm` / `--xs` for touch; compact inline = default 48 — **done** |
| 48px minimum tap target (§8.6) | Was 44 | Icon buttons, chips, rows, toggles — **done** |
| Chips wrap; grids share one chip size (§9.2) | No rule | Chip and grid styles — **done** |
| Read-only row, reserved tag width, status card (§9.3) | No rule / no component | `.tm-row--readonly`, tag min-width, `.tm-status-card` — **done** |
| One bottom-sheet template (§9.4) | `.tm-sheet` was a bare container; projects styled their own sheets | `.tm-sheet__header`, `__title`, `__close`, `__body`, `__actions`, option row — **done** |
| Toast: dark, 14/20, roomier, one line, only when nothing on screen can show the result (§9.5) | Was 12/16 with 4×8 padding (too small to notice) | `.tm-toast` resized — **done** |
| Edit-screen and viewer headers (§8.5) | Not defined | Header styles — **done** |
| Visible focus ring, reduce-motion (§9.8) | Not defined | Global focus style, `prefers-reduced-motion` — **done** |

Implemented centrally 2026-10-15 (preview renders: `build/preview-2026-10-15/`). Every approved project screen is re-checked against them next.

### Added 2026-10-15 (gaps found by the A–D standards pass) — done
| Item | Class | Why |
|---|---|---|
| Field spacing 8 | `.tm-field` gap | RULES §8.3 says label↔field↔helper = 8; was 4 |
| Full-height inputs | `.tm-field__control` min 48, input fills it | the whole control is the tap target (§8.6) |
| Read-only field / block | `.tm-field--readonly`, `.tm-readonly` | closed cases: muted, readable, not tappable (§9.3) |
| Notice icon 20px | `.tm-notice .tm-icon` | feedback-rules icon size |
| 3-column chip grid | `.tm-chip-grid--3` | long labels such as "10:30 AM" never wrap (§9.2) |
| Compact task header | `.tm-header-task--compact` (+ `__row`, `__title`, `__meta`, `--no-back`) | D-49 / §8.5 as a central component |
| Link button height | `.tm-btn--link` min 48 | standalone link-buttons meet §8.6 |


### Added 2026-11-02 (Round 4 of the fix round: consistency audit, Lane A) — done
| Item | Class | Why |
|---|---|---|
| Notice band inside the action bar | `.tm-actionbar > .tm-notice` | RULES §9.5 (A-19, Apurva 2026-11-02): a notice that is the result of an action sits inside the pinned bar, above its button, as an edge-to-edge band (top corners follow the bar, 1px bottom edge in the tone colour, padding 12 / 16). Notices in page content keep their box. |
| Busy spinner gap 8 | `.tm-btn--busy { gap: 0 }` + spinner margin 8 | A-08: busy buttons gave 8 or 16 depending on whether the label sat in a span; now always 8. |
| Notice text balanced | `.tm-notice { text-wrap: balance }` | A-22 / B-20: no short orphan second line in notices. Body text keeps `pretty`. |
| Sheet ✕ on the 16 margin | `.tm-sheet__close` margin = (20 − 48) / 2 | B-07: the glyph sits on the same 16 line as the compact task header ✕ (was 2 px further in). |
| Sheet label | `.tm-sheet__label` | B-14: one label style for sheet fields ("Select reason", "Date", "Time") — the field-label style, 8 above the field. |
| Toast offset hook | `.tm-toast { bottom: var(--tm-toast-offset, 24px) }` | Round 4 item 1: on screens with a pinned bar the toast sits above it (set `--tm-toast-offset` = bar height + 16). |

### Added 2026-11-11 (D-107 – D-109: one band, visible-gap spacing, sheet subtitle) — done
| Item | Class | Why |
|---|---|---|
| Sheet subtitle in the header | `.tm-sheet__heading` (title + `.tm-sheet__subtitle`, gap 8) inside `.tm-sheet__header`; header aligns to the top when it has a heading, and the heading's top padding (48 − 28) / 2 keeps the title line centred on the ✕ | D-109 §2 (Apurva): a subtitle about 30 below the title read as the first content line. Now it sits 8 under the title, as in the screen bands (title → subtitle 8). The old markup (subtitle in the body) still renders as before until each sheet moves to the heading. SALT's sheet has no subtitle slot. |
| Inline link | `.tm-link` (+ `.tm-link--in-sentence`) | D-107 variant 3 / D-108: "Change" (OTP), "Sign up" and "Resend code" are links in a line of text that still need a 48 target (RULES §8.6). A centred `::after` gives a 48-tall hit area without adding line height, so it adds no visible space (D-108). Brand semibold, 2px focus ring. Inside legal text, `--in-sentence` drops to regular weight with no enlarged hit area (WCAG 2.5.8 inline exception). SALT has only underlined link buttons (`.tm-btn--link`, 48 tall, which adds height). |
| Visible-gap checker | `scripts/check-visible-gaps.mjs` (+ `scripts/tests/`) | D-108: spacing is measured on visible edges, such as text ink, painted shapes and icons, and checked on every screen and state. Shared, so every project runs the same rule. Uses Playwright from the project's `tests/` folder (no design-system dependency). |

### Added 2026-11-03 (D-86: notice band centred in the action bar) — done
| Item | Class | Why |
|---|---|---|
| Notice band centred | `.tm-actionbar > .tm-notice` `justify-content: center; text-align: center` | RULES §9.5 (D-86, Apurva 2026-11-03): the result band inside the pinned bar is centred as a group with balanced wrapped lines; notices elsewhere stay left-aligned. |

**2026-11-25 (D-111):** title-only sheet header: title carries its own 10 margin, body 4 under the header, first label trimmed, so header to content is a visible 16 for one or two title lines.
