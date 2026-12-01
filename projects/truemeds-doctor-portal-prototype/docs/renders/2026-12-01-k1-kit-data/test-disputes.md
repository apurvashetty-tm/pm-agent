# k1 test disputes (for the main thread; tests not edited)

## 1. `tests/codex/handoff/handoff.test.mjs` H02: kit `messages.ts` must deep-equal `ui-screens/native/messages.ts`

- **What fails:** `assert.deepEqual(exportedObject(kit/foundation/messages.ts), messages)` — the kit's `messages` now has 9 extra keys.
- **Why the build is right:** decision 10 of `docs/proposals/2026-12-01-kit-release-final.md` (and F4): the 9 removed copy keys **stay in this kit**, each marked deprecated, so the release breaks nothing in copy. They are not back in the app's copy registry (`messages.json`): the app doesn't show them. So the kit's `messages.ts` = the source + exactly those 9 keys with their 10 Nov wording (`scripts/kit-changes/messages-deprecated.json`, `foundation/message-source.json` → `deprecated`). The new test `tests/codex/kit-release/data.test.mjs` D checks this.
- **Suggested test fix (main thread):** compare the kit's `messages` to the source plus the keys in `scripts/kit-changes/messages-deprecated.json` (with `v1.json` wording); in the kit after this one, plain equality again.
