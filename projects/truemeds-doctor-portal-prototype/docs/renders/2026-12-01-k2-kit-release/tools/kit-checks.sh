#!/bin/bash
# k2: the kit-side checks again after a text-only kit change (H06 fix). From the project folder.
K=docs/renders/2026-12-01-k2-kit-release
T=$K/tools/run.sh
L=$K/logs
line() { printf '%-22s exit %-3s %s\n' "$1" "$2" "$(grep -v '^exit' "$L/$1.log" | grep -v '^\s*$' | tail -1 | cut -c1-140)"; }
run() { n=$1; shift; bash $T "$n" "$@" > /dev/null 2>&1; line "$n" $?; }
run kit-check node scripts/build-handoff.mjs --check
run handoff-tests node --test tests/codex/handoff/
run kit-release-tests node --test tests/codex/kit-release/
run before-you-send node --test tests/codex/kit-release/before-you-send.test.mjs
grep -E "^✖" $L/handoff-tests.log | sort -u
grep -E "^ℹ (tests|pass|fail)" $L/handoff-tests.log $L/kit-release-tests.log $L/before-you-send.log
