import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel6'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
SR=48000; DUR=TL['duration']; N=int(SR*DUR); bs=TL['bs']; rng=np.random.default_rng(4)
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
turn=B(87.13); q=B(70.38)
hush=lambda t: q-.05<=t<q+.9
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
def riser(d,f0=150,f1=2000): t=tt(d); f=f0*(f1/f0)**(t/d); return (hpf(rng.standard_normal(len(t)),700)*.1+np.sin(2*np.pi*np.cumsum(f)/SR)*.05)*(t/d)**2
add(mus,riser(1.6),q-1.6); add(mus,riser(1.2,120,1500),turn-1.2,.8)
fo=np.ones(N); a=int((DUR-2.5)*SR); fo[a:]=np.linspace(1,0,N-a)**1.5; mus*=fo
mus=mus/np.max(np.abs(mus))*.9; write(f'{R}/audio/music_{V}.wav',mus)
sfx=np.zeros(N)
def whoosh(d=.42): t=tt(d); n=rng.standard_normal(len(t))*np.sin(np.pi*t/d)**2; return (lpf(n,3800)-lpf(n,450))*1.3
def pop(f=900): t=tt(.09); fr=f*(1+2*np.exp(-t*60)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*45)*.45
def ding(f=1320): t=tt(.9); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for a,m,k in [(1,1,4),(.5,2.76,7),(.25,5.4,11)])*.2
def boom(): t=tt(1.2); f=32+90*np.exp(-t*12); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3)+lpf(rng.standard_normal(len(t)),900)*np.exp(-t*8)*.6)*.85
def click(): t=tt(.03); return hpf(rng.standard_normal(len(t)),2000)*np.exp(-t*220)*.35
def stampS(): t=tt(.3); return lpf(rng.standard_normal(len(t)),900)*np.exp(-t*30)*.8+np.sin(2*np.pi*80*t)*np.exp(-t*25)*.6
def tick(): t=tt(.04); return np.sin(2*np.pi*2400*t)*np.exp(-t*150)*.3
def siren(d=1.0): t=tt(d); f=700+250*np.sin(2*np.pi*1.5*t); return np.sin(2*np.pi*np.cumsum(f)/SR)*.08*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.2)
def missile(d=1.6): t=tt(d); f=1800*np.exp(-t*1.1)+300; return (np.sin(2*np.pi*np.cumsum(f)/SR)*.06+hpf(rng.standard_normal(len(t)),2500)*.05)*np.minimum(1,t/.2)
def coins():
    s=np.zeros(int(.7*SR))
    for k in range(6): t=tt(.25); g=np.sin(2*np.pi*rng.uniform(2800,4200)*t)*np.exp(-t*25)*.12; i=int(k*.06*SR); s[i:i+len(g)]+=g
    return s
def blip(f=880): t=tt(.12); return np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*25)*.12
pp = blip if V in 'CD' else pop
def fallT(d=1.4): t=tt(d); f=900*np.exp(-t*1.6); return np.sin(2*np.pi*np.cumsum(f)/SR)*.18*np.minimum(1,(d-t)/.2)
def buzz(): t=tt(.35); return np.sign(np.sin(2*np.pi*120*t))*.12*np.exp(-t*4)
def jingle():
    s=np.zeros(int(.8*SR))
    for k,f in enumerate([1047,1319,1568,2093]): g=blip(f); i=int(k*.08*SR); s[i:i+len(g)]+=g
    return s
BE=[7.2,14.4,25.36,38.27,44.69,51.85,62.59,75.27,87.13,97.11,106.65]
add(sfx,whoosh(),bs-.22,.75); add(sfx,click(),bs,1.2)
for a in BE: add(sfx,whoosh(),B(a)-.22,.7); add(sfx,click(),B(a),1.0)
for c in TL['captions']:
    if '*' in c['t']: add(sfx,pp(650+(sum(map(ord,c['t']))%5)*90),c['s']+.02,.35)
