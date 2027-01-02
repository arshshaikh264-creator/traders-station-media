# hearsafe.py <dir:key>... : real hearing (word times) for parts where forced.py drifted; words come from the sound, align.py then lays the script on them
import os,json,sys,time,whisper,torch
torch.set_num_threads(4); m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu')
for a in sys.argv[1:]:
    d,k=a.split(':'); t=time.time(); r=m.transcribe(f'{d}/audio/{k}.wav',language='hi',fp16=False,temperature=0,beam_size=1,condition_on_previous_text=False,word_timestamps=True)
    W=[[w['word'].strip(),round(w['start'],2),round(w['end'],2)] for s in r['segments'] for w in s['words']]
    h=json.load(open(d+'/src/heard.json')); h[k]=W; json.dump(h,open(d+'/src/heard.json','w'),ensure_ascii=False); print(a,len(W),round(time.time()-t),' '.join(x[0] for x in W),flush=True)
