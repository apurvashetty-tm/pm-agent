#!/bin/sh
# Copies the hand-off kit into app/ for the preview site's /kit page (viewer at /kit/viewer/).
# History: on 2026-12-01 Apurva kept /kit on the 10 Nov kit (commit 65cabc7) until the next kit was released in the app
# team's format. Kit 2026-12-02 was released on 2026-12-02 (Apurva: "publish the kit"), so /kit now shows handoff/ as it
# is in this commit: whatever is on main is the released kit. To hold /kit on an older kit again, copy it with
# git archive from that commit (see this file's history).
# Same script locally and on Netlify. app/kit/ is git-ignored, never committed.
# Run from anywhere:  sh projects/truemeds-doctor-portal-prototype/scripts/copy-kit.sh
set -eu
HERE=$(cd "$(dirname "$0")" && pwd)
PROJECT=$(cd "$HERE/.." && pwd)
APP="$PROJECT/app"
rm -rf "$APP/kit"
mkdir -p "$APP/kit"
cp -R "$PROJECT/handoff/." "$APP/kit/"
[ -f "$APP/kit/viewer/index.html" ] || { echo "copy-kit: viewer missing after copy" >&2; exit 1; }
echo "copy-kit: app/kit/ = kit $(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$PROJECT/handoff/kit.json" | head -1)"
