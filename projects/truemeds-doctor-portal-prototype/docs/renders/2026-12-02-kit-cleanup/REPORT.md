# Kit clean-up before release (2026-12-02)

Apurva asked for the technical leftovers from runs k1 and k2 to be cleared before she says "release". Kit version stays 2026-12-02.

## What changed

| Leftover | Fix |
|---|---|
| Kit test H02 failed on purpose (9 deprecated keys) | `tests/codex/handoff/handoff.test.mjs` H02 now expects the source wording plus exactly the keys in `scripts/kit-changes/messages-deprecated.json`, with their 10 Nov wording, and fails if one of them comes back into the source. With no deprecated keys (next kit) it is plain equality again. |
| No decision number for the kit release | **D-122** added to `docs/context/decision_log.md`. DECIDED `ds-01`…`ds-34` and `be-01` without a decision of their own now cite D-122 instead of the D-78 default (`scripts/build-handoff.mjs`). |
| `layout_check.py --app` timed out (k1, k2, r4) | Cause: `python3 -m http.server` stalled on a random page under ~180 page loads (reproduced: stopped at a different state each run). With a Node static server it passed 183 / 183 twice. `docs/layout_check.py --app` now serves `app/` itself with `scripts/serve-app-static.mjs` (new) when `APP_URL` isn't set. |
| run-A `case.rx-several` showed the picture stand-in | `app/core/boot.js`: the behaviour state `case.rx-several` opens its picture state `a-rx-viewer-several` (D-119), like the other behaviour states. run-A 315 / 315. |
| Unzipped viewer's download links (k2 Codex 8) | The links stay (the hosted viewer uses them). When the viewer is opened from the kit folder, a line above them says the links only work on the hosted viewer and names the same files in `foundation/`. |
| The 11 new blocks' layers | Kept as our proposal; the group post now asks the app team to say if any is wrong. |
| Merge targets `grp → entry-panel`, `adjust → lbl` (k2 Codex 2) | Kept as k2 judged: both come from the approved block map and every old part is mapped (BYS-11). |

## Checks

Full k2 check list re-run (`tools/final-checks.sh`, logs in `logs/`), then the kit tests again after the viewer note:

- kit-release 31 / 31 (before-you-send 17 / 17), tokens, run-checks 95 / 95, build-fast, locked specs 0 failures, layout ALL PASS, **layout --app ALL PASS**, kit `--check` up to date, entry journeys 61 / 61, f03 3 / 3, wheel-keyboard 15 / 15, **run-A 315 / 315**, run-B 99 / 99, check-sources, state map 0 drift, compare step 1 86 / 86 exact, steps 2–6 214 with 0 over 1 %.
- Kit tests `tests/codex/handoff/`: **38 / 38** (H02 no longer fails), kit-release 31 / 31, kit `--check` up to date, after the last rebuild. (A first try put the folder note above the links: the Start page grew past one laptop screen (H31), so the note moved into the small line under the links.)

Nothing deployed, merged or sent. `copy-kit.sh` unchanged.

## Still Apurva's

- Look at `docs/renders/2026-12-01-k2-kit-release/kit-overview.png` and `GROUP-POST.md`.
- Send date (2026-12-02 unless she says otherwise).
- The 6 re-rendered Profile pictures (header 2 px, on the B-07 edge).
- Then "release".
