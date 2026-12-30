#!/bin/bash
# toon.sh <rNN> <scenes.cjs> <track> : B version in the cover cartoon style (engine in traders_station/toonvid), 3 parts, sounds, mix
cd /home/user/arshad; R=$PWD/$1; E=/home/user/traders_station/toonvid; export NODE_PATH=/opt/node22/lib/node_modules HANDLE=@arshad_76__
N=$(python3 -c "import json;print(int(json.load(open('$R/web/tl_B.json'))['duration']*30))"); mkdir -p $R/out; : > $R/out/lB; node $E/engine.cjs $R B $E/$2 cues
for i in 0 1 2; do echo "file 'pB$i.mp4'" >> $R/out/lB; node $E/engine.cjs $R B $E/$2 full $((N*i/3)) $((N*(i+1)/3)) $R/out/pB$i.mp4 > $R/out/pB$i.log 2>&1 & done; wait
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $R/out/lB -c copy $R/out/silent_B.mp4; python3 lib/story/sfx.py $R B; bash lib/story/mix.sh $R B "$3" 0; echo "TOONFIN $1"
