import sys,json,subprocess,re; sys.path.insert(0,'/home/user/traders_station/tools'); import align; sys.path.insert(0,'/home/user/arshad/lib'); import walign, os
WT=json.load(open('audio/words.json')) if os.path.exists('audio/words.json') else {}
FPS=30
exec(open('spec.py').read())
def mk(V):
    hk=align.Script(f'audio/hook{V}.wav',HOOK[V]); bk=BK.get(V,('body',BODY,SEC)); bd=align.Script(f'audio/{bk[0]}.wav',bk[1])
    a=align.load(f'audio/hook{V}.wav'); sil,_=align.silences(a); h0=max(0,(sil[0][1] if sil and sil[0][0]<.02 else 0)-.04); h1=min(hk.D,hk.st[-1][1]+.08)
    cut=BCUT if V=='M' else 0.0; gap=.5; off=h1-h0+gap-cut; bend=min(bd.D,bd.st[-1][1]+.1); D=round((off+bend+2.6)*FPS)/FPS
    caps=[]
    def add(s,sh,lo,key):
        n=len(s.cs); sil=align.silences(align.load(f'audio/{key}.wav'),mn=.1)[0]
        sw=s.text.split(); T=walign.match(sw,WT[key]) if key in WT else [None]*len(sw); q=0; dv=[]
        for i,c in enumerate(s.cs):
            t0=s.tc(c)
            if t0<lo-.01: q+=len(s.text[c:(s.cs[i+1] if i+1<n else len(s.text))].split()); continue
            txt=s.disp[i]; sp=s.text[c:(s.cs[i+1] if i+1<n else len(s.text))].rstrip(); W=[];pos=c
            for w in sp.split(' '): 
                a=s.tc(pos); t=T[q]; q+=1
                if t is None: t=a if not W else W[-1][0]-sh+(a-pa)
                else:
                    for x0,b in sil:            # a word never starts inside a pause; first words of a line snap to the voice
                        if x0-.1<=t<b or (pos in s.cs and abs(b-t)<.2): t=b
                if W: t=max(t,W[-1][0]-sh+.05)
                dv.append(abs(t-a)); pa=a; W.append([round(t+sh,3),w,0]); pos+=len(w)+1
            dw=txt.split(' ')
            if dw!=sp.split(' '):
                k=len(W); m=len(dw); W=[[W[min(k-1,int(j*k/m))][0],dw[j],0] for j in range(m)]
            for w in W: w[2]=int(bool(re.search(r'\d',w[1])))
            caps.append(dict(t0=W[0][0],w=W))
        print(key,'words',len(sw),'timed by listening',sum(x is not None for x in T),'max move',round(max(dv),2)); s.wt=T; s.sw=sw
    add(hk,-h0,0,f'hook{V}'); nh=len(caps); add(bd,off,cut,bk[0])
    for i,c in enumerate(caps): c['t1']=caps[i+1]['t0']-.02 if i+1<len(caps) else off+bend+.3
    if nh: caps[nh-1]['t1']=min(caps[nh-1]['t1'],h1-h0+.35)
    def at(s,p):
        i=s.text.find(p); assert i>=0,p; k=len(s.text[:i].split()); c=[w for c in caps for w in c['w']]; return s.at(p)
    def lt(q,p):                                  # time of a phrase as heard in the voice; falls back to the aligner
        i=q.text.find(p); assert i>=0,p; k=len(q.text[:i].split()); return q.wt[k] if q.wt[k] is not None else q.at(p)
    import copy; S=copy.deepcopy(HV[V])
    for s in S: s['t0']=max(0,round(lt(hk,s.pop('at'))-h0-.05,3)) if s.get('at') else (s.pop('at',0),0)[1]; s['hook']=1
    B=[copy.deepcopy(s) for s in bk[2] if lt(bd,s['at'])>=cut-.01]
    if V=='M': B=[s for s in B]
    for j,s in enumerate(B): s['t0']=round(lt(bd,s.pop('at'))+off-.12,3); s['n']=j+1
    n=len(B); S+=B
    for i,s in enumerate(S): s['t1']=S[i+1]['t0'] if i+1<len(S) else D
    for s in S:                                   # card times given as spoken phrases become seconds
        d=s.get('d',{}); g=lambda p:round(lt(bd,p)+off-s['t0'],2)
        for k in ('t2','tm'):
            if isinstance(d.get(k),str): d[k]=g(d[k])
        for it in d.get('items',[]):
            if isinstance(it[2],str): it[2]=g(it[2])
    json.dump(dict(fps=FPS,duration=D,secs=S,caps=caps,nsec=n),open(f'web/tl_{V}.json','w'),ensure_ascii=False)
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'audio/hook{V}.wav','-i',f'audio/{bk[0]}.wav','-filter_complex',f'[0]atrim={h0}:{h1},asetpts=PTS-STARTPTS,apad=pad_dur={gap}[a];[1]atrim={cut}:{bend},asetpts=PTS-STARTPTS,apad=pad_dur=2.6[b];[a][b]concat=n=2:v=0:a=1[o]','-map','[o]','-t',str(D),'-ar','48000',f'audio/v_{V}.wav'],check=True)
    print(V,D,round(hk.score,2),[(s['t0'],s['h2']) for s in S][:3])
for v in sys.argv[1]: mk(v)
