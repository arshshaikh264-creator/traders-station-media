import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Asset allocation: 4 bucket aur rebalancing'; LABEL='ASSET ALLOCATION'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo100/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel100/audio/body.wav','''Asset allocation यानी >> *ASSET ALLOCATION* yaani
अपने पैसे को अलग-अलग तरह के >> apne paise ko *ALAG-ALAG* tarah ke
assets में बाँटना >> assets mein *BAANTNA*
Asset यानी ऐसी चीज़ >> *ASSET* yaani aisi cheez
जिसकी value होती है >> jiski *VALUE* hoti hai
मोटे तौर पर >> Mote taur par
चार bucket होते हैं >> *4 BUCKET* hote hain
पहला equity >> Pehla, *EQUITY!*
यानी shares और equity mutual funds >> yaani *SHARES* aur equity mutual funds
बढ़ने का मौका ज़्यादा >> Badhne ka *MAUKA* zyada
पर उतार-चढ़ाव भी ज़्यादा >> par *UTAAR-CHADHAAV* bhi zyada!
दूसरा debt >> Doosra, *DEBT*
यानी FD PPF और bonds जैसी चीज़ें >> yaani *FD, PPF* aur bonds jaisi cheezein
ज़्यादा stable >> Zyada *STABLE*
पर return अक्सर कम >> par return aksar *KAM*
तीसरा gold >> Teesra, *GOLD*
इसका दाम अक्सर >> Iska daam aksar
shares से अलग तरह चलता है >> shares se *ALAG TARAH* chalta hai
और चौथा cash >> Aur chautha, *CASH*
यानी emergency fund >> yaani *EMERGENCY FUND*
जो ज़रूरत के वक़्त तुरंत काम आता है >> jo zaroorat ke waqt *TURANT* kaam aata hai
फायदा क्या है >> *FAYDA* kya hai?
जब एक bucket गिरता है >> Jab ek bucket *GIRTA* hai
तो ज़रूरी नहीं कि >> toh *ZAROORI NAHI* ki
बाकी भी उतना ही गिरें >> baaki bhi utna hi girein!
इससे पूरे पैसे पर >> Isse poore paise par
झटका कम लगता है >> *JHATKA KAM* lagta hai
एक example लो >> Ek *EXAMPLE* lo
किसी ने अपना पैसा >> Kisi ne apna paisa
साठ तीस और दस के हिसाब से >> *60, 30* aur *10* ke hisaab se
equity debt और gold में बाँटा >> equity, debt aur gold mein *BAANTA*
एक साल में shares बहुत बढ़ गए >> Ek saal mein shares *BAHUT BADH* gaye
तो equity का हिस्सा >> toh *EQUITY* ka hissa
साठ percent से ज़्यादा हो गया >> *60%* se zyada ho gaya!
तब वो थोड़ा पैसा वापस >> Tab wo thoda paisa *WAPAS*
अपने तय हिसाब पर लाता है >> apne *TAY HISAAB* par laata hai
इसे कहते हैं rebalancing >> Ise kehte hain *REBALANCING*
कितना पैसा कहाँ >> Kitna paisa *KAHAN?*
ये हर इंसान की >> Ye *HAR INSAAN* ki
उम्र goal और risk पर अलग होता है >> *UMAR, GOAL* aur *RISK* par alag hota hai
इसलिए किसी और का >> Isliye kisi aur ka
formula copy मत करो >> formula *COPY MAT* karo
ज़रूरत हो तो >> Zaroorat ho toh
SEBI registered advisor से बात करो >> *SEBI REGISTERED* advisor se baat karo
आपका पैसा अभी >> Aapka paisa abhi
कितने bucket में है >> *KITNE BUCKET* mein hai?
Comment में बताओ >> *COMMENT* mein batao
और follow कर लो >> Aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1002/audio/body.wav','''एक example से समझो >> Ek *EXAMPLE* se samjho
मान लो तुमने >> Maan lo tumne
एक लाख रुपये लगाए >> *₹1 LAKH* lagaye
साठ हज़ार equity में >> *₹60,000* equity mein
तीस हज़ार debt में >> *₹30,000* debt mein
और दस हज़ार gold में >> aur *₹10,000* gold mein
एक साल में shares >> Ek saal mein shares
पचास percent बढ़ गए >> *50% BADH* gaye!
साठ हज़ार बन गए >> ₹60,000 ban gaye
नब्बे हज़ार >> *₹90,000!*
Debt और gold >> *DEBT* aur *GOLD*
वहीं के वहीं रहे >> wahin ke wahin rahe
अब total >> Ab *TOTAL*
एक लाख तीस हज़ार >> *₹1,30,000*
पर equity का हिस्सा >> Par *EQUITY* ka hissa?
साठ से बढ़कर >> 60 se badhkar
करीब सत्तर percent हो गया >> kareeb *70%* ho gaya!
यानी अब बाज़ार गिरा >> Yaani ab bazaar *GIRA*
तो झटका भी पहले से बड़ा लगेगा >> toh *JHATKA* bhi pehle se *BADA* lagega
इसका हल है rebalancing >> Iska hal hai *REBALANCING*
यानी वापस अपने तय हिसाब पर आना >> yaani wapas apne *TAY HISAAB* par aana
पहला तरीका >> *PEHLA* tareeka
equity से थोड़ा निकालो >> equity se *THODA NIKALO*
और debt और gold में डालो >> aur *DEBT* aur *GOLD* mein daalo
यहाँ करीब बारह हज़ार रुपये >> Yahan kareeb *₹12,000*
पर ध्यान रहे >> Par *DHYAAN* rahe
बेचने पर tax और exit load लग सकता है >> bechne par *TAX* aur *EXIT LOAD* lag sakta hai
दूसरा तरीका आसान है >> *DOOSRA* tareeka aasaan hai!
नया पैसा या नई SIP >> Naya paisa ya *NAYI SIP*
उस bucket में डालो >> us *BUCKET* mein daalo
जो छोटा रह गया है >> jo *CHHOTA* reh gaya hai
कब करना है >> *KAB* karna hai?
कई लोग साल में एक बार देखते हैं >> Kai log *SAAL MEIN EK BAAR* dekhte hain
या जब हिस्सा >> ya jab hissa
पाँच percent से ज़्यादा हिल जाए >> *5%* se zyada hil jaaye
ये सिर्फ example है >> Ye sirf *EXAMPLE* hai
सलाह नहीं >> *SALAAH NAHI*
Save कर लो >> *SAVE* kar lo
साल के आखिर में काम आएगा >> *SAAL KE AAKHIR* mein kaam aayega
और follow कर लो >> Aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1003/audio/body.wav','''दो दोस्तों का example लो >> *2 DOSTON* ka example lo
पहले दोस्त ने >> *PEHLE* dost ne
पूरा एक लाख >> poora *₹1 LAKH*
सिर्फ shares में लगाया >> sirf *SHARES* mein lagaya
दूसरे ने >> *DOOSRE* ne
साठ हज़ार equity में >> *₹60,000* equity mein
तीस हज़ार debt में >> *₹30,000* debt mein
और दस हज़ार gold में >> aur *₹10,000* gold mein
अब मान लो >> Ab maan lo
shares चालीस percent गिर गए >> shares *40% GIR* gaye!
पहले दोस्त के बचे >> Pehle dost ke bache
सिर्फ साठ हज़ार >> sirf *₹60,000*
दूसरे के equity वाले >> Doosre ke *EQUITY* wale
बचे छत्तीस हज़ार >> bache *₹36,000*
और debt और gold वहीं रहे >> Aur debt aur gold *WAHIN* rahe
तो कुल बचे >> toh kul bache
छिहत्तर हज़ार >> *₹76,000!*
सोलह हज़ार का फ़र्क >> *₹16,000* ka farq
सिर्फ बाँटने से >> sirf *BAANTNE* se!
और वापसी >> Aur *WAPSI?*
पहले दोस्त को फिर से >> Pehle dost ko phir se
एक लाख तक पहुँचने के लिए >> *₹1 LAKH* tak pahunchne ke liye
करीब सड़सठ percent चाहिए >> kareeb *67%* chahiye!
दूसरे को >> Doosre ko
करीब बत्तीस percent >> kareeb *32%*
पर सिक्के का दूसरा पहलू भी है >> Par sikke ka *DOOSRA PEHLU* bhi hai
जब shares तेज़ी से बढ़ेंगे >> Jab shares *TEZI SE* badhenge
तो पहले दोस्त की >> toh *PEHLE* dost ki
कमाई ज़्यादा होगी >> kamaai *ZYADA* hogi
और ये भी ज़रूरी नहीं >> Aur ye bhi *ZAROORI NAHI*
कि gold या debt हमेशा टिके रहें >> ki gold ya debt *HAMESHA* tike rahein
यानी asset allocation >> Yaani *ASSET ALLOCATION*
नुकसान रोकता नहीं >> nuksaan *ROKTA NAHI*
झटका कम करता है >> *JHATKA KAM* karta hai
कितना कहाँ रखना है >> *KITNA KAHAN* rakhna hai?
ये तुम्हारी उम्र goal और risk पर है >> Ye tumhari *UMAR, GOAL* aur *RISK* par hai
तुम पहले दोस्त जैसे हो >> Tum *PEHLE* dost jaise ho
या दूसरे जैसे >> ya *DOOSRE* jaise?
Comment में बताओ >> *COMMENT* mein batao
और follow कर लो >> Aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
S5=lambda t0,t1,rows,y=800,gp=205: ['rows',t0,t1,y,rows,gp]
E=[[
 v('aloc',.05,p[3]-g),v('ast',p[3],p[5]-g),v('four',p[5],p[7]-g),v('eq',p[7],p[11]-g),v('db',p[11],p[15]-g),v('gd',p[15],p[18]-g),v('cs',p[18],p[21]-g),
 v('fay',p[21],p[27]-g),v('ex',p[27],p[31]-g),v('yr',p[31],p[34]-g),v('wap',p[34],p[36]-g),v('reb',p[36],p[37]-g),['emo',p[37],p[38]-g,'🤔',540,900,300],v('kit',p[38],p[40]-g),
 v('frm',p[40],p[44]-g),v('one',p[44],p[47]-g),['follow',p[47],None]],[
 v('ex',.05,q[3]-g),S5(q[3],q[6]-g,[['📈','EQUITY','₹60,000','b',q[3]],['🏦','DEBT','₹30,000','g',q[4]],['🪙','GOLD','₹10,000','y',q[5]]],740,190),
 v('eq',q[6],q[8]-g,q[6]-3.0),S5(q[8],q[10]-g,[['📈','EQUITY PEHLE','₹60,000','b',q[8]],['🚀','AB','₹90,000','g',q[9]]]),S5(q[10],q[12]-g,[['🏦','DEBT','₹30,000','g',q[10]],['🪙','GOLD','₹10,000','y',q[10]+.4]]),
 ['num',q[12],q[14]-g,'₹1,30,000',540,790,170,'g'],['emo',q[12]+.1,q[14]-g,'🚀',540,1040,185],v('yr',q[14],q[17]-g),v('fay',q[17],q[19]-g,q[17]-.6),
 v('reb',q[19],q[20]-g),v('wap',q[20],q[21]-g),['emo',q[21],q[22]-g,'1️⃣',540,900,300],S5(q[22],q[24]-g,[['📈','EQUITY SE','NIKALO','r',q[22]],['🪙','DEBT, GOLD MEIN','DAALO','g',q[23]]]),
 S5(q[24],q[25]-g,[['📈','EQUITY','₹90,000 → 78,000','b',q[24]],['🏦','DEBT','₹30,000 → 39,000','g',q[24]+.3],['🪙','GOLD','₹10,000 → 13,000','y',q[24]+.6]],740,190),
 ['emo',q[25],q[27]-g,'⚠️',540,838,240],['pill',q[26],q[27]-g,'TAX + EXIT LOAD',540,1238,58,'r'],['emo',q[27],q[28]-g,'2️⃣',540,900,300],v('aloc',q[28],q[31]-g,q[28]-1.2),
 ['emo',q[31],q[32]-g,'🤔',540,900,300],S5(q[32],q[35]-g,[['📅','SAAL MEIN','EK BAAR','y',q[32]],['⚖️','HISSA HILE','5% SE ZYADA','r',q[33]]]),
 ['clist',q[35],q[37]-g,'YE SALAAH NAHI HAI',540,740,820,[['SIRF EXAMPLE',1,q[35]+.1],['BUY YA SELL SALAAH',0,q[36]]]],['emo',q[37],q[39]-g,'🔖',540,900,300],['follow',q[39],None]],[
 ['emo',.05,r[1]-g,'👥',540,900,300],['emo',r[1],r[2]-g,'1️⃣',540,900,300],S5(r[2],r[4]-g,[['📈','SIRF SHARES','₹1,00,000','b',r[2]]],900,220),
 S5(r[4],r[8]-g,[['📈','EQUITY','₹60,000','b',r[4]+.1],['🏦','DEBT','₹30,000','g',r[6]],['🪙','GOLD','₹10,000','y',r[7]]],740,190),v('fay',r[8],r[10]-g,r[8]-.3),
 ['num',r[10],r[12]-g,'₹60,000',540,790,200,'r'],['emo',r[10]+.05,r[12]-g,'1️⃣',540,1050,190],
 S5(r[12],r[15]-g,[['📈','EQUITY BACHA','₹36,000','r',r[12]],['🏦','DEBT','₹30,000','g',r[14]],['🪙','GOLD','₹10,000','y',r[14]+.35]],740,190),
 ['num',r[15],r[17]-g,'₹76,000',540,790,200,'g'],['emo',r[15]+.05,r[17]-g,'2️⃣',540,1050,190],['num',r[17],r[19]-g,'₹16,000',540,790,200,'y'],['pill',r[17]+.2,r[19]-g,'KA FARQ',540,980,64,'g'],
 ['emo',r[19],r[20]-g,'🤔',540,900,300],S5(r[20],r[25]-g,[['1️⃣','PEHLA DOST','+67% CHAHIYE','r',r[20]],['2️⃣','DOOSRA DOST','+32% CHAHIYE','g',r[23]]]),
 ['emo',r[25],r[26]-g,'⚖️',540,900,300],v('eq',r[26],r[29]-g,r[26]-2.6),v('gd',r[29],r[31]-g),v('aloc',r[31],r[32]-g,r[31]-3.0),v('fay',r[32],r[34]-g,r[32]-5.5),
 ['emo',r[34],r[35]-g,'🤔',540,900,300],v('kit',r[35],r[36]-g),S5(r[36],r[38]-g,[['1️⃣','SAB EK JAGAH','?','r',r[36]],['2️⃣','BAANT KE','?','g',r[37]]]),['pill',r[38],r[39]-g,'COMMENT KARO',540,900,64,'y'],['follow',r[39],None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'MATLAB','ASSET ALLOCATION YAANI','PAISA BAANTNA','y'),(p[5]-g,'BUCKET','PAISE KE HOTE HAIN','4 BUCKET','y'),(p[7]-g,'BUCKET 1','PEHLA BUCKET','EQUITY','b'),(p[11]-g,'BUCKET 2','DOOSRA BUCKET','DEBT','g'),(p[15]-g,'BUCKET 3','TEESRA BUCKET','GOLD','y'),(p[18]-g,'BUCKET 4','CHAUTHA BUCKET','CASH','w'),(p[21]-g,'FAYDA','BAANTNE KA FAYDA','JHATKA KAM','g'),(p[27]-g,'EXAMPLE','SIRF EXAMPLE','60 · 30 · 10','b'),(p[31]-g,'REBALANCE','1 SAAL BAAD','WAPAS HISAAB PAR','y'),(p[37]-g,'KITNA KAHAN','HAR INSAAN KA ALAG','COPY MAT KARO','r'),(p[44]-g,'SAWAAL','TUMHARE KITNE','BUCKET HAIN?','y')],
 [(0,'EXAMPLE','MAAN LO TUMNE LAGAYE','₹1 LAKH','y'),(q[6]-g,'1 SAAL BAAD','SHARES BADH GAYE','₹60,000 → ₹90,000','g'),(q[12]-g,'TOTAL','AB TOTAL','₹1,30,000','y'),(q[14]-g,'HISSA','EQUITY KA HISSA','60% → 70%','r'),(q[19]-g,'HAL','ISKA HAL HAI','REBALANCING','g'),(q[21]-g,'TAREEKA 1','EQUITY SE NIKALO','DEBT, GOLD MEIN DAALO','b'),(q[27]-g,'TAREEKA 2','AASAAN TAREEKA','NAYI SIP SE','g'),(q[31]-g,'KAB','REBALANCE','KAB KAREIN?','y'),(q[35]-g,'SAVE','SAAL KE AAKHIR MEIN','KAAM AAYEGA','g')],
 [(0,'2 DOST','₹1 LAKH, 2 DOST','KAUN BACHA?','y'),(r[4]-g,'DOST 2','DOOSRE DOST NE','PAISA BAANTA','g'),(r[8]-g,'GIRAVAT','MAAN LO SHARES','40% GIR GAYE','r'),(r[10]-g,'DOST 1','PEHLE DOST KE BACHE','₹60,000','r'),(r[12]-g,'DOST 2','DOOSRE DOST KE BACHE','₹76,000','g'),(r[19]-g,'WAPSI','₹1 LAKH TAK','WAPSI KITNI?','y'),(r[25]-g,'DOOSRA PEHLU','SIKKE KA','DOOSRA PEHLU','b'),(r[31]-g,'SABAK','NUKSAAN ROKTA NAHI','JHATKA KAM','g'),(r[34]-g,'SAWAAL','TUM KAUN SE','DOST JAISE HO?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel100/audio/hookM.wav','''सारा पैसा एक ही जगह >> Saara paisa *EK HI JAGAH?*
सिर्फ FD >> Sirf *FD,*
सिर्फ सोना >> sirf *SONA,*
या सिर्फ shares >> ya sirf *SHARES?*
ये एक आम गलती है >> Ye ek *AAM GALTI* hai!
और इसका इलाज है >> Aur iska *ILAAJ* hai
asset allocation >> *ASSET ALLOCATION*'''),
 A=mk('hookA','reel100/audio/hookA.wav','''तुम्हारा पैसा >> Tumhara *PAISA*
कितने bucket में है >> *KITNE BUCKET* mein hai?
एक दो या चारों >> *1, 2* ya *CHAARON?*
ज़्यादातर लोगों का जवाब >> Zyadatar logon ka jawaab
सिर्फ एक या दो होगा >> sirf *1 YA 2* hoga!'''),
 B=mk('hookB','reel1002/audio/hookB.wav','''Shares बढ़ गए >> *SHARES* badh gaye
बहुत खुश हो >> bahut *KHUSH* ho?
पर रुको >> Par *RUKO!*
तुम्हारा risk भी >> Tumhara *RISK* bhi
चुपचाप बढ़ गया है >> *CHUPCHAAP* badh gaya hai'''),
 C=mk('hookC','reel1003/audio/hookC.wav','''सोचो कल share market >> Socho, kal *SHARE MARKET*
चालीस percent गिर जाए >> *40% GIR* jaaye!
तो तुम्हारे एक लाख रुपये का >> Toh tumhare *₹1 LAKH* ka
क्या होगा >> *KYA HOGA?*'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('SAARA PAISA','EK HI JAGAH?','r'),'A':('TUMHARA PAISA','KITNE BUCKET MEIN?','y'),'B':('SHARES BADHE, SAATH MEIN','RISK BHI BADHA!','r'),'C':('MARKET 40% GIRE TOH','₹1 LAKH KA KYA?','r')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('bsk',-.6,F(m,5)-g,-.6),['emo',F(m,5),F(m,6)-g,'🔍',540,900,300],v('four',F(m,6),None)],
 'A':[v('one',-.6,F(n,3)-g,F(n,2)-.6 if 0 else -1.4),v('four',F(n,3),None,F(n,3)-.5)],
 'B':[v('eq',-.6,F(o,2)-g,-3.6),['emo',F(o,2),F(o,3)-g,'⚠️',540,900,300],v('yr',F(o,3),None)],
 'C':[v('fay',-.6,F(z,2)-g,-.6),['num',F(z,2),None,'₹1,00,000',540,790,170,'y'],['emo',F(z,3),None,'🤔',540,1050,190]]}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[21],p[37]],p[21],p[37]),([q[12],q[21]],q[14],q[35]),([r[8],r[19]],r[8],r[31])]
if __name__=='__main__' and len(sys.argv)>1:
    for k,s in (('M',a),('B',b),('C',c),*H.items()): print(k,[(i,t,x) for i,(t,x) in enumerate(s.caps)])
