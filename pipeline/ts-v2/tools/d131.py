import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx131 import T,K
TITLE='4 money habits'; LABEL='4 AADATEIN'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo131/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel131/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==13,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jdJeb jdBac jd20 jd6 jdHos jdSee jdRup jdDel jd365 jdDin jd4Q jdCom'.split())+[['follow',p[12],None]]]
B=[[(0,'NO. 4','AAKHIRI WAALI','JEB KAATTI HAI','r'),(p[1]-g,'AADAT 1','PEHLE BACHAT','PHIR KHARCH','g'),(p[3]-g,'AADAT 2','EMERGENCY FUND','6 MAHINE KA','b'),(p[5]-g,'AADAT 3','PAISE SE PEHLE','SEEKHO','y'),(p[7]-g,'AADAT 4','ROZ KI','10 MIN DELIVERY','r'),(p[9]-g,'HAL','HAFTE MEIN','BAS 2 DIN','g'),(p[10]-g,'SAWAAL','TUMHARI','KAUN SI?','b')]]
HOOKH={'M': ('2027 MEIN YE', '4 AADATEIN PAKDO', 'y'), 'A': ('ROZ KE ₹100', 'SAAL KE ₹36,000!', 'r')}
HS={'M': [('jd4H', 0), ('jdWaH', 1)], 'A': [('jd36H', 0), ('jd4H', 1)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',131),('A',131))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[3]],p[5],p[10])]
