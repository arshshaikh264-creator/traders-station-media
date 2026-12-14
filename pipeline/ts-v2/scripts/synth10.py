import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel10'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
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
turn=B(83.1); q=B(51.3)
hush=lambda t: q-.05<=t<q+1.6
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
# hooks
if V=='A': ty(.3,1.2,.5); S('quick_whoosh',3.3,.7); S('click',4.9,.9); riser_to(7.8,1.4,.6); S('magic_reveal',7.8,.8); S('vine_boom',8.2,.35)
if V=='B': S('click',.2,.9); S('click',1.6,.9); S('click',2.3,.9); S('swish_zoom',3.2,.9); S('quick_whoosh',3.7,.6); S('magic_reveal',5.4,.8); S('camera_shutter',6.6,.8); S('vine_boom',8.0,.5)
if V=='C': S('magic_reveal',.1,.6); S('vine_boom',2.0,.6); S('quick_whoosh',3.0,.7); riser_to(5.9,1.2,.5); S('cash_register',4.9,.45)
if V=='D':
    S('click',1.5,.8); S('click',2.9,.8)
    for k,t0 in enumerate([7.6,7.8,8.0]): S('click',t0,.8)
    for t0 in [8.2,9.2,9.9]: S('quick_whoosh',t0,.5)
# body: transitions between beats
for a in [15.7,24.8,35.0,45.2,51.3,60.2,74.0,83.1,98.8]: S('camera_shutter',B(a)-.04,.75)
S('camera_shutter',bs-.04,.75)
# b1
S('click',B(.1),.8); S('click',B(4.9),.8); S('quick_whoosh',B(7.2),.6); S('click',B(10.1),.8); S('quick_whoosh',B(11.5),.6); S('cash_register',B(13.9),.45)
# b2 paper typing, robots, wrong, stamp
ty(B(15.9),1.3,.55); S('swish_zoom',B(17.8),.8); S('click',B(20.6),.8); S('wrong',B(19.9),.7); S('vine_boom',B(23.6),.45)
# b3 robots doubling
for a in [25.6,27.5,28.4,29.6]: S('click',B(a),.9)
for a in [30.8,31.3,32.1]: S('quick_whoosh',B(a),.45)
S('swish_zoom',B(32.8),.8); riser_to(B(34.6),1.2,.5)
# b4 share falls to zero: riser ends on ZERO
riser_to(B(37.6),2.0,.8); S('vine_boom',B(37.7),.9 if V!='D' else .5)
if V=='D': S('right',B(37.7),1.0)
S('quick_whoosh',B(40.7),.6); S('cash_register',B(42.4),.6)
# b5 joke
S('click',B(45.3),.8); S('cash_register',B(48.5),.8)
# b6 RUKO: hush + stamp
S('vine_boom',B(51.35),.5); S('click',B(53.6),.9)
# b7 study + chart + -19%
S('click',B(60.3),.8); ty(B(62.7),1.0,.5); S('swish_zoom',B(64.8),.8); S('click',B(67.9),.8); riser_to(B(71.9),1.4,.6); S('vine_boom',B(71.95),.8)
# b8 map zoom to US
S('swish_zoom',B(74.6),.9); S('click',B(75.4),.8); S('click',B(76.0),.8); S('click',B(77.3),.8); S('quick_whoosh',B(80.1),.6)
# b9 actions
S('click',B(84.3),.8); S('click',B(85.6),.8); S('wrong',B(87.9),.6)
for a in [89.3,92.3,93.0]: S('right',B(a),.55)
riser_to(B(94.3),1.2,.5); S('magic_reveal',B(94.4),.8); S('cash_register',B(96.6),.5)
# b10
S('magic_reveal',B(98.9),.6); S('click',B(99.2),.8); S('quick_whoosh',B(101.8),.7); S('right',B(102.0),.6)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
