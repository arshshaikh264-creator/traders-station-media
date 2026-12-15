#!/bin/bash
# render hook variants n (look) in parallel batches of 3
cd "$(dirname "$0")"
run() { n=$1; v=$2; V=$v TLF=tl_h$n.json OUT=h$n PORT=$((4500+n)) node render.cjs full > out/log_h$n.txt 2>&1; }
run 2 B & run 3 A & run 4 B & wait
run 5 A & run 6 B & run 7 A & wait
echo all done
