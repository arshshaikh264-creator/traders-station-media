#!/bin/bash
# still.sh reelDir V [tiles across] : one still per scene (near its end) -> reelDir/prev_V.jpg
cd /home/user/traders_station; export NODE_PATH=/opt/node22/lib/node_modules; T=$(python3 - $1 $2 <<'P'
import json,sys
R,V=sys.argv[1:]; d=json.load(open(f'{R}/web/tl_{V}.json')); D=d['duration']; n=int(D/1.9); print(*[round(.3+i*(D-.6)/n,1) for i in range(n+1)])
P
); mkdir -p $1/stills; rm -f $1/stills/$2_*.jpg; R=$1 V=$2 node render.cjs stills $T | grep -v done; montage $1/stills/$2_*.jpg -resize 216x -tile ${3:-11}x -geometry +3+3 $1/prev_$2.jpg; echo $1 $2 ok
