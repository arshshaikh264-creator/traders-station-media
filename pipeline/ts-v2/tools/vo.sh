#!/bin/bash
# vo.sh outdir "key id?t=..." ... : download clone voice files, even out quiet lines (whisper/serious), 48 kHz mono wav
O=$1; shift; mkdir -p $O; for p in "$@"; do set -- $p; curl -sS -m 60 -o $O/$1.mp3 -w "$1 %{http_code} %{size_download}\n" "https://app.aiawaaz.io/api/audio/$2"; ffmpeg -v error -y -i $O/$1.mp3 -ac 1 -ar 48000 $O/$1.raw.wav; python3 $(dirname $0)/evenvoice.py $O/$1.raw.wav $O/$1.wav; done
