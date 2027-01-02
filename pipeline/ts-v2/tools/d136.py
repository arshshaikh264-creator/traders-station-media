import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx136 import T,K
TITLE='SIP toot kyun jaati hai'; LABEL='3 SIP KA TAREEKA'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo136/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel136/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==13,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jiCal jiSha jiGaa jiToo ji3B ji18 jiRet jiBee jiJal jiGoa jiGol jiCom'.split())+[['follow',p[12],None]]]
B=[[(0,'GALTI','CALCULATOR KA','JHOOTH?','r'),(p[1]-g,'ZINDAGI','SHAADI, GAADI, GHAR','SIP TOOTI','r'),(p[4]-g,'TAREEKA','EK NAHI','3 SIP BANAO','g'),(p[6]-g,'DIBBA 1','LAMBA GOAL','RETIREMENT','g'),(p[7]-g,'DIBBA 2','BEECH KA GOAL','SHAADI, GHAR','b'),(p[8]-g,'DIBBA 3','JALDI KA GOAL','FD YA SAVING','y'),(p[10]-g,'SAWAAL','TUMHARA','PEHLA GOAL?','y')]]
HOOKH={'M': ('SIP SE ₹1 CRORE?', 'ZINDAGI BOLI: NAHI!', 'r'), 'A': ('25 MEIN SIP SHURU', '30 MEIN SAB NIKLA', 'r')}
HS={'M': [('ji1CH', 0), ('jiWaH', 1)], 'A': [('ji25H', 0), ('jiKaH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',136),('A',136))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[4]],p[6],p[10])]
