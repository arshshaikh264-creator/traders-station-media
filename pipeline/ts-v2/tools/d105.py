import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Paise ke 6 rules'; LABEL='PAISE KE 6 RULES'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo105/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel105/audio/body.wav','''पहला rule >> *PEHLA RULE*
रोज़ रात को सिर्फ पाँच मिनट >> roz raat ko sirf *5 MINUTE*
अपनी UPI history देखो >> apni *UPI HISTORY* dekho
Cash देते वक्त थोड़ा दर्द होता है >> *CASH* dete waqt thoda dard hota hai
scan करते वक्त बिल्कुल नहीं होता >> *SCAN* karte waqt bilkul nahi hota
इसीलिए पता ही नहीं चलता कि पैसा कहाँ गया >> isiliye pata hi nahi chalta ki *PAISA KAHAN GAYA*
दूसरा rule दिखावे की EMI मत लो >> *DOOSRA RULE,* dikhawe ki *EMI* mat lo
जब तक आखिरी किस्त बाकी है >> Jab tak *AAKHRI KIST* baaki hai
वो phone आधा bank का है >> wo phone aadha *BANK KA* hai!
तीसरा rule salary आते ही >> *TEESRA RULE,* salary aate hi
पहले खुद को पैसे दो >> pehle *KHUD KO* paise do
यानी दस से बीस percent उसी दिन अलग कर दो >> yaani *10 SE 20%* usi din alag kar do
और खर्चा बाद में >> aur *KHARCHA* baad mein
चौथा rule दोस्त को >> *CHAUTHA RULE,* dost ko
उतना ही उधार दो >> utna hi *UDHAAR* do
जितना वापस ना आए तो भी नींद आ जाए >> jitna wapas na aaye toh bhi *NEEND* aa jaaye
पाँचवाँ rule investment से पहले >> *PAANCHVA RULE,* investment se pehle
छह महीने के खर्चे का backup बनाओ >> *6 MAHINE* ke kharche ka *BACKUP* banao
और छठा rule >> Aur *CHHATHA RULE*
जल्दी अमीर बनने वाले shortcut से दूर रहो >> jaldi ameer banne wale *SHORTCUT* se door raho
क्योंकि futures और options में >> kyunki *FUTURES* aur *OPTIONS* mein
दस में से करीब नौ छोटे traders पैसा हारे हैं >> 10 mein se kareeb *9* chhote traders paisa *HAARE* hain
अब सच बताओ >> Ab *SACH* batao
इनमें से कौन सा rule तुमने आज तक तोड़ा है >> inmein se *KAUN SA RULE* tumne aaj tak toda hai?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1052/audio/body.wav','''जब तुम हाथ से पाँच सौ का नोट देते हो >> Jab tum haath se *₹500* ka note dete ho
तो वो जाता हुआ दिखता है >> toh wo jaata hua *DIKHTA* hai
लेकिन scan करने पर सिर्फ एक आवाज़ आती है >> Lekin *SCAN* karne par sirf ek *AAWAAZ* aati hai
और दिमाग को लगता ही नहीं कि कुछ गया >> aur *DIMAAG* ko lagta hi nahi ki kuch gaya!
चाय के बीस रुपये >> Chai ke *₹20,*
delivery के दो सौ >> delivery ke *₹200,*
और किसी पुराने subscription के डेढ़ सौ >> aur kisi puraane subscription ke *₹150*
ये सब छोटे लगते हैं >> ye sab *CHHOTE* lagte hain
पर महीने में यही मिलकर हज़ारों बन जाते हैं >> par mahine mein yahi milkar *HAZAARON* ban jaate hain!
तो आज से ये पाँच मिनट वाला काम करो >> Toh aaj se ye *5 MINUTE* wala kaam karo
रात को अपनी UPI history खोलो >> Raat ko apni *UPI HISTORY* kholo
और हर payment के आगे खुद से पूछो >> aur har payment ke aage *KHUD SE POOCHO*
ये ज़रूरी था या बस ऐसे ही >> ye *ZAROORI* tha, ya *BAS AISE HI?*
फिर जो subscription इस्तेमाल नहीं करते >> Phir jo *SUBSCRIPTION* istemaal nahi karte
उसका autopay बंद कर दो >> uska *AUTOPAY BAND* kar do
और खर्चे के लिए एक अलग खाता रखो >> Aur kharche ke liye ek *ALAG KHAATA* rakho
जिसमें हफ्ते का पैसा ही डालो >> jismein *HAFTE KA* paisa hi daalo
ताकि पैसा खत्म हो तो दिखे भी >> taaki paisa khatam ho toh *DIKHE* bhi
बस सात दिन करके देखो >> Bas *7 DIN* karke dekho
और बताओ सबसे ज़्यादा पैसा कहाँ गया >> aur batao, sabse zyada paisa *KAHAN GAYA?*
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1053/audio/body.wav','''सवाल ये है >> *SAWAAL* ye hai
अगर ये पैसा कभी वापस ना आए >> agar ye paisa *KABHI WAPAS* na aaye
तो क्या मुझे रात को नींद आएगी >> toh kya mujhe raat ko *NEEND* aayegi?
अगर जवाब हाँ है तो दे दो >> Agar jawaab *HAAN* hai, toh de do
और अगर जवाब ना है >> aur agar jawaab *NA* hai
तो उतना ही दो जितने में नींद आ जाए >> toh *UTNA HI* do jitne mein neend aa jaaye
अब मान लो दोस्त ने दस हज़ार माँगे >> Ab maan lo dost ne *₹10,000* maange
और तुम सिर्फ दो हज़ार का नुकसान झेल सकते हो >> aur tum sirf *₹2,000* ka nuksaan jhel sakte ho
तो दो हज़ार ही दो >> toh *₹2,000* hi do
और साफ बोल दो कि इससे ज़्यादा नहीं हो पाएगा >> aur *SAAF BOL DO* ki isse zyada nahi ho paayega
दूसरी बात >> *DOOSRI BAAT*
पैसा हमेशा UPI या bank से भेजो >> paisa hamesha *UPI* ya *BANK* se bhejo
और एक message में लिखवा लो >> aur ek message mein *LIKHWA LO*
कि कितना पैसा है और कब वापस आएगा >> ki *KITNA* paisa hai aur *KAB* wapas aayega
ताकि बाद में बहस ना हो >> taaki baad mein *BEHAS* na ho
और तीसरी बात >> Aur *TEESRI BAAT*
अपने emergency fund से कभी उधार मत दो >> apne *EMERGENCY FUND* se kabhi udhaar mat do
क्योंकि वो पैसा तुम्हारे छह महीने के खर्चे के लिए है >> kyunki wo paisa tumhare *6 MAHINE* ke kharche ke liye hai
इससे दोस्ती भी बचेगी और पैसा भी >> Isse *DOSTI* bhi bachegi aur *PAISA* bhi!
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो बोलता है कल पक्का >> jo bolta hai, *KAL PAKKA*
और follow कर लो >> aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[v('hist',.05,p[3]-g),v('cash',p[3],p[4]-g,p[3]-.6),v('tap',p[4],p[6]-g,p[4]-.3),v('dikh',p[6],p[7]-g),v('emi',p[7],p[9]-g),v('env',p[9],p[10]-g),v('pie',p[10],p[12]-g),v('first',p[12],p[13]-g),v('udh',p[13],p[14]-g),v('dost',p[14],p[15]-g),v('bed',p[15],p[16]-g),v('ruko',p[16],p[17]-g),v('fund',p[17],p[18]-g),v('zero',p[18],p[19]-g),v('dbl',p[19],p[20]-g),v('sebi',p[20],p[22]-g),
 em(p,22,23,'🤔'),['clist',p[23],p[24]-g,'KAUN SA TODA?',540,700,860,[['ROZ KA HISAAB',1,p[23]+.1],['DIKHAWE KI EMI',0,p[23]+.4],['PEHLE KHUD KO',1,p[23]+.7],['BACKUP FUND',1,p[23]+1.0]]],['pill',p[24],p[25]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[25],None]],[
 v('cash',.05,q[2]-g),v('tap',q[2],q[4]-g),['rows',q[4],q[8]-g,740,[['☕','CHAI','₹20','b',q[4]],['📦','DELIVERY','₹200','y',q[5]],['📺','SUBSCRIPTION','₹150','r',q[6]]],170],v('zero',q[8],q[9]-g),v('hist',q[9],q[12]-g),
 ['clist',q[12],q[13]-g,'KHUD SE POOCHO',540,740,860,[['ZAROORI THA?',1,q[12]+.1],['BAS AISE HI?',0,q[12]+.9]]],v('hist',q[13],q[14]-g),['num',q[14],q[15]-g,'AUTOPAY',540,820,190,'w'],['stamp',q[14]+.4,q[15]-g,'BAND KARO',540,1060,96,'r'],
 ['rows',q[15],q[17]-g,800,[['🏦','SALARY KHAATA','BACHAT','g',q[15]+.2],['💸','KHARCHA KHAATA','1 HAFTA','y',q[16]]],205],v('sal',q[17],q[18]-g),v('pig',q[18],q[19]-g),em(q,19,20,'🤔'),['pill',q[20],q[21]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',q[21],None]],[
 em(r,0,1,'🤔'),v('dost',r[1],r[2]-g),v('bed',r[2],r[4]-g),v('rish',r[4],r[5]-g),v('bed',r[5],r[6]-g),
 ['rows',r[6],r[9]-g,800,[['🙋','DOST NE MAANGE','₹10,000','b',r[6]],['✅','TUM DO','₹2,000','g',r[8]]],205],em(r,9,10,'📝'),['rows',r[10],r[12]-g,800,[['✅','UPI YA BANK','RECORD HAI','g',r[10]+.3],['❌','CASH','NO RECORD','r',r[10]+1.2]],205],
 ['clist',r[12],r[15]-g,'MESSAGE MEIN LIKHWAO',540,740,860,[['KITNA PAISA HAI',1,r[13]],['KAB WAPAS AAYEGA',1,r[13]+.9]]],em(r,15,16,'🔐'),v('fund',r[16],r[17]-g),v('six',r[17],r[18]-g),['rows',r[18],r[19]-g,800,[['🤝','DOSTI','BACH GAYI','g',r[18]+.35],['💰','PAISA','BACH GAYA','g',r[18]+1.0]],205],
 ['emo',r[19],r[21]-g,'📲',540,800,260],['pill',r[19]+.2,r[21]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',r[21],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'RULE 1','ROZ SIRF','5 MINUTE KA HISAAB','g'),(p[3]-g,'RULE 1','CASH MEIN DARD','UPI MEIN NAHI','r'),(p[6]-g,'RULE 2','MAT LO','DIKHAWE KI EMI','r'),(p[9]-g,'RULE 3','SALARY AATE HI','PEHLE KHUD KO','g'),(p[13]-g,'RULE 4','UTNA HI UDHAAR','JITNE MEIN NEEND AAYE','y'),(p[16]-g,'RULE 5','INVEST SE PEHLE','6 MAHINE KA BACKUP','g'),(p[18]-g,'RULE 6','SABSE KHATARNAAK','SHORTCUT TRAP','r'),(p[20]-g,'SEBI DATA','10 MEIN SE 9','PAISA HAARE','r'),(p[22]-g,'SAWAAL','SACH BATAO','KAUN SA TODA?','y')],
 [(0,'CASH','NOTE JAATA HUA','DIKHTA HAI','g'),(q[2]-g,'UPI','SCAN KARO TOH','DARD HI NAHI','r'),(q[4]-g,'CHHOTE KHARCHE','₹20, ₹200, ₹150','BANTE HAIN HAZAARON','y'),(q[9]-g,'KAAM 1','RAAT KO 5 MINUTE','UPI HISTORY DEKHO','g'),(q[13]-g,'KAAM 2','JO USE NAHI','AUTOPAY BAND','r'),(q[15]-g,'KAAM 3','KHARCHE KA','ALAG KHAATA','b'),(q[18]-g,'SAWAAL','7 DIN KARKE DEKHO','PAISA KAHAN GAYA?','y')],
 [(0,'SAWAAL','PAISA WAPAS NA AAYE','NEEND AAYEGI?','y'),(r[3]-g,'RULE','UTNA HI DO','JITNE MEIN NEEND AAYE','g'),(r[6]-g,'MISAAL','₹10,000 MAANGE','₹2,000 HI DO','b'),(r[10]-g,'BAAT 2','UPI SE BHEJO','LIKHWA LO','g'),(r[15]-g,'BAAT 3','EMERGENCY FUND','KABHI UDHAAR MAT DO','r'),(r[18]-g,'NATIJA','DOSTI BHI BACHI','PAISA BHI','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel105/audio/hookM.wav','''पैसे के छह rules >> Paise ke *6 RULES*
जो स्कूल में किसी ने नहीं सिखाए >> jo *SCHOOL* mein kisi ne nahi sikhaye!
और छठा rule तो सबसे खतरनाक है >> Aur *CHHATHA RULE* toh sabse khatarnaak hai
क्योंकि SEBI के data में >> kyunki *SEBI* ke data mein
दस में से नौ लोग वहीं पैसा हारे >> *10 MEIN SE 9* log wahin paisa haare!
Salary आते ही गायब हो जाती है ना >> *SALARY* aate hi gaayab ho jaati hai na?
तो पूरा सुनो >> Toh *POORA* suno'''),
 A=mk('hookA','reel105/audio/hookA.wav','''महीने की बीस तारीख तक salary खत्म >> Mahine ki *20 TAREEKH* tak salary khatam?
गलती salary की नहीं है >> Galti *SALARY* ki nahi hai
ये छह rules किसी ने बताए ही नहीं >> ye *6 RULES* kisi ne bataye hi nahi!'''),
 B=mk('hookB','reel1052/audio/hookB.wav','''Cash देते वक्त दर्द होता है >> *CASH* dete waqt dard hota hai
तो UPI करते वक्त क्यों नहीं होता >> toh *UPI* karte waqt *KYUN NAHI* hota?
और इसी एक बात से >> Aur isi *EK BAAT* se
तुम्हारा पैसा उड़ रहा है >> tumhara *PAISA UD* raha hai!'''),
 C=mk('hookC','reel1053/audio/hookC.wav','''दोस्त बोले भाई कल पक्का दे दूँगा >> Dost bole, bhai *KAL PAKKA* de dunga
तो पैसे देने से पहले >> toh paise dene se *PEHLE*
खुद से बस एक सवाल पूछना >> khud se bas *EK SAWAAL* poochna!'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('SCHOOL NE NAHI SIKHAYE','PAISE KE 6 RULES','g'),'A':('20 TAREEKH KO','SALARY KHATAM?','r'),'B':('CASH MEIN DARD','UPI MEIN KYUN NAHI?','r'),'C':('UDHAAR DENE SE PEHLE','EK SAWAAL','y')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('book',-.6,F(m,2)-g,-.9),v('zero',F(m,2),F(m,3)-g),v('sebi',F(m,3),F(m,5)-g,F(m,3)-1.5),v('sal',F(m,5),F(m,6)-g),em([F(m,6),0],0,1,'🔍')],
 'A':[v('sal',-.6,F(n,1)-g,-.9),v('zero',F(n,1),F(n,2)-g),v('book',F(n,2),None)],
 'B':[v('cash',-.6,F(o,1)-g,-.9),v('tap',F(o,1),F(o,2)-g),v('pig',F(o,2),None,F(o,2)-1.5)],
 'C':[v('dost',-.6,F(z,1)-g,-.9),v('udh',F(z,1),F(z,2)-g),em([F(z,2),0],0,1,'🤔')]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[6],p[18]],p[18],p[22]),([q[4],q[9]],q[9],q[18]),([r[6],r[15]],r[15],r[18])]
