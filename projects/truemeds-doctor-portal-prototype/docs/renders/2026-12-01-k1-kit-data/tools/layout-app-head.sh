#!/bin/bash
# layout_check --app against the app as committed at HEAD (before this run), in a temp copy, to see if a failure is new.
set -u
T=$(mktemp -d /tmp/k1-head-XXXX)
git archive HEAD app | tar -x -C "$T"
# git-ignored shared copies the app needs (design system, fonts): take them from the working app (unchanged by this run except truemeds.css)
for d in design-system; do [ -d "$T/app/$d" ] || cp -R "app/$d" "$T/app/$d"; done
git -C ../.. show HEAD:design-system/truemeds.css > "$T/app/design-system/truemeds.css"
python3 -m http.server 8766 --bind 127.0.0.1 --directory "$T/app" > /dev/null 2>&1 & SRV=$!
sleep 1
PY="$HOME/.venvs/tm-doctor/bin/python"; [ -x "$PY" ] || PY=python3
APP_URL=http://127.0.0.1:8766/ PYTHONPATH= "$PY" docs/layout_check.py --app
rc=$?
kill $SRV
rm -rf "$T"
exit $rc
