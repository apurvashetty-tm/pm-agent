# k1 kit data acceptance tests

From the project folder:

```sh
node --test tests/codex/kit-release/
```

Browser tests use Playwright from `tests/node_modules` and the Chrome executable from `CHROME`, defaulting to `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`. The suite is written before the k1 build and is expected to fail against the pre-k1 files.

To check syntax and discover the suite without running assertions or starting Chrome:

```sh
for file in tests/codex/kit-release/*.mjs; do node --check "$file" || exit; done
node --test --test-name-pattern=__none__ tests/codex/kit-release/
```

| Group | Pass condition | Spec |
| --- | --- | --- |
| A | Every kit file has a valid layer, named blocks match the app-team list with the approved overrides, the new blocks are present, and both source and kit totals match. | Final §1 row 8, app-team doubts §1, DS24, contract §1 |
| B | Design-system blocks document core and applicable extra states. Interactive flags, pressed and disabled treatments, focus token, and motion agree with the approved answers. | Final §1 row 6, app-team change rules “Spec every state of a block”, DS2/3/5/16/26 and Animations, contract §2 |
| C | DS entries cite their sources, record approved new values, resolve the medicine hint and release swipe-down behavior, and record the fallback and owned open questions. | Final §1 rows 2–5 and 11, draft “New values introduced” and “Backend questions”, contract §3 |
| D | The four renames and fourteen merges retire old filenames and point to existing kit parts. The nine deprecated copy keys retain their v1 wording and carry deprecation metadata. | Final §1 rows 9–10, app-team change rules “Never rename or remove silently”, contract §5 |
| E | The source map covers exactly the kit message keys with the approved app/backend split, and the TypeScript mirror exports the same plain data. | Final §1 row 11, app-team change rules “Keep the foundation files plain data”, contract §6 |
| F | The toast duration is 10000 ms in native tokens, kit tokens, CSS and app settings, and the design rule says 10 seconds. | Final §1 rows 3–4 and 15, DS21 as amended, contract §4, RULES §9.5 |
| G | The case medicine row has its visible name in the accessible name and the prescribed description. Callback and Unavailable stack at 1.3× text on a 360 × 640 viewport, retain order, fill the pair and avoid overflow. The SOS control is a switch, and Rx disables zoom-out at 50% with polite announcement. | Final §1 rows 2 and 14–15, DS10/14/23/30, contract §7, app logic §5 (Cat4 result missing) and §9 (Rx viewer) |

## Adapter assumptions

- The browser runner serves `app/` over loopback on an ephemeral port. It uses the public `index.html?capture=1&s=<id>` jump from `tests/codex/run-A/harness.mjs` and waits for the app and state map to initialize.
- The jumps in `app/state-map.js` are `a-top` for an editable case with medicines, `s7d-result-missing` for the Cat4 Callback/Unavailable pair, `d-default` for the Prescribe SOS toggle, and `a-rx-viewer` for the open Rx viewer at its initial zoom. The browser tests expect those direct jumps to expose the controls without a separate review-panel action.
- The medicine row and title use `.medicine-item` and `.tm-row__title`. The pair is `.tm-btn-pair`. Prescribe uses `#ps-sos`. The viewer and zoom label use `#rx-overlay` and `#rx-zoom-label`. Buttons are selected by public accessible labels.
- The app-team Markdown lists the original `rx-paper-*` parts as a wildcard. The layer test expands it from the v1 block index. New mock paper blocks are checked separately by their prefix.
- Generated TypeScript data uses JSON object literals. The tests parse the literals without executing generated code.
