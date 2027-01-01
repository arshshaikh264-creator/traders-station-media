import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx128 import T,K
TITLE='Chintu and the shoe'; LABEL='JOOTE SE TRADING'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo128/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel128/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==14,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jaChi jaBuy jaKha jaSel jaDem jaGen jaDo jaGir jaBac jaJag jaKit jaSac jaCom'.split())+[['follow',p[13],None]]]
B=[[(0,'PEHLA SAUDA','CHINTU NE LIYA','₹1,000 KA JOOTA','b'),(p[2]-g,'PEHLA SAUDA','MAANG BADHI','₹1,500 MEIN BECHA','g'),(p[5]-g,'JEET KE BAAD','CHINTU KO LAGA','MAIN GENIUS!','y'),(p[6]-g,'DOOSRA SAUDA','SAARA PAISA','2 JOOTON MEIN','b'),(p[7]-g,'DOOSRA SAUDA','BHAAV GIRA','₹500 GAYE','r'),(p[9]-g,'ASLI GALTI','SAARA PAISA','EK HI JAGAH','r'),(p[10]-g,'YAAD RAKHO','PEHLE SOCHO','KITNA JAAYEGA?','y'),(p[11]-g,'SAWAAL','JEET KE BAAD','ZYADA LAGAYA?','b')]]
HOOKH={'M':('10 SAAL KA BACHCHA','1 JOOTE SE TRADING!','y'),'A':('₹1,000 KA JOOTA','₹1,500 MEIN BIKA!','g')}
HS={'M':[('ja10H',0),('ja15H',1),('jaGH',2)],'A':[('ja15H',0),('ja5H',1),('jaGH',2)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',128),('A',128))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[3],p[8]],p[10],p[11])]
