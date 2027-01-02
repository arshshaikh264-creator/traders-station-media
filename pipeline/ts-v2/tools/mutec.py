"""mutec.py reelDir V tl : no sound effect on the word 'comment' (user chose sample 4, 28 Dec 2026)"""
import re,sys,json,wave,numpy as np
R,V=sys.argv[1:3]; T=json.load(open(f'{R}/web/tl_{V}.json')); f=f'{R}/audio/sfx_{V}.wav'
def find(o):
    if isinstance(o,dict): o=list(o.values())
    if isinstance(o,list):
        for i,e in enumerate(o):
            if isinstance(e,str) and (e:=e.replace('*','')) and ('NEECHE COMMENT' in e.upper() or re.match(r'NEECHE .*COMMENT KARO',e.upper())): return o
            r=find(e)
            if r: return r
c=find(T); assert c,'no comment line'; t=min(x for x in c if isinstance(x,(int,float)))
w=wave.open(f); p=w.getparams(); a=np.frombuffer(w.readframes(p.nframes),np.int16).copy().reshape(-1,p.nchannels); w.close(); sr=p.framerate
g=np.ones(len(a)); s,e=int((t-.08)*sr),int((t+1.2)*sr); n=int(.03*sr); g[s:e]=0; g[s-n:s]=np.linspace(1,0,n); g[e:e+n]=np.linspace(0,1,n)
o=wave.open(f,'wb'); o.setparams(p); o.writeframes((a*g[:,None]).astype(np.int16).tobytes()); o.close(); print('muted',V,round(t,2))
