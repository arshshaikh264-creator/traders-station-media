# M v2: reference pacing (~27 picture changes/min): banner on frame 1, Scout card on the word, a punch-in/out on phrase starts
import json
S='/tmp/claude-0/s/192500004830/scratchpad/'; ns={}; exec(open(S+'r168/spec_v1.py').read(),ns)
t=json.load(open(S+'r168/web/tl_A.json')); c=json.load(open(S+'r168/ts/web/tl_A.json'))['captions']; off=t['off']
w=t['captions'][0]['t'].replace('*','').split(); st=lambda k:round(t['words'][w.index(k)][0],2)
sc,aaj,toh,pata=st('Scout'),st('aaj'),st('toh'),st('pata')
P=lambda a,b,n,h=560:['pic',a,b,n,540,930,h]
hook=[P(.05,sc-.05,'breaking'),P(sc,aaj-.05,'scout',520),P(aaj,toh-.05,'scout',585),P(toh,pata-.05,'breaking',520),P(pata,None,'breaking',585)]
starts=[round(x['s']-off,2) for x in c if x['s']>off]
out=[]
for e in ns['BODYE']:
    if e[0]!='pic' or e[2] is None: out.append(e); continue
    a,b=e[1],e[2]; cut=[a]
    for s in starts:
        if s-cut[-1]>=1.35 and b-s>=1.0: cut.append(s)
    big=e[6]
    for i,x in enumerate(cut): out.append(['pic',x,(cut[i+1]-.05 if i+1<len(cut) else b),*e[3:6],round(big*(1 if i%2==0 else .9))])
n=len(hook)+len(out); print('visuals',n,'per min',round(n/t['duration']*60,1),'hook',sc,aaj,toh,pata)
open(S+'r168/ts/spec.py','w').write(open(S+'r168/spec_v1.py').read()+f"\nHOOKE['A']={hook!r}\nBODYE={out!r}\n")
