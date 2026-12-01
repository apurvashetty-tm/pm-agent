# Truemeds Design System — Rules for building any UI

Read this before writing or changing any screen, prototype, mockup or page in this workspace.
It applies to every project: doctor portal, portal enhancements, internal tools, consumer flows.

**Source of truth: this folder.** It was built from SALT — the "TRUEMEDS Design Library (App)" Figma file from the design team (`figma.com/design/DcOIxZidim4Opva4DaDDRO`) — and extends it with Truemeds decisions listed in `beyond-salt.md`. When the design team sends an updated SALT file, merge it in deliberately (see README); it never overwrites anything in `beyond-salt.md` or `tokens/truemeds.json`. Changes to the design system are approved by Apurva.

---

## 1. How to use it

Link two files. Never copy values out of them.

```html
<link rel="stylesheet" href="../../design-system/truemeds.css">
<script src="../../design-system/icons/icons.js"></script>
<body class="tm"> …
```

(Adjust the relative path to your project's depth.)

- Colours, spacing, radius, shadows: `var(--tm-…)` semantic tokens only.
- Text: `.tm-text-*` classes (or the matching `--tm-font-size-*` / `--tm-font-lineheight-*` tokens).
- Components: `.tm-btn`, `.tm-field`, `.tm-chip`, `.tm-tag`, `.tm-card`, `.tm-row`, `.tm-notice`, `.tm-toast`, `.tm-sheet`, `.tm-appbar`, `.tm-actionbar`, `.tm-check`, `.tm-toggle`.
- Icons: `<span class="tm-icon" data-icon="phone"></span>`.
- See every token and component rendered in `preview.html`.

## 2. Hard rules

1. **No raw values.** No hex codes, no `rgb()`, no typed numbers for colour, spacing, radius, shadow, **sizes, border widths, timing, layering (z-index) or opacity** in component or project code (D-99). If a value isn't a token, it isn't allowed. Use a token by meaning, not by value (a 20px text line is `--tm-font-lineheight-sm`, not an icon size). The guard `python3 design-system/scripts/check_tokens.py` enforces this after every CSS edit and at every commit. Allowed exceptions carry a same-line `/* raw-ok: <reason> */` marker: geometry (`50%` centring, `100%`, `100vh`, `rotate(360deg)`, `line-height: 1`), optical nudges of 1–3px, the 31ch text measure, the hidden OTP input's 16px (stops iPhone zoom), reduced-motion `0.01ms`, `@media` widths, and prototype-only drawings (the drawn keyboard). Not scanned: `app/shell/`, `app/review/`, the mock Rx paper, `ui-screens/` reference files and the `[DEPRECATED]` legacy `.tm-otp` block.
2. **Semantic tokens only.** Use `--tm-content-*`, `--tm-surface-*`, `--tm-border-*`, `--tm-feedback-*`, `--tm-space-*`, `--tm-radius-*`. Never use `--tm-core-*` (the raw palette) in a project.
3. **One font:** Plus Jakarta Sans (comes with `truemeds.css`). No system-font stacks, no second typeface.
4. **One icon set:** Tabler outline via `icons.js`. Icons are monochrome and inherit text colour (default `--tm-content-secondary` or `--tm-content-primary`). **No emoji in UI.** No illustrated, multicolour or 3D icons (no shading, gradients or rendered depth; a one-colour line drawing of an object at an angle, like the `tablet` glyph, is fine). Glyphs Tabler lacks are drawn on its grid in `scripts/build-icons.mjs`, marked [PROPOSED]. Product images are real photos (`.tm-thumb`), never illustrations.
5. **Colour means state, never decoration.**
   - Brand blue (`--tm-content-brand`, `--tm-surface-brand-*`) = the main action and selection.
   - Green (`success`) = done / saved. Amber (`warning`) = needs attention. Red (`error`) = failed / destructive.
   - Everything else is neutral grey and white.
6. **One primary button per context.** Other actions use the button roles in §9.1: secondary → quiet (and destructive where something is removed or closed for good).
7. **Use what exists.** Need something new? Check `preview.html` and SALT first. If it truly isn't there, add it to `src/components.css` marked `[PROPOSED]` (built from tokens only) — never inside a project.
8. **Logo: LOCKED. Use the official files in `design-system/logo/`; never redraw, recolour, stretch, crop or hotlink them.** `truemeds-logo.svg` is the full logo (icon + wordmark, 110x26 viewBox, render at 130x31 in headers) and is the primary logo; Product-specific lockups (for example the Doctor app's "truemeds for doctors") are NOT design-system files: they live in their own project (`projects/<project>/brand/`), must embed `truemeds-logo.svg` unchanged, and carry their own lock check. `truemeds-icon.svg` is the icon-only mark (70x70, shape from the Truemeds-LOGO Figma file, https://www.figma.com/design/nD1pPa1SMzuZKnJIZxCdKa/Truemeds-LOGO) for favicons, avatars and tight spaces. **Colours are fixed: logo blue `#1B69DE` and logo green `#22B573`, in every logo file.** (The Figma file's older blue `#0071BC` is not used.) These are logo colours only; UI colour still comes from tokens (`--tm-content-brand` is blue-600 `#1D5DCF`, see `beyond-salt.md`). Reference with `<img src="…/design-system/logo/<file>.svg" alt="Truemeds">`. Lock: `logo/logo.lock.json` holds each file's sha256; `python3 design-system/scripts/check_logo.py` must pass before any commit that touches `logo/`. Changing a logo needs explicit approval from Apurva / the design team, then `check_logo.py --update`.

## 3. Choosing components

| Need | Use |
|---|---|
| The one main action | `.tm-btn.tm-btn--primary` (`--block` for full width on mobile) |
| Secondary action | `.tm-btn--secondary` (white, grey border, brand text, subtle shadow — as SALT) — §9.1 |
| Leave / cancel / dismiss | `.tm-btn--quiet` (grey text, no border) — §9.1. Tertiary, ghost and link-styled buttons are retired into Quiet. |
| Link inside a sentence | `.tm-btn--link` / plain link, brand colour |
| Destructive (remove or close for good) | `.tm-btn--destructive` (red border and text, never solid) — §9.1 |
| End a live call | `.tm-btn--call-end` (solid red) — only this use — §9.1 |
| Status label (Pending, Prescribed…) | `.tm-tag` + `--info / --success / --warning / --critical / --dark` |
| Filter or pick-one options | `.tm-chip` with `aria-pressed` |
| Text entry | `.tm-field` (label, control, helper; `--error / --success / --disabled`) |
| Grouped content | `.tm-card` (default shadow) or `--flat` / `--tint` |
| Item lists (medicines, orders) | `.tm-row` with `.tm-thumb` |
| Inline message | `.tm-notice` (`--warning`, `--error`) |
| Brief confirmation with nowhere else to show it | `.tm-toast` — dark, one line (two at most), above the bottom bar — §9.5 |
| Outcome of a task (e.g. case completed) | Status card — §9.3 |
| Mobile choice / detail panel | `.tm-sheet` over `.tm-overlay`, one template — §9.4 |
| A long wait that is not an action (calling, getting a result, checking) | `.tm-status-line` — plain text + spinner, no button shape (D-74). Busy button only for short waits right after a tap |
| A question above two answers | `.tm-notice--question` — plain centred text, no box (D-62) |
| Mobile sticky action | `.tm-actionbar` — white, 16px padding on all four sides (+ safe area), hairline top edge + upward shadow so it separates from white cards (D-62, D-67). **Every pinned main action sits in it** (Round 4, 2026-11-02): case page, Prescribe, Home, faster sign-in offer, returning unlock. The content above the bar scrolls. Sign-in and OTP keep their main button inline under the fields (§8.4), so they have no bar |
| A result notice inside a bar | `.tm-actionbar > .tm-notice` — edge-to-edge band on the bar's top edge, 1px bottom edge in the tone colour (§9.5, Round 4 item 3) |

Button sizes: `--lg` 56px for every full-width action button in a group (bar, sheet, form), default 48px for compact inline buttons. `--sm` 40px and `--xs` 32px are **not used for anything tappable on mobile** (below the 48px minimum, §8.6). Details in §9.1.

## 4. Mobile vs web / internal tools

SALT is built for the app. Use it as-is for mobile screens.

For **portals, desktop and internal tools**, use the same tokens and components plus:

- Web headings: `.tm-text-h1-web` (36/48), `.tm-text-h2-web` (32/40), `.tm-text-h3-web` (20/28) — these are in SALT.
- The **[PROPOSED] internal-tools layer** in `truemeds.css`: `.tm-page`, `.tm-grid`, `.tm-stack`, `.tm-sidenav`, `.tm-table`, `.tm-stat`. These are not in SALT yet; they are built from SALT tokens and pending design-team review.
- Internal tools are **denser and calmer** than the consumer app: body `md`/`sm` text, `.tm-card--flat` over shadows for dense layouts, tags instead of coloured backgrounds, no promotional elements (offer banners, savings strips, illustrations).

## 5. Design review checklist

Run before calling any UI task done. Every answer must be "yes".

- [ ] Only `truemeds.css` tokens/components — no hex, no raw values for colour/spacing/radius/shadow/size/border width/timing/layering/opacity (`check_tokens.py` passes)?
- [ ] Would the native app need a name for this value? If yes, it's a token.
- [ ] Plus Jakarta Sans only?
- [ ] All icons from `icons.js`, monochrome? Zero emoji?
- [ ] Colour used only for state (brand = action/selection, green/amber/red = status)?
- [ ] Exactly one primary button visible per context?
- [ ] Status shown with `.tm-tag`, not custom pills?
- [ ] No cards nested inside cards?
- [ ] Anything new marked `[PROPOSED]` in the design system, not invented in the project?
- [ ] Checked against `preview.html` side by side?
- [ ] Four text levels only, from §8.1?
- [ ] One side margin and only the three gaps from §8.3?
- [ ] Main button placed per §8.4 (inline on typing screens, pinned otherwise)?
- [ ] Small phone (360×640): nothing the doctor needs is hidden without a scroll cue, and the pinned bar never covers the last content (§8.14)?
- [ ] All text passes AA contrast on its actual background (§8.7)?
- [ ] Buttons use the four roles and one height per group (§9.1)? Every tap target at least 48px (§8.6)?
- [ ] Chips wrap instead of squeezing; grids use one chip size per screen (§9.2)?
- [ ] Every sheet follows the one template (§9.4)? Toasts only where nothing on screen can show the result (§9.5)?
- [ ] Every state in §9.6 that applies is designed and rendered (loading, empty, failed, offline, busy, outcome, disabled, read-only, long content)?
- [ ] Sentence case, formats and accessibility per §9.7–9.8?

## 6. Known gaps (open with design team)

- SALT has two generations of variables. This folder uses the new set (`Colour/…`): brand surfaces blue-500 `#266CE1`, brand **text** blue-600 `#1D5DCF` (Truemeds override for AA, `beyond-salt.md`). Some SALT components still reference the older `tm_semantic_*` set (brand `#1B69DE`, which truemeds.in also uses). Design team is aware; a side-by-side check against the Figma library is pending — do not claim full SALT parity until then.
- SALT's Font page lists "SF Pro Display" as the typeface; variables, components and truemeds.in all use Plus Jakarta Sans. We use Plus Jakarta Sans.
- "Heading XL" on the Font page is 32px on a 28px line height — looks like a typo, so it is left out.
- No web/desktop library yet; the internal-tools layer above fills the gap until one exists.

**Backlog — not in the system yet (2026-10-15):**
- **Data table behaviour** for portals: sorting, filters, pagination, row selection and actions, loading / empty / error, long values, narrow layouts, keyboard and screen-reader behaviour.
- **Workflow patterns** (prescription review, substitute comparison, payment retry, refund timeline, hand-off / escalation): built first in the product project that needs them; moved here only when a second product needs the same pattern.
- **Deprecated classes** `.tm-btn--tertiary`, `.tm-btn--ghost` (aliases of quiet): remove once every project has migrated to the §9.1 roles.

## 7. Phone-frame prototypes (layout rule — do not re-litigate)

Mobile-first prototypes are previewed on desktop as a **phone frame at the real phone shape (390 × 844, about 19.5:9)**, never as a stretched page, a narrow column glued to the window, or a dialog layout. *(Changed 2026-11-09, Apurva, doctor portal D-97: was 9:16, which is wider and shorter than today's phones and than the approved pictures.)*

1. **Below 768px** the app *is* the screen: the window scrolls and overlays are viewport-fixed.
2. **At 768px and up** the app sits in a centred phone frame at 390 : 844: `height: clamp(640px, 100vh - 48px, 844px)`, `width: height × 390/844`, so it is exactly 390 × 844 when the window allows and scales down evenly when it doesn't. Rounded border, `overflow: hidden`, `transform: translateZ(0)`.
3. **One scroll area** inside the frame (the content region). The header is pinned above it. The page behind never scrolls because of the frame, and no side panel may be a scroll container.
4. **Overlays live inside the frame.** Bottom sheets, full-screen viewers, toasts and snackbars are DOM children of the frame (the transform makes `position: fixed` anchor to it). Bottom sheets keep the mobile bottom-sheet behaviour at every width; they are never turned into centred dialogs on desktop.
5. **Demo/dev panels** float beside the frame (absolutely positioned), **top-aligned with the frame's top edge**, in **one column on the right** of the frame. They never change its size or centring.
6. Desktop overrides go in one block at the END of the stylesheet so they beat the mobile rules.
7. Check before every commit that touches layout: `python3 projects/<project>/docs/layout_check.py` must say ALL PASS (frame 390 : 844, panels top-aligned, wheel scroll works, sheet at frame bottom, Rx viewer fills frame, no page errors).

## 8. Mobile screen layout  [ADDED 2026-10-14 · layout v2 · D-42–D-45]

1. **Type scale — four levels per screen.**

   | Level | Use | Style |
   |---|---|---|
   | L1 | Screen title | `.tm-text-title-lg` 32/40 semibold |
   | L2 | Key content (values, names, the thing acted on) | `.tm-text-body-lg` 16/24 (or `-strong` where emphasis matters) |
   | L3 | Supporting text (descriptions, helper, status lines) | `.tm-text-body-md` 14/20, `--tm-content-secondary` |
   | L4 | Fine print (consent, legal) | `.tm-text-body-sm` 12/16, `--tm-content-secondary` |

   Only the screen title is large; buttons keep their design-system style. Don't introduce in-between sizes.
   **Small sizes:** 9–11px text tokens are never used in apps. 12px only for L4 fine print and labels nobody acts on. A status tag is 14 (`.tm-tag--md`) [RECOMMENDED 2026-11-25, D-111]. Anything the user needs to act on (clinical details, amounts, status, errors) is 14px or larger.
   The type scale applies to screen text. Component internals (OTP digits, button labels, keyboard) keep their component specs.
2. **Side margin:** `--tm-space-page` (**16**, the design team's standard — changed from 24 on 2026-10-26, D-67) on every mobile screen, including the header, sheets and the action bar. Every block — fields, notices, cards, code boxes, buttons — shares the same left and right edges.
3. **Spacing is measured on what the eye sees — three gaps only (D-108, 2026-11-11; replaces the box-gap rule).**
   Measure between **visible edges**, never between layout boxes:
   - **Text:** the ink of the letters, from the top of the capitals to the bottom of the descenders, not the line box.
   - **Filled or bordered shapes** (buttons, fields, notice boxes, cards, code boxes, tiles): their painted edge.
   - **Icons and pictures:** their painted bounds.

   Tap areas and reserved message lines add **no** visible space: a 48 hit area around a link, or an empty line kept for a later message, never pushes the next thing away by itself.

   | Gap | Token | Use |
   |---|---|---|
   | **8** | `--tm-space-sm` | **Joins parts of one thing:** label ↔ field, field ↔ its helper, a legal line ↔ the button it describes, a picture tile ↔ its caption. |
   | **16** | `--tm-space-lg` | **Separates items inside one group:** chips, points, rows, cards stacked one above another (the same gap everywhere cards stack: case page, Prescribe, Profile; B-04, B-05, A-13). |
   | **32** | `--tm-space-2xl` | **Separates different things:** a field group, an error or notice box, a link line, a button, a hero tile and the content under it. |

   **Notices:**
   - A message about **one field** sits 16 under that field and 32 above the next thing.
   - A message about **the whole screen** (locked, unavailable) sits at the top of its content, or under the thing it blocks, then 32 to the next thing.
   - A notice **inside the pinned bar** keeps the bar's own spec: 16 above its button (§9.5).

   **Component anatomy keeps its own listed values** (they are part of the component, not screen spacing): OTP boxes 8 apart (L1), chip grid 8 / 8, wheel column heads 4, value label → value 4, sheet content → actions 24, the pinned bar's notice → button 16 and caption → button 8.

   Spare vertical space goes between the content and a pinned button, never inside a group.

   **Check:** `design-system/scripts/check-visible-gaps.mjs` measures visible gaps on every screen and state; a gap that is not 8, 16, 32 (±2 px for font rounding) or listed anatomy fails, and a failing check stops the build. Screen values: "Entry and home screens" below.
4. **Main button placement:**
   - **Screens with text entry:** the primary button sits inline directly under the content, so it stays visible above the keyboard without moving.
   - **Screens without text entry:** the primary button is pinned to the bottom with the safe-area inset; a secondary/quiet action sits below it.
   - **Pinned bar (Round 4, 2026-11-02):** every pinned main action — case page, Prescribe, Home, faster sign-in offer, returning unlock — sits in `.tm-actionbar` (§3). The content above it scrolls; the bar never covers the last content at the end of the scroll (§8.14). Toasts sit above the bar.
5. **Header types** (each product decides which screens use which):
   - **Home-base header:** product logo/lockup left, icon actions right.
   - **Task header:** Back + screen title, no logo. **Back only where there is a previous screen** to return to; screens that open a journey (e.g. a launch screen, a post-sign-in offer) have none. Two sizes:
     - **Hero** — tall tinted band, title `.tm-text-title-lg` 32/40. For short step screens with little content.
     - **Compact** — short sticky tinted band, title `.tm-text-h1` 20/28, meta lines under it. For dense work screens. Never changes height while scrolling. When Back is hidden, the title and meta move to the left margin. Long titles wrap to at most two lines; the height is set per screen, never while scrolling.  [ENHANCED 2026-10-15]
   - **Edit screen header** [ADDED 2026-10-15] — for a full-screen editor opened over a page (e.g. Prescribe). White bar: ✕ on the left (closes; asks before discarding unsaved changes), title 20/28 with an optional one-line subtitle, at most one action on the right (destructive outline if it removes something). A pinned summary band may sit directly under it.
   - **Viewer header** [ADDED 2026-10-15] — for full-screen viewers (e.g. a prescription image). Dark bar: ✕, title, tools (zoom, rotate, fit) using `.tm-btn--on-dark`. The title never overlaps the tools; it truncates first. On a phone the tools may take a second row, 8 (visible) under the title row; the ✕ keeps its whole 48 target [RECOMMENDED 2026-11-25, D-111].
   - **Header edge (B-07, Round 5, Apurva 2026-11-02; Round 6 reading):** in the compact task header, the edit header and the viewer header, the Back / ✕ button is a 48px target whose 20px glyph starts on the 16px page margin (the target overhangs 14px to the left; glyph centre 26px from the edge), and the title starts 54px from the edge on every header type alike. The sheet ✕ uses the same edge (§9.4).
6. **Tap targets:** **48px minimum** for everything tappable that is not a link inside a sentence: icon buttons (✕, ?, Back, zoom), buttons, chips, rows, toggles, standalone links. Enlarge the hit area, not the text. Meets Android (48dp) and iOS (44pt); WCAG 2.5.8's floor is 24px. Links inside a sentence follow WCAG 2.5.8's inline exception.  [CHANGED 2026-10-15, was 44]
7. **Contrast:** all text meets WCAG AA (4.5:1; 3:1 for 24px+ or 18.66px+ bold) on the surface it sits on, including tinted bands and notices. Blue means "tap me" (§2.5): links are always `--tm-content-brand`, never grey-and-underlined. Disabled controls are exempt from the contrast rule (WCAG 1.4.3) and keep the design-system disabled style.
8. **Loading primary:** brand-blue fill, white label and white spinner (`.tm-btn--busy` with `.tm-spinner`) on every screen. Never grey, pale or disabled-looking.
9. **Keyboard clearance:** keep at least 16px between the inline main button and an open keyboard. If the content does not fit, the content scrolls.
10. **Titles:** no full stop at the end of a screen title. Titles wrap balanced (L8).
11. **Decorative icons** (bullets, list markers) are neutral (`--tm-content-secondary`); brand blue is for actions and selection only (§2.5). An icon tile used as a screen's hero may stay brand-tinted.
12. **Value display:** a large status value (e.g. time remaining) is a component, not screen text: 32/40 semibold, fixed-width digits (L9). Like OTP digits, it sits outside the four-level type scale.
13. **Logo lockup size and place (A-07, 2026-11-02).** Every home-base screen with the "truemeds for doctors" lockup (`brand/truemeds-for-doctors.svg`, project level, §2.8) draws it **166px wide** (height follows the 220×54 artwork), **16px from the top** (of the safe area), and the logo → title gap is **16** (`--tm-space-lg`) on every screen with the logo (L6, D-107; the band spec is in "Entry and home screens" below). 166 is the largest width that fits Home at 360 wide with 16 to the first header icon: 360 − 2×16 − (3 × 48 + 2 × 8 − 14 for the actions' 14px overhang) − 16 = 166. Nothing else sets the lockup size.
14. **Small phones (Round 4, 2026-11-02).** At **360 × 640** every state of a screen is checked: nothing the doctor needs is hidden without a scroll cue (a visible edge of the next item, or a scroll area), and a pinned bar never covers the last content when the content is scrolled to its end. The check runs as a permanent guard in `ui-screens/feedback/check-locked-specs.py` (small-phone pass, every state, Round 4 item 10; `docs/layout_check.py` covers the old prototype only). Prescribe, the case page, Home, the offer and the unlock must pass it before a screen is approved.

### Entry and home screens  [ADDED 2026-11-11 · D-107, D-108]

The band is for these five screens only: the task, edit and viewer headers follow §8.5. The calling-flow page is an internal desktop diagram: §4 applies, not §8 [RECOMMENDED 2026-11-25, D-111].

Sign-in, OTP, faster sign-in offer, returning unlock and Home share **one band** and **one screen standard** below it. Build the band once as a shared block; screens never restyle it. Spacing values below are **visible gaps** (§8.3) unless marked "box".

**The band (D-107)** — layout values, measured as boxes:

| Part | Value | Token |
|---|---|---|
| Band surface | Full-width light blue | `--tm-surface-brand-subtle` |
| Band padding | Top 16 from the safe area · sides 16 · bottom 32 | `--tm-space-lg` · `--tm-space-page` · `--tm-space-2xl` |
| Logo lockup | 166 wide, left (§8.13). The header row is the logo's height; nothing in it adds height. | `--tm-logo-lockup-width` |
| Logo → title | **16** (L6) | `--tm-space-lg` |
| Title | L1 32/40 semibold, primary, one line, balanced (L8) | `.tm-text-title-lg`, `--tm-content-primary` |
| Title → subtitle | 8 | `--tm-space-sm` |
| Subtitle | L3 14/20, secondary, one line; nothing inside it may grow its 20 line box | `.tm-text-body-md`, `--tm-content-secondary` |
| Subtitle → panel | 32 | `--tm-space-2xl` |
| Panel | Top corners 24, top padding 32, sides 16, white | `--tm-radius-2xl` · `--tm-space-2xl` · `--tm-space-page` · `--tm-surface-primary` |

- **Result:** the panel top lands at 173 on every screen at 390 × 844 and 360 × 640. It follows from the content flow; never hard-code it.
- **Copy check:** every fixed title and subtitle fits one line at 360 wide (≤ 328 px). Never `nowrap` or clip: enlarged text and long content wrap (WCAG 1.4.4).
- **Allowed variants, and no others:**
  1. **Home header actions** (bell, help, profile): 48 targets, last glyph 16 from the edge (B-07). They never add height.
  2. **A title carrying a name** ("Hello, Dr. {name}") may wrap to two balanced lines. The band grows by one line. Never truncate or shrink the name.
  3. **OTP subtitle:** the number in primary medium and "Change" as an inline link (`.tm-link`, §9.1). The link's 48 hit area adds no height.
  4. **State and device wording** may change. The spacing doesn't.
- **Notices, busy buttons and keyboards stay in the panel.** The band never changes with state.

**Below the band — the screen standard (D-108; screens audit §1 with visible values):**

| Part | Spec | Token / source |
|---|---|---|
| Panel | Content starts **32** below the panel top. Side margins 16. | `--tm-space-2xl`, `--tm-space-page` |
| Group label | 16/24 semibold, **8** to its control. An optional helper (14/20 grey) sits right-aligned on the same line. | `--tm-space-sm` |
| Field | Label 14/20 semibold → **8** → control → **8** → helper or error, 14/20, one slot (L4, L7). Field + helper → **32** → the next thing (sign-in: → Send OTP). | `.tm-field`, `--tm-space-sm`, `--tm-space-2xl` |
| Field message (no bar) | "Couldn't send the OTP." and similar: **16** under the field, **32** above the next thing (sign-in: Send OTP). | `.tm-notice`, `--tm-space-lg`, `--tm-space-2xl` |
| OTP code | 56 boxes 8 apart (L1). Boxes (+ the reserved message line) → **32** → "Didn't receive it? Resend" → **32** → legal line → **8** → Verify. Locked / expired-and-limited: boxes → **16** → notice → **32** → Verify. | D-44, D-108 |
| Whole-screen notice | At the top of its content, or under the thing it blocks (locked, unavailable), then **32** to the next thing. | §9.5 |
| Inline primary (typing screens) | **32** below the group above it. **8** under a legal line that describes it. Kept visible above the keyboard by scrolling, 16 clear (§8.9). | §8.4 |
| Pinned bar | Padding 16 + safe area. Buttons 56/18, primary → quiet, 8 apart (box). Bar notice: full-width band, centred, 16 above its button. Caption line ("Available until 7:45 PM"): L3 centred, 8 above its button. The content scrolls, with ≥ 16 clear at the end. | `.tm-actionbar`, §9.5 |
| Hero tile | 64 tile, radius lg, brand-subtle, 32 glyph, centred, at panel top + 32. Then **32** to the content under it (offer: → points). Unlock: tile → **8** → caption (a tile and its caption join; D-108 corrected 2026-11-11). | `--tm-icon-tile-size` |
| Points | Neutral 24 icon · 12 · title 16/24 **semibold** · line 14/20 grey; title → line 8; **16** between points. | §8.11 |
| Card rows | One `tm-card`. Rows: padding 16, a hairline between rows. Grey icon · label 16/24 regular · value L9. Cards stacked 16 apart. | `.tm-card`, L9 |
| Links | Brand colour. Semibold when the link is the line's action (Change, Resend code, Sign up), as `.tm-link` with a 48 hit area that adds no height. Regular inside legal text (`.tm-link--in-sentence`). Visible focus. | §8.6, §9.1 |
| Fine print | L4 12/16 only for the OTP legal consent. Nothing else the doctor reads or taps is under 14. | §8.1 |
| Sheet | Header: title 20/28 + ✕ 48, **subtitle 8 under the title inside the header** (D-109). Header → content 16; content → actions 24; actions 8 apart; 24 + safe area at the bottom. A result notice sits inside the pinned actions, 16 above its button. | §9.4 |
| Duration picker | One block on setup and in the add-time sheet. "Quick picks" (6 chips, 3 columns, 8 / 8) → **32** → "Custom" → column heads 4 (box) → wheel of 3 × 48 rows. No range text (D-106). | D-40, D-106 |
| Type | Four levels + L9. One weight per role: 16/24 emphasis is always semibold (600); medium is not used below the band. | §8.1 |
| Words | **OTP** for the SMS code outside the OTP screen; **code** only on the OTP screen. **Faster sign-in** for the feature. **Availability** for the window, **time** for its length, **case** for the work, **get** for new cases (D-109). | — |

**Check:** `design-system/scripts/check-visible-gaps.mjs` (§8.3) runs on every in-scope screen and state at 390 × 844 and 360 × 640. A project's config maps its own classes onto the roles above (label, field, helper, notice, legal, link line, tile, caption, group label).

### Locked specs (D-46, D-47) — set once in the design system, never per screen

These are fixed. A change needs Apurva's approval and an update to D-46. `ui-screens/feedback/check-locked-specs.py` fails the build if any of them is violated.

| ID | Spec |
|---|---|
| L1 | OTP code boxes (`.tm-otp-slots`): square 56×56 slots, 24px digits, one tight centred group, gap 8 (`--tm-space-sm`). Never stretched, never 16px digits. |
| L2 | Loading primary buttons: brand-blue fill, white label, white spinner, on every screen (sign-in "Sending OTP", OTP "Verifying", any future loading primary). |
| L3 | OTP keyboard stays open during "Verifying" (D-44). Only locked and expired-and-resend-limited close it. |
| L4 | Field helper and field error text: 14/20 (`.tm-field__helper`). |
| L5 | Notice text (`.tm-notice`): 14/20. |
| L6 | Logo → title: **16** (`--tm-space-lg`) on every screen with the logo (sign-in, OTP, faster sign-in offer, returning unlock, Home). D-107, 2026-11-11; was "sign-in 48, home-base hero gap" (D-46). |
| L7 | Field helper/error text aligns with its field: left under full-width fields, centred under the centred OTP code boxes (D-47). |
| L8 | Screen titles wrap balanced — never a single word alone on the last line (D-47). |
| L9 | Value display (e.g. Home time remaining): 32/40 semibold, fixed-width digits (D-47). |

## 9. Components and states  [ADDED 2026-10-15 · design-system review · checked against Material 3, Apple HIG, WCAG 2.2]

Set once in the design system; a project never restyles them. Where `src/components.css` does not yet match a rule below, the rule wins and the component is updated centrally (tracked in `beyond-salt.md`).

### 9.1 Buttons
| Role | Look | Use for |
|---|---|---|
| **Primary** | Solid brand blue, white label | The one action that moves the flow forward. One per screen or sheet. |
| **Secondary** | White, grey border (`--tm-border-default`), brand label, subtle shadow (`--tm-shadow-button-secondary`) — as SALT | A real alternative action, less likely than the primary. |
| **Quiet** | Grey text, no border | Leave, cancel, dismiss, "not now", "back to …". |
| **Destructive** | White, red border and label — never solid | Removes or closes something for good (disable, mark unavailable). Never the primary role (Apple HIG). |
| **Call end** (special) | Solid red, white label | Only for ending a live call (the phone convention). Nothing else uses it. |

- **One height per group** — differ by style, not size (Apple HIG). Full-width action buttons in a pinned bar, sheet or form: **56px, 18 semibold**, whatever their role. Compact inline buttons (e.g. "View Rx" in a content row): **48px, 16 semibold**.
- **Icons on buttons (2026-10-24):** primary and secondary buttons carry an icon only when it helps the user recognise the action at a glance — calling, scheduling, viewing, skipping, direction (→ next). No icon when the label must be read: confirming, finalising, releasing, and answers to a question. Quiet buttons never have icons. One icon per button, from `icons.js`, before the label (direction arrows after). **Scope:** labelled buttons only — header icons, the close ×, status and notice icons are not buttons and are not covered; adding time ("Add time" with a plus) counts as scheduling.
- **Order, top to bottom:** primary → secondary → quiet. Two secondaries may sit side by side (equal width, label fits on one line at 360px wide with room to spare; otherwise shorten the label or stack). (D-54) **Stacking at run time (2026-12-01, DS10):** button labels never wrap or shrink. If either label of a side-by-side pair doesn't fit on one line (larger text size, a wider font), both buttons stack, each full width, in the same order (the left one on top), 8 apart (`--tm-space-sm`).
- **Icons in buttons:** only when they add meaning (e.g. a phone on "Call patient"). On a side-by-side pair, **both buttons or neither** carry an icon (D-54).
- **Labels:** verb first, sentence case, no full stop, never "Click" / "Tap".
- **States:** pressed; disabled (design-system disabled style, exempt from contrast); busy (L2). **Pressed fills (2026-12-01, DS2):** primary `--tm-surface-interactive-pressed`; secondary: border `--tm-border-selected`; quiet: fill `--tm-surface-secondary`, text `--tm-content-primary`; destructive: fill `--tm-feedback-error-surface`; on-dark: fill `--tm-surface-brand-strong`; call end: darker by `--tm-pressed-dim`. **Disabled (DS8):** destructive takes the general disabled style (no red border); an on-dark button (viewer bar) has no fill and its icon in `--tm-content-inverse` at `--tm-opacity-disabled`. Only primary buttons go busy (DS7). Busy spinner → label gap is 8 on every busy button (A-08, 2026-11-02). A quiet action in progress shows text only ("Ending…"), no spinner. **Busy labels always end with "…"** ("Verifying…", "Sending OTP…") (D-54).
- Links inside a sentence stay links (brand colour), not buttons.
- **Inline link `.tm-link` (2026-11-11, D-107 / D-108):** a link that is the action of a line of text ("Change", "Sign up", "Resend code"). It is brand colour and semibold, with a 48-tall hit area from a centred `::after` that adds **no** line height, and a visible focus ring. Use it on `<a>` or `<button>`. Inside a sentence (legal text), add `.tm-link--in-sentence`: regular weight and no enlarged hit area (§8.6 inline exception).
- **Button icon size steps with the button size** (Apurva, 2026-11-02; replaces the D-81 F27 pair-only rule): **56px action buttons (18px label) → 20px icon; 48px compact buttons (16px label) → 16px icon.** Icons stay on the icon scale (16 / 20 / 24) — like type and spacing, each size is a step on a fixed scale, never an in-between value; the icon is one step at or just above its label (as in Carbon, Atlassian and Fluent). **Icon-only buttons** (Back, Help, notifications, Profile, close ×, viewer controls) are not labelled buttons and keep a **20px** icon. Set centrally in `components.css` by button size (`.tm-btn--lg` → 20, compact → 16, `.tm-btn--icon` → 20), overriding any size in the markup; screens never size button icons. SALT's code copy states no per-button icon size; this is a Truemeds addition (`beyond-salt.md`).

### 9.2 Chips and choice grids
- **Free-flowing chips** (e.g. frequency, food timing, date): fixed padding and font, width hugs the label, **wrap to the next row** when they don't fit. Never squeeze, clip or shrink text.
- **Grid chips** (e.g. dose per time of day, extra doses, time slots): equal-width columns on a 4-column grid. **Every grid on one screen uses the same chip size**; a row with fewer options leaves cells empty (left-aligned) instead of stretching. **A grid starts at its label's left edge**; only a grid with row labels (M / A / N) sits after the label column (D-54). **One chip size per screen:** grids without row labels use the same column width as the M / A / N grid and leave the extra space on the right. Grid chips have 8px side padding — the column sets the size. **Words are free chips, numbers are grid chips:** units (Days / Weeks / Months / Ongoing), frequencies and food timing wrap as free chips; doses, counts and time slots sit in grids (D-54).
- Long labels (callback times, "10:00 AM") use 3 columns: listed anatomy [RECOMMENDED 2026-11-25, D-111].
- Selected = brand tint + brand border (`aria-pressed`). 48px minimum height. Pressed (not selected): fill `--tm-surface-secondary`; a selected chip keeps its look (2026-12-01, DS2).
- **Toggle disabled (2026-12-01, DS5):** the whole toggle at `--tm-opacity-disabled` (e.g. while the change saves). The knob slides and the track colour fades over `--tm-duration-fast` with `--tm-easing-standard`.

### 9.3 Lists, tags and cards
- **Rows:** thumb · title · meta · trailing. A **chevron** only when the row opens something. **Row with a status:** title on line 1 (full width); line 2 = one short fact on the left (14/20 semibold, e.g. "Qty 30") and the status tag on the right (`.tm-row__line`, D-54). Details that belong to an edit screen (dose, duration) are not repeated in the row. **Read-only rows** (e.g. a closed task): muted text, no chevron, not tappable, still readable.
- **Status tags:** colour by meaning — done = success, needs action = warning, removed / inactive = neutral, failed = critical. **Reserve the tag width** so the row text never re-wraps when the status changes. Tag text meets AA.
- **Cards:** one level only, never a card inside a card.
- **Status card** (outcome of a task): icon + title (optional one line under it), stays on screen. Not a toast. **Tinted by outcome** (decided D-62, 2026-10-25): `--success` (confirmed, transferred, forwarded — success tint, tick), `--neutral` (pending or no outcome — grey tint, clock / phone-off / info icon), `--warning` (completed with a problem the user must act on — amber tint, warning icon). A plain white status card is not used: the outcome must not look like another content card. **Edge, not shadow** (2026-10-25, option C5): every tone has a 1px edge in its colour (success green-300, neutral grey-200, warning amber-700) and no drop shadow, so it reads as a result, not as a tappable card. Neutral keeps the grey-100 fill.
- **Empty state:** `.tm-empty`.

### 9.4 Bottom sheets — one template
| Part | Rule |
|---|---|
| Background | Page dimmed behind the sheet (`.tm-overlay`). |
| Top | Rounded top corners; **no drag handle** (the ✕ is always there). |
| Header | Title 20/28 semibold, left · ✕ right (48px target, glyph on the 16 margin — the same as the compact task header, B-07) · **no divider**. Optional subtitle (L3) **8 under the title, inside the header** (D-109, 2026-11-11): wrap title and subtitle in `.tm-sheet__heading`. The title line stays centred on the ✕. |
| Spacing | 16px side margins (`--tm-space-page`, same as screens) · 16px header → content · 24px + safe area at the bottom. |
| Content | Fields, chips, or **option rows** (one shared style for reason lists: title + one-line description, full width, 48px+; tapping applies; pressed fill `--tm-surface-secondary`, 2026-12-01, DS26; an option is never disabled). Labels inside a sheet ("Select reason", "Date", "Time") use `.tm-sheet__label` — one style, 8 above the field (B-14, 2026-11-02). |
| Actions | §9.1 order and size (56px, full width). **Pinned (Round 6, 2026-11-02):** the actions are the sheet's last part and stay on screen when the content is taller than the space — the content scrolls between the pinned header and the pinned actions. The hairline and soft upward shadow show only while content scrolls under them (`design-system/src/sheet-scroll.js` sets `.is-stuck`; screens with sheets load it). Sheet buttons stay fully visible and tappable at 390×844 and 360×640. Reason lists need no button. **Confirmation sheet** ("Leave this case?", "Discard changes?"): the action the sheet asks about on top — red outline if it can't easily be undone, primary otherwise — and the "stay" option as quiet text below. A sheet offering two real actions (e.g. Retry call / Mark as unavailable) is a choice, not a confirmation (D-54). |
| Closing | ✕, tap outside or swipe down = cancel — **except while an action is in progress**. Unsaved input asks before closing. (The doctor app's first release closes with ✕, tap outside and the phone's Back, no swipe-down yet: open item, Design.) **Focus after closing (2026-12-01, DS31):** back to the control that opened the sheet; if that control is gone, to the screen title. |
| Size | Up to 85% of the screen height; the content scrolls, header and actions stay pinned. Max width 640px on desktop. |
| Over the bar | **A sheet always covers the pinned action bar of the screen behind it (Round 6, 2026-11-02).** The scrim and the sheet sit above the bar in every state: no part of the bar shows or takes a tap while a sheet is open. |
- **Quiet text for "stay" (D-81 F11):** the option that keeps things as they are ("Stay signed in", "Keep available") is quiet text (`tm-btn--quiet`), never a secondary button.

### 9.5 Feedback
| Surface | Rule |
|---|---|
| **Field error** | Under the field (L4, L7). |
| **Notice** | Neutral / warning / error (L5); stays until the cause is gone. **Warning** when something blocks the main action or runs on a timer (offline, locks, near expiry); **error** when an action failed; **neutral** only for side information (D-54). Text wraps balanced (A-22). **Placement (A-19, Round 4 item 2, 2026-11-02):** a notice that is the **result of an action** sits next to the control that did it — on a screen with a pinned bar, inside the bar above its button, in the band style of §3 (Home "ending soon", setup / add / request failures, the offer's "Couldn't turn on…", the case and calling bar notices); on a screen without a bar, 16 below the field it came from (D-98; D-108 replaced A-14's 8 below the button). A notice about **the bar's own action** — the result of the last tap, or why its button is disabled now (offline, "No cases right now") — is also in the bar. A notice about the **screen's general situation** (unlock "isn't available", Home idle-expired, manually ended, expired-pending, stop-pending) stays at the top of the panel, not tied to a button (lane-request 7, Round 4). **Alignment (D-86, 2026-11-03):** the band inside the bar is centred (icon and text as a group, wrapped lines centred, balanced breaks kept); every other notice (top of page, inside sheets, in content) stays left-aligned. |
| **Status card** | The outcome of a task (§9.3). |
| **Toast** | **Dark** (inverse surface — the platform standard), **14/20**, 12px × 16px padding, medium radius, one line (two at most), width up to the screen minus margins. Just above the bottom bar (on a screen with a pinned bar, `--tm-toast-offset` = bar height + 16, Round 4), **one at a time**, **10 seconds** (`--tm-duration-toast`, 2026-12-01), fades in and out (`--tm-duration-medium`, `--tm-easing-standard`), polite screen-reader announcement, never takes focus. **Only when the result has no place on the screen**; otherwise show it where it happens. |
| **Loading** | Busy primary (L2). |
| **Rule** | One message per cause — never field error + notice + toast for the same thing. |

**Keyboard (D-81):** when a text field is focused, the field scrolls above the keyboard with its label and helper visible (so the doctor can see what they type into). The pinned action bar hides while the keyboard is open and returns when it closes (same reason as §8 point 9, 16px clearance). Applies to Prescribe and the case page.

### 9.6 States every screen must cover
A screen is not done until each state that applies is designed and rendered: **loading · empty · error / failed · offline · busy (in progress) · success / outcome · disabled · read-only · long content** (long names, two-line wraps at 360px wide).

### 9.7 Content and formats
- Sentence case for buttons, titles, labels and sheet titles. No full stop on titles; full stops on sentences in notices and helpers.
- Time **3:00 PM** · date **12 Aug 2024** · money **₹1,240** · timers **m:ss** (9:42).
- Say what happened and what to do next. No blame, no jargon.

### 9.8 Accessibility
- Contrast AA (§8.7); tap targets 48px (§8.6).
- **Visible focus ring** on buttons, links and tappable rows. Text fields and the OTP code show focus with their own border (no outline on top); a sheet or screen focused by script shows no outline (D-54).
- **Accessible name** on every icon-only button (Back, Help, Close, Zoom in).
- Toasts and status changes announced politely; never steal focus.
- Animations (sheets, toasts) respect the phone's reduce-motion setting.
- **Wheels (2026-12-01, DS32):** on the phone, each wheel column (hours, minutes) is one adjustable control named by its column heading; a swipe up / down steps one row and the new value is announced.
- **Viewer zoom (2026-12-01, DS30):** at a zoom limit (50 % / 400 %) that zoom button is disabled (on-dark disabled look, §9.1); after a zoom button tap the new percentage is announced politely. Pinch is not announced.
- **Status bar area (native, 2026-12-01, DS28):** drawn edge to edge in the colour of the surface under it; dark status icons, light on a dark viewer.

### 9.9 Out of scope unless a project opts in
Dark mode · large text / dynamic type (tested in the native app) · haptics and animation detail (native) · desktop layouts beyond §7.

## 10. How screens are designed and reviewed (all projects)  [ADDED 2026-10-15]

The screen version of the workspace rule "Definition of done" (`AGENTS.md`). Lesson: `knowledge/learnings/2026-10-15-define-done-before-work.md`.

1. **Standards before screens.** Every component and state a screen set needs exists here (§9) before anything is rendered. Missing → add it centrally first, never inside the project.
2. **Checklist before review.** Each project starts from `design-system/templates/standards-checklist.md`, adds its own decisions, and gets Apurva's OK. Claude, Codex and Apurva all review against it, not taste.
3. **Automatic checks** run on every captured state at 360, 390 and 430 wide; a state with a failing check is not shown for review.
4. **Concepts come from the real source** — the real screen with only the agreed changes. No invented sections, content or buttons.
5. **Projects never restyle central components**; old shared stylesheets are not loaded by concepts.
6. **Shared fixes first**, then screens; every round is compared with the last approved finals.
7. **Decisions recorded before building** (project decision log), then the build prompt.
8. **Reviewer feedback is vetted**: adopt what's valid, log what's out of scope, flag doubts.
9. **Every state planned in the coverage list** before rendering (§9.6), including stress content.
10. **Finish line:** checks pass, every checklist line passes, reviewers report no blockers, Apurva approves. Then frozen: new findings are a bug (fix where it occurs) or a next-version idea (logged).

