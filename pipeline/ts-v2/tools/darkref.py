"""darkref.py video outdir clips.json : WHOLE light (white) reference frames, full 9:16, turned to the page's dark theme; coloured cards, coins and charts keep their own colours.
Creator's title, captions, handle, note line and mascot are taken out. clips.json: {name:[start,seconds,top,mirrorTo,[x0,y0,x1,y1] or null]}
top: rows above are cleared (title); mirrorTo: in the mascot's box rows above it are taken from the mirrored side (a card behind his head), rows below become plain backdrop; the scene is set 120 px lower, clear of our title. box: a white card to keep visible as a panel."""
import subprocess,sys,json,os,glob,numpy as np,cv2
from concurrent.futures import ProcessPoolExecutor as P
cv2.setNumThreads(1); src,out,C=sys.argv[1],sys.argv[2],json.load(open(sys.argv[3])); os.makedirs(out,exist_ok=True); W,H=1080,1920
MB=(20,960,268,1400)
def fr(t,d): b=subprocess.run(['ffmpeg','-v','error','-threads','1','-ss',str(t),'-t',str(d),'-i',src,'-vf','fps=30,format=bgr24','-f','rawvideo','-'],capture_output=True).stdout; return np.frombuffer(b,np.uint8).reshape(-1,H,W,3)
yy=np.arange(H)[:,None,None]/H
BG=np.array([22,30,8],np.float32)*(1-.45*np.abs(yy-.42)*2)   # B,G,R deep green
def one(k):
    t,d,top,mir,box=C[k]; F=fr(t,d)
    for i,f0 in enumerate(F):
        f=f0.copy(); x0,y0,x1,y1=MB
        f[mir:y1,x0:x1]=252
        if mir>y0 and box: m=f0[:,::-1]; f[y0:mir,x0:x1]=m[y0:mir,x0:x1]
        elif mir>y0:   # a coloured card runs behind his head: fill his place from the card on both sides of him
            f[y0:mir,x0:x1]=f0[y0:mir,x0:x1]; Lc=f0[1002:mir,90:97].astype(np.float32).mean(1,keepdims=True); Rc=f0[1002:mir,260:266].astype(np.float32).mean(1,keepdims=True); u=np.repeat(np.linspace(0,1,161)[None,:,None],mir-1002,0); u[16:]=1; f[1002:mir,97:258]=Lc*(1-u)+Rc*u
        f[:top]=252; f[1330:]=252; full=f; f=f[380:1340]
        a=f.astype(np.float32); BGc=BG[380:1340]; mx,mn=a.max(2),a.min(2); sat=mx-mn; Y=a@np.array([.114,.587,.299],np.float32)
        col=((sat>38)&(mx>95)|((Y<175)&(Y>85)&(sat>18))).astype(np.uint8); col=cv2.morphologyEx(col,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
        cs,h=cv2.findContours(col,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_SIMPLE); keep=col.copy()
        for j,c in enumerate(cs):
            if h[0][j][3]>=0:
                A=cv2.contourArea(cs[h[0][j][3]]); a1=cv2.contourArea(c)
                if a1<.17*A and A>1500: cv2.drawContours(keep,cs,j,1,-1)
        k1=cv2.GaussianBlur(keep.astype(np.float32),(0,0),.8)[...,None]
        inv=np.clip((250-Y)/215,0,1)[...,None]; inv[670:][inv[670:]<.09]=0; inv[inv<.022]=0; dark=BGc+(np.array([245,255,248],np.float32)-BGc)*inv
        if box:
            bx=np.zeros((H,W),np.float32); cv2.rectangle(bx,(box[0]+26,box[1]),(box[2]-26,box[3]),1,-1); cv2.rectangle(bx,(box[0],box[1]+26),(box[2],box[3]-26),1,-1)
            for cx in(box[0]+26,box[2]-26):
                for cy in(box[1]+26,box[3]-26): cv2.circle(bx,(cx,cy),26,1,-1)
            bx=bx[380:1340]; g=cv2.GaussianBlur(bx,(0,0),18)[...,None]; b2=cv2.GaussianBlur(bx,(0,0),1)[...,None]; dark=dark+np.array([14,34,10],np.float32)*g*(1-b2)*1.6+np.array([26,40,16],np.float32)*b2*(1-inv)
        o=dark*(1-k1)+(a*1.0)*k1
        q=cv2.resize(a*k1,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA); glow=cv2.resize(cv2.GaussianBlur(q,(0,0),7),(W,960),interpolation=cv2.INTER_LINEAR)*.16*(1-k1); o=o+glow
        o=o.clip(0,255).astype(np.uint8); o=cv2.addWeighted(o,1.35,cv2.GaussianBlur(o,(0,0),1.3),-.35,0); z=np.repeat(BG,W,1).clip(0,255).astype(np.uint8); z[500:1460]=o; cv2.imwrite(f'{out}/v_{k}_{i:03d}.jpg',z,[cv2.IMWRITE_JPEG_QUALITY,93])
    return k,len(F)
if __name__=='__main__':
    ks=sys.argv[4].split(',') if len(sys.argv)>4 else list(C)
    with P(3) as p: R=list(p.map(one,ks))
    print(dict(R)); L=[f'{out}/v_{k}_{i:03d}.jpg' for k,n in R for i in(0,n//2,n-1)]
    subprocess.run(['montage']+L+['-resize','270x','-geometry','+3+3','-background','#444','-tile','15x',out+'/strip.jpg'],check=True)
