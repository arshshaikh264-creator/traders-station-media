import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx127 import T,K
TITLE='5 government finance internships'; LABEL='SARKARI INTERNSHIP'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo127/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel127/audio/body.wav',T['body']); b=mk('bodyB','reel1272/audio/bodyB.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==13 and len(q)==11,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'qsRbi qsJul qsCci qsLaw qsNit qsN10 qsSeb qsSum qsOct qsSca qsPad qsCom'.split())+[['follow',p[12],None]],
 seq(q,'qtDet qt45 qt3 qtInt qtFee qtUpi qtNo qtWeb qt19 qtDos'.split())+[['follow',q[10],None]]]
B=[[(0,'NUMBER 1','RBI RESEARCH','₹45,000','g'),(p[2]-g,'NUMBER 2','CCI, LAW WALE','₹15,000','y'),(p[4]-g,'NUMBER 3','NITI AAYOG','10 JAN TAK','g'),(p[6]-g,'NUMBER 4','SEBI, LAW WALE','7 JAN TAK','r'),(p[7]-g,'NUMBER 5','RBI SUMMER','15 OCT SE','b'),(p[9]-g,'DHYAAN SE','PAISE MAANGE?','SCAM HAI','r'),(p[10]-g,'SAWAAL','TUMHARI','PADHAI?','y')],
 [(0,'PEHLA NIYAM','ASLI INTERNSHIP','PAISA DETI HAI','g'),(q[2]-g,'NAKLI OFFER','PAKADNE KE','3 NISHAAN','y'),(q[3]-g,'NISHAAN 1','KOI INTERVIEW','NAHI HUA','r'),(q[4]-g,'NISHAAN 2','FORM KE SAATH','FEES MAANGI','r'),(q[5]-g,'NISHAAN 3','PAISA MAANGA','UPI ID PAR','r'),(q[6]-g,'KYA KAREIN?','FORM BHARNE SE PEHLE','WEBSITE DEKHO','g'),(q[8]-g,'PAISA GAYA?','TURANT CALL','1930','y'),(q[9]-g,'KISKO BHEJOGE?','JO INTERNSHIP','DHOONDH RAHA HAI','b')]]
HOOKH={'M':('5 SARKARI INTERNSHIP','₹45,000 MAHINA','g'),'A':('CV KHAALI HAI?','5 SARKARI MAUKE','y'),'B':('INTERNSHIP PAKKI?','₹1,999 MAT BHEJO!','r')}
HS={'M':[('qs5H',0),('qs45H',1),('qsFoH',2)],'A':[('qsCvH',0),('qs5jH',1),('qsLaH',2)],'B':[('qtBadH',0),('qtRukH',1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',127),('A',127),('B',1272))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[6]],p[9],p[10]),([q[3],q[6]],q[7],q[9])]
