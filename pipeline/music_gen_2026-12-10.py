import numpy as np, wave, json
from scipy.signal import butter, lfilter
sr=48000; DUR=44.0; n=int(DUR*sr); rng=np.random.default_rng(10)
tt=lambda d: np.arange(int(d*sr))/sr
bp=lambda x,lo,hi: lfilter(*butter(2,[lo/(sr/2),hi/(sr/2)],'band'),x)
hp=lambda x,f: lfilter(*butter(2,f/(sr/2),'high'),x)
lp=lambda x,f: lfilter(*butter(2,f/(sr/2),'low'),x)
m=np.zeros(n)
def put(t,x,g=1):
    i=int(t*sr)
    if i>=n: return
    x=x[:n-i]; m[i:i+len(x)]+=g*x
mid=lambda k:440*2**((k-69)/12)
BPM=104; beat=60/BPM; bar=4*beat
kick=lambda:(lambda t:np.sin(2*np.pi*np.cumsum(48+110*np.exp(-t*28))/sr)*np.exp(-t*9))(tt(.35))
hat=lambda:(lambda t:hp(rng.standard_normal(len(t)),7000)*np.exp(-t*70)*.5)(tt(.06))
def pad(fs,d):
    t=tt(d); x=sum(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t) for f in fs)/len(fs)
    return x*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.3)
def pluck(f,d=.22,b=1500):
    t=tt(d); x=(2*((t*f)%1)-1)*.6+np.sin(2*np.pi*f*t)*.4; return lp(x,b)*np.exp(-t*9)
# C major, G mixolydian-ish: C G Am F
prog=[(48,[60,64,67]),(43,[59,62,67]),(45,[60,64,69]),(41,[60,65,69])]
t=0;b=0
while t<DUR:
    r,ch=prog[b%4]
    for k in range(4):
        bt=t+k*beat; put(bt,kick(),.8); put(bt+beat/2,hat(),.5)
    for e in range(8): put(t+e*beat/2,pluck(mid(r),.2,800),.5)
    for e in range(8): put(t+e*beat/2,pluck(mid(ch[[0,1,2,1,2,1,0,2][e]]+12),.18,2600),.14)
    put(t,pad([mid(x) for x in ch],bar),.14)
    t+=bar;b+=1
tl=np.arange(n)/sr
m*=np.minimum(1,tl/.5)*np.clip((DUR-tl)/1.5,0,1); m/=np.abs(m).max()
w=wave.open('music.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((m*.9*32767).astype(np.int16).tobytes());w.close()
