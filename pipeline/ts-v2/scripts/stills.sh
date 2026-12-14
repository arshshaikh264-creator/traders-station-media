#!/bin/bash
V=$1
L=$(python3 -c "
import json;T=json.load(open('web/tl_$V.json'));bs=T['bs'];C=T['cuts']
f=lambda t: t-sum(min(b,t)-a for a,b in C if a<t)
h=[1,3.5,5.5,7.5,9.5] if '$V'=='D' else [1,3,5,7.2,8.5]
b=[1,3,5.5,8,10,12.5,15,17,19.5,22,25.5,28.5,31,33.5,34.8,37,39.5,42,44.5,47,49.8,51.5,53.5,56]
print(' '.join(str(v) for v in [v for v in h if v<bs]+[round(bs+f(v),2) for v in b]))")
V=$V node render.cjs stills $L 2>&1 | grep -v "^done" | head; python3 sheet.py $V
