import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel19'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
SR=48000; DUR=TL['duration']; N=int(SR*DUR); bs=TL['bs']; rng=np.random.default_rng(4)
C=TL['cuts']; f=lambda t: t-sum(min(b,t)-a for a,b in C if a<t); B=lambda v: bs+f(v)
def write(p,x):
    x=np.clip(x,-1,1); st=np.stack([x,x],1)
    with wave.open(p,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
def lpf(x,fc): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(f/fc)**4); return np.fft.irfft(X,len(x))
def hpf(x,fc): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(fc/np.maximum(f,1))**4); return np.fft.irfft(X,len(x))
def add(buf,sig,t,g=1.):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N and j>i: buf[i:j]+=sig[:j-i]*g
tt=lambda d: np.arange(int(d*SR))/SR
BPM={'A':104,'B':118,'C':96,'D':112}[V]; beat=60/BPM; mus=np.zeros(N)
def kick(): t=tt(.45); f=42+95*np.exp(-t*28); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)
def hat(): t=tt(.05); return hpf(rng.standard_normal(len(t)),7000)*np.exp(-t*90)*.14
def snare(): t=tt(.25); return hpf(rng.standard_normal(len(t)),1200)*np.exp(-t*20)*.3+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.2
def bass(f,d):
    t=tt(d)
    s=np.sin(2*np.pi*f*t)*np.exp(-t*3)*1.3 if V=='D' else np.sign(np.sin(2*np.pi*f*t))*.6 if V=='C' else (2*((f*t)%1)-1)*.6 if V=='B' else np.sin(2*np.pi*f*t)+.3*np.sign(np.sin(2*np.pi*f*t))
    return lpf(s,300 if V!='B' else 500)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.04)*.42
def lead(f,d=.35):
    t=tt(d)
    if V=='A': s=(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*9)*.09        # pluck
    elif V=='B': s=lpf((2*((f*t)%1)-1)*np.exp(-t*5),2500)*.07                          # saw arp
    elif V=='D': s=(np.sin(2*np.pi*f*t)+.25*np.sin(2*np.pi*f*4*t))*np.exp(-t*3.5)*(1+.3*np.sin(2*np.pi*6*t))*.06  # vibraphone
    else: s=np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*4)*.045                               # square (pixel JRPG)
    return s
def pad(fs,d): t=tt(d); s=sum(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.006*t+1) for f in fs); return lpf(s,1200)*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.8)*.035
prog=[(36.7,[146.8,174.6,220]),(29.1,[116.5,146.8,174.6]),(32.7,[130.8,164.8,196]),(27.5,[110,138.6,164.8])]
turn=B(80.9); q=B(14.5)
hush=lambda t: q-.05<=t<q+1.0
for b in range(int(DUR/beat)+1):
    t0=b*beat
    if t0>=DUR-1.5: break
    if hush(t0): continue
    root,ch=prog[(b//4)%4]; hot=t0>=turn
    add(mus,kick(),t0,.8 if (b%2==0 or hot) else .0)
    add(mus,hat(),t0+beat*(.66 if V=='D' else .5),.8)
    if hot and b%2==1: add(mus,snare(),t0,.6)
    add(mus,bass(root,beat*.45),t0,.9); add(mus,bass(root,beat*.2),t0+beat*.75,.5)
    for k in range(2): add(mus,lead(ch[[0,2,1,2][(b*2+k)%4]]*(2 if V!='C' else 4)),t0+k*beat/2,1)
    if b%4==0: add(mus,pad(ch,4*beat),t0,1.2)
fo=np.ones(N); a=int((DUR-2.5)*SR); fo[a:]=np.linspace(1,0,N-a)**1.5; mus*=fo; fi=int(.3*SR); mus[:fi]*=np.linspace(0,1,fi)
mus=mus/np.max(np.abs(mus))*.9; write(f'{R}/audio/music_{V}.wav',mus)
# ---------- SFX: house kit (brand/sfx) ----------
sys.path.insert(0,'/home/user/traders_station/brand/sfx'); from house_sfx import HS
sfx=np.zeros(N); S=lambda n,t,g=1.: add(sfx,HS[n],t,g)
def riser_to(t_end,d=1.6,g=.8): s=HS['riser']; s=s[-int(d*SR):] if len(s)>d*SR else s; add(sfx,s,t_end-len(s)/SR,g)
S('deep_whoosh',0,1.0)
if V=='A': S('click',.1,.8); S('right',.8,.6); [S('click',2.3+i*.12,.35) for i in range(7)]; S('wrong',4.0,.6)
if V=='B': S('cash_register',.2,.7); S('click',.8,.6); S('swish_zoom',2.4,.6); S('magic_reveal',3.8,.6)
if V=='C': S('click',.1,.7); S('click',.6,.6); S('click',1.0,.6); S('vine_boom',2.0,.8); S('wrong',3.4,.6)
if V=='D': S('click',1.0,.8); S('quick_whoosh',4.6,.6); S('click',4.6,.8); S('click',5.5,.8); S('click',6.4,.8)
S('camera_shutter',bs-.04,.75)
for a in [20.8,27.8,49.8,66.1,80.9,102.4,125.8,136.7]: S('camera_shutter',B(a)-.04,.7)
[S('click',B(a),.6) for a in (0.8,2.8,4.0)]; [S('click',B(a),.35) for a in (6.7,7.7,8.5,9.4,10.1,11.1,11.8)]; S('wrong',B(14.5),.7); S('vine_boom',B(18.7),.8)
S('click',B(22.3),.5); S('swish_zoom',B(24.0),.5); S('click',B(25.8),.6)
S('click',B(32.5),.6); S('quick_whoosh',B(33.9),.5); S('click',B(35.8),.5); S('quick_whoosh',B(40.8),.5); S('wrong',B(43.2),.6)
riser_to(B(45.6),1.0,.6); S('cash_register',B(45.6),.7); S('click',B(48.0),.6)
S('swish_zoom',B(50.4),.5); [S('click',B(a),.4) for a in (57.1,57.8,58.6,59.2)]; S('magic_reveal',B(60.6),.5); S('vine_boom',B(64.1),.6)
S('cash_register',B(70.1),.6); S('click',B(74.7),.6); S('cash_register',B(77.8),.6); S('wrong',B(79.7),.6)
[S('click',B(a),.6) for a in (84.1,87.4,89.6)]; S('click',B(95.0),.5); riser_to(B(98.7),1.0,.6); S('vine_boom',B(98.7),.9); S('click',B(100.8),.5)
if V=='D': S('right',B(98.8),1.0)
S('click',B(106.6),.6); S('keyboard_typing',B(108.4),.4); S('vine_boom',B(110.1),.8); S('swish_zoom',B(112.0),.6); S('magic_reveal',B(115.7),.6)
S('click',B(121.5),.7); S('right',B(123.5),.5); S('click',B(124.8),.5)
S('right',B(130.1),.6); S('wrong',B(132.3),.6); S('vine_boom',B(135.6),.6)
S('click',B(137.3),.6); S('quick_whoosh',B(139.6),.7); S('right',B(139.7),.6)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
