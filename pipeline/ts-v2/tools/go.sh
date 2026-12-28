#!/bin/bash
# go.sh N folderB folderC clipsDir [parts] : timeline, sounds and HQ look of one reel
cd /home/user/traders_station; export NODE_PATH=$(npm root -g); N=$1; CL=$4; python3 build8x.py $N 2>&1 | tail -4
for x in "MA $N" "B $2" "C $3"; do set -- $x; case "${DO:-MABC}" in *${1:0:1}*) ;; *) continue;; esac; VERS=$1 python3 tools/listreel.py $2 tl | tail -1; VERS=$1 python3 tools/listreel.py $2 synth 2>&1 | tail -1; cp reel97/web/{core.js,kitA.js} reel$2/web/; python3 hq/hq.py reel$2 $CL; python3 tools/safe.py reel$2; done
