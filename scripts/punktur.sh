#!/bin/sh
# Git punktur, GitHub og útgáfa í einni skipun: sh scripts/punktur.sh 23 "Skilaboð"
set -e
npx tsc -b --noEmit && npm run build >/dev/null
git add -A && git -c user.name=Liffaerin -c user.email=liffaerin@localhost commit -q -m "$2" -m "Co-Authored-By: Claude Code <noreply@anthropic.com>"
git tag "punktur-$1" && git push -q origin main --tags && sh scripts/birta.sh && echo "punktur-$1 kominn út"
