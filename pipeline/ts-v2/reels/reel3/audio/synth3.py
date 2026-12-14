import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel3'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
SR=48000; DUR=TL['duration']; N=int(SR*DUR); bs=TL['bs']; rng=np.random.default_rng(7)
B=lambda v: bs+v
def write(p,x):
    x=np.clip(x,-1,1); st=np.stack([x,x],1)
    with wave.open(p,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
def lpf(x,fc): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(f/fc)**4); return np.fft.irfft(X,len(x))
def hpf(x,fc): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(fc/np.maximum(f,1))**4); return np.fft.irfft(X,len(x))
def add(buf,sig,t,g=1.):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N and j>i: buf[i:j]+=sig[:j-i]*g
tt=lambda d: np.arange(int(d*SR))/SR
# ---------- music: dark true-crime newsreel pulse (D minor), drives harder after the twist ----------
BPM=100; beat=60/BPM; mus=np.zeros(N)
def kick(): t=tt(.45); f=42+90*np.exp(-t*28); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7)
def hat(): t=tt(.05); return hpf(rng.standard_normal(len(t)),7000)*np.exp(-t*90)*.14
def snare(): t=tt(.25); return (hpf(rng.standard_normal(len(t)),1200)*np.exp(-t*20)*.3+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.2)
def bass(f,d): t=tt(d); s=np.sin(2*np.pi*f*t)+.3*np.sign(np.sin(2*np.pi*f*t)); return lpf(s,260)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.04)*.42
def bell(f,d=1.2): t=tt(d); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for a,m,k in [(1,1,3),(.35,2.0,5),(.2,3.01,8)])*.07
def pad(fs,d): t=tt(d); s=sum(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.006*t+1) for f in fs); return lpf(s,1100)*np.minimum(1,t/.8)*np.minimum(1,(d-t)/.8)*.035
prog=[(36.7,[146.8,174.6,220]),(29.1,[116.5,146.8,174.6]),(32.7,[130.8,164.8,196]),(27.5,[110,138.6,164.8])]
twist=B(50.6); fake=B(42.7)
hush=lambda t:(twist-.15<=t<twist+1.2) or (B(57.9)<=t<B(58.9))
for b in range(int(DUR/beat)+1):
    t0=b*beat
    if t0>=DUR-1.5: break
    if hush(t0): continue
    root,ch=prog[(b//4)%4]; hot=t0>=twist; intro=t0<bs*.5
    if not intro: add(mus,kick(),t0,.8 if (b%2==0 or hot) else 0)
    add(mus,hat(),t0+beat/2,.8)
    if hot and b%2==1: add(mus,snare(),t0,.6)
    if not intro: add(mus,bass(root,beat*.45),t0,.9); add(mus,bass(root,beat*.2),t0+beat*.75,.5)
    add(mus,bell(ch[[0,2,1,2][b%4]]*2),t0,.9 if not (fake<=t0<twist) else 1.3)
    if b%4==0: add(mus,pad(ch,4*beat),t0,1.2)
def riser(d,f0=150,f1=2000): t=tt(d); f=f0*(f1/f0)**(t/d); return (hpf(rng.standard_normal(len(t)),700)*.1+np.sin(2*np.pi*np.cumsum(f)/SR)*.05)*(t/d)**2
add(mus,riser(2.0),twist-2.0); add(mus,riser(1.5,120,1500),B(85.4)-1.5,.8)
# projector rattle bed (newsreel)
t=np.arange(N)/SR; rat=hpf(rng.standard_normal(N),1500)*(0.5+0.5*np.sign(np.sin(2*np.pi*24*t)))*.012; mus+=rat
fo=np.ones(N); a=int((DUR-2.5)*SR); fo[a:]=np.linspace(1,0,N-a)**1.5; mus*=fo
mus=mus/np.max(np.abs(mus))*.9; write(f'{R}/audio/music_{V}.wav',mus)
# ---------- sfx ----------
sfx=np.zeros(N)
def whoosh(d=.42): t=tt(d); n=rng.standard_normal(len(t))*np.sin(np.pi*t/d)**2; return (lpf(n,3800)-lpf(n,450))*1.3
def pop(f=900): t=tt(.09); fr=f*(1+2*np.exp(-t*60)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*45)*.45
def ding(f=1320): t=tt(.9); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for a,m,k in [(1,1,4),(.5,2.76,7),(.25,5.4,11)])*.2
def boom(): t=tt(1.0); f=34+90*np.exp(-t*12); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3.5)+lpf(rng.standard_normal(len(t)),800)*np.exp(-t*14)*.5)*.85
def click(): t=tt(.03); return hpf(rng.standard_normal(len(t)),2000)*np.exp(-t*220)*.35
def stampS(): t=tt(.3); return (lpf(rng.standard_normal(len(t)),900)*np.exp(-t*30)*.8+np.sin(2*np.pi*80*t)*np.exp(-t*25)*.6)
def tick(): t=tt(.04); return np.sin(2*np.pi*2400*t)*np.exp(-t*150)*.3
def notif(): t=tt(.35); s=np.sin(2*np.pi*1046*t)*(t<.12)+np.sin(2*np.pi*1568*t)*(t>=.12); return s*np.exp(-(t%.12)*18)*.18
def alarm(d=.8): t=tt(d); return np.sign(np.sin(2*np.pi*np.where((t*5)%1<.5,880,620)*t))*.06
def glass(): t=tt(1.2); return hpf(rng.standard_normal(len(t)),3000)*np.exp(-t*6)*.5
def coins():
    s=np.zeros(int(.7*SR))
    for k in range(6): t=tt(.25); g=np.sin(2*np.pi*rng.uniform(2800,4200)*t)*np.exp(-t*25)*.12; i=int(k*.06*SR); s[i:i+len(g)]+=g
    return s
