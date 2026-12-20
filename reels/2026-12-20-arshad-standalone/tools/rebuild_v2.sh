#!/bin/bash
# v2 rebuild (20 Dec): synced captions, fixed pauses, audible music. r44 first.
cd /tmp/claude-0/s/192500004830/scratchpad; export HF_HUB_OFFLINE=1
for x in "r44 mutual-fund-kya-hai" "r43 bse-new-charges-2027" "r42 bank-cyber-attack-rbi-rule" "r41 ipo-breakout-watchlist E F" "r40 forging-casting-tailwind"; do
  set -- $x; R=$1; SL=$2; shift 2; A=$R/audio
  echo "== $R start $(date +%T)"
  [ -f $A/body_v1.wav ] || { cp $A/body.wav $A/body_v1.wav; for i in 1 2 3 4 5 6; do cp $A/hook$i.wav $A/hook${i}_v1.wav; done; mkdir -p $R/web_v1; cp $R/web/tl_*.json $R/web_v1/; }
  (cd standalone && python3 buildS.py $R) 2>&1 | grep -v -i -E "warn|Loading weights" || exit 1
  python3 tsa/tools/tmap.py $R 2>&1 | grep -v -i -E "warn|Loading weights"
  for s in tl scenes synth mix; do python3 tsa/tools/alist.py $R $s || exit 1; done
  O=$R/ts/out; [ -d $O/final_v1 ] || { mv $O/final $O/final_v1; }; mkdir -p $O/final/zoom2; rm -f $O/part_* $O/log_* $O/cover_* $O/flist_*
  VS="${*:-A B C D E F}" tsa/runT.sh $R $SL
done
echo ALL_V2_DONE
