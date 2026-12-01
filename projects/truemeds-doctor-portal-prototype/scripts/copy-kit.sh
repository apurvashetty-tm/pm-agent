#!/bin/sh
# Copies the hand-off kit the app team has into app/kit/ for the preview site's /kit page.
# Apurva, 2026-12-01: the site keeps showing the 10 Nov kit (deploy 1, commit 65cabc7) until the next kit is
# released in the app team's format (kit.json, changes.json, CHANGES.md). The kit in handoff/ is not released yet.
# When the next kit is released, set KIT_COMMIT to the release commit (or replace this script's copy with
# "cp -R ../handoff kit" again).
# Same script locally and on Netlify. app/kit/ is git-ignored, never committed.
# Run from anywhere:  sh projects/truemeds-doctor-portal-prototype/scripts/copy-kit.sh
set -eu
KIT_COMMIT=65cabc73ec31479b39221475b012e11977dfc4b8   # kit "2026-11-10" (149 states)
KIT_PATH=projects/truemeds-doctor-portal-prototype/handoff

HERE=$(cd "$(dirname "$0")" && pwd)
PROJECT=$(cd "$HERE/.." && pwd)
APP="$PROJECT/app"
# git archive only sees the current folder, so run from the repo root.
cd "$(git -C "$PROJECT" rev-parse --show-toplevel)"

# Netlify may clone without full history: fetch the one commit if it is missing.
if ! git cat-file -e "$KIT_COMMIT^{commit}" 2>/dev/null; then
  git fetch --depth=1 origin "$KIT_COMMIT"
fi

rm -rf "$APP/kit"
mkdir -p "$APP/kit"
git archive "$KIT_COMMIT:$KIT_PATH" | tar -x -C "$APP/kit"
[ -f "$APP/kit/viewer/index.html" ] || { echo "copy-kit: viewer missing after copy" >&2; exit 1; }
echo "copy-kit: app/kit/ = kit 2026-11-10 ($KIT_COMMIT)"
