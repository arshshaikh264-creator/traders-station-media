"""Short spec helpers: text with '|' chunks -> captions timed from the voice; phrases -> times."""
import re, os, random
from align import Script
R='/home/user/traders_station/reel'
def _s(n,f,txt): return Script(f'{R}{n}/audio/{f}.wav',[c.strip() for c in txt.replace('\n',' ').split('|') if c.strip()])
def clean(c): return re.sub(r'[.,:]+(\*?)$',r'\1',re.sub(r'\*([^*]+)\*([,.:?!]+)',r'*\1\2*',c))
def caps(s):
    o=[(t,clean(d)) for t,d in s.caps]; return [(max(0.0 if i==0 else .05,t),d) for i,(t,d) in enumerate(o)]
def body(n,txt): return _s(n,'body',txt)
def hooks(n,d):
    o={}
    for v,txt in d.items(): o[v]=_s(n,'hook'+v,txt)
    return o
def fit(s,mx=128,W=930):
    k=sum(.42 if c in " ·.,:!'|1" else 1.35 if ord(c)>0x2190 else .80 if c not in 'MW' else 1.0 for c in s); return min(mx,int(W/k))
def beats(S,rows):
    """rows: (phrase, LABEL, small, big, color[,maxsize])"""
    ts=[0]+[max(0,round(S.at(*(r[0] if isinstance(r[0],tuple) else (r[0],)))-.08,2)) for r in rows[1:]]
    B=[[f'b{i+1}',ts[i],ts[i+1] if i+1<len(ts) else 999,r[1]] for i,r in enumerate(rows)]
    H={f'b{i+1}':[(ts[i],r[2],40,'gr'),(round(ts[i]+.1,2),r[3],fit(r[3],r[5] if len(r)>5 else 128),r[4])] for i,r in enumerate(rows)}
    return B,H
def ohlc(closes,seed=3,span=9,vol=1.0):
    r=random.Random(seed); e=None; o=closes[0]-.6; out=[]; k=2/(span+1); e=closes[0]-1.2
    for c in closes:
        h=max(o,c)+r.random()*vol; l=min(o,c)-r.random()*vol; e=c*k+e*(1-k); out.append([round(v,2) for v in (o,h,l,c,e)]); o=c+(r.random()-.5)*.3*vol
    return out
def path(pts,seed=5,nz=.5):
    r=random.Random(seed); o=[]
    for (i,a),(j,b) in zip(pts,pts[1:]):
        for k in range(i,j): o.append(a+(b-a)*(k-i)/(j-i)+(r.random()-.5)*2*nz)
    return o+[pts[-1][1]]
