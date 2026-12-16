#!/bin/bash
# usage: mix.sh V  -> out/arshad_trader_group_V.mp4 (master) + out/zoom/arshad_trader_group_V.mp4 (0.95 zoom-out, blurred edges, for Trial posting)
cd "$(dirname "$0")"; V=$1; D=$(python3 -c "import json;print(json.load(open('web/tl_$V.json'))['duration'])")
ffmpeg -y -v error -i audio/voice_$V.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "\
[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:$D,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];\
[1]volume=0.32[m];[m][vk]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300[md];\
[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
printf "file 'part_${V}_p1.mp4'\nfile 'part_${V}_p2.mp4'\nfile 'part_${V}_p3.mp4'\nfile 'part_${V}_p4.mp4'\n" > out/list_$V.txt
ENC="-c:v libx264 -preset slow -tune animation -profile:v high -pix_fmt yuv420p -crf 18 -r 30 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest"
ffmpeg -y -v error -f concat -safe 0 -i out/list_$V.txt -i audio/mix_$V.wav -map 0:v -map 1:a $ENC out/arshad_trader_group_$V.mp4
mkdir -p out/zoom; ffmpeg -y -v error -i out/arshad_trader_group_$V.mp4 -filter_complex "[0:v]split[a][b];[a]scale=1080:1920,boxblur=24:2[bg];[b]scale=1026:1824:flags=lanczos[fg];[bg][fg]overlay=27:48,format=yuv420p[v]" -map "[v]" -map 0:a -c:a copy $ENC out/zoom/arshad_trader_group_$V.mp4
