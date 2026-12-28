#!/bin/bash
# mix82.sh reelDir V : voice + bed (0.075) + sfx at -14 LUFS, joined to the silent render
cd /home/user/traders_station/$1; V=$2; N=$(basename $1 | cut -c5-); case $N in 1[0-9][0-9]*) N=${N:0:3};; *) N=${N:0:2};; esac
B=0.075; [ -s audio/music_$V.vol ] && B=$(cat audio/music_$V.vol)
ffmpeg -y -v error -i audio/voice$V.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "[0]aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];[1]volume=$B[m];[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[md];[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
ffmpeg -y -v error -i out/silent_$V.mp4 -i audio/mix_$V.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest ../final$N/${N}_$V.mp4 && echo mixed $V
