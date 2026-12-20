#!/bin/bash
# usage: VS="A B ..." tsa/runT.sh rNN slug -> rNN/ts/out/final/arshad_<slug>_V.mp4 + zoom2/ (Traders Station look, @arshad_76__)
R=$1; SL=$2; RI=$(( ${R#r} - 39 )); cd /tmp/claude-0/s/192500004830/scratchpad/$R/ts; mkdir -p out/final/zoom2
ENC="-c:v libx264 -preset slow -tune animation -profile:v high -pix_fmt yuv420p -crf 18 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart"
for V in ${VS:-A B C D E F}; do
  [ -s out/final/zoom2/arshad_${SL}_$V.mp4 ] && { echo "$R $V skip (exists)"; continue; }
  if [ "$(cat out/log_${V}_[1234] 2>/dev/null | grep -c '^done')" = 4 ]; then echo "$R $V parts done"; else
  N=$(python3 -c "import json;t=json.load(open('web/tl_$V.json'));print(round(t['duration']*30))"); q=$(( (N+3)/4 ))
  for k in 1 2 3 4; do a=$(( (k-1)*q )); b=$(( k*q < N ? k*q : N )); V=$V PI=$k RI=$RI ROOT=$PWD node render.cjs part $a $b p$k > out/log_${V}_$k 2>&1 & done; wait
  fi
  CT=$(python3 -c "import json;t=json.load(open('web/tl_$V.json'));print(round(t['bs']-.35,2))")
  V=$V PI=5 RI=$RI ROOT=$PWD node render.cjs cover $CT > out/log_${V}_cov 2>&1
  ffmpeg -y -v error -loop 1 -framerate 30 -i out/cover_$V.png -frames:v 3 -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -preset slow -tune animation -profile:v high -crf 12 -r 30 out/cover_${V}.mp4
  printf "file 'cover_${V}.mp4'\nfile 'part_${V}_p1.mp4'\nfile 'part_${V}_p2.mp4'\nfile 'part_${V}_p3.mp4'\nfile 'part_${V}_p4.mp4'\n" > out/flist_$V.txt
  O=out/final/arshad_${SL}_$V.mp4
  ffmpeg -y -v error -f concat -safe 0 -i out/flist_$V.txt -i audio/fmix_$V.wav -map 0:v -map 1:a $ENC -shortest out/tmp_final_$V.mp4 && mv out/tmp_final_$V.mp4 $O
  case $V in A) FW=966;FH=1717;FX=52;FY=104;; B) FW=998;FH=1774;FX=30;FY=80;; C) FW=978;FH=1739;FX=58;FY=70;; D) FW=1008;FH=1792;FX=46;FY=100;; E) FW=958;FH=1703;FX=36;FY=124;; F) FW=988;FH=1756;FX=68;FY=90;; esac
  ffmpeg -y -v error -i $O -filter_complex "[0:v]split[a][b];[a]scale=1080:1920,boxblur=24:2[bg];[b]scale=${FW}:${FH}:flags=lanczos[fg];[bg][fg]overlay=${FX}:${FY},format=yuv420p[v]" -map "[v]" -map 0:a -c:a copy $ENC out/tmp_zoom_$V.mp4 && mv out/tmp_zoom_$V.mp4 out/final/zoom2/arshad_${SL}_$V.mp4
  echo "$R $V FINAL $(date +%T)"
done
echo "$R T_DONE"
