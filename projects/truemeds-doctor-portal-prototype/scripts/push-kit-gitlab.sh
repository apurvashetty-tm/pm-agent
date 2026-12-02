#!/bin/bash
# Publish a released hand-off kit to the app team's GitLab project, one commit + one tag per kit version.
#   bash projects/truemeds-doctor-portal-prototype/scripts/push-kit-gitlab.sh [<commit>] [<version>] [--dry-run]
#     <commit>   pm-agent commit holding the released kit (default: origin/main, i.e. the kit on the live /kit)
#     <version>  kit version (default: "version" in that commit's handoff/kit.json; give it for kits without kit.json)
# The GitLab repository is the kit itself: handoff/ at the root, without viewer/downloads/ (the files are already in the
# repository; the zip is for the hosted viewer, D-103). Tag: kit-<version>. A tag that already exists stops the script:
# a released version is never changed; release a new version instead.
# Needs: glab signed in to gitlab.com (glab auth login), once per Mac. Set up 2026-12-02 (Apurva).
set -euo pipefail
REPO_URL="https://gitlab.com/truemeds-dev-team/truemeds-dev-react/tm-app-design-system-kit.git"
KIT_PATH="projects/truemeds-doctor-portal-prototype/handoff"
DRY=0; ARGS=()
for a in "$@"; do [ "$a" = "--dry-run" ] && DRY=1 || ARGS+=("$a"); done
COMMIT="${ARGS[0]:-origin/main}"; VERSION="${ARGS[1]:-}"
export PATH="/opt/homebrew/bin:$PATH"
PM=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
git -C "$PM" fetch -q origin
SHA=$(git -C "$PM" rev-parse --verify "$COMMIT^{commit}")
if [ -z "$VERSION" ]; then
  VERSION=$(git -C "$PM" show "$SHA:$KIT_PATH/kit.json" | python3 -c 'import json,sys; print(json.load(sys.stdin)["version"])')
fi
TAG="kit-$VERSION"
echo "Kit $VERSION from pm-agent $SHA → $REPO_URL (tag $TAG)"

WORK=$(mktemp -d)
CRED=(-c "credential.https://gitlab.com.helper=" -c "credential.https://gitlab.com.helper=!glab auth git-credential")
GIT_TERMINAL_PROMPT=0 git "${CRED[@]}" clone -q "$REPO_URL" "$WORK/kit"
cd "$WORK/kit"
if git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; then echo "Stop: $TAG already exists on GitLab." >&2; exit 1; fi

# Replace the repository's files with the kit (keep .git only).
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -r {} +
git -C "$PM" archive "$SHA:$KIT_PATH" | tar -x -C .
[ -d viewer/downloads ] && rm -r viewer/downloads
[ -f viewer/index.html ] || { echo "Stop: no viewer in the kit at $SHA." >&2; exit 1; }
git add -A .
if git diff --cached --quiet; then echo "Nothing changed against GitLab; tagging only."; fi
git -c user.name="$(git -C "$PM" config user.name)" -c user.email="$(git -C "$PM" config user.email)" \
  commit -q --allow-empty -m "Kit $VERSION" -m "Hand-off kit version $VERSION. What changed: CHANGES.md (and changes.json); how to test it: QA-CHECKLIST.md where present."
git tag -a "$TAG" -m "Kit $VERSION"
git --no-pager diff --stat HEAD~1 HEAD | tail -1
if [ "$DRY" = 1 ]; then echo "Dry run: not pushed ($WORK/kit)."; exit 0; fi
GIT_TERMINAL_PROMPT=0 git "${CRED[@]}" push -q origin HEAD:main "$TAG"
echo "Pushed: main + $TAG"
