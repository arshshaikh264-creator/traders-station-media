"""hqclips.py video outdir clips.json : cut picture-only clips from a reference reel for the HQ look -> v_<name>_NNN.jpg at 30 fps, cleaned, upscaled and sharpened (+ strip.jpg)
clips.json: {name:[start,seconds,x0,y0,x1,y1]} in 1080x1920 coordinates. Never include the creator, handle or captions."""
import subprocess,sys,json,os,glob
from concurrent.futures import ThreadPoolExecutor as P
src,out,C=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])); os.makedirs(out,exist_ok=True)
def one(k):
    t,d,x,y,x1,y1=C[k]; w,h=(x1-x)//2*2,(y1-y)//2*2; s=min(1000/w,660/h)*1.06; W,H=int(w*s)//2*2,int(h*s)//2*2
    subprocess.run(['ffmpeg','-v','error','-y','-threads','1','-ss',str(t),'-t',str(d),'-i',src,'-vf',f'fps=30,hqdn3d=1.5:1.2:3:3,scale=1080:1920:flags=lanczos,crop={w}:{h}:{x}:{y},scale={W}:{H}:flags=lanczos,unsharp=5:5:.55:5:5:.0,eq=contrast=1.05:saturation=1.12','-q:v','2','-start_number','0',f'{out}/v_{k}_%03d.jpg'],check=True)
    F=sorted(glob.glob(f'{out}/v_{k}_*.jpg')); return k,len(F),[F[0],F[1],F[len(F)//2],F[-2],F[-1]]
with P(3) as p: R=list(p.map(one,C))
print({k:n for k,n,_ in R})
subprocess.run(['montage']+[f for _,_,L in R for f in L]+['-resize','230x200','-geometry','+3+3','-background','#111','-tile','15x',out+'/strip.jpg'],check=True)
