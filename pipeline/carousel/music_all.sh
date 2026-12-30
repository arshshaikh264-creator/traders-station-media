#!/bin/bash
# OLD, do not use: the song restarted on every slide (user, 30 Dec 2026). Use music_flow.py, where the song continues.
# Music on EVERY slide (user, 27 Dec 2026: "In carousel music is only on first slide ? Make this correct").
# Instagram's API cannot add a song to a photo carousel, so every slide becomes a 15 s video with the SAME track.
# usage: music_all.sh <music: slide-1-music.mp4 or .m4a/.wav> <out dir> <slide 1 jpg> <slide 2 jpg> ...   (slides in order)
# makes <out dir>/slide-1-music.mp4, slide-2-music.mp4, ... ; stops if any file has no sound, wrong size or wrong length
set -euo pipefail; m=$(realpath "$1"); o=$2; shift 2; mkdir -p "$o"; t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
ffmpeg -v error -y -i "$m" -map 0:a:0 -vn -t 15 -c:a aac -b:a 192k -ar 48000 "$t/a.m4a"
i=0; for s in "$@"; do i=$((i+1))
 ffmpeg -v error -y -loop 1 -framerate 30 -i "$s" -i "$t/a.m4a" -map 0:v:0 -map 1:a:0 -t 15 -vf "scale=1080:1350:flags=lanczos,format=yuv420p" -c:v libx264 -preset medium -crf 16 -tune stillimage -c:a copy -movflags +faststart "$t/$i.mp4"
 w=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$t/$i.mp4"); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$t/$i.mp4")
 v=$(ffmpeg -hide_banner -i "$t/$i.mp4" -af volumedetect -vn -f null - 2>&1 | sed -n 's/.*mean_volume: \(.*\) dB/\1/p')
 python3 -I -c "import sys;w,d,v=sys.argv[1:];sys.exit(0 if w=='1080,1350' and 14<float(d)<15.6 and float(v)>-40 else 1)" "$w" "$d" "$v" || { echo "BAD slide $i: $w $d s $v dB"; exit 1; }
 mv "$t/$i.mp4" "$o/slide-$i-music.mp4"; echo "ok slide-$i-music.mp4 $d s $v dB"
done
