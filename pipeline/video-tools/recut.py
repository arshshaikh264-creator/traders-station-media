"""recut.py <reelDir> <part> <order e.g. 0-7,11-14,8-10,15,16>: re-order or drop whole phrases of a voice part after align.py. Changes audio/<part>.wav, words.json, script.py."""
import sys,json,wave,numpy as np,re,importlib.util
R,k,o=sys.argv[1:4]; sp=importlib.util.spec_from_file_location('s',R+'/script.py'); S=importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
O=[i for x in o.split(',') for i in (range(int(x.split('-')[0]),int(x.split('-')[-1])+1))]
W=json.load(open(R+'/words.json')); w=W[k]; ph=[p.strip() for p in S.PARTS[k].split('|')]
f=wave.open(f'{R}/audio/{k}.wav'); SR=f.getframerate(); a=np.frombuffer(f.readframes(f.getnframes()),np.int16); f.close()
G=[];n=0
for p in ph: m=len(p.split()); G.append(w[n:n+m]); n+=m
assert n==len(w)
e=np.convolve(a.astype(float)**2,np.ones(int(.04*SR)),'same'); C=[0]
for g in G[1:]:
    t=g[0][1]; lo,hi=max(int((t-.28)*SR),C[-1]+100),int((t+.06)*SR); C.append(lo+int(np.argmin(e[lo:hi])))  # quietest place just before the phrase
    q=np.sqrt(e[C[-1]]/(.04*SR)); print('cut',round(C[-1]/SR,2),round(t,2),'level',round(q)) if q>250 else 0
C.append(len(a)); out=[];nw=[];pos=0; fd=int(.006*SR)
for i in O:
    s=a[C[i]:C[i+1]].astype(float); s[:fd]*=np.linspace(0,1,fd); s[-fd:]*=np.linspace(1,0,fd); nw+=[[x,round(max(t-C[i]/SR,0)+pos/SR,2)] for x,t in G[i]]; out.append(s); pos+=len(s)
W[k]=nw; json.dump(W,open(R+'/words.json','w'),ensure_ascii=False)
f=wave.open(f'{R}/audio/{k}.wav','wb'); f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(np.concatenate(out).astype('<i2').tobytes()); f.close()
S.PARTS[k]=' | '.join(ph[i] for i in O); open(R+'/script.py','w').write(f'PARTS={S.PARTS!r}\nVERS={S.VERS!r}\n'); print(R,k,round(len(a)/SR,1),'->',round(pos/SR,1))
