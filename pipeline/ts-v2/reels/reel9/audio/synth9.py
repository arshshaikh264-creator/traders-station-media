import numpy as np, json, wave, sys
V=sys.argv[1]; R='/home/user/traders_station/reel9'; TL=json.load(open(f'{R}/web/tl_{V}.json'))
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
# background music: the user's chosen track, looped (2 bars) under the whole reel
def riser(d,f0=150,f1=2000): t=tt(d); f=f0*(f1/f0)**(t/d); return (hpf(rng.standard_normal(len(t)),700)*.1+np.sin(2*np.pi*np.cumsum(f)/SR)*.05)*(t/d)**2
with wave.open(f'{R}/audio/bgm_loop.wav') as w: lp=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).mean(1)/32768
mus=np.zeros(N); mus[:min(N,len(lp))]=lp[:N]
fo=np.ones(N); a=int((DUR-2.5)*SR); fo[a:]=np.linspace(1,0,N-a)**1.5; mus*=fo; fi=int(.25*SR); mus[:fi]*=np.linspace(0,1,fi)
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
BE=[12.3,20.0,29.7,37.8,45.2,53.0,57.1,66.8]
add(sfx,whoosh(),bs-.22,.75); add(sfx,click(),bs,1.2)
for a in BE: add(sfx,whoosh(),B(a)-.22,.7); add(sfx,click(),B(a),1.0)
for c in TL['captions']:
    if '*' in c['t']: add(sfx,pp(650+(sum(map(ord,c['t']))%5)*90),c['s']+.02,.3)
def count(t0,d,n=12):
    for k in range(n): add(sfx,tick(),t0+k*d/n,.8)
def gun(t0,n=5):
    for k in range(n): g=tt(.12); add(sfx,hpf(rng.standard_normal(len(g)),900)*np.exp(-g*45)*.7+np.sin(2*np.pi*90*g)*np.exp(-g*30)*.4,t0+k*.11,.9)
def dig(t0,d):
    for k in range(int(d/.28)): add(sfx,lpf(rng.standard_normal(int(.12*SR)),700)*np.exp(-np.arange(int(.12*SR))/SR*30)*.6,t0+k*.28,.9)
if V=='A': add(sfx,whoosh(),0,.7); add(sfx,pop(700),.2,.8); add(sfx,pop(900),1.0,.8); add(sfx,boom(),2.6,.6); add(sfx,stampS(),2.6,.8); add(sfx,pp(1000),4.6,.8)
if V=='B': gun(.1,4); add(sfx,whoosh(),2.2,.6); dig(3.3,1.6); add(sfx,pop(500),4.6,1); add(sfx,stampS(),5.8,1)
if V=='C': add(sfx,tick(),0,1); add(sfx,tick(),.5,1); add(sfx,boom(),2.2,.9); add(sfx,whoosh(),3.1,.7); add(sfx,stampS(),4.4,1)
if V=='D':
    for k in range(3): add(sfx,blip(880),k*.5,1.0)
    for k in range(3): add(sfx,blip(660+k*220),3.0+k*.18,1)
    add(sfx,blip(990),5.4,.8); add(sfx,blip(1100),6.3,.8); add(sfx,blip(1320),7.0,.8)
add(sfx,pop(700),B(.6),.7); add(sfx,pop(900),B(1.2),.8); add(sfx,pop(600),B(2.4),.7); gun(B(4.8),5); add(sfx,whoosh(),B(5.4),.6); add(sfx,riser(1.4,150,1500),B(7.6),.5); add(sfx,pop(500),B(8.9),1)
add(sfx,pp(800),B(12.4),.8); add(sfx,pp(900),B(13.9),.7); gun(B(16.4),4); add(sfx,whoosh(),B(16.3),.6); add(sfx,pp(800),B(17.6),.7); add(sfx,boom(),B(19.3),.9)
add(sfx,pp(800),B(20.1),.8); count(B(23.0),.9); add(sfx,ding(1760),B(23.9),.8); add(sfx,stampS(),B(24.4),.7); add(sfx,whoosh(),B(25.6),.6); dig(B(26.5),2.2); add(sfx,pop(700),B(26.8),.7); add(sfx,pop(900),B(28.0),.7)
if V=='D': add(sfx,jingle(),B(24.6),1.2)
add(sfx,pp(800),B(29.8),.7); add(sfx,pop(600),B(31.0),.9); add(sfx,pop(800),B(31.7),.9); add(sfx,pp(900),B(32.3),.7); add(sfx,whoosh(),B(33.2),.6); add(sfx,stampS(),B(34.4),1)
add(sfx,fallT(1.0),B(37.9),.8); add(sfx,boom(),B(39.9),.8); add(sfx,stampS(),B(40.0),.8); add(sfx,whoosh(),B(41.0),.6); add(sfx,pop(500),B(43.1),1)
add(sfx,pp(800),B(45.3),.7); add(sfx,buzz(),B(46.6),.9); add(sfx,whoosh(),B(48.2),.6); dig(B(48.6),1.6); add(sfx,pop(500),B(49.9),.9); add(sfx,stampS(),B(50.3),1); add(sfx,pp(800),B(51.0),.7)
add(sfx,pp(800),B(53.1),.8); add(sfx,stampS(),B(55.0),1); add(sfx,boom(),B(55.0),.4)
add(sfx,pp(800),B(57.3),.7); add(sfx,fallT(1.8),B(58.6),.7); add(sfx,stampS(),B(60.6),1); add(sfx,buzz(),B(61.9),.9)
for k,t0 in enumerate([63.0,64.3,65.6]): add(sfx,ding(1320+k*220),B(t0),.8)
add(sfx,pp(800),B(66.9),.7); add(sfx,pop(600),B(67.8),1); add(sfx,ding(1760),B(70.1),.9); add(sfx,jingle(),B(71.6),1.0)
sfx=sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav',sfx); print(V,'ok')
