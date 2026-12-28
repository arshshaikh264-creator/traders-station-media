#!/bin/bash
# hq/build.sh N clipsFolder : data -> scenes -> sound -> HQ look for all versions of a TS reel (folders reelN, reelN2, reelN3)
cd /home/user/traders_station; python3 build8x.py $1 >/dev/null || exit 1
for x in "MA $1" "B ${1}2" "C ${1}3"; do set -- $x; VERS=$1 python3 tools/listreel.py $2 tl; done
