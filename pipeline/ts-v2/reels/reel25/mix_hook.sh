#!/bin/bash
# mix hook variant: ./mix_hook.sh N   (voice_hN + music_hN + sfx_hN -> out/arshad_reel25_hookN.mp4 at -14 LUFS)
N=$1; cd "$(dirname "$0")"; D=$(python3 -c "import json;print(json.load(open('web/tl_h$N.json'))['duration'])")
ffmpeg -y -v error -i audio/voice_h$N.wav -i audio/music_h$N.wav -i audio/sfx_h$N.wav -filter_complex "\
[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:$D,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];\
[1]volume=0.20[m];[m][vk]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=350[md];\
[2]volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[o]" -map "[o]" -ar 48000 audio/mix_h$N.wav
ffmpeg -y -v error -i out/silent_h$N.mp4 -i audio/mix_h$N.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out/arshad_reel25_hook$N.mp4
