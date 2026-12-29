import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Naukri ke saath 5 kaam'; LABEL='NAUKRI KE SAATH INCOME'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo109/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel109/audio/body.wav','''वो ग़लती है company policy ना पढ़ना >> Wo galti hai, *COMPANY POLICY* na padhna
क्योंकि कई companies में बिना बताए दूसरा काम करना मना होता है >> kyunki kai companies mein bina bataye *DOOSRA KAAM MANA* hota hai
तो पहले policy पढ़ो फिर रास्ता चुनो >> Toh *PEHLE POLICY* padho, phir raasta chuno
पहला freelancing >> Pehla, *FREELANCING*
जो काम office में करते हो >> Jo kaam *OFFICE* mein karte ho
जैसे writing design या video editing >> jaise *WRITING, DESIGN* ya *VIDEO EDITING*
वही बाहर के clients के लिए करो >> wahi bahar ke *CLIENTS* ke liye karo
दूसरा पढ़ाना >> Doosra, *PADHANA*
जो subject अच्छा आता है >> Jo *SUBJECT* achha aata hai
वो घर पर या online पढ़ाओ >> wo *GHAR PAR* ya *ONLINE* padhao
तीसरा local दुकानों की मदद >> Teesra, *LOCAL DUKAANON* ki madad
बहुत सी छोटी दुकानों को Insta page या Google listing बनाना नहीं आता >> Bahut si chhoti dukaanon ko *INSTA PAGE* ya *GOOGLE LISTING* banana nahi aata
चौथा content बनाना >> Chautha, *CONTENT* banana
जो जानते हो वो reels और videos में सिखाओ >> Jo jaante ho, wo *REELS* aur videos mein sikhao
पर audience बनने में time लगता है >> par audience banne mein *TIME LAGTA HAI*
और पाँचवाँ digital product >> Aur paanchwa, *DIGITAL PRODUCT*
जैसे notes या template >> jaise *NOTES* ya *TEMPLATE*
एक बार बनाओ और बार बार बेच सकते हो >> *EK BAAR* banao, aur *BAAR BAAR* bech sakte ho
अगर लोगों को वो काम आए >> agar logon ko wo *KAAM AAYE*
और एक बात याद रखो side income पर भी tax लगता है >> Aur ek baat yaad rakho, side income par bhi *TAX* lagta hai
वो तुम्हारी salary में जुड़ती है >> wo tumhari *SALARY* mein judti hai
तुम इनमें से कौन सा रास्ता शुरू करोगे >> Tum inmein se *KAUN SA RAASTA* shuru karoge?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1092/audio/body.wav','''ये खेल ऐसे चलता है >> Ye *KHEL* aise chalta hai
Telegram या WhatsApp पर message आता है >> *TELEGRAM* ya *WHATSAPP* par message aata hai
video like करो और घर बैठे कमाओ >> video like karo, aur *GHAR BAITHE KAMAO*
पहले दिन वो सच में तुम्हें सौ दो सौ रुपये भेज देते हैं >> Pehle din wo *SACH MEIN* tumhe *₹100-200* bhej dete hain
ताकि भरोसा बन जाए >> taaki *BHAROSA* ban jaye
फिर बोलते हैं कि बड़ा task चाहिए तो पहले पैसे जमा करो >> Phir bolte hain, bada task chahiye toh *PEHLE PAISE JAMA* karo
और app पर तुम्हारा profit बढ़ता हुआ दिखता है >> aur *APP* par tumhara *PROFIT BADHTA* hua dikhta hai
पर जब पैसे निकालने जाओ >> Par jab paise *NIKAALNE* jao
तो वो tax या unlock fee के नाम पर और पैसे माँगते हैं >> toh wo tax ya *UNLOCK FEE* ke naam par *AUR PAISE* maangte hain
और वो profit कभी असली था ही नहीं >> aur wo profit kabhi *ASLI THA HI NAHI*
तो तीन बातें याद रखो >> Toh *3 BAATEIN* yaad rakho
असली काम देने वाला तुमसे पैसे नहीं लेता वो तुम्हें पैसे देता है >> Asli kaam dene wala tumse *PAISE NAHI LETA*, wo tumhe paise deta hai
Company का नाम उसकी official website पर check करो >> Company ka naam uski *OFFICIAL WEBSITE* par check karo
और किसी को OTP या bank की detail मत दो >> Aur kisi ko *OTP* ya *BANK DETAIL* mat do
अगर पैसा जा चुका है तो तुरंत उन्नीस सौ तीस पर call करो >> Agar paisa ja chuka hai, toh turant *1930* par call karo
जितनी जल्दी करोगे पैसा रुकने का chance उतना ज़्यादा है >> jitni *JALDI* karoge, paisa rukne ka chance utna zyada hai
ये reel उस दोस्त को भेजो जो part time काम ढूँढ रहा है >> Ye reel us *DOST KO BHEJO*, jo part time kaam dhoondh raha hai
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1093/audio/body.wav','''Side income चाहे freelancing से आए या पढ़ाने से >> Side income chahe *FREELANCING* se aaye ya *PADHANE* se
वो तुम्हारी salary के साथ जुड़ती है >> wo tumhari *SALARY* ke saath judti hai
और फिर slab के हिसाब से tax लगता है >> aur phir *SLAB* ke hisaab se *TAX* lagta hai
मान लो तुम बीस percent वाले slab में हो >> Maan lo tum *20%* waale slab mein ho
और साल में एक लाख बीस हज़ार side income आई >> aur saal mein *₹1,20,000* side income aayi
तो tax बनेगा करीब चौबीस हज़ार >> toh tax banega kareeb *₹24,000*
पर एक अच्छी बात भी है >> Par ek *ACHHI BAAT* bhi hai
उस काम पर हुआ सही खर्चा जैसे software या internet >> us kaam par hua *SAHI KHARCHA*, jaise software ya internet
अक्सर income में से घटाया जा सकता है >> aksar income mein se *GHATAYA* ja sakta hai
और कई बार client पैसे देने से पहले ही tax काट लेता है >> Aur kai baar *CLIENT* paise dene se pehle hi *TAX KAAT* leta hai
जिसे TDS कहते हैं >> jise *TDS* kehte hain
वो पैसा खोता नहीं है return भरते समय वो तुम्हारे tax में गिना जाता है >> Wo paisa *KHOTA NAHI* hai, *RETURN* bharte samay wo tumhare tax mein gina jaata hai
तो आज से ये तीन आदतें बना लो >> Toh aaj se ye *3 AADATEIN* bana lo
Side income के लिए अलग bank account रखो >> Side income ke liye *ALAG ACCOUNT* rakho
हर payment में से करीब बीस percent अलग रख दो >> Har payment mein se kareeb *20% ALAG* rakh do
और हर bill संभालकर रखो >> aur *HAR BILL* sambhaalkar rakho
अब बताओ क्या तुम अपनी side income का हिसाब रखते हो >> Ab batao, kya tum apni side income ka *HISAAB* rakhte ho?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['sc',t0,t1,{'shop': 'shop9'}.get(n,n),t0]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[v('policy',.05,p[1]-g),v('mana',p[1],p[2]-g),v('warn',p[2],p[3]-g),v('n1',p[3],p[4]-g),v('office',p[4],p[6]-g),v('client',p[6],p[7]-g),v('n2',p[7],p[8]-g),v('board',p[8],p[9]-g),v('home',p[9],p[10]-g),v('n3',p[10],p[11]-g),v('shop',p[11],p[12]-g),v('n4',p[12],p[13]-g),v('phone',p[13],p[14]-g),v('foll',p[14],p[15]-g),v('n5',p[15],p[16]-g),v('notes',p[16],p[17]-g),v('money',p[17],p[18]-g),v('once',p[18],p[19]-g),v('tax',p[19],p[21]-g),v('doors',p[21],p[22]-g),['pill',p[22],p[23]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[23],None]],[
 v('chat',.05,q[1]-g),['rows',q[1],q[3]-g,800,[['💬','MESSAGE','VIDEO LIKE KARO','b',q[1]],['🏠','GHAR BAITHE','KAMAO ₹₹₹','y',q[2]]],205],['num',q[3],q[4]-g,'₹200',540,860,280,'g'],v('paid',q[4],q[5]-g),v('ask',q[5],q[6]-g),['rows',q[6],q[7]-g,860,[['📱','APP PAR PROFIT','₹8,400 ↑','g',q[6]+.1]],205],v('locked',q[7],q[8]-g),['rows',q[8],q[9]-g,800,[['🧾','TAX KE NAAM PAR','AUR PAISE','r',q[8]],['🔓','UNLOCK FEE','AUR PAISE','r',q[8]+.8]],205],['stamp',q[9],q[10]-g,'SAB NAKLI',540,880,140,'r'],
 ['clist',q[10],q[14]-g,'YAAD RAKHO',540,680,860,[['ASLI KAAM PAISE NAHI LETA',1,q[11]],['OFFICIAL SITE CHECK KARO',1,q[12]],['OTP MAT DO',1,q[13]]]],['num',q[14],q[16]-g,'1930',540,840,290,'g'],['stamp',q[14]+1.2,q[16]-g,'TURANT CALL',540,1110,88,'y'],['emo',q[16],q[17]-g,'📲',540,800,260],['pill',q[16]+.2,q[17]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',q[17],None]],[
 v('client',.05,.05+1.3),v('board',1.4,r[1]-g),v('tax',r[1],r[3]-g),['rows',r[3],r[6]-g,740,[['📊','TUMHARA SLAB','20%','b',r[3]],['💼','SIDE INCOME','₹1,20,000','g',r[4]],['🧾','TAX KAREEB','₹24,000','r',r[5]]],190],em(r,6,7,'😌'),['rows',r[7],r[9]-g,800,[['💻','SOFTWARE','KHARCHA','y',r[7]+.8],['🌐','INTERNET','KHARCHA','y',r[7]+1.5]],205],['rows',r[9],r[11]-g,800,[['🤝','CLIENT NE KAATA','TDS','r',r[9]],['✅','TUMHARE TAX MEIN','GINA JAYEGA','g',r[10]]],205],v('itr',r[11],r[12]-g),
 ['clist',r[12],r[16]-g,'3 AADATEIN',540,680,860,[['ALAG BANK ACCOUNT',1,r[13]],['20% ALAG RAKHO',1,r[14]],['HAR BILL SAMBHALO',1,r[15]]]],v('notes',r[16],r[17]-g),['pill',r[17],r[18]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',r[18],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='sc': e[4]=round(e[1],2)
B=[[(0,'SABSE PEHLE','COMPANY POLICY','PADHO','r'),(p[3]-g,'RAASTA 1','JO AATA HAI','FREELANCING','b'),(p[7]-g,'RAASTA 2','GHAR YA ONLINE','PADHANA','g'),(p[10]-g,'RAASTA 3','CHHOTI DUKAAN KO','ONLINE LAO','y'),(p[12]-g,'RAASTA 4','JO JAANTE HO','WO SIKHAO','b'),(p[15]-g,'RAASTA 5','EK BAAR BANAO','BAAR BAAR BECHO','y'),(p[19]-g,'YAAD RAKHO','SIDE INCOME PAR','BHI TAX','r'),(p[21]-g,'SAWAAL','TUMHARA RAASTA','KAUN SA?','y')],
 [(0,'KHEL KAISE','VIDEO LIKE KARO','PAISE KAMAO?','y'),(q[3]-g,'PEHLA DIN','₹100-200 DEKAR','BHAROSA BANAYA','g'),(q[5]-g,'PHIR','PEHLE TUM','PAISE DAALO','r'),(q[7]-g,'NIKAALNE GAYE','AUR PAISE','MAANGE','r'),(q[10]-g,'BACHNE KE LIYE','YE 3 BAATEIN','YAAD RAKHO','g'),(q[14]-g,'PAISA GAYA?','TURANT CALL','1930','g'),(q[16]-g,'BHEJO','US DOST KO','JO KAAM DHOONDHE','y')],
 [(0,'TAX KA RULE','SALARY + SIDE','DONO JUDTE HAIN','r'),(r[3]-g,'MISAAL','₹1.2 LAKH PAR','TAX ₹24,000','r'),(r[6]-g,'ACHHI BAAT','SAHI KHARCHA','GHATA SAKTE HO','g'),(r[9]-g,'TDS KYA HAI','CLIENT NE','TAX KAATA?','y'),(r[12]-g,'AAJ SE','3 AADATEIN','BANA LO','g'),(r[16]-g,'SAWAAL','SIDE INCOME KA','HISAAB HAI?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel109/audio/hookM.wav','''नौकरी के साथ extra income चाहिए >> *NAUKRI* ke saath *EXTRA INCOME* chahiye?
तो ये पाँच रास्ते हैं >> Toh ye *5 RAASTE* hain
और इनमें बड़ा पैसा नहीं skill लगती है >> aur inmein bada paisa nahi, *SKILL* lagti hai
पर एक ग़लती पहले सुन लो >> Par *EK GALTI* pehle sun lo
जिससे side income के चक्कर में तुम्हारी असली नौकरी भी जा सकती है >> jisse side income ke chakkar mein, tumhari *ASLI NAUKRI* bhi ja sakti hai!'''),
 A=mk('hookA','reel109/audio/hookA.wav','''Office में जो काम रोज़ करते हो >> *OFFICE* mein jo kaam roz karte ho
वही काम तुम्हें दूसरी income दे सकता है >> wahi kaam tumhe *DOOSRI INCOME* de sakta hai!
बस शुरू करने से पहले एक चीज़ ज़रूर check करना >> Bas shuru karne se pehle *EK CHEEZ* zaroor check karna'''),
 B=mk('hookB','reel1092/audio/hookB.wav','''घर बैठे काम मिल रहा है >> *GHAR BAITHE* kaam mil raha hai
और काम देने वाला पहले तुमसे ही पैसे माँग रहा है >> aur kaam dene wala pehle *TUMSE HI PAISE* maang raha hai?
तो रुक जाओ वो job नहीं scam है >> Toh ruk jao, wo job nahi, *SCAM* hai!'''),
 C=mk('hookC','reel1093/audio/hookC.wav','''Side income के दस हज़ार आए >> *SIDE INCOME* ke *₹10,000* aaye
और तुमने सोचा इस पर tax नहीं लगता >> aur tumne socha, is par *TAX NAHI* lagta?
यही ग़लती बाद में notice बन सकती है >> Yahi galti baad mein *NOTICE* ban sakti hai!'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('NAUKRI KE SAATH','5 RAASTE','g'),'A':('OFFICE WALA KAAM','DOOSRI INCOME?','g'),'B':('JOB YA SCAM?','PEHLE PAISE MAANGE','r'),'C':('SIDE INCOME PAR','TAX NAHI LAGTA?','r')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('laptop',-.6,F(m,1)-g,.2),v('doors',F(m,1),F(m,2)-g),v('skill',F(m,2),F(m,3)-g),v('warn',F(m,3),F(m,4)-g),v('mana',F(m,4),None)],
 'A':[v('office',-.6,F(n,1)-g,-.9),v('client',F(n,1),F(n,2)-g),v('policy',F(n,2),None)],
 'B':[v('home',-.6,F(o,1)-g,-.9),v('ask',F(o,1),F(o,2)-g,F(o,1)-1.2),['stamp',F(o,2),None,'SCAM!',540,880,190,'r']],
 'C':[['num',-.6,F(z,1)-g,'₹10,000',540,860,220,'g'],v('tax',F(z,1),F(z,2)-g),['stamp',F(z,2),None,'NOTICE?',540,880,150,'r']]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[1],p[14]],p[17],p[21]),([q[5],q[9]],q[10],q[16]),([r[5]],r[7],r[16])]
