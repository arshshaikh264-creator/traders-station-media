#!/bin/bash
# usage: sheet.sh out.jpg t1 t2 ... (renders stills, tiles 4 per row at half size)
cd "$(dirname "$0")"; out=$1; shift; rm -f stills/*.png; node render.cjs stills "$@" >/dev/null 2>&1
ls stills/*.png | sort > /tmp/claude-0/s/192500004830/scratchpad/r28/.l; n=$(wc -l < .l)
ffmpeg -v error -y $(sed 's/^/-i /' .l | tr '\n' ' ') -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[$i]scale=540:-1[v$i];"; done)$(for i in $(seq 0 $((n-1))); do printf "[v$i]"; done)xstack=inputs=$n:layout=$(python3 -c "
n=$n;print('|'.join(f'{(i%4)*540}_{(i//4)*960}' for i in range(n)))")" -frames:v 1 -q:v 3 "$out"
