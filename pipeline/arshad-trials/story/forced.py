"""forced.py <reelDir>... : the script is known, so whisper only has to place its words (no decoding, about 10x faster than hearing).
Sliding 30 s windows: text for about 20 s is laid on 30 s of sound, only the first part of it is kept, the next window starts there. -> src/heard.json + src/forced.log (weak words = listen again)"""
import os,json,sys,time,re,importlib.util,numpy as np,whisper,torch
from whisper.timing import find_alignment
from whisper.tokenizer import get_tokenizer
m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu');m.set_alignment_heads(whisper._ALIGNMENT_HEADS['large-v3-turbo']); tk=get_tokenizer(True,num_languages=m.num_languages,language='hi',task='transcribe')
def part(wav,words):
    a=whisper.load_audio(wav); D=len(a)/16000; nz=np.where(np.abs(a)>.01)[0]; D0=nz[-1]/16000; W=[(i,x) for i,w in enumerate(words) for x in w.split('_')]; ln=[len(x)+1.5 for _,x in W]; out=[]; i=0; t0=max(0,nz[0]/16000-.1)
    while i<len(W):
        rate=sum(ln[i:])/max(.5,D0-t0); left=D0-t0; last=left<=29.5
        n=len(W) if last else i+max(4,int(np.searchsorted(np.cumsum(ln[i:]),rate*21)))
        seg=a[int(t0*16000):int(t0*16000)+(480000 if not last else int((left+.35)*16000))]; mel=whisper.log_mel_spectrogram(whisper.pad_or_trim(seg),m.dims.n_mels)
        tok=[t for _,x in W[i:n] for t in tk.encode(' '+x)]; al=[w for w in find_alignment(m,tk,tok,mel,min(3000,len(seg)//160)) if w.word.strip()]
        if len(al)!=n-i: print('COUNT',wav,len(al),n-i,[w.word for w in al][:60],flush=True)
        keep=len(al) if last else int(len(al)*.72)
        for w in al[:keep]: out.append([t0+w.start,t0+w.end,w.probability])
        i+=keep
        if not last: t0=t0+al[keep].start-.12
    r=[];p=None
    for (k,x),(s,e,q) in zip(W,out):
        if k==p: r[-1][0]+=x; r[-1][2]=round(e,2); r[-1][3]=min(r[-1][3],q)
        else: r.append([x,round(s,2),round(e,2),q])
        p=k
    return r
for R in sys.argv[1:]:
    os.chdir(R); sp=importlib.util.spec_from_file_location('sp',R+'/spoken.py'); M=importlib.util.module_from_spec(sp); sp.loader.exec_module(M); t=time.time(); o={}; L=open('src/forced.log','w')
    for k,s in M.S.items():
        r=part(f'audio/{k}.wav',s.split()); o[k]=[x[:3] for x in r]; g=[(r[j][0],round(r[j+1][1]-r[j][1],2)) for j in range(len(r)-1) if r[j+1][1]-r[j][1]<.06 or r[j+1][1]-r[j][1]>2.2]
        print(k,len(r),'weak',[x[0]+f':{x[3]:.2f}' for x in r if x[3]<.02],'odd gaps',g,file=L,flush=True)
    json.dump(o,open('src/heard.json','w'),ensure_ascii=False); print(R,round(time.time()-t),'s',flush=True)
