import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx130 import T,K
TITLE='DUKAAN KA SHARE'; LABEL='SHARE KYA HAI'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo130/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel130/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==14,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jcOpn jcBnk jcBis jcSol jcChi jcSha jcPla jcChl jc400 jcPet jcAsl jcGal jcCom'.split())+[['follow',p[13],None]]]
B=[[(0,'KAHANI','RAJU BHAIYA KO','₹1,000 CHAHIYE','y'),(p[2]-g,'HISSE','DUKAAN KE','20 HISSE','g'),(p[4]-g,'MAALIK','CHINTU BANA','CHHOTA MAALIK','b'),(p[7]-g,'BHAAV UPAR','EK HISSA','₹200 KA','g'),(p[9]-g,'BHAAV NEECHE','PHIR WAHI HISSA','₹50 KA','r'),(p[10]-g,'SEEKH','SHARE MATLAB','ASLI DUKAAN','y'),(p[11]-g,'SAWAAL','TUM KISKA','HISSA LOGE?','b')]]
HOOKH={'M': ('10 SAAL KA BACHCHA', '₹200 MEIN MAALIK!', 'y'), 'A': ('PANI PURI WAALE NE', 'SHARE SAMJHA DIYA', 'g')}
HS={'M': [('jcHiH', 0), ('jcKhH', 1)], 'A': [('jcShH', 0), ('jcBaH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',130),('A',130))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[7]],p[9],p[11])]
