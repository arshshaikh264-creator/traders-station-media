import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx138 import T,K
TITLE='Trading ya investing'; LABEL='KACHHUA YA KHARGOSH'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo138/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel138/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==13,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jkKha jkKac jkChK jkSab jkSeb jk91 jkGha jkBur jkBin jkPeh jkKau jkCom'.split())+[['follow',p[12],None]]]
B=[[(0,'KHARGOSH','TRADER','FATAFAT','r'),(p[1]-g,'KACHHUA','INVESTOR','AARAAM SE','g'),(p[2]-g,'ZAROORAT','KISKO KYA','CHAHIYE?','y'),(p[4]-g,'SEBI','F&O KARNE WAALE','91% HAARE','r'),(p[7]-g,'MATLAB','TRADING BURI NAHI','PEHLE SEEKHO','g'),(p[9]-g,'TAREEKA','PEHLE','KACHHUA BANO','b'),(p[10]-g,'SAWAAL','TUM','KAUN HO?','y')]]
HOOKH={'M': ('TRADING YA INVESTING?', '91 KHARGOSH HAARE', 'r'), 'A': ('F&O MEIN 100 MEIN SE', '91 LOG HAARE!', 'r')}
HS={'M': [('jkTrH', 0), ('jk91H', 1)], 'A': [('jkFoH', 0), ('jkSeH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',138),('A',138))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[0],p[5]],p[6],p[10])]
