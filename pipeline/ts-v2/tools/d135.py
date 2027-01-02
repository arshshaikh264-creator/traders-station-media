import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx135 import T,K
TITLE='7 payment methods'; LABEL='PAISA KAISE BHEJEIN'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo135/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel135/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==13,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jhNef jhTur jhImp jhRtg jhBad jhUpi jhDd jhNac jhBal jhEkd jhAtk jhCom'.split())+[['follow',p[12],None]]]
B=[[(0,'TRAIN','1. NEFT','HAR AADHA GHANTA','g'),(p[2]-g,'ROCKET','2. IMPS','TURANT, 5 LAKH','b'),(p[3]-g,'TRUCK','3. RTGS','2 LAKH SE OOPAR','r'),(p[5]-g,'ROZ','4. UPI','1 LAKH TAK','y'),(p[6]-g,'BHAROSA','5. DD','PAISA PEHLE','g'),(p[7]-g,'APNE AAP','6. NACH','EMI AUR SIP','r'),(p[10]-g,'SAWAAL','TUMHARA PAISA','KABHI ATKA?','y')]]
HOOKH={'M': ('GALAT METHOD CHUNA?', 'PAISA ATAK GAYA!', 'r'), 'A': ('₹3 LAKH TURANT?', 'NEFT MAT DABANA!', 'r')}
HS={'M': [('jhWrH', 0), ('jhAkH', 1)], 'A': [('jh3LH', 0), ('jhSaH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',135),('A',135))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[2],p[7]],p[8],p[10])]
