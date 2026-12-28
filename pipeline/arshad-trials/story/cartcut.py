"""cartoon references (720x1280): their title band is painted out, the drawing moved 100 px up and its floor made longer -> <reel>/web/wf
usage: cartcut.py <mp4> <reelDir> <lo> <hi> [step] ; bands.json in reelDir: [[from,to,top,bottom,keep(1=no move)],..] default 118..376"""
import subprocess,numpy as np,cv2,sys,json,os
S,R,LO,HI=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); ST=int(sys.argv[5]) if len(sys.argv)>5 else 1
B=json.load(open(R+'/bands.json')) if os.path.exists(R+'/bands.json') else []; UP=100; DB=int(os.environ.get('BOT','384')); cv2.setNumThreads(1)
p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-ss',str(LO/30),'-i',S,'-frames:v',str(HI-LO+1),'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
for n in range(LO,HI+1):
    r=p.stdout.read(720*1280*3)
    if len(r)<720*1280*3: break
    if (n-LO)%ST: continue
    a,b,keep=118,DB,0
    for x in B:
        if x[0]<=n<=x[1]: a,b,keep=x[2],x[3],x[4]
    f=np.frombuffer(r,np.uint8).reshape(1280,720,3).copy(); t=np.linspace(0,1,b-a)[:,None,None]
    def k(y0,y1,w):
        q=np.median(f[y0:y1],0).astype(np.uint8)[None]; q=np.pad(q,((0,0),(150,150),(0,0)),'edge'); q=np.repeat(q,3,0)
        if w: q=np.stack([cv2.medianBlur(np.repeat(q[...,c],1,0),255) for c in range(3)],-1)
        return cv2.GaussianBlur(q[:1].astype(np.float32),(0,0),28)[0][150:-150]
    tp,bt=k(a-8,a,0),k(b,b+6,1); w=cv2.GaussianBlur((np.abs(bt.mean(-1)-np.median(f[a-8:a].mean(-1)))>13).astype(np.float32)[None],(0,0),12)[0][:,None]; w=np.maximum(w,cv2.dilate((w>.02).astype(np.float32),np.ones((41,1)))); md=np.median(np.where(w<.5,bt,np.nan),0) if (w<.5).any() else None; md=np.nanmedian(np.where(w<.5,bt,np.nan),0) if (w<.5).sum()>60 else tp; bt=bt*(1-w)+md*w; bt=cv2.GaussianBlur(np.pad(bt,((150,150),(0,0)),'edge')[None].astype(np.float32),(0,0),25)[0][150:-150]
    f[a:b]=np.clip(tp*(1-t)+bt*t+np.random.normal(0,.7,(b-a,720,1)),0,255).astype(np.uint8)
    if not keep: f=np.vstack([f[UP:],f[1280-UP:][::-1]])
    g=cv2.resize(f,(1080,1920),interpolation=cv2.INTER_LANCZOS4); g=cv2.addWeighted(g,1.45,cv2.GaussianBlur(g,(0,0),1.6),-.45,0); cv2.imwrite(f'{R}/web/wf/{n:04d}.jpg',g,[cv2.IMWRITE_JPEG_QUALITY,92])
