"""hear2.py out.json name=file.wav ... : word times, heard in short pieces cut at pauses (steady on long clips; no repeat loops). words: [word,start,end]"""
import os,sys,json,re,subprocess,whisper,torch,numpy as np
from whisper.timing import find_alignment
from whisper.tokenizer import get_tokenizer
torch.set_num_threads(3)
m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu');m.set_alignment_heads(whisper._ALIGNMENT_HEADS['large-v3-turbo'])
o={}
for a in sys.argv[2:]:
    k,f=a.split('=',1); x=whisper.load_audio(f); D=len(x)/16000
    t=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=-38dB:d=0.3','-f','null','-'],capture_output=True,text=True).stderr
    Q=[float(e)-float(d)/2 for e,d in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)',t)]
    c=[0.]
    while D-c[-1]>29: g=[q for q in Q if c[-1]+12<q<c[-1]+28.5]; c.append(g[-1] if g else c[-1]+27)
    c.append(D); w=[]
    for s,e in zip(c,c[1:]):
        b=x[int(s*16000):int(e*16000)]
        with torch.no_grad():
            mel=whisper.log_mel_spectrogram(whisper.pad_or_trim(b),n_mels=m.dims.n_mels); af=m.encoder(mel[None])
            r=whisper.decode(m,af,whisper.DecodingOptions(language='hi',fp16=False,without_timestamps=True,sample_len=400))[0]
            tk=get_tokenizer(m.is_multilingual,num_languages=m.num_languages,language='hi',task='transcribe')
            al=find_alignment(m,tk,[t for t in r.tokens if t<tk.eot],mel,int((e-s)*100))
        for v in al:
            if not v.word.strip(): continue
            if w and not v.word.startswith(' ') and w[-1][3]==s: w[-1][0]+=v.word; w[-1][2]=round(v.end+s,2)
            else: w.append([v.word.strip(),round(float(v.start)+s,2),round(float(v.end)+s,2),s])
        print('  ..',round(e,1),flush=True)
    w=[v[:3] for v in w]
    o[k]=w; print(k,' '.join(v[0] for v in w),flush=True); json.dump(o,open(sys.argv[1],'w'),ensure_ascii=False)
