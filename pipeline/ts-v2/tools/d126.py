import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx126 import T,K
TITLE='Trading with a kite'; LABEL='PATANG AUR TRADING'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo126/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel126/audio/body.wav',T['body']); b=mk('bodyB','reel1262/audio/bodyB.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==13 and len(q)==11,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'qqMah qqBad qqBec qqFay qqSon qq2 qqNuk qqTim qqShr qqSL qqKau qqCom'.split())+[['follow',p[12],None]],
 seq(q,'qrDec qrJan qr14 qrSab qrSha qrGrp qrQue qrKau qrRuk qrDos'.split())+[['follow',q[10],None]]]
B=[[(0,'RAJU KI KAHANI','₹5 WALI PATANG','100 KHAREEDI','b'),(p[2]-g,'RAJU KI KAHANI','SAARI BECH DI','₹700 FAAYDA','g'),(p[4]-g,'SONU KI KAHANI','TYOHAAR KI SUBAH','₹12 MEIN LI','y'),(p[5]-g,'SONU KI KAHANI','AGLE DIN BHAAV','₹1,000 NUKSAAN','r'),(p[7]-g,'SEEKH','FARK SIRF','TIMING KA','y'),(p[9]-g,'YAAD RAKHO','PEHLE SOCHO','STOP LOSS','r'),(p[10]-g,'SAWAAL','TUM KAUN HO?','RAJU YA SONU','b')],
 [(0,'PATANG KA BHAAV','SHURU MEIN','SASTI THI','b'),(q[2]-g,'PATANG KA BHAAV','TYOHAAR KI SUBAH','SABSE MEHENGI','g'),(q[4]-g,'PATANG KA BHAAV','SHAAM HOTE HI','KHAREEDAAR GAYAB','r'),(q[5]-g,'SHARE MEIN BHI','KHABAR HAR GROUP','MEIN AA GAYI?','y'),(q[6]-g,'EK SAWAAL','MERE BAAD','KAUN LEGA?','y'),(q[8]-g,'JAWAAB NAHI?','TOH ABHI','RUK JAAO','r'),(q[9]-g,'KISKO BHEJOGE?','JO AAKHIR MEIN','KHAREEDTA HAI','b')]]
HOOKH={'M':('TIP MAT MAANGO','₹5 KI PATANG!','y'),'A':('2 DOST, 1 PATANG','₹1,000 GANWAYE!','r'),'B':('KAL ₹12 THI','AAJ ₹2!','r')}
HS={'M':[('qqTipH',0),('qq5kH',1),('qqEkH',2)],'A':[('qqEk1H',0),('qqDoH',1),('qqGalH',2)],'B':[('qrDatH',0),('qrShaH',1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',126),('A',126),('B',1262))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[6]],p[9],p[10]),([q[3],q[6]],q[7],q[9])]
