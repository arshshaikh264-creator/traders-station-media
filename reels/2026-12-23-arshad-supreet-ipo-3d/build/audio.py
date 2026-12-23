import numpy as np,wave
SR=48000;D=55.0;N=int(D*SR);rng=np.random.default_rng(5);t=np.arange(N)/SR
sfx=np.zeros((N,2));mus=np.zeros((N,2))
def put(b,x,at,g=1,pan=0):
    i=int(at*SR);
    if i<0: x=x[-i:];i=0
    n=min(len(x),N-i)
    if n>0: b[i:i+n,0]+=x[:n]*g*(1-max(0,pan));b[i:i+n,1]+=x[:n]*g*(1+min(0,pan))
def tt(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);F*=1/(1+(lo/np.maximum(f,1))**4)*1/(1+(f/hi)**4);return np.fft.irfft(F,len(x))
def whoosh(d=.5,lo=300,hi=5000):
    x=tt(d);n=bp(rng.standard_normal(len(x)),lo,hi);return n*np.sin(np.pi*x/d)**2.5*.5/np.abs(n).max()*2
def boom(d=1.2,f=48): x=tt(d);return np.sin(2*np.pi*(f*x+38*(1-np.exp(-x*18))/18*2))*np.exp(-x*4)
def click(f=1800,d=.05): x=tt(d);return (np.sin(2*np.pi*f*x)+.4*bp(rng.standard_normal(len(x)),1500,9000))*np.exp(-x*90)
def ding(f=1320,d=1.1): x=tt(d);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(4+3*i))/(1+i) for i,k in enumerate((1,2.01,3.02)))*.4
def thud(d=.25): x=tt(d);return np.sin(2*np.pi*90*x*np.exp(-x*3))*np.exp(-x*22)+.3*bp(rng.standard_normal(len(x)),200,1800)*np.exp(-x*50)
def splash(d=1.6): x=tt(d);n=bp(rng.standard_normal(len(x)),500,7000);return n/np.abs(n).max()*(np.exp(-x*3.5)*(1-np.exp(-x*60)))
def riser(d=1.2): x=tt(d);n=bp(rng.standard_normal(len(x)),800,8000);return (n/np.abs(n).max()*.6+.3*np.sin(2*np.pi*(200*x+250*x*x)))*(x/d)**2.5
# cuts
for c in (4.05,9.6,11.75,14.9,16.75,18.8,19.95,21.05,26.3,30.05,32.65,34.5,38.05,41.7,44.65,47.45,49.5,52.1): put(sfx,whoosh(.42),c-.22,.30,rng.uniform(-.4,.4))
put(sfx,whoosh(.6,200,2500),1.1,.25);put(sfx,splash(),1.68,.55);put(sfx,boom(),1.66,.6);put(sfx,ding(990),2.15,.28)
put(sfx,ding(1180),5.65,.2);put(sfx,whoosh(.4),7.25,.3);put(sfx,click(),7.62,.4)
for k in range(22): put(sfx,click(1100+rng.uniform(-80,80)),9.62+.04*k+.0012*k*k,.16)
put(sfx,ding(1568),11.0,.35);put(sfx,thud(),11.0,.5);put(sfx,riser(1.),13.9,.25)
put(sfx,bp(rng.standard_normal(int(1.7*SR)),40,240)*.5*np.hanning(int(1.7*SR)),14.9,.5)
for k in range(4): put(sfx,thud(),16.78+.55*k+.12,.4)
put(sfx,whoosh(1.1,150,1800),18.8,.4);put(sfx,bp(rng.standard_normal(int(1.2*SR)),3000,11000)*np.hanning(int(1.2*SR)),19.9,.10)
put(sfx,thud(),21.3,.6)
for k in range(7): put(sfx,thud(),24.72+.12*k,.42,(k%3-1)*.4)
put(sfx,whoosh(.8,400,4000),26.4,.3);put(sfx,ding(1760,.8),27.3,.3);put(sfx,riser(.6),28.7,.2);put(sfx,ding(1568),29.4,.4);put(sfx,boom(.8),29.35,.4)
put(sfx,ding(1318),30.95,.28);put(sfx,riser(1.3),31.4,.25);put(sfx,boom(1.4,42),32.75,.75)
x=tt(1.9);put(sfx,sum(np.where(np.abs((x*14)%1-.0)<.03,1,0)*bp(rng.standard_normal(len(x)),900,5000)*1.0 for _ in(0,)),35.3,.12)
put(sfx,riser(1.6),38.3,.3);put(sfx,boom(),40.0,.7);put(sfx,ding(1760),40.05,.35)
for i,f in enumerate((784,988,1175)): put(sfx,ding(f,.7),42.0+.3*i,.25)
put(sfx,boom(.9),43.2,.5);put(sfx,ding(1976),43.25,.35)
for i in range(7): put(sfx,click(900+90*i),44.6+.12*i,.2)
x=tt(.8);put(sfx,np.sin(2*np.pi*(420*x-190*x*x))*np.exp(-x*2.5),45.95,.28);put(sfx,boom(1.),46.2,.7)
put(sfx,whoosh(.35,1500,9000),47.88,.4);put(sfx,thud(),48.25,.5);put(sfx,click(1500),49.7,.6);put(sfx,thud(),49.72,.4);put(sfx,click(1200),50.5,.6);put(sfx,thud(),50.52,.4)
put(sfx,click(2200),53.5,.6);put(sfx,ding(1568,1.3),53.6,.4)
# music: 100 bpm dark pluck bed, Am-F-C-G-ish, lift after twist
bpm=100;b=60/bpm;pr=[(57,60,64),(53,57,60),(48,55,64),(55,59,62)];hz=lambda m:440*2**((m-69)/12)
def pad(ch,d): x=tt(d);return sum(np.sin(2*np.pi*hz(m)*x*(1+dt))+.35*np.sin(4*np.pi*hz(m)*x*(1+dt)) for m in ch for dt in(-.003,.003))*np.minimum(1,x/.4)*np.minimum(1,(d-x)/.4)/12
def plk(m,d=.35): x=tt(d);return (np.sin(2*np.pi*hz(m)*x)+.5*np.sin(4*np.pi*hz(m)*x)*np.exp(-x*12)+.2*np.sin(6*np.pi*hz(m)*x)*np.exp(-x*20))*np.exp(-x*9)
def kick(): x=tt(.3);return np.sin(2*np.pi*(46*x+7*(1-np.exp(-x*30))))*np.exp(-x*11)
hat=lambda:bp(rng.standard_normal(int(.06*SR)),6000,15000)*np.exp(-tt(.06)*70)
k=0;T=0
while T<D:
    bar=int(k//8);ch=pr[(bar//1)%4];lift=T>33;hold=32.2<T<33
    if k%8==0: put(mus,pad(ch,4*b),T,.75);x=tt(4*b);put(mus,np.sin(2*np.pi*hz(ch[0]-24)*x)*np.minimum(1,x*20)*np.exp(-x*.5),T,.35)
    if not hold:
        put(mus,plk(ch[(k*2)%3]+12+(12 if k%4==3 else 0)),T,.30 if lift else .22,(-.35,.35)[k%2])
        if k%4==0 or(lift and k%8==5): put(mus,kick(),T,.65)
        put(mus,hat(),T+(b/4 if lift and k%2 else 0),.18 if lift else .10)
        if k%8==4: put(mus,bp(rng.standard_normal(int(.16*SR)),900,7000)*np.exp(-tt(.16)*26),T,.28)
    k+=1;T=k*b/2
mus*=np.minimum(1,(D-t)/1.2)[:,None]
def sv(p,x): 
    x=x/np.abs(x).max()*.9;w=wave.open(p,'wb');w.setparams((2,2,SR,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes())
sv('work/sfx.wav',sfx);sv('work/mus.wav',mus)
