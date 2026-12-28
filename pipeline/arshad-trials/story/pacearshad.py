"""pacearshad.py rNN : even speaking speed for an Arshad reel (user, 28 Dec 2026: voice went very slow in between). Run after align.py, before tl2.py. Keeps audio/*.slow.wav and words.slow.json; CHECK=1 only measures."""
import sys,os,json,shutil; R=sys.argv[1]; R='/home/user/arshad/'+R; sys.path[:0]=[R,'/home/user/traders_station/tools']; os.chdir(R)
import pace; from script import PARTS; from spoken import S
chk=os.environ.get('CHECK'); src='words.slow.json' if os.path.exists('words.slow.json') else 'words.json'
if not chk and src=='words.json': shutil.copy('words.json','words.slow.json')
W=json.load(open(src)); P={}; tot=[]
for k in PARTS:
    a=f'audio/{k}.wav'; s=f'audio/{k}.slow.wav'
    if not os.path.exists(s):
        if chk: s=a
        else: shutil.copy(a,s)
    sp=S[k].replace('_','').split(); w=W[k]; q=0; ph=[]
    for p in PARTS[k].split('|'):
        n=len(p.split()); ph.append((0 if q==0 else w[q][1],' '.join(sp[q:q+n]))); q+=n
    x,sr=pace.load(s); r,_=pace.rates(x,sr,ph); P[k]=(s,a,ph); tot+=[(z[2],z[3]) for z in r]
    slow=[(round(z[0],1),round(z[4],1),t[1][:26]) for z,t in zip(r,ph) if z[2]>=3 and z[4]<4.9]; print(k,round(len(x)/sr,1),'s slow lines:',slow)
med=sum(a for a,_ in tot)/sum(b for _,b in tot); print('voice normal',round(med,2))
if not chk:
    for k,(s,a,ph) in P.items(): f=pace.even(s,a,ph,target=med,floor=1.0); W[k]=[[x,round(f(t),2)]+([round(f(z[0]),2)] if z else []) for x,t,*z in W[k]]
    json.dump(W,open('words.json','w'),ensure_ascii=False)
