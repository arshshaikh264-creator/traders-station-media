#!/bin/bash
# tools/run_reel.sh N : render A-C in parallel, then mix (full mix only), then mark done
R=/home/user/traders_station/reel$1; cd $R
for v in A B C; do V=$v node render.cjs full > out/render_$v.log 2>&1 & done; wait
for v in A B C; do ./mix.sh $v; done > out/mix.log 2>&1
rm -f out/silent_*.mp4; echo DONE > out/reel.done
