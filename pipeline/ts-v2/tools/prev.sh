#!/bin/bash
# prev.sh DIR V [hook] : stills late in every beat (hook = hook only), contact sheet -> stills/sheetV.jpg
cd /home/user/traders_station/reel$1; rm -f stills/$2_*.png
L=$(python3 - $1 $2 $3 <<'P'
import sys,json,importlib.util
d,v=sys.argv[1:3]; h=len(sys.argv)>3; sys.path.insert(0,'/home/user/traders_station/tools')
T=json.load(open('web/tl_%s.json'%v)); bs=T['bs']
sp=importlib.util.spec_from_file_location('s','spec.py');S=importlib.util.module_from_spec(sp);sp.loader.exec_module(S)
t=[.4,bs*.45,bs-.15]
if not h:
    for n,a,b,l in S.BEATS:
        b=min(b,T['duration']-bs-.6); t+= [bs+a+(b-a)*.45,bs+b-.2] if b-a>6 else [bs+b-.2]
    
print(' '.join('%.2f'%x for x in t))
P
)
V=$2 node render.cjs stills $L 2>&1 | grep -v "^done" | head; python3 sheet.py $2
