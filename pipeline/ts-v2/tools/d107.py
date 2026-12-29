import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='MF ka pehla sawaal'; LABEL='MUTUAL FUND BASICS'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo107/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel107/audio/body.wav','''मान लो आर्यन को एक साल बाद bike लेनी थी >> Maan lo Aryan ko *1 SAAL BAAD* bike leni thi
तो उसने वो fund चुना >> toh usne wo *FUND* chuna
जिसने पिछले साल सबसे ज़्यादा return दिया था >> jisne *PICHLE SAAL* sabse zyada return diya tha
पर equity fund छोटे time में बहुत ऊपर नीचे होता है >> Par *EQUITY FUND* chhote time mein bahut *UPAR NEECHE* hota hai
और COVID जैसी गिरावट आ जाए >> aur *COVID* jaisi giraavat aa jaye
तो एक लाख के करीब बासठ हज़ार रह जाते हैं >> toh ₹1 lakh ke kareeb *₹62,000* reh jaate hain
यानी bike लेने का time आया और पैसा नीचे पड़ा है >> Yaani *BIKE* lene ka time aaya, aur paisa *NEECHE* pada hai!
अब सही तरीका देखो fund को time से चुनो >> Ab sahi tareeka dekho, fund ko *TIME SE CHUNO*
अगर पैसा तीन साल के अंदर चाहिए >> Agar paisa *3 SAAL KE ANDAR* chahiye
तो लोग liquid fund या short duration debt fund देखते हैं >> toh log *LIQUID* ya *SHORT DURATION DEBT* fund dekhte hain
क्योंकि इनमें risk कम होता है >> kyunki inmein *RISK KAM* hota hai
अगर तीन से पाँच साल का time है >> Agar *3 SE 5 SAAL* ka time hai
तो hybrid fund देखा जाता है >> toh *HYBRID FUND* dekha jaata hai
जिसमें थोड़ा पैसा stocks में जाता है और थोड़ा bonds में >> jismein thoda paisa *STOCKS* mein jaata hai, aur thoda *BONDS* mein
और पाँच साल से ज़्यादा का goal है तो equity mutual fund >> Aur *5 SAAL SE ZYADA* ka goal hai, toh *EQUITY* mutual fund
क्योंकि लंबे time में ऊपर नीचे का असर अक्सर कम हो जाता है >> kyunki *LAMBE TIME* mein upar neeche ka asar aksar *KAM* ho jaata hai
तुम्हारा पैसा तुम्हें कितने साल बाद चाहिए >> Tumhara paisa tumhe *KITNE SAAL* baad chahiye?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1072/audio/body.wav','''चलो इसका हिसाब लगाते हैं >> Chalo iska *HISAAB* lagaate hain
अड़तीस percent गिरने पर >> *38%* girne par
एक लाख के बासठ हज़ार बचे >> ₹1 lakh ke *₹62,000* bache
अब बासठ हज़ार में अड़तीस percent जोड़ो >> Ab ₹62,000 mein *38% JODO*
तो करीब साढ़े पचासी हज़ार ही बनते हैं >> toh kareeb *₹85,500* hi bante hain
यानी पूरा एक लाख होने के लिए >> Yaani poora *₹1 LAKH* hone ke liye
इकसठ percent की तेज़ी चाहिए >> *61%* ki tezi chahiye!
COVID वाली गिरावट में >> *COVID* waali giraavat mein
Nifty को पुराने level पर लौटने में करीब दस महीने लगे >> Nifty ko puraane level par lautne mein kareeb *10 MAHINE* lage
पर दो हज़ार आठ की गिरावट में >> Par *2008* ki giraavat mein
करीब तीन साल लग गए >> kareeb *3 SAAL* lag gaye!
तो सवाल ये नहीं कि market वापस आएगा या नहीं >> Toh sawaal ye nahi, ki market *WAPAS* aayega ya nahi
सवाल ये है कि तुम तब तक रुक सकते हो या नहीं >> sawaal ye hai, ki *TUM* tab tak *RUK* sakte ho ya nahi
जिस पैसे की ज़रूरत एक दो साल में है >> Jis paise ki zaroorat *1-2 SAAL* mein hai
उसे equity में डालने से पहले दस बार सोचो >> use *EQUITY* mein daalne se pehle *10 BAAR* socho
गिरावट आई तो तुम कितने साल रुक सकते हो >> Giraavat aayi, toh tum *KITNE SAAL* ruk sakte ho?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1073/audio/body.wav','''Tax का rule सीधा है >> *TAX* ka rule seedha hai
अगर fund का कम से कम पैंसठ percent पैसा भारत के shares में है >> agar fund ka kam se kam *65%* paisa Bharat ke *SHARES* mein hai
तो उस पर equity वाला tax लगता है >> toh us par *EQUITY* waala tax lagta hai
यानी एक साल बाद बेचो >> Yaani *1 SAAL BAAD* becho
तो साल का सवा लाख तक का profit tax free >> toh saal ka *₹1.25 LAKH* tak ka profit *TAX FREE*
और उसके ऊपर साढ़े बारह percent >> aur uske upar *12.5%*
तो दो लाख के profit पर tax बना करीब नौ हज़ार चार सौ >> Toh *₹2 LAKH* ke profit par tax bana kareeb *₹9,400*
अब debt fund देखो >> Ab *DEBT FUND* dekho
उसका पूरा profit तुम्हारी income में जुड़ता है >> uska poora profit tumhari *INCOME* mein judta hai
और तुम तीस percent वाले slab में हो >> aur tum *30%* waale slab mein ho
तो उसी दो लाख पर tax साठ हज़ार >> toh usi ₹2 lakh par tax *₹60,000!*
पर इसका मतलब ये नहीं कि सारा पैसा equity में डाल दो >> Par iska matlab ye nahi, ki saara paisa *EQUITY* mein daal do
क्योंकि वहाँ गिरावट का risk भी बड़ा है >> kyunki wahan *GIRAAVAT* ka risk bhi bada hai
तो पहले देखो पैसा कब चाहिए >> Toh pehle dekho, paisa *KAB CHAHIYE*
फिर कितना risk ले सकते हो >> phir kitna *RISK* le sakte ho
और tax सबसे आख़िर में >> aur *TAX* sabse *AAKHIR* mein
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो सिर्फ return देखकर fund चुनता है >> jo sirf *RETURN* dekhkar fund chunta hai
और follow कर लो >> aur *FOLLOW* kar lo''')
#SCENES#
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[v('bike',.05,p[1]-g),v('rank',p[1],p[3]-g),v('eq',p[3],p[4]-g),v('cov',p[4],p[5]-g,p[4]-.8),v('neeche',p[5],p[7]-g,p[5]-1.1),v('time',p[7],p[8]-g),v('p1',p[8],p[10]-g),v('risk',p[10],p[11]-g),v('p2',p[11],p[13]-g),v('split',p[13],p[14]-g),v('p3',p[14],p[16]-g),
 ['clist',p[16],p[17]-g,'PAISA KAB CHAHIYE?',540,700,860,[['3 SAAL KE ANDAR',1,p[16]+.3],['3 SE 5 SAAL',1,p[16]+.7],['5 SAAL SE ZYADA',1,p[16]+1.1]]],['pill',p[17],p[18]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[18],None]],[
 v('cov',.05,q[1]-g,-1.0),['rows',q[1],q[5]-g,740,[['💵','SHURU MEIN','₹1,00,000','w',q[1]],['📉','38% GIRA','₹62,000','r',q[2]],['📈','38% BADHA','₹85,560','y',q[4]]],190],['num',q[5],q[7]-g,'+61%',540,860,250,'g'],['stamp',q[6]+.35,q[7]-g,'TAB BARABAR',540,1120,84,'g'],
 ['rows',q[7],q[11]-g,800,[['🦠','COVID, 2020','10 MAHINE','y',q[7]],['📉','2008 WALI','3 SAAL','r',q[9]]],205],v('eq',q[11],q[12]-g),em(q,12,13,'🙋'),v('kab',q[13],q[14]-g),['stamp',q[14],q[15]-g,'10 BAAR SOCHO',540,860,110,'r'],em(q,15,16,'⏳'),['pill',q[16],q[17]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',q[17],None]],[
 v('donut',.05,r[1]-g),v('taxb',r[1],r[3]-g),v('free',r[3],r[6]-g),['num',r[6],r[7]-g,'₹9,375',540,860,220,'g'],['rows',r[7],r[11]-g,740,[['📗','EQUITY FUND','₹9,375','g',r[7]],['📕','DEBT FUND','INCOME MEIN JUDA','y',r[8]],['💸','30% SLAB','₹60,000','r',r[10]]],190],v('eq',r[11],r[12]-g),v('cov',r[12],r[13]-g,r[12]-1.0),
 ['clist',r[13],r[16]-g,'FUND SE PEHLE',540,700,860,[['PAISA KAB CHAHIYE',1,r[13]+.1],['KITNA RISK',1,r[14]],['TAX SABSE AAKHIR',1,r[15]]]],v('dost',r[16],r[18]-g),['follow',r[18],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'MISAAL','1 SAAL BAAD','BIKE LENI HAI','b'),(p[1]-g,'GALTI','PICHLE SAAL KA','NO. 1 FUND','r'),(p[3]-g,'DIKKAT','CHHOTA TIME','BADA RISK','r'),(p[5]-g,'NATEEJA','₹1 LAKH KE','₹62,000','r'),(p[7]-g,'SAHI TAREEKA','FUND KO','TIME SE CHUNO','g'),(p[8]-g,'3 SAAL KE ANDAR','LIQUID YA','SHORT DEBT','b'),(p[11]-g,'3 SE 5 SAAL','THODA THODA','HYBRID FUND','y'),(p[14]-g,'5 SAAL SE ZYADA','LAMBA TIME','EQUITY FUND','g'),(p[16]-g,'SAWAAL','TUMHE PAISA','KAB CHAHIYE?','y')],
 [(0,'HISAAB','38% GIRA','38% BADHA?','y'),(q[5]-g,'BARABAR HONE KO','38% NAHI','61% CHAHIYE','g'),(q[7]-g,'WAPAS KAB AAYA','NIFTY KO LAGA','KITNA TIME?','b'),(q[11]-g,'ASLI SAWAAL','TUM TAB TAK','RUK SAKTE HO?','y'),(q[13]-g,'DHYAN DO','1-2 SAAL KA PAISA','EQUITY MEIN?','r'),(q[15]-g,'SAWAAL','TUM KITNE SAAL','RUK SAKTE HO?','y')],
 [(0,'TAX KA RULE','65% SHARES','EQUITY TAX','g'),(r[3]-g,'1 SAAL BAAD','₹1.25 LAKH TAK','TAX FREE','g'),(r[6]-g,'₹2 LAKH PROFIT','EQUITY FUND KA','TAX ₹9,375','g'),(r[7]-g,'WAHI ₹2 LAKH','DEBT FUND KA','TAX ₹60,000','r'),(r[11]-g,'PAR RUKO','TAX KE CHAKKAR','MEIN MAT PADO','r'),(r[13]-g,'SAHI ORDER','PEHLE TIME','TAX AAKHIR MEIN','y'),(r[16]-g,'BHEJO','US DOST KO','JO RETURN DEKHE','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel107/audio/hookM.wav','''Mutual fund लेने से पहले लोग पूछते हैं >> *MUTUAL FUND* lene se pehle log poochte hain
