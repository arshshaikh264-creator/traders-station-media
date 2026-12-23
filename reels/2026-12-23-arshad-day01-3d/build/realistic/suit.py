# paints the race-suit colour + height maps in MakeHuman UV space (numpy raster of rest position)
import numpy as np, rider
from PIL import Image, ImageFilter
N=3072
def grp(b):
    if b.startswith(('upperarm','lowerarm')): return 0
    if b.startswith(('wrist','meta','finger')): return 1
    if b.startswith(('upperleg','lowerleg')): return 2
    if b.startswith(('foot','toe')): return 3
    if b.startswith(('neck','head','jaw','eye','oris','orb','ocu','lev','spec','temp','ris','tong')): return 4
    return 5
r=rider.Rig(); V=r.V; W=np.zeros((len(V),6))
for b,(i,w) in r.W.items(): W[i,grp(b)]+=w
W/=np.maximum(W.sum(1,keepdims=True),1e-6)
A=np.c_[V,W]; T=[];TU=[]
for f,u in zip(r.F,r.FU):
    for k in range(1,len(f)-1): T.append((f[0],f[k],f[k+1])); TU.append((u[0],u[k],u[k+1]))
M=np.zeros((N,N,9),np.float32); C=np.zeros((N,N),bool); UV=r.UV.copy(); UV[:,1]=1-UV[:,1]; UV=UV*N-.5
for t,u in zip(T,TU):
    p=UV[list(u)]; lo=np.floor(p.min(0)-1.5).astype(int); hi=np.ceil(p.max(0)+1.5).astype(int); lo=np.maximum(lo,0); hi=np.minimum(hi,N-1)
    if (hi<=lo).any(): continue
    X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1)); d=(p[1,1]-p[2,1])*(p[0,0]-p[2,0])+(p[2,0]-p[1,0])*(p[0,1]-p[2,1])
    if abs(d)<1e-9: continue
    a=((p[1,1]-p[2,1])*(X-p[2,0])+(p[2,0]-p[1,0])*(Y-p[2,1]))/d; b=((p[2,1]-p[0,1])*(X-p[2,0])+(p[0,0]-p[2,0])*(Y-p[2,1]))/d; c=1-a-b
    e=1.6/max(np.sqrt(abs(d)),1); m=(a>=-e)&(b>=-e)&(c>=-e); inside=(a>=0)&(b>=0)&(c>=0); m&=inside|~C[Y,X]
    q=a[...,None]*A[t[0]]+b[...,None]*A[t[1]]+c[...,None]*A[t[2]]; M[Y[m],X[m]]=q[m]; C[Y[m],X[m]]|=inside[m]
P=M[...,:3]; g=M[...,3:]; ax=np.abs(P[...,0]); sideL=P[...,0]>0
J=lambda b,t=False:(r.t if t else r.h)[b]*np.array([np.sign((r.t if t else r.h)[b][0]) or 1,1,1])
S=J('upperarm01.L');E=J('lowerarm01.L');Wr=J('wrist.L');H=J('upperleg01.L');K=J('lowerleg01.L');An=J('foot.L')
Q=np.stack([ax,P[...,1],P[...,2]],-1)
def limb(a,m,b):
    d1=(m-a);L1=np.linalg.norm(d1);d1/=L1;d2=(b-m);L2=np.linalg.norm(d2);d2/=L2
    t1=((Q-a)@d1)/L1;t2=((Q-m)@d2)/L2; t=np.where(t1<1,np.minimum(t1,1),1+np.maximum(t2,0)); up=t1<1
    out=np.array([1,0,.0]); o1=out-(out@d1)*d1;o1/=np.linalg.norm(o1);o2=out-(out@d2)*d2;o2/=np.linalg.norm(o2)
    v=np.where(up,(Q-a)@o1,(Q-m)@o2); fr=np.where(up,Q[...,1]-(a[1]+t1*L1*d1[1]),Q[...,1]-(m[1]+t2*L2*d2[1])); return t,v,fr   # t 0..1 upper,1..2 lower
