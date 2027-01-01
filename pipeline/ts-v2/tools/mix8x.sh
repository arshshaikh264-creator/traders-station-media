#!/bin/bash
# mix82.sh reelDir V : voice + bed (0.075) + sfx at -14 LUFS, joined to the silent render
cd /home/user/traders_station/$1; V=$2; N=$(basename $1 | cut -c5-); case $N in 1[0-9][0-9]*) N=${N:0:3};; *) N=${N:0:2};; esac
# voice first to -15 LUFS (else the bed sits too close to it), sfx raised by the same step; bed at -20 LUFS with light ducking: about 9 dB under the voice, clearly heard on a phone (user, 29 Dec 2026: "background sound is missing")
B=$(ffmpeg -hide_banner -nostats -i audio/music_$V.wav -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk '{print -20-$2}')dB
ffmpeg -y -v error -i audio/voice$V.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "[0]aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-18dB:ratio=2:attack=5:release=120,loudnorm=I=-15:TP=-2:LRA=11,aresample=48000,asplit[v][vk];[1]volume=$B[m];[m][vk]sidechaincompress=threshold=0.06:ratio=2:attack=20:release=350[md];[2]volume=0.70[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
ffmpeg -y -v error -i out/silent_$V.mp4 -i audio/mix_$V.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest ../final$N/${N}_$V.mp4 && echo mixed $V
