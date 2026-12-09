import sys,json,numpy as np,wave
sr=48000
d,out=sys.argv[1],sys.argv[2]
ev=[e for e in json.load(open(f'{d}/video/events.json')) if e['dur']>0.011 and e['w']]
dur=json.load(open(f'{d}/video/timeline.json'))['duration']
buf=np.zeros(int((dur+1)*sr))
rng=np.random.default_rng(1)
def put(t,x):
    i=int(max(t,0)*sr); x=x[:len(buf)-i]; buf[i:i+len(x)]+=x
def tt(n): return np.arange(int(n*sr))/sr
def pop(a=1.0):
    t=tt(.16); f=380+900*np.exp(-t*30); ph=2*np.pi*np.cumsum(f)/sr
    return a*np.sin(ph)*np.exp(-t*22)+a*.4*np.sin(2*ph)*np.exp(-t*40)
def ding(a=1.0):
    t=tt(.7); return a*(np.sin(2*np.pi*1568*t)+.5*np.sin(2*np.pi*2350*t)+.25*np.sin(2*np.pi*3136*t))*np.exp(-t*7)
def thud(a=1.0):
    t=tt(.4); f=55+160*np.exp(-t*18); ph=2*np.pi*np.cumsum(f)/sr
    return a*np.sin(ph)*np.exp(-t*9)
def whoosh(a=1.0,L=.38):
    n=rng.standard_normal(int(L*sr)); t=tt(L)
    # moving lowpass via cumulative smoothing blend
    k=np.cumsum(n); y=np.zeros_like(n)
    for w,fr in ((6,.0),(40,.5),(120,1.0)):
        pass
    from scipy.signal import butter,lfilter
    b,a_=butter(2,[500/(sr/2),5000/(sr/2)],'band'); y=lfilter(b,a_,n)
    env=np.sin(np.pi*np.clip(t/L,0,1))**2*(0.4+0.6*t/L)
    return a*y*env*2.2
def boom(a=1.0):
    t=tt(1.2); f=45+90*np.exp(-t*6); ph=2*np.pi*np.cumsum(f)/sr
    return a*(np.sin(ph)*np.exp(-t*3)+.3*rng.standard_normal(len(t))*np.exp(-t*8))
last=None; cnt=0
ev.sort(key=lambda e:e['t0'])
for e in ev:
    t0,w,h=e['t0'],e['w'],e['h']
    if last is not None and t0-last<0.12: continue
    last=t0; cnt+=1
    if w<=170 and h<=170: put(t0,ding(.55)); put(t0,pop(.35))
    elif 300<=w<=650 and 90<=h<=170: put(t0,thud(.9)); put(t0,pop(.5))
    elif w>=900 and h>=250 or (400<=w<=950 and h>=250): put(t0-.18,whoosh(.55)); put(t0+.02,pop(.8)); put(t0,thud(.35))
    elif w>=900 and h>=90: put(t0-.1,whoosh(.4)); put(t0+.02,pop(.75))
    else: put(t0,pop(.8))
put(dur-4.2 if False else json.load(open(f'{d}/lines.json'))['L'][-1][0]+0.1,boom(.6))
pk=np.abs(buf).max(); buf=buf/pk*0.9
x=(buf*32767).astype(np.int16)
w=wave.open(out,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(x.tobytes()); w.close(); print(cnt,'events')
