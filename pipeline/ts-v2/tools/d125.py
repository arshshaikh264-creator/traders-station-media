import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx125 import T,K
TITLE='Demat account charges'; LABEL='DEMAT KE CHARGE'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo125/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel125/audio/body.wav',T['body']); b=mk('bodyB','reel1252/audio/bodyB.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==13 and len(q)==11,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'qoBro qoZer qoGro qoDp qo100 qoAmc qoAm2 qoTri qoBsd qoZe2 qoApp qoCom'.split())+[['follow',p[12],None]],
 seq(q,'qpDp qp15 qpWa qp5 qp30 qp5d qp77 qp1d qpJo qpDo'.split())+[['follow',q[10],None]]]
B=[[(0,'CHARGE 1','ORDER KI FEES','BROKERAGE','y'),(p[3]-g,'CHARGE 2','SHARE BECHNE PAR','DP CHARGE','r'),(p[5]-g,'CHARGE 3','SAAL KA KIRAYA','AMC','b'),(p[7]-g,'TRICK','BSDA ACCOUNT','AMC ZERO!','g'),(p[10]-g,'SAWAAL','TUMHARI APP','KAUN SI HAI?','y')],
 [(0,'KYA KATA?','IS CHARGE KA NAAM','DP CHARGE','r'),(q[2]-g,'AJEEB BAAT','1 BECHO YA 1,000','CHARGE WAHI','y'),(q[3]-g,'HISAAB','CHHOTI BIKRI,','BADA NUKSAAN','r'),(q[5]-g,'GALTI','5 DIN','THODA THODA','r'),(q[7]-g,'SAHI TAREEKA','EK DIN MEIN','SAARE BECHO','g'),(q[8]-g,'YAAD RAKHO','CHARGE BHI','JODO','y'),(q[9]-g,'KISKO BHEJOGE?','JO ROZ 1 SHARE','BECHTA HAI','b')]]
HOOKH={'M': ('DEMAT FREE THA?', 'PAISA KYUN KATA?', 'r'), 'A': ('DEMAT SE CHUPCHAAP', '3 CHARGE!', 'r'), 'B': ('₹300 KA SHARE BECHA', '5% CHARGE!', 'r')}
HS={'M': [('qoFreH', 0), ('qoKatH', 1), ('qoTrH', 2)], 'A': [('qo3H', 0), ('qoTrH', 1), ('qoDeH', 2)], 'B': [('qp3H', 0), ('qpKaH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',125),('A',125),('B',1252))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[6]],p[9],p[10]),([q[3],q[6]],q[7],q[9])]
