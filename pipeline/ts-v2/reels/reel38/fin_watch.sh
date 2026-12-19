#!/bin/bash
cd "$(dirname "$0")"; mkdir -p post
for V in A B C D E F; do
  until grep -q "^$V done" out/runall.log; do sleep 20; done
  ./final.sh $V && cp out/final/zoom/arshad_day01_$V.mp4 post/ && echo "$V READY $(date +%T)"
done
echo ALL_READY
