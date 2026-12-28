#!/bin/bash
# par3.sh reelDir V [parts] : render in parallel parts, join, mix
cd /home/user/traders_station; export NODE_PATH=/opt/node22/lib/node_modules R=$1 V=$2; P=${3:-3}; N=$(python3 -c "import json;print(int(json.load(open('$1/web/tl_$2.json'))['duration']*60))"); mkdir -p $1/out; rm -f $1/out/l$V
for i in $(seq 0 $((P-1))); do a=$((N*i/P)); b=$((N*(i+1)/P)); echo "file 'p$V$i.mp4'" >> $1/out/l$V; (F0=$a F1=$b OUT=p$V$i.mp4 node render.cjs full > $1/out/p$V$i.log 2>&1) & done; wait
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $1/out/l$V -c copy $1/out/silent_$V.mp4 && bash mix8x.sh $1 $V && for i in $(seq 0 $((P-1))); do rm -f $1/out/p$V$i.mp4; done; rm -f $1/out/silent_$V.mp4; echo "PARDONE $1 $V $N"
