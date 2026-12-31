#!/bin/bash
# mixb.sh reelDir V extra_dB : the same mix as mix8x.sh with the music raised by extra_dB; picture taken from the finished file
D=$1; V=$2; X=$3; N=${D#reel}; N=${N:0:3}; cd /home/user/traders_station/$D
B=$(ffmpeg -hide_banner -nostats -i audio/music_$V.wav -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk -v x=$X '{print -20-$2+x}')dB
ffmpeg -nostdin -y -v error -i audio/voice$V.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "[0]aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-18dB:ratio=2:attack=5:release=120,loudnorm=I=-15:TP=-2:LRA=11,aresample=48000,asplit[v][vk];[1]volume=$B,alimiter=limit=0.5:level=false[m];[m][vk]sidechaincompress=threshold=0.06:ratio=2:attack=20:release=350[md];[2]volume=0.70[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
ffmpeg -nostdin -y -v error -i ../final$N/${N}_$V.mp4 -i audio/mix_$V.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/x_$V.mp4 && mv out/x_$V.mp4 ../final$N/${N}_$V.mp4 && echo mixed $V $B
