#!/usr/bin/env bash
# Release a project's approved work to main: everything in the project except run evidence, as one pull request.
#   scripts/deliver.sh open  <project> [--deploy] [--dry-run]   build branch deliver/<project>-<date>[-n] from main, push, open the PR
#   scripts/deliver.sh merge <project>                         merge that PR (only when Apurva says so), then sync the project
#
# Why a copy, not a merge: run evidence (projects/<p>/docs/renders/**, *.log) stays on the project branch and never
# goes to main (AGENTS.md -> What goes to main). Git sees the copy as separate edits, so if the project branch keeps
# writing before it takes main back, the next publish conflicts (seen 2026-12-02 on session_handoff.md). "merge"
# therefore syncs main into the project branch straight away, while both sides are identical: a clean merge, and the
# project branch is caught up. So: open, then merge, with nothing published in the project folder in between (write the
# handoff note after the merge). Never run git in the project folder while this runs.
#
# --deploy puts [deploy] in the PR title (sites that deploy only on that word, see docs/TEAM_GIT_WORKFLOW.md).
# Shared files (design system, scripts, root docs) are not delivered here: they go first on their own shared/ PR; this
# script stops if the project branch differs from main outside its project folder.
set -uo pipefail
cmd="${1:-}"; name="${2:-}"; shift 2 2>/dev/null || true
deploy=0; dry=0
for a in "$@"; do case "$a" in --deploy) deploy=1;; --dry-run) dry=1;; *) echo "unknown option $a"; exit 2;; esac; done
usage='usage: scripts/deliver.sh open <project> [--deploy] [--dry-run] | scripts/deliver.sh merge <project>'
[[ "$cmd" =~ ^(open|merge)$ ]] && [ -n "$name" ] || { echo "$usage"; exit 2; }
source "$(dirname "$0")/lib-worktree.sh"
valid_name "$name" || { echo "Stop: '$name' is not a valid project folder name."; exit 2; }
export PATH="/opt/homebrew/bin:$PATH"
repo="$(cd "$(dirname "$0")/.." && git rev-parse --show-toplevel)" || exit 1
cd "$repo" || exit 1
pbranch="project/$name"; pdir="projects/$name"
refuse_collaborator_branch "$pbranch" || exit 1
command -v gh >/dev/null || { echo "Stop: the GitHub CLI (gh) is needed."; exit 1; }
git fetch -q origin || { echo "Stop: can't reach GitHub."; exit 1; }
git rev-parse -q --verify "refs/remotes/origin/$pbranch" >/dev/null || { echo "Stop: origin/$pbranch doesn't exist."; exit 1; }

# The project's working folder (.work/<name>), for the sync after merging.
pwt=$(git worktree list --porcelain | awk -v b="refs/heads/$pbranch" '/^worktree /{w=substr($0,10)} $0=="branch "b{print w}')

open_pr() {   # prints the open deliver PR's URL for this project, if any
  gh pr list --state open --base main --json url,headRefName -q ".[] | select(.headRefName | startswith(\"deliver/$name-\")) | .url" | head -1
}

