"""noisecheck.py music.wav[::seconds] ... : finds leftover voice, grunt, animal and scratching sounds in a music bed.
BAD when more than 2% of the frames are above .15, or one frame is .5 or more. Exit code 1 when any file is BAD: use another song.
Needs: pip install ai-edge-litert ; yamnet.tflite and yamnet_label_list.txt (Google's YAMNet sound-recognition model) in $YAMNET_DIR, default /home/user/noisecheck
"""
import sys,os,subprocess,numpy as np
from ai_edge_litert.interpreter import Interpreter
D=os.environ.get('YAMNET_DIR','/home/user/noisecheck'); L=open(D+'/yamnet_label_list.txt').read().split('\n')
I=Interpreter(D+'/yamnet.tflite'); I.allocate_tensors(); A=I.get_input_details()[0]; O=I.get_output_details()[0]; n=int(A['shape'][-1]) if A['shape'][-1]>1 else 15600
def run(f,mx=110):
    x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-t',str(mx),'-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
    if len(x)<n: x=np.pad(x,(0,n-len(x)))
    R=[]
    for i in range(0,len(x)-n+1,n//2): I.set_tensor(A['index'],x[i:i+n].copy().reshape(A['shape'])); I.invoke(); R.append(I.get_tensor(O['index'])[0])
    return np.array(R)
W=('speech','animal','dog','pig','oink','growl','roar','moo','goat','sheep','bleat','fowl','duck','frog','cattle','pant','grunt','groan','gasp','breath','snor','cough','sneeze','scream','shout','yell','laugh','cry','sob','whimper','moan','burp','fart','wail','babbl','chatter','whisper','conversation','narration','monologue','bark','neigh','insect','fly','bee','scratching','zipper','buzz','siren','alarm','telephone','bird','pigeon','cat','meow','horse','snake','hiss','gunshot','explosion','child','squeak','squeal','throbbing')
J=[i for i,l in enumerate(L) if any(w in l.lower() for w in W) and 'guitar' not in l.lower()]
if __name__=="__main__":
    bad=0
    for a in sys.argv[1:]:
        f,_,d=a.partition('::'); r=run(f,float(d or 110))[:,J]; m=r.max(1); b=np.where(m>.15)[0]; p=len(b)/len(m)*100; x=p>2 or m.max()>=.5; bad|=x
        print(('BAD ' if x else 'ok  ')+f"{p:5.1f}% max {m.max():.2f} {os.path.basename(f)}",', '.join(f"{k*.4875:.0f}s {L[J[r[k].argmax()]]}" for k in b[:5]),flush=True)
    sys.exit(int(bad))
