#!/bin/bash
# usage: mix.sh V  -> out/arshad_day02_V.mp4 (master) + out/zoom/arshad_day02_V.mp4 (0.95 zoom-out, blurred edges, for Trial posting)
cd "$(dirname "$0")"; V=$1; D=$(python3 -c "import json;print(json.load(open('web/tl_$V.json'))['duration'])")
ffmpeg -y -v error -i audio/voice_$V.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "\
[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:$D,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];\
[1]aresample=48000,aformat=channel_layouts=stereo,volume=0.70[m];[m][vk]sidechaincompress=threshold=0.08:ratio=2.5:attack=30:release=400[md];\
[2]aresample=48000,aformat=channel_layouts=stereo,volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
