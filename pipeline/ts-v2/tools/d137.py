import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx137 import T,K
TITLE='ITR ke 4 badlaav'; LABEL='ITR 2027'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo137/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel137/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==13,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jj1Ti jjMar jjJaM jjFee jj121 jjTds jjHra jjRis jj168 jjLas jjKau jjCom'.split())+[['follow',p[12],None]]]
B=[[(0,'NO. 1','GALTI SUDHAARO','31 MARCH TAK','g'),(p[2]-g,'FEES','JANUARY SE','FEES LAGEGI','r'),(p[4]-g,'NO. 2','15G, 15H GAYE','FORM 121','b'),(p[6]-g,'NO. 3','HRA MEIN','RISHTA LIKHO','y'),(p[8]-g,'NO. 4','AIS KI JAGAH','FORM 168','g'),(p[9]-g,'SAME','LAST DATE','31 JULY','b'),(p[10]-g,'SAWAAL','KHUD BHARTE HO','YA CA SE?','y')]]
HOOKH={'M': ('ITR BHARTE HO?', '4 CHEEZEIN BADLI', 'r'), 'A': ('ITR MEIN GALTI?', 'AB BHI THEEK HOGI', 'g')}
HS={'M': [('jj4BH', 0), ('jjPuH', 1)], 'A': [('jjGaH', 0), ('jjFeH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',137),('A',137))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[4]],p[3],p[10])]
