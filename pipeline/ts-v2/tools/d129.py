import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx129 import T,K
TITLE='Five candles'; LABEL='5 CANDLE'; VS=('MA',)
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo129/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel129/audio/body.wav',T['body']); C=[a.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p=[t for t,_ in a.caps]; assert len(p)==14,len(p)
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'jbBod jbBul jbBea jbDoj jbHam jbHa2 jbSta jb102 jbZor jbKah jbAgl jbNay jbCom'.split())+[['follow',p[13],None]]]
B=[[(0,'SHURUAAT','CANDLE KE','2 HISSE','b'),(p[1]-g,'CANDLE 1','BULLISH MARUBOZU','BUYER KA ZOR','g'),(p[2]-g,'CANDLE 2','BEARISH MARUBOZU','SELLER KA ZOR','r'),(p[3]-g,'CANDLE 3','DOJI MATLAB','BARABARI','y'),(p[4]-g,'CANDLE 4','HAMMER','WAPSI KI KOSHISH','g'),(p[6]-g,'CANDLE 5','SHOOTING STAR','₹120 SE ₹102','r'),(p[8]-g,'DHOKHA','CANDLE GREEN','ZOR SELLER KA','r'),(p[9]-g,'YAAD RAKHO','RANG SE PEHLE','JAGAH DEKHO','y'),(p[11]-g,'SAWAAL','KAUN SI CANDLE','NAYI THI?','b')]]
HOOKH={'M':('GREEN = KHAREEDO?','RED = BECHO?','r'),'A':('5 CANDLE','CHART SAMAJH AAYEGA','y')}
HS={'M':[('jbGrH',0),('jb5H',1),('jb102H',2)],'A':[('jb5H',0),('jb102H',1),('jbGrH',2)]}
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',129),('A',129))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MA'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MA'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[3],p[7]],p[9],p[11])]
