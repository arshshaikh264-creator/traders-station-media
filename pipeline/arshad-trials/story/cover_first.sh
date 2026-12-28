#!/bin/bash
# cover_first.sh <in.mp4> <cover.jpg> <out.mp4>: put the designed cover on the first 3 frames (0.1 s).
# Why: posts made through vidIQ have no cover field, so Instagram shows the video's FIRST FRAME on the grid.
# The first 3 frames are replaced, not added: length, sound and caption timing stay the same.
set -e; I=$1; C=$2; O=$3
[ -f "$I" ] && [ -f "$C" ] && [ -n "$O" ] || { echo "usage: cover_first.sh in.mp4 cover.jpg out.mp4"; exit 1; }
S=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$I"); W=${S%x*}; H=${S#*x}
ffmpeg -v error -y -i "$I" -loop 1 -framerate 30 -t 0.2 -i "$C" -filter_complex "[1:v]scale=$W:$H:force_original_aspect_ratio=increase:flags=lanczos,crop=$W:$H,setsar=1[c];[0:v][c]overlay=0:0:enable='lt(n,3)':eof_action=pass,format=yuv420p[v]" -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 17 -maxrate 11M -bufsize 22M -bf 2 -g 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$O"
D1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$I"); D2=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$O")
echo "$O $(du -m "$O" | cut -f1)MB length $D1 -> $D2"
