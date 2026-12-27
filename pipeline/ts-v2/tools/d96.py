import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='Chhote traders ki community (photo + video)'; LABEL='COMMUNITY'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel96/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel96/audio/body.wav',["Ek aisa *GROUP*","jahan hum apni *TRADING JOURNEY*","share karein","Ek doosre ke *KAAM* ko","*LIKE* aur *COMMENT* karein","aur ek doosre ko","*SACHCHA FEEDBACK* dein","Na koi *JALAN*","na koi *COMPETITION*","na koi *EGO*","Bas ek doosre ko","*AAGE BADHANE* ki soch","Kyunki *AKELE* grow karna","*MUSHKIL* hai","Lekin jab *HAZAARON TRADERS*","ek saath aate hain","toh *SEEKHNE* ke mauke","*BADH* jaate hain!","Aur sabse *ACHHI BAAT?*","Hum sirf *HIMMAT* nahi denge","*SAATH MILKAR*","apni *GALTIYAN* pakdenge","aur *RISK* sambhalna seekhenge","Yahan koi *TIP NAHI*","koi *PROFIT* ki","*GUARANTEE NAHI*","Agar tum bhi is community ka","*HISSA* banna chahte ho","toh *TRADERS STATION* ko follow karo","aur comment mein *JOIN* likho","Hum tumhe *JOINING LINK*","bhej denge","Chalo, is baar *AKELE NAHI*","*SAATH MILKAR* grow karte hain!"])
S1=mk('bodyB','reel962/audio/body.wav',["Maan lo, dono se","*EK HI GALTI* hui","*STOP LOSS* nahi lagaya","*AKELE* wale ne kya kiya?","*MARKET* ko dosh diya","Phir ek *TIP* dhoondhi","Aur wahi galti, *DOBARA!*","*GROUP* wale ne","apna *TRADE SHARE* kiya","Kisi ne poocha","bhai, tumhara","*STOP LOSS* kahan tha?","Bas *EK SAWAAL*","Aur agle trade mein","*PEHLE* stop loss laga","Farak *DIMAAG* ka nahi tha","farak *FEEDBACK* ka tha!","Par ek *SACH* bhi sun lo","Group *PROFIT* ki","*GUARANTEE NAHI* deta","*TRADE* tumhara","*FAISLA* tumhara","*RISK* bhi tumhara","Group bas *AAINA* dikhata hai","*CHHOTE TRADERS* ki","community mein aana hai?","Comment mein *JOIN* likho","aur *TRADERS STATION* ko follow karo!"])
S2=mk('bodyC','reel963/audio/body.wav',["*PEHLI*","*BUY* karo, *SELL* karo wali tips","Group *SEEKHNE* ke liye hota hai","*COPY* karne ke liye nahi","*DOOSRI*","Sirf *PROFIT* ka dikhava","*LOSS* wala trade","kaun dikhayega?","*TEESRI*","Naye trader ka *MAZAAK*","*SAWAAL* poochna galti nahi hai","*CHAUTHI*","*UDHAAR* lekar trade karne ki salah","Ye toh sabse *KHATARNAAK* hai!","Aur *PAANCHVI*","Jaldi *PAISA DOUBLE*","karne ka sapna","Toh hona *KYA* chahiye?","Apna *JOURNAL*","khule *SAWAAL*","aur *SACHCHA FEEDBACK*","Bas itna hi *KAAFI* hai","Tumhare hisaab se","*CHHATHI* cheez kya honi chahiye?","Aur aisi *COMMUNITY* mein aana hai?","Comment mein *JOIN* likho","aur *TRADERS STATION* ko follow karo!"])
H=dict(M=mk('hookM','reel96/audio/hookM.wav',["Kyun na hum sabhi","*CHHOTE TRADERS* milkar","ek aisi *COMMUNITY* banayein","jahan *HAZAARON TRADERS*","ek doosre ko *SUPPORT* karein!"]),
 A=mk('hookA','reel96/audio/hookA.wav',["Trading mein *LOSS* hota hai","toh hum kisi ko","*BATATE NAHI...*","aur wahi *GALTI*","chupchaap *REPEAT* hoti rehti hai"]),
 B=mk('hookB','reel962/audio/hookB.wav',["*DO* naye trader","Ek *AKELA* seekhta hai","doosra *GROUP* mein","chhah mahine baad >> *6 MAHINE* baad","*FARAK* kahan aata hai?"]),
 C=mk('hookC','reel963/audio/hookC.wav',["Achhi *TRADING COMMUNITY* mein","ye paanch cheezein >> ye *5 CHEEZEIN*","*KABHI NAHI* honi chahiye","Tumhare group mein","*KITNI* hain?"]))
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
C=[S0.caps,S1.caps,S2.caps]; g=.05
a,b,c=[[x[0] for x in s.caps]+[999] for s in (S0,S1,S2)]; m,q,r,z=[[x[0] for x in H[k].caps] for k in 'MABC']
P=lambda t0,t1,s,y=1130,z_=60,c='g',X=540:['pill',t0,None if t1 is None else t1-g,s,X,y,z_,c]
ST=lambda t0,t1,s,y=1130,z_=76,c='r':['stamp',t0,None if t1 is None else t1-g,s,540,y,z_,c]
BU=lambda t0,t1,s,X,y,c='w':['bub',t0,None if t1 is None else t1-g,s,X,y,c]
RP=lambda t0,t1,n,X,y,h:['refp',t0,None if t1 is None else t1-g,n,X,y,h]
j=lambda S,ph:S(ph)
num=lambda t0,t1,n,s:[['badge',t0,t1-g,n,150,1130],['pill',t0+.35,t1-g,s,610,1130,54,'r']]
E=[[
 P(a[1],a[3],'📒 TRADING JOURNEY'),RP(j(S0,'Like aur'),a[5],'r_heart',270,1120,200),RP(j(S0,'comment karein'),a[5],'r_chat',540,1120,200),RP(j(S0,'comment karein')+.25,a[5],'r_star',810,1120,200),
 BU(a[5],a[7],'Bhai, entry jaldi thi',330,1050),BU(a[6]+.3,a[7],'Sahi pakda!',770,1175,'g'),
 ['clist',a[7],a[10]-g,'YAHAN NAHI',540,820,800,[['JALAN',0,a[7]+.35],['COMPETITION',0,a[8]+.35],['EGO',0,a[9]+.35]],'#B3121E'],
 P(a[11],a[12],'EK DOOSRE KO AAGE BADHAO',1140,50,'y'),ST(a[13],a[14],'MUSHKIL!',1150,84),
 P(j(S0,'hazaaron traders'),a[16],'HAZAARON TRADERS',1140,64),P(a[16],a[18],'SEEKHNE KE MAUKE ↑',1140,60,'y'),
 P(a[21],a[22],'GALTI PAKDO',1140,66,'y'),P(a[22],a[23],'🛡️ RISK SAMBHALO',1140,62,'g'),
 ['clist',a[23],a[26]-g,'SAAF BAAT',540,860,840,[['TIP',0,a[23]+.4],['PROFIT KI GUARANTEE',0,a[24]+.4]],'#B3121E'],
 P(a[28],a[29],'+ FOLLOW',1140,70,'g'),RP(a[29],a[30],'r_cbar',540,860,140),ST(j(S0,'join likho'),a[30],'JOIN',1110,150,'y'),
 RP(a[30],a[32],'r_plane',540,880,260),P(a[30]+.4,a[32],'JOINING LINK',1140,64),
 ['follow',a[32],None]],[
 P(b[1],b[2],'EK HI GALTI',1140,70,'r'),['tchart',b[2],b[3]-g,'loss',b[2]],BU(b[4],b[5],'Market hi kharaab hai!',400,1130),BU(b[5],b[6],'Koi tip hai kya?',360,1130),ST(j(S1,'Dobara'),b[7],'DOBARA!',1140,92),
 BU(b[8],b[9],'Mera trade dekho',360,1130,'g'),BU(b[10],b[12],'Bhai, tumhara stop loss',420,1050),BU(b[11],b[12],'kahan tha?',300,1165),
 P(b[12],b[13],'BAS 1 SAWAAL',1140,72,'y'),['tchart',b[13],b[15]-g,'sl',b[13]],
 P(b[15],b[16],'DIMAAG KA FARAK ✕',1140,58,'r'),ST(b[16],b[17],'FEEDBACK!',1140,92,'g'),
 ['clist',b[18],b[20]-g,'GROUP MEIN NAHI MILTA',540,900,860,[['PROFIT KI GUARANTEE',0,b[19]]],'#B3121E'],
 ['rows',b[20],b[23]-g,850,[['📈','TRADE','TUMHARA','g',b[20]],['🤔','FAISLA','TUMHARA','y',b[21]],['⚠️','RISK','TUMHARA','r',b[22]]],135],
 P(b[23]+.3,b[24],'APNI GALTI DIKHEGI',1140,58,'y'),P(b[25],b[26],'AANA HAI?',1140,72,'y'),
 RP(b[26],b[27],'r_cbar',540,860,140),ST(j(S1,'join likho'),b[27],'JOIN',1110,150,'y'),['follow',b[27],None]],[
 *num(c[0],c[2],'1','BUY / SELL TIPS'),P(c[2],c[3],'SEEKHNA ✓',1140,68,'g'),ST(c[3],c[4],'COPY NAHI',1140,80),
 *num(c[4],c[6],'2','SIRF PROFIT'),P(c[6],c[8],'LOSS KAUN DIKHAYEGA?',1140,54,'y'),
 *num(c[8],c[10],'3','NAYE KA MAZAAK'),P(c[10],c[11],'SAWAAL POOCHO ✓',1140,60,'g'),
 *num(c[11],c[13],'4','UDHAAR SE TRADE'),ST(j(S2,'Khatarnaak'),c[14],'KHATARNAAK!',1140,84),
 *num(c[14],c[17],'5','PAISA DOUBLE?'),
 ['clist',c[17],c[21]-g,'BAS YE 3 CHAHIYE',540,800,840,[['APNA JOURNAL',1,c[18]],['KHULE SAWAAL',1,c[19]],['SACHCHA FEEDBACK',1,c[20]]]],
 P(c[21],c[22],'BAS ITNA!',1140,72,'g'),ST(c[23]+.1,c[24],'6?',1110,170,'y'),P(c[24]+.4,c[25],'AANA HAI?',1140,72,'g'),
 RP(c[25],c[26],'r_cbar',540,860,140),ST(j(S2,'join likho'),c[26],'JOIN',1110,150,'y'),['follow',c[26],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.02,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
B=[[(0,'GROUP','CHHOTE TRADERS KA','APNA GROUP','g'),(a[3]-g,'SUPPORT','EK DOOSRE KO','FEEDBACK DO','y'),(a[7]-g,'NIYAM','YAHAN NAHI CHALEGA','JALAN AUR EGO','r'),(a[10]-g,'SOCH','EK DOOSRE KO','AAGE BADHAO','g'),(a[12]-g,'AKELE','AKELE GROW KARNA','MUSHKIL HAI','r'),(a[14]-g,'SAATH','HAZAARON TRADERS','EK SAATH','g'),(a[18]-g,'SEEKHO','SAATH MILKAR','GALTI PAKDO','y'),(a[23]-g,'SACH','YAHAN MILEGI?','KOI TIP NAHI','r'),(a[26]-g,'JOIN KARO','HISSA BANNA HAI?','COMMENT: JOIN','g'),(a[32]-g,'CHALO','IS BAAR','AKELE NAHI','g')],
 [(0,'GALTI','DONO TRADER KI','1 HI GALTI','r'),(b[3]-g,'AKELA','AKELE WALE NE','MARKET KO DOSH','r'),(b[7]-g,'GROUP','GROUP WALE NE','TRADE SHARE KIYA','g'),(b[12]-g,'SAWAAL','AGLE TRADE MEIN','PEHLE STOP LOSS','y'),(b[15]-g,'FARAK','DIMAAG KA NAHI','FEEDBACK KA','g'),(b[17]-g,'SACH','EK SACH BHI','GUARANTEE NAHI','r'),(b[20]-g,'TUMHARA','TRADE AUR FAISLA','RISK TUMHARA','y'),(b[24]-g,'JOIN KARO','AANA HAI?','COMMENT: JOIN','g')],
 [(0,'PEHLI','YE NAHI HONA CHAHIYE','BUY / SELL TIPS','r'),(c[4]-g,'DOOSRI','YE NAHI HONA CHAHIYE','SIRF PROFIT','r'),(c[8]-g,'TEESRI','YE NAHI HONA CHAHIYE','MAZAAK UDAANA','r'),(c[11]-g,'CHAUTHI','YE NAHI HONA CHAHIYE','UDHAAR KI SALAH','r'),(c[14]-g,'PAANCHVI','YE NAHI HONA CHAHIYE','PAISA DOUBLE','r'),(c[17]-g,'ACHHA GROUP','TOH KYA CHAHIYE?','BAS YE 3','g'),(c[22]-g,'BATAO','TUMHARE HISAAB SE','CHHATHI CHEEZ?','y'),(c[24]-g,'JOIN KARO','AANA HAI?','COMMENT: JOIN','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
HOOKH={'M':('CHHOTE TRADERS KI','EK COMMUNITY?','g'),'A':('LOSS HUA?','KISI KO BATAYA?','r'),'B':('2 NAYE TRADER','FARAK KAHAN?','y'),'C':('TRADING GROUP MEIN','YE 5 NAHI!','r')}
HOOKE={'M':[P(m[2],m[3],'EK COMMUNITY 🤝',1140,64,'y'),P(m[4],None,'SUPPORT',1140,84,'g')],
 'A':[ST(-.6,q[1],'LOSS',1130,110),P(q[2],q[3],'CHUP...',1140,76,'y'),ST(q[4],None,'REPEAT',1140,100)],
 'B':[P(r[1],r[2],'AKELA',1140,84,'r'),P(r[2],r[3],'GROUP',1140,84,'g'),['num',r[3],r[4]-g,'6 MAHINE',540,1160,130,'y'],P(r[4],None,'AKELA  VS  GROUP',1140,62,'y')],
 'C':[['num',z[1],z[2]-g,'5',540,1130,360,'y'],ST(z[2],z[3],'KABHI NAHI',1140,92),P(z[3],None,'TUMHARE GROUP MEIN KITNI?',1140,48,'y')]}
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(max(.05,e[1]),2),None if e[2] is None else round(e[2],2)]+e[3:] for e in x] for k,x in HOOKE.items()}
RY=[([a[7],a[18]],a[14],a[23]),([b[7],b[15]],b[16],b[17]),([c[4],c[14]],c[17],c[21])]
# ---- full-screen pictures and clips behind the page's own layout: [time, name, down-shift, flip, extra dark, clip start]
D={'crowd':40,'trio':150,'duo':130,'couple':250,'sad':0,'write':390,'bulb':-40,'win':160,'callf':0,'texts':380,'dark':240,'loss':340,'studs':400,'phone2':480,'stress':350,'girls':330,'hands':0,'v:fr2':330,'v:fr3':330,'v:lamp':130,'v:lap':330,'v:hands':0,'v:five':200,'v:sun':250,'v:red':0,'v:alone':150,'v:solo':100}
NF={'loss','win','v:lap','v:red'}
def bg(t,n,dk=0): return [round(t,2),n if n[1]==':' else 'p_'+n,D[n],0 if n in NF else 1,dk]
BGB=[[bg(0,'studs'),bg(a[1],'duo'),bg(a[3],'v:fr2'),bg(a[5],'couple'),bg(a[7],'stress',.5),bg(a[10],'v:five'),bg(a[12],'v:alone'),bg(a[14],'v:sun'),bg(a[16],'write'),bg(a[18],'bulb'),bg(a[19],'v:fr3'),bg(a[20],'v:hands'),bg(a[21],'v:lamp'),bg(a[22],'v:red'),bg(a[23],'win',.5),bg(a[26],'crowd'),bg(a[28],'callf'),bg(a[29],'crowd',.6),bg(a[30],'texts',.35),bg(a[32],'trio',.62)],
 [bg(0,'loss'),bg(b[2],'v:red',.5),bg(b[3],'v:solo'),bg(b[4],'stress'),bg(b[5],'phone2'),bg(b[6],'loss'),bg(b[7],'duo'),bg(b[9],'v:fr2'),bg(b[12],'bulb'),bg(b[13],'v:lap',.6),bg(b[15],'write'),bg(b[16],'v:hands'),bg(b[17],'dark'),bg(b[18],'win',.45),bg(b[20],'v:lamp',.5),bg(b[23],'couple'),bg(b[24],'crowd'),bg(b[26],'crowd',.6),bg(b[27],'trio',.62)],
 [bg(0,'v:fr3'),bg(c[2],'write'),bg(c[3],'phone2'),bg(c[4],'win'),bg(c[6],'loss'),bg(c[8],'girls'),bg(c[10],'studs'),bg(c[11],'stress'),bg(c[13],'v:red'),bg(c[14],'bulb'),bg(c[17],'v:lamp',.55),bg(c[21],'v:hands'),bg(c[22],'texts'),bg(c[24],'trio'),bg(c[25],'crowd',.6),bg(c[26],'crowd',.62)]]
BGH={'M':[bg(-1,'v:lap'),bg(m[2],'trio'),bg(m[3],'crowd'),bg(m[4],'v:hands')],'A':[bg(-1,'loss'),bg(q[1],'dark'),bg(q[3],'v:alone'),bg(q[4],'stress')],'B':[bg(-1,'v:lap'),bg(r[1],'v:solo'),bg(r[2],'studs'),bg(r[3],'bulb'),bg(r[4],'couple')],'C':[bg(-1,'crowd'),bg(z[1],'v:red'),bg(z[2],'dark'),bg(z[3],'phone2')]}
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
