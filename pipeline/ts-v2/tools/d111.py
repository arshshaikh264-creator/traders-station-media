import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx111 import T,K
TITLE='SME IPO profit, buyer kaun'; LABEL='SME IPO KA SACH'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo111/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel111/audio/body.wav',T['body']); b=mk('bodyB','reel1112/audio/body.wav',T['bodyB']); c=mk('bodyC','reel1113/audio/body.wav',T['bodyC'])
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
E=[[v('smebuy',.05,p[2]-g),v('smepro',p[2],p[4]-g),v('ord500',p[4],p[5]-g),v('rej500',p[5],p[6]-g),v('lot1',p[6],p[8]-g),v('ord1600',p[8],p[9]-g),v('stall',p[9],p[10]-g),v('nobuy',p[10],p[11]-g),v('pend',p[11],p[12]-g),v('shrink',p[12],p[13]-g),v('oneshare',p[13],p[14]-g),v('notif',p[14],p[15]-g),v('exitd',p[15],p[16]-g),
 ['clist',p[16],p[17]-g,'SME SHARE ATKA?',540,740,860,[['HAAN, ATKA HAI',0,p[16]+.4],['NAHI ATKA',1,p[16]+1.0]]],['pill',p[17],p[18]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[18],None]],
 [v('maker',.05,q[2]-g),v('mkno',q[2],q[3]-g),['clist',q[3],q[4]-g,'LENE SE PEHLE DEKHO',540,680,860,[['ROZ KA VOLUME',1,q[3]+.3],['BUY-SELL KA FARK',1,q[3]+.8],['LOWER CIRCUIT',1,q[3]+1.3]]],v('volday',q[4],q[5]-g),v('mine4',q[5],q[8]-g),v('spread',q[8],q[10]-g),v('minus10',q[10],q[11]-g),v('circ',q[11],q[12]-g),v('queue',q[12],q[13]-g),v('ghar',q[13],q[15]-g),
 ['clist',q[15],q[16]-g,'VOLUME DEKHTE HO?',540,740,860,[['HAAN, HAMESHA',1,q[15]+.4],['KABHI NAHI',0,q[15]+1.0]]],['pill',q[16],q[17]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',q[17],None]],
 [v('lotsz',.05,r[2]-g),v('onetwo',r[2],r[3]-g),v('depth',r[3],r[5]-g),v('limit',r[5],r[7]-g),v('mktbad',r[7],r[9]-g),v('parts',r[9],r[11]-g),v('mkno2',r[11],r[12]-g),v('plan',r[12],r[13]-g),v('dost',r[13],r[15]-g),['follow',r[15],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(0,'SME IPO','₹81 MEIN MILA','3,200 SHARE','b'),(p[2]-g,'LISTING ₹123','APP PAR PROFIT','₹1,34,400','g'),(p[4]-g,'500 BECHNE GAYE','ORDER HO GAYA','REJECT','r'),(p[6]-g,'LOT KA NIYAM','1 LOT YAANI','1,600 SHARE','y'),(p[8]-g,'ASLI SAWAAL','KHAREEDEGA','KAUN?','y'),(p[11]-g,'BUYER NAHI MILA','ORDER REH GAYA','PENDING','r'),(p[13]-g,'NAYA NIYAM','1 SHARE KA LOT','ABHI LAAGU NAHI','b'),(p[15]-g,'APPLY SE PEHLE','EXIT BHI','SOCHO','g'),(p[16]-g,'SAWAAL','SME SHARE','KABHI ATKA?','y')],
 [(0,'SME SHARE','MARKET MAKER','KYA KARTA HAI?','b'),(q[2]-g,'PAR DHYAN DO','BIKNE KI','GUARANTEE NAHI','r'),(q[4]-g,'CHEEZ 1','ROZ KA','VOLUME DEKHO','g'),(q[8]-g,'CHEEZ 2','BUY AUR SELL','KA FARK','y'),(q[11]-g,'CHEEZ 3','LOWER CIRCUIT','BUYER GAAYAB','r'),(q[13]-g,'NIYAM','UTNA HI LAGAO','JO ATAK SAKE','g'),(q[15]-g,'SAWAAL','VOLUME DEKHTE','HO YA NAHI?','y')],
 [(0,'STEP 1','LOT SIZE','DEKHO','b'),(r[3]-g,'STEP 2','MARKET DEPTH','KHOLO','y'),(r[5]-g,'STEP 3','LIMIT ORDER','DAALO','g'),(r[7]-g,'DHYAN DO','MARKET ORDER','SASTA BIKEGA','r'),(r[9]-g,'STEP 4','EK SAATH','MAT BECHO','y'),(r[11]-g,'YAAD RAKHO','EXIT KA PLAN','PEHLE BANAO','g'),(r[13]-g,'BHEJO','US DOST KO','JO SME LETA HAI','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',111),('A',111),('B',1112),('C',1113))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('₹1,34,400 PROFIT','ABHI KHUSH MAT HO!','y'),'A':('3,200 SHARE HAIN','500 NAHI BIKENGE?','r'),'B':('BHAAV UPAR HAI','BUYER HI NAHI!','r'),'C':('ORDER REJECT?','YE 4 STEP DEKHO','g')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('smepro',-.6,F(m,1)-g),v('mat',F(m,1),F(m,2)-g),v('locked2',F(m,2),F(m,3)-g),v('stall',F(m,3),None)],
 'A':[v('hook3200',-.6,F(n,1)-g),v('smepro',F(n,1),F(n,2)-g),v('atka',F(n,2),None)],
 'B':[v('upar',-.6,F(o,1)-g),v('stall',F(o,1),F(o,2)-g),v('three',F(o,2),None)],
 'C':[v('rej500',-.6,F(z,1)-g),v('steps4',F(z,1),None)]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[5],p[11]],p[3],p[15]),([q[2],q[12]],q[4],q[14]),([r[8]],r[5],r[12])]
