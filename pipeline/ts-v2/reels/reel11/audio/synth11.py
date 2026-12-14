import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel11'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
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
turn=B(30.3); q=B(16.0)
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
def ty(t,d,g=.6): s=HS['keyboard_typing'][:int(d*SR)].copy(); k=int(.05*SR); s[-k:]*=np.linspace(1,0,k); add(sfx,s,t,g)
def riser_to(t_end,d=1.6,g=.8): s=HS['riser']; s=s[-int(d*SR):] if len(s)>d*SR else s; add(sfx,s,t_end-len(s)/SR,g)
S('deep_whoosh',0,1.0)
if V=='A': S('click',.1,.8); S('cash_register',1.8,.55); S('vine_boom',1.85,.35); S('quick_whoosh',3.6,.7); S('vine_boom',4.0,.6); S('camera_shutter',6.0,.7); S('magic_reveal',8.0,.6); S('click',8.9,.8); S('click',9.3,.8); S('click',9.7,.8)
if V=='B': S('click',.1,.8); S('quick_whoosh',1.5,.6); S('cash_register',2.6,.5); S('vine_boom',4.0,.6); S('camera_shutter',5.3,.7); S('magic_reveal',5.8,.6); S('click',7.4,.8); S('click',7.9,.8); S('click',8.4,.8)
if V=='C': S('swish_zoom',.1,.7); S('vine_boom',2.6,.7); riser_to(5.1,1.3,.6); S('magic_reveal',5.1,.7); S('cash_register',6.6,.45)
if V=='D': S('click',1.2,.8); S('quick_whoosh',6.2,.6); S('click',6.3,.8); S('click',6.6,.8); ty(7.4,.9,.5)
S('camera_shutter',bs-.04,.75)
for a in [7.2,11.0,16.0,18.4,27.4,30.3,35.2,40.6,46.6,50.9]: S('camera_shutter',B(a)-.04,.7)
# b1 fan, map, BLDC
S('swish_zoom',B(.1),.8); S('swish_zoom',B(1.5),.8); S('click',B(2.1),.8); S('click',B(4.2),.8); S('click',B(5.4),.7)
# b2 donut 46%
riser_to(B(9.5),1.0,.5); S('vine_boom',B(9.5),.45)
# b3 revenue bars
for a in [12.5,13.3,13.9]: S('click',B(a),.8)
S('cash_register',B(14.0),.6)
# b4 losses
S('vine_boom',B(16.6),.8); S('wrong',B(17.4),.5)
# b5 profit trick
S('cash_register',B(18.6),.5); ty(B(21.1),.8,.5); S('quick_whoosh',B(23.6),.6); riser_to(B(25.4),1.5,.7); S('vine_boom',B(25.45),.85)
# b6 calendar + 3 tags
S('click',B(27.5),.8)
for i in range(3): S('click',B(28.9)+i*.4,.8)
# b7/b8 gauges
S('swish_zoom',B(32.2),.7); riser_to(B(33.8),1.5,.5); S('right',B(34.1),.6)
S('swish_zoom',B(37.3),.7); riser_to(B(38.7),1.3,.5); S('right',B(39.1),.6)
# b9 GMP
S('cash_register',B(41.2),.5); S('vine_boom',B(43.3),.6)
if V=='D': S('right',B(43.4),1.0)
S('click',B(45.0),.8)
# b10 skip
S('wrong',B(47.2),.6); S('wrong',B(48.5),.6); S('vine_boom',B(49.6),.5)
# b11
S('click',B(51.0),.8); S('magic_reveal',B(52.7),.6); S('click',B(53.0),.8); S('quick_whoosh',B(54.8),.7); S('right',B(55.0),.6)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
