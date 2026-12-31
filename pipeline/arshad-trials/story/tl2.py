"""tl2.py <reelDir>: script.py (PARTS key->roman phrases, VERS ver->[parts]) + words.json (heard words, times) -> audio/v_<V>.wav, web/tl_<V>.json
'_' = heard word that is not shown; a~b = one heard word shown as two."""
import re as _re
import sys,json,wave,subprocess,numpy as np
R=sys.argv[1].rstrip('/')+'/'; sys.path.insert(0,R); from script import PARTS,VERS
W=json.load(open(R+'words.json')); SR=48000; bad=0
def load(k):
    b=subprocess.run(['ffmpeg','-v','error','-i',f'{R}audio/{k}.wav','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout; return np.frombuffer(b,np.int16)
for V,ps in VERS.items():
    out=[];ph=[];off=0;au=[]
    for k in ps:
        a=load(k); e=np.abs(a.astype(float)); on=np.where(e>500)[0]; i0=max(0,on[0]-int(.04*SR)); i1=min(len(a),on[-1]+int(.16*SR)); a=a[i0:i1]; sh=off-i0/SR; w=W[k]; n=0
        for p in PARTS[k].split('|'):
            p=_re.sub(r'(\S+)((?: _)+)([!.,?]+)',r'\1\3\2',p)  # "100 _!" -> "100! _"
            t=p.split(); h=w[n:n+len(t)]; n+=len(t)
            if len(h)<len(t): print('SHORT',k,p,h); bad=1; break
            ph.append(dict(t=round(max(0,h[0][1]+sh),2),s=p.strip().replace('~',' '),k=k)); g=[[round(max(0,b[1]+sh),2),x.replace('~',' ')] for x,b in zip(t,h) if x!='_']
            cl=[];c=[]
            for x in g:
                c.append(x)
                if x[1][-1] in ',?!.:': cl.append(c);c=[]
            if c: cl.append(c)
            for c in cl:
                m=len(c);q=-(-m//3);i=0
                for j in range(q): z=-(-(m-i)//(q-j)); out.append(c[i:i+z]); i+=z
        if n!=len(w): print('MISMATCH',k,n,len(w),[x[0] for x in w[max(0,n-3):]]); bad=1
        if '-d' in sys.argv: 
            n=0
            for p in PARTS[k].split('|'): L=len(p.split()); print(p,'<>',' '.join(x[0] for x in w[n:n+L])); n+=L
        au.append(a); off+=len(a)/SR
    D=off+.5; caps=[dict(w=g,t0=g[0][0],t1=min(out[i+1][0][0] if i+1<len(out) else D,g[-1][0]+1.0)) for i,g in enumerate(out)]
    au=np.concatenate(au+[np.zeros(int(.5*SR),np.int16)]); f=wave.open(f'{R}audio/v_{V}.wav','wb'); f.setnchannels(1);f.setsampwidth(2);f.setframerate(SR);f.writeframes(au.astype('<i2').tobytes())
    json.dump(dict(fps=30,duration=round(D,2),caps=caps,ph=ph),open(f'{R}web/tl_{V}.json','w'),ensure_ascii=False); print(V,round(D,2),len(ph),'phrases')
sys.exit(bad)
