# Run k2 "kit release": report (2026-12-02, unattended)

## Morning summary

1. **Ready for your "release" call, with one thing to check first.** The kit is built as version **2026-12-02**. If you send it on another day, change one line (`scripts/kit-changes/release.json`) and rebuild.
2. **What's in it:** 59 close-up pictures taken from the prototype. Also `kit.json`, `changes.json` and a `CHANGES.md` with one section per version (the 10 Nov history is back). The viewer shows the version at the top, the zip is rebuilt, and the group post is drafted (`GROUP-POST.md`, not sent).
3. **What to look at:** `kit-overview.png`, which shows the viewer's first screen and every close-up, then `GROUP-POST.md`.
4. **Checks:** the app team's "Before you send a kit" list is now an automatic test, and it passes 17 / 17. The new k1 tests pass 31 / 31 and the kit is up to date. The same three old failures as k1 remain: H02 (failing on purpose), run-A `case.rx-several`, and `layout --app`.
5. **What's left:** nothing is deployed, merged or sent, and `copy-kit.sh` is unchanged. Two calls are yours (see NEEDS-APURVA): the version date, and whether to accept Codex's point about the unzipped viewer's download links.

Source: `docs/proposals/2026-12-01-kit-release-final.md` (wins), `docs/runs/RULINGS.md` 2026-12-01. Gate: the last STATUS line was `DONE k1-kit-data`, so the run went ahead.

## Decision rows (final page §1)

