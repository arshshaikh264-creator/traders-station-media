import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='Gold lene ke 4 tareeke'; LABEL='SONA: 4 TAREEKE'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel91/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel91/audio/body.wav',["Invest karne ke","chaar tareeke hain >> *4 TAREEKE* hain","aur har ek ka","*KHARCHA ALAG* hai!","Tareeka ek >> *TAREEKA 1*","*GEHNE*","Isme lagti hai *BANWAI*","yaani *MAKING CHARGES*","aur upar se","teen percent GST >> *3% GST*","Aur *BECHTE SAMAY?*","Banwai ka paisa","aksar *WAAPAS NAHI* milta!","*CHORI* ka darr alag","*LOCKER* ka kharcha alag","Tareeka do >> *TAREEKA 2*","*DIGITAL GOLD*","App kholo","aur *CHHOTI RAKAM* se bhi shuru","Par *DHYAAN DO*","*SEBI* ne khud kaha hai","digital gold uske","*NIYAMON KE BAHAR* hai","Kuch *GADBAD* hui","toh SEBI waali suraksha","yahan *NAHI MILEGI*","Tareeka teen >> *TAREEKA 3*","*GOLD ETF*","Na *BANWAI*","na sone par *GST*","aur ye *SEBI* ke","niyamon ke *ANDAR* hai","Par *DEMAT ACCOUNT* chahiye","aur thodi *SAALANA FEES*","lagti hai","Tareeka chaar >> *TAREEKA 4*","*GOLD MUTUAL FUND*","Demat *NAHI* chahiye","aur *SIP* bhi ho sakti hai","Par fees thodi","aur *ZYADA*","Aur sarkar wala","*GOLD BOND?*","February do hazaar chaubis >> *FEBRUARY 2024*","ke baad *NAYA ISSUE*","nahi aaya","Ek baat *YAAD* rakhna","sone ka daam","*GIRTA BHI* hai","Ab *BATAO*","aapke ghar mein sona","kis *ROOP* mein hai?","*COMMENT* karo","aur *FOLLOW* kar lo!"])
S1=mk('bodyB','reel912/audio/body.wav',["Sone ka daam","ek lakh >> *₹1 LAKH*","Us par *BANWAI*","maan lo","das percent >> *10%*","yaani das hazaar >> yaani *₹10,000*","Phir *GST*","kareeb teen hazaar >> kareeb *₹3,000*","Total, kareeb","ek lakh terah hazaar! >> *₹1,13,000!*","Aur *KAL HI*","bechne gaye toh?","Dukandaar *SONE KA DAAM*","dekhega","banwai ka *NAHI*","Yaani sona","kareeb terah percent >> kareeb *13%*","badhe","tab jaakar aap","*BARABAR* par aaoge","Ab yahi ek lakh >> Ab yahi *₹1 LAKH*","*GOLD ETF* mein lagaao","Banwai, zero >> Banwai, *ZERO*","Sone par GST, zero >> Sone par GST, *ZERO*","Bas *BROKERAGE*","aur thodi *SAALANA FEES*","Toh kya","*GEHNE* mat lo?","Arre *NAHI!*","*PEHANNE* ke liye","gehne *BADHIYA* hain","Par sirf *INVEST* karna hai","toh pehle *KHARCHA JODO*","Aur daam toh","dono mein *UPAR NEECHE* hoga","Ye reel *USE* bhejo","jo is *SHAADI* ke season mein","*SONA* lene wala hai!"])
S2=mk('bodyC','reel913/audio/body.wav',["Sawaal ek >> *SAWAAL 1*","*PEHANNA* hai","ya sirf","*PAISA LAGANA* hai?","Pehanna hai","toh *GEHNE*","Par *HALLMARK*","aur *BANWAI* ka kharcha","pehle *POOCHO*","Sirf paisa lagana hai","toh sawaal do >> toh *SAWAAL 2*","Aapke paas","*DEMAT ACCOUNT* hai?","*HAI*, toh","*GOLD ETF* ka raasta","khula hai","*NAHI* hai, toh","*GOLD MUTUAL FUND* mein","bina demat ke","*SIP* bhi ho sakti hai","Sawaal teen >> *SAWAAL 3*","sabse *ZAROORI*","*NAZAR* kaun rakh raha hai?","ETF aur mutual fund par","*SEBI KE NIYAM* laagu hain","Par app wala","*DIGITAL GOLD?*","*SEBI* kehta hai","ye uske","*NIYAMON KE BAHAR* hai!","Aur ek *SACH*","sona *HAR SAAL*","nahi badhta","Poora paisa","*EK HI JAGAH* mat daalo","*SAVE* kar lo","sona lene se pehle","*KAAM* aayega!"])
C=[S0.caps,S1.caps,S2.caps]; a,b,c=S0,S1,S2; g=.05
v=lambda n,t0,t1,h,st=None,y=890: ['refp',t0,t1,'v_'+n,540,y,h,0,(t0 if st is None else st)+.15]
g1=a('Tareeka ek'); g2=a('Aur bechte'); g3=a('Tareeka do'); g4=a('Par dhyaan'); g5=a('Tareeka teen'); g6=a('Par demat'); g7=a('Tareeka chaar'); g8=a('Aur sarkar'); g9=a('Ek baat'); g10=a('Ab batao')
b1=b('Total kareeb'); b2=b('Aur kal'); b3=b('Yaani sona'); b4=b('Ab yahi'); b5=b('Toh kya'); b6=b('Par sirf'); b7=b('Aur daam'); b8=b('Ye reel')
c1=c('Sirf paisa lagana hai toh'); c2=c('Sawaal teen'); c3=c('Par app'); c4=c('Aur ek sach'); c5=c('Save kar')
E=[[
 v('cards',.05,g1-g,490),
 ['refp',g1,a('Isme lagti')-g,'g_bar',540,820,240],['pill',a('gehne'),a('Isme lagti')-g,'💍 GEHNE',540,1080,80,'y'],
 v('bill',a('Isme lagti'),g2-g,560,a('Isme lagti')-.35),
 v('kb',g2,a('Chori ka')-g,490,a('Banwai ka')-.3),v('risk',a('Chori ka'),g3-g,490,a('Chori ka')-.2),
 ['refp',g3,g4-g,'g_phone',360,890,540],['lab',a('App kholo'),g4-g,'APP KHOLO',780,800,48,'w'],['lab',a('chhoti rakam'),g4-g,'CHHOTI RAKAM',780,930,42,'g'],['lab',a('chhoti rakam')+.2,g4-g,'SE BHI SHURU',780,1000,42,'w'],
 ['refp',g4,a('Kuch gadbad')-g,'g_shield',540,850,430],['stamp',a('niyamon ke bahar'),a('Kuch gadbad')-g,'NIYAM KE BAHAR',540,1130,66,'r'],v('err',a('Kuch gadbad'),g5-g,490),
 v('etf',g5,a('Na banwai')-g,440),v('chk',a('Na banwai'),g6-g,520,a('Na banwai')-.1),
 ['rows',g6-.05,g7-g,840,[['📱','DEMAT ACCOUNT','CHAHIYE','y',a('demat account')],['💸','SAALANA FEES','THODI','b',a('thodi saalana')]],150],
 ['refp',g7,a('Demat nahi')-g,'g_mf',540,890,420],['rows',a('Demat nahi')-.05,a('Par fees')-g,840,[['📱','DEMAT','NAHI CHAHIYE','g',a('Demat nahi')],['🗓️','SIP','HO SAKTI HAI','g',a('SIP bhi')]],150],v('fee',a('Par fees'),g8-g,520),
 v('sgb',g8,g9-g,540,a('ke baad')-1.0),v('price',g9,g10-g,490,a('sone ka daam')-.5),
 v('cards',g10,a('Comment karo')-g,490),['pill',a('Comment karo'),a('aur follow')-g,'COMMENT KARO 👇',540,890,68,'y'],['follow',a('aur follow'),None]],[
 v('bill',.05,b1-g,560,b('Us par')-.75),
 ['num',b1,b2-g,'₹1,13,000',540,900,170,'r'],['lab',b1+.7,b2-g,'SONA SIRF ₹1,00,000 KA',540,1040,46,'w'],
 v('kb',b2,b3-g,500,b('banwai ka nahi')-1.25),
 ['num',b3+.2,b4-g,'+13%',540,870,210,'y'],['pill',b('barabar par'),b4-g,'TAB BARABAR',540,1070,66,'g'],
 v('etf',b4,b('Banwai zero')-g,440),['rows',b('Banwai zero')-.05,b('Bas brokerage')-g,840,[['💍','BANWAI','ZERO','g',b('Banwai zero')],['🧾','SONE PAR GST','ZERO','g',b('Sone par GST')]],150],['refp',b('Bas brokerage'),b5-g,'g_exp',540,890,450],
 ['refp',b5,b('Arre nahi')-g,'g_bar',540,820,230],['emo',b('Arre nahi'),b6-g,'💍',540,820,270],['pill',b('pehanne ke'),b6-g,'PEHANNE KE LIYE BADHIYA',540,1090,48,'g'],
 v('bill',b6,b7-g,560,b6-2.6),v('price',b7,b8-g,490,b7-.1),['pill',b8,b('jo is shaadi')-g,'USE BHEJO 📲',540,890,80,'y'],['follow',b('jo is shaadi'),None]],[
 ['rows',c('Pehanna hai')-.05,c('Pehanna hai toh')-g,840,[['💍','PEHANNA HAI?','YA','y',c('Pehanna hai')],['💰','SIRF PAISA','LAGANA HAI?','b',c('ya sirf')]],150],
 ['refp',c('Pehanna hai toh'),c('Par hallmark')-g,'g_bar',540,820,240],['pill',c('toh gehne'),c('Par hallmark')-g,'💍 GEHNE',540,1080,80,'y'],['clist',c('Par hallmark'),c1-g,'PEHLE POOCHO',540,760,860,[['HALLMARK',1,c('hallmark')],['BANWAI KA KHARCHA',1,c('banwai ka')]]],
 ['num',c1,c('Aapke paas')-g,'SAWAAL 2',540,880,125,'y'],['refp',c('Aapke paas'),c('Hai toh gold')-g,'g_phone',540,860,440],['pill',c('demat account'),c('Hai toh gold')-g,'DEMAT ACCOUNT HAI?',540,1165,58,'y'],
 v('etf',c('Hai toh gold'),c('Nahi hai')-g,440),['refp',c('Nahi hai'),c2-g,'g_mf',540,860,410],['pill',c('SIP bhi'),c2-g,'BINA DEMAT KE SIP',540,1150,56,'g'],
 ['emo',c2,c('ETF aur mutual')-g,'👀',540,870,270],v('chk',c('ETF aur mutual'),c3-g,520,c('ETF aur mutual')-1.6),
 ['refp',c3,c('SEBI kehta')-g,'g_phone',540,880,540],['refp',c('SEBI kehta'),c4-g,'g_shield',540,850,430],['stamp',c('niyamon ke bahar'),c4-g,'NIYAM KE BAHAR',540,1130,66,'r'],
 v('price',c4,c('Poora paisa')-g,490),v('cards',c('Poora paisa'),c5-g,490),['pill',c5,c('sona lene se')-g,'SAVE KAR LO 🔖',540,890,76,'y'],['follow',c('sona lene se'),None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.35,e
B=[[(0,'4 TAREEKE','INVEST KARNE KE','4 TAREEKE','y'),(g1-g,'TAREEKA 1','TAREEKA 1','GEHNE','y'),(g2-g,'NUKSAAN','BECHTE SAMAY?','BANWAI GAYI','r'),(g3-g,'TAREEKA 2','TAREEKA 2','DIGITAL GOLD','b'),(g4-g,'SEBI','DHYAAN DO','SEBI KI BAAT','r'),(g5-g,'TAREEKA 3','TAREEKA 3','GOLD ETF','g'),(g6-g,'KYA CHAHIYE','GOLD ETF MEIN','DEMAT + FEES','y'),(g7-g,'TAREEKA 4','TAREEKA 4','GOLD MUTUAL FUND','b'),(g8-g,'BOND','SARKAR WALA','GOLD BOND?','y'),(g9-g,'YAAD RAKHO','EK BAAT YAAD RAKHO','DAAM GIRTA BHI HAI','r'),(g10-g,'COMMENT','AB BATAO','AAPKA SONA?','g')],
 [(0,'BILL','GEHNON KA BILL','₹1 LAKH + ?','y'),(b1-g,'TOTAL','TOTAL KHARCHA','₹1.13 LAKH','r'),(b2-g,'BECHNA','KAL HI BECHA TOH?','BANWAI GAYI','r'),(b3-g,'BARABAR','SONA ITNA BADHE','TAB BARABAR','y'),(b4-g,'ETF','YAHI ₹1 LAKH','GOLD ETF MEIN','g'),(b5-g,'GEHNE?','TOH KYA?','GEHNE MAT LO?','y'),(b6-g,'KHARCHA','SIRF INVEST KARNA HAI?','KHARCHA JODO','g'),(b7-g,'DAAM','DONO MEIN','DAAM UPAR-NEECHE','r'),(b8-g,'SHARE','SHAADI KA SEASON','USE BHEJO','g')],
 [(0,'SAWAAL 1','SAWAAL 1','PEHANNA HAI?','y'),(c1-g,'SAWAAL 2','SAWAAL 2','DEMAT HAI?','b'),(c2-g,'SAWAAL 3','SAWAAL 3','NAZAR KAUN RAKHE?','g'),(c3-g,'DIGITAL','APP WALA','DIGITAL GOLD?','r'),(c4-g,'SACH','EK SACH','HAR SAAL NAHI BADHTA','y'),(c5-g,'SAVE','SAVE KAR LO','KAAM AAYEGA','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel91/audio/hookM.wav',["*SONA* sirf","*DUKAAN* se","*NAHI* aata!"]),A=mk('hookA','reel91/audio/hookA.wav',["Phone se","*DIGITAL GOLD*","khareed rahe ho?","Pehle *SEBI* ki","ye baat *SUN LO!*"]),B=mk('hookB','reel912/audio/hookB.wav',["Ek lakh ka >> *₹1 LAKH* ka","*SONA*, aur bill","ek lakh terah hazaar >> *₹1,13,000*","ka?"]),C=mk('hookC','reel913/audio/hookC.wav',["*SONA* lene","wale ho?","Pehle ye","teen sawaal >> *3 SAWAAL*","*POOCHO!*"]))
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('SONA SIRF','DUKAAN SE?','y'),'A':('DIGITAL GOLD?','SEBI KI BAAT SUNO','r'),'B':('₹1 LAKH KA SONA','BILL ₹1.13 LAKH?!','r'),'C':('SONA LENE','WALE HO?','y')}
q=H['A']; r=H['B']; z=H['C']
HOOKE={'M':[['refp',-.6,None,'g_bar',540,860,300],['stamp',H['M']('nahi aata'),None,'NAHI!',540,1110,110,'r']],
 'A':[['refp',-.6,q('Pehle SEBI')-g,'g_phone',540,890,560],['refp',q('Pehle SEBI'),None,'g_shield',540,890,500]],
 'B':[['refp',-.6,r('ek lakh terah')-g,'g_bar',540,860,290],['num',r('ek lakh terah'),None,'₹1,13,000?',540,900,160,'r']],
 'C':[['refp',-.6,z('teen sawaal')-g,'g_bar',540,860,290],['num',z('teen sawaal'),None,'3 SAWAAL',540,880,135,'y']]}
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in x] for k,x in HOOKE.items()}
RY=[([g4,g9],g4,g5),([b1],b1,b2),([c3],c3,c4)]
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
