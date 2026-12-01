#!/bin/bash
# k2: full kit build (browser capture), logged. Run from the project folder.
export CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
D=docs/renders/2026-12-01-k2-kit-release
node scripts/build-handoff.mjs "$@" > "$D/build.log" 2>&1
rc=$?
echo "exit $rc" >> "$D/build.log"
tail -5 "$D/build.log"
exit $rc
