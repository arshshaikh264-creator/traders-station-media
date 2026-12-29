import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='IPO fail, paisa kahan'; LABEL='IPO KA PAISA'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo110/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel110/audio/body.wav','''बड़े IPO में SEBI का नियम है >> Bade IPO mein *SEBI KA NIYAM* hai
कि कम से कम नब्बे percent subscription मिलना चाहिए >> ki kam se kam *90% SUBSCRIPTION* milna chahiye
नहीं तो IPO fail माना जाता है >> nahi toh *IPO FAIL* maana jaata hai
अब तुम्हारे पैसे की बात करते हैं >> Ab *TUMHARE PAISE* ki baat karte hain
अगर UPI या ASBA से apply किया था >> Agar *UPI YA ASBA* se apply kiya tha
तो पैसा कटा ही नहीं था वो तुम्हारे account में बस block था >> toh paisa *KATA HI NAHI* tha, wo account mein bas *BLOCK* tha
IPO fail होने पर वो block हट जाता है >> IPO fail hone par wo *BLOCK HAT* jaata hai
और तुम वो पैसा फिर से use कर सकते हो >> aur tum wo paisa *PHIR SE USE* kar sakte ho
और अगर bank block हटाने में देर करे >> Aur agar *BANK* block hataane mein *DER* kare
तो rule में हर दिन के कम से कम सौ रुपये का compensation भी है >> toh rule mein *HAR DIN* ke kam se kam *₹100* ka compensation bhi hai
पिछले साल December में Phytochem Remedies का SME IPO >> Pichle saal December mein *PHYTOCHEM REMEDIES* ka SME IPO
ऐसे ही वापस लेना पड़ा था >> aise hi *WAPAS* lena pada tha
अब SEBI board ने SME IPO के लिए भी >> Ab *SEBI BOARD* ne SME IPO ke liye bhi
नब्बे percent वाला नियम मंज़ूर किया है >> *90%* waala niyam manzoor kiya hai
पर ये notification आने के बाद ही लागू होगा >> par ye *NOTIFICATION* aane ke baad hi laagu hoga
तो अगली बार apply करने से पहले >> Toh agli baar *APPLY* karne se pehle
subscription और company के numbers दोनों देखो >> *SUBSCRIPTION* aur company ke *NUMBERS* dono dekho
तुम्हारा पैसा कभी IPO में अटका है >> Tumhara paisa kabhi IPO mein *ATKA* hai?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1102/audio/body.wav','''बाईस December को SEBI board ने >> *22 DECEMBER* ko SEBI board ne
SME IPO के चार नियम बदलने की मंज़ूरी दी >> SME IPO ke *4 NIYAM* badalne ki manzoori di
पहला minimum application दो लाख से घटकर एक लाख >> Pehla, minimum application ₹2 lakh se ghatkar *₹1 LAKH*
यानी पच्चीस पच्चीस हज़ार के चार lot >> yaani *₹25,000* ke 4 lot
दूसरा कम से कम नब्बे percent subscription चाहिए >> Doosra, kam se kam *90% SUBSCRIPTION* chahiye
नहीं तो IPO fail >> nahi toh *IPO FAIL*
तीसरा shares कम से कम पाँच सौ लोगों को मिलने चाहिए >> Teesra, shares kam se kam *500 LOGON* ko milne chahiye
पहले ये दो सौ था >> pehle ye *200* tha
और चौथा company का operating profit कम से कम तीन करोड़ होना चाहिए >> Aur chautha, company ka *OPERATING PROFIT* kam se kam *₹3 CRORE* hona chahiye
पहले ये एक करोड़ था >> pehle ye *₹1 CRORE* tha
पर दो बातें याद रखना >> Par *2 BAATEIN* yaad rakhna
पहली ये नियम notification के बाद लागू होंगे >> Pehli, ye niyam *NOTIFICATION* ke baad laagu honge
तो अभी पुराने नियम ही चल रहे हैं >> toh abhi *PURANE NIYAM* hi chal rahe hain
दूसरी entry सस्ती हुई है पर risk वही है >> Doosri, *ENTRY SASTI* hui hai, par *RISK WAHI* hai
क्योंकि छोटी company के share में खरीदार कम होते हैं >> kyunki chhoti company ke share mein *KHAREEDAR KAM* hote hain
और गिरने पर बेचना मुश्किल हो सकता है >> aur girne par *BECHNA MUSHKIL* ho sakta hai
एक लाख लगाकर share आधा हुआ तो पचास हज़ार गए >> ₹1 lakh lagakar share aadha hua, toh *₹50,000 GAYE*
तुम SME IPO में apply करोगे या नहीं >> Tum SME IPO mein *APPLY KAROGE* ya nahi?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1103/audio/body.wav','''सबसे पहले तारीख गिनो >> Sabse pehle *TAREEKH* gino
IPO बंद होने के बाद पहले working day पर allotment तय होता है >> IPO band hone ke baad *PEHLE* working day par *ALLOTMENT* tay hota hai
दूसरे दिन तक block हटना चाहिए >> *DOOSRE DIN* tak *BLOCK* hatna chahiye
और तीसरे दिन share list होता है >> aur *TEESRE DIN* share *LIST* hota hai
दूसरी चीज़ अपनी bank app में देखो >> Doosri cheez, apni *BANK APP* mein dekho
कि पैसा कटा है या बस lien में है >> ki paisa kata hai, ya bas *LIEN* mein hai
lien मतलब block है कटा नहीं >> lien matlab *BLOCK* hai, *KATA NAHI*
तीसरी चीज़ UPI app में जाकर देखो >> Teesri cheez, *UPI APP* mein jaakar dekho
कि IPO का mandate अभी भी active है या नहीं >> ki IPO ka *MANDATE* abhi bhi active hai ya nahi
फिर भी पैसा अटका है >> Phir bhi paisa *ATKA* hai
तो registrar की site पर allotment status देखो >> toh *REGISTRAR* ki site par allotment status dekho
और फिर bank में complaint डालो >> aur phir *BANK* mein *COMPLAINT* daalo
Bank से काम ना बने तो SEBI की SCORES site पर शिकायत कर सकते हो >> Bank se kaam na bane, toh SEBI ki *SCORES* site par shikayat kar sakte ho
और देर की भरपाई भी है >> Aur *DER KI BHARPAI* bhi hai
हर दिन सौ रुपये या साल का पंद्रह percent जो भी ज़्यादा हो >> har din *₹100*, ya saal ka *15%*, jo bhi zyada ho
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो हर IPO में apply करता है >> jo *HAR IPO* mein apply karta hai
और follow कर लो >> aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,{'board': 'board0', 'risk': 'risk0', 'kab': 'notif'}.get(n,n),t0]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[['emo',.05,p[1]-g,'📜',540,850,300],['stamp',.7,p[1]-g,'SEBI KA RULE',540,1130,88,'b'],['gauge',p[1],p[2]-g,540,860,90,'g',p[1]+.1,''],['gauge',p[2],p[3]-g,540,790,60,'r',p[2]-.3,''],['stamp',p[2]+.9,p[3]-g,'IPO FAIL',540,1175,92,'r'],['emo',p[3],p[4]-g,'💰',540,900,340],['two',p[4],p[5]-g,900,[['UPI','se apply','g',p[4]+.1],['ASBA','bank se apply','b',p[4]+.6]]],['bal',p[5],p[6]-g,540,890,'block',p[5]+.6],['lock',p[6],p[7]-g,540,960,1.25,p[6]+.8],['bal',p[7],p[8]-g,540,890,'free',p[7]+.3],['emo',p[8],p[9]-g,'🏦',540,860,300],['stamp',p[8]+.5,p[9]-g,'DER HO GAYI?',540,1130,84,'r'],['num',p[9],p[10]-g,'₹100',540,900,290,'g'],['stamp',p[9]+.7,p[10]-g,'HAR DIN KA',540,1110,88,'y'],['iform',p[10],p[12]-g,540,890,'PHYTOCHEM REMEDIES',['SME IPO','DEC 2025'],[p[10]+.4,'APPLY KHULA','g'],[p[11]+.3,'IPO WAPAS','r']],['rows',p[12],p[14]-g,800,[['🏢','BADA IPO','90%','g',p[12]+.1],['🏭','SME IPO','90% (NAYA)','y',p[13]]],205],['emo',p[14],p[15]-g,'🔔',540,850,290],['stamp',p[14]+.5,p[15]-g,'ABHI LAAGU NAHI',540,1130,80,'r'],['clist',p[15],p[17]-g,'APPLY SE PEHLE',540,690,860,[['SUBSCRIPTION KITNA?',1,p[16]],['COMPANY KE NUMBERS',1,p[16]+.8]]],em(p,17,18,'🤔'),['pill',p[18],p[19]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[19],None]],[
 v('board',.05,q[2]-g),v('t2',q[2],q[2]+1.4),v('lakh',q[2]+1.45,q[3]-g),v('lots',q[3],q[4]-g),v('t1',q[4],q[5]-g),v('fail',q[5],q[6]-g),v('t3',q[6],q[7]-g),v('dots',q[7],q[8]-g),v('t4',q[8],q[10]-g),em(q,10,11,'📌'),v('kab',q[11],q[13]-g),v('easy',q[13],q[13]+1.5),v('risk',q[13]+1.55,q[14]-g),v('nobuy',q[14],q[16]-g),['num',q[16],q[17]-g,'-₹50,000',540,860,200,'r'],['clist',q[17],q[18]-g,'SME IPO?',540,740,860,[['APPLY KARUNGA',1,q[17]+.4],['NAHI KARUNGA',0,q[17]+1.0]]],['pill',q[18],q[19]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',q[19],None]],[
 em(r,0,1,'⏳'),['rows',r[1],r[4]-g,740,[['1️⃣','PEHLA DIN','ALLOTMENT TAY','b',r[1]],['2️⃣','DOOSRA DIN','BLOCK HATEGA','g',r[2]],['3️⃣','TEESRA DIN','LISTING','y',r[3]]],190],['bal',r[4],r[7]-g,540,890,'block',r[4]+.8],v('upi',r[7],r[8]-g),['rows',r[8],r[9]-g,860,[['📲','IPO MANDATE','ACTIVE?','y',r[8]+.1]],205],em(r,9,10,'😟'),['clist',r[10],r[13]-g,'PHIR BHI ATKA HAI?',540,680,860,[['REGISTRAR SITE',1,r[10]+.1],['BANK MEIN COMPLAINT',1,r[11]],['SEBI SCORES',1,r[12]]]],
 em(r,13,14,'💸'),['rows',r[14],r[15]-g,800,[['⏰','HAR DIN','₹100','g',r[14]],['📈','YA SAAL KA','15%','y',r[14]+1.2]],205],v('dost',r[15],r[17]-g),['follow',r[17],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(0,'SEBI KA NIYAM','90% NAHI MILA','IPO FAIL','r'),(p[3]-g,'TUMHARA PAISA','KATA NAHI THA','BAS BLOCK THA','y'),(p[6]-g,'IPO FAIL HUA','BLOCK HATA','PAISA FREE','g'),(p[8]-g,'BANK NE DER KI?','HAR DIN KA','₹100','g'),(p[10]-g,'DECEMBER 2025','ASLI EXAMPLE','IPO WAPAS','r'),(p[12]-g,'NAYA NIYAM','SME IPO MEIN BHI','90% CHAHIYE','b'),(p[15]-g,'APPLY SE PEHLE','YE 2 CHEEZEIN','DEKHO','g'),(p[17]-g,'SAWAAL','IPO MEIN PAISA','KABHI ATKA?','y')],
 [(0,'SEBI BOARD','SME IPO KE','4 NAYE NIYAM','b'),(q[2]-g,'NIYAM 1','₹2 LAKH NAHI','AB ₹1 LAKH','g'),(q[4]-g,'NIYAM 2','90% SE KAM','IPO FAIL','r'),(q[6]-g,'NIYAM 3','200 NAHI','500 LOG','y'),(q[8]-g,'NIYAM 4','PROFIT KAM SE KAM','₹3 CRORE','g'),(q[10]-g,'PAR RUKO','ABHI PURANE','NIYAM CHALENGE','r'),(q[13]-g,'DHYAN DO','ENTRY SASTI','RISK WAHI','r'),(q[17]-g,'SAWAAL','SME IPO MEIN','APPLY KAROGE?','y')],
 [(0,'CHECK 1','TAREEKH GINO','3 DIN KA HISAAB','b'),(r[4]-g,'CHECK 2','KATA HAI YA','LIEN MEIN HAI?','y'),(r[7]-g,'CHECK 3','UPI APP MEIN','MANDATE DEKHO','g'),(r[9]-g,'PHIR BHI ATKA?','SHIKAYAT','YAHAN KARO','r'),(r[13]-g,'TUMHARA HAQ','DER KI','BHARPAI','g'),(r[15]-g,'BHEJO','US DOST KO','JO IPO BHARE','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel110/audio/hookM.wav','''IPO में apply किया और company ने IPO ही cancel कर दिया >> IPO mein *APPLY* kiya, aur company ne IPO hi *CANCEL* kar diya!
तो तुम्हारे पंद्रह हज़ार कहाँ गए >> Toh tumhare *₹15,000* kahan gaye?
ऐसा पिछले साल सच में हुआ था >> Aisa *PICHLE SAAL* sach mein hua tha
क्योंकि उस IPO को सिर्फ करीब साठ percent application मिले थे >> kyunki us IPO ko sirf kareeb *60%* application mile the!'''),
 A=mk('hookA','reel110/audio/hookA.wav','''IPO में apply करते ही balance से पंद्रह हज़ार गायब दिखे >> IPO mein apply karte hi balance se *₹15,000 GAAYAB* dikhe
पर वो पैसा कहीं गया ही नहीं >> par wo paisa *KAHIN GAYA HI NAHI!*
और अगर वही IPO fail हो जाए तो >> Aur agar wahi *IPO FAIL* ho jaye, toh?'''),
 B=mk('hookB','reel1102/audio/hookB.wav','''SME IPO में अब दो लाख नहीं एक लाख से entry मिलेगी >> SME IPO mein ab ₹2 lakh nahi, *₹1 LAKH* se entry milegi
पर सस्ती entry का मतलब कम risk नहीं है >> Par *SASTI ENTRY* ka matlab *KAM RISK NAHI* hai!'''),
 C=mk('hookC','reel1103/audio/hookC.wav','''IPO नहीं मिला पर पैसा अभी भी block है >> IPO nahi mila, par paisa abhi bhi *BLOCK* hai?
तो बस इंतज़ार मत करो ये तीन चीज़ें check करो >> Toh bas intezaar mat karo, ye *3 CHEEZEIN* check karo!'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('IPO CANCEL!','₹15,000 KAHAN GAYE?','r'),'A':('BALANCE SE GAAYAB','PAISA GAYA KAHAN?','y'),'B':('SME IPO AB','₹1 LAKH MEIN?','g'),'C':('IPO NAHI MILA','PAISA ABHI BHI BLOCK?','r')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[['iform',-.6,F(m,1)-g,540,890,'IPO APPLICATION',['Amount','₹15,000'],[-.6,'APPLIED ✓','g'],[F(m,1)-1.6,'IPO CANCEL','r']],['bal',F(m,1),F(m,2)-g,540,890,'gone',F(m,1)+.4],['iform',F(m,2),F(m,3)-g,540,890,'ASLI EXAMPLE',['SME IPO','DEC 2025'],[F(m,2)+.7,'IPO WAPAS','r']],['gauge',F(m,3),None,540,850,60,'r',F(m,3)+.2,'~']],
 'A':[['bal',-.6,F(n,1)-g,540,890,'gone',.5],['bal',F(n,1),F(n,2)-g,540,890,'block',F(n,1)+.5],['iform',F(n,2),None,540,890,'IPO APPLICATION',['Amount','₹15,000'],[F(n,2)+.6,'IPO FAIL','r']]],
 'B':[v('lakh',-.6,F(o,1)-g,-.6),v('risk',F(o,1),None)],
 'C':[['bal',-.6,F(z,1)-g,540,890,'block',-.3],['clist',F(z,1),None,'YE CHECK KARO',540,680,860,[['TAREEKH',1,F(z,1)+.3],['BANK APP',1,F(z,1)+.7],['UPI MANDATE',1,F(z,1)+1.1]]]]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[2],p[8]],p[6],p[15]),([q[5],q[13]],q[2],q[17]),([r[9]],r[4],r[13])]
