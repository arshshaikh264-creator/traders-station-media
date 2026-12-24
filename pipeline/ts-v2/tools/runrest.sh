#!/bin/bash
# finish list: "mode main dir version" ; mode mix = only mix an already complete silent video
cd /home/user/traders_station
printf '%s\n' "mix 76 76 M" "mix 76 763 C" "full 76 76 A" "full 76 76 D" "full 76 762 E" "full 76 763 F" "full 78 783 C" "full 78 783 F" | xargs -P 4 -L1 sh -c 'cd reel$2 || exit; if [ $0 = full ]; then V=$3 node render.cjs full > out/render_$3.log 2>&1 || { echo "$1 $3 RENDER FAILED" >> ../runx2.log; exit; }; fi; ./mix.sh $3 > out/mix_$3.log 2>&1 || { echo "$1 $3 MIX FAILED" >> ../runx2.log; exit; }; rm -f out/silent_$3.mp4; [ $1 = $2 ] || cp out/traders_station_reel$2_$3.mp4 ../reel$1/out/traders_station_reel$1_$3.mp4; echo "$1 $3 $(date +%T)" >> ../runx2.log' 
sed -n '1,$p' runx2.log