सबसे ज़्यादा return कौन सा fund देगा >> sabse zyada *RETURN* kaun sa fund dega?
पर पहला सवाल है ये पैसा तुम्हें कब चाहिए >> Par pehla sawaal hai, ye paisa tumhe *KAB CHAHIYE?*
क्योंकि COVID में Nifty दो महीने में करीब अड़तीस percent गिर गया था >> kyunki *COVID* mein Nifty 2 mahine mein kareeb *38%* gir gaya tha!'''),
 A=mk('hookA','reel107/audio/hookA.wav','''पिछले साल सबसे ज़्यादा return देने वाला fund >> Pichle saal sabse zyada *RETURN* dene waala fund
तुम्हारे लिए सबसे गलत fund भी हो सकता है >> tumhare liye sabse *GALAT FUND* bhi ho sakta hai
और वजह सिर्फ एक है तुम्हारा time >> aur wajah sirf ek hai, *TUMHARA TIME!*'''),
 B=mk('hookB','reel1072/audio/hookB.wav','''एक लाख गिरकर बासठ हज़ार हो गए >> ₹1 lakh girkar *₹62,000* ho gaye
तो वापस एक लाख होने के लिए अड़तीस percent नहीं >> toh wapas ₹1 lakh hone ke liye *38% NAHI*
इकसठ percent चाहिए >> *61%* chahiye!'''),
 C=mk('hookC','reel1073/audio/hookC.wav','''दो लाख का profit और एक fund में tax करीब नौ हज़ार >> *₹2 LAKH* ka profit, aur ek fund mein tax kareeb *₹9,000*
