import numpy as np, json, wave, sys, re
V=sys.argv[1]; TL=json.load(open(f'/home/user/traders_station/reel2/web/tl_{V}.json'))
SR=48000; DUR=TL['duration']; N=int(SR*DUR); bs=TL['bs']; es=TL['es']; rng=np.random.default_rng(11)
B=lambda v: bs+v; E=lambda v: es+v
def write(p,x):
    x=np.clip(x,-1,1); st=np.stack([x,x],1)
    with wave.open(p,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
def lpf(x,fc): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(f/fc)**4); return np.fft.irfft(X,len(x))
def hpf(x,fc): X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(fc/np.maximum(f,1))**4); return np.fft.irfft(X,len(x))
def add(buf,sig,t,g=1.):
    i=int(t*SR); j=min(N,i+len(sig))
    if 0<=i<N and j>i: buf[i:j]+=sig[:j-i]*g
tt=lambda d: np.arange(int(d*SR))/SR
# ---------- music (Swiss: clean, minimal, driving) ----------
BPM={'A':112,'B':122,'C':128}[V]; beat=60/BPM; mus=np.zeros(N)
def kick(): t=tt(.4); f=46+100*np.exp(-t*30); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*8)
def hat(): t=tt(.05); return hpf(rng.standard_normal(len(t)),7500)*np.exp(-t*80)*.18
def clap(): t=tt(.2); return hpf(rng.standard_normal(len(t)),1400)*np.exp(-t*28)*.3
def bass(f,d): t=tt(d); s=np.sin(2*np.pi*f*t)+.35*np.sign(np.sin(2*np.pi*f*t)); s=lpf(s,330); return s*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.03)*.38
def pluck(f,d=.35,b=9): t=tt(d); return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*b)*.09
def pad(fs,d): t=tt(d); s=sum(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.005*t+1) for f in fs); return lpf(s,1500)*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5)*.03
prog=[(55,[220,261.6,329.6]),(43.65,[174.6,220,261.6]),(65.4,[261.6,329.6,392]),(49,[196,246.9,293.7])]
twist0=B(54.8); quiet=lambda t: twist0-.1<=t<twist0+1.6
for b in range(int(DUR/beat)+1):
    t0=b*beat
    if t0>=DUR-1.2: break
    if quiet(t0): continue
    root,ch=prog[(b//4)%4]; intro=t0<min(3.0,bs)
    if not intro or V=='B':
        if V=='A': 
            if b%2==0: add(mus,kick(),t0,.75)
        else: add(mus,kick(),t0,.85)
    add(mus,hat(),t0+beat/2,1.0 if V!='A' else .6)
    if V=='C' and b%2==1: add(mus,clap(),t0,.8)
    if V=='B': add(mus,hat(),t0+beat/4,.4); add(mus,hat(),t0+3*beat/4,.4)
    if not intro: add(mus,bass(root,beat*.42),t0+beat/2,.9); 
    if V=='C': add(mus,bass(root*2,beat*.2),t0+beat*.75,.6)
    arp=[0,2,1,2]; 
    for k in range(2 if V!='A' else 1): add(mus,pluck(ch[arp[(b*2+k)%4]]*(2 if V!='C' else 2.0), .4 if V=='A' else .3),t0+k*beat/2,.9)
    if b%4==0: add(mus,pad(ch,4*beat),t0,1.4 if V=='A' else 1)
def riser(d,f0=200,f1=2200): t=tt(d); f=f0*(f1/f0)**(t/d); return (hpf(rng.standard_normal(len(t)),700)*.1+np.sin(2*np.pi*np.cumsum(f)/SR)*.05)*(t/d)**2
add(mus,riser(1.6),B(38.8)-1.6,1.0); add(mus,riser(1.2,120,1500),twist0+0.4,1.0)
t=tt(1.7); add(mus,(np.sin(2*np.pi*55*t)+.4*np.sin(2*np.pi*82.4*t))*np.minimum(1,t/.2)*np.minimum(1,(1.7-t)/.2)*.08,twist0)
fo=np.ones(N); a=int((DUR-2.4)*SR); fo[a:]=np.linspace(1,0,N-a)**1.5; mus*=fo
mus=mus/np.max(np.abs(mus))*.9; write(f'/home/user/traders_station/reel2/audio/music_{V}.wav',mus)
# ---------- sfx ----------
sfx=np.zeros(N)
def whoosh(d=.42): t=tt(d); n=rng.standard_normal(len(t))*np.sin(np.pi*t/d)**2; return (lpf(n,3800)-lpf(n,450))*1.3
def pop(f=900): t=tt(.09); fr=f*(1+2*np.exp(-t*60)); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*45)*.45
def boing(f=300): t=tt(.35); fr=f*(1+1.5*t/.35)+40*np.sin(2*np.pi*18*t); return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t*7)*.35
def ding(f=1320): t=tt(.9); return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for a,m,k in [(1,1,4),(.5,2.76,7),(.25,5.4,11)])*.2
def boom(): t=tt(1.0); f=34+90*np.exp(-t*12); return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*3.5)+lpf(rng.standard_normal(len(t)),800)*np.exp(-t*14)*.5)*.85
def click(): t=tt(.03); return hpf(rng.standard_normal(len(t)),2000)*np.exp(-t*220)*.35
def snip(): s=np.zeros(int(.25*SR)); c=click(); s[:len(c)]+=c*1.5; s[int(.09*SR):int(.09*SR)+len(c)]+=c*1.8; return s
def tick(): t=tt(.04); return np.sin(2*np.pi*2400*t)*np.exp(-t*150)*.3
def creak(): t=tt(.9); f=90+40*np.sin(2*np.pi*3*t); s=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*2)*.06; return lpf(s,1200)
def coins(): 
    s=np.zeros(int(.7*SR))
    for k in range(6): t=tt(.25); g=np.sin(2*np.pi*rng.uniform(2800,4200)*t)*np.exp(-t*25)*.12; i=int(k*.06*SR); s[i:i+len(g)]+=g
    return s
