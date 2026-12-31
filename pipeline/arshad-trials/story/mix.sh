#!/bin/bash
# mix.sh <reelDir> <version> <track> <start>: voice + ducked music, about -14 LUFS, joined to the silent video
cd $1; V=$2; M="/home/user/arshad/music/src/$3.mp3"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/v_$V.wav)
G=$(ffmpeg -hide_banner -ss $4 -t $D -i "$M" -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk -v g=${MG:-20} '{print -g-$2}')
[ -z "$G" ] && { echo "$V NO MUSIC FILE $M"; exit 1; }
ffmpeg -v error -y -i audio/v_$V.wav -ss $4 -t $D -i "$M" -i audio/sfx_$V.wav -filter_complex "[0]highpass=f=70,loudnorm=I=-15:TP=-2:LRA=11,aresample=48000,asplit[v][k];[1]aresample=48000,aformat=channel_layouts=stereo,volume=${G}dB,atrim=0:$D,afade=t=in:d=0.4,afade=t=out:st=$(echo "$D-1.4"|bc):d=1.4[m];[m][k]sidechaincompress=threshold=0.06:ratio=2:attack=15:release=350[mm];[v]aformat=channel_layouts=stereo[vv];[2]aformat=channel_layouts=stereo,volume=0.42[s];[vv][mm][s]amix=inputs=3:normalize=0,apad,atrim=0:$D[o]" -map "[o]" -ar 48000 audio/mix0_$V.wav
L=$(ffmpeg -hide_banner -i audio/mix0_$V.wav -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk '{print -14-$2}')
ffmpeg -v error -y -i audio/mix0_$V.wav -af "volume=${L}dB,alimiter=limit=.84:level=false" -ar 48000 audio/mix_$V.wav
[ -z "$G" ] && { echo "$V NO MUSIC FILE $M"; exit 1; }
[ -f out/silent_$V.mp4 ] && ffmpeg -v error -y -i out/silent_$V.mp4 -i audio/mix_$V.wav -c:v libx264 -preset veryfast -crf 20 -maxrate 9M -bufsize 16M -pix_fmt yuv420p -c:a aac -b:a 256k -shortest -movflags +faststart out/final_$V.mp4
echo "$V $3 $D gain $G lift $L"
