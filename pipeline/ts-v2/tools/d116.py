import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx116 import T,K
T=dict(T); T['body']='\n'.join(l for l in T['body'].split('\n') if 'MAZEDAAR' not in l)
TITLE='Phone EMI lock rule'; LABEL='PHONE EMI RULE'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo116/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel116/audio/body.wav',T['body']); b=mk('bodyB','reel1162/audio/body.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==20 and len(q)==18,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'paUsi paLoan paPl paNo paGin paT0 paT1 paT2 paTeen paMaa paPhoto paMana paBhar paGhan paGalat pa250 paCap paSaw paCom'.split())+[['follow',p[19],None]],
 seq(q,'pbRaju pbDuk pbShart pbNauk pbJan pbNot pbDo pbMaa pbTeen pbKaag pbRec pbGhan pbLikh pbNaS pbOmb pbMaaf pbBhej'.split())+[['follow',q[17],None]]]
B=[[(0,'KIS PHONE PAR?','ROK SIRF','USI LOAN WALA','y'),(p[2]-g,'DOOSRA BAKAAYA?','PHONE KO HAATH','BHI NAHI!','g'),(p[4]-g,'AB DIN GINO','EMI CHHOOTNE KE BAAD','30 AUR 60 DIN','b'),(p[8]-g,'YE BAND NAHI HOTE','CALL AANA, SMS','AUR SOS','g'),(p[10]-g,'TUMHARA DATA','PHOTO, MESSAGE','DEKHNA MANA','r'),(p[12]-g,'PAISA BHAR DIYA?','PHONE KHULE','1 GHANTE MEIN','g'),(p[14]-g,'GALAT LOCK?','BANK DEGA','₹250 / GHANTA','y'),(p[17]-g,'SAWAAL','TUMHARA PHONE','EMI YA CASH?','b')],
 [(0,'RAJU KI KAHANI','PHONE LIYA','EMI PAR','y'),(q[2]-g,'CHHOTI SI LINE','KAAGAZ MEIN','LOCK KI SHART','r'),(q[4]-g,'NAYA NIYAM','TAALA SEEDHE','NAHI LAGEGA','g'),(q[8]-g,'AB RAJU KARE','YAAD RAKHO','3 KAAM','b'),(q[13]-g,'BANK NA SUNE?','JAO SEEDHE','RBI OMBUDSMAN','g'),(q[15]-g,'YAAD RAKHO','EMI PHIR BHI','BHARNI HAI','r'),(q[16]-g,'KISKO BHEJOGE?','KISTON PAR','PHONE WALA','y')]]
HOOKH={'M':('PHONE EMI PAR HAI?','₹250 HAR GHANTA!','g'),'A':('GALAT LOCK KIYA?','BANK DEGA ₹₹₹','g'),'B':('TUMHARE PHONE MEIN','CHHUPA TAALA!','r')}
HS={'M':[('paLock',0),('paGalat',1),('paT2',2),('paMaa',3),('axAakhir',4),('paDega',5)],'A':[('paLock',0),('paRuko',1),('paDega',2)],'B':[('pbChhupa',0),('pbKhud',1),('pbSign',2)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',116),('A',116),('B',1162))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[2],p[12]],p[8],p[17]),([q[4],q[8]],q[8],q[15])]
