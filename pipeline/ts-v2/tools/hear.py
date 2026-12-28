"""hear.py folder key... : word times of our own voice files -> folder/words.json (and prints what is heard)"""
import os,sys,json,whisper
m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu');m.set_alignment_heads(whisper._ALIGNMENT_HEADS['large-v3-turbo'])
R=sys.argv[1];o={}
for k in sys.argv[2:]:
    r=m.transcribe(whisper.load_audio(f'{R}/{k}.wav'),language='hi',word_timestamps=True,fp16=False);o[k]=[[x['word'].strip(),round(float(x['start']),2)] for g in r['segments'] for x in g['words']]
    print(k,' '.join(f'{x[0]}' for x in o[k]),flush=True);json.dump(o,open(R+'/words.json','w'),ensure_ascii=False)
