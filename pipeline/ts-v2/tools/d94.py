import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='Fraud ka paisa wapas, RBI ka niyam'; LABEL='BANKING'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel94/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel94/audio/body.wav',["*MAAN LO,* galti se","aapne kisi fraud wale ko","*OTP* bata diya","Aur account se","bees hazaar gaayab >> *₹20,000* gaayab!","Tab bhi","satrah hazaar tak >> *₹17,000* tak","*WAPAS* mil sakte hain!","*KAISE?*","Ek janwari do hazaar sattaais se >> *1 JANUARY 2027* se","RBI ka *NAYA NIYAM*","lagu hoga","Fraud pachaas hazaar tak ka ho >> Fraud *₹50,000* tak ka ho","toh nuksaan ka pachaasi percent >> toh nuksaan ka *85%*","ya pachchees hazaar >> ya *₹25,000*","jo bhi *KAM* ho","mil sakta hai","Lekin *DO SHARTEIN* hain!","Pehli >> *PEHLI*","*PAANCH DIN* ke andar >> *5 DIN* ke andar","*BANK* ko bhi batao","aur unnees tees par bhi >> aur *1930* par bhi","*DONO JAGAH!*","Doosri >> *DOOSRI*","Ye fayda poori zindagi mein","sirf *EK BAAR* milega!","Aur bank pehle","*JAANCH* karega","Isiliye *OTP*","kisi ko *MAT DO*","Aur ye reel","*MUMMY PAPA* ko","abhi *BHEJO!*","Aur *FOLLOW* kar lo"])
S1=mk('bodyB','reel942/audio/body.wav',["Niyam *SIMPLE* hai","Nuksaan ka pachaasi percent >> Nuksaan ka *85%*","ya pachchees hazaar >> ya *₹25,000*","jo bhi *KAM* ho","Das hazaar gaye? >> *₹10,000* gaye?","Aath hazaar paanch sau tak >> *₹8,500* tak","Bees hazaar gaye? >> *₹20,000* gaye?","Satrah hazaar tak >> *₹17,000* tak","Aur chaalees hazaar gaye? >> Aur *₹40,000* gaye?","Pachaasi percent banta hai >> *85%* banta hai","chauntees hazaar >> *₹34,000*","Par milega","zyada se zyada","pachchees hazaar! >> *₹25,000!*","Aur saath hazaar gaye? >> Aur *₹60,000* gaye?","Is scheme mein","*KUCHH NAHI!*","Kyunki *LIMIT*","pachaas hazaar ki hai >> *₹50,000* ki hai","Aur *DHYAAN DO*","Ek janwari do hazaar sattaais se >> *1 JANUARY 2027* se","hone wale fraud par hi","Zindagi mein","sirf *EK BAAR*","Aur bank ki *JAANCH* ke baad","Ye hisaab *SAVE* kar lo!","Aur *FOLLOW* kar lo"])
S2=mk('bodyC','reel943/audio/body.wav',["*PAISA* kat-te hi","ye paanch kaam karo >> ye *5 KAAM* karo","Ek >> *EK*","*BANK* ko call karo!","*CARD* aur *UPI*","band karwao","aur *COMPLAINT NUMBER* lo","Do >> *DO*","Unnees tees par >> *1930* par","call karo!","Ye cyber fraud","*HELPLINE* hai","Teen >> *TEEN*","*SCREENSHOT,* message","*TRANSACTION ID*","sab *SAMBHAAL* kar rakho","Chaar >> *CHAAR*","Bank mein","*COMPENSATION* ke liye","apply karo","Paanch >> *PAANCH*","Bank ki *JAANCH* mein","saath do","Sab *SAHI* nikla","toh pachchees hazaar tak >> toh *₹25,000* tak","mil sakta hai!","*YAAD RAKHO*","bank aur unnees tees >> *BANK* aur *1930*","*DONO JAGAH*","bataana zaroori hai","Sirf *EK JAGAH* se","kaam nahi chalega!","Ye niyam","ek janwari do hazaar sattaais >> *1 JANUARY 2027*","se hai","Kya aapke saath","kabhi *FRAUD* hua hai?","*COMMENT* karo!","Aur *FOLLOW* kar lo"])
C=[S0.caps,S1.caps,S2.caps]; a,b,c=S0,S1,S2; g=.05
v=lambda n,t0,t1,h=560,st=None,y=900: ['refp',t0,t1,'v_'+n,540,y,h,0,(t0 if st is None else st)]
o=lambda n,t0,t1,h=560,y=910: ['refp',t0,t1,n,540,y,h]
a1=a('Aur account'); a2=a('Tab bhi'); a3=a('Kaise'); a4=a('Fraud pachaas'); a5=a('toh nuksaan'); a6=a('Lekin do'); a7=a('Pehli'); a8=a('Bank ko bhi'); a9=a('aur unnees'); a10=a('Doosri'); a11=a('Aur bank pehle'); a12=a('Isiliye'); a13=a('Aur ye reel'); a14=a('Aur follow')
b1=b('Das hazaar'); b2=b('Aur chaalees'); b3=b('Par milega'); b4=b('Aur saath hazaar'); b5=b('Kyunki limit'); b6=b('Aur dhyaan'); b7=b('Zindagi mein'); b8=b('Aur bank ki'); b9=b('Ye hisaab'); b10=b('Aur follow')
c1=c('Ek Bank'); c2=c('Do Unnees'); c3=c('Teen'); c4=c('Chaar'); c5=c('Paanch Bank'); c6=c('Sab sahi'); c7=c('Yaad rakho'); c8=c('Sirf ek jagah'); c9=c('Ye niyam'); c10=c('Kya aapke'); c11=c('Comment karo'); c12=c('Aur follow')
E=[[
 v('call',.05,a('aapne kisi')-g),v('woman',a('aapne kisi'),a('OTP bata')-g),v('otp',a('OTP bata'),a1-g),
 v('debit',a1,a2-g),
 v('ring',a2,a3-g,560),
 ['num',a3,a('Ek janwari')-g,'KAISE?',540,900,190,'y'],
 v('rbi',a('Ek janwari'),a4-g,540),['pill',a('naya niyam'),a4-g,'1 JANUARY 2027 SE',540,1215,46,'y'],
 v('note',a4,a5-g,540,a4-3.4),['pill',a('tak ka ho'),a5-g,'NUKSAAN ₹50,000 TAK',540,1215,44,'g'],
 v('p85',a5,a6-g,600,a5),
 ['num',a6,a7-g,'2',540,930,420,'y'],
 v('five',a7,a8-g,560),
 v('report',a8,a9-g,600),v('c1930',a9,a('Dono jagah')-g,600,a9),v('both',a('Dono jagah'),a10-g,600),
 v('once',a10,a11-g,540,a10),
 v('note',a11,a12-g,540,a11-1.5),['stamp',a('jaanch karega'),a12-g,'BANK KI JAANCH',540,1205,58,'b'],
 v('otp',a12,a13-g,600),['stamp',a('mat do'),a13-g,'MAT DO!',540,1200,84,'r'],
 v('fam',a13,a14-g,540),['pill',a('abhi bhejo'),a14-g,'MUMMY PAPA KO BHEJO 📲',540,1215,46,'y'],['follow',a14,None]],[
 v('p85',.05,b1-g,600,-.6),
 ['rows',b1,b2-g,800,[['💸','₹10,000 GAYE','₹8,500 TAK','g',b('Aath hazaar')],['💸','₹20,000 GAYE','₹17,000 TAK','g',b('Satrah')]],160],
 ['lab',b2,b3-g,'₹40,000 KA 85%',540,760,62,'w'],['num',b('chauntees'),b3-g,'₹34,000',540,940,170,'y'],
 o('rfcalc',b3,b4-g,620,900),
 ['num',b4,b5-g,'₹60,000',540,850,180,'w'],['stamp',b('Kuchh nahi'),b5-g,'IS SCHEME MEIN ₹0',540,1090,72,'r'],
 v('note',b5,b6-g,560,b5-3.8),['pill',b('pachaas hazaar'),b6-g,'LIMIT ₹50,000',540,1215,50,'r'],
 ['emo',b6,b('Ek janwari')-g,'☝️',540,900,300],
 v('rbi',b('Ek janwari'),b7-g,540),['pill',b('hone wale'),b7-g,'1 JANUARY 2027 KE BAAD KE FRAUD',540,1215,38,'y'],
 v('once',b7,b8-g,540),
 v('note',b8,b9-g,540,b8-1.5),['stamp',b('jaanch ke'),b9-g,'BANK KI JAANCH',540,1205,58,'b'],
 ['rows',b9,b10-g,770,[['💸','₹10,000','₹8,500 TAK','g',b9],['💸','₹20,000','₹17,000 TAK','g',b9+.1],['💸','₹40,000','₹25,000 TAK','y',b9+.2]],145],['follow',b10,None]],[
 v('debit',.05,c('ye paanch')-g),['num',c('ye paanch'),c1-g,'5 KAAM',540,900,190,'y'],
 v('report',c1,c('Card aur')-g),['rows',c('Card aur'),c2-g,820,[['💳','CARD + UPI','BAND KARO','r',c('Card aur')],['🔢','COMPLAINT','NUMBER LO','g',c('complaint')]],160],
 v('c1930',c2,c3-g,600,c2-.4),
 ['clist',c3,c4-g,'SABOOT SAMBHAALO',540,720,860,[['SCREENSHOT',1,c('Screenshot')],['MESSAGE',1,c('message')],['TRANSACTION ID',1,c('Transaction')]]],
 ['emo',c4,c5-g,'📝',540,840,270],['pill',c('Compensation'),c5-g,'COMPENSATION KE LIYE APPLY',540,1090,33,'g'],
 v('note',c5,c6-g,540,c5-1.2),['stamp',c('jaanch mein'),c6-g,'JAANCH MEIN SAATH DO',540,1205,50,'b'],
 o('rfback',c6,c7-g,600,900),['pill',c('hazaar tak'),c7-g,'₹25,000 TAK',540,1215,54,'g'],
 v('both',c7,c8-g,600),
 ['clist',c8,c9-g,'DONO JAGAH BATAO',540,770,820,[['BANK',1,c8+.1],['1930 / CYBERCRIME.GOV.IN',1,c8+.35]]],
 v('rbi',c9,c10-g,540),['pill',c('ek janwari'),c10-g,'1 JANUARY 2027 SE',540,1215,46,'y'],
 v('woman',c10,c11-g,600),['pill',c11,c12-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',c12,None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
B=[[(0,'OTP','GALTI SE','OTP BATA DIYA?','r'),(a2-g,'WAPAS','₹20,000 GAYE','₹17,000 TAK WAPAS','g'),(a('Ek janwari')-g,'NIYAM','RBI KA','NAYA NIYAM','y'),(a4-g,'HISAAB','85% YA ₹25,000','JO BHI KAM HO','g'),(a6-g,'SHART','LEKIN','2 SHARTEIN','y'),(a7-g,'SHART 1','SHART 1','5 DIN, DONO JAGAH','b'),(a10-g,'SHART 2','SHART 2','ZINDAGI MEIN 1 BAAR','y'),(a12-g,'OTP','YAAD RAKHO','OTP MAT DO','r'),(a13-g,'SHARE','MUMMY PAPA KO','BHEJO','g')],
 [(0,'NIYAM','85% YA ₹25,000','JO BHI KAM HO','y'),(b1-g,'HISAAB','KITNE GAYE?','KITNE WAPAS?','g'),(b2-g,'₹40,000','₹40,000 GAYE?','MAX ₹25,000','y'),(b4-g,'LIMIT','₹60,000 GAYE?','IS SCHEME SE BAHAR','r'),(b6-g,'DHYAAN','DHYAAN DO','1 JANUARY 2027 SE','b'),(b7-g,'1 BAAR','ZINDAGI MEIN','SIRF 1 BAAR','y'),(b9-g,'SAVE','YE HISAAB','SAVE KAR LO','g')],
 [(0,'5 KAAM','PAISA KAT-TE HI','YE 5 KAAM','r'),(c1-g,'KAAM 1','KAAM 1','BANK KO CALL','y'),(c2-g,'KAAM 2','KAAM 2','1930','b'),(c3-g,'KAAM 3','KAAM 3','SABOOT RAKHO','g'),(c4-g,'KAAM 4','KAAM 4','APPLY KARO','y'),(c5-g,'KAAM 5','KAAM 5','JAANCH MEIN SAATH','b'),(c6-g,'KITNA','SAB SAHI NIKLA TOH','₹25,000 TAK','g'),(c7-g,'DONO','BANK + 1930','DONO ZAROORI','r'),(c9-g,'KAB SE','NIYAM KAB SE?','1 JANUARY 2027','y'),(c10-g,'BATAO','AAPKE SAATH','FRAUD HUA HAI?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel94/audio/hookM.wav',["Chhe Indian banks par >> *6 INDIAN BANKS* par","*CYBER ATTACK!*","Aur wo bhi","sirf gyaarah din mein! >> sirf *11 DIN* mein!","Aur ek bank se toh","baanve crore rupaye >> *₹92 CRORE* rupaye","*UDA LIYE!*"]),A=mk('hookA','reel94/audio/hookA.wav',["*RBI* ka ye niyam","zyadatar log","*JAANTE HI NAHI!*","Fraud mein gaya *PAISA*","*WAPAS* mil sakta hai!"]),B=mk('hookB','reel942/audio/hookB.wav',["Fraud mein","das hazaar gaye >> *₹10,000* gaye","Wapas *KITNE* milenge?","Aao, *HISAAB* dekhte hain!"]),C=mk('hookC','reel943/audio/hookC.wav',["Online *FRAUD* ho gaya?","Aapke paas sirf","paanch din hain! >> *5 DIN* hain!","Uske baad","RBI wala *FAYDA GAYA!*"]))
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('ATTACK + KOSHISH','6 BANKS, 11 DIN','r'),'A':('RBI KA NAYA NIYAM','FRAUD KA PAISA WAPAS?','g'),'B':('₹10,000 GAYE','WAPAS KITNE?','y'),'C':('FRAUD HO GAYA?','SIRF 5 DIN HAIN!','r')}
m,q,r,z=[H[k] for k in 'MABC']
HOOKE={'M':[v('alert',-.6,m('Aur ek bank')-g,620,0,930),v('crore',m('Aur ek bank'),None,460,m('Aur ek bank')-.1,920)],
 'A':[v('rbi',-.6,q('Fraud mein')-g,600,-.6,930),o('rfback',q('Fraud mein'),None,640,920)],
 'B':[v('debit',-.6,r('Wapas kitne')-g,600,-.6,930),o('rfcalc',r('Wapas kitne'),None,620,920)],
 'C':[v('debit',-.6,z('Aapke paas')-g,600,-.6,930),v('five',z('Aapke paas'),z('Uske baad')-g,600,None,930),o('rffive',z('Uske baad'),None,620,920)]}
HOOKE['B'][:1]=[['emo',-.6,r('Wapas kitne')-g,'💸',540,760,240],['num',-.6,r('Wapas kitne')-g,'₹10,000',540,1000,190,'r'],['stamp',r('gaye'),r('Wapas kitne')-g,'GAYE!',540,1180,80,'r']]
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in x] for k,x in HOOKE.items()}
RY=[([a2,a6],a('satrah'),a6),([b2,b4],b3,b4),([c2,c7],c6,c8)]
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