if [ "$cmd" = open ]; then
  [ -z "$(open_pr)" ] || { echo "Stop: a deliver PR for $name is already open: $(open_pr)"; exit 1; }
  # The project branch must already contain main (publish.sh does this), or the copy would undo main's newer files.
  git merge-base --is-ancestor origin/main "origin/$pbranch" || {
    echo "Stop: $pbranch on GitHub doesn't contain the latest main. Publish from the project folder first (scripts/publish.sh)."; exit 1; }
  if [ -n "$pwt" ] && [ "$(git -C "$pwt" rev-parse HEAD)" != "$(git rev-parse "origin/$pbranch")" ]; then
    echo "Stop: the project folder ($pwt) and GitHub's $pbranch differ. Publish first, so what you release is what you see."; exit 1
  fi
  outside=$(git diff --name-only origin/main "origin/$pbranch" -- . ":(exclude)$pdir")
  [ -z "$outside" ] || { echo "Stop: $pbranch also changes files outside $pdir/ (deliver those on a shared/ PR first):"; echo "$outside" | sed 's/^/  /'; exit 1; }
  list=$(git diff --name-status --no-renames origin/main "origin/$pbranch" -- "$pdir" | grep -v $'\t'"$pdir/docs/renders/" | grep -v '\.log$')
  [ -n "$list" ] || { echo "Nothing to deliver: main already has $pdir as on $pbranch (run evidence aside)."; exit 0; }

  date=$(date +%Y-%m-%d); dbranch="deliver/$name-$date"; n=2
  while git ls-remote --exit-code --heads origin "$dbranch" >/dev/null 2>&1 || git rev-parse -q --verify "refs/heads/$dbranch" >/dev/null; do
    dbranch="deliver/$name-$date-$n"; n=$((n+1)); done
  tmp=$(mktemp -d); wt="$tmp/deliver"
  cleanup() { git worktree remove --force "$wt" 2>/dev/null; git branch -q -D "$dbranch" 2>/dev/null; rmdir "$tmp" 2>/dev/null; }
  git worktree add -q -b "$dbranch" "$wt" origin/main || { echo "Stop: couldn't create the release folder."; exit 1; }
  ( cd "$wt" || exit 1
    add=$(printf '%s\n' "$list" | awk -F'\t' '$1!="D"{print $2}')
    del=$(printf '%s\n' "$list" | awk -F'\t' '$1=="D"{print $2}')
    [ -z "$add" ] || printf '%s\n' "$add" | tr '\n' '\0' | xargs -0 git checkout "origin/$pbranch" -- || exit 1
    [ -z "$del" ] || printf '%s\n' "$del" | tr '\n' '\0' | xargs -0 git rm -q -- || exit 1
  ) || { cleanup; echo "Stop: couldn't copy the files."; exit 1; }
  count=$(printf '%s\n' "$list" | wc -l | tr -d ' ')
  echo "Release $dbranch: $count files from $pbranch (run evidence left out):"
  printf '%s\n' "$list" | awk -F'\t' '{print $1}' | sort | uniq -c | sed 's/^/  /'
  if [ "$dry" = 1 ]; then echo "Dry run: nothing committed or pushed."; cleanup; exit 0; fi
  src=$(git rev-parse --short "origin/$pbranch")
  title="$( [ "$deploy" = 1 ] && printf '[deploy] ' )$name: deliver $date"
  ( cd "$wt" && git commit -q -m "$title" -m "Everything in $pdir/ from $pbranch ($src) except run evidence (docs/renders/**, *.log)." ) \
    || { cleanup; echo "Stop: the commit check refused (reason above)."; exit 1; }
  git -C "$wt" push -q -u origin "$dbranch" || { cleanup; echo "Stop: couldn't push $dbranch."; exit 1; }
  url=$(gh pr create --base main --head "$dbranch" --title "$title" --body "Release of \`$pdir/\` from \`$pbranch\` (\`$src\`): $count files. Run evidence (\`docs/renders/**\`, \`*.log\`) stays on the project branch.

Merge with \`scripts/deliver.sh merge $name\` (merges, then syncs main back into \`$pbranch\`).

🤖 Generated with [Claude Code](https://claude.com/claude-code)" 2>/dev/null)
  cleanup
  [ -n "$url" ] || { echo "Pushed $dbranch, but the PR couldn't be opened. Open it by hand."; exit 1; }
  echo "Pull request: $url"
  echo "Merge only when Apurva says so: scripts/deliver.sh merge $name"
  exit 0
fi

# merge
url=$(open_pr); [ -n "$url" ] || { echo "Stop: no open deliver PR for $name."; exit 1; }
gh pr merge "$url" --merge >/dev/null 2>&1 || true
[ "$(gh pr view "$url" --json state -q .state)" = MERGED ] || { echo "Stop: $url didn't merge (checks or conflicts). Nothing synced."; exit 1; }
head=$(gh pr view "$url" --json headRefName -q .headRefName)
echo "Merged: $url"
git fetch -q origin
git push -q origin --delete "$head" 2>/dev/null || true

# Sync main back into the project branch now, while both sides hold the same files.
[ -n "$pwt" ] || { echo "Note: no project folder (.work/$name) on this Mac; the next publish there syncs main."; exit 0; }
for l in "$(git rev-parse --path-format=absolute --git-common-dir)"/*.lock "$(git -C "$pwt" rev-parse --absolute-git-dir)"/*.lock; do
  [ -e "$l" ] && { echo "Stop (merged; project NOT synced): git lock file $l exists."; exit 1; }
done
(
  cd "$pwt" || exit 1
  git merge -q --ff-only "origin/$pbranch" 2>/dev/null || git merge-base --is-ancestor "origin/$pbranch" HEAD \
    || { echo "Stop (merged; project NOT synced): $pbranch on GitHub and the project folder have both moved. Publish from the folder."; exit 1; }
  if ! git merge -q --no-edit origin/main; then
    git merge --abort 2>/dev/null
    echo "Stop (merged; project NOT synced): main conflicts with $pbranch. The project folder had new edits since the release; tell Apurva."; exit 1
  fi
  git push -q origin "HEAD:refs/heads/$pbranch" || { echo "Stop (merged; synced locally, NOT pushed)."; exit 1; }
) || exit 1
echo "Synced: $pbranch now contains main (pushed). Next publishes won't conflict over the released files."
