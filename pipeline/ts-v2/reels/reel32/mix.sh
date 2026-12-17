#!/bin/bash
# voice + music bed (0.32, ducked under voice) + SFX, loudnorm -14 LUFS; mux with the downsampled render at CRF 18 (H.264 High), AAC 48 kHz 192k
cd "$(dirname "$0")"; D=88.8
ffmpeg -y -v error -i audio/voice.wav -i audio/music.wav -i audio/sfx.wav -filter_complex "\
[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:$D,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];\
[1]volume=0.32[m];[m][vk]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300[md];\
[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix.wav
printf "file 'part_p1.mp4'\nfile 'part_p2.mp4'\nfile 'part_p3.mp4'\nfile 'part_p4.mp4'\n" > out/list.txt
ffmpeg -y -v error -f concat -safe 0 -i out/list.txt -i audio/mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -tune animation -profile:v high -pix_fmt yuv420p -crf 18 -r 30 \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest out/arshad_day01_v2_street.mp4
