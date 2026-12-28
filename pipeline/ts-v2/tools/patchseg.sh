#!/bin/bash
# patchseg.sh reelDir V f0 f1 : render frames f0..f1 again (widened to key frames) and join them into the finished silent render without encoding the rest again
cd /home/user/traders_station; export NODE_PATH=$(npm root -g); D=$1; V=$2; O=$D/out; W=$(mktemp -d); f=$O/silent_$V.mp4
read K1 K2 N <<< $(ffprobe -v error -select_streams v -show_entries packet=pts_time,flags -of csv=p=0 $f | python3 -c "
import sys
a,b=$3,$4;k=[];n=0
for l in sys.stdin:
    p=l.strip().split(',');n+=1
    if 'K' in p[1]:k.append(round(float(p[0])*60))
k=sorted(k);print(max(x for x in k if x<=a),min([x for x in k if x>=b]+[n]),n)")
F0=$K1 F1=$K2 OUT=seg_$V.mp4 R=$D V=$V node render.cjs full >/dev/null 2>$W/err || { cat $W/err; exit 1; }
s=$K1,$K2; [ $K1 = 0 ] && s=$K2; [ $K2 = $N ] && s=$K1
ffmpeg -v error -i $f -map 0:v -c copy -f segment -segment_frames $s -reset_timestamps 1 $W/p%d.mp4
[ $K1 = 0 ] && mv $O/seg_$V.mp4 $W/p0.mp4 || mv $O/seg_$V.mp4 $W/p1.mp4
for i in 0 1 2; do [ -f $W/p$i.mp4 ] && echo "file '$W/p$i.mp4'"; done > $W/l; ffmpeg -v error -y -f concat -safe 0 -i $W/l -c copy -movflags +faststart $W/j.mp4
M=$(ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $W/j.mp4); echo "$D $V keys $K1-$K2 frames $N -> $M"; [ "$M" = "$N" ] && cp $W/j.mp4 $f
