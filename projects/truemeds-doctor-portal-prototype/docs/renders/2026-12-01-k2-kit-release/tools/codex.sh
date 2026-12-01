#!/bin/bash
# Codex review for run k2 (read-only). From the project folder: bash docs/renders/2026-12-01-k2-kit-release/tools/codex.sh [suffix]
D=docs/renders/2026-12-01-k2-kit-release
codex exec -s read-only "$(cat "$D/codex-review-prompt.txt")" < /dev/null > "$D/codex-review$1.log" 2>&1
echo "codex exit $?"
