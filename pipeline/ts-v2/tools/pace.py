"""pace.py: even speaking speed (user, 28 Dec 2026: "in between sometimes its going very slow").
rate(phrases) = syllables per second of speech (pauses not counted); phrases slower than the voice's own normal speed are sped up without changing pitch, long pauses are shortened.
even(wav_in, wav_out, [(start, devanagari text)...], end=None) -> function old time -> new time"""
import re,sys,wave,unicodedata,numpy as np
IND='अआइईउऊएऐओऔऑऍऋ'; MAT='ािीुूेैोौॉृॅ'; CON=re.compile('[\u0915-\u0939]')
def syl(s):
    n=0; s=unicodedata.normalize('NFD',s)
    for w in re.findall(r'[A-Za-z]+|[\u0900-\u097F]+|\d',s):
        if w.isdigit(): n+=2; continue
        if w[0].isascii():
            n+=len(w) if w.isupper() else max(1,len(re.findall('[aeiouy]+',re.sub('e$','',w.lower())))); continue
        w=w.replace('़',''); k=0; L=len(w)
        for i,c in enumerate(w):
            nx=w[i+1] if i+1<L else ''
            if c in IND: k+=1
            elif CON.match(c) and nx!='्': k+=1 if (nx and nx in MAT) or i+1<L and not all(q in 'ंँः' for q in w[i+1:]) or i==0 and L<=2 else 0
        n+=max(1,k)
    return n
def load(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768,w.getframerate()
def talk(x,sr):
    h=sr//100; n=len(x)//h; e=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-7); v=e>max(-46,np.percentile(e,95)-30)
    i=0 # gaps under 0.12 s are part of speech
    while i<n:
        if not v[i]:
            j=i
            while j<n and not v[j]: j+=1
            if j-i<12: v[i:j]=True
            i=j
        else: i+=1
    return v
def rates(x,sr,ph,end=None):
    v=talk(x,sr); E=[t for t,_ in ph[1:]]+[end or len(x)/sr]; o=[]
    for (t,s),b in zip(ph,E): a,bb=int(t*100),int(b*100); sp=max(.12,v[a:bb].sum()/100); o.append((t,b,syl(s),sp,syl(s)/sp))
    return o,v
def wsola(x,sr,ti,to):
    """variable speed, same pitch"""
    N=int(.040*sr); H=N//2; S=int(.012*sr); win=np.hanning(N+1)[:N]; M=int(to[-1]*sr); y=np.zeros(M+2*N); nrm=np.zeros(M+2*N); X=np.pad(x,(N+S,3*N+S)); off=N+S; prev=None
    for k in range(0,M,H):
        c=int(np.interp((k+H)/sr,to,ti)*sr)-H+off; c=min(max(c,S),len(X)-2*N-S)
        if prev is not None:
            nat=prev+H
            if abs(nat-c)<=int(.004*sr): c=nat if nat+N<len(X) else c
            else:
                r=X[nat:nat+N]; seg=X[c-S:c+S+N]; cc=np.correlate(seg,r,'valid'); en=np.sqrt(np.convolve(seg**2,np.ones(N),'valid')+1e-6); c=c-S+int(np.argmax(cc/en))
        y[k:k+N]+=X[c:c+N]*win; nrm[k:k+N]+=win; prev=c
    return (y/np.maximum(nrm,.2))[:M]
MEDIUM=5.2 # user, 29 Dec 2026: 'You are also going very fast , pace should be medium' (was the clone's own 6.1): fast lines are slowed down too
def even(src,dst,ph,end=None,floor=.97,target=None,mx=1.2,gap=.36,log=True):
    target=min(target or MEDIUM,MEDIUM)
    x,sr=load(src); D=len(x)/sr; R,v=rates(x,sr,ph,end); med=target or np.average([r[4] for r in R],weights=[r[3] for r in R]); n=len(v); f=np.ones(n); rep=[]
    for (a,b,s,sp,r),(t,tx) in zip(R,ph):
        k=1.0
        if s>=3 and r<med*floor: k=min(mx,med*floor/r)
        elif s>=3 and r>med*1.04: k=max(.84,med*1.04/r)
        f[int(a*100):int(b*100)]=k; rep.append((round(a,1),round(r,1),round(k,2),tx[:30]))
    f=np.convolve(np.pad(f,8,'edge'),np.ones(17)/17,'valid')[:n]; step=.01/f; i=0
    while i<n:
        if not v[i]:
            j=i
            while j<n and not v[j]: j+=1
            L=step[i:j].sum()
            if L>gap and i>0 and j<n: step[i:j]*=(gap+min(.12,(L-gap)*.25))/L
            i=j
        else: i+=1
    ti=np.arange(n+1)*.01; to=np.r_[0,np.cumsum(step)]; ti[-1]=max(ti[-1],0); y=wsola(x,sr,ti,to)
    o=wave.open(dst,'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
    if log: print(dst.split('/')[-1],f'{D:.2f}s -> {to[-1]:.2f}s, normal {med:.1f} syl/s, slowest {min(r[4] for r in R if r[2]>=3):.1f}, changed:',[q for q in rep if abs(q[2]-1)>.03])
    return lambda t: float(np.interp(t,ti,to))
