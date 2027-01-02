import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx134 import T,K
TITLE='Monday ke 4 ishaare'; LABEL='MONDAY CHECK'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo134/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel134/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==14,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jgAak jgTel jgNin jgDab jgGif jgBat jgGua jgPre jgOpe jgBho jg15 jg4Q jgCom'.split())+[['follow',p[13],None]]]
B=[[(0,'4 ISHAARE','MONDAY KO','YE 4 DEKHO','y'),(p[1]-g,'ISHAARA 1','4:30 BAJE','KACHCHA TEL','r'),(p[4]-g,'ISHAARA 2','5:15 BAJE','GIFT NIFTY','b'),(p[7]-g,'ISHAARA 3','9:00 BAJE','PRE-OPEN','y'),(p[8]-g,'MARKET OPEN','9:15 BAJE','MARKET KHULA','g'),(p[9]-g,'ISHAARA 4','PEHLE 15 MINUTE','SIRF DEKHO','r'),(p[11]-g,'SAWAAL','TUM KAUN SA','DEKHTE HO?','b')]]
HOOKH={'M': ('MONDAY NIFTY GIREGA?', '4 GHANTE PEHLE ISHAARA', 'y'), 'A': ('SUBAH 4:30 BAJE', 'ALARM LAGA LO!', 'r')}
HS={'M': [('jg4H', 0), ('jgKaH', 1)], 'A': [('jgAlH', 0), ('jgNiH', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',134),('A',134))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[4]],p[6],p[11])]
