#!/bin/bash
# b8.sh N : after setts.sh + dN.py + addsc.py: folders, timeline and sounds for M, A, B, and stills M, A, B (contact sheets in voicefeel)
cd /home/user/traders_station; N=$1; PV=$2; export NODE_PATH=/opt/node22/lib/node_modules; VF=/home/user/voicefeel
python3 - $N <<'P'
import json,os,shutil,sys
N=sys.argv[1]
h=json.load(open(f'vo{N}/src/heard.json')); json.dump({k:[[x[0],x[1]] for x in v] for k,v in h.items()},open(f'vo{N}/words_cut.json','w'),ensure_ascii=False)
for d in (f'reel{N}',f'reel{N}2'):
    for q in ('audio','web','out','stills'): os.makedirs(d+'/'+q,exist_ok=True)
os.makedirs('final'+N,exist_ok=True)
for a,b in (('hookM',''),('hookA',''),('body',''),('hookB','2'),('bodyB','2')): shutil.copy(f'vo{N}/audio/{a}.wav',f'reel{N}{b}/audio/{a}.wav')
shutil.copy(f'vo{N}/audio/bodyB.wav',f'reel{N}2/audio/body.wav')
P
cp -r reel$PV/web/. reel$N/web/; cp -r reel${PV}2/web/. reel${N}2/web/; find reel$N/web reel${N}2/web -name 'tl_*.json' -delete
python3 build8x.py $N | tail -2 || exit 1
for m in tl synth; do VERS=MA python3 tools/listreel.py $N $m | tail -2; VERS=B python3 tools/listreel.py ${N}2 $m | tail -2; done
python3 - $N <<'P'
import json,sys
N=sys.argv[1]
for r,vs in ((f'reel{N}','MA'),(f'reel{N}2','B')):
  for V in vs:
    d=json.load(open(f'{r}/web/tl_{V}.json')); c=[x['s'] for x in d['captions']]; D=d['duration'];c[0]=0; print(V,len(c),D)
    open(f'/home/user/voicefeel/st{V}.txt','w').write(' '.join(str(round(a+((c+[D])[i+1]-a)*.8,2)) for i,a in enumerate(c)))
P
