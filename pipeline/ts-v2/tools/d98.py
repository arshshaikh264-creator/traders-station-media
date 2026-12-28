import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Oswal Cables IPO: kamaai aur karz dono dekho'; LABEL='IPO CHECK'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo98/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])   # 'spoken >> shown'
a=mk('body','reel98/audio/body.wav','''बात हो रही है >> *BAAT* ho rahi hai
Oswal Cables के IPO की >> *OSWAL CABLES* ke IPO ki!
ये company बिजली के conductor >> Ye company bijli ke *CONDUCTOR*
और power cable बनाती है >> aur *POWER CABLE* banati hai
Price band है >> *PRICE BAND* hai
सौ से एक सौ छह रुपये >> *₹100* se *₹106*
एक lot में मिलेंगे >> Ek *LOT* mein milenge
एक सौ इकतालीस share >> *141 SHARE*
लेकिन अब असली twist देखो >> Lekin ab asli *TWIST* dekho!
पूरे साल का profit >> Poore saal ka *PROFIT*
करीब उनतीस करोड़ रुपये >> kareeb *₹29 CRORE*
और इस साल >> Aur *IS SAAL*
सिर्फ छह महीने में >> sirf *6 MAHINE* mein
सीधा चवालीस करोड़ >> seedha *₹44 CRORE!*
लेकिन कर्ज़ भी बढ़ा >> Lekin *KARZ* bhi badha
मार्च में दो सौ तैंतीस करोड़ था >> March mein *₹233 CRORE* tha
सितंबर में तीन सौ चौदह करोड़ हो गया >> September mein *₹314 CRORE* ho gaya!
और share महंगा है या सस्ता >> Aur share *MEHENGA* hai ya *SASTA?*
एक सौ छह रुपये पर >> *₹106* par
ये पिछले साल की कमाई का >> ye pichhle saal ki *KAMAAI* ka
करीब उनहत्तर गुना माँग रहा है >> kareeb *69 GUNA* maang raha hai
यानी growth भी है >> Yaani *GROWTH* bhi hai
और कर्ज़ भी >> aur *KARZ* bhi
IPO अट्ठाईस से तीस दिसंबर >> IPO *28 SE 30 DECEMBER*
तक खुला है >> tak *KHULA* hai
ये apply या avoid >> Ye *APPLY* ya *AVOID*
की सलाह नहीं है >> ki *SALAAH NAHI* hai
तुम पहले क्या देखते हो >> Tum pehle *KYA DEKHTE HO?*
Profit या कर्ज़ >> *PROFIT,* ya *KARZ?*
Comment करो >> *COMMENT* karo
और follow कर लो >> Aur *FOLLOW* kar lo''')
b=mk('bodyB','reel982/audio/body.wav','''कर्ज़ हमेशा >> *KARZ* hamesha
बुरा नहीं होता >> *BURA NAHI* hota
बस तीन सवाल पूछो >> Bas *3 SAWAAL* poocho!
पहला सवाल >> *PEHLA* sawaal
कर्ज़ कमाई से >> Karz *KAMAAI* se
कितना बड़ा है >> *KITNA BADA* hai?
Oswal Cables का कर्ज़ >> *OSWAL CABLES* ka karz
तीन सौ चौदह करोड़ >> *₹314 CRORE*
और छह महीने का profit >> Aur *6 MAHINE* ka profit
चवालीस करोड़ >> *₹44 CRORE*
दूसरा सवाल >> *DOOSRA* sawaal
माल बिका >> *MAAL BIKA*
पर पैसा आया क्या >> par *PAISA AAYA* kya?
करीब तीन सौ सत्तर करोड़ रुपये >> Kareeb *₹370 CRORE*
अभी customers से >> abhi *CUSTOMERS* se
आना बाकी है >> aana *BAAKI* hai!
मार्च में ये >> *MARCH* mein ye
करीब दो सौ तीस करोड़ था >> kareeb *₹230 CRORE* tha
तीसरा सवाल >> *TEESRA* sawaal
IPO का पैसा कहाँ जाएगा >> IPO ka paisa *KAHAN JAAYEGA?*
तीन सौ करोड़ company को मिलेंगे >> *₹300 CRORE* company ko milenge
उसमें से करीब >> Usme se kareeb
एक सौ उन्यासी करोड़ नए project में >> *₹179 CRORE* naye project mein
और अड़तालीस करोड़ तक >> aur *₹48 CRORE* tak
कर्ज़ चुकाने में >> *KARZ CHUKANE* mein
यानी कर्ज़ पूरा >> Yaani karz *POORA*
खत्म नहीं होगा >> *KHATAM NAHI* hoga
ये सब पता कहाँ चलेगा >> Ye sab pata *KAHAN* chalega?
RHP में >> *RHP* mein!
SEBI की website पर >> *SEBI* ki website par
बिल्कुल free >> bilkul *FREE*
ये apply या avoid >> Ye *APPLY* ya *AVOID*
की सलाह नहीं है >> ki *SALAAH NAHI* hai
फैसला तुम्हारा है >> *FAISLA* tumhara hai
Save कर लो >> *SAVE* kar lo
अगले IPO में काम आएगा >> agle *IPO* mein kaam aayega
और follow कर लो >> Aur *FOLLOW* kar lo''')
c=mk('bodyC','reel983/audio/body.wav','''सोलह दिसंबर को >> *16 DECEMBER* ko
SEBI ने registered companies से कहा >> *SEBI* ne registered companies se kaha
GMP मत छापो >> *GMP MAT CHHAPO!*
GMP होता क्या है >> *GMP* hota kya hai?
Grey market premium >> *GREY MARKET* premium
Listing से पहले >> *LISTING* se pehle
कुछ लोग बाज़ार के बाहर >> kuch log *BAZAAR KE BAHAR*
share का दाम लगाते हैं >> share ka *DAAM* lagate hain
ना ये exchange का number है >> Na ye *EXCHANGE* ka number hai
ना इस पर कोई नियम >> na is par koi *NIYAM*
ना कोई guarantee >> na koi *GUARANTEE*
तो GMP के बिना >> Toh *GMP KE BINA*
IPO कैसे देखें >> IPO *KAISE DEKHEIN?*
तीन number देखो >> *3 NUMBER* dekho!
Oswal Cables का example लेते हैं >> *OSWAL CABLES* ka example lete hain
पहला number profit >> Pehla number, *PROFIT*
पूरे साल में उनतीस करोड़ >> Poore saal mein *₹29 CRORE*
और अगले छह महीने में >> aur agle *6 MAHINE* mein
चवालीस करोड़ >> *₹44 CRORE*
दूसरा number कर्ज़ >> Doosra number, *KARZ*
दो सौ तैंतीस से बढ़कर >> *₹233* se badhkar
तीन सौ चौदह करोड़ >> *₹314 CRORE*
तीसरा number दाम >> Teesra number, *DAAM*
Share पिछले साल की कमाई का >> Share pichhle saal ki *KAMAAI* ka
करीब उनहत्तर गुना माँग रहा है >> kareeb *69 GUNA* maang raha hai
ये तीनों number कहाँ मिलेंगे >> Ye teeno number *KAHAN MILENGE?*
Company के RHP में >> Company ke *RHP* mein
Andaaza नहीं >> *ANDAAZA NAHI*
document देखो >> *DOCUMENT* dekho!
ये सिर्फ सीखने के लिए है >> Ye sirf *SEEKHNE* ke liye hai
apply या avoid की सलाह नहीं >> *APPLY* ya *AVOID* ki salaah nahi
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो सिर्फ GMP देखता है >> jo sirf *GMP* dekhta hai
और follow कर लो >> Aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
HT=dict(pyl=640,lot=640,plant=570,cond=630,cable=640,band=570,lots=560,p29=640,p44=640,k233=620,k314=620,cal=600)
v=lambda n,t0,t1,st=None,y=915,h=None: ['refp',t0,t1,'v_'+n,540,y,h or HT[n],0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
E=[[
 v('plant',.05,p[2]-g),v('cond',p[2],p[3]-g),v('cable',p[3],p[4]-g),v('band',p[4],p[6]-g,p[5]-.4),v('lots',p[6],p[8]-g,p[7]-.6),
 ['emo',p[8],p[9]-g,'🔍',540,900,300],
 v('p29',p[9],p[11]-g,p[9]-.35),v('p44',p[11],p[14]-g,p[13]-1.5),
 v('k233',p[14],p[16]-g),v('k314',p[16],p[17]-g,p[16]+.1),['pill',p[16]+.9,p[17]-g,'+₹81 CRORE',540,1262,60,'r'],
 ['emo',p[17],p[18]-g,'⚖️',540,900,300],['rows',p[18],p[20]-g,800,[['🏷️','EK SHARE KA DAAM','₹106','y',p[18]],['💰','SAAL KI KAMAAI','₹1.53','b',p[19]]],205],
 ['num',p[20],p[21]-g,'69 GUNA',540,760,170,'r'],['emo',p[20]+.15,p[21]-g,'⚖️',540,1040,185],['pill',p[20]+.4,p[21]-g,'P/E RATIO',540,1262,50,'y'],
 ['rows',p[21],p[23]-g,800,[['📈','GROWTH','TEZ','g',p[21]],['🏦','KARZ','TEZ','r',p[22]]],205],
 v('cal',p[23],p[25]-g),['clist',p[25],p[27]-g,'YE SALAAH NAHI HAI',540,740,820,[['APPLY KARO',0,p[25]+.2],['AVOID KARO',0,p[25]+.6]]],
 ['num',p[27],p[29]-g,'PROFIT?',540,810,170,'g'],['num',p[28],p[29]-g,'KARZ?',540,1060,170,'r'],['pill',p[29],p[30]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[30],None]],[
 v('cable',.05,q[2]-g),['emo',q[2],q[3]-g,'🤔',540,900,300],
 ['emo',q[3],q[6]-g,'1️⃣',540,790,230],['stamp',q[4],q[6]-g,'KARZ vs KAMAAI',540,1070,72,'y'],
 v('k314',q[6],q[8]-g,q[6]+.1),['rows',q[8],q[10]-g,800,[['🏦','KUL KARZ','₹314 CR','r',q[8]],['💰','6 MAHINE KA PROFIT','₹44 CR','g',q[9]]],205],
 ['emo',q[10],q[13]-g,'2️⃣',540,790,230],['stamp',q[11],q[13]-g,'PAISA AAYA KYA?',540,1070,70,'y'],
 ['num',q[13],q[16]-g,'₹370 CR',540,770,190,'r'],['emo',q[13]+.2,q[16]-g,'👥',540,1030,180],['pill',q[14],q[16]-g,'CUSTOMERS SE AANA BAAKI',540,1250,48,'y'],
 ['rows',q[16],q[18]-g,800,[['📅','MARCH','₹230 CR','b',q[16]],['📅','SEPTEMBER','₹370 CR','r',q[17]+.3]],205],
 ['emo',q[18],q[20]-g,'3️⃣',540,790,230],['stamp',q[19],q[20]-g,'PAISA KAHAN JAAYEGA?',540,1070,60,'y'],
 v('plant',q[20],q[22]-g),['pill',q[20]+.4,q[22]-g,'COMPANY KO ₹300 CRORE',540,650,48,'g'],
 ['rows',q[22],q[25]-g,800,[['🏗️','NAYA PROJECT','₹179 CR','g',q[22]],['🏦','KARZ CHUKANA','₹48 CR TAK','b',q[23]]],205],
 v('k314',q[25],q[27]-g,q[25]-.4),['stamp',q[26],q[27]-g,'POORA KHATAM NAHI',540,1258,58,'r'],
 ['emo',q[27],q[28]-g,'🤔',540,900,290],['emo',q[28],q[31]-g,'📄',540,838,240],['pill',q[30],q[31]-g,'SEBI KI WEBSITE · FREE',540,1235,52,'y'],
 ['clist',q[31],q[33]-g,'YE SALAAH NAHI HAI',540,740,820,[['APPLY KARO',0,q[31]+.2],['AVOID KARO',0,q[31]+.6]]],v('lot',q[33],q[34]-g),
 ['emo',q[34],q[36]-g,'🔖',540,800,260],['pill',q[34]+.2,q[36]-g,'SAVE KAR LO',540,1080,64,'g'],['follow',q[36],None]],[
 ['emo',.05,r[2]-g,'🏛️',540,770,250],['num',.1,r[2]-g,'16 DECEMBER',540,1255,112,'y'],['num',r[2],r[3]-g,'GMP',540,850,220,'r'],['stamp',r[2]+.3,r[3]-g,'MAT CHHAPO!',540,1090,86,'r'],
 ['num',r[3],r[5]-g,'GMP = ?',540,770,180,'y'],['emo',r[3]+.2,r[5]-g,'🔍',540,1030,180],['pill',r[4],r[5]-g,'GREY MARKET PREMIUM',540,1258,44,'b'],
 v('band',r[5],r[8]-g,r[7]-.5),['pill',r[6],r[8]-g,'BAZAAR KE BAHAR KA DAAM',540,1262,48,'r'],
 ['clist',r[8],r[11]-g,'GMP KE PAAS NAHI HAI',540,700,860,[['EXCHANGE KA NUMBER',0,r[8]+.3],['KOI NIYAM',0,r[9]],['GUARANTEE',0,r[10]]]],
 v('pyl',r[11],r[13]-g),['emo',r[13],r[14]-g,'3️⃣',540,900,300],v('plant',r[14],r[15]-g),
 v('p29',r[15],r[17]-g,r[15]-.35),v('p44',r[17],r[19]-g,r[18]-1.6),v('k233',r[19],r[21]-g),v('k314',r[21],r[22]-g),
 v('lot',r[22],r[23]-g),['rows',r[23],r[24]-g,800,[['🏷️','EK SHARE KA DAAM','₹106','y',r[23]],['💰','SAAL KI KAMAAI','₹1.53','b',r[23]+.5]],205],
 ['num',r[24],r[25]-g,'69 GUNA',540,760,170,'r'],['emo',r[24]+.15,r[25]-g,'⚖️',540,1040,185],['pill',r[24]+.4,r[25]-g,'P/E RATIO',540,1262,50,'y'],
 ['emo',r[25],r[26]-g,'🤔',540,900,290],['emo',r[26],r[27]-g,'📄',540,900,300],
 ['rows',r[27],r[29]-g,800,[['🎲','ANDAAZA','NAHI','r',r[27]],['📄','DOCUMENT','DEKHO','g',r[28]]],205],
 ['clist',r[29],r[31]-g,'YE SALAAH NAHI HAI',540,740,820,[['APPLY KARO',0,r[30]],['AVOID KARO',0,r[30]+.4]]],
 ['emo',r[31],r[33]-g,'📲',540,800,260],['pill',r[31]+.2,r[33]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',r[33],None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'COMPANY','IPO KISKA HAI?','OSWAL CABLES','g'),(p[4]-g,'DAAM','PRICE BAND','₹100 SE ₹106','y'),(p[8]-g,'TWIST','AB DEKHO','ASLI TWIST','r'),(p[9]-g,'PROFIT','SAAL vs 6 MAHINE','₹29 CR → ₹44 CR','g'),(p[14]-g,'KARZ','LEKIN KARZ BHI','₹233 → ₹314 CR','r'),(p[17]-g,'VALUATION','MEHENGA YA SASTA?','KAMAAI KA 69 GUNA','y'),(p[21]-g,'DONO','GROWTH BHI','AUR KARZ BHI','b'),(p[23]-g,'TAREEKH','IPO KHULA HAI','28 SE 30 DEC','g'),(p[25]-g,'DHYAAN','YE APPLY YA AVOID','KI SALAAH NAHI','r'),(p[27]-g,'SAWAAL','PEHLE KYA DEKHTE HO?','PROFIT YA KARZ?','y')],
 [(0,'KARZ','KARZ HAMESHA','BURA NAHI HOTA','g'),(q[2]-g,'3 SAWAAL','BAS POOCHO','3 SAWAAL','y'),(q[3]-g,'1','SAWAAL 1','KARZ KITNA BADA?','r'),(q[10]-g,'2','SAWAAL 2','PAISA AAYA KYA?','y'),(q[18]-g,'3','SAWAAL 3','IPO KA PAISA KAHAN?','b'),(q[25]-g,'NATIJA','KARZ POORA','KHATAM NAHI HOGA','r'),(q[27]-g,'KAHAN','YE SAB MILEGA','RHP MEIN, FREE','g'),(q[31]-g,'DHYAAN','YE SALAAH NAHI','FAISLA TUMHARA','r'),(q[34]-g,'SAVE','AGLE IPO MEIN','KAAM AAYEGA','g')],
 [(0,'SEBI','SEBI NE KAHA','GMP MAT CHHAPO','r'),(r[3]-g,'KYA HAI','GMP HOTA','KYA HAI?','y'),(r[8]-g,'SACH','GMP KA SACH','KOI GUARANTEE NAHI','r'),(r[11]-g,'TARIKA','GMP KE BINA','3 NUMBER DEKHO','g'),(r[15]-g,'1','NUMBER 1','PROFIT','g'),(r[19]-g,'2','NUMBER 2','KARZ','r'),(r[22]-g,'3','NUMBER 3','DAAM','y'),(r[25]-g,'KAHAN','KAHAN MILENGE?','COMPANY KA RHP','b'),(r[29]-g,'DHYAAN','SIRF SEEKHNE KE LIYE','SALAAH NAHI','r'),(r[31]-g,'BHEJO','GMP WALE','DOST KO BHEJO','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel98/audio/hookM.wav','''Power sector का IPO >> *POWER SECTOR* ka IPO!
Share price सिर्फ >> Share price sirf
एक सौ छह रुपये >> *₹106!*
लेकिन चौदह हज़ार नौ सौ छियालीस रुपये >> Lekin *₹14,946*
लगाने से पहले >> lagane se *PEHLE*
इसकी कमाई और कर्ज़ >> iski *KAMAAI* aur *KARZ*
दोनों देख लो >> *DONO* dekh lo!'''),
 A=mk('hookA','reel98/audio/hookA.wav','''क्या कोई company >> Kya koi *COMPANY*
पूरे साल से ज़्यादा profit >> *POORE SAAL* se zyada profit
सिर्फ छह महीने में >> sirf *6 MAHINE* mein
कमा सकती है >> *KAMA* sakti hai?
इस IPO का number देखो >> Is IPO ka *NUMBER* dekho!'''),
 B=mk('hookB','reel982/audio/hookB.wav','''छह महीने में >> *6 MAHINE* mein
इस company का कर्ज़ >> is company ka *KARZ*
इक्यासी करोड़ बढ़ गया >> *₹81 CRORE* badh gaya!
और अब इसका IPO आ गया है >> Aur ab iska *IPO* aa gaya hai
खतरा है क्या >> *KHATRA* hai kya?'''),
 C=mk('hookC','reel983/audio/hookC.wav','''IPO का GMP ढूँढ रहे हो >> IPO ka *GMP* dhoondh rahe ho
और कई websites से गायब है >> aur kai websites se *GAAYAB* hai?
इसके पीछे SEBI है >> Iske peeche *SEBI* hai!'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('POWER SECTOR KA IPO','KAMAAI AUR KARZ?','y'),'A':('SAAL SE ZYADA PROFIT','SIRF 6 MAHINE MEIN?','g'),'B':('6 MAHINE MEIN KARZ','₹81 CRORE BADHA','r'),'C':('GMP GAAYAB?','PEECHE SEBI HAI','r')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('pyl',-.6,F(m,2)-g,-.6),v('band',F(m,2),F(m,3)-g,F(m,2)-1.2),v('lot',F(m,3),F(m,5)-g),v('p44',F(m,5),F(m,6)-g,F(m,5)-1.2),v('k314',F(m,6),None)],
 'A':[v('plant',-.6,F(n,1)-g,-.6),v('p29',F(n,1),F(n,2)-g,F(n,1)-.6),v('p44',F(n,2),None)],
 'B':[v('k233',-.6,F(o,2)-g,-.6),v('k314',F(o,2),F(o,3)-g),['pill',F(o,2)+.4,F(o,3)-g,'+₹81 CRORE',540,1262,60,'r'],v('plant',F(o,3),F(o,4)-g),['emo',F(o,4),None,'⚠️',540,900,320]],
 'C':[['num',-.6,F(z,1)-g,'GMP?',540,790,230,'y'],['emo',-.5,F(z,1)-g,'🔍',540,1050,195],['num',F(z,1),F(z,2)-g,'GMP',540,850,220,'r'],['stamp',F(z,1)+.5,F(z,2)-g,'GAAYAB!',540,1090,90,'r'],['emo',F(z,2),None,'🏛️',540,900,300]]}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[8],p[14]],p[14],p[27]),([q[3],q[18]],q[18],q[27]),([r[2],r[13]],r[13],r[25])]
if __name__=='__main__' and len(sys.argv)>1:
    for k,s in (('M',a),('B',b),('C',c),*H.items()): print(k,[(i,t,x) for i,(t,x) in enumerate(s.caps)])
