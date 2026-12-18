#!/bin/bash
cd "$(dirname "$0")"; V=M
N=$(python3 -c "import json;t=json.load(open('web/tl_M.json'));print(round(t['duration']*30))"); q=$(( (N+3)/4 ))
for k in 1 2 3 4; do a=$(( (k-1)*q )); b=$(( k*q < N ? k*q : N )); V=M PI=$((k+4)) node render.cjs full $a $b p$k > out/log_M_$k 2>&1 & done; wait
./mix.sh M && echo "M done $(date +%T)"
