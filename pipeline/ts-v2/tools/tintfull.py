"""tintfull.py video outdir clips.json : WHOLE scenes of a reference on one tinted, softly lit backdrop (finance.bros.in look), on our deep green.
The backdrop is the per-pixel median of frames across the video; what differs from it is the scene. Handle, progress line, captions and source line are left out (rows outside TOP..BOT).
clips.json {name:[start,seconds,[boxes to blank],[scale,y shift]]}"""
import os; os.environ['OMP_NUM_THREADS']=os.environ['OPENBLAS_NUM_THREADS']='1'
import subprocess,sys,json,os,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor as P
cv2.setNumThreads(1); src,out,C=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])); os.makedirs(out,exist_ok=True); W,H=1080,1920; TOP,BOT=int(os.environ.get('TOP',250)),int(os.environ.get('BOT',1400))
yy=np.arange(H)[:,None,None]/H; BG=np.repeat(np.array([22,30,8],np.float32)*(1-.45*np.abs(yy-.42)*2),W,1)
def rd(a): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-threads','1']+a+['-f','rawvideo','-'],capture_output=True).stdout,np.uint8).reshape(-1,H,W,3)
Y,X=np.mgrid[TOP:BOT:12,30:1050:12]; bas=lambda y,x:np.stack([((y/H-.42)*2)**i*((x/W-.5)*2)**j for i in range(7) for j in range(0,7-i)],-1).astype(np.float32)
B=bas(Y.ravel(),X.ravel()); FB=bas(*[v.ravel() for v in np.mgrid[TOP:BOT:8,0:W:8]])
def fit(a,pl):  # smooth backdrop of this very frame: robust curve through the pixels that look like backdrop
    v=cv2.GaussianBlur(a,(0,0),3)[Y,X].reshape(-1,3); q=pl[Y,X].reshape(-1,3)
    for r in (14,12,10,8,7,7):
        w=np.abs(v-q).max(1)<r
        if w.sum()<600: break
        c=np.linalg.lstsq(B[w],v[w],rcond=None)[0]; q=B@c
    o=pl.copy(); o[TOP:BOT]=cv2.resize((FB@c).reshape((BOT-TOP+7)//8,W//8,3),(W,BOT-TOP),interpolation=cv2.INTER_LINEAR); return o
def redo(a,fp): return (np.abs(cv2.GaussianBlur(a[TOP:BOT:6,::6],(0,0),1)-fp[TOP:BOT:6,::6]).max(2)>8).mean()>.42  # a flash or a new tint
def one(a):
    k,pl=a; pl=np.load(pl); t,d,bx,(sc,ty)=C[k]; F=rd(['-ss',str(t),'-t',str(d),'-i',src,'-vf','fps=30,scale=1080:1920:flags=lanczos,format=bgr24']); m=np.zeros((H,W,1),np.float32); m[TOP:BOT]=1
    for x0,y0,x1,y1 in bx: m[y0:y1,x0:x1]=0
    Z=[]
    for i,f in enumerate(F):
        a=f.astype(np.float32); g=float(np.median(a[1550:1600]-pl[1550:1600])); fp=fit(a,pl+g) if i%15==0 or redo(a,fp) else fp; bad=redo(a,fp); df=np.abs(a-fp).max(2); df=cv2.GaussianBlur(df,(0,0),.8)[...,None]; al=np.clip(df-9,0,16)/16*m; o=a*al
        M=np.float32([[sc,0,540*(1-sc)],[0,sc,ty]]); o=cv2.warpAffine(o,M,(W,H)); al=cv2.warpAffine(al,M,(W,H))[...,None]
        q=cv2.resize(o,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); gl=cv2.resize(cv2.GaussianBlur(q,(0,0),9),(W,H))*.2; z=(BG*(1-al)+o+gl*(1-al)).clip(0,255).astype(np.uint8)
        z=cv2.addWeighted(z,1.3,cv2.GaussianBlur(z,(0,0),1.3),-.3,0); Z.append(None if bad else cv2.imencode('.jpg',z,[cv2.IMWRITE_JPEG_QUALITY,94])[1])
    n=len(Z)  # a flashing frame shows the next clean one
    for i in range(n): b=next((Z[j] for j in list(range(i,n))+list(range(i,-1,-1)) if Z[j] is not None),None); b.tofile(f'{out}/v_{k}_{i:03d}.jpg')
    return k,(len(F),sum(z is None for z in Z))
if __name__=='__main__':
    D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout); pl=np.median(rd(['-i',src,'-vf',f'fps={41/D},scale=1080:1920,format=bgr24']),0).astype(np.float32); op=cv2.GaussianBlur(cv2.dilate(cv2.erode(cv2.medianBlur(pl.astype(np.uint8),9),np.ones((121,121))),np.ones((121,121))),(0,0),30).astype(np.float32); bad=cv2.dilate((np.abs(pl-op).max(2)>11).astype(np.uint8),np.ones((9,9)))[...,None]; pl=np.where(bad>0,op,pl)  # scene parts that stood still too long are taken out of the backdrop
    pf=out+'/plate.npy'; np.save(pf,pl); cv2.imwrite(out+'/plate.png',pl)
    with P(3) as p: R=list(p.map(one,[(k,pf) for k in C]))
    print(dict(R)); L=[f'{out}/v_{k}_{i:03d}.jpg' for k,(n,_) in R for i in(n//2,n-1)]
    subprocess.run(['montage']+L+['-resize','180x','-geometry','+3+3','-background','#444','-tile','14x',out+'/strip.jpg'],check=True)
