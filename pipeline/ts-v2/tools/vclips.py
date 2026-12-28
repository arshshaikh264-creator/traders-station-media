"""vclips.py video outdir clips.json : cut picture-only clips from a reference reel -> rounded v_<name>_NNN.png at 20 fps (+ strip.jpg)
clips.json: {name:[start,seconds,x0,y0,x1,y1]} in 1080x1920 coordinates. Never include the creator, handle or captions."""
import subprocess,numpy as np,sys,json,os
from PIL import Image,ImageDraw,ImageFilter
from concurrent.futures import ThreadPoolExecutor as P
src,out,C=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])); os.makedirs(out,exist_ok=True)
def one(k):
    t,d,x,y,x1,y1=C[k]; w,h=(x1-x)//2*2,(y1-y)//2*2
    b=subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-t',str(d),'-i',src,'-vf',f'scale=1080:1920:flags=lanczos,crop={w}:{h}:{x}:{y},fps=20','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    F=np.frombuffer(b,np.uint8).reshape(-1,h,w,3)
    a=Image.new('L',(w,h),0); ImageDraw.Draw(a).rounded_rectangle((3,3,w-4,h-4),34,fill=255); a=np.array(a.filter(ImageFilter.GaussianBlur(1)))
    for i,f in enumerate(F): Image.fromarray(np.dstack([f,a])).save(f'{out}/v_{k}_{i:03d}.png',compress_level=3)
    S=Image.new('RGB',(6*240,250),(10,10,10))
    for q,i in enumerate(np.linspace(0,len(F)-1,6).astype(int)): im=Image.fromarray(F[i]); im.thumbnail((232,232)); S.paste(im,(q*240,16))
    ImageDraw.Draw(S).text((4,1),f'{k} {len(F)}',fill='yellow'); return S
with P(3) as p: R=list(p.map(one,C))
O=Image.new('RGB',(2880,250*((len(R)+1)//2)))
for i,s in enumerate(R): O.paste(s,(1440*(i%2),250*(i//2)))
O.save(out+'/strip.jpg')