| # | Decision | | Evidence |
|---|---|---|---|
| 1 | One kit; `kit.json` version = release date, previous 2026-11-10, breaking true | ✅ | `handoff/kit.json` `{version: "2026-12-02", previous: "2026-11-10", breaking: true}`, from `scripts/kit-changes/release.json`; BYS-2 (also checks kit.json = release record = changes.json = zip). Version date: reading 1 |
| 2–6, 8–11, 14, 15 | k1's rows | ✅ (k1) | k1 `REPORT.md`. k2 corrected: chip disabled text (a chip *is* disabled while adding time); `srow` link row now tappable (focus ring, as the web draws it); every measured extra state written (toggle `selected` = on, card `readOnly` from DS5, measured `selected` / `disabled` / `error` / `busy` on non-tappable blocks); DS1 now names o28 / o29 (Codex 1, 7) |
| 7 | Close-ups only where a state looks different, on tappable blocks, generated from the prototype; ~60–80 | ✅ | **59** in `handoff/components/pictures/` (button 22, chip 5, toggle 4, field 5, OTP 5, row 5, srow 2, option 3, link 4, sheet ✕ 4). `scripts/build-closeups.mjs`: real states (`?s=`), 2×, 8 px around the block; pressed / focus forced with DevTools `CSS.forcePseudoState` (the app's own `:active` / `:focus-visible` / `:focus-within` rules); on-dark disabled reached by tapping Zoom out until the app disables it at 50 %. `pictures.md` lists all 140 blocks, every state "made" or why not. Each block spec links its pictures (`closeUp: true`, `from`, `forced` / `set`) |
| 12 | Keep `changes/`; announce it at the top of CHANGES.md | ✅ | `CHANGES.md` "New in this kit, read first"; BYS-3 |
| 13 | CHANGES.md one section per version, newest first, 10 Nov history back; `changes.json` generated with tokens / messages / icons / blocks / screens / decided | ✅ | `## 2026-12-02` then `## 2026-11-10` (19 earlier sections restored word for word as "Generation 19 … 1"); `changes.json` from `scripts/build-handoff.release.mjs` (this kit against a snapshot of the 10 Nov kit as shipped, `scripts/kit-changes/kit-2026-11-10.json`). BYS-3, 3b, 9, 10 recompute it independently |
| 16 | Viewer shows the version; zip rebuilt; nothing deployed, merged or sent | ✅ | Top bar "Kit 2026-12-02 · previous 2026-11-10 · breaking: yes" on every page (BYS-14 renders it); zip 55.5 MB = handoff/ byte for byte (H32, BYS-8). No deploy, merge, Confluence or send |

**What changes.json says:** 1 token added (`duration.toast`), none changed or removed. 25 messages added, 17 reworded, 9 deprecated, none removed. No icon changes. Blocks: 16 added, 4 renamed (deprecated), 14 merged with part maps, 146 part-states changed. Screens: 5 states added, 1 removed, 145 with changed elements, 148 with changed pictures. DECIDED: 65 added, 154 changed. No stub files.

## "Before you send a kit" (`tests/codex/kit-release/before-you-send.test.mjs`, 17 / 17)

| App team item | Test | Result |
|---|---|---|
| Folder and file names unchanged, or told first (rule 1) | BYS-1: every import path kept vs the 10 Nov kit; only retired block files and their pictures are gone, each listed in changes.json; CHANGES.md says so at the top | ✅ |
| New version in kit.json, never sent before (rule 2) | BYS-2 | ✅ |
| CHANGES.md and changes.json list every change (rule 3) | BYS-3, 3b, 9, 10: groups present; tokens / messages / icons / states / block part-states / picture bytes / DECIDED ids recomputed from the 10 Nov kit; history bodies word for word | ✅ |
| Renames old → new, breaking true (rule 4) | BYS-4, 4b, 4c, 11: exact sets, every old part mapped, no stub files, 9 deprecated keys still in messages.ts | ✅ |
| tokens.ts / messages.ts / icons.ts plain data (rule 5) | BYS-5, 12: only exported data + `message()`; icons are plain SVG; message-source .ts = .json | ✅ |
| Every changed block has all its states and a picture of each (rule 6, as decided by decision 7) | BYS-6, 13: layer from the list, every measured state written, pictures.md row per state, close-ups from real states, motion with duration + easing | ✅ |
| New answers in DECIDED.md with the question id (rule 7) | BYS-7, 14: ds-01…34 quote DS1…34 with a Source line; be-01; o28 / o29 with owner | ✅ |
| Viewer shows the same version; kit announced in the group (rule 8) | BYS-8, 14: data.js, rendered top bar, zip `kit.json`; group post states the release facts | ✅ (post drafted, not sent) |

## Checks (`logs/final-checks.txt`, then `logs/kit-checks-after-h06.txt` after the last kit-text fix)

| Check | Result |
|---|---|
| kit-release tests (k1 14 + before-you-send 17) | 31 / 31 |
| Token guard · run-checks · build-fast · locked specs · layout | pass · 95 / 95 · pass · 0 failures (152 × 3) · ALL PASS |
| `layout_check.py --app` | **exit 1**: the same timeout on `unlock_fingerprint` as in k1 and r4 |
| `build-handoff.mjs --check` | up to date (711 generated, 471 sources) after a fresh full build |
| Kit tests `tests/codex/handoff/` | **37 / 38**: H02 fails on purpose (decision 10 keeps the 9 deprecated keys; k1 dispute). H06 failed once on the word "git" in the restored-history note; fixed |
| entry journeys · f03 · wheel-keyboard · run-B · check-sources · state map | 61 / 61 · 3 / 3 · 15 / 15 · 99 / 99 · pass · 0 drift |
| run-A | **313 / 315**: `case.rx-several` stand-in, the same as k1 (pre-existing) |
| compare step 1 · steps 2–6 | 86 / 86 exact · 214, 0 over 1 % (no app change in this run) |

## Codex review (`codex-review.log`; one review, read-only, against the app team's two files and the final page)

4 BLOCKER, 7 SHOULD-FIX, 1 NOTE. Each was judged, then one fix pass:

| # | Finding | Judged | Done |
|---|---|---|---|
| 1 | Toggle / wheel-item `selected`, card read-only (DS5) not in stateSpec | Agree | Every measured selected / error / read-only / busy / disabled state is written; toggle on and card read-only from the answers; pictures.md rows (toggle selected → `toggle_on.png`) |
| 2 | `grp → entry-panel`, `adjust → lbl` contradict "entry-band / srow" | **Disagree** | Decision 9 names entry-band / srow as where most parts go. These two targets come from the approved block map, both exist, and every old part is mapped (BYS-11). Not changed |
| 3 | CHANGES.md "no token added"; deprecated keys shown as "removed" | Agree | Fixed in `since-v1.md` and the wording table ("deprecated: still in messages.ts …") |
| 4 | On-dark disabled set by hand, not at the real zoom limit | Agree | Now taps Zoom out until the app disables it (2 taps → 50 %); BYS-13 checks this |
| 5 | Diff missed part sizes and picture bytes | Agree | Part-state size is in the comparison, and `screens.picturesChanged` is new; BYS-10 recomputes both |
| 6 | Group post: secondary pressed is a border; rx wording; the "no path moved" claim; `changes/` missing | Agree | Post, CHANGES.md top and `paths.note` corrected: "no folder or foundation file moved; block files did change" |
| 7 | DS1 says o27 is the only open item | Agree | DS1 now also names o28 / o29 |
| 8 | Download links in the unzipped viewer point at files the zip leaves out | Pre-existing design (D-103: zip = kit minus downloads) | Not changed; NEEDS-APURVA 3 |
| 9–11 | Before-you-send test passes some items too easily | Agree | +6 tests (BYS-9…14) and BYS-1 / 2 tightened |
| 12 | Note: version, message-source, retired blocks, history all agree | — | — |

**No second review.** The one blocker left (2) was judged not a blocker. The brief allows a second review only for blockers.

## Readings taken (unattended)

1. **Version = 2026-12-02.** The release date isn't known yet; this is the date the kit was built and could first be sent. It is a single source line (`release.json`), so another date means one edit and a rebuild.
2. **`pictures.md` sits in `components/pictures/`** (the brief gives no folder). Its own folder keeps `components/` as "one json per block".
3. **Close-up names** are `<block>_<variant>-<state>.png`. Where a close-up has the same name as an older crop (`field_default`, `field_focus`, `field_error`), the close-up replaces it. Older crops with other names stay (e.g. `button_default`, `field_read-only-busy`).
4. **No state shows it, so the app's own attribute or class was set on the real element:** destructive disabled, toggle disabled (on / off), field disabled, link disabled. Same CSS, no image editing; recorded as `set` per picture. The OTP default was blurred because the screen opens with the code focused.
5. **Not pictured:** call-end button (no built state shows it; the spec still describes it); toggle focus (the platform's own indicator); wheel (swiped, not tapped).
6. **`srow` made tappable** in the kit data: Home's "Prescriptions written today" row is a link to Profile with a focus ring in the web (`home.css`). k1 had it as "not tappable".
7. **The 10 Nov history** keeps its 19 sections word for word under one `## 2026-11-10` heading, numbered "Generation 19 … 1", so the "one section per version" rule holds.
8. **Kit guides** (`AGENTS.md`, `README.md`, hand-written) now list `kit.json`, `changes.json`, `message-source.ts` and `components/pictures/`.
9. **Side effects of the checks** in older render folders (`2026-11-09-step1-recovery/compare`, the capture cache) were restored, not published, as in k1.

## NEEDS-APURVA

1. **Release date.** Send as 2026-12-02, or give the date and I change `release.json` and rebuild (`GROUP-POST.md` first line too).
2. **Look at the close-ups** (`kit-overview.png`): 59 pictures; 6 use a set attribute (reading 4).
3. **Unzipped viewer downloads** (Codex 8): links to `downloads/` don't work in the unzipped kit, because the zip leaves out that folder by design (D-103). Options: hide the download card when the viewer opens from a zip, or leave it as is (it works on the hosted viewer).
4. **Merge targets `grp → entry-panel`, `adjust → lbl`** (Codex 2, disagreed): confirm they're fine as data for the app team.
5. Carried from k1: a D-number for the kit decisions, the H02 test update, the 11 new blocks' layers, `layout --app`, run-A `case.rx-several`.

## Files

- **Build:** `scripts/build-closeups.mjs` (new), `scripts/build-handoff.release.mjs` (new), `scripts/build-handoff.mjs` (close-ups, release files, viewer version, deprecated wording label), `scripts/build-handoff.kit-data.mjs` (srow, extra states, DS1, chip disabled), `scripts/kit-changes/release.json`, `kit-2026-11-10.json`, `history-2026-11-10.md`, `closeups/` (59 PNG + `closeups.json`), `since-v1.md` (token line), manifest.
- **Kit:** `handoff/` regenerated (`kit.json`, `changes.json`, `CHANGES.md`, `components/pictures/*`, block specs, `DECIDED.md`, viewer, zip); hand-written `AGENTS.md`, `README.md`.
- **Tests:** `tests/codex/kit-release/before-you-send.test.mjs`.
- **This folder:** `REPORT.md`, `GROUP-POST.md`, `kit-overview.png`, `codex-review.log` (+ prompt), `logs/`, `tools/`, `work/` (contact sheets, viewer shots).
