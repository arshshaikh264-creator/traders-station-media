"""hearchunk.py <reelDir> <part>...: word times by whisper, long parts cut at pauses into pieces of at most ~14 s so no middle part is skipped"""
import os,sys,json,whisper,numpy as np
R=sys.argv[1]; os.chdir(R); m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu');m.set_alignment_heads(whisper._ALIGNMENT_HEADS['large-v3-turbo'])
o=json.load(open('src/heard.json')) if os.path.exists('src/heard.json') else {}
for k in sys.argv[2:]:
    a=whisper.load_audio(f'audio/{k}.wav'); n=320; e=np.array([np.sqrt((a[i:i+n]**2).mean()) for i in range(0,len(a)-n,n)]); q=e<e.max()*.03
    gaps=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if (j-i)*.02>=.18: gaps.append((i+j)/2*.02)
            i=j
        else: i+=1
    L=len(a)/16000; cuts=[0.]
    while L-cuts[-1]>14: c=[g for g in gaps if cuts[-1]+3<g<=cuts[-1]+14]; cuts.append(c[-1] if c else cuts[-1]+14)
    cuts.append(L); W=[]
    for s,t in zip(cuts,cuts[1:]):
        r=m.transcribe(a[int(s*16000):int(t*16000)],language='hi',word_timestamps=True,fp16=False,condition_on_previous_text=False,temperature=0.0)
        W+=[[w['word'].strip(),round(float(w['start'])+s,2),round(float(w['end'])+s,2)] for g in r['segments'] for w in g['words']]
    o[k]=W; print(k,' '.join(w[0] for w in W),flush=True); json.dump(o,open('src/heard.json','w'),ensure_ascii=False)
