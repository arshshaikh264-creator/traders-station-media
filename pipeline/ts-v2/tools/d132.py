import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx132 import T,K
TITLE='Highway papers'; LABEL='HIGHWAY CHECK'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo132/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel132/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==14,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jeNha jeThe jePar jeMan jeGaz jeAkh jeDo jeGal jeMua jeTim jeVak jeSha jeCom'.split())+[['follow',p[13],None]]]
B=[[(0,'KAAGAZ 1','NHAI KI LIST','BALANCE FOR AWARD','b'),(p[2]-g,'KAAGAZ 2','PARIVESH','ENVIRONMENT MANZOORI','g'),(p[4]-g,'KAAGAZ 3','SARKARI','GAZETTE','y'),(p[5]-g,'KAAGAZ 4','2 LOCAL','AKHBAAR','b'),(p[7]-g,'SAAVDHAAN','YE EK GALTI','MAT KARNA','r'),(p[10]-g,'CHECK','PLOT KE PAPERS','VAKEEL KO DIKHAO','g'),(p[11]-g,'SAWAAL','TUMHARE SHAHAR','KE PAAS?','y')]]
HOOKH={'M': ('HIGHWAY KAHAN BANEGA?', '4 KAAGAZ BATAATE HAIN', 'y'), 'A': ('PLOT LENE SE PEHLE', '4 KAAGAZ DEKHO', 'r')}
HS={'M': [('je4H', 0), ('jeFrH', 1)], 'A': [('jePlH', 0), ('jeGaH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',132),('A',132))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[2],p[4]],p[7],p[11])]