add(sfx,boom(),0.0,.7)
sec_starts=[bs]+[bs+a for a in [6.4,12.1,20.3,30.1,38.8,49.2,54.8,63.6]]+[es]
for a in sec_starts: add(sfx,whoosh(),a-.22,.75)
for c in TL['captions']:
    if '*' in c['t']: add(sfx,pop(700+(hash(c['t'])%5)*90) if V!='C' else boing(260+(hash(c['t'])%4)*60),c['s']+.02,.55)
# story hits
if V=='B':
    for k in range(4): add(sfx,tick(),.2+k*.35,1.2); add(sfx,click(),.2+k*.35,1)
if V=='C': add(sfx,boing(220),2.6,1); add(sfx,pop(1200),6.4,1)
if V=='A': add(sfx,ding(990),2.3,.7)
add(sfx,ding(),B(4.4),.8)                       # strategic partner
add(sfx,boom(),B(10.1),.45)                      # open loop "?"
add(sfx,coins(),B(16.3),1); add(sfx,coins(),B(18.2),1); add(sfx,ding(1480),B(19.4),.7)
add(sfx,creak(),B(25.0),1); add(sfx,boom(),B(25.4),.6)
for k in range(27): add(sfx,tick(),B(26.1)+k*2.2/27,.8)
for k,tt0 in enumerate([31.6,32.4,33.3,34.1]): add(sfx,pop(800+k*120),B(tt0),.9)
add(sfx,ding(1760),B(37.4),.8)
add(sfx,boom(),B(45.3),.5); add(sfx,ding(),B(47.7),.9)
for z in [51.3,53.9]: add(sfx,snip(),B(z)-.35,1.2); add(sfx,ding(1568),B(z),.9)
add(sfx,boom(),twist0+.1,.9)
add(sfx,pop(500),B(65.7),1); add(sfx,ding(),B(66.1),.8)
t=tt(.7); add(sfx,np.sin(2*np.pi*np.cumsum(np.where((t*4)%1<.5,880,660))/SR)*.1,B(68.3),.8)
add(sfx,ding(1320),E(3.5 if V=='A' else 1.5 if V=='B' else 4.9),.7); add(sfx,ding(1760),E(6.1 if V=='A' else 4.1 if V=='B' else 7.3),.8)
if V=='B':
    for k in range(int(6/0.5)): add(sfx,tick(),E(.1)+k*.5,.7)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'/home/user/traders_station/reel2/audio/sfx_{V}.wav',sfx); print(V,'ok')
