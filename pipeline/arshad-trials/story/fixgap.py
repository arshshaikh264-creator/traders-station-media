"""fixgap.py <dir:key>... : after hearsafe.py, script words that were not heard (a skipped stretch) are placed by forced alignment inside just that stretch -> src/heard.json with the script's own words"""
import sys,os,json,importlib.util,numpy as np
A=sys.argv[1:]; sys.argv=['x']; sys.path.insert(0,'/home/user/arshad/lib'); from walign import match
import re; src=open('/home/user/arshad/lib/forced.py').read(); exec(src[:src.index('def part')])
def imp(f,n): s=importlib.util.spec_from_file_location(n,f); m_=importlib.util.module_from_spec(s); s.loader.exec_module(m_); return m_
for a in A:
    d,k=a.split(':'); S=imp(f'{d}/spoken.py','sp').S[k].split(); P=imp(f'{d}/script.py','sc').PARTS[k]; W=[x.replace('_','') for x in ' '.join(P.split('|')).split()]
    h=json.load(open(d+'/src/heard.json')); H=h[k]; snd=whisper.load_audio(f'{d}/audio/{k}.wav'); D=len(snd)/16000
    T=match(S,[(x[0],x[1]) for x in H]); i=0; E=D; runs=[]
    while i<len(T):
        if T[i] is None:
            j=i
            while j<len(T) and T[j] is None: j+=1
            b=T[j] if j<len(T) else D; c=T[i-1] if i else 0
            if j-i>=3 or b-c>1.6: runs.append((max(0,i-1),j,c if i else 0,b))
            i=j
        else: i+=1
    mg=[]
    for r in runs:
        if mg and r[0]-mg[-1][1]<=4: mg[-1]=(mg[-1][0],r[1],mg[-1][2],r[3])
        else: mg.append(r)
    runs=mg
    for i,j,c,b in runs:
        s=snd[max(0,int((c-.05)*16000)):int((b+.05)*16000)]; tok=[t for x in S[i:j] for t in tk.encode(' '+x)]; mel=whisper.log_mel_spectrogram(whisper.pad_or_trim(s),m.dims.n_mels)
        al=[w for w in find_alignment(m,tk,tok,mel,min(3000,len(s)//160)) if re.search(r'\w',w.word)]; print(a,'gap',round(c,2),round(b,2),'words',j-i,'got',len(al),[(w.word.strip(),round(max(0,c-.05)+w.start,2)) for w in al],flush=True)
        if len(al)==j-i:
            for q,w in zip(range(i,j),al): T[q]=round(max(0,c-.05)+float(w.start),2)
    for q,t in enumerate(T):
        if t is None:
            l=next((z for z in range(q-1,-1,-1) if T[z] is not None),None); r=next((z for z in range(q+1,len(T)) if T[z] is not None),None); tl=T[l] if l is not None else 0; tr=T[r] if r is not None else D; l=-1 if l is None else l; r=len(T) if r is None else r; T[q]=round(tl+(tr-tl)*(q-l)/(r-l),2)
    N=T[1:]+[D]; h[k]=[[w,t,min(n,t+.6)] for w,t,n in zip(S,T,N)]; json.dump(h,open(d+'/src/heard.json','w'),ensure_ascii=False)
    gp=[(S[q],round(T[q+1]-T[q],2)) for q in range(len(T)-1) if T[q+1]-T[q]>1.5 or T[q+1]<=T[q]]; print(a,'OK; odd',gp,flush=True)
print('FGDONE')
