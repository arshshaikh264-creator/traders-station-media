import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Conceptia Technologies IPO: paisa lagane se pehle ye dekho'; LABEL='IPO CHECK'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo102/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel102/audio/body.wav','''बात हो रही है >> *BAAT* ho rahi hai
कॉन्सेप्टिया टेक्नोलॉजीज़ के एस एम ई IPO की >> *CONCEPTIA TECHNOLOGIES* ke SME IPO ki!
Price band है >> *PRICE BAND* hai
सतहत्तर से इक्यासी रुपये >> *₹77* se *₹81*
कम से कम दो lot लेने होंगे >> Kam se kam *2 LOT* lene honge
यानी बत्तीस सौ share >> yaani *3,200 SHARE*
मतलब दो लाख उनसठ हज़ार दो सौ रुपये >> Matlab, *₹2,59,200!*
अब वो profit वाला हिसाब >> Ab wo *PROFIT* wala hisaab
वो सिर्फ एक अंदाज़े पर बना है >> Wo sirf ek *ANDAAZE* par bana hai
ना exchange का number है >> Na *EXCHANGE* ka number hai
ना कोई guarantee >> na koi *GUARANTEE*
Share नीचे भी खुल सकता है >> Share *NEECHE* bhi khul sakta hai!
अब असली twist सुनो >> Ab asli *TWIST* suno!
Company जहाज़ design करती है >> Company *JAHAAZ DESIGN* karti hai
लेकिन पिछले financial year में >> Lekin pichhle *FINANCIAL YEAR* mein
छप्पन percent से ज़्यादा revenue >> *56%* se zyada revenue
software division से आया >> *SOFTWARE DIVISION* se aaya!
और आर एच पी का वो number >> Aur *RHP* ka wo number?
Profit >> *PROFIT!*
दो हज़ार चौबीस में तीन करोड़ >> 2024 mein *₹3 CRORE*
दो हज़ार पच्चीस में गिरकर करीब दो करोड़ >> 2025 mein girkar kareeb *₹2 CRORE*
और दो हज़ार छब्बीस में सीधा छह करोड़ >> Aur 2026 mein seedha *₹6 CRORE!*
यानी profit हर साल >> Yaani *PROFIT* har saal
एक जैसा नहीं है >> *EK JAISA NAHI* hai
IPO तीस दिसंबर तक खुला है >> IPO *30 DECEMBER* tak khula hai
ये apply या avoid की >> Ye *APPLY* ya *AVOID* ki
सलाह नहीं है >> *SALAAH NAHI* hai
तुम पहले क्या देखते हो >> Tum pehle *KYA DEKHTE HO?*
Profit या listing gain >> *PROFIT,* ya *LISTING GAIN?*
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> Aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1022/audio/body.wav','''क्योंकि ये एस एम ई IPO है >> Kyunki ye *SME IPO* hai
यानी छोटी company का IPO >> yaani *CHHOTI COMPANY* ka IPO!
इसमें तीन चीज़ें अलग होती हैं >> Isme *3 CHEEZEIN* alag hoti hain
पहली पैसा >> Pehli, *PAISA*
कम से कम दो lot >> Kam se kam *2 LOT*
और दो लाख रुपये से ऊपर की application >> aur *₹2 LAKH* se upar ki application!
कॉन्सेप्टिया में बत्तीस सौ share >> Conceptia mein *3,200 SHARE*
इक्यासी रुपये पर >> *₹81* par
दो लाख उनसठ हज़ार दो सौ >> *₹2,59,200!*
दूसरी बेचना >> Doosri, *BECHNA*
Listing के बाद भी >> Listing ke *BAAD BHI*
share lot में ही बिकता है >> share *LOT* mein hi bikta hai
यहाँ एक lot >> Yahan *EK LOT*
सोलह सौ share का >> *1,600 SHARE* ka!
खरीदने वाला ना मिला >> *KHAREEDNE WALA* na mila
तो पैसा फँस भी सकता है >> toh paisa *PHANS* bhi sakta hai
और तीसरी नियम बदलने वाले हैं >> Aur teesri, *NIYAM BADALNE* wale hain!
बाईस दिसंबर को SEBI board ने मंज़ूरी दी >> *22 DECEMBER* ko SEBI board ne manzoori di
Application कम से कम >> Application, kam se kam
एक लाख रुपये की >> *₹1 LAKH* ki
और trading एक एक share में >> aur trading, *EK-EK SHARE* mein!
पर रुको ये अभी >> Par *RUKO,* ye abhi
लागू नहीं हुआ है >> *LAAGU NAHI* hua hai
तारीख SEBI अलग से बताएगा >> *TAAREEKH* SEBI alag se batayega
तो ऐसे IPO से पहले >> Toh aise *IPO SE PEHLE*
खुद से पूछो >> *KHUD SE* poocho
इतना पैसा अटक गया तो चलेगा >> Itna paisa *ATAK* gaya, toh chalega?
और आर एच पी पढ़ा क्या >> Aur *RHP* padha kya?
ये apply या avoid की सलाह नहीं है >> Ye *APPLY* ya *AVOID* ki salaah nahi hai
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो हर IPO भरता है >> jo *HAR IPO* bharta hai!
और follow कर लो >> Aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1023/audio/body.wav','''आर एच पी में >> *RHP* mein
ये चार चीज़ें देखो >> ye *4 CHEEZEIN* dekho!
पहली segment >> Pehli, *SEGMENT*
यानी किस काम से >> yaani *KIS KAAM SE*
कितना पैसा आया >> *KITNA PAISA* aaya
कॉन्सेप्टिया का software >> Conceptia ka *SOFTWARE*
और hardware वाला काम >> aur *HARDWARE* wala kaam
revenue का छप्पन percent है >> revenue ka *56%* hai!
और segment profit का >> Aur *SEGMENT PROFIT* ka
करीब अठासी percent >> kareeb *88%!*
यानी design का काम छोटा हिस्सा है >> Yaani design ka kaam, *CHHOTA HISSA* hai
दूसरी order book >> Doosri, *ORDER BOOK*
हाथ में करीब चवालीस करोड़ के order हैं >> Haath mein kareeb *₹44 CRORE* ke order hain
पिछले साल का revenue था >> Pichhle saal ka *REVENUE* tha
करीब बानवे करोड़ >> kareeb *₹92 CRORE*
यानी करीब आधे साल का काम >> Yaani, kareeb *AADHE SAAL* ka kaam!
तीसरी पुराने साल >> Teesri, *PURAANE SAAL*
दो हज़ार पच्चीस में profit गिरा था >> *2025* mein profit *GIRA* tha
क्योंकि कुछ manpower project >> kyunki kuch *MANPOWER PROJECT*
खत्म हो गए थे >> *KHATAM* ho gaye the
चौथी IPO का पैसा कहाँ जाएगा >> Chauthi, IPO ka paisa *KAHAN JAAYEGA?*
इक्कीस करोड़ में से ज़्यादातर >> *₹21 CRORE* mein se zyadatar
working capital और कर्ज़ चुकाने में >> *WORKING CAPITAL* aur *KARZ* chukane mein
ये सब आर एच पी में >> Ye sab *RHP* mein
बिल्कुल free मिलता है >> bilkul *FREE* milta hai!
ये apply या avoid की सलाह नहीं है >> Ye *APPLY* ya *AVOID* ki salaah nahi hai
Save कर लो >> *SAVE* kar lo
अगले IPO में काम आएगा >> agle *IPO* mein kaam aayega
और follow कर लो >> Aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
def salaah(P,i,j): return ['clist',P[i],P[j]-g,'YE SALAAH NAHI HAI',540,740,820,[['APPLY KARO',0,P[i]+.2],['AVOID KARO',0,P[i]+.6]]]
E=[[v('desk',.05,p[1]-g),v('bld',p[1],p[2]-g),v('band',p[2],p[4]-g),v('lots',p[4],p[6]-g),v('phone',p[6],p[7]-g),
 em(p,7,8,'🔍'),['num',p[8],p[9]-g,'ANDAAZA',540,840,190,'y'],['pill',p[8]+.3,p[9]-g,'LISTING PRICE KA',540,1040,56,'r'],
 ['clist',p[9],p[11]-g,'WO PROFIT WALA NUMBER',540,740,860,[['EXCHANGE KA NUMBER',0,p[9]+.2],['GUARANTEE',0,p[10]]]],em(p,11,12,'⚠️'),
 v('wire',p[12],p[13]-g),v('shipb',p[13],p[14]-g),v('desk2',p[14],p[15]-g),v('ck',p[15],p[17]-g),em(p,17,18,'📄'),['num',p[18],p[19]-g,'PROFIT',540,900,220,'g'],
 ['rows',p[19],p[22]-g,760,[['📅','FY 2024','₹3.13 CR','b',p[19]],['📉','FY 2025','₹1.8 CR','r',p[20]],['📈','FY 2026','₹6.03 CR','g',p[21]]],170],
['emo',p[22],p[24]-g,'⚖️',540,800,220],v('cal',p[24],p[25]-g),salaah(p,25,27),
 ['num',p[27],p[29]-g,'PROFIT?',540,810,170,'g'],['num',p[28],p[29]-g,'GAIN?',540,1060,170,'y'],['pill',p[29],p[30]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[30],None]],[
 v('bld',.05,q[2]-g),em(q,2,3,'3️⃣'),['emo',q[3],q[4]-g,'1️⃣',540,790,230],['stamp',q[3]+.2,q[4]-g,'PAISA',540,1070,96,'y'],v('lots',q[4],q[5]-g),
 ['num',q[5],q[6]-g,'₹2 LAKH+',540,850,190,'y'],['pill',q[5]+.3,q[6]-g,'KAM SE KAM APPLICATION',540,1050,54,'r'],v('phlot',q[6],q[7]-g),v('phone',q[7],q[9]-g),
 ['emo',q[9],q[10]-g,'2️⃣',540,790,230],['stamp',q[9]+.2,q[10]-g,'BECHNA',540,1070,96,'y'],v('lots',q[10],q[14]-g,q[10]-1.2),['pill',q[12],q[14]-g,'1 LOT = 1,600 SHARE',540,1262,56,'y'],
 em(q,14,16,'⚠️'),['emo',q[16],q[17]-g,'3️⃣',540,790,230],['stamp',q[16]+.2,q[17]-g,'NIYAM',540,1070,96,'y'],em(q,17,18,'🏛️'),
 ['rows',q[18],q[21]-g,800,[['💰','APPLICATION','₹1 LAKH','g',q[18]+.3],['📈','TRADING','1 SHARE','b',q[20]]],205],['num',q[21],q[23]-g,'ABHI NAHI',540,850,180,'r'],['stamp',q[22],q[23]-g,'LAAGU NAHI HUA',540,1090,76,'r'],
 em(q,23,24,'🔔'),em(q,24,26,'🤔'),['rows',q[26],q[28]-g,800,[['💰','PAISA ATKA','CHALEGA?','y',q[26]],['📄','RHP','PADHA?','b',q[27]]],205],salaah(q,28,29),
 ['emo',q[29],q[31]-g,'📲',540,800,260],['pill',q[29]+.2,q[31]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',q[31],None]],[
 em(r,0,2,'📄'),['emo',r[2],r[3]-g,'1️⃣',540,790,230],['stamp',r[2]+.2,r[3]-g,'SEGMENT',540,1070,96,'y'],em(r,3,5,'🔍'),v('ck',r[5],r[8]-g),
 ['num',r[8],r[10]-g,'88%',540,900,300,'g'],['pill',r[8]+.2,r[10]-g,'SEGMENT PROFIT · SOFTWARE',540,1080,50,'y'],v('hull',r[10],r[11]-g),
 ['emo',r[11],r[12]-g,'2️⃣',540,790,230],['stamp',r[11]+.2,r[12]-g,'ORDER BOOK',540,1070,90,'y'],['rows',r[12],r[15]-g,800,[['📦','ORDER BOOK','₹43.7 CR','y',r[12]],['📅','FY 2026 REVENUE','₹91.8 CR','g',r[13]]],205],
 ['num',r[15],r[16]-g,'AADHA SAAL',540,900,180,'y'],['emo',r[16],r[17]-g,'3️⃣',540,790,230],['stamp',r[16]+.2,r[17]-g,'PURAANE SAAL',540,1070,84,'y'],
 ['rows',r[17],r[20]-g,760,[['📅','FY 2024','₹3.13 CR','b',r[17]],['📉','FY 2025','₹1.8 CR','r',r[17]+.6],['👥','MANPOWER PROJECT','KHATAM','r',r[18]]],170],
 ['emo',r[20],r[21]-g,'4️⃣',540,900,290] if 0 else em(r,20,21,'🤔'),['rows',r[21],r[23]-g,800,[['💼','WORKING CAPITAL','₹9.90 CR','g',r[21]+.4],['🏦','KARZ CHUKANA','₹6.50 CR','b',r[22]+.6]],205],
 em(r,23,25,'📄'),salaah(r,25,26),['emo',r[26],r[28]-g,'🔖',540,800,260],['pill',r[26]+.2,r[28]-g,'SAVE KAR LO',540,1080,64,'g'],['follow',r[28],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'COMPANY','IPO KISKA HAI?','CONCEPTIA TECHNOLOGIES','g'),(p[2]-g,'DAAM','PRICE BAND','₹77 SE ₹81','y'),(p[4]-g,'PAISA','KAM SE KAM','₹2,59,200','r'),(p[7]-g,'DAAVA','LISTING GAIN','SIRF ANDAAZA HAI','r'),(p[12]-g,'TWIST','AB SUNO','ASLI TWIST','y'),(p[14]-g,'REVENUE','PAISA AATA KAHAN SE?','56% SOFTWARE','g'),(p[17]-g,'PROFIT','RHP KA NUMBER','3 SAAL KA PROFIT','g'),(p[22]-g,'MATLAB','HAR SAAL','EK JAISA NAHI','r'),(p[24]-g,'TAREEKH','IPO KHULA HAI','28 SE 30 DEC','g'),(p[25]-g,'DHYAAN','YE APPLY YA AVOID','KI SALAAH NAHI','r'),(p[27]-g,'SAWAAL','PEHLE KYA DEKHTE HO?','PROFIT YA GAIN?','y')],
 [(0,'SME IPO','CHHOTI COMPANY KA','SME IPO','g'),(q[2]-g,'3 FARK','BAAKI IPO SE','3 CHEEZEIN ALAG','y'),(q[3]-g,'1','FARK 1','PAISA ZYADA','r'),(q[9]-g,'2','FARK 2','LOT MEIN HI BIKEGA','y'),(q[14]-g,'RISK','KHAREEDAR NAHI?','PAISA PHANS SAKTA HAI','r'),(q[16]-g,'3','FARK 3','NIYAM BADLENGE','b'),(q[21]-g,'RUKO','PAR DHYAAN DO','ABHI LAAGU NAHI','r'),(q[24]-g,'SAWAAL','KHUD SE POOCHO','2 SAWAAL','y'),(q[28]-g,'DHYAAN','YE SALAAH NAHI','FAISLA TUMHARA','r'),(q[29]-g,'BHEJO','HAR IPO BHARNE WALE','DOST KO BHEJO','g')],
 [(0,'RHP','RHP MEIN DEKHO','4 CHEEZEIN','g'),(r[2]-g,'1','CHEEZ 1','SEGMENT','y'),(r[5]-g,'KAMAAI','PAISA KAHAN SE?','SOFTWARE 56%','g'),(r[8]-g,'PROFIT','AUR PROFIT?','SOFTWARE 88%','g'),(r[11]-g,'2','CHEEZ 2','ORDER BOOK','y'),(r[16]-g,'3','CHEEZ 3','PURAANE SAAL','r'),(r[20]-g,'4','CHEEZ 4','PAISA KAHAN JAAYEGA?','b'),(r[23]-g,'FREE','YE SAB MILEGA','RHP MEIN, FREE','g'),(r[25]-g,'DHYAAN','YE SALAAH NAHI','FAISLA TUMHARA','r'),(r[26]-g,'SAVE','AGLE IPO MEIN','KAAM AAYEGA','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel102/audio/hookM.wav','''एक लाख चौंतीस हज़ार रुपये का profit >> *₹1,34,000* ka profit
listing के दिन >> *LISTING* ke din?
पर पैसा लगाने से पहले >> Par paisa lagane se *PEHLE*
आर एच पी का >> *RHP* ka
ये number देखो >> ye *NUMBER* dekho!'''),
 A=mk('hookA','reel102/audio/hookA.wav','''सिर्फ listing gain देखकर >> Sirf *LISTING GAIN* dekhkar
IPO में पैसा लगा रहे हो >> *IPO* mein paisa laga rahe ho?
रुको >> *RUKO!*
पहले ये हिसाब समझ लो >> Pehle ye *HISAAB* samajh lo!'''),
 B=mk('hookB','reel1022/audio/hookB.wav','''एक IPO और कम से कम >> Ek IPO, aur *KAM SE KAM*
दो लाख उनसठ हज़ार रुपये >> *₹2,59,000?*
बाकी IPO तो >> Baaki IPO toh
करीब पंद्रह हज़ार में हो जाते हैं >> kareeb *₹15,000* mein ho jaate hain!'''),
 C=mk('hookC','reel1023/audio/hookC.wav','''जहाज़ design करने वाली company >> *JAHAAZ* design karne wali company
पर सबसे ज़्यादा revenue software से >> par sabse zyada revenue *SOFTWARE* se?
IPO में सिर्फ नाम मत देखो >> IPO mein sirf *NAAM* mat dekho!'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('₹1,34,000 KA PROFIT?','RHP DEKHO','r'),'A':('SIRF LISTING GAIN?','PEHLE HISAAB','y'),'B':('EK IPO, KAM SE KAM','₹2,59,000?','r'),'C':('JAHAAZ KI COMPANY','SOFTWARE SE KAMAAI?','g')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('shipa',-.6,F(m,2)-g,-.3),v('phone',F(m,2),F(m,3)-g),['emo',F(m,3),None,'📄',540,900,300]],
 'A':[v('shipa',-.6,F(n,1)-g,-.6),v('phlot',F(n,1),F(n,2)-g),['emo',F(n,2),F(n,3)-g,'⚠️',540,900,320],v('band',F(n,3),None)],
 'B':[v('phlot',-.6,F(o,1)-g,-.6),v('phone',F(o,1),F(o,2)-g),['num',F(o,2)+.1,None,'₹15,000',540,870,220,'g'],['pill',F(o,3),None,'BAAKI IPO',540,1070,60,'y']],
 'C':[v('shipb',-.6,F(z,1)-.6,-.6),v('desk2',F(z,1)-.55,F(z,1)+.5),v('ck',F(z,1)+.55,F(z,2)-g),v('bld',F(z,2),None)]}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[12],p[17]],p[17],p[25]),([q[9],q[16]],q[16],q[24]),([r[5],r[11]],r[11],r[23])]
