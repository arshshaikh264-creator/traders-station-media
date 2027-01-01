import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx123 import T,K
TITLE='5 January Gann date tested'; LABEL='5 JANUARY TEST'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo123/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel123/audio/body.wav',T['body']); b=mk('bodyB','reel1232/audio/bodyB.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==11 and len(q)==11,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'qkSea qkHigh qk90 qk10 qkHiLo qk1 qkDir qkSL qkVs qkCom'.split())+[['follow',p[10],None]],
 seq(q,'qlMark qlBrk ql10 ql20 ql21 ql22 qlRes qlAsk qlQ qlDos'.split())+[['follow',q[10],None]]]
B=[[(0,'DAAVA','GANN KE','3 SIGNAL','y'),(p[3]-g,'HAMARA TEST','10 SAAL KI','JANUARY DEKHI','b'),(p[5]-g,'NATEEJA','10 MEIN SE','SIRF 1 BAAR!','r'),(p[6]-g,'SEEKH','DATE DIRECTION','NAHI BATATI','y'),(p[8]-g,'SAWAAL','TUM KYA','DEKHTE HO?','b')],
 [(0,'TRICK','5-6 JANUARY KA','HIGH AUR LOW','y'),(q[2]-g,'HAMARA TEST','NIFTY KE','10 SAAL','b'),(q[4]-g,'2021','OOPAR TOOTA,','5% OOPAR GAYA','g'),(q[5]-g,'2022','OOPAR TOOTA,','4% NEECHE AAYA','r'),(q[6]-g,'NATEEJA','4 SAHI,','6 GALAT','y'),(q[7]-g,'SEEKH','PAKKI DATE?','POOCHHO!','g'),(q[9]-g,'KISKO BHEJOGE?','JO DATE DEKHKAR','TRADE LETA HAI','b')]]
HOOKH={'M': ('MARK KAR LO!', '5 JANUARY', 'y'), 'A': ('10 SAAL KA DATA', 'SIRF 1 BAAR CHALI!', 'r'), 'B': ('5 JANUARY TRICK', '10 MEIN SE 4!', 'r')}
HS={'M': [('qkCalH', 0), ('qkSigH', 1), ('qkSchH', 2)], 'A': [('qk1H', 0), ('qkCalH', 1), ('qkHisH', 2)], 'B': [('ql4H', 0), ('qlCoH', 1), ('qlTeH', 2)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',123),('A',123),('B',1232))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[5]],p[5],p[8]),([q[4],q[6]],q[6],q[9])]
