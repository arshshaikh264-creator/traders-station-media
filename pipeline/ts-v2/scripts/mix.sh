#!/bin/bash
# mix voice+music+sfx at -14 LUFS, and bake a slight per-variant zoom-out (edge filled with a blurred copy of the frame: no border)
V=$1; cd /home/user/traders_station/reel11
Z=$(python3 -c "print({'A':.96,'B':.95,'C':.97,'D':.94}['$V'])")
ffmpeg -y -v error -i audio/voice$V.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "\
[0]aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];\
[1]volume=0.20[m];[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[md];\
[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
ffmpeg -y -v error -i out/silent_$V.mp4 -i audio/mix_$V.wav -filter_complex "\
[0:v]split[a][b];[a]scale=1080:1920,gblur=sigma=40[bg];[b]scale=trunc(1080*$Z/2)*2:trunc(1920*$Z/2)*2:flags=lanczos[fg];\
[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v]" -map "[v]" -map 1:a -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -movflags +faststart -shortest out/traders_station_reel11_${V}.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 out/traders_station_reel11_${V}.mp4
