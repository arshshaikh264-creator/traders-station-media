import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='Cheque kaise bharein'; LABEL='CHEQUE'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel92/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel92/audio/body.wav',["Chalo aaj *SEEKH LO!*","Par *LAST WALI GALTI*","kabhi mat karna","Step ek >> *STEP 1*","Upar right mein","*TAAREEKH* likho","Yaad rakhna, cheque","isi taareekh se","sirf teen mahine >> sirf *3 MAHINE*","chalta hai","Step do >> *STEP 2*","Pay ke saamne *NAAM* likho","jaise *RAHUL SHARMA*","Step teen >> *STEP 3*","Rupees ke saamne","rakam *SHABDON* mein","*TWENTY FIVE THOUSAND ONLY*","Step chaar >> *STEP 4*","Box mein wahi rakam","*NUMBER* mein","aur aage *SLASH DASH*","Step paanch >> *STEP 5*","Upar left mein","do line kheencho >> *2 LINE* kheencho","aur beech mein likho","*ACCOUNT PAYEE ONLY*","Ab paisa sirf","Rahul ke *ACCOUNT* mein jaayega","Step chheh >> *STEP 6*","*KHAALI JAGAH* par","line kheench do","taaki koi kuch","*JOD NA SAKE*","Step saat >> *STEP 7*","Neeche right mein *SIGN* karo","wahi jo bank ke","*RECORD* mein hai","Aur ab","*LAST WALI GALTI*","*BLANK CHEQUE* par","kabhi *SIGN MAT KARNA!*","Naam ya rakam","*GALAT* ho gayi?","Kaat peet *MAT KARO*","*NAYA CHEQUE* lo","Ye reel us *DOST* ko bhejo","jise cheque bharna","nahi aata!","Aur *FOLLOW* kar lo"])
S1=mk('bodyB','reel922/audio/body.wav',["Message kehta hai","ek janwari do hazaar sattaais se >> *1 JANUARY 2027* se","cheque book ke","*NAYE NIYAM* aa rahe hain","*RBI* ne saaf kaha","ye *GALAT* hai","aur *GUMRAAH* karne wala hai","PIB Fact Check ne bhi >> *PIB FACT CHECK* ne bhi","ise *FAKE* bataya","Yaani aapki cheque book","ke niyam","*NAHI BADAL RAHE*","Toh *ASLI BAATEIN*","kya hain?","Pehli >> *PEHLI*","Cheque apni taareekh se","teen mahine tak hi >> *3 MAHINE* tak hi","chalta hai","Doosri >> *DOOSRI*","Naam ya rakam mein","*KAAT PEET* wala cheque","clearing mein","*NAHI CHALTA*","Galti hui","toh *NAYA CHEQUE*","Teesri >> *TEESRI*","50,000 ya >> *₹50,000* ya","usse upar ka cheque hai?","Toh bank ko *POSITIVE PAY* mein","uski jaankari","*PEHLE* de do","Isse *NAKLI CHEQUE*","pakadna aasaan","hota hai","Aur aise message mein","koi *LINK* ho","toh *CLICK MAT* karna","*OTP* kisi ko mat dena","Paise wala koi bhi message","pehle *RBI KI WEBSITE*","par dekho","phir *FORWARD* karo","Ye reel us","*FAMILY GROUP* mein bhejo","jahan ye message","*GHOOM* raha hai!"])
S2=mk('bodyC','reel923/audio/body.wav',["*KAISE?*","Maan lo, aapne","udhaar chukaane ke liye","*CHEQUE* diya","Account mein paisa","*KAM* tha","Cheque *BOUNCE!*","Ab *KYA HOTA HAI?*","Pehle, saamne wala","tees din ke andar >> *30 DIN* ke andar","aapko likhkar *NOTICE*","bhejta hai","Phir aapke paas hote hain","pandrah din >> *15 DIN*","In pandrah din mein >> In 15 din mein","*POORA PAISA* de diya","toh *CASE NAHI* banta","*NAHI* diya","toh maamla *COURT*","ja sakta hai","*SAZA?*","Do saal tak ki jail >> *2 SAAL* tak ki *JAIL*","ya cheque ki rakam ka","*DOGUNA* tak jurmaana","ya *DONO*","Par har bounce par","seedhe *JAIL NAHI* hoti","Pehle *NOTICE*","phir *MAUKA*","phir *COURT*","Toh *BACHO KAISE?*","Cheque dene se pehle","*BALANCE* dekho","Aage ki *TAAREEKH* ka","cheque diya hai","toh us din","*PAISA TAIYAAR* rakho","Aur *NOTICE* aaye","toh use *IGNORE MAT* karo","*SAVE* kar lo!","Aur batao, aapka cheque","kabhi *BOUNCE* hua hai?","*COMMENT* karo","aur *FOLLOW* kar lo"])
C=[S0.caps,S1.caps,S2.caps]; a,b,c=S0,S1,S2; g=.05
v=lambda n,t0,t1,h=500,st=None,y=890: ['refp',t0,t1,'v_'+n,540,y,h,0,(t0 if st is None else st)+.1]
o=lambda n,t0,t1,h=560,y=910: ['refp',t0,t1,n,540,y,h]
s1=a('Step ek'); s2=a('Step do'); s3=a('Step teen'); s4=a('Step chaar'); s5=a('Step paanch'); s6=a('Step chheh'); s7=a('Step saat'); s8=a('Aur ab'); s9=a('Naam ya'); s10=a('Ye reel')
b1=b('RBI ne'); b2=b('Yaani aapki'); b3=b('Pehli'); b4=b('Doosri'); b5=b('Teesri'); b6=b('Aur aise'); b7=b('Paise wala'); b8=b('Ye reel')
c1=c('Ab kya'); c2=c('Phir aapke'); c3=c('Nahi diya'); c4=c('Saza'); c5=c('Par har'); c6=c('Toh bacho'); c7=c('Save kar')
E=[[
 v('empty',.05,a('Par last')-g),v('last',a('Par last'),s1-g),
 v('date',s1,a('Yaad')-g,500,a('Upar right')-.3),v('valid',a('Yaad'),s2-g,500,a('isi taareekh')),
 v('name',s2,s3-g,500,a('Pay ke')+.3),v('words',s3,s4-g,500,a('Rupees ke')+.6),v('fig',s4,s5-g,500,a('Box mein')+.6),
 v('cross',s5,a('Ab paisa')-g,500,s5+.2),v('payee',a('Ab paisa'),s6-g,500,a('Ab paisa')-.2),
 v('gaps',s6,s7-g,500,a('Khaali')+.3),v('sign',s7,s8-g,500,a('Neeche')+.5),
 v('last',s8,a('Blank cheque')-g),v('blank',a('Blank cheque'),s9-g,500,a('Blank cheque')-.2),
 ['rows',s9,s10-g,840,[['✂️','KAAT-PEET','MAT KARO','r',a('Kaat peet')],['🆕','NAYA CHEQUE','LO','g',a('Naya cheque')]],150],
 v('final',s10,a('Aur follow')-g),['follow',a('Aur follow'),None]],[
 o('cqfake',.05,b1-g,560,910),
 ['rows',b1-.05,b2-g,840,[['🏦','RBI','GALAT HAI','r',b('ye galat')],['🔎','PIB FACT CHECK','FAKE','r',b('ise fake')]],150],
 v('full',b2,b('Toh asli')-g),['num',b('Toh asli'),b3-g,'3 ASLI BAATEIN',540,900,100,'y'],
 v('valid',b3,b4-g,500,b('Cheque apni')),
 v('final',b4,b('Galti hui')-g),['stamp',b('Nahi chalta'),b('Galti hui')-g,'KAAT-PEET? NAHI',540,1130,60,'r'],v('empty',b('Galti hui'),b5-g),
 ['num',b5,b('Toh bank')-g,'₹50,000+',540,900,170,'y'],['clist',b('Toh bank'),b6-g,'POSITIVE PAY: BANK KO BATAO',540,730,860,[['CHEQUE NUMBER',1,b('uski jaankari')-.2],['TAAREEKH',1,b('uski jaankari')+.25],['NAAM',1,b('pehle de')+.1],['RAKAM',1,b('pehle de')+.45]]],
 ['rows',b6,b7-g,840,[['🔗','LINK','CLICK MAT KARO','r',b('koi link')],['🔐','OTP','MAT DO','r',b('OTP')]],150],
 o('hcheck',b7,b8-g,560,910),
 ['pill',b8,b('jahan ye')-g,'FAMILY GROUP MEIN BHEJO 📲',540,890,46,'y'],['follow',b('jahan ye'),None]],[
 v('fig',.05,c('Account mein')-g,500,c('udhaar')),
 ['num',c('Account mein'),c('Cheque bounce')-g,'₹25,000',540,800,130,'b'],['lab',c('Account mein')+.1,c('Cheque bounce')-g,'CHEQUE KI RAKAM',540,690,44,'w'],['num',c('kam tha')-.1,c('Cheque bounce')-g,'₹8,000',540,1070,130,'r'],['lab',c('kam tha'),c('Cheque bounce')-g,'ACCOUNT MEIN (EXAMPLE)',540,960,44,'w'],
 o('cqjail',c('Cheque bounce'),c1-g,560,910),
 ['rows',c1,c2-g,840,[['📩','NOTICE','30 DIN KE ANDAR','y',c('tees din')]],170],
 o('cq15',c2,c('poora paisa')-g,560,910),['pill',c('poora paisa'),c3-g,'POORA PAISA DIYA',540,820,64,'y'],['stamp',c('toh case nahi'),c3-g,'CASE NAHI BANTA',540,1000,72,'g'],
 o('hgavel',c3,c4-g,560,910),
 ['rows',c4,c5-g,810,[['⛓️','JAIL','2 SAAL TAK','r',c('Do saal')],['💸','JURMAANA','DOGUNA TAK','r',c('ya cheque')],['⚖️','YA','DONO','y',c('ya dono')]],140],
 ['rows',c5,c6-g,810,[['1️⃣','PEHLE','NOTICE','y',c('Pehle notice')],['2️⃣','PHIR','MAUKA','g',c('phir mauka')],['3️⃣','PHIR','COURT','r',c('phir court')]],140],
 ['clist',c6,c7-g,'BACHO KAISE?',540,730,860,[['PEHLE BALANCE DEKHO',1,c('balance dekho')-.2],['US DIN PAISA TAIYAAR',1,c('paisa taiyaar')],['NOTICE IGNORE NAHI',1,c('Aur notice')]]],
 ['pill',c7,c('Aur batao')-g,'SAVE KAR LO 🔖',540,890,76,'y'],['pill',c('Aur batao'),c('Aur follow')-g,'HAAN YA NAHI? 👇',540,890,72,'y'],['follow',c('Aur follow'),None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.35,e
B=[[(0,'SEEKHO','CHEQUE KAISE','BHAREIN?','y'),(s1-g,'STEP 1','STEP 1','TAAREEKH','y'),(s2-g,'STEP 2','STEP 2','NAAM','b'),(s3-g,'STEP 3','STEP 3','RAKAM SHABDON MEIN','y'),(s4-g,'STEP 4','STEP 4','RAKAM NUMBER MEIN','g'),(s5-g,'STEP 5','STEP 5','A/C PAYEE ONLY','b'),(s6-g,'STEP 6','STEP 6','KHAALI JAGAH BAND','y'),(s7-g,'STEP 7','STEP 7','SIGN KARO','g'),(s8-g,'GALTI','LAST WALI GALTI','BLANK CHEQUE','r'),(s9-g,'GALAT HUA?','GALAT HO GAYA?','NAYA CHEQUE LO','y'),(s10-g,'SHARE','US DOST KO','BHEJO','g')],
 [(0,'MESSAGE','WHATSAPP WALA','MESSAGE','y'),(b1-g,'FAKE','RBI NE KYA KAHA?','YE GALAT HAI','r'),(b2-g,'SACH','AAPKI CHEQUE BOOK','NIYAM WAHI HAIN','g'),(b3-g,'BAAT 1','ASLI BAAT 1','3 MAHINE','y'),(b4-g,'BAAT 2','ASLI BAAT 2','KAAT-PEET NAHI','r'),(b5-g,'BAAT 3','ASLI BAAT 3','POSITIVE PAY','b'),(b6-g,'SAVDHAAN','AISE MESSAGE MEIN','LINK? OTP?','r'),(b7-g,'CHECK','FORWARD SE PEHLE','RBI SITE DEKHO','g'),(b8-g,'SHARE','FAMILY KO','BATAO','y')],
 [(0,'KAHANI','MAAN LO','CHEQUE DIYA','y'),(c1-g,'NOTICE','SABSE PEHLE','NOTICE AATA HAI','y'),(c2-g,'15 DIN','AAPKE PAAS','15 DIN','g'),(c3-g,'COURT','PAISA NAHI DIYA?','COURT','r'),(c4-g,'SAZA','SAZA KYA HAI?','JAIL YA JURMAANA','r'),(c5-g,'KRAM','SEEDHE JAIL NAHI','PEHLE MAUKA','b'),(c6-g,'BACHAV','BOUNCE SE','BACHO KAISE?','g'),(c7-g,'SAVE','SAVE KAR LO','KAAM AAYEGA','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel92/audio/hookM.wav',["Athaarah saal ke >> *18 SAAL* ke","ho gaye ho bhai","aur abhi tak","*CHEQUE BHARNA*","nahi aata?","Phir toh financial","*AURA MINUS* hai!"]),A=mk('hookA','reel92/audio/hookA.wav',["Cheque par zara si","*KHAALI JAGAH* chhodi","aur pachees hazaar >> aur *₹25,000*","ban sakta hai","sava laakh >> *₹1,25,000!*"]),B=mk('hookB','reel922/audio/hookB.wav',["Ek janwari se >> *1 JANUARY* se","puraani cheque book","*BEKAAR?*","Ye message","*AAPKO* bhi aaya hai?"]),C=mk('hookC','reel923/audio/hookC.wav',["Aapka diya hua","*CHEQUE BOUNCE* hua","toh *JAIL* bhi","ho sakti hai!"]))
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('18 SAAL KE HO GAYE','CHEQUE NAHI AATA?','y'),'A':('EK KHAALI JAGAH','₹25,000 → ₹1,25,000','r'),'B':('PURAANI CHEQUE BOOK','BEKAAR?','r'),'C':('CHEQUE BOUNCE?','JAIL BHI?','r')}
m,q,r,z=[H[k] for k in 'MABC']
HOOKE={'M':[v('empty',-.6,m('Phir toh')-g,520,-.6),['num',m('Phir toh'),None,'AURA -100',540,890,150,'r']],
 'A':[v('fig',-.6,q('aur pachees')-g,520,-.4),['refp',q('aur pachees'),None,'cqgap',540,900,560]],
 'B':[['refp',-.6,None,'hmsg',540,900,600]],
 'C':[v('full',-.6,z('toh jail')-g,520,-.5),['refp',z('toh jail'),None,'cqjail',540,900,580]]}
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in x] for k,x in HOOKE.items()}
RY=[([s1,s8],s8,s9),([b1],b1,b2),([c('Cheque bounce'),c4],c4,c5)]
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
