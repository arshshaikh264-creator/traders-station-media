"""pacereel.py N : even speaking speed of every part of TS reel N (dN.py), in reelN*/audio; keeps the first take as *.slow.wav and moves the word times in voN/words.json along. Run once before build8x.py."""
import sys,os,json,shutil,importlib; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools','/home/user/traders_station']
import d88,pace
N=sys.argv[1]; A='/home/user/traders_station/'; wj=f'{A}vo{N}/words.json'; w0=f'{A}vo{N}/words.slow.json'
if not os.path.exists(w0): shutil.copy(wj,w0)
got={}; O=d88.Sp.__init__
def init(s,key,wav,lines):
    slow=wav.replace('.wav','.slow.wav'); os.path.exists(slow) or shutil.copy(wav,slow); O(s,key,slow,lines); got[key]=(slow,wav,s)
d88.Sp.__init__=init; J=json.load(open(w0)); D=None
real=json.load(open(wj)); json.dump(J,open(wj,'w'),ensure_ascii=False)
importlib.import_module('d'+N); out=json.load(open(w0))
import numpy as np
P={}; tot=[]
for k,(slow,wav,s) in got.items():
    q=0; ph=[]
    for l in s.L: ph.append((0 if q==0 else s.T[q],l[0])); q+=len(l[0].split())
    x,sr=pace.load(slow); R,_=pace.rates(x,sr,ph); P[k]=(slow,wav,ph); tot+=[(r[2],r[3]) for r in R]
med=sum(a for a,_ in tot)/sum(b for _,b in tot); print('voice normal',round(med,2),'syl/s')
for k,(slow,wav,ph) in P.items():
    f=pace.even(slow,wav,ph,target=med,floor=float(os.environ.get('FLOOR','1.0'))); out[k]=[[w[0],round(f(w[1]),2)] for w in out[k]]
json.dump(out,open(wj,'w'),ensure_ascii=False)
