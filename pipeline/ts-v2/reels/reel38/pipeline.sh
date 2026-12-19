#!/bin/bash
cd "$(dirname "$0")"
bash runM.sh > out/runM.log 2>&1 && ./final.sh M >> out/runM.log 2>&1 && echo "M FINAL $(date +%T)" >> out/runM.log
bash runall.sh > out/runall.log 2>&1
for V in A B C D E F; do ./final.sh $V; echo "$V FINAL $(date +%T)"; done
echo PIPE_DONE
