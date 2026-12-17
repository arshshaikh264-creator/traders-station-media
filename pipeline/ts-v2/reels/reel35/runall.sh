#!/bin/bash
cd "$(dirname "$0")"
for V in A B C D E F; do
  N=$(python3 -c "import json;t=json.load(open('web/tl_$V.json'));print(round(t['duration']*30))"); q=$(( (N+3)/4 ))
  for k in 1 2 3 4; do a=$(( (k-1)*q )); b=$(( k*q < N ? k*q : N )); V=$V PI=$k node render.cjs full $a $b p$k > out/log_${V}_$k 2>&1 & done; wait
  ./mix.sh $V && echo "$V done $(date +%T)"
done
