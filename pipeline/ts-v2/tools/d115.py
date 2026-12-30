import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx115e import T,K
T=dict(T); T['body']='\n'.join(l for l in T['body'].split('\n') if not l.endswith('CUT'))
TITLE='Aadhaar app biometric lock'; LABEL='AADHAAR APP'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo115e/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel115/audio/body.wav',T['body']); b=mk('bodyB','reel1152/audio/body.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]
def seq(P,names,end):
    o=[]
    for i,(n,k) in enumerate(names):
        t1=P[names[i+1][1]] if i+1<len(names) else P[end]
        o.append(v(n,.05 if k==0 else P[k],t1-g))
    return o
E=[seq(p,[('ahName',0),('axRaat',1),('axNeend',2),('ahHist',3),('axKab',4),('axAjeeb',5),('ax1947',6),('axLock',7),('ah3band',8),('axKhali',9),('ahOpen',10),('ahStore',11),('axSawal',12),('axCom',13)],14)+[['follow',p[14],None]],
 seq(q,[('tb3',0),('tb4',1),('tb5',2),('tb6',3),('tb7',4),('tb8',5),('tb9',6),('tb10',7),('tb11',8),('tb12',9),('tb13',10),('tb14',11),('tb15',12)],13)+[['follow',q[13],None]]]
B=[[(0,'SARKARI APP','NAAM HAI','AADHAAR APP','g'),(p[1]-g,'SOCHO','RAAT KE 3 BAJE','KISNE USE KIYA?','r'),(p[3]-g,'YAHAN DEKHO','SAB DIKHTA HAI','HISTORY','b'),(p[5]-g,'AJEEB DIKHE?','TURANT CALL','1947','r'),(p[7]-g,'YE RAHA BUTTON','CHAALU KARO','BIOMETRIC LOCK','g'),(p[9]-g,'LOCK KA FAYDA','THAG JAAYEGA','KHAALI HAATH','y'),(p[10]-g,'ZAROORAT PAR','1 TAP SE','WAAPAS KHOLO','b'),(p[11]-g,'DHYAN RAHE','APP SIRF','STORE SE LO','y'),(p[12]-g,'SAWAAL','MUMMY PAPA KE','PHONE MEIN HAI?','g')],
 [(0,'GAON KI BAAT','BANK SE PAISA','ANGOOTHE SE','y'),(q[4]-g,'COPY KAISE BANTI HAI','NISHAAN MILTA HAI','KAAGAZ SE','r'),(q[6]-g,'AB BACHAAV','YAAD RAKHO','3 KAAM','g'),(q[10]-g,'PAISA KAT GAYA?','BANK KO AUR','1930','r'),(q[12]-g,'KISKO BHEJOGE?','GAON WALE','RISHTEDAAR','g')]]
HOOKH={'M':('MUMMY PAPA KE PHONE MEIN','YE APP DAALO!','g'),'A':('OTP AAYA HI NAHI','PAISA GAYA!','r'),'B':('ISKI BHI COPY BANTI HAI','ANGOOTHA = ATM','y')}
HS={'M':[('axSuno',0),('axNakal',2),('axPaisa',3),('axDaro',4),('axAakhir',5)],'A':[('axPaisa',0),('ahFp',2),('axDaro',3)],'B':[('tb0',0),('tb1',1),('tb2',2)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',115),('A',115),('B',1152))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[7]],p[5],p[12]),([q[4],q[7]],q[6],q[10])]
