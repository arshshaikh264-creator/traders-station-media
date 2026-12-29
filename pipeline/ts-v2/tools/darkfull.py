"""darkfull.py video outdir clips.json [refbg B,G,R]: WHOLE scenes of a dark flat-graphics reference (genzfinancer look since Dec 2026), full width, on our deep green.
Title, tab row, handle and captions are left out; the scene is set 115 px lower, clear of our title. clips.json {name:[start,seconds,[[x0,y0,x1,y1] mascot boxes in 1080x1920]]}A 4th value [scale, y shift] makes a scene smaller, clear of title and captions."""
import subprocess,sys,json,os,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor as P
cv2.setNumThreads(1); src,out,C=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])); os.makedirs(out,exist_ok=True); W,H=1080,1920; TOP,BOT,DY=int(os.environ.get("TOP",446)),1392,int(os.environ.get("DY",115))
yy=np.arange(H)[:,None,None]/H; BG=np.repeat(np.array([22,30,8],np.float32)*(1-.45*np.abs(yy-.42)*2),W,1)
def one(k):
    t,d=C[k][:2]; bx=C[k][2] if len(C[k])>2 else []
    b=subprocess.run(['ffmpeg','-v','error','-threads','1','-ss',str(t),'-t',str(d),'-i',src,'-vf','fps=30,scale=1080:1920:flags=lanczos,format=bgr24','-f','rawvideo','-'],capture_output=True).stdout; F=np.frombuffer(b,np.uint8).reshape(-1,H,W,3)
    rb=np.median(F[0][1500:1700],(0,1)).astype(np.float32); m=np.zeros((H,W,1),np.float32); m[TOP:BOT]=1; m=cv2.GaussianBlur(m,(1,31),0)[...,None]; m[:TOP]=0
    for x0,y0,x1,y1 in bx: m[y0:y1,x0:x1]=0
    for i,f in enumerate(F):
        a=f.astype(np.float32); df=a-rb; up=np.clip(np.abs(df).max(2,keepdims=True)-7,0,20)/20*m   # what differs from the plain backdrop
        o=np.zeros_like(a); o=a*up; al=up; sc,ty=(C[k][3] if len(C[k])>3 else (1,DY)); M=np.float32([[sc,0,540*(1-sc)],[0,sc,ty]]); o=cv2.warpAffine(o,M,(W,H)); al=cv2.warpAffine(al,M,(W,H))[...,None]
        q=cv2.resize(o,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); g=cv2.resize(cv2.GaussianBlur(q,(0,0),9),(W,H))*.2
        z=BG*(1-al)+o+g*(1-al); z=z.clip(0,255).astype(np.uint8); z=cv2.addWeighted(z,1.3,cv2.GaussianBlur(z,(0,0),1.3),-.3,0); cv2.imwrite(f'{out}/v_{k}_{i:03d}.jpg',z,[cv2.IMWRITE_JPEG_QUALITY,94])
    return k,len(F)
if __name__=='__main__':
    with P(3) as p: R=list(p.map(one,list(C)))
    print(dict(R)); L=[f'{out}/v_{k}_{i:03d}.jpg' for k,n in R for i in(0,n-1)]
    subprocess.run(['montage']+L+['-resize','180x','-geometry','+3+3','-background','#444','-tile','16x',out+'/strip.jpg'],check=True)
