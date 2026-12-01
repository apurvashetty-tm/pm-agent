#!/bin/bash
# Run one check from the project folder with the installed Chrome, logging to docs/renders/2026-12-01-k2-kit-release/logs/<name>.log
#   bash docs/renders/2026-12-01-k2-kit-release/tools/run.sh <name> <command...>
export CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
export CHROMIUM="$CHROME"
# Python checks that import playwright use the r4 node bridge (no Python playwright on this Mac)
export PYTHONPATH="$(cd "$(dirname "$0")/../../2026-11-25-r4-rest-build/tools/pyshim" && pwd)${PYTHONPATH:+:$PYTHONPATH}"
D="$(cd "$(dirname "$0")/.." && pwd)/logs"
mkdir -p "$D"
name="$1"; shift
"$@" > "$D/$name.log" 2>&1
code=$?
echo "exit $code" >> "$D/$name.log"
tail -n "${TAIL:-25}" "$D/$name.log"
exit $code
