"""Music-sequence method (user, 25 Dec 2026; ref reel DZiCxgXBrZC): 5 video types x 6 beds, all original in-house music.
Decide the video type first -> take the NEXT bed of that type (music_sequence.json keeps the turn) -> all 7 versions of the reel share it.
  python3 tools/beds.py next educational 80     -> assigns + logs a bed for reel 80
  python3 tools/beds.py demo educational-1 out.wav
render(bed_id, seconds, turn, hush) -> stereo float array (48 kHz)"""
import numpy as np, json, os, sys, wave
SR=48000; LOG='/home/user/traders_station/brand/music_sequence.json'
MIN=[0,2,3,5,7,8,10]; MAJ=[0,2,4,5,7,9,11]
# id: bpm, key(midi of tonic, octave 3), scale, chord degrees, drums, lead, bass, seed
P={
'educational':[(76,45,MIN,[0,5,3,4],'trap','bell','808',11),(72,41,MIN,[0,0,5,6],'trap','piano','808',12),(80,43,MIN,[0,3,5,4],'trap','pluck','808',13),(70,47,MIN,[0,6,5,4],'boom','bell','808',14),(78,40,MIN,[0,5,0,6],'boom','piano','sub',15),(74,48,MIN,[0,3,6,5],'trap','marimba','808',16)],
'engaging':[(103,45,MIN,[0,6,5,6],'four','pluck','bassgtr',21),(112,48,MAJ,[0,4,5,3],'indie','marimba','bassgtr',22),(98,43,MIN,[0,3,0,4],'indie','organ','bassgtr',23),(108,40,MIN,[0,5,2,6],'four','bell','sub',24),(118,45,MAJ,[0,2,5,3],'four','organ','bassgtr',25),(105,47,MIN,[0,5,3,6],'indie','pluck','sub',26)],
'emotional':[(74,45,MIN,[0,5,2,6],'soft','piano','sub',31),(70,48,MAJ,[0,4,5,3],'soft','piano','sub',32),(80,43,MIN,[0,3,5,6],'soft','marimba','sub',33),(76,41,MAJ,[0,5,3,4],'soft','bell','sub',34),(72,47,MIN,[0,6,5,3],'soft','piano','sub',35),(78,40,MIN,[0,2,5,4],'soft','pluck','sub',36)],
'vlog':[(88,45,MIN,[0,3,6,2],'lofi','organ','bassgtr',41),(92,48,MAJ,[0,5,1,4],'lofi','piano','bassgtr',42),(84,43,MAJ,[3,4,2,5],'lofi','marimba','sub',43),(96,40,MIN,[0,5,3,4],'boom','organ','bassgtr',44),(90,47,MIN,[0,2,5,6],'lofi','bell','sub',45),(86,41,MAJ,[0,3,5,4],'lofi','pluck','bassgtr',46)],
'ad':[(118,45,MIN,[0,5,3,6],'house','pluck','sub',51),(122,48,MAJ,[0,4,5,3],'house','piano','sub',52),(114,43,MIN,[0,6,5,4],'house','bell','sub',53),(120,41,MAJ,[0,2,3,4],'house','marimba','bassgtr',54),(116,47,MIN,[0,3,5,6],'house','organ','sub',55),(124,40,MIN,[0,5,2,6],'house','pluck','bassgtr',56)]}
# song of the reference guide in the same slot: only NAMED in post_captions (add in the Instagram app), never baked in or pushed
SONG={'educational':['Not Like Us','Money So Big','Vampire Heart','Like That','20 Min','Hell and Back'],'engaging':['Thank You','Young Folks','Million Dollar Baby','Heart on My Sleeve','1901','Memory Reboot'],
'emotional':['Hotline Bling','Gibran Alcocer','Dark Red','Walking on a Dream','Low Key Glide','Runaway'],'vlog':['I Wanna Be Yours','Surround Sound','Lost','Paper Planes','Space Cadet','Tell Em'],
'ad':['New Home','Je te laisserai','Home','Another Love','Frank Saint','Plage Coquillage']}
hz=lambda m:440*2**((m-69)/12)
tt=lambda d:np.arange(int(d*SR))/SR
def filt(s,lo=None,hi=None):
    n=len(s);m=1<<int(np.ceil(np.log2(n+1)));X=np.fft.rfft(s,m);f=np.fft.rfftfreq(m,1/SR)
    if hi:X=X/(1+(f/hi)**4)
    if lo:X=X/(1+(lo/np.maximum(f,1))**4)
    return np.fft.irfft(X,m)[:n]
