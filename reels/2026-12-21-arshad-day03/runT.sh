#!/bin/bash
# Day 3 M (no hand, slow pacing) + trials A-F: new host, safe zone, text-only watermark -> out/final/ + out/final/zoom2/ (per-version zoom for Trial)
cd "$(dirname "$0")"
ENC="-c:v libx264 -preset slow -tune animation -profile:v high -pix_fmt yuv420p -crf 18 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart"
# per version: music/sfx -> mix -> fmix (+0.1 s for the cover frames)
for V in ${VS:-M A B C D E F}; do
  python3 audio/synth45.py $V && ./mix.sh $V && ffmpeg -y -v error -i audio/mix_$V.wav -af "adelay=100|100" audio/fmix_$V.wav
  N=$(python3 -c "import json;t=json.load(open('web/tl_$V.json'));print(round(t['duration']*30))"); q=$(( (N+3)/4 ))
  for k in 1 2 3 4; do a=$(( (k-1)*q )); b=$(( k*q < N ? k*q : N )); V=$V PI=$k node render_nh.cjs full $a $b p$k > out/log_${V}_$k 2>&1 & done; wait
  ffmpeg -y -v error -loop 1 -framerate 30 -i out/covers/arshad_day03_${V}_cover.jpg -frames:v 3 -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -preset slow -tune animation -profile:v high -crf 12 -r 30 out/cover_${V}.mp4
  printf "file 'cover_${V}.mp4'\nfile 'part_${V}_p1.mp4'\nfile 'part_${V}_p2.mp4'\nfile 'part_${V}_p3.mp4'\nfile 'part_${V}_p4.mp4'\n" > out/flist_$V.txt
  O=out/final/arshad_day03_$V.mp4; [ $V = M ] && O=out/final/arshad_day03_M.mp4
  ffmpeg -y -v error -f concat -safe 0 -i out/flist_$V.txt -i audio/fmix_$V.wav -map 0:v -map 1:a $ENC -shortest $O
  case $V in M) FW=972;FH=1728;FX=50;FY=110;; A) FW=1004;FH=1786;FX=30;FY=70;; B) FW=950;FH=1690;FX=90;FY=150;; C) FW=1016;FH=1804;FX=40;FY=60;; D) FW=962;FH=1708;FX=70;FY=90;; E) FW=994;FH=1766;FX=62;FY=130;; F) FW=982;FH=1748;FX=28;FY=100;; esac
  ffmpeg -y -v error -i $O -filter_complex "[0:v]split[a][b];[a]scale=1080:1920,boxblur=24:2[bg];[b]scale=${FW}:${FH}:flags=lanczos[fg];[bg][fg]overlay=${FX}:${FY},format=yuv420p[v]" -map "[v]" -map 0:a -c:a copy $ENC out/final/zoom2/arshad_day03_$V.mp4
  echo "$V FINAL $(date +%T)"
done
echo T_DONE
