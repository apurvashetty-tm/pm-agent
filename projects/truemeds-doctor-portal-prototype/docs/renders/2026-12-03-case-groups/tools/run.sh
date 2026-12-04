#!/bin/bash
# Run one check from the project folder with the installed Chrome, logging to docs/renders/2026-12-03-case-groups/logs/<name>.log
#   bash docs/renders/2026-12-03-case-groups/tools/run.sh <name> <command...>
export CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
export CHROMIUM="$CHROME"
# Python checks use the tm-doctor venv's real Playwright (python3 on PATH is swapped for it)
VENV="$HOME/.venvs/tm-doctor/bin"; [ -x "$VENV/python" ] && export PATH="$VENV:$PATH"; export PYTHONPATH=
D="$(cd "$(dirname "$0")/.." && pwd)/logs"
mkdir -p "$D"
name="$1"; shift
"$@" > "$D/$name.log" 2>&1
code=$?
echo "exit $code" >> "$D/$name.log"
exit $code