def lead(k,f,d):
    t=tt(d)
    if k=='bell':return np.sin(2*np.pi*f*t+2.2*np.exp(-t*5)*np.sin(2*np.pi*f*3.5*t))*np.exp(-t*4)*.5
    if k=='piano':return sum(np.sin(2*np.pi*f*h*t*(1+.0004*h*h))*np.exp(-t*(2.2+h*1.1))/h**1.25 for h in range(1,8))*.45*np.minimum(1,t/.004)
    if k=='pluck':return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(5+h*3))/h for h in range(1,9))*.42*np.minimum(1,t/.003)
    if k=='marimba':return (np.sin(2*np.pi*f*t)*np.exp(-t*7)+.35*np.sin(2*np.pi*f*4*t)*np.exp(-t*18))*.62*np.minimum(1,t/.002)
    return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)+.25*np.sin(6*np.pi*f*t))*(1+.12*np.sin(2*np.pi*5.5*t))*np.minimum(1,t/.02)*np.exp(-t*2.4)*.36
def bass(k,f,d):
    t=tt(d);e=np.minimum(1,t/.006)*np.minimum(1,np.maximum(0,d-t)/.05)
    if k=='808':p=2*np.pi*np.cumsum(f*(1+1.2*np.exp(-t*45)))/SR;return np.tanh(2.1*np.sin(p))*np.exp(-t*1.5)*e*.62
    if k=='sub':return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*e*.6
    s=sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*h*1.6)/h for h in range(1,9));return s*e*.52
