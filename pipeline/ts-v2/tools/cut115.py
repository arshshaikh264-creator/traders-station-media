import json,subprocess,wave,numpy as np,tx115e as X
h=json.load(open('vo115e/src/heard.json')); W={k:[[w[0],w[1]] for w in v] for k,v in h.items()}
L=[[x.strip() for x in l.split('>>')] for l in X.T['body'].split('\n')]; i=0; rg=[]
for d,c in L:
    n=len(d.split()); 
    if c=='CUT': rg.append((i,i+n))
    i+=n
a,b=rg[0][0],rg[-1][1]; E=h['body']
w=wave.open('vo115e/audio/body.wav'); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)
def quiet(t0,t1): # middle of the quietest spot
    H=sr//100; best=min(range(int(t0*100),int(t1*100)),key=lambda j:(x[j*H-3*H:j*H+3*H]**2).mean()); return best/100
t0=quiet(E[a-1][2]-.1,E[a][1]+.1); t1=quiet(E[b-1][2]-.1,E[b][1]+.05); print('cut',t0,t1,E[a-1],E[a],E[b-1],E[b])
y=np.concatenate([x[:int(t0*sr)],x[int(t1*sr):]]); f=int(.006*sr); k=int(t0*sr); y[k-f:k]*=np.linspace(1,0,f); y[k:k+f]*=np.linspace(0,1,f)
o=wave.open('vo115e/audio/bodyM.wav','wb'); o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(y.astype('<i2').tobytes());o.close()
W['body']=W['body'][:a]+[[p,round(t-(t1-t0),2)] for p,t in W['body'][b:]]; json.dump(W,open('vo115e/words.json','w'),ensure_ascii=False)
print(len(y)/sr); 
for k in W: print(k,' '.join(f'{p}{t}' for p,t in W[k]))
