"""hear.py folder key... : word times of our own voice files -> folder/words.json + heard.txt (prints what is heard). int8 on the CPU, so it stays quick while a render runs."""
import os,sys,json,time,torch,whisper
torch.set_num_threads(int(os.environ.get('TH','2')))
m=whisper.load_model(os.path.expanduser('~/.cache/whisper/large-v3-turbo.pt'),device='cpu');m.set_alignment_heads(whisper._ALIGNMENT_HEADS['large-v3-turbo'])
if not os.environ.get('F32'):
    for x in m.modules():
        if type(x) is whisper.model.Linear: x.__class__=torch.nn.Linear
    m=torch.ao.quantization.quantize_dynamic(m,{torch.nn.Linear},dtype=torch.qint8)
print('ready',round(time.process_time()),flush=True);R=sys.argv[1];o={};H=open(R+'/heard.txt','w')
for k in sys.argv[2:]:
    t=time.time();r=m.transcribe(whisper.load_audio(f'{R}/{k}.wav'),language='hi',word_timestamps=True,fp16=False,condition_on_previous_text=False,temperature=(0.0,0.4));o[k]=[[x['word'].strip(),round(float(x['start']),2),round(float(x['end']),2)][:2+('E' in os.environ)] for g in r['segments'] for x in g['words']]
    s=k+' '+' '.join(x[0] for x in o[k]); print(round(time.time()-t),s,flush=True);print(s,file=H,flush=True);json.dump(o,open(R+'/words.json','w'),ensure_ascii=False)
