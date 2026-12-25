#!/bin/sh
# Setur dist/ á greinina gh-pages sem GitHub Pages les. Keyrt eftir npm run build.
set -e
cd "$(dirname "$0")/.."
T=$(mktemp -d)
git fetch -q origin gh-pages
# Laust vinnutré (--detach) svo leifar af fyrri birtingu sem halda greininni gh-pages stöðvi ekki næstu.
git worktree add -q --detach "$T/v" origin/gh-pages
( cd "$T/v" && git rm -rqf . && cp -r "$OLDPWD/dist/." . && touch .nojekyll && git add -A && { git diff --cached --quiet || git commit -qm "Birta síðuna

Co-Authored-By: Claude Code <noreply@anthropic.com>"; } && git push -q origin HEAD:gh-pages )
git worktree remove --force "$T/v"
