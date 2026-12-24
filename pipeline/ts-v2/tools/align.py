"""Time a known script against its voice clip using pauses (Viterbi over speech onsets).
S = Script(wav, [chunk,...]); chunk = "spoken *hi* text" or "spoken >> *display*".  S.caps -> [(t, display)]; S.at("phrase", n=0) -> seconds; S.end("phrase") -> end."""
import re, subprocess, numpy as np
HOP=.01
def load(w):
    r=subprocess.run(['ffmpeg','-v','error','-i',w,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    return np.frombuffer(r,np.int16).astype(np.float32)/32768
def silences(a,th=-38,mn=.07):
    n=int(16000*HOP); m=len(a)//n; e=20*np.log10(np.sqrt((a[:m*n].reshape(m,n)**2).mean(1))+1e-7); q=e<th; out=[];i=0
    while i<m:
        if q[i]:
            j=i
            while j<m and q[j]: j+=1
            if (j-i)*HOP>=mn: out.append((i*HOP,j*HOP))
            i=j
        else: i+=1
    return out,m*HOP
class Script:
    def __init__(s,wav,chunks):
        sp=[];s.disp=[]
        for c in chunks:
            a,_,b=c.partition('>>'); sp.append(re.sub(r'\s+',' ',a.replace('*','')).strip()); s.disp.append((b or a).strip())
        s.text='';s.cs=[]
        for c in sp: s.cs.append(len(s.text)); s.text+=c+' '
        a=load(wav); sil,D=silences(a); s.D=D
        t0=sil[0][1] if sil and sil[0][0]<.02 else 0.; t1=sil[-1][0] if sil and sil[-1][1]>D-.05 else D
        inner=[x for x in sil if x[0]>t0+.05 and x[1]<t1-.05 or (x[0]>t0 and x[1]<t1)]
        # segments split at punctuation
        segs=[m for m in re.finditer(r'[^,.?:!]+[,.?:!]*\s*',s.text)]
        s.seg=[(m.start(),m.end()) for m in segs]; w=np.array([max(2,len(re.sub(r'[^A-Za-z0-9]','',m.group()))) for m in segs],float)
        strong=[bool(re.search(r'[.?!]',m.group())) for m in segs]
        paus=sum(b-a for a,b in inner); r=(t1-t0-paus)/w.sum(); s.rate=1/r
        ons=[(b,b-a,a) for a,b in inner]
        C=[(t0,9,t0)]+sorted(ons+[(round(t,2),0,round(t,2)) for t in np.arange(t0+.1,t1-.05,.08)])+[(t1,9,t1)]
        T=np.array([c[0] for c in C]);L=np.array([c[1] for c in C]);E=np.array([c[2] for c in C]);N=len(C)
        # cumulative pause time skipped inside a segment (penalised)
        cum=np.array([sum(b-a for a,b in inner if b<=t+1e-6) for t in T]); 
        cost=np.full(N,1e9);cost[0]=0;back=[]
        for k in range(len(w)):
            d=E[None,:]-T[:,None]; skip=np.maximum(0,cum[None,:]-cum[:,None]-np.where(L>0,L,0)[None,:]); d2=d-skip
            ex=w[k]*r; c=cost[:,None]+(d2-ex)**2/(.10*ex+.03)+skip*3.5; c[d<=.05]=1e9
            last=k==len(w)-1
            bp=np.zeros(N) if last else np.where(L>0,-np.minimum(L,.5)*1.2,1.1 if strong[k] else .45)
            c=c+bp[None,:]
            if last: c[:,:-1]=1e9
            else: c[:,-1]=1e9
            back.append(c.argmin(0)); cost=c.min(0)
        j=N-1;st=[]
        for k in range(len(w)-1,-1,-1):
            i=back[k][j]; st.append((float(T[i]),float(E[j]))); j=i
        s.st=st[::-1]; s.score=float(cost[-1])/len(w)
        s.caps=[(round(s.tc(c),2),d) for c,d in zip(s.cs,s.disp)]
    def tc(s,c):
        for (a,b),(x,y) in zip(s.seg,s.st):
            if c<b: return x+(y-x)*max(0,c-a)/max(1,len(s.text[a:b].rstrip()))
        return s.st[-1][1]
    def at(s,p,n=0):
        i=-1
        for _ in range(n+1):
            i=s.text.find(p,i+1)
            if i<0: raise KeyError(p)
        return round(s.tc(i),2)
    def end(s,p,n=0): return round(s.at(p,n)+len(p)/len(s.text)*0+ (s.tc(s.text.find(p)+len(p)-1)-s.tc(s.text.find(p))),2)
