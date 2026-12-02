# Group post (draft, not sent)

In the app team's format (their kit change rules, rule 8). **Send only after Apurva says "release"**, after the viewer is deployed with the same version. If the kit goes out on another day, change the version in `scripts/kit-changes/release.json`, rebuild, and change the first line here to match.

---

```
Kit 2026-12-02 (previous 2026-11-10) · breaking: yes
- Answers DS1–DS34 are in DECIDED.md under ds-01 … ds-34, each with your question id and its source. Backend answers: be-01 missing text (D-120), be-02 text arrives as templates with {placeholders}, the app fills them in (D-123). Nothing open on these.
- Toast stays 10 seconds: new token duration.toast = 10000 (DS21, DS3). No other token added, changed, removed or renamed. No icon changed.
- Every block has a layer (your list). The 11 new blocks' layers are our proposal: tell us if any is wrong. rx moved into the design system as the srow molecule (DS24). Every design-system block lists every state in stateSpec, "no change" where it looks like default, plus motion with duration and easing tokens.
- Button: pressed looks for secondary (selected border), quiet, destructive and on-dark (fills) (DS2); disabled destructive and on-dark (DS8); only primary goes busy (DS7). Two-button bar stacks when a label doesn't fit (DS10).
- Chip, option row, list row, sheet ✕: pressed and focus looks (DS2, DS26, DS31). Toggle: disabled at 50 % (DS5). Medicine row: name = visible text, hint "Opens Prescribe." (new key case.editMedicineHint, DS23).
- Renamed (old names deprecated, removed in the next kit): panel → entry-panel, lk → link, adjust-row → lbl-row, helper → hint. 14 blocks merged into entry-band / entry-panel / srow / lbl, with part maps. No stub files.
- 9 copy keys deprecated (still in messages.ts, removed in the next kit), each with what replaces it. New: foundation/message-source.ts — "backend" or "app" per key (plain data).
- New at the root: kit.json and changes.json (everything above as data). CHANGES.md: one section per version, newest first, 10 Nov history restored. changes/ keeps the before / after pictures of each changed screen. No folder or foundation file renamed or moved; block files did change (renames and merges above).
- Pictures: close-ups only where a state looks different, on blocks the doctor can tap (59, generated from the prototype); every state is still written down. Text, icons, logo and layout: see the screen pictures. List: components/pictures/pictures.md.
- QA-CHECKLIST.md: one manual test per Must / Looks change, with how to reach it in the app and what you should see; tick Pass as you go.
Viewer → Start here → Download the whole kit (.zip)
```