if V=='A': add(sfx,pop(1100),1.0,1); add(sfx,whoosh(),3.3,.7); add(sfx,pp(800),3.4,.8); add(sfx,pp(900),4.3,.8); add(sfx,boom(),4.6,.6); add(sfx,stampS(),5.4,1)
if V=='B':
    add(sfx,pp(800),0,.8); add(sfx,pp(950),1.1,.8); add(sfx,coins(),2.0,1)
    for k in range(10): add(sfx,tick(),2.0+k*.12,.8)
    add(sfx,stampS(),4.1,1)
if V=='C': add(sfx,blip(660),0,1); add(sfx,whoosh(),3.0,.8); add(sfx,boom(),3.1,.5); add(sfx,blip(520),3.2,1); add(sfx,stampS(),4.9,1); add(sfx,blip(1320),5.0,1)
if V=='D':
    for k in range(3): add(sfx,blip(880),k*.45,1.0)
    add(sfx,blip(660),1.4,1); add(sfx,blip(990),4.0,1)
    for k in range(3): add(sfx,blip(660+k*220),5.5+k*.18,1)
    for k in range(9): add(sfx,blip(1320 if k%2 else 990),6.6+k/6,.6)
    add(sfx,buzz(),7.9,1)
add(sfx,pop(1000),B(.6),.9); add(sfx,whoosh(),B(3.5),.6)
for z in [3.6,4.1,4.6,5.1]: add(sfx,pp(800),B(z),.8)
add(sfx,stampS(),B(5.6),.9)
for z in [8.0,9.65,11.45,13.15]: add(sfx,pp(850),B(z),.9)
for z in [15.7,16.4,17.0,17.6,18.2]: add(sfx,pp(1000),B(z),.7)
add(sfx,stampS(),B(18.6),1); add(sfx,whoosh(),B(19.6),.7); add(sfx,click(),B(22.07),1.4); add(sfx,stampS(),B(22.4),1); add(sfx,pp(700),B(23.6),.8)
add(sfx,pp(700),B(27.8),.8); add(sfx,stampS(),B(28.3),1)
add(sfx,coins(),B(31.76),1)
for k in range(12): add(sfx,tick(),B(31.76)+k*.12,.8)
add(sfx,pp(900),B(34.26),.8); add(sfx,pp(700),B(34.6),.8)
add(sfx,pp(700),B(38.4),.8); add(sfx,stampS(),B(42.19),1); add(sfx,ding(1568),B(43.0),.8)
add(sfx,pp(700),B(45.39),.8); add(sfx,whoosh(),B(47.9),.6); add(sfx,pp(900),B(48.04),.8); add(sfx,pp(1000),B(49.84),.8)
add(sfx,pp(700),B(53.1),.8); add(sfx,boom(),B(55.85),.35); add(sfx,stampS(),B(55.9),1); add(sfx,pp(900),B(57.7),.8)
add(sfx,whoosh(),B(59.6),.6); add(sfx,pp(800),B(59.9),.8); add(sfx,pop(500),B(60.6),1)
for z in [63.9,64.6]: add(sfx,ding(1760),B(z),.5)
add(sfx,buzz(),B(65.76),1); add(sfx,pp(600),B(66.69),.8); add(sfx,pop(500),B(68.59),1); add(sfx,pop(1400),B(68.7),.8)
add(sfx,whoosh(),B(70.3),.6); add(sfx,pp(800),B(72.8),.8); add(sfx,ding(1320),B(73.0),.7)
add(sfx,riser(1.6,150,1800),B(76.27),.6); add(sfx,ding(1760),B(77.77),.9)
add(sfx,whoosh(),B(81.2),.6); add(sfx,fallT(),B(82.77),.8); add(sfx,fallT(),B(84.87),.8)
for z in [87.3,87.45,87.6,87.75]: add(sfx,pp(800),B(z),.6)
add(sfx,click(),B(89.5),1.4); add(sfx,boom(),B(89.73),.5); add(sfx,stampS(),B(92.6),.8); add(sfx,stampS(),B(94.2),1)
add(sfx,pp(700),B(97.2),.8); add(sfx,whoosh(),B(101.0),.6); add(sfx,pp(900),B(101.22),.8)
for z in [105.05,105.25]: add(sfx,pp(1000),B(z),.8)
add(sfx,pp(800),B(106.8),.8); add(sfx,ding(1760),B(108.54),.9)
if V=='D': add(sfx,jingle(),B(107.2),1.2)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
