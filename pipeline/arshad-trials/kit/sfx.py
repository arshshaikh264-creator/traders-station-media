"""python3 sfx.py <reelDir> <V>: house sound effects placed from the timeline -> audio/sfx_V.wav"""
import sys,json,wave,numpy as np
R,V=sys.argv[1:3];SR=48000;L='/home/user/traders_station/brand/sfx/';d=json.load(open(f'{R}/web/tl_{V}.json'));o=np.zeros(int(d['duration']*SR)+SR);log=[]
def snd(n): w=wave.open(L+n+'.wav');return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
def put(n,t,g=1.,cut=None):
    a=snd(n);a=a[:int(cut*SR)] if cut else a;i=max(0,int(t*SR));m=min(len(a),len(o)-i);o[i:i+m]+=a[:m]*g;log.append((round(t,2),n))
FX=json.load(open(f'{R}/sfx.json'))  # headline or clip/card name -> [[sound, offset, gain], ...]
W=['quick_whoosh','swish_zoom']
for i,s in enumerate(d['secs']):
    if i==0: put('deep_whoosh',0,.5)
    elif s['h2']!=d['secs'][i-1]['h2'] or not s.get('hook'): put(W[i%2],s['t0']-.08,.42)
    for n,t,g in FX.get(s.get('clip') or s.get('card'),[]): put(n,s['t0']+((d[t] if t in d else s.get('d',{}).get(t,.9)) if isinstance(t,str) else t),g)
    for it in s.get('d',{}).get('items',[]): put('click',s['t0']+it[2],.6)
o=np.clip(o[:int(d['duration']*SR)],-1,1);w=wave.open(f'{R}/audio/sfx_{V}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype('<i2').tobytes());w.close();print(V,len(log),'sounds',sorted(log))
