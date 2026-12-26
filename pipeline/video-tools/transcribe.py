"""Free word-timed transcript with local Whisper: python3 transcribe.py in.mp4 out.json [hi|en] [start_s] [end_s]
Numbers: Whisper mishears Hindi digits (it wrote 89 for a spoken 79). Always compare numbers with the script."""
import sys,os,json,whisper
f,o=sys.argv[1:3];lang=sys.argv[3] if len(sys.argv)>3 else 'hi';s=float(sys.argv[4]) if len(sys.argv)>4 else 0;e=float(sys.argv[5]) if len(sys.argv)>5 else 1e6
m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu');m.set_alignment_heads(whisper._ALIGNMENT_HEADS['large-v3-turbo'])
a=whisper.load_audio(f)[int(s*16000):int(min(e,1e5)*16000)];r=m.transcribe(a,language=lang,word_timestamps=True,fp16=False)
w=[dict(word=x['word'].strip(),start=round(float(x['start'])+s,3),end=round(float(x['end'])+s,3)) for g in r['segments'] for x in g['words']]
json.dump({'text':r['text'].strip(),'words':w},open(o,'w'),ensure_ascii=False,indent=1);print(r['text'].strip())
