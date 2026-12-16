#!/bin/bash
# usage: ./sheet.sh V  -> stills/sheet_V.jpg (12 stills across the timeline)
V=$1; cd "$(dirname "$0")"; rm -f stills/${V}_*
O=$(python3 -c "import json;print(json.load(open('web/tl_$V.json'))['off'])")
TS=$(python3 -c "o=$O;print(' '.join(str(round(v,2)) for v in [1.0,3.6,o+3.0,o+8.5,o+13.0,o+19.0,o+22.0,o+26.5,o+30.0,o+33.5,o+35.6,o+5.5]))")
V=$V timeout 300 node render.cjs stills $TS > out/st_$V.log 2>&1
ls stills/${V}_* | sort -t_ -k2 -g > stills/list_$V.txt
IN=$(sed 's/^/-i /' stills/list_$V.txt | tr '\n' ' ')
FC="$(for i in $(seq 0 11); do printf "[$i]scale=270:480[s$i];"; done)$(for i in $(seq 0 11); do printf "[s$i]"; done)xstack=inputs=12:layout=$(python3 -c "print('|'.join(f'{(i%6)*270}_{(i//6)*480}' for i in range(12)))")"
ffmpeg -v error -y $IN -filter_complex "$FC" stills/sheet_$V.jpg
