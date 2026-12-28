"""hearnum.py wav:t0:t1 ... : hear short pieces with digits switched off, so numbers come out as words"""
import whisper,os,sys
m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu'); T=whisper.tokenizer.get_tokenizer(True,num_languages=m.num_languages,language='hi')
no=[i for i in range(T.encoding.n_vocab) if i<50257 and any(c.isdigit() for c in T.decode([i]))]
for a in sys.argv[1:]:
    f,s,e=a.rsplit(':',2); x=whisper.load_audio(f)[int(float(s)*16000):int(float(e)*16000)]; print(f.split('/')[-1],s,m.transcribe(x,language='hi',fp16=False,suppress_tokens=[-1]+no,temperature=0)['text'],flush=True)
