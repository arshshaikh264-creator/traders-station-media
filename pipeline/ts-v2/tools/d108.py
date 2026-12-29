import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='Dukaan ke 5 money rules'; LABEL='DUKAAN KE MONEY RULES'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo108/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel108/audio/body.wav','''पहला rule पड़ता >> Pehla rule, *PADTA*
मान लो चाय वाले की दो हज़ार की sale हुई >> Maan lo chai wale ki *₹2,000* ki sale hui
पर दूध cup और gas निकालकर सात सौ बचे >> par doodh, cup aur gas nikaalkar *₹700* bache
तो असली कमाई सात सौ है >> toh *ASLI KAMAI* ₹700 hai
दूसरा rule ब्याज का हिसाब >> Doosra rule, *BYAJ KA HISAAB*
कोई बोले बस डेढ़ percent महीना >> Koi bole, bas *1.5% MAHINA*
तो वो तुरंत बारह से गुणा करते हैं >> toh wo turant *12 SE GUNA* karte hain
यानी अठारह percent साल का >> yaani *18% SAAL KA*
तीसरा rule अलग गल्ला >> Teesra rule, *ALAG GALLA*
घर का पैसा अलग और दुकान का पैसा अलग >> Ghar ka paisa *ALAG*, aur dukaan ka paisa *ALAG*
इसलिए अपनी side income का account भी अलग रखो >> isliye apni *SIDE INCOME* ka account bhi alag rakho
तभी असली profit दिखेगा >> tabhi *ASLI PROFIT* dikhega
चौथा rule पहले assets और शौक बाद में >> Chautha rule, *PEHLE ASSETS* aur shauk baad mein
यानी पहले business gold और shares फिर महंगी गाड़ी >> yaani pehle business, gold aur shares, *PHIR MEHANGI GAADI*
और पाँचवाँ rule ज़बान >> Aur paanchwa rule, *ZABAAN*
जो वादे के दिन payment करता है >> Jo *WAADE KE DIN* payment karta hai
उसे अगली बार भी उधार मिलता है >> use agli baar bhi *UDHAAR* milta hai
और आज वही भरोसा एक number है तुम्हारा CIBIL score >> aur aaj wahi bharosa ek number hai, tumhara *CIBIL SCORE*
एक EMI भी late हुई तो ये number गिर सकता है >> Ek *EMI BHI LATE* hui, toh ye number gir sakta hai
और अगला loan महंगा हो सकता है >> aur agla *LOAN MEHANGA* ho sakta hai
तुम कौन सा rule पहले से follow करते हो >> Tum *KAUN SA RULE* pehle se follow karte ho?
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
b=mk('bodyB','reel1082/audio/body.wav','''मान लो तुमने phone पर No cost EMI ली >> Maan lo tumne phone par *NO COST EMI* li
और bank का ब्याज बना ढाई हज़ार रुपये >> aur bank ka byaj bana *₹2,500*
Shop ने उतना ही discount दे दिया तो लगा ब्याज zero >> Shop ne utna hi *DISCOUNT* de diya, toh laga byaj zero
पर उस ब्याज पर अठारह percent GST लगता है >> Par us byaj par *18% GST* lagta hai
यानी चार सौ पचास रुपये और वो तुम देते हो >> yaani *₹450*, aur wo *TUM* dete ho
ऊपर से processing fee मान लो एक सौ निन्यानवे रुपये >> Upar se *PROCESSING FEE*, maan lo ₹199
और उस पर भी GST तो करीब दो सौ पैंतीस और >> aur us par bhi GST, toh kareeb *₹235* aur
यानी zero वाली EMI करीब छह सौ पचासी की पड़ी >> Yaani *ZERO* waali EMI kareeb *₹685* ki padi
और असली झटका तब लगता है जब card का bill ही late हो जाए >> Aur asli jhatka tab lagta hai, jab card ka *BILL HI LATE* ho jaye
क्योंकि कई cards साढ़े तीन percent महीना लेते हैं >> kyunki kai cards *3.5% MAHINA* lete hain
सुनने में छोटा लगता है >> Sunne mein *CHHOTA* lagta hai
पर बारह से गुणा करो तो बयालीस percent साल का >> par 12 se guna karo, toh *42% SAAL KA!*
तो EMI लेने से पहले तीन सवाल पूछो >> Toh EMI lene se pehle *3 SAWAAL* poocho
पूरे पैसे एक साथ देने पर discount कितना है >> Poore paise *EK SAATH* dene par discount kitna hai?
Processing fee कितनी है >> *PROCESSING FEE* kitni hai?
और GST मिलाकर total कितना बनेगा >> Aur GST milakar *TOTAL* kitna banega?
तुमने आख़िरी बार No cost EMI पर क्या लिया था >> Tumne aakhri baar No cost EMI par *KYA LIYA THA?*
नीचे कमेंट करो >> *NEECHE COMMENT* karo
और follow कर लो >> aur *FOLLOW* kar lo''')
c=mk('bodyC','reel1083/audio/body.wav','''CTC मतलब company का तुम पर पूरा खर्चा >> *CTC* matlab, company ka tum par *POORA KHARCHA*
तुम्हारी जेब का पैसा नहीं >> tumhari *JEB KA PAISA NAHI*
एक मिसाल देखो >> Ek *MISAAL* dekho
छह लाख को बारह से बाँटो तो महीने के पचास हज़ार >> ₹6 lakh ko 12 se baanto, toh mahine ke *₹50,000*
अब इसमें से company का PF गया तीन हज़ार >> Ab ismein se *COMPANY KA PF* gaya ₹3,000
तुम्हारा PF भी तीन हज़ार >> *TUMHARA PF* bhi ₹3,000
और gratuity करीब बारह सौ >> aur *GRATUITY* kareeb ₹1,200
तो हाथ में आए करीब बयालीस हज़ार आठ सौ >> Toh haath mein aaye kareeb *₹42,800*
और अगर CTC में साल का bonus भी जुड़ा है >> Aur agar CTC mein saal ka *BONUS* bhi juda hai
तो महीने का पैसा और भी कम >> toh mahine ka paisa *AUR BHI KAM*
अब इसमें से rent EMI और खाने का खर्च निकालो >> Ab ismein se *RENT, EMI* aur khaane ka kharch nikaalo
जो बचा वही तुम्हारी असली कमाई है >> jo bacha, wahi tumhari *ASLI KAMAI* hai
दुकान वाले इसी को पड़ता बोलते हैं >> Dukaan wale isi ko *PADTA* bolte hain
यानी sale नहीं बचत देखो >> yaani sale nahi, *BACHAT DEKHO*
तो नई job लेते समय HR से बस एक सवाल पूछो >> Toh nayi job lete samay *HR* se bas ek sawaal poocho
हर महीने bank में कितना आएगा >> har mahine *BANK MEIN KITNA* aayega?
ये reel उस दोस्त को भेजो जो नई job ढूँढ रहा है >> Ye reel us *DOST KO BHEJO*, jo nayi job dhoondh raha hai
और follow कर लो >> aur *FOLLOW* kar lo''')
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
def em(P,i,j,e): return ['emo',P[i],P[j]-g,e,540,900,300]
E=[[v('padta',.05,p[1]-g),v('chai',p[1],p[3]-g),v('asli',p[3],p[4]-g,p[3]-.9),v('dedh',p[4],p[8]-g,p[4]-1.0),v('galla',p[8],p[10]-g),v('side',p[10],p[12]-g),v('asset',p[12],p[14]-g),v('waada',p[14],p[15]-g),v('udhaar',p[15],p[17]-g),v('cibil',p[17],p[20]-g),
 ['clist',p[20],p[21]-g,'TUMHARA RULE?',540,680,860,[['PADTA',1,p[20]+.15],['ALAG GALLA',1,p[20]+.5],['PEHLE ASSETS',1,p[20]+.85]]],['pill',p[21],p[22]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',p[22],None]],[
 v('ncemi',.05,q[1]-g),['rows',q[1],q[3]-g,800,[['🏦','BANK KA BYAJ','₹2,500','r',q[1]+.1],['🏷️','SHOP KA DISCOUNT','₹2,500','g',q[2]]],205],['rows',q[3],q[7]-g,740,[['🧾','BYAJ PAR 18% GST','₹450','r',q[3]],['💳','PROCESSING FEE','₹199','y',q[5]],['🧾','FEE + USKA GST','₹235','r',q[6]]],190],['num',q[7],q[8]-g,'₹685',540,860,260,'r'],['stamp',q[7]+.9,q[8]-g,'ZERO NAHI!',540,1120,92,'y'],
 em(q,8,9,'😰'),['num',q[9],q[11]-g,'3.5%',540,820,250,'y'],['stamp',q[10],q[11]-g,'HAR MAHINE',540,1080,84,'w'],['num',q[11],q[12]-g,'42%',540,840,300,'r'],['stamp',q[11]+1.1,q[12]-g,'SAAL KA',540,1110,92,'r'],['clist',q[12],q[16]-g,'EMI SE PEHLE POOCHO',540,680,860,[['EK SAATH DENE PAR DISCOUNT?',1,q[13]],['PROCESSING FEE?',1,q[14]],['GST MILAKAR TOTAL?',1,q[15]]]],em(q,16,17,'📱'),['pill',q[17],q[18]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',q[18],None]],[
 v('ctc',.05,r[2]-g),['rows',r[2],r[4]-g,800,[['📄','CTC, SAAL KA','₹6,00,000','w',r[2]+.1],['📅','12 SE BAANTO','₹50,000','b',r[3]+.6]],205],['rows',r[4],r[7]-g,740,[['🏢','COMPANY KA PF','₹3,000','r',r[4]],['🙋','TUMHARA PF','₹3,000','r',r[5]],['📦','GRATUITY','₹1,200','y',r[6]]],190],['num',r[7],r[8]-g,'₹42,800',540,860,190,'g'],em(r,8,10,'🎁'),['rows',r[10],r[12]-g,740,[['🏠','RENT','- ₹₹₹','r',r[10]+.2],['💳','EMI','- ₹₹₹','r',r[10]+.7],['🍛','KHAANA','- ₹₹₹','y',r[10]+1.2]],190],v('shop',r[12],r[13]-g),v('asli',r[13],r[14]-g),em(r,14,15,'🤝'),['pill',r[15],r[16]-g,'BANK MEIN KITNA?',540,900,64,'g'],['emo',r[16],r[17]-g,'📲',540,800,260],['pill',r[16]+.2,r[17]-g,'DOST KO BHEJO',540,1080,62,'g'],['follow',r[17],None]]]
for L in E:
    for e in L:
        e[1]=round(max(.05,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.2,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'RULE 1','SALE NAHI','BACHAT DEKHO','g'),(p[4]-g,'RULE 2','1.5% MAHINA','18% SAAL','r'),(p[8]-g,'RULE 3','GHAR ALAG','GALLA ALAG','b'),(p[12]-g,'RULE 4','PEHLE ASSETS','SHAUK BAAD MEIN','y'),(p[14]-g,'RULE 5','WAADA NIBHAO','UDHAAR PAO','g'),(p[17]-g,'AAJ KI ZABAAN','WAHI BHAROSA','CIBIL SCORE','r'),(p[20]-g,'SAWAAL','TUMHARA RULE','KAUN SA?','y')],
 [(0,'NO COST EMI','BYAJ GAYA','SACH MEIN?','y'),(q[3]-g,'CHHUPA KHARCHA','GST AUR FEE','TUM DETE HO','r'),(q[7]-g,'TOTAL','ZERO WALI EMI','₹685 KI','r'),(q[8]-g,'ASLI JHATKA','CARD KA BILL','LATE HUA TOH?','r'),(q[12]-g,'EMI SE PEHLE','YE 3 SAWAAL','POOCHO','g'),(q[16]-g,'SAWAAL','TUMNE EMI PAR','KYA LIYA?','y')],
 [(0,'CTC KYA HAI','COMPANY KA','POORA KHARCHA','r'),(r[2]-g,'MISAAL','₹6 LAKH KA','MAHINA KITNA?','b'),(r[4]-g,'KATA KAHAN','PF AUR','GRATUITY','r'),(r[7]-g,'HAATH MEIN','₹50,000 NAHI','₹42,800','g'),(r[10]-g,'ASLI KAMAI','KHARCH KE BAAD','JO BACHA','y'),(r[12]-g,'DUKAAN KA RULE','ISE KEHTE HAIN','PADTA','g'),(r[14]-g,'HR SE POOCHO','BAS EK','SAWAAL','b'),(r[16]-g,'BHEJO','US DOST KO','JO JOB DHOONDHE','g')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel108/audio/hookM.wav','''दुकान चलाने वाले घरों के बच्चे अक्सर अठारह साल में ही >> *DUKAAN* chalane wale gharon ke bachche, aksar *18 SAAL* mein hi
वो पाँच money rules सीख लेते हैं >> wo *5 MONEY RULES* seekh lete hain
जो बाकी लोग पैंतीस में समझते हैं >> jo baaki log *35* mein samajhte hain
और पाँचवाँ rule आज एक number बन चुका है >> Aur *PAANCHWA RULE* aaj ek number ban chuka hai
जो तुम्हारा loan भी रोक सकता है >> jo tumhara *LOAN BHI ROK* sakta hai!'''),
 A=mk('hookA','reel108/audio/hookA.wav','''दो हज़ार की sale हुई और जेब में बचे सिर्फ सात सौ >> *₹2,000* ki sale hui, aur jeb mein bache sirf *₹700!*
ये हिसाब चाय वाला रोज़ करता है >> Ye hisaab *CHAI WALA* roz karta hai
पर salary वाले कई लोग कभी नहीं करते >> par *SALARY WALE* kai log kabhi nahi karte'''),
 B=mk('hookB','reel1082/audio/hookB.wav','''No cost EMI में cost सच में zero है >> *NO COST EMI* mein cost sach mein *ZERO* hai?
तो फिर bill में ये extra पैसे किस बात के हैं >> Toh phir bill mein ye *EXTRA PAISE* kis baat ke hain?'''),
 C=mk('hookC','reel1083/audio/hookC.wav','''Offer letter में छह लाख लिखा था >> Offer letter mein *₹6 LAKH* likha tha
तो हर महीने हाथ में पचास हज़ार क्यों नहीं आते >> toh har mahine haath mein *₹50,000* kyun nahi aate?'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('DUKAAN KE','5 MONEY RULES','g'),'A':('₹2,000 KI SALE','JEB MEIN ₹700?','r'),'B':('NO COST EMI','SACH MEIN ZERO?','r'),'C':('CTC ₹6 LAKH','HAATH MEIN KITNA?','y')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('umar',-.6,F(m,1)-g,.2),v('rules',F(m,1),F(m,2)-g),['num',F(m,2),F(m,3)-g,'18 VS 35',540,860,190,'y'],v('five',F(m,3),F(m,4)-g),v('cibil',F(m,4),None,F(m,4)-3.0)],
 'A':[v('chai',-.6,F(n,1)-g,-3.6),v('asli',F(n,1),F(n,2)-g,F(n,1)-.6),v('ctc',F(n,2),None)],
 'B':[v('ncemi',-.6,F(o,1)-g,-.9),v('fee',F(o,1),None)],
 'C':[v('ctc',-.6,F(z,1)-g,-1.2),['num',F(z,1),None,'₹50,000?',540,860,190,'r']]}
for L in HOOKE.values(): L[-1][2]=None
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[2],p[5]],p[7],p[17]),([q[3],q[8]],q[12],q[16]),([r[4],r[6]],r[7],r[13])]
