#!/bin/bash
cd "$(dirname "$0")"
( bash runM.sh && ./final.sh M ) > out/pipeM.log 2>&1 &
bash runall.sh > out/runall.log 2>&1
for V in A B C D E F; do ./final.sh $V; done
wait; echo PIPE_DONE
