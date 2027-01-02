import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, map_coordinates as M, zoom
W,H=900,560
def fbm(r,w,h,s0=5,o=6):
    a=np.zeros((h,w)); am=1
    for i in range(o):
        s=s0*2**i; g=r.standard_normal((h*s//w+4,s+4)); z=zoom(g,(h/(g.shape[0]-3),w/(g.shape[1]-3)),order=3)[:h,:w]; a+=am*z; am*=.52
    return a/a.std()
for k in range(5):
    r=np.random.default_rng(40+k); y,x=np.mgrid[0:H,0:W].astype(float); col=np.zeros((H,W)); al=np.zeros((H,W))
    n=230; L=[]
    for i in range(n):
        u=r.normal(0,.34); u=np.clip(u,-.85,.85); top=(1-abs(u)**1.6)*(.62+.38*np.sin(u*6+k*2)); v=r.uniform(0,1)**.8*top; L.append((u,v,r.uniform(.05,.13)*(1.15-.5*v)*(1.1-.5*abs(u))))
    L.sort(key=lambda q:q[1]*-1+r.uniform(0,.35))   # top ones first, lower ones in front
    for u,v,R in L:
        cx=W/2+u*W*.46; cy=H*.80-v*H*.60; R=R*W; d=np.hypot(x-cx,(y-cy)*1.05)/R; a=np.clip((1-d)/.35,0,1); a=a*a*(3-2*a)*.85
        nz=np.sqrt(np.clip(1-d*d,0,1)); lit=.27+.34*(-(y-cy)/R)+.20*((x-cx)/R)+.12*nz+.36*v
        col=col*(1-a)+lit*a; al=al+(1-al)*a
    f1,f2=fbm(r,W,H),fbm(r,W,H); q=[y+f1*9,x+f2*9]; col=M(col,q,order=1,mode='nearest'); al=M(al,q,order=1,mode='constant')
    al=G(al,2.2); base=np.clip((H*.86-y)/(H*.22),0,1); al=al*(base*base*(3-2*base)); al=np.clip(al*1.25-.16+.10*fbm(r,W,H,8)*(1-al),0,1)
    ed=np.minimum(np.minimum(x,W-1-x)/60,np.minimum(y,H-1-y)/40); al*=np.clip(ed,0,1); col=np.clip(G(col,1.3)+.035*f1,0,1.15)
    lo=np.array([.060,.085,.150]); mid=np.array([.30,.33,.43]); hi=np.array([1.0,.80,.62]); t=np.clip(col,0,1)[...,None]
    rgb=np.where(t<.5,lo+(mid-lo)*(t*2),mid+(hi-mid)*((t-.5)*2)**1.3); rgb=np.clip(rgb,0,1)**(1/2.2)
    Image.fromarray((np.dstack([rgb,al])*255).astype(np.uint8),'RGBA').save(f'v3/cl/{k}.png')
