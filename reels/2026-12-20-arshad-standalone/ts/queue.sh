#!/bin/bash
# after r40: r41 (E F only), r42, r43, r44 — each waits for its separated reference music
cd /tmp/claude-0/s/192500004830/scratchpad

for x in "r40 forging-casting-tailwind" "r41 ipo-breakout-watchlist E F" "r42 bank-cyber-attack-rbi-rule" "r43 bse-new-charges-2027" "r44 mutual-fund-kya-hai"; do
  set -- $x; R=$1; SL=$2; shift 2
  until ls refmus/${R}_ref_\(Instrumental\)*.wav >/dev/null 2>&1; do sleep 20; done; sleep 5
  python3 tsa/tools/alist.py $R scenes && python3 tsa/tools/alist.py $R synth && python3 tsa/tools/alist.py $R mix
  VS="${*:-A B C D E F}" tsa/runT.sh $R $SL
done
echo ALL_DONE
