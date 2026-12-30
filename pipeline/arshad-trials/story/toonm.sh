#!/bin/bash
# toonm.sh <reelDir> <scenes.cjs> <out.mp4> <audioFrom.mp4|track name> : M version in the cover cartoon style (toonvid engine), 4 parts; sound taken as it is from a finished video, or mixed new
R=$1; E=/home/user/traders_station/toonvid; export NODE_PATH=/opt/node22/lib/node_modules; mkdir -p $R/out; : > $R/out/lM
case $R in *arshad*) export HANDLE=@arshad_76__;; esac
N=$(python3 -c "import json;t=json.load(open('$R/web/tl_M.json'));print(int(t['duration']*t['fps']))")
for i in 0 1 2 3; do echo "file 'tM$i.mp4'" >> $R/out/lM; node $E/engine.cjs $R M $E/$2 full $((N*i/4)) $((N*(i+1)/4)) $R/out/tM$i.mp4 > $R/out/tM$i.log 2>&1 & done; wait
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $R/out/lM -c copy $R/out/silent_M.mp4
if [ -f "$4" ]; then ffmpeg -nostdin -v error -y -i $R/out/silent_M.mp4 -i "$4" -map 0:v -map 1:a -c copy -movflags +faststart -shortest $3
else cd /home/user/arshad; python3 lib/story/sfx.py $R M; bash lib/story/mix.sh $R M "$4" 0; fi
echo "TOONM $R"