def render(bid,dur,turn=1e9,hush=1e9):
    cat,i=bid.rsplit('-',1);bpm,key,sc,prog,dr,ld,bs,seed=P[cat][int(i)-1];rng=np.random.default_rng(seed)
    n=int(dur*SR);buf={k:np.zeros(n+SR*3) for k in('drum','bass','lead','pad','hat')};bt=60/bpm;st=bt/4;bar=bt*4
    def add(b,s,t,g=1.):
        a=int(t*SR)
        if 0<=a<n:m=min(len(s),len(buf[b])-a);buf[b][a:a+m]+=s[:m]*g
    t=tt(.4);kick=np.sin(2*np.pi*np.cumsum(46+120*np.exp(-t*34))/SR)*np.exp(-t*8)
    t=tt(.3);nz=rng.standard_normal(len(t));clap=filt(nz,900,7000)*(np.exp(-t*24)+.5*np.exp(-np.abs(t-.014)*300))*.5;snare=filt(nz,1000,9000)*np.exp(-t*19)*.4+np.sin(2*np.pi*185*t)*np.exp(-t*28)*.35
    t=tt(.06);hat=filt(rng.standard_normal(len(t)),7500)*np.exp(-t*85)*.3;t=tt(.2);oh=filt(rng.standard_normal(len(t)),7000)*np.exp(-t*20)*.22
    t=tt(.05);rim=np.sin(2*np.pi*1700*t)*np.exp(-t*110)*.4
    deg=lambda d,o=0:key+12*o+12*(d//7)+sc[d%7]
    # one 2-bar motif (16 steps a bar), repeated with a small answer change
    mask=[1 if (s%4==0 and rng.random()<.72) or (s%4==2 and rng.random()<.5) or (s%4 in(1,3) and rng.random()<.16) else 0 for s in range(32)];mask[0]=1
    pick=[int(rng.choice([0,2,4,7,4,2,9])) for _ in range(32)]
    BB={'trap':([0,7,10],[8]),'boom':([0,5,10],[4,12]),'four':([0,4,8,12],[4,12]),'house':([0,4,8,12],[4,12]),'indie':([0,6,8],[4,12]),'lofi':([0,7,10],[4,12]),'soft':([0,],[8])}[dr]
    nb=int(dur/bar)+1
    for b in range(nb):
        T=b*bar;d=prog[b%4];hot=T>=turn-.3;intro=b<1
        ch=[deg(d),deg(d+2),deg(d+4)]
        for x in ch:
            t=tt(bar*1.06);e=np.minimum(1,t/.5)*np.minimum(1,(bar*1.06-t)/.5);add('pad',(np.sin(2*np.pi*hz(x)*t)+np.sin(2*np.pi*hz(x)*1.004*t+1)+.35*np.sin(2*np.pi*hz(x+12)*t))*e,T,.12)
        r=hz(deg(d)-12) if deg(d)-12>=33 else hz(deg(d))
        if bs=='808':
            for s,l in ((0,6),(7,3),(10,5)):add('bass',bass(bs,r,l*st),T+s*st,.95)
        elif dr in('four','house','indie'):
            for s in range(0,16,2):
                if s%4==2 or dr!='house':add('bass',bass(bs,r*(2 if s==14 else 1),st*1.7),T+s*st,.75)
        else:
            for s,l in((0,7),(8,6)):add('bass',bass(bs,r,l*st),T+s*st,.8)
        for s in range(16):
            tm=T+s*st+(st*.12 if dr=='lofi' and s%2 else 0)
            if s in BB[0]:add('drum',kick,tm,.95 if not intro or s==0 else 0)
            if s in BB[1] and not intro:add('drum',clap if dr in('trap','house','indie') else rim if dr=='soft' else snare,tm,.7)
            if dr=='house':
                if s%4==2:add('hat',oh,tm,.8)
            elif dr!='soft' or hot:
                if s%2==0 or (hot and rng.random()<.35):add('hat',hat,tm,.75 if s%4==0 else .5)
            if dr=='trap' and s==14 and b%2:
                for k in range(4):add('hat',hat,tm+k*st/2,.35+.1*k)
            j=(b%2)*16+s
            if mask[j]:
                q=pick[j] if not(b%4==3 and s>10) else 4;add('lead',lead(ld,hz(deg(d+q,1)),1.6),tm,.55 if s%4 else .72)
            if hot and s%4==0:add('lead',lead(ld,hz(deg(d+[0,4,2,4][s//4],2)),1.2),tm,.22)
    # room
    m=int(1.5*SR);t=np.arange(m)/SR;R=[np.random.default_rng(90+c).standard_normal(m)*np.exp(-t*4.4) for c in(0,1)]
    N=1<<int(np.ceil(np.log2(n+SR*3+m)));wet=np.fft.rfft(buf['lead']+buf['pad']*.6+buf['drum']*.08,N)
    # duck pad+bass on the kick for a pumping groove
    duck=np.ones(n+SR*3)
    if dr in('house','four'):
        ph=(np.arange(len(duck))/SR%bt)/bt;duck=.45+.55*np.minimum(1,ph/.45)
    dry=buf['drum']*.85+buf['bass']*duck*.72+buf['hat']*.6;out=[]
    for c in(0,1):
        w=np.fft.irfft(wet*np.fft.rfft(R[c],N),N)[:n]*.012
        s=dry[:n]+(buf['pad']*duck)[:n]*.85+buf['lead'][:n]*.6+w+np.roll(buf['hat'][:n],int((.004 if c else 0)*SR))*.2;out.append(s)
    o=np.stack(out,1);o=np.stack([filt(o[:,0],32),filt(o[:,1],32)],1)
    g=np.ones(n);T=np.arange(n)/SR;g*=np.where(T>=turn,1.1,1.);h=(T>=hush-.05)&(T<hush+.95);g=np.where(h,.12,g);k=int(.06*SR);g=np.convolve(np.pad(g,(k,k),'edge'),np.ones(k)/k,'same')[k:-k]
    fi=int(.15*SR);g[:fi]*=np.linspace(0,1,fi);fo=int(2.5*SR);g[-fo:]*=np.linspace(1,0,fo)**1.5
    o=np.tanh(o*g[:,None]*1.15/np.percentile(np.abs(o),99.5));return o/np.abs(o).max()*.9
def save(p,o):
    w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(o,-1,1)*32767).astype('<i2').tobytes());w.close()
def load():return json.load(open(LOG)) if os.path.exists(LOG) else {'next':{k:1 for k in P},'reels':{}}
def nxt(cat,reel):
    L=load();r=str(reel)
    if r in L['reels']:return L['reels'][r]
    i=L['next'][cat];L['reels'][r]=f'{cat}-{i}';L['next'][cat]=i%6+1;json.dump(L,open(LOG,'w'),indent=1);return L['reels'][r]
if __name__=='__main__':
    if sys.argv[1]=='next':b=nxt(sys.argv[2],sys.argv[3]);c,i=b.split('-');print(b,'| song idea:',SONG[c][int(i)-1])
    else:save(sys.argv[3],render(sys.argv[2],20,10,1e9))
