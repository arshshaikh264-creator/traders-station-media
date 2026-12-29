"""hqfull.py video outdir clips.json mode(paint|board) : WHOLE reference frames (full 9:16, nothing cropped) for the full-screen HQ look.
Only the creator's title, captions, handle, progress line and follow button are painted out; our own title and captions sit there.
clips.json: {name:[start,seconds,title 1/0,caption top y]}. Frames where the creator, mascot or avatar shows must not be listed. Out: v_<name>_NNN.jpg 1080x1920 30 fps + strip.jpg"""
import subprocess,sys,json,os,glob,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor as P
cv2.setNumThreads(1); src,out,C,mode=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])),sys.argv[4]; FOL=sys.argv[5].split(',') if len(sys.argv)>5 else []; os.makedirs(out,exist_ok=True)
W,H=(720,1280) if mode=='paint' else (1080,1920); q=W/1080
Z=[(40,95,470,200),(0,175,1080,480),(60,1420,1020,1720)]           # logo, label + title, captions + line + handle
def paint(f,fol=0,top=1,cy=1420):
    M=np.zeros((H,W),np.uint8); g=f.max(2)
    for i,(x0,y0,x1,y1) in enumerate(Z):
        if i==1 and not top: continue                              # clip without a creator title
        if i==1 and top==3: M[int(165*q):int(420*q),int(40*q):int(880*q)]=255; continue   # left title on a bright sky: whole box
        if i==1 and top==4: M[int(165*q):int(490*q),int(330*q):int(750*q)]=255; continue   # small centred title: whole box
        if i==1 and top==2: M[int(195*q):int(410*q),int(190*q):int(900*q)]=255; continue   # gold title on a bright sky: whole box
        if i==2: y0=cy                                             # two-line caption starts higher
        x0,y0,x1,y1=[int(v*q) for v in(x0,y0,x1,y1)]; r=g[y0:y1,x0:x1]
        if i==0: M[y0:y1,x0:int(300*q)]=255 if (r.max()>150) else 0; continue
        t=cv2.subtract(r,cv2.morphologyEx(r,cv2.MORPH_OPEN,np.ones((37,37),np.uint8))); m=((t>38)&(r>120)).astype(np.uint8)
        n,l,s,_=cv2.connectedComponentsWithStats(m)
        for k in range(1,n):
            if s[k,4]<6 or s[k,2]>400*q and s[k,3]>90*q: m[l==k]=0
        M[y0:y1,x0:x1]|=cv2.dilate(m*255,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13)))
    s=.5; sm=cv2.resize(f,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); ms=cv2.resize(M,(sm.shape[1],sm.shape[0]),interpolation=cv2.INTER_NEAREST); a=cv2.inpaint(sm,cv2.dilate(ms,np.ones((3,3),np.uint8)),4,cv2.INPAINT_TELEA)
    a=cv2.GaussianBlur(cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC),(0,0),6); k=(cv2.GaussianBlur(M,(0,0),2)/255.)[...,None]; o=f*(1-k)+a*k
    y0,y1=int(1588*q),int(1622*q); u=np.linspace(0,1,y1-y0)[:,None,None]; o[y0:y1]=o[y0-3:y0].mean(0,keepdims=True)*(1-u)+o[y1:y1+3].mean(0,keepdims=True)*u
    # follow button (clips named in argument 5): blend straight across it from the clean rows above and below
    x0,y0,x1,y1=[int(v*q) for v in(180,1275,905,1412)]; b=f[y0:y1,x0:x1]; mid=f[int(1335*q),int(230*q):int(850*q)]
    if fol:
        u=np.linspace(0,1,y1-y0)[:,None,None]; A=cv2.GaussianBlur(o[y0-6:y0,x0:x1].mean(0,keepdims=True),(31,1),0); B=cv2.GaussianBlur(o[y1:y1+6,x0:x1].mean(0,keepdims=True),(31,1),0); fill=A*(1-u)+B*u
        w=np.ones((y1-y0,x1-x0),np.float32); w=cv2.copyMakeBorder(w[10:-10,10:-10],10,10,10,10,cv2.BORDER_CONSTANT,value=0); w=cv2.GaussianBlur(w,(0,0),4)[...,None]; o[y0:y1,x0:x1]=o[y0:y1,x0:x1]*(1-w)+fill*w
    return o.clip(0,255).astype(np.uint8)
def board(f):
    o=f.astype(np.float32); c=cv2.GaussianBlur(o[262:300].mean(0,keepdims=True),(0,0),30); r=np.random.default_rng(1).normal(0,1.6,(H,W,1)).astype(np.float32)
    o[:262]=c+r[:262]*1.0
    for y0,y1 in((1385,1540),(1590,1720)):
        A=cv2.GaussianBlur(o[y0-14:y0].mean(0,keepdims=True),(0,0),25); B=cv2.GaussianBlur(o[y1:y1+14].mean(0,keepdims=True),(0,0),25); u=np.linspace(0,1,y1-y0)[:,None,None]; o[y0:y1]=A*(1-u)+B*u+r[y0:y1]
    return o.clip(0,255).astype(np.uint8)
def one(k):
    t,d=C[k][:2]; b=subprocess.run(['ffmpeg','-v','error','-threads','1','-ss',str(t),'-t',str(d),'-i',src,'-vf',f'fps=30,scale={W}:{H}:flags=lanczos','-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    F=np.frombuffer(b,np.uint8).reshape(-1,H,W,3)
    for i,f in enumerate(F):
        a=paint(f,k in FOL,*C[k][2:4]) if mode=='paint' else board(f)
        if W!=1080: a=cv2.resize(a,(1080,1920),interpolation=cv2.INTER_LANCZOS4)
        a=cv2.bilateralFilter(a,5,14,3) if mode=='paint' else a; a=cv2.addWeighted(a,1.65,cv2.GaussianBlur(a,(0,0),1.6),-.65,0); cv2.imwrite(f'{out}/v_{k}_{i:03d}.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,93])
    return k,len(F)
if __name__=='__main__':
    with P(3) as p: R=list(p.map(one,C))
    print(dict(R)); L=[f'{out}/v_{k}_{i:03d}.jpg' for k,n in R for i in(0,n//2,n-1)]
    subprocess.run(['montage']+L+['-resize','270x','-geometry','+3+3','-background','#111','-tile','12x',out+'/strip.jpg'],check=True)
