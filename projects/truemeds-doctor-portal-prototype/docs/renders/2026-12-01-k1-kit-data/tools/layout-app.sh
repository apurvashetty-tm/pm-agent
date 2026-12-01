#!/bin/bash
# layout_check --app against a local server on 127.0.0.1 (APP_URL set, so "localhost" can't resolve to IPv6).
python3 -m http.server 8765 --bind 127.0.0.1 --directory app > /dev/null 2>&1 & SRV=$!
sleep 1
PY="$HOME/.venvs/tm-doctor/bin/python"; [ -x "$PY" ] || PY=python3
APP_URL=http://127.0.0.1:8765/ PYTHONPATH= "$PY" docs/layout_check.py --app
rc=$?
kill $SRV
exit $rc
