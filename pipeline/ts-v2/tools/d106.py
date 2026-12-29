import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='FD todi, paisa kata'; LABEL='FD KA SMART TAREEKA'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo106/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel106/audio/body.wav','''मान लो तुमने अपने तीन लाख रुपये >> Maan lo tumne apne *₹3 LAKH*
एक ही FD में डाल दिए >> *EK HI FD* mein daal diye
छह साल के लिए साढ़े छह percent पर >> *6 SAAL* ke liye, *6.5%* par
और दो साल बाद laptop खराब हो गया >> aur *2 SAAL BAAD* laptop kharab ho gaya
तो एक लाख चाहिए >> toh *₹1 LAKH* chahiye
अब कई banks में FD से थोड़ा सा पैसा नहीं निकलता >> Ab kai banks mein FD se *THODA SA PAISA* nahi nikalta
पूरी FD तोड़नी पड़ती है >> *POORI FD* todni padti hai
और टूटते ही bank बोलता है >> Aur toot-te hi *BANK* bolta hai
छह साल वाला rate भूल जाओ >> *6 SAAL* wala rate bhool jao
अब दो साल वाला मिलेगा >> ab *2 SAAL* wala milega
और ऊपर से एक percent तक penalty भी >> aur upar se *1%* tak *PENALTY* bhi
तो साढ़े छह की जगह मिला पाँच point चार percent >> Toh 6.5 ki jagah mila *5.4%*
और दो साल में करीब छह हज़ार छह सौ रुपये कम >> aur 2 saal mein kareeb *₹6,600* kam!
अब इसका आसान तरीका देखो >> Ab iska *AASAAN TAREEKA* dekho
इसे कहते हैं FD ladder >> ise kehte hain *FD LADDER*
तीन लाख की एक FD की जगह >> *₹3 LAKH* ki ek FD ki jagah
एक एक लाख की तीन FD बनाओ >> ₹1-1 lakh ki *3 FD* banao
पहली एक साल की >> Pehli *1 SAAL* ki
दूसरी दो साल की >> doosri *2 SAAL* ki
और तीसरी तीन साल की >> aur teesri *3 SAAL* ki
अब हर साल एक लाख अपने आप हाथ में आएगा >> Ab *HAR SAAL ₹1 LAKH* apne aap haath mein aayega
बिना कुछ तोड़े >> *BINA KUCH TODE!*
और अगर उस पैसे की ज़रूरत नहीं है >> Aur agar us paise ki *ZAROORAT NAHI* hai
तो उसे फिर से तीन साल की FD में डाल दो >> toh use phir se *3 SAAL* ki FD mein daal do
तुम्हारी saving एक FD में है या अलग अलग >> Tumhari saving *EK FD* mein hai, ya *ALAG ALAG?*
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1062/audio/body.wav','''पंद्रह दिसंबर से SBI के नए rate लागू हैं >> *15 DECEMBER* se SBI ke naye rate laagu hain
एक से दो साल की FD पर >> *1 SE 2 SAAL* ki FD par
साढ़े छह percent मिलता है >> *6.5%* milta hai
और दो से तीन साल वाली पर >> aur *2 SE 3 SAAL* wali par
छह point छह पाँच percent >> *6.65%*
पर पाँच साल से लंबी FD पर >> Par *5 SAAL SE LAMBI* FD par
सिर्फ छह point शून्य पाँच percent >> sirf *6.05%!*
यानी पैसा ज़्यादा दिन के लिए बंद और ब्याज कम >> Yaani paisa *ZYADA DIN* band, aur byaj *KAM*
अब एक लाख रुपये पर हिसाब लगाओ >> Ab *₹1 LAKH* par hisaab lagao
तो एक साल में करीब छह सौ रुपये का फर्क है >> toh 1 saal mein kareeb *₹600* ka fark hai!
ऐसा इसलिए होता है >> Aisa *ISLIYE* hota hai
क्योंकि bank को अक्सर लगता है >> kyunki *BANK* ko aksar lagta hai
कि आगे चलकर rate नीचे आ सकते हैं >> ki aage chalkar rate *NEECHE* aa sakte hain
तो वो लंबे समय का बड़ा वादा नहीं करता >> toh wo lambe samay ka *BADA WAADA* nahi karta
पर छोटी FD का भी एक खतरा है >> Par *CHHOTI FD* ka bhi ek khatra hai
जब वो पूरी होगी >> jab wo *POORI* hogi
तब नया rate कम भी हो सकता है >> tab naya rate *KAM* bhi ho sakta hai
तो FD करने से पहले तीन चीज़ें देखो >> Toh FD karne se pehle *3 CHEEZEIN* dekho
पैसा कब चाहिए >> paisa *KAB* chahiye
bank का rate card क्या बोलता है >> bank ka *RATE CARD* kya bolta hai
और जल्दी तोड़ने पर penalty कितनी है >> aur jaldi todne par *PENALTY* kitni hai
तुम्हारी FD कितने साल की है >> Tumhari FD *KITNE SAAL* ki hai?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1063/audio/body.wav','''पहला रास्ता है FD पर loan >> *PEHLA RAASTA* hai, *FD PAR LOAN*
कई banks FD की रकम का >> kai banks FD ki rakam ka
करीब नब्बे percent तक दे देते हैं >> kareeb *90%* tak de dete hain
और ब्याज अक्सर FD के rate से >> aur byaj aksar FD ke *RATE* se
एक या दो percent ही ज़्यादा होता है >> *1 YA 2%* hi zyada hota hai
तो अगर पैसा बस कुछ महीनों के लिए चाहिए >> Toh agar paisa bas *KUCH MAHINON* ke liye chahiye
तो ये सस्ता पड़ सकता है >> toh ye *SASTA* pad sakta hai
और तुम्हारी FD भी चलती रहेगी >> aur tumhari *FD* bhi chalti rahegi!
दूसरा रास्ता bank से पूछो >> *DOOSRA RAASTA,* bank se poocho
कि क्या FD का एक हिस्सा ही निकल सकता है >> ki kya FD ka *EK HISSA* hi nikal sakta hai
क्योंकि कुछ banks ये सुविधा देते हैं >> kyunki *KUCH BANKS* ye suvidha dete hain
और तीसरा रास्ता FD की तारीख देख लो >> Aur *TEESRA RAASTA,* FD ki *TAREEKH* dekh lo
हो सकता है वो थोड़े ही दिन में पूरी होने वाली हो >> ho sakta hai wo *THODE HI DIN* mein poori hone wali ho
और अगर तोड़नी ही पड़े >> Aur agar *TODNI* hi pade
तो bank से दो बात पूछना >> toh bank se *2 BAAT* poochna
penalty कितनी कटेगी >> *PENALTY* kitni kategi
और rate कितने साल वाला मिलेगा >> aur rate *KITNE SAAL* wala milega
बस ये याद रखना >> Bas ye *YAAD* rakhna
tax बचाने वाली FD पाँच साल से पहले नहीं टूटती >> *TAX* bachane wali FD *5 SAAL* se pehle nahi toot-ti!
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जिसकी सारी saving FD में है >> jiski saari *SAVING* FD mein hai
और follow कर लो >> aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[v('sav',.05,p[3]-g),v('lap',p[3],p[5]-g),v('ham',p[5],p[7]-g),v('bank',p[7],p[10]-g),v('pen',p[10],p[12]-g),v('ud',p[12],p[13]-g),v('seed',p[13],p[15]-g),v('one',p[15],p[16]-g),v('bars',p[16],p[20]-g),v('mat',p[20],p[22]-g),v('phir',p[22],p[24]-g),
 ['clist',p[24],p[25]-g,'TUMHARI SAVING?',540,740,860,[['EK HI FD',0,p[24]+.4],['ALAG ALAG FD',1,p[24]+1.2]]],['pill',p[25],p[26]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[26],None]],[
 ['rows',.05,q[7]-g,700,[['🏦','SBI, 15 DEC SE','NAYE RATE','w',.05],['📗','1 SE 2 SAAL','6.50%','b',q[2]],['📗','2 SE 3 SAAL','6.65%','g',q[4]],['📕','5 SE 10 SAAL','6.05%','r',q[6]]],180],v('sav',q[7],q[8]-g,q[7]-1.6),
 ['rows',q[8],q[10]-g,740,[['📗','2 SE 3 SAAL','₹6,650','g',q[8]+.3],['📕','5 SE 10 SAAL','₹6,050','r',q[8]+.9],['💸','1 SAAL KA FARK','₹600','y',q[9]+.4]],180],em(q,10,11,'🤔'),em(q,11,12,'🏦'),['rows',q[12],q[14]-g,800,[['📈','RATE AAJ','ZYADA','g',q[12]],['📉','RATE AAGE','KAM?','r',q[12]+.8]],205],
 v('mat',q[14],q[16]-g),v('kya',q[16],q[17]-g),['clist',q[17],q[21]-g,'FD SE PEHLE DEKHO',540,680,860,[['PAISA KAB CHAHIYE',1,q[18]],['BANK KA RATE CARD',1,q[19]],['PENALTY KITNI HAI',1,q[20]]]],em(q,21,22,'⏳'),['pill',q[22],q[23]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',q[23],None]],[
 ['rows',.05,r[3]-g,800,[['🔒','TUMHARI FD','₹1 LAKH','w',.1],['💵','LOAN MILEGA','₹90,000 TAK','g',r[2]]],205],['rows',r[3],r[5]-g,800,[['📗','FD KA RATE','6.5%','b',r[3]],['💳','LOAN KA RATE','7.5 SE 8.5%','y',r[4]]],205],v('lap',r[5],r[6]-g),['clist',r[6],r[8]-g,'FD PAR LOAN',540,740,860,[['SASTA PAD SAKTA HAI',1,r[6]+.1],['FD CHALTI RAHEGI',1,r[7]]]],
 em(r,8,9,'🏦'),em(r,9,10,'✂️'),['rows',r[10],r[11]-g,800,[['🏦','KUCH BANKS','DETE HAIN','g',r[10]],['🏦','KUCH BANKS','NAHI DETE','r',r[10]+.8]],205],em(r,11,12,'⏳'),v('mat',r[12],r[13]-g),v('todi',r[13],r[14]-g),['clist',r[14],r[17]-g,'BANK SE POOCHO',540,740,860,[['PENALTY KITNI?',1,r[15]],['RATE KITNE SAAL KA?',1,r[16]]]],em(r,17,18,'📌'),
 ['num',r[18],r[19]-g,'5 SAAL',540,840,210,'w'],['stamp',r[18]+1.0,r[19]-g,'NAHI TOOT-TI',540,1090,92,'r'],['emo',r[19],r[21]-g,'📲',540,800,260],['pill',r[19]+.2,r[21]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',r[21],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'MISAAL','₹3 LAKH KI','EK HI FD','r'),(p[3]-g,'2 SAAL BAAD','LAPTOP KHARAB','₹1 LAKH CHAHIYE','y'),(p[5]-g,'DIKKAT','SIRF 1 LAKH NAHI','POORI FD TODO','r'),(p[7]-g,'BANK KA RULE','6 SAAL WALA RATE','BHOOL JAO','r'),(p[10]-g,'UPAR SE','PENALTY BHI','6.5% SE 5.4%','r'),(p[13]-g,'AASAAN TAREEKA','ISE KEHTE HAIN','FD LADDER','g'),(p[15]-g,'KAISE BANAYE','EK KI JAGAH','3 FD BANAO','g'),(p[20]-g,'FAAYDA','HAR SAAL ₹1 LAKH','BINA TODE','g'),(p[22]-g,'ZAROORAT NAHI?','PHIR SE','3 SAAL KI FD','b'),(p[24]-g,'SAWAAL','TUMHARI SAVING','EK YA ALAG?','y')],
 [(0,'SBI KE NAYE RATE','LAMBI FD PAR','BYAJ KAM','r'),(q[8]-g,'₹1 LAKH PAR','1 SAAL MEIN','₹600 KA FARK','y'),(q[10]-g,'AISA KYUN','BANK SOCHTA HAI','RATE GIRENGE','b'),(q[14]-g,'YE BHI DEKHO','CHHOTI FD KA','BHI KHATRA','r'),(q[17]-g,'FD SE PEHLE','YE 3 CHEEZEIN','DEKHO','g'),(q[21]-g,'SAWAAL','TUMHARI FD','KITNE SAAL KI?','y')],
 [(0,'RAASTA 1','FD TODO MAT','FD PAR LOAN','g'),(r[8]-g,'RAASTA 2','POORI NAHI','EK HISSA NIKALO','b'),(r[11]-g,'RAASTA 3','PEHLE','TAREEKH DEKHO','y'),(r[13]-g,'TODNI HI PADE','BANK SE','2 BAAT POOCHO','r'),(r[17]-g,'YAAD RAKHNA','TAX WALI FD','5 SAAL TAK BAND','r'),(r[19]-g,'BHEJO','US DOST KO','JISKI FD HAI','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel106/audio/hookM.wav','''तीन लाख की FD तोड़ी >> *₹3 LAKH* ki FD todi
और करीब छह हज़ार छह सौ रुपये गायब >> aur kareeb *₹6,600 GAAYAB!*
ना fraud हुआ ना कोई scam >> Na *FRAUD* hua, na koi *SCAM*
ये bank का अपना rule है >> ye *BANK* ka apna *RULE* hai
तो अगर तुम्हारी सारी saving भी एक ही FD में पड़ी है >> Toh agar tumhari saari saving bhi *EK HI FD* mein padi hai
तो ये ladder वाला तरीका देख लो >> toh ye *LADDER* wala tareeka dekh lo'''),
 A=mk('hookA','reel106/audio/hookA.wav','''FD तो safe होती है ना >> FD toh *SAFE* hoti hai na?
फिर उसे जल्दी तोड़ने पर पैसा क्यों कटता है >> Phir use jaldi todne par paisa *KYUN KATTA* hai?
और इससे बचने का एक आसान तरीका भी है >> Aur isse bachne ka ek *AASAAN TAREEKA* bhi hai!'''),
 B=mk('hookB','reel1062/audio/hookB.wav','''लंबी FD मतलब ज़्यादा ब्याज >> *LAMBI FD* matlab *ZYADA BYAJ?*
अरे SBI का नया rate card देखोगे >> Arre, *SBI* ka naya rate card dekhoge
तो बात उल्टी निकलेगी >> toh baat *ULTI* nikalegi!'''),
 C=mk('hookC','reel1063/audio/hookC.wav','''पैसों की ज़रूरत पड़ी >> Paison ki *ZAROORAT* padi
और अपनी FD तोड़ने जा रहे हो >> aur apni *FD TODNE* ja rahe ho?
रुको पहले ये तीन रास्ते देख लो >> *RUKO,* pehle ye *3 RAASTE* dekh lo!'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('EK FD TODI','₹6,600 GAAYAB','r'),'A':('FD TOH SAFE HAI NA?','PAISA KYUN KATA?','r'),'B':('LAMBI FD','ZYADA BYAJ?','y'),'C':('FD TODNE SE PEHLE','YE 3 RAASTE','g')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('todi',-.6,F(m,2)-g,-.9),v('fraud',F(m,2),F(m,4)-g),v('sav',F(m,4),F(m,5)-g,F(m,4)-1.2),v('seed',F(m,5),None,F(m,5)-1.0)],
 'A':[v('todi',-.6,F(n,1)-g,-.9),v('ham',F(n,1),F(n,2)-g),v('seed',F(n,2),None,F(n,2)-.6)],
 'B':[v('bars',-.6,F(o,1)-g,-2.6),['rows',F(o,1),F(o,2)-g,800,[['🏦','SBI RATE CARD','NAYA','g',F(o,1)+.1]],180],em([F(o,2),0],0,1,'🤯')],
 'C':[v('lap',-.6,F(z,1)-g,-1.0),v('ham',F(z,1),F(z,2)-g),v('seed',F(z,2),None,F(z,2)-.6)]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[7],p[13]],p[13],p[24]),([q[7],q[9]],q[8],q[17]),([r[8],r[13]],r[13],r[19])]
