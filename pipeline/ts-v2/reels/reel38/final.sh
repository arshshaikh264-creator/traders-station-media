#!/bin/bash
# usage: final.sh V -> out/final/arshad_day01_V.mp4 (cover as first 3 frames, audio +0.1s) + out/final/zoom/ (0.95 zoom-out for Trial)
cd "$(dirname "$0")"; V=$1; mkdir -p out/final/zoom
ENC="-c:v libx264 -preset slow -tune animation -profile:v high -pix_fmt yuv420p -crf 18 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart"
ffmpeg -y -v error -loop 1 -framerate 30 -i out/covers/arshad_day01_${V}_cover.jpg -frames:v 3 -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -preset slow -tune animation -profile:v high -crf 12 -r 30 out/cover_${V}.mp4
printf "file 'cover_${V}.mp4'\nfile 'part_${V}_p1.mp4'\nfile 'part_${V}_p2.mp4'\nfile 'part_${V}_p3.mp4'\nfile 'part_${V}_p4.mp4'\n" > out/flist_$V.txt
ffmpeg -y -v error -i audio/mix_$V.wav -af "adelay=100|100" audio/fmix_$V.wav
ffmpeg -y -v error -f concat -safe 0 -i out/flist_$V.txt -i audio/fmix_$V.wav -map 0:v -map 1:a $ENC -shortest out/final/arshad_day01_$V.mp4
ffmpeg -y -v error -i out/final/arshad_day01_$V.mp4 -filter_complex "[0:v]split[a][b];[a]scale=1080:1920,boxblur=24:2[bg];[b]scale=1026:1824:flags=lanczos[fg];[bg][fg]overlay=27:48,format=yuv420p[v]" -map "[v]" -map 0:a -c:a copy $ENC out/final/zoom/arshad_day01_$V.mp4
echo "$V final"
