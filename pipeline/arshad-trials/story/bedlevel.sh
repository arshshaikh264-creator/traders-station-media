#!/bin/bash
# bedlevel.sh <reelDir> <V> <track> <bedLUFS> <ratio> <threshold>: loudness of the music alone, as it sits under the voice
cd $1; M="/home/user/arshad/music/src/$3.mp3"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/v_$2.wav)
G=$(ffmpeg -hide_banner -t $D -i "$M" -af ebur128 -f null - 2>&1 | grep 'I:' | tail -1 | awk -v b=$4 '{print b-$2}')
ffmpeg -hide_banner -i audio/v_$2.wav -t $D -i "$M" -filter_complex "[0]highpass=f=70,loudnorm=I=-15:TP=-2:LRA=7,aresample=48000[k];[1]aresample=48000,aformat=channel_layouts=stereo,volume=${G}dB[m];[m][k]sidechaincompress=threshold=$6:ratio=$5:attack=15:release=350,ebur128" -f null - 2>&1 | grep 'I:' | tail -1 | awk -v n="$2 $4 r$5" '{print n, "bed under voice", $2}'
