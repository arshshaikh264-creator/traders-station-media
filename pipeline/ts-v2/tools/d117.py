import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
from tx117 import T,K
TITLE='Nifty gap and January'; LABEL='NIFTY GAP'; VS=('MA','B')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo117/words_cut.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel117/audio/body.wav',T['body']); b=mk('bodyB','reel1172/audio/bodyB.wav',T['bodyB'])
C=[a.caps,b.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,n,t0]
p,q=[[t for t,_ in s.caps] for s in (a,b)]; assert len(p)==17 and len(q)==17,(len(p),len(q))
seq=lambda P,N:[v(n,.05 if i==0 else P[i],P[i+1]-g) for i,n in enumerate(N)]
E=[seq(p,'paKood paKhaa paAath paJDarr pa8L pa4M pa45 paPich paHoS paGine pa5K pa7Din pa1Saal paAlag paLagta paComG'.split())+[['follow',p[16],None]],
 seq(q,'pbSabzi pbT40 pbT60 pbBik pbGapK pbNif5 pbHar pbGin pb35 pb18 pb4G pb3Gal pbKal pbUdh pbStop pbDost'.split())+[['follow',q[16],None]]]
B=[[(0,'GAP KAISE BANA?','NIFTY KOODA,','JAGAH KHAALI','y'),(p[2]-g,'AB KITNA DOOR?','GAP ABHI BHI','800 POINT DOOR','r'),(p[3]-g,'JANUARY KA RECORD','10 MEIN SE 8','JANUARY LAAL','r'),(p[5]-g,'POORA SACH','4 BAAR GIRA','1% SE BHI KAM','g'),(p[6]-g,'GAP BHARNA HO TOH','NIFTY KO CHAHIYE','4.5% GIRAAWAT','r'),(p[9]-g,'HUMNE GINA','BADE GAP','5 KE 5 BHARE','g'),(p[11]-g,'PAR KITNE DIN MEIN?','7 DIN SE','1 SAAL TAK','y'),(p[14]-g,'SAWAAL','YE GAP','KAB BHAREGA?','b')],
 [(0,'RAJU KI DUKAAN','TAMATAR ₹40,','SUBAH ₹60','y'),(q[3]-g,'GAP KYA HOTA HAI?','BEECH MEIN','KUCH NAHI BIKA','y'),(q[5]-g,'NIFTY KA GAP','5 NOVEMBER KO','YAHI HUA','b'),(q[6]-g,'KYA HAR GAP BHARTA HAI?','2 SAAL KE','38 GAP GINE','g'),(q[9]-g,'PAR KITNI JALDI?','5 DIN MEIN','SIRF 18 BHARE','r'),(q[11]-g,'GAP DEKHKAR','YE 3 GALTIYAAN','MAT KARNA','r'),(q[15]-g,'KISKO BHEJOGE?','HAR GAP PAR','DAAV WALA DOST','y')]]
HOOKH={'M':('NIFTY GIR RAHA HAI','336 POINT GAP','r'),'A':('JANUARY KA DARR','AADHA SACH!','r'),'B':('NIFTY KE CHART MEIN','KHAALI JAGAH!','y')}
HS={'A':[('paDarrH',0),('paAadha',1),('paPooraG',2)],'B':[('pbKhali',0),('pbSecon',1),('pbNazar',2)]}; HS['M']=[('pbKhali',0),('paKhaa',1),('pbHar',2),('paAadha',3)]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H={k:mk('hook'+k,f'reel{n}/audio/hook{k}.wav',K['hook'+k]) for k,n in (('M',117),('A',117),('B',1172))}
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MAB'}
HOOKE={k:[v(n,-.6 if i==0 else F(H[k],j),None if i+1==len(HS[k]) else F(H[k],HS[k][i+1][1])-g) for i,(n,j) in enumerate(HS[k])] for k in 'MAB'}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+[e[3],e[1] if e[1]<0 else round(e[1],2)] for e in L] for x,L in HOOKE.items()}
RY=[([p[2],p[9]],p[6],p[14]),([q[5],q[8]],q[8],q[14])]
