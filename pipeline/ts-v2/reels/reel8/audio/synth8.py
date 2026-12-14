import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel8'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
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
turn=B(64.0); q=B(63.0)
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
BE=[7.8,18.6,38.2,46.5,57.1,63.8,80.1,91.6,104.8,112.6,121.6]
add(sfx,whoosh(),bs-.22,.75); add(sfx,click(),bs,1.2)
for a in BE: add(sfx,whoosh(),B(a)-.22,.7); add(sfx,click(),B(a),1.0)
for c in TL['captions']:
    if '*' in c['t']: add(sfx,pp(650+(sum(map(ord,c['t']))%5)*90),c['s']+.02,.35)
def count(t0,d,n=12):
    for k in range(n): add(sfx,tick(),t0+k*d/n,.8)
def wrongright(t1,t2): add(sfx,buzz(),t1,.9); add(sfx,stampS(),t1,.5); add(sfx,ding(1568),t2,.8)
if V=='A': add(sfx,pop(700),0,.9); add(sfx,pop(500),1.3,1); add(sfx,whoosh(),2.5,.7); add(sfx,pp(900),4.3,.8); add(sfx,stampS(),4.4,1)
if V=='B': wrongright(1.1,1.3); add(sfx,whoosh(),2.4,.6); wrongright(3.0,3.3); add(sfx,pp(900),4.7,.8); add(sfx,stampS(),6.0,1)
if V=='C': add(sfx,blip(520),0,1); add(sfx,stampS(),3.4,1); add(sfx,boom(),3.4,.4); add(sfx,whoosh(),4.8,.7); add(sfx,blip(880),5.3,1); add(sfx,blip(1320),6.3,1)
if V=='D':
    for k in range(3): add(sfx,blip(880),k*.5,1.0)
    for k in range(3): add(sfx,blip(660+k*220),3.0+k*.18,1)
    add(sfx,blip(990),5.0,.8); add(sfx,blip(1100),6.0,.8)
    for k in range(4): add(sfx,blip(1320 if k%2 else 990),7.2+k/6,.6)
add(sfx,pp(800),B(1.6),.8); add(sfx,whoosh(),B(3.3),.6); add(sfx,pp(900),B(5.6),.8); add(sfx,pp(700),B(6.2),.7)
add(sfx,pp(800),B(7.9),.8); add(sfx,stampS(),B(11.6),1); add(sfx,whoosh(),B(14.3),.6); count(B(15.2),1.4); add(sfx,ding(1760),B(16.6),.9); add(sfx,pp(900),B(17.1),.8); add(sfx,pp(1000),B(17.5),.8)
add(sfx,whoosh(),B(19.9),.6); add(sfx,pp(800),B(20.9),.8); add(sfx,buzz(),B(22.1),.9); add(sfx,ding(1568),B(24.1),.8)
add(sfx,whoosh(),B(25.2),.6); wrongright(B(27.6),B(28.0)); add(sfx,pp(900),B(28.6),.7)
add(sfx,whoosh(),B(30.7),.6); add(sfx,pp(800),B(31.0),.7); wrongright(B(35.2),B(36.0))
add(sfx,pop(500),B(38.3),1); add(sfx,whoosh(),B(41.7),.6); add(sfx,riser(1.4,150,1500),B(43.4),.6); add(sfx,stampS(),B(44.8),1); add(sfx,boom(),B(44.8),.5)
add(sfx,pp(800),B(46.6),.8); add(sfx,ding(1320),B(49.4),.8); add(sfx,whoosh(),B(53.5),.6); add(sfx,pop(600),B(54.6),1); add(sfx,pp(900),B(55.6),.8)
add(sfx,pp(800),B(57.2),.8); add(sfx,pp(900),B(59.5),.7); add(sfx,stampS(),B(60.2),1); add(sfx,pp(700),B(62.7),.7)
add(sfx,stampS(),B(63.9),.7); add(sfx,pp(1000),B(64.9),.8); add(sfx,pp(800),B(66.0),.8); add(sfx,stampS(),B(69.4),1)
add(sfx,whoosh(),B(71.2),.7); add(sfx,pp(900),B(71.4),.8); add(sfx,riser(1.2,200,1800),B(72.0),.6); add(sfx,pp(1000),B(73.0),.8); add(sfx,pp(800),B(74.6),.8); add(sfx,stampS(),B(76.1),1); add(sfx,boom(),B(76.1),.5); add(sfx,ding(1320),B(78.4),.8)
if V=='D': add(sfx,jingle(),B(73.5),1.2); add(sfx,jingle(),B(103.6),1.2)
add(sfx,pp(800),B(80.3),.8); add(sfx,siren(1.4),B(81.0),.8); add(sfx,stampS(),B(82.2),.8); count(B(84.0),.6,8); add(sfx,boom(),B(84.6),.5); add(sfx,click(),B(84.5),1.2)
add(sfx,whoosh(),B(88.3),.6); add(sfx,pop(500),B(90.0),1)
add(sfx,pp(800),B(91.7),.8); add(sfx,fallT(),B(93.2),.7); add(sfx,pp(700),B(94.9),.7); add(sfx,whoosh(),B(97.0),.6); add(sfx,pp(900),B(99.7),.8); add(sfx,whoosh(),B(102.5),.6); add(sfx,stampS(),B(103.2),1)
add(sfx,pp(800),B(104.9),.8); add(sfx,ding(1568),B(106.0),.8); add(sfx,whoosh(),B(107.7),.6); add(sfx,buzz(),B(108.6),.8); add(sfx,stampS(),B(109.7),1); add(sfx,pp(900),B(110.9),.8)
add(sfx,pp(800),B(115.4),.8); add(sfx,buzz(),B(116.0),.8); add(sfx,ding(1760),B(116.8),.8); add(sfx,whoosh(),B(118.3),.6); add(sfx,ding(1568),B(118.9),.7); add(sfx,buzz(),B(120.3),.7)
add(sfx,pop(600),B(121.7),1); add(sfx,pp(800),B(123.0),.8); add(sfx,pp(1000),B(123.2),.8); add(sfx,ding(1760),B(125.3),.9); add(sfx,jingle(),B(127.0),1.0)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
