import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Shriram Food Industry IPO: apply se pehle ye 3 baatein'; LABEL='IPO CHECK'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo104/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel104/audio/body.wav','''बात हो रही है श्रीराम फूड इंडस्ट्री के IPO की >> Baat ho rahi hai *SHRIRAM FOOD INDUSTRY* ke IPO ki
जो इक्कीस देशों में चावल export करती है >> jo *21 DESHON* mein chawal export karti hai
Price band है >> *PRICE BAND* hai
बावन से सत्तावन रुपये >> *₹52* se *₹57*
और एक lot में दो सौ साठ share मिलते हैं >> aur ek lot mein *260 SHARE* milte hain
अब वो सात सौ अस्सी रुपये >> Ab wo *₹780*
सिर्फ एक अंदाज़ा है >> sirf ek *ANDAAZA* hai
अगर share साठ रुपये पर खुला तो >> agar share *₹60* par khula toh
इसकी कोई guarantee नहीं है >> Iski koi *GUARANTEE NAHI* hai
और share नीचे भी खुल सकता है >> aur share *NEECHE* bhi khul sakta hai!
अब ज़रा company का हाल देखो >> Ab zara *COMPANY KA HAAL* dekho
एक साल में customers >> Ek saal mein *CUSTOMERS*
एक सौ पैंसठ से बढ़कर दो सौ बयालीस हो गए >> 165 se badhkar *242* ho gaye
फिर भी बिक्री थोड़ी घट गई >> phir bhi *BIKRI* thodi *GHAT GAYI*
और profit करीब तैंतालीस करोड़ से गिरकर >> Aur profit, kareeb *₹43 CRORE* se girkar
बत्तीस करोड़ रह गया >> *₹32 CRORE* reh gaya!
मतलब सौ रुपये की बिक्री पर >> Matlab, *₹100* ki bikri par
company के पास सिर्फ दो रुपये चालीस पैसे बचे >> company ke paas sirf *₹2.40* bache
IPO तीस December तक खुला है >> IPO *30 DECEMBER* tak khula hai
और ये apply या avoid की सलाह नहीं है >> aur ye *APPLY* ya *AVOID* ki salaah nahi hai
तुम IPO में पहले क्या देखते हो >> Tum IPO mein pehle *KYA DEKHTE HO?*
profit या listing gain >> *PROFIT,* ya *LISTING GAIN?*
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1042/audio/body.wav','''Company का नाम है श्रीराम फूड इंडस्ट्री >> Company ka naam hai *SHRIRAM FOOD INDUSTRY*
और ये बात इसके अपने RHP में लिखी है >> aur ye baat iske apne *RHP* mein likhi hai
March में China ने >> March mein *CHINA* ne
इसका export registration रोक दिया >> iska export registration *ROK DIYA!*
और जब तक वो वापस नहीं मिलता >> Aur jab tak wo *WAPAS* nahi milta
ये वहाँ चावल नहीं भेज सकती >> ye wahan *CHAWAL NAHI* bhej sakti
अब सोचो पिछले साल >> Ab socho, *PICHHLE SAAL*
करीब सत्रह percent revenue China से ही आया था >> kareeb *17%* revenue China se hi aaya tha!
और दूसरा खतरा है बड़े customers का >> Aur doosra khatra hai, *BADE CUSTOMERS* ka
सिर्फ एक customer से >> Sirf *EK CUSTOMER* se
तैंतीस percent revenue आया >> *33%* revenue aaya!
और top दस customers से करीब अड़सठ percent >> aur top 10 customers se kareeb *68%*
यानी एक भी बड़ा customer चला गया >> Yaani ek bhi bada customer *CHALA GAYA*
तो सीधा असर कमाई पर पड़ेगा >> toh seedha asar *KAMAAI* par padega
तो किसी भी IPO से पहले >> Toh kisi bhi *IPO SE PEHLE*
RHP में risk factors वाला हिस्सा ज़रूर पढ़ो >> RHP mein *RISK FACTORS* wala hissa zaroor padho
वहाँ company खुद अपने खतरे बताती है >> Wahan company *KHUD* apne khatre batati hai
ये apply या avoid की सलाह नहीं है >> Ye *APPLY* ya *AVOID* ki salaah nahi hai
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो हर IPO भरता है >> jo *HAR IPO* bharta hai
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1043/audio/body.wav','''श्रीराम फूड इंडस्ट्री ज़्यादातर trading करती है >> *SHRIRAM FOOD INDUSTRY* zyadatar *TRADING* karti hai
यानी दूसरी mills से चावल खरीदती है >> yaani *DOOSRI MILLS* se chawal khareedti hai
और आगे बेच देती है >> aur *AAGE BECH* deti hai
अपनी mill वाला काम >> Apni *MILL* wala kaam
सिर्फ सत्रह percent के आसपास है >> sirf *17%* ke aas-paas hai
और इसीलिए margin बहुत पतला है >> Aur isiliye *MARGIN* bahut *PATLA* hai
सौ रुपये की बिक्री पर >> *₹100* ki bikri par
सिर्फ दो रुपये चालीस पैसे का profit >> sirf *₹2.40* ka profit!
अब दूसरा सवाल >> Ab *DOOSRA SAWAAL*
तुम्हारा IPO वाला पैसा कहाँ जाएगा >> Tumhara IPO wala paisa *KAHAN JAAYEGA?*
कुल डेढ़ सौ करोड़ में से >> Kul *₹150 CRORE* mein se
करीब तीस करोड़ पुराने shareholders को मिलेंगे >> kareeb *₹30 CRORE* puraane shareholders ko milenge
company को नहीं >> company ko *NAHI!*
और सत्तर करोड़ से company अपना कर्ज़ चुकाएगी >> Aur *₹70 CRORE* se company apna *KARZ* chukayegi
तो हर IPO में ये दो सवाल पूछो >> Toh har IPO mein ye *2 SAWAAL* poocho
कमाई किस काम से है >> *KAMAAI* kis kaam se hai?
और मेरा पैसा जा कहाँ रहा है >> Aur *MERA PAISA* ja kahan raha hai?
दोनों के जवाब RHP में बिल्कुल free मिलते हैं >> Dono ke jawaab *RHP* mein bilkul *FREE* milte hain
ये apply या avoid की सलाह नहीं है >> Ye *APPLY* ya *AVOID* ki salaah nahi hai
Save कर लो >> *SAVE* kar lo
अगले IPO में काम आएगा >> agle *IPO* mein kaam aayega
और follow कर लो >> aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[v('mill',.05,p[1]-g),v('ship',p[1],p[2]-g),v('band',p[2],p[4]-g),v('lots',p[4],p[5]-g),v('gain',p[5],p[7]-g),em(p,7,8,'🤔'),
 ['clist',p[8],p[10]-g,'₹780 PAKKA HAI?',540,740,860,[['GUARANTEE',0,p[8]+.3],['NEECHE BHI KHUL SAKTA HAI',1,p[9]+.1]]],em(p,10,11,'🔍'),v('cust',p[11],p[13]-g),v('board',p[13],p[14]-g),v('tube',p[14],p[15]-g),v('tube2',p[15],p[16]-g),
 ['rows',p[16],p[18]-g,800,[['🧾','BIKRI','₹100','b',p[16]+.2],['💰','PROFIT BACHA','₹2.40','r',p[17]+.8]],205],v('cal',p[18],p[19]-g),v('door',p[19],p[20]-g),
 em(p,20,21,'🤔'),['num',p[21],p[22]-g,'PROFIT?',540,810,170,'g'],['num',p[21]+.4,p[22]-g,'GAIN?',540,1060,170,'y'],['pill',p[22],p[23]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[23],None]],[
 v('mill',.05,q[1]-g),em(q,1,2,'📄'),v('ship',q[2],q[3]-g),['num',q[3],q[4]-g,'ROK DIYA',540,860,190,'r'],['stamp',q[3]+.6,q[4]-g,'CHINA EXPORT',540,1090,86,'r'],v('red',q[4],q[6]-g),v('mill',q[6],q[7]-g),
 ['num',q[7],q[8]-g,'17%',540,880,300,'y'],['pill',q[7]+.3,q[8]-g,'REVENUE CHINA SE · FY 2026',540,1090,50,'r'],v('cust',q[8],q[9]-g),
 ['rows',q[9],q[12]-g,800,[['👤','EK CUSTOMER','33%','r',q[9]+.2],['👥','TOP 10 CUSTOMERS','68%','y',q[11]+.2]],205],em(q,12,13,'🚪') if 0 else v('red',q[12],q[13]-g),v('tube',q[13],q[14]-g),em(q,14,15,'⚠️'),
 ['num',q[15],q[16]-g,'RISK FACTORS',540,850,136,'y'],['pill',q[15]+.5,q[16]-g,'RHP MEIN ZAROOR PADHO',540,1050,56,'g'],em(q,16,17,'🔍'),v('door',q[17],q[18]-g),
 ['emo',q[18],q[20]-g,'📲',540,800,260],['pill',q[18]+.2,q[20]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',q[20],None]],[
 v('mill',.05,r[1]-g),v('grain',r[1],r[2]-g),v('ship',r[2],r[3]-g),
 ['rows',r[3],r[5]-g,800,[['🚚','KHAREEDO, BECHO','83%','y',r[3]],['🏭','APNI MILL','17%','g',r[4]]],205],v('board',r[5],r[6]-g),
 ['rows',r[6],r[8]-g,800,[['🧾','BIKRI','₹100','b',r[6]],['💰','PROFIT BACHA','₹2.40','r',r[7]+.4]],205],em(r,8,9,'2️⃣'),v('lot',r[9],r[10]-g),
 ['rows',r[10],r[14]-g,760,[['💰','POORA IPO','₹150 CR','b',r[10]],['👥','PURAANE MAALIK','₹30 CR','r',r[11]],['🏦','KARZ CHUKANA','₹70 CR','y',r[13]]],170],
 ['clist',r[14],r[17]-g,'HAR IPO SE PEHLE',540,740,860,[['KAMAAI KIS KAAM SE?',1,r[15]],['PAISA KAHAN JAAYEGA?',1,r[16]]]],em(r,17,18,'📄'),v('door',r[18],r[19]-g),
 ['emo',r[19],r[21]-g,'🔖',540,800,260],['pill',r[19]+.2,r[21]-g,'SAVE KAR LO',540,1080,64,'g'],['follow',r[21],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'COMPANY','IPO KISKA HAI?','SHRIRAM FOOD INDUSTRY','g'),(p[2]-g,'DAAM','PRICE BAND','₹52 SE ₹57','y'),(p[5]-g,'DAAVA','₹780 KA PROFIT?','SIRF ANDAAZA HAI','r'),(p[10]-g,'HAAL','AB DEKHO','COMPANY KA HAAL','y'),(p[13]-g,'BIKRI','CUSTOMERS BADHE','PAR BIKRI GHATI','r'),(p[14]-g,'PROFIT','₹43 CR SE','₹32 CR REH GAYA','r'),(p[16]-g,'MARGIN','₹100 KI BIKRI PAR','BACHA ₹2.40','y'),(p[18]-g,'TAREEKH','IPO KHULA HAI','30 DECEMBER TAK','g'),(p[20]-g,'SAWAAL','PEHLE KYA DEKHTE HO?','PROFIT YA GAIN','y')],
 [(0,'RHP','COMPANY NE KHUD','LIKHA HAI','g'),(q[2]-g,'KHATRA 1','CHINA KA BAZAAR','ABHI BAND HAI','r'),(q[6]-g,'KITNA?','CHINA SE AAYA','17% REVENUE','y'),(q[8]-g,'KHATRA 2','BADE CUSTOMERS','PAR NIRBHAR','r'),(q[12]-g,'ASAR','EK BHI GAYA TOH','KAMAAI PAR ASAR','r'),(q[14]-g,'SEEKHO','HAR IPO SE PEHLE','RISK FACTORS PADHO','g'),(q[17]-g,'DHYAAN','YE SALAAH NAHI','FAISLA TUMHARA','y')],
 [(0,'KAAM','COMPANY KARTI KYA HAI?','CHAWAL KI TRADING','g'),(r[3]-g,'HISSA','APNI MILL SE','SIRF 17%','y'),(r[5]-g,'MARGIN','ISILIYE','PROFIT PATLA HAI','r'),(r[8]-g,'SAWAAL 2','IPO KA PAISA','KAHAN JAAYEGA?','b'),(r[10]-g,'HISAAB','₹150 CRORE MEIN SE','PAISA KISKO?','y'),(r[14]-g,'SEEKHO','HAR IPO MEIN','2 SAWAAL POOCHO','g'),(r[17]-g,'FREE','DONO JAWAAB','RHP MEIN, FREE','g'),(r[18]-g,'DHYAAN','YE SALAAH NAHI','FAISLA TUMHARA','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel104/audio/hookM.wav','''Food sector का IPO >> *FOOD SECTOR* ka IPO
और share price सिर्फ सत्तावन रुपये >> aur share price sirf *₹57!*
लेकिन चौदह हज़ार आठ सौ बीस रुपये लगाने के बाद भी >> Lekin *₹14,820* lagane ke baad bhi
estimated profit सिर्फ सात सौ अस्सी रुपये >> estimated profit sirf *₹780?*
और इस IPO में >> Aur is *IPO* mein
एक ऐसी बात है जो मुझे tension दे रही है >> ek aisi baat hai jo mujhe *TENSION* de rahi hai!'''),
 A=mk('hookA','reel104/audio/hookA.wav','''Customers बढ़ गए >> *CUSTOMERS* badh gaye
फिर भी company का profit चौबीस percent गिर गया >> phir bhi company ka profit *24% GIR* gaya?
IPO में पैसा लगाने से पहले >> IPO mein paisa lagane se *PEHLE*
ये हिसाब देख लो >> ye *HISAAB* dekh lo!'''),
 B=mk('hookB','reel1042/audio/hookB.wav','''चावल बेचने वाली company का IPO आया है >> *CHAWAL* bechne wali company ka IPO aaya hai
और China ने उससे चावल लेना ही रोक दिया है >> aur *CHINA* ne usse chawal lena hi *ROK DIYA* hai!
ये बात कितने लोगों ने पढ़ी >> Ye baat *KITNE LOGON* ne padhi?'''),
 C=mk('hookC','reel1043/audio/hookC.wav','''चावल की company का IPO >> *CHAWAL* ki company ka IPO
पर इसकी तिरासी percent कमाई >> par iski *83%* kamaai
अपनी mill के चावल से आती ही नहीं >> apni *MILL* ke chawal se aati hi *NAHI!*
तो फिर पैसा आता कहाँ से है >> Toh phir paisa aata *KAHAN SE* hai?'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('₹14,820 LAGAKAR','SIRF ₹780?','r'),'A':('CUSTOMERS BADHE','PROFIT 24% GIRA?','r'),'B':('CHAWAL KA IPO','CHINA NE ROKA!','r'),'C':('83% KAMAAI','MILL SE NAHI?','y')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('harv',-.6,F(m,1)-g,-.3),v('grain',F(m,1),F(m,2)-g),v('lot',F(m,2),F(m,3)-g),v('gain',F(m,3),F(m,4)-g),v('red',F(m,4),None)],
 'A':[v('cust',-.6,F(n,1)-g,-.6),v('tube2',F(n,1),F(n,2)-g),v('lots',F(n,2),F(n,3)-g),v('board',F(n,3),None)],
 'B':[v('harv',-.6,F(o,1)-g,-.6),v('ship',F(o,1),F(o,2)-g),em([F(o,2),F(o,2)+99],0,1,'🤔')[:2]+[None,'🤔',540,900,300]],
 'C':[v('grain',-.6,F(z,1)-g,-.6),['num',F(z,1),F(z,2)-g,'83%',540,900,300,'y'],v('mill',F(z,2),F(z,3)-g),['emo',F(z,3),None,'🤔',540,900,300]]}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[10],p[14]],p[14],p[19]),([q[2],q[8]],q[8],q[17]),([r[5],r[10]],r[10],r[18])]
