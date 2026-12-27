import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='70% OFF ka khel badlega'; LABEL='SHOPPING'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel93/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel93/audio/body.wav',["*PEHLA NIYAM*","*DISCOUNT* dikhaya","toh *PURAANA DAAM*","bhi dikhana hoga","Aur puraana daam matlab","pichhle tees din ka >> pichhle *30 DIN* ka","*SABSE KAM* daam","Yaani kal *DAAM BADHAO*","aaj seventy percent off likh do >> aaj *70% OFF* likh do","Ye khel ab *MUSHKIL!*","Doosra >> *DOOSRA*","Jo product *PAISE DEKAR*","upar aaya","us par saaf","*SPONSORED* likha hoga","Teesra >> *TEESRA*","Baahar se aaya","*SAAMAAN?*","*KIS DESH* ka hai","aur *IMPORTER* kaun hai","ye *BATANA HOGA*","Chautha >> *CHAUTHA*","Jis *SERVICE* ka","order se lena dena nahi","uski *FEES* bill mein","*NAHI JOD SAKTE*","Aur order *KHARAB* aaya?","Adtaalees ghante mein >> *48 GHANTE* mein","shikayat ka *JAWAB*","ek mahine mein hal >> *1 MAHINE* mein *HAL*","aur shikayat ki *COPY*","bhi milegi","Phir bhi *NAHI SUNI?*","National Consumer","*HELPLINE*","unnees pandrah par >> *1915* par","*CALL* karo","Ye reel us *DOST* ko bhejo","jo sale dekhte hi","*ORDER* kar deta hai!","Aur *FOLLOW* kar lo"])
S1=mk('bodyB','reel932/audio/body.wav',["*HISAAB* dekho","Ek *JOOTA*","poore mahine","solah sau mein >> *₹1,600* mein","bik raha tha","*SALE SE PEHLE*","daam kar diya","paanch hazaar >> *₹5,000*","Phir *SALE* aayi","Paanch hazaar kaatkar >> *₹5,000* kaat kar","pandrah sau >> *₹1,500*","Likha seventy percent off >> Likha *70% OFF!*","Par aapne","*BACHAYE KITNE?*","Solah sau se pandrah sau >> *₹1,600* se *₹1,500*","Sirf sau rupaye >> Sirf *₹100!*","Yaani kareeb chhah percent >> Yaani kareeb *6%*","Par ek janwari se >> Par *1 JANUARY* se","discount ke saath","pichhle tees din ka >> pichhle *30 DIN* ka","*SABSE KAM DAAM*","bhi dikhana hoga","Toh *ASLI BACHAT*","saamne dikhegi","Tab tak *KYA KARO?*","*TEEN KAAM*","Pehla >> *PEHLA*","cheez ko sale se pehle","*WISHLIST* mein daalo","aur *DAAM LIKH LO*","Doosra >> *DOOSRA*","wahi cheez","*DO AUR SITE* par dekho","Teesra >> *TEESRA*","*PERCENT MAT* dekho","*AAKHRI DAAM* dekho","*SAVE* kar lo","agli sale mein","kaam aayega!","Aur *FOLLOW* kar lo"])
S2=mk('bodyC','reel933/audio/body.wav',["*KAUN SE?*","Batata hoon","pehle *YE KARO*","Step ek >> *STEP 1*","*PARCEL* kholte hue","*VIDEO* banao","aur *BILL*","sambhaal kar rakho","Step do >> *STEP 2*","App mein *SHIKAYAT* daalo","aur shikayat *NUMBER* lo","Company ko","adtaalees ghante mein >> *48 GHANTE* mein","*JAWAB* dena hai","aur ek mahine mein >> aur *1 MAHINE* mein","*HAL* karna hai","Ek janwari se >> *1 JANUARY* se","shikayat ki *COPY*","bhi deni hogi","Step teen >> *STEP 3*","Phir bhi *NAHI SUNI?*","Unnees pandrah par >> *1915* par","*CALL* karo!","Ye sarkar ki","National Consumer","*HELPLINE* hai","*WHATSAPP* bhi","kar sakte ho","Aur *EK BAAT*","Bill mein aisi *FEES*","dikhe jiska","order se lena dena nahi?","Ek janwari se >> *1 JANUARY* se","wo bhi *NAHI JOD SAKTE*","Ye number abhi","*SAVE* kar lo!","Aur batao aapka","kaun sa order","*KHARAB* aaya?","*COMMENT* karo","aur *FOLLOW* kar lo"])
C=[S0.caps,S1.caps,S2.caps]; a,b,c=S0,S1,S2; g=.05
v=lambda n,t0,t1,h=500,st=None,y=890: ['refp',t0,t1,'v_'+n,540,y,h,0,(t0 if st is None else st)]
o=lambda n,t0,t1,h=560,y=910: ['refp',t0,t1,n,540,y,h]
s2=a('Doosra'); s3=a('Teesra'); s4=a('Chautha'); s5=a('Aur order'); s6=a('Phir bhi'); s7=a('Ye reel')
b1=b('Sale se pehle daam'); b2=b('Phir sale'); b3=b('Par aapne'); b4=b('Par ek janwari'); b5=b('Tab tak'); b6=b('Save kar')
c1=c('Step ek'); c2=c('Step do'); c3=c('Company ko'); c4=c('Step teen'); c5=c('Aur ek baat'); c6=c('Ye number'); c7=c('Aur batao')
E=[[
 o('k_off',.05,a('toh puraana')-g,540,900),o('k_prior',a('toh puraana'),a('Aur puraana')-g,540,900),
 v('line',a('Aur puraana'),a('Yaani kal')-g,400,a('Aur puraana')+.1,840),['pill',a('sabse kam'),a('Yaani kal')-g,'SABSE KAM = ₹1,599',540,1130,54,'g'],
 o('shjump',a('Yaani kal'),a('aaj seventy')-g),o('k_off',a('aaj seventy'),a('Ye khel')-g,540,900),
 o('k_prior',a('Ye khel'),s2-g,480,850),['stamp',a('mushkil'),s2-g,'AB MUSHKIL!',540,1150,76,'r'],
 o('k_top',s2,a('us par saaf')-g,600,900),o('k_spons',a('us par saaf'),s3-g,540,900),
 ['emo',s3,a('Kis desh')-g,'📦',400,900,300],['emo',a('saamaan'),a('Kis desh')-g,'🌍',720,900,240],o('k_origin',a('Kis desh'),s4-g,540,900),
 v('bill',s4,s5-g,560,a('nahi jod')-2.25,870),['stamp',a('nahi jod'),s5-g,'NAHI JOD SAKTE',540,1180,64,'r'],
 ['emo',s5,a('Adtaalees')-g,'📦',540,920,300],['emo',a('kharab aaya'),a('Adtaalees')-g,'💥',660,810,220],
 v('h48',a('Adtaalees'),a('ek mahine')-g,380,a('Adtaalees')-.3,830),['pill',a('shikayat ka'),a('ek mahine')-g,'GHANTE MEIN JAWAB',540,1130,50,'y'],
 ['num',a('ek mahine'),a('aur shikayat')-g,'1 MAHINA',540,900,140,'g'],['lab',a('mein hal'),a('aur shikayat')-g,'MEIN HAL',540,1050,70,'w'],
 o('k_copy',a('aur shikayat'),s6-g,460,880),
 o('sh1915',s6,s7-g,580,900),
 o('shtag',s7,a('Aur follow')-g,480,860),['pill',a('dost ko'),a('Aur follow')-g,'DOST KO BHEJO 📲',540,1165,56,'y'],['follow',a('Aur follow'),None]],[
 ['lab',b('Ek joota'),b1-g,'EK JOOTA (EXAMPLE)',540,740,46,'w'],['num',b('solah sau mein'),b1-g,'₹1,600',540,920,190,'g'],['lab',b('bik raha'),b1-g,'POORE MAHINE KA DAAM',540,1050,50,'w'],
 o('shjump',b1,b2-g),
 ['num',b2,b3-g,'₹5,000',540,800,130,'r'],['num',b('pandrah sau'),b3-g,'₹1,500',540,970,150,'g'],['stamp',b('Likha seventy'),b3-g,'70% OFF!',540,1140,84,'r'],
 ['rows',b3,b4-g,780,[['👟','PEHLE BIKTA THA','₹1,600','w',b('Solah sau se')],['🛒','SALE MEIN','₹1,500','w',b('se pandrah sau')],['💰','ASLI BACHAT','₹100','y',b('Sirf sau')]],140],['stamp',b('chhah percent'),b4-g,'SIRF 6%',540,1195,72,'r'],
 o('k_prior',b4,b('pichhle tees')-g,540,900),v('line',b('pichhle tees'),b('Toh asli')-g,400,b('pichhle tees'),840),['pill',b('Sabse kam'),b('Toh asli')-g,'SABSE KAM DAAM DIKHAO',540,1130,44,'g'],
 o('k_prior',b('Toh asli'),b5-g,480,850),['stamp',b('saamne dikhegi'),b5-g,'ASLI BACHAT SAAMNE',540,1150,52,'g'],
 ['num',b5,b('Pehla')-g,'3 KAAM',540,900,190,'y'],
 ['clist',b('Pehla'),b6-g,'SALE SE PEHLE KARO',540,720,860,[['WISHLIST + DAAM LIKHO',1,b('Wishlist')-.1],['2 AUR SITE PAR DEKHO',1,b('do aur')-.1],['PERCENT NAHI, DAAM DEKHO',1,b('Aakhri')-.1]]],
 o('shsix',b6,b('Aur follow')-g,480,860),['pill',b('agli sale'),b('Aur follow')-g,'SAVE KAR LO 🔖',540,1165,62,'y'],['follow',b('Aur follow'),None]],[
 ['num',.05,c1-g,'1 ? ? ?',540,900,200,'y'],
 ['emo',c1,c2-g,'📦',300,860,260],['emo',c('Video banao'),c2-g,'🎥',560,860,230],['emo',c('bill sambhaal'),c2-g,'🧾',800,860,230],['pill',c('Video banao'),c2-g,'VIDEO + BILL = SABOOT',540,1110,48,'g'],
 ['rows',c2,c3-g,840,[['📱','APP MEIN','SHIKAYAT','y',c('shikayat daalo')],['🔢','SHIKAYAT KA','NUMBER LO','g',c('shikayat number')]],150],
 v('h48',c3,c('aur ek mahine')-g,380,c('adtaalees')-.3,830),['pill',c('Jawab dena'),c('aur ek mahine')-g,'GHANTE MEIN JAWAB',540,1130,50,'y'],
 ['num',c('aur ek mahine'),c('Ek janwari se shikayat')-g,'1 MAHINA',540,900,140,'g'],['lab',c('Hal karna'),c('Ek janwari se shikayat')-g,'MEIN HAL',540,1050,70,'w'],
 o('k_copy',c('Ek janwari se shikayat'),c4-g,460,880),
 ['emo',c4,c('Unnees')-g,'🙉',540,900,300],
 o('sh1915',c('Unnees'),c('Whatsapp bhi')-g,580,900),['lab',c('Whatsapp bhi'),c5-g,'WHATSAPP NUMBER',540,790,54,'g'],['num',c('Whatsapp bhi'),c5-g,'8800001915',540,950,112,'w'],
 v('bill',c5,c6-g,560,c('nahi jod')-2.25,870),['stamp',c('nahi jod'),c6-g,'NAHI JOD SAKTE',540,1180,64,'r'],
 ['num',c6,c7-g,'1915',540,900,260,'y'],['pill',c('Save kar'),c7-g,'SAVE KAR LO 🔖',540,1100,66,'g'],
 ['emo',c7,c('Comment karo')-g,'📦',540,920,300],['emo',c('kharab aaya'),c('Comment karo')-g,'💥',660,810,220],['pill',c('Comment karo'),c('aur follow')-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',c('aur follow'),None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.3,e
B=[[(0,'NIYAM 1','NIYAM 1','PURAANA DAAM DIKHAO','y'),(a('Yaani kal')-g,'KHEL','DAAM BADHAO, PHIR','70% OFF?','r'),(s2-g,'NIYAM 2','NIYAM 2','SPONSORED LIKHO','b'),(s3-g,'NIYAM 3','NIYAM 3','KIS DESH KA?','y'),(s4-g,'NIYAM 4','NIYAM 4','CHUPKE SE FEES NAHI','r'),(s5-g,'SHIKAYAT','ORDER KHARAB?','JAWAB DENA HOGA','g'),(s6-g,'1915','PHIR BHI NAHI SUNI?','1915','y'),(s7-g,'SHARE','SALE WALE DOST KO','BHEJO','g')],
 [(0,'HISAAB','EK JOOTE KA','HISAAB','y'),(b1-g,'DAAM BADHA','SALE SE PEHLE','DAAM BADHA','r'),(b2-g,'SALE','PHIR AAYI','SALE','y'),(b3-g,'SACH','ASLI BACHAT','SIRF ₹100','g'),(b4-g,'1 JAN','1 JANUARY SE','NAYA NIYAM','b'),(b5-g,'3 KAAM','TAB TAK KARO','YE 3 KAAM','y'),(b6-g,'SAVE','SAVE KAR LO','AGLI SALE KE LIYE','g')],
 [(0,'NUMBER','YE 4 ANK','YAAD RAKHO','y'),(c1-g,'STEP 1','STEP 1','SABOOT RAKHO','y'),(c2-g,'STEP 2','STEP 2','APP MEIN SHIKAYAT','b'),(c3-g,'NIYAM','COMPANY KO DENA HAI','JAWAB AUR HAL','g'),(c4-g,'STEP 3','STEP 3','1915','y'),(c5-g,'FEES','BILL MEIN','CHUPI HUI FEES?','r'),(c6-g,'SAVE','ABHI SAVE KARO','1915','g'),(c7-g,'BATAO','AAPKA ORDER','KHARAB AAYA?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel93/audio/hookM.wav',["Sale mein seventy percent off >> Sale mein *70% OFF*","dekhkar","*ORDER* kar dete ho?","Ek janwari se >> *1 JANUARY* se","ye *DISCOUNT* ka khel","*BADALNE* wala hai!"]),A=mk('hookA','reel93/audio/hookA.wav',["Solah sau ka joota >> *₹1,600* ka joota","raaton raat","paanch hazaar ka! >> *₹5,000* ka!","Taaki sale mein","seventy percent off >> *70% OFF*","likh sakein"]),B=mk('hookB','reel932/audio/hookB.wav',["Seventy percent off! >> *70% OFF!*","Par *ASLI* discount?","Sirf chhah percent! >> Sirf *6%!*"]),C=mk('hookC','reel933/audio/hookC.wav',["Order *KHARAB* aaya","aur company *SUN HI*","nahi rahi?","Toh ye *CHAAR ANK*","yaad rakho"]))
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('1 JANUARY SE','DISCOUNT KA KHEL BADLEGA','y'),'A':('₹1,600 KA JOOTA','₹5,000 KA KAISE?','r'),'B':('70% OFF?','ASLI MEIN 6%!','r'),'C':('ORDER KHARAB?','YE 4 ANK YAAD RAKHO','y')}
m,q,r,z=[H[k] for k in 'MABC']
HOOKE={'M':[o('shtag',-.6,m('Ek janwari')-g,600,900),o('shgavel',m('Ek janwari'),None,600,900)],
 'A':[o('shjump',-.6,q('Taaki sale')-g,600,900),o('k_off',q('Taaki sale'),None,560,900)],
 'B':[o('shtag',-.6,r('Par asli')-g,600,900),o('shsix',r('Par asli'),None,600,900)],
 'C':[['emo',-.6,z('Toh ye')-g,'📦',540,930,330],['emo',z('kharab aaya'),z('Toh ye')-g,'💥',680,800,240],['num',z('Toh ye'),None,'1 ? ? ?',540,910,210,'y']]}
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in x] for k,x in HOOKE.items()}
RY=[([a('Yaani kal'),s6],a('Ye khel'),s2),([b1,b3],b('Sirf sau'),b4),([c('Unnees'),c5],c('Unnees'),c5)]
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
