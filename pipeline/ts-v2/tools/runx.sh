#!/bin/bash
# runx.sh N [N..] : render 7 versions per reel over 3 bodies (4 at a time), mix, collect into reelN/out
cd /home/user/traders_station; J=""; for n in "$@"; do J="$J$n $n M\n$n ${n}2 B\n$n ${n}3 C\n$n $n A\n$n ${n}2 E\n$n ${n}3 F\n$n $n D\n"; done
printf "$J" | xargs -P 4 -L1 sh -c 'cd reel$1 && V=$2 node render.cjs full > out/render_$2.log 2>&1 && ./mix.sh $2 > out/mix_$2.log 2>&1 && rm -f out/silent_$2.mp4; [ $0 = $1 ] || cp out/traders_station_reel$1_$2.mp4 ../reel$0/out/traders_station_reel$0_$2.mp4; echo "$0 $2 $(date +%T)" >> ../runx.log' 
echo ALLDONE >> runx.log
