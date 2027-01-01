import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx124 import T,K
TITLE='Renting a bank account: mule account'; LABEL='ACCOUNT KIRAYE PAR'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo124/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel124/audio/body.wav',T['body']); b=mk('bodyB','reel1242/audio/bodyB.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==11 and len(q)==11,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'qmMul qmFlo qmSim qmCal qm27 qmBah qmNo qm19 qmOff qmCom'.split())+[['follow',p[10],None]],
 seq(q,'qn3 qnJob qnSch qnCoy qnApn qnPak qnRok qnSal qnNo qnGrp'.split())+[['follow',q[10],None]]]
B=[[(0,'YE KYA HAI?','PAISA THAGI KA,','ACCOUNT TUMHARA','r'),(p[2]-g,'BENGALURU','DOST KO DIYA','ACCOUNT AUR SIM','y'),(p[4]-g,'KITNE AISE?','27 LAKH SE','ZYADA ACCOUNT','r'),(p[5]-g,'PEHCHAANO','THAG KE','3 BAHANE','b'),(p[6]-g,'NIYAM','YE 3 CHEEZ','KISI KO NAHI','g'),(p[7]-g,'DE DIYA HAI?','1930 PAR','CALL KARO','g'),(p[8]-g,'SAWAAL','TUMHEIN OFFER','AAYA HAI?','y')],
 [(0,'PEHCHAAN LO','THAG KE','3 BAHANE','y'),(q[1]-g,'BAHANA 1','JOB KE LIYE','NAYA ACCOUNT','r'),(q[2]-g,'BAHANA 2','SCHOLARSHIP KE','BADLE ATM CARD','r'),(q[3]-g,'BAHANA 3','COMPANY KA','PAYMENT?','r'),(q[4]-g,'EK SAWAAL','INKA APNA','KAHAN HAI?','y'),(q[6]-g,'NUKSAAN','ACCOUNT BHI','RUK SAKTA HAI','r'),(q[8]-g,'NIYAM','YE 3 CHEEZ','KISI KO NAHI','g'),(q[9]-g,'BHEJ DO','COLLEGE GROUP','MEIN BHEJO','b')]]
HOOKH={'M': ('ACCOUNT RENT PAR?', 'POLICE CASE!', 'r'), 'A': ('STUDENT KE ACCOUNT SE', '₹7 CRORE!', 'r'), 'B': ('ACCOUNT DE DE BHAI?', 'RUKO!', 'r')}
HS={'M': [('qmRenH', 0), ('qmCasH', 1), ('qmNaH', 2)], 'A': [('qm7H', 0), ('qmDoH', 1), ('qmTuH', 2)], 'B': [('qnMsH', 0), ('qnRuH', 1), ('qnThH', 2)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',124),('A',124),('B',1242))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[3],p[4]],p[7],p[8]),([q[0]],q[5],q[9])]
