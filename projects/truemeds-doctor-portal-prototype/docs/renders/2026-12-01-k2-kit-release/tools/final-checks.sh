#!/bin/bash
# k2 checks (brief step 5): every k1 check again + before-you-send, from the project folder. One line per check: name, exit code, last line. Logs in ../logs/.
K=docs/renders/2026-12-01-k2-kit-release
T=$K/tools/run.sh
L=$K/logs
line() { printf '%-22s exit %-3s %s\n' "$1" "$2" "$(grep -v '^exit' "$L/$1.log" | grep -v '^\s*$' | tail -1 | cut -c1-140)"; }
run() { n=$1; shift; bash $T "$n" "$@" > /dev/null 2>&1; line "$n" $?; }
bash scripts/copy-shared.sh > /dev/null
run kit-release-tests node --test tests/codex/kit-release/
run before-you-send node --test tests/codex/kit-release/before-you-send.test.mjs
run tokens python3 ../../design-system/scripts/check_tokens.py
run run-checks node tests/run-checks.mjs
run build-fast-run-checks bash docs/renders/2026-11-09-build-fast/run-checks.sh $K/logs/build-fast
run check-locked-specs python3 ui-screens/feedback/check-locked-specs.py
run layout python3 docs/layout_check.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory app > /dev/null 2>&1 & SRV=$!
sleep 1
run layout-app python3 docs/layout_check.py --app
kill $SRV
run kit-check node scripts/build-handoff.mjs --check
run handoff-tests node --test tests/codex/handoff/
run entry-journeys node tests/entry-journeys.mjs
run f03-profile-back node tests/f03-profile-back.mjs
run wheel-keyboard node tests/wheel-keyboard.mjs
run codex-run-A node tests/codex/run-A/all.mjs
run codex-run-B node tests/codex/run-B/all.mjs
run check-sources node ui-screens/feedback/check-sources.mjs
run state-map node scripts/check-state-map.mjs
run compare-step1 env OUT=$K/compare/step1 node tests/compare-step1.mjs
run compare-steps2-6 env STEPS=2-6 OUT=$K/compare/steps2-6 node tests/compare-step1.mjs
python3 -c "import pathlib; [p.unlink() for p in pathlib.Path('$K/compare/step1').glob('*_w3[69]0.png')]"
