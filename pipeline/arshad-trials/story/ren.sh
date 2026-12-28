# ren.sh <reelDir> "<V|track>"... : render silent, sounds, mix
R=$1; shift; cd $R; export NODE_PATH=$(npm root -g)
for a in "$@"; do V=${a%%|*}; M=${a#*|}; R=$R V=$V node ../lib/render.cjs full > out/$V.log 2>&1; python3 ../lib/story/sfx.py $R $V; bash ../lib/story/mix.sh $R $V "$M" 0; [ -s out/final_$V.mp4 ] && rm -f out/silent_$V.mp4; echo "FIN $V"; done