def cash(): s=coins(); add2=np.zeros(len(s)); return s
add(sfx,boom(),0.0,.6)
BE=[3.1,8.4,13.8,21.8,30.3,38.4,42.6,50.4,56.9,62.3,68.1,73.9,87.0,92.7]
add(sfx,whoosh(),bs-.22,.75)
for a in BE: add(sfx,whoosh(),B(a)-.22,.7); add(sfx,click(),B(a),1.2)
for c in TL['captions']:
    if '*' in c['t']: add(sfx,pop(650+(hash(c['t'])%5)*90),c['s']+.02,.45)
# hooks
if V=='A': add(sfx,coins(),.3,1); add(sfx,stampS(),3.9,1); add(sfx,boom(),3.9,.7); add(sfx,stampS(),4.2,.9)
if V=='B':
    add(sfx,notif(),0.05,1); add(sfx,pop(1200),1.4,1); add(sfx,pop(800),2.9,1); add(sfx,coins(),5.1,1); add(sfx,boom(),8.0,.8)
if V=='C': add(sfx,click(),1.0,2); add(sfx,alarm(),2.6,1); add(sfx,boom(),4.5,.7)
# body
add(sfx,stampS(),B(1.2),1); add(sfx,pop(1100),B(3.4),1)
for k,z in enumerate([10.1,11.1,12.5,13.0]): add(sfx,notif(),B(z),.8)
add(sfx,stampS(),B(8.7),.8); add(sfx,boom(),B(15.2),.4); add(sfx,stampS(),B(16.6),.8); add(sfx,ding(1320),B(19.4),.6)
add(sfx,stampS(),B(23.8),.8); add(sfx,pop(900),B(25.3),.9); add(sfx,stampS(),B(28.9),.9)
for k in range(10): add(sfx,coins(),B(30.6)+k*.35,.5)
add(sfx,ding(1568),B(36.8),.7)
for k in range(12): add(sfx,tick(),B(38.8)+k*.12,1)
add(sfx,stampS(),B(41.2),1); add(sfx,stampS(),B(38.6),.8); add(sfx,stampS(),B(42.7),.8)
add(sfx,coins(),B(46.3),1); add(sfx,ding(1760),B(48.9),.9)
add(sfx,click(),B(50.9),2); add(sfx,boom(),twist+1.2,.9); add(sfx,alarm(),B(51.8),.8)
add(sfx,glass(),B(58.0),1.2); add(sfx,boom(),B(58.0),.8); add(sfx,stampS(),B(60.7),1)
for z in [62.6,63.6,64.1,64.8]: add(sfx,pop(700),B(z),1)
add(sfx,stampS(),B(65.6),1); add(sfx,alarm(.6),B(68.2),.6); add(sfx,stampS(),B(71.8),.8)
for z in [76.6,79.0,82.0]: add(sfx,stampS(),B(z),1); add(sfx,pop(500),B(z)+.05,.8)
add(sfx,boom(),B(85.4),.8); add(sfx,ding(),B(87.6),.8); add(sfx,ding(1568),B(89.4),.7)
add(sfx,whoosh(.8),B(93.4),.9); add(sfx,ding(1760),B(96.5),.8)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
