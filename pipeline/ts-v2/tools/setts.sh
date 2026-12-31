#!/bin/bash
# setts.sh N : downloads voices of dlN.txt, writes spoken/script files, cuts pauses, then aligns (background log voN/run.log)
cd /home/user/traders_station; N=$1; mkdir -p raw$N vo$N/audio vo$N/src
while read n u; do curl -sS -o raw$N/$n.mp3 "$u" & done < dl$N.txt; wait
python3 - $N <<'P'
import os,sys
N=sys.argv[1]; X=__import__('importlib').import_module('tx'+N) if sys.path.insert(0,'.') is None else 0
S={k:' '.join(l.split('>>')[0].strip() for l in v.split('\n')) for k,v in {**X.K,**X.T}.items()}
open(f'vo{N}/spoken.py','w').write('S='+repr(S)); A=f'/home/user/arshad/t{N}c/'
for d in ('audio','src','web','out','captions','covers','build'): os.makedirs(A+d,exist_ok=True)
C={};P={}
for l in open(f'c{N}.txt'):
    k,l=l.strip().split('|',1); a,b=[x.strip() for x in l.split('>>')]
    if len(a.split())!=len(b.split()): print('WORDS',len(a.split()),len(b.split()),l)
    C.setdefault(k,[]).append(a);P.setdefault(k,[]).append(b)
open(A+'spoken.py','w').write('S='+repr({k:' '.join(v) for k,v in C.items()}))
open(A+'script.py','w').write('PARTS='+repr({k:' | '.join(v) for k,v in P.items()})+"\nVERS={'C':['hC','bC']}")
P
A=/home/user/arshad/t${N}c; python3 tools/tight.py .30 $(for k in hookM hookA hookB body bodyB; do echo raw$N/$k.mp3 vo$N/audio/$k.wav; done) $(for k in hC bC; do echo raw$N/$k.mp3 $A/audio/$k.wav; done); cp /home/user/arshad/t118c/align.py $A/
(OMP_NUM_THREADS=4 setsid nohup python3 /home/user/arshad/lib/forced.py $PWD/vo$N $A > vo$N/run.log 2>&1 &)
