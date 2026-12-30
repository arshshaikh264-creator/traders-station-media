#!/bin/bash
# toon3.sh reelDir V scenes.cjs : cartoon-cover-style reel, 4 parts, joined and mixed (needs voice, music, sfx ready)
cd /home/user/traders_station; export NODE_PATH=/opt/node22/lib/node_modules; N=$(python3 -c "import json;print(int(json.load(open('$1/web/tl_$2.json'))['duration']*60))"); mkdir -p $1/out; : > $1/out/l$2
for i in 0 1 2 3; do echo "file 'p$2$i.mp4'" >> $1/out/l$2; node toonvid/engine.cjs $1 $2 $3 full $((N*i/4)) $((N*(i+1)/4)) $1/out/p$2$i.mp4 > $1/out/p$2$i.log 2>&1 & done; wait
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $1/out/l$2 -c copy $1/out/silent_$2.mp4 && bash mix8x.sh $1 $2; echo "TOONDONE $1 $2 $N"
