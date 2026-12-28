"""hqtop.py video outdir clips.json : for references where the creator fills the lower part and the graphics sit in a dark top band. Only the band is used, full width, on our tall frame in the same dark colour.
clips.json: {name:[start,seconds,[[x0,y0,x1,y1],..parts of the band to blank, 0-1],zoom]}. Out: v_<name>_NNN.jpg 1080x1920 30 fps + strip.jpg"""
import subprocess,sys,json,os,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor as P
TH=int(os.environ.get("TH","45")); cv2.setNumThreads(1); src,out,C=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])); BH=float(os.environ.get('BAND','.372')); CY=int(os.environ.get('CY','900')); os.makedirs(out,exist_ok=True)
def one(k):
    t,d,bl,z,sh,full=(C[k]+[[],1,0,0][len(C[k])-2:])[:6]; W,H=720,1280  # sh = move right (px), full = a flat drawing in a card: made full bleed, its sky and ground longer
    b=subprocess.run(['ffmpeg','-nostdin','-v','error','-threads','1','-ss',str(t),'-t',str(d),'-i',src,'-vf','fps=30','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout; F=np.frombuffer(b,np.uint8).reshape(-1,H,W,3)
    h=int(H*BH)
    for i,f in enumerate(F):
        if full:
            g=f[4:h]; m=(g.max(2)>TH); xs=np.where(m[:,:].mean(0)>.6)[0]; ys=np.where(m[:,W//4:3*W//4].mean(1)>.9)[0]; x0,x1,y0,y1=xs[0]+4,xs[-1]-3,ys[0]+4,ys[-1]-3; g=g[y0:y1,x0:x1]; s=1080/g.shape[1]
            g=cv2.resize(g,(1080,int(g.shape[0]*s)),interpolation=cv2.INTER_LANCZOS4); g=cv2.addWeighted(g,1.7,cv2.GaussianBlur(g,(0,0),1.8),-.7,0); y=CY-g.shape[0]//2; o=np.empty((1920,1080,3),np.float32); a=np.median(g[:4].reshape(-1,3),0); b=np.median(g[-4:].reshape(-1,3),0)
            o[:y]=a*np.linspace(.45,1,y)[:,None,None]; n=1920-y-g.shape[0]; o[-n:]=b*np.linspace(1,.25,n)[:,None,None]; o[y:y+g.shape[0]]=g; cv2.imwrite(f'{out}/v_{k}_{i:03d}.jpg',o.clip(0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,93]); continue
        f=f[4:h].astype(np.float32); c=np.median(np.concatenate([f[:,2:10].reshape(-1,3),f[:,-10:-2].reshape(-1,3)]),0)
        for x0,y0,x1,y1 in bl:
            m=np.zeros(f.shape[:2],np.float32); m[int(y0*h):int(y1*h),int(x0*W):int(x1*W)]=1; m=cv2.GaussianBlur(m,(0,0),3)[...,None]; f=f*(1-m)+c*m
        e=np.ones(f.shape[:2],np.float32); e[:14]=np.linspace(0,1,14)[:,None]; e[-14:]=np.linspace(1,0,14)[:,None]; e=e[...,None]; f=f*e+c*(1-e)
        s=1.5*z; g=cv2.resize(f.clip(0,255).astype(np.uint8),None,fx=s,fy=s,interpolation=cv2.INTER_LANCZOS4); g=cv2.addWeighted(g,1.7,cv2.GaussianBlur(g,(0,0),1.8),-.7,0)
        x=(g.shape[1]-1080)//2-sh;
        if x+1080>g.shape[1] or x<0: g=np.concatenate([np.full((g.shape[0],max(0,-x),3),c,np.uint8),g,np.full((g.shape[0],max(0,x+1080-g.shape[1]),3),c,np.uint8)],1); x=max(0,x)
        g=g[:,x:x+1080]; x=0; o=np.empty((1920,1080,3),np.uint8); o[:]=c.clip(0,255).astype(np.uint8); y=CY-g.shape[0]//2; X=max(0,-x); o[y:y+g.shape[0],X:X+g.shape[1]]=g
        cv2.imwrite(f'{out}/v_{k}_{i:03d}.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,93])
    return k,len(F)
if __name__=='__main__':
    with P(int(os.environ.get('J','2'))) as p: R=list(p.map(one,C))
    print(dict(R)); L=[f'{out}/v_{k}_{i:03d}.jpg' for k,n in R for i in(0,n//2,n-1)]; subprocess.run(['montage']+L+['-resize','200x','-geometry','+3+3','-background','#533','-tile','12x',out+'/strip.jpg'],check=True)
