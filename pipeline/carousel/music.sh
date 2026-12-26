#!/bin/bash
# Cover with music: 15 s video of slide 1 + an in-house bed (Instagram's API cannot add songs to photo carousels).
# usage: music.sh <slide-1.jpg> <bed id, e.g. educational-5> <out slide-1-music.mp4> <path to ts-v2/tools/beds.py>
set -e; T=$(mktemp -d); python3 "$4" demo "$2" "$T/b.wav"
ffmpeg -v error -y -loop 1 -framerate 30 -i "$1" -i "$T/b.wav" -t 15 -vf "scale=1080:1350:flags=lanczos,format=yuv420p" -af "loudnorm=I=-16:TP=-1.5,afade=t=in:d=0.4,afade=t=out:st=13.8:d=1.2" -c:v libx264 -preset medium -crf 16 -tune stillimage -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$3"
