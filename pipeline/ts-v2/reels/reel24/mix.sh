#!/bin/bash
# mix voice + music bed + SFX at -14 LUFS (music ducks under the voice), then mux with the silent render. usage: ./mix.sh V
V=$1; cd "$(dirname "$0")"; D=$(python3 -c "import json;print(json.load(open('web/tl.json'))['duration'])")
ffmpeg -y -v error -i audio/voice.wav -i audio/music_$V.wav -i audio/sfx_$V.wav -filter_complex "\
[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:$D,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];\
[1]volume=0.20[m];[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[md];\
[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_$V.wav
ffmpeg -y -v error -i out/silent_$V.mp4 -i audio/mix_$V.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/arshad_reel24_trader_community_${V}.mp4
