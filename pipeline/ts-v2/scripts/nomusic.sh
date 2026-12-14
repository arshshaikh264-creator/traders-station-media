#!/bin/bash
# voice + SFX only (for in-app music), same video stream
V=$1; R=$(basename $(pwd)); 
ffmpeg -y -v error -i audio/voice$V.wav -i audio/sfx_$V.wav -filter_complex "[0]aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6[v];[1]volume=0.42[s];[v][s]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mixnm_$V.wav
ffmpeg -y -v error -i out/traders_station_${R}_${V}.mp4 -i audio/mixnm_$V.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/traders_station_${R}_${V}_nomusic.mp4