पर दूसरे fund में पूरे साठ हज़ार >> par doosre fund mein poore *₹60,000!*
ये सारा खेल एक number का है पैंसठ percent >> Ye saara khel ek number ka hai, *65%*'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('MF KA PEHLA SAWAAL','PAISA KAB CHAHIYE?','g'),'A':('NO. 1 RETURN FUND','TUMHARE LIYE GALAT?','r'),'B':('38% GIRA TOH','61% CHAHIYE!','r'),'C':('₹2 LAKH KA PROFIT','TAX ₹9,000 YA ₹60,000?','y')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('funds',-.6,F(m,1)-g,.6),v('kaun',F(m,1),F(m,2)-g),v('kab',F(m,2),F(m,3)-g),v('cov',F(m,3),None)],
 'A':[v('rank',-.6,F(n,1)-g,-2.6),v('funds',F(n,1),F(n,2)-g,F(n,1)-1.6),v('time',F(n,2),None)],
 'B':[v('neeche',-.6,F(o,1)-g,-2.2),['rows',F(o,1),None,800,[['📉','GIRA','38%','r',F(o,1)+.1],['📈','CHAHIYE','61%','g',F(o,2)]],205]],
 'C':[['rows',-.6,F(z,2)-g,800,[['📗','EK FUND MEIN TAX','₹9,375','g',-.5],['📕','DOOSRE FUND MEIN','₹60,000','r',F(z,1)]],205],v('donut',F(z,2),None)]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[5]],p[7],p[16]),([q[2],q[9]],q[5],q[13]),([r[9],r[10]],r[4],r[13])]