ta,va,fa=limb(S,E,Wr); tl,vl,fl=limb(H,K,An)
arm=g[...,0]>.5;hand=g[...,1]>.5;foot=g[...,3]>.5;leg=(g[...,2]>.5);head=g[...,4]>.5;tor=~(arm|hand|foot|leg|head)
NAVY,NEON,WHT,BLK=(0.030,0.034,0.055),(0.52,0.74,0.002),(0.78,0.80,0.82),(0.012,0.012,0.014)
R=np.zeros((N,N),np.uint8)  # region: 0 navy 1 neon 2 white 3 black
z=P[...,2]; zs=S[2]; zh=H[2]
# torso
yoke=zs+.045-.42*np.maximum(ax-.03,0)-z
R[tor&(yoke<.075)]=2; R[tor&(yoke<.06)]=1
sp=ax-(.095+.10*np.clip((z-zh)/(zs-zh),0,1)); mid=(z<zs-.16)&(z>zh+.03)
R[tor&mid&(sp>0)]=2; R[tor&mid&(sp>.012)]=1
R[tor&(z<zh+.075)&(z>zh+.045)]=3
# arms
R[arm&(ta<.80)&(va>-.004)]=2; R[arm&(ta<.77)&(va>.006)]=1; R[arm&(ta>.80)&(ta<1.22)]=3
R[arm&(ta>1.22)&(ta<1.27)]=2; R[arm&(ta>1.27)&(ta<1.78)&(va>-.018)]=1; R[arm&(ta>1.78)]=0
# legs
th=vl-(.075*(tl-.25)+.01)
R[leg&(tl>.02)&(tl<.70)&(th>-.012)]=2; R[leg&(tl>.02)&(tl<.70)&(th>0)]=1; R[leg&(tl>.70)&(tl<.92)]=3
R[leg&(tl>1.24)&(tl<1.30)]=2; R[leg&(tl>1.30)&(tl<1.44)]=1
boot=leg&(tl>1.50); R[boot]=3; R[boot&(np.abs(tl-1.53)<.03)]=2; R[boot&(tl>1.60)&(vl>.012)&(np.abs(fl)<.022)]=1
R[foot]=3; R[foot&(z>.045)&(z<.066)]=2; R[foot&(z>.066)&(P[...,1]>An[1]+.02)&(z<.09)]=1
R[hand]=3; hd=np.linalg.norm(Q-Wr,axis=-1); R[hand&(hd<.03)]=1; R[hand&(hd>.045)&(hd<.085)&(P[...,1]<Wr[1]+.03)]=1
R[head]=3
col=np.array([NAVY,NEON,WHT,BLK])[R]
from PIL import ImageDraw,ImageFont
_a=Image.new('L',(1200,900),0); ImageDraw.Draw(_a).text((600,450),'76',font=ImageFont.truetype('../d3/web/fonts/InterBlackNO.ttf',760),fill=255,anchor='mm'); _b=np.asarray(_a,np.float32)/255
_o=np.asarray(_a.filter(ImageFilter.MaxFilter(25)),np.float32)/255
_uu=((P[...,0]/.30+.5)*1200).astype(int); _vv=((.5-(z-(zh+.225))/.225)*900).astype(int); _ok=tor&(P[...,1]<(S[1]-.02))&(_uu>=0)&(_uu<1200)&(_vv>=0)&(_vv<900)
_i=np.where(_ok,_b[np.clip(_vv,0,899),np.clip(_uu,0,1199)],0)[...,None]; _k=np.where(_ok,_o[np.clip(_vv,0,899),np.clip(_uu,0,1199)],0)[...,None]
col=col*(1-_k)+np.array(BLK)*_k; col=col*(1-_i)+np.array(NEON)*_i
# height: seams, ribs, folds
ed=np.zeros((N,N),np.float32); ed[1:]+=R[1:]!=R[:-1]; ed[:,1:]+=R[:,1:]!=R[:,:-1]; ed=np.asarray(Image.fromarray((np.clip(ed,0,1)*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.6)),np.float32)/255
h=.5-.35*np.clip(ed*2,0,1)
rib=(arm&(ta>.80)&(ta<1.22))|(leg&(tl>.70)&(tl<.92)); tt=np.where(arm,ta*22,tl*30); h+=np.where(rib,.22*np.abs(np.sin(tt*np.pi))-.1,0)
def nz(s,seed):
    q=np.random.default_rng(seed).random((s,s)); return np.asarray(Image.fromarray((q*255).astype(np.uint8)).resize((N,N),Image.BICUBIC),np.float32)/255-.5
wp=nz(40,1)*2.4+nz(90,2)*.8
fold=np.zeros((N,N),np.float32)
for m,t,c,s,k in ((arm,ta,1.0,.30,7),(arm,ta,.08,.16,8),(arm,ta,1.75,.2,9),(leg,tl,.05,.16,10),(leg,tl,1.02,.25,9),(leg,tl,1.45,.12,10)): fold+=np.where(m,np.exp(-((t-c)/s)**2)*np.sin(2*np.pi*(t*k+wp)),0)
fold+=np.where(tor,np.exp(-((z-zh-.12)/.09)**2)*np.sin(2*np.pi*(z*26+wp)),0)
h+=.16*np.where(rib,.25,1)*fold+.05*nz(60,5)
def srgb(c): return np.where(c<.0031,c*12.92,1.055*np.clip(c,0,1)**(1/2.4)-.055)
Image.fromarray((srgb(col)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)).save('suit_col.png')
Image.fromarray((np.clip(h,0,1)*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1)).save('suit_h.png')
np.save('grp.npy',W); print('covered',C.mean())
