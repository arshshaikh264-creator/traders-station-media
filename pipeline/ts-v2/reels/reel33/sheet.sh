#!/bin/bash
# usage: V=X sheet.sh out.jpg t1 t2 ...
cd "$(dirname "$0")"; out=$1; shift; rm -f stills/s_${V}_*.png; V=$V PI=${PI:-0} node render.cjs stills "$@" 2>&1 | grep -E "ERR|PAGE" | head
ls stills/s_${V}_*.png | sort > .l_$V; n=$(wc -l < .l_$V)
ffmpeg -v error -y $(sed 's/^/-i /' .l_$V | tr '\n' ' ') -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i]scale=540:-1[v$i];"; done)$(for i in $(seq 0 $((n-1))); do printf "[v$i]"; done)xstack=inputs=$n:layout=$(python3 -c "
n=$n;print('|'.join(f'{(i%4)*540}_{(i//4)*960}' for i in range(n)))")" -frames:v 1 -q:v 3 "$out"
