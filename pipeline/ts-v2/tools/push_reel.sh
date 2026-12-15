#!/bin/bash
# tools/push_reel.sh N slug "title" : export reel N to the repo, commit, rebase, push
N=$1; SLUG=$2; TITLE=$3; cd /home/user/traders_station
python3 tools/export_repo.py $N $SLUG > /dev/null && bash tools/export_src.sh $N > /dev/null || exit 1
cd /home/user/traders-station-media && git add -A && git commit -qm "Reel $N: $TITLE (versions A-C + source)

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Hm9dheHY7CZHSs1gjayZqG" || exit 1
for i in 1 2 3 4; do git fetch -q origin main && git rebase -q origin/main && git -c push.negotiate=true push -q origin main && break; sleep $((i*3)); done
git status -sb | head -1; git log --oneline -1
