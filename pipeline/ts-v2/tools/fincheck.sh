#!/bin/bash
# fincheck.sh N : duration, size, fps, loudness and a frame strip for all 7 finals of reel N
cd /home/user/traders_station/reel$1/out; O=/tmp/claude-0/s/508360055299/scratchpad/fc$1; mkdir -p $O
chk(){ f=traders_station_reel$1_$2.mp4; i=$(ffprobe -v 0 -select_streams v -show_entries stream=width,height,r_frame_rate:format=duration -of csv=p=0 $f | tr '\n' ' '); l=$(ffmpeg -nostats -i $f -vn -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | tr -s ' '); e=$(python3 -c "import json;print([json.load(open(p))['duration'] for p in __import__('glob').glob('/home/user/traders_station/reel$1*/web/tl_$2.json')])"); echo "$2 $i exp$e $l $(du -h $f|cut -f1)"
 D=$(ffprobe -v 0 -show_entries format=duration -of csv=p=0 $f); for k in 0 1 2 3 4 5 6 7; do t=$(python3 -c "print([2,$D*.18,$D*.31,$D*.44,$D*.57,$D*.7,$D*.83,$D-1.5][$k])"); ffmpeg -y -v error -ss $t -i $f -frames:v 1 -vf scale=216:-1 $3/$2_$k.png; done; }
export -f chk; printf '%s\n' M A B C D E F | xargs -P 3 -I{} bash -c "chk $1 {} $O"
montage $(for v in M A B C D E F; do ls $O/${v}_?.png; done) -tile 14x4 -geometry 135x240+1+1 $O/all.jpg
