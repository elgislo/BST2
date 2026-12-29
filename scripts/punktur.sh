#!/bin/sh
# Git punktur, GitHub og útgáfa í einni skipun, aðeins af greininni main: sh scripts/punktur.sh "Skilaboð"
# Aðeins það sem er komið í git add fer með. Númerið reiknast sjálft.
set -e
S=$1; case $S in ''|*[!0-9]*) ;; *) S=$2 ;; esac # eldri notkun: punktur.sh 23 "Skilaboð"
stopp() { echo "EKKI ÚT: $1"; exit 1; }
[ -n "$S" ] || stopp 'skilaboð vantar'
[ "$(git branch --show-current)" = main ] || stopp "þú ert á greininni $(git branch --show-current), ekki main"
git fetch -q --tags origin
[ "$(git rev-list --count HEAD..origin/main)" = 0 ] || stopp 'main á GitHub er með nýrri breytingar. Keyra git pull --rebase'
[ -z "$(git ls-files -mo --exclude-standard)" ] || stopp 'óvistaðar breytingar sem eru ekki í git add. Bættu þeim við eða geymdu þær annars staðar'
npx tsc --noEmit && npm run build >/dev/null
git ls-files -m | grep -qvx public/leyfi.txt && stopp 'smíðin breytti fleiri skrám en public/leyfi.txt'; git add public/leyfi.txt
git diff --cached --quiet || git -c user.name=Liffaerin -c user.email=liffaerin@localhost commit -q -m "$S" -m "Co-Authored-By: Claude Code <noreply@anthropic.com>"
N=$(( $(git tag | sed -n 's/^punktur-//p' | sort -n | tail -1) + 1 ))
git tag "punktur-$N"
git push -q --atomic origin main "punktur-$N" || { git tag -d "punktur-$N"; stopp 'GitHub hafnaði ýtingunni'; }
sh scripts/birta.sh && echo "punktur-$N kominn út"
