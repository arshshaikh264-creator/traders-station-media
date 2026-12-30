import json,sys; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']
import d88
TITLE='2026 IPO report card: 128 IPO, kitno ne paisa banaya'; LABEL='IPO REPORT CARD'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'vo99/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,[l.strip() for l in L.strip().split('\n')])
a=mk('body','reel99/audio/body.wav','''2026 में 21 December तक, >> *2026* mein, *21 DECEMBER* tak
IPO से करीब एक लाख पचासी हज़ार करोड़ रुपये >> IPO se kareeb *₹1.85 LAKH CRORE*
जुटाए गए >> *JUTAYE* gaye
लगातार तीसरा record साल >> Lagataar teesra *RECORD* saal!
सबसे बड़ा IPO >> *SABSE BADA* IPO?
Jio Platforms >> *JIO PLATFORMS*
करीब तीस हज़ार करोड़ का >> kareeb *₹30,000 CRORE* ka
India का अब तक का सबसे बड़ा >> India ka ab tak ka *SABSE BADA!*
अब असली सवाल return >> Ab asli sawaal, *RETURN?*
एक सौ अट्ठाईस में से >> *128* mein se
करीब तिरासी अभी >> kareeb *83* abhi
issue price से ऊपर हैं >> issue price se *UPAR* hain
और पैंतालीस नीचे >> Aur *45 NEECHE!*
बीच वाला यानी median return >> Beech wala, yaani *MEDIAN* return
करीब पंद्रह percent >> kareeb *15%*
2025 में ये minus में था >> *2025* mein ye *MINUS* mein tha!
ग्यारह IPO ने तो >> *11 IPO* ne toh
पैसा double कर दिया >> paisa *DOUBLE* kar diya!
सबसे ऊपर Indo-MIM >> Sabse upar *INDO-MIM*
करीब दो सौ percent >> kareeb *200%!*
और Shadowfax >> Aur *SHADOWFAX?*
Listing के दिन >> *LISTING* ke din
करीब नौ percent नीचे खुला >> kareeb *9% NEECHE* khula
फिर issue price से >> Phir *ISSUE PRICE* se
डेढ़ सौ percent ऊपर चला गया >> *150% UPAR* chala gaya!
तो सबक क्या है >> Toh *SABAK* kya hai?
Listing का दिन ही सब कुछ नहीं >> Listing ka din hi *SAB KUCH NAHI*
और हर IPO में पैसा नहीं बनता >> Aur har IPO mein *PAISA NAHI* banta
Apply से पहले >> *APPLY* se pehle
business समझो >> *BUSINESS* samjho
valuation देखो >> *VALUATION* dekho
और subscription check करो >> aur *SUBSCRIPTION* check karo
ये reel उस दोस्त को भेजो >> Ye reel us *DOST KO BHEJO*
जो हर IPO में apply करता है >> jo *HAR IPO* mein apply karta hai
और follow कर लो >> Aur *FOLLOW* kar lo''')
b=mk('bodyB','reel992/audio/body.wav','''सोचो दो दोस्त हैं >> Socho, *2 DOST* hain
पहले दोस्त को IPO में >> *PEHLE* dost ko, IPO mein
allotment मिल गया >> *ALLOTMENT* mil gaya
2026 में ऐसे investors का >> *2026* mein aise *INVESTORS* ka
median return >> *MEDIAN* return
करीब सोलह percent रहा >> kareeb *16%* raha!
दूसरे दोस्त ने >> *DOOSRE* dost ne
listing वाले दिन >> *LISTING* wale din
closing price पर खरीदा >> *CLOSING PRICE* par khareeda
उसका median return >> Uska *MEDIAN* return?
लगभग zero >> Lagbhag *ZERO!*
एक सौ छब्बीस share में से >> *126 SHARE* mein se
आधे यानी तिरसठ >> aadhe, yaani *63*
आज अपने listing day के दाम से >> aaj apne *LISTING DAY* ke daam se
भी नीचे हैं >> bhi *NEECHE* hain!
ऐसा क्यों >> Aisa *KYUN?*
Listing के दिन >> *LISTING* ke din
जोश सबसे ज़्यादा होता है >> *JOSH* sabse zyada hota hai
लोग company नहीं >> Log *COMPANY* nahi
भागता हुआ price देखते हैं >> *BHAAGTA HUA PRICE* dekhte hain
तो क्या करें >> Toh *KYA KAREIN?*
पहला listing के दिन >> Pehla, *LISTING* ke din
जल्दी मत करो >> *JALDI MAT* karo
दूसरा company का >> Doosra, *COMPANY* ka
अगला result आने दो >> agla *RESULT* aane do
तीसरा उसी business की >> Teesra, usi *BUSINESS* ki
दूसरी company से >> doosri *COMPANY* se
valuation compare करो >> *VALUATION* compare karo
और याद रखो >> Aur *YAAD* rakho
median मतलब बीच वाला number >> *MEDIAN* matlab, beech wala number
कुछ share बहुत ऊपर गए >> Kuch share bahut *UPAR* gaye
कुछ बहुत नीचे >> kuch bahut *NEECHE*
ये सिर्फ सीखने के लिए है >> Ye sirf *SEEKHNE* ke liye hai
किसी share की सलाह नहीं >> kisi share ki *SALAAH NAHI*
Save कर लो >> *SAVE* kar lo
अगली listing से पहले काम आएगा >> agli *LISTING* se pehle kaam aayega
और follow कर लो >> Aur *FOLLOW* kar lo''')
c=mk('bodyC','reel993/audio/body.wav','''Retail investors >> *RETAIL* investors
यानी आम लोगों ने >> yaani *AAM LOGON* ne
करीब पैंतालीस हज़ार आठ सौ करोड़ रुपये लगाए >> kareeb *₹45,800 CRORE* lagaye!
Mutual funds ने >> *MUTUAL FUNDS* ne
करीब सैंतीस हज़ार पाँच सौ करोड़ >> kareeb *₹37,500 CRORE*
और विदेशी funds ने >> Aur *VIDESHI FUNDS* ne
करीब चौंतीस हज़ार सात सौ करोड़ >> kareeb *₹34,700 CRORE*
दो हज़ार तेईस के बाद >> *2023* ke baad
पहली बार retail सबसे आगे >> pehli baar *RETAIL SABSE AAGE!*
पर क्या सबको पैसा मिला >> Par kya *SABKO PAISA* mila?
नहीं >> *NAHI!*
करीब हर तीसरा IPO >> Kareeb *HAR TEESRA* IPO
अभी issue price से नीचे है >> abhi issue price se *NEECHE* hai
यानी भीड़ नहीं >> Yaani *BHEED* nahi
दाम matter करता है >> *DAAM* matter karta hai
तो IPO महंगा है या सस्ता >> Toh IPO *MEHENGA* hai ya *SASTA*
कैसे देखें >> *KAISE* dekhein?
P/E ratio से >> *P/E RATIO* se!
एक share का दाम >> Ek share ka *DAAM*
भाग एक share की सालाना कमाई >> bhaag, ek share ki *SAALANA KAMAAI*
मान लो दाम पाँच सौ रुपये >> Maan lo daam *₹500*
और कमाई दस रुपये >> aur kamaai *₹10*
तो P/E हुआ पचास >> Toh P/E hua *50*
अब उसी business की >> Ab usi *BUSINESS* ki
listed companies का P/E देखो >> *LISTED* companies ka P/E dekho
अगर IPO का P/E >> Agar *IPO KA P/E*
उनसे बहुत ज़्यादा है >> unse bahut *ZYADA* hai
तो पूछो क्यों >> toh poocho, *KYUN?*
ये जानकारी company के >> Ye *JAANKARI* company ke
RHP में मिलती है >> *RHP* mein milti hai
ये सलाह नहीं सिर्फ सीख है >> Ye salaah nahi, sirf *SEEKH* hai
तुमने 2026 में >> Tumne *2026* mein
कितने IPO में apply किया >> *KITNE IPO* mein apply kiya?
Comment में लिखो >> *COMMENT* mein likho
और follow कर लो >> Aur *FOLLOW* kar lo''')
def _fix(S,d,shifts,own):   # times of the first version moved along by the new lines (30 Dec 2026 number fix)
    ns={}; exec(open(A+d+'/spec.v1.txt').read(),ns); o=[t for t,_ in ns['BODY0']]; assert len(o)==len(S.caps)
    S.caps=[(own.get(i,round(t+sum(h for z,h in shifts if t>=z),2)),x) for i,(t,(_,x)) in enumerate(zip(o,S.caps))]; T=[t for t,_ in S.caps]; assert all(q>r+.3 for r,q in zip(T,T[1:])),T
_fix(a,'reel99',[(4.4,1.79),(23.8,.72)],{1:2.77,2:5.4,15:24.3}); _fix(b,'reel992',[(7.5,1.09)],{3:4.0,4:6.19,5:7.09}); _fix(c,'reel993',[(47.6,.08)],{32:46.38})
C=[a.caps,b.caps,c.caps]; g=.05
v=lambda n,t0,t1,st=None: ['refp',t0,t1,'v_'+n,540,0,0,0,(t0 if st is None else st)]
S3='₹1.97'
p,q,r=[[t for t,_ in s.caps] for s in (a,b,c)]
S5=lambda t0,t1,rows,y=800,gp=205: ['rows',t0,t1,y,rows,gp]
E=[[
 v('raise',.05,p[3]-g,-.1),v('rec',p[3],p[4]-g),v('tro',p[4],p[5]-g,p[4]-.1),v('jio',p[5],p[7]-g,p[5]-.1),v('jh',p[7],p[8]-g),
 ['emo',p[8],p[9]-g,'🤔',540,900,300],v('dots',p[9],p[13]-g),v('med',p[13],p[15]-g,p[14]-1.0),v('sv',p[15],p[16]-g,p[15]-.1),
 v('dbl',p[16],p[18]-g),v('ind',p[18],p[19]-g),v('g200',p[19],p[20]-g,p[19]-.3),v('sfx',p[20],p[21]-g),
 ['emo',p[21],p[22]-g,'🔔',540,900,300],S5(p[22],p[23]-g,[['🏷️','ISSUE PRICE','₹124','b',p[22]],['🔔','LISTING (NSE)','₹112.60','r',p[22]+.5]]),v('g150',p[23],p[25]-g),
 ['emo',p[25],p[26]-g,'🔍',540,900,300],v('les',p[26],p[27]-g),v('har',p[27],p[28]-g),v('chk',p[28],p[32]-g),v('dost',p[32],p[34]-g),['follow',p[34],None]],[
 ['emo',.05,q[1]-g,'👥',540,900,300],['emo',q[1],q[2]-g,'1️⃣',540,900,300],['num',q[2],q[3]-g,'ALLOTMENT',540,770,150,'g'],['emo',q[2]+.1,q[3]-g,'📄',540,1040,190],
 ['num',q[3],q[6]-g,'+16%',540,770,220,'g'],['emo',q[3]+.15,q[6]-g,'🚀',540,1030,180],['pill',q[4],q[6]-g,'MEDIAN RETURN',540,1258,52,'g'],
 ['emo',q[6],q[7]-g,'2️⃣',540,900,300],['emo',q[7],q[9]-g,'🔔',540,838,240],['pill',q[8],q[9]-g,'CLOSING PRICE PAR',540,1238,54,'y'],
 ['num',q[9],q[11]-g,'~0%',540,770,230,'r'],['emo',q[9]+.15,q[11]-g,'⚖️',540,1030,180],['pill',q[9]+.5,q[11]-g,'MEDIAN RETURN',540,1258,52,'r'],
 S5(q[11],q[13]-g,[['📊','KUL SHARE','126','b',q[11]],['📉','LISTING DAAM SE NEECHE','63','r',q[12]]]),['num',q[13],q[15]-g,'AADHE!',540,800,190,'r'],['emo',q[13]+.1,q[15]-g,'⚠️',540,1050,180],
 ['emo',q[15],q[16]-g,'🤔',540,900,300],['emo',q[16],q[18]-g,'🔔',540,838,240],['pill',q[17],q[18]-g,'JOSH SABSE ZYADA',540,1238,54,'y'],['emo',q[18],q[20]-g,'🚀',540,900,300],
 ['emo',q[20],q[21]-g,'🔍',540,900,300],['emo',q[21],q[23]-g,'1️⃣',540,838,240],['pill',q[21]+.3,q[23]-g,'JALDI MAT KARO',540,1238,56,'r'],['emo',q[23],q[25]-g,'2️⃣',540,838,240],['pill',q[23]+.3,q[25]-g,'AGLA RESULT AANE DO',540,1238,54,'g'],
 ['emo',q[25],q[27]-g,'3️⃣',540,838,240],['pill',q[25]+.3,q[27]-g,'DOOSRI COMPANY DEKHO',540,1238,52,'y'],['emo',q[27],q[28]-g,'⚖️',540,900,300],
 v('med',q[28],q[30]-g,q[28]-1),S5(q[30],q[32]-g,[['📈','KUCH SHARE','BAHUT UPAR','g',q[30]],['📉','KUCH SHARE','BAHUT NEECHE','r',q[31]]]),v('les',q[32],q[34]-g),['emo',q[34],q[36]-g,'🔖',540,900,300],['follow',q[36],None]],[
 v('rtl',.05,r[3]-g),S5(r[3],r[7]-g,[['🙋','RETAIL','₹45,800 CR','g',r[3]],['🏦','MUTUAL FUNDS','₹37,500 CR','b',r[4]-.3],['🌍','VIDESHI FUNDS','₹34,700 CR','y',r[6]-.3]],740,190),v('rmf',r[7],r[9]-g,r[7]),
 ['emo',r[9],r[10]-g,'🤔',540,900,300],['num',r[10],r[11]-g,'NAHI!',540,790,200,'r'],['emo',r[10]+.05,r[11]-g,'⚠️',540,1050,185],v('dots',r[11],r[13]-g,r[11]-.8),
 ['emo',r[13],r[14]-g,'👥',540,900,300],['emo',r[14],r[15]-g,'⚖️',540,838,240],['pill',r[14]+.2,r[15]-g,'DAAM DEKHO',540,1238,60,'y'],['emo',r[15],r[17]-g,'🔍',540,900,300],
 ['num',r[17],r[18]-g,'P/E RATIO',540,780,170,'y'],['emo',r[17]+.1,r[18]-g,'⚖️',540,1040,185],
 S5(r[18],r[20]-g,[['🏷️','SHARE KA DAAM','÷','y',r[18]],['💰','EK SHARE KI KAMAAI','','g',r[19]]]),
 S5(r[20],r[23]-g,[['🏷️','DAAM','₹500','y',r[20]],['💰','KAMAAI','₹10','g',r[21]],['⚖️','P/E','50','r',r[22]]],740,190),
 S5(r[23],r[25]-g,[['🆕','IPO KA P/E','?','y',r[23]],['🏢','LISTED COMPANY KA P/E','?','b',r[24]]]),['emo',r[25],r[27]-g,'🚀',540,838,240],['pill',r[26],r[27]-g,'BAHUT ZYADA?',540,1238,58,'r'],['num',r[27],r[28]-g,'KYUN?',540,790,200,'r'],['emo',r[27]+.05,r[28]-g,'🤔',540,1050,185],
 ['emo',r[28],r[30]-g,'📄',540,900,300],['clist',r[30],r[31]-g,'YE SALAAH NAHI HAI',540,740,820,[['APPLY KARO',0,r[30]+.2],['AVOID KARO',0,r[30]+.6]]],v('dost',r[31],r[31]+.3) if 0 else ['emo',r[31],r[33]-g,'👥',540,838,240],['pill',r[32],r[33]-g,'KITNE IPO?',540,1238,60,'y'],['pill',r[33],r[34]-g,'COMMENT KARO 👇',540,900,64,'y'],['follow',r[34],None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'PAISA','2026 MEIN, 21 DEC TAK','₹1.85 LAKH CRORE','y'),(p[4]-g,'SABSE BADA','SABSE BADA IPO','JIO PLATFORMS','b'),(p[8]-g,'RETURN','ASLI SAWAAL','RETURN KITNA?','y'),(p[9]-g,'128 IPO','128 MEIN SE, 21 DEC TAK','83 UPAR, 45 NEECHE','g'),(p[13]-g,'MEDIAN','BEECH WALA RETURN','KAREEB 15%','g'),(p[16]-g,'TOPPER','11 IPO NE KIYA','PAISA DOUBLE','g'),(p[20]-g,'TWIST','NEECHE KHULA, PHIR','150% UPAR','y'),(p[25]-g,'SABAK','LISTING KA DIN','SAB KUCH NAHI','r'),(p[28]-g,'CHECKLIST','APPLY SE PEHLE','3 CHEEZEIN DEKHO','y'),(p[32]-g,'BHEJO','HAR IPO WALE','DOST KO BHEJO','g')],
 [(0,'2 DOST','EK IPO, DO DOST','KISKA FAYDA?','y'),(q[1]-g,'DOST 1','PEHLA DOST','ALLOTMENT MILA','g'),(q[6]-g,'DOST 2','DOOSRA DOST','LISTING PAR KHAREEDA','r'),(q[11]-g,'63 SHARE','LISTING DAY KE DAAM SE','AADHE NEECHE','r'),(q[15]-g,'KYUN','LISTING KE DIN','JOSH ZYADA','y'),(q[20]-g,'KYA KAREIN','TOH KYA KAREIN?','3 BAATEIN','g'),(q[28]-g,'MEDIAN','MEDIAN MATLAB','BEECH WALA NUMBER','b'),(q[32]-g,'DHYAAN','SIRF SEEKHNE KE LIYE','SALAAH NAHI','r'),(q[34]-g,'SAVE','AGLI LISTING SE PEHLE','KAAM AAYEGA','g')],
 [(0,'RETAIL','AAM LOGON NE LAGAYE','₹45,800 CRORE','g'),(r[3]-g,'KISNE KITNA','IPO MEIN PAISA','KISNE KITNA LAGAYA','y'),(r[7]-g,'AAGE','2023 KE BAAD PEHLI BAAR','RETAIL SABSE AAGE','g'),(r[9]-g,'SACH','SABKO PAISA MILA?','NAHI!','r'),(r[13]-g,'DAAM','BHEED NAHI','DAAM DEKHO','y'),(r[17]-g,'P/E','MEHENGA YA SASTA?','P/E RATIO','y'),(r[23]-g,'COMPARE','USI BUSINESS KI','LISTED COMPANY SE','b'),(r[28]-g,'KAHAN','KAHAN MILEGA?','COMPANY KA RHP','g'),(r[31]-g,'SAWAAL','2026 MEIN TUMNE','KITNE IPO BHARE?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel99/audio/hookM.wav','''दो हज़ार छब्बीस में >> *2026* mein
एक सौ अट्ठाईस IPO आए >> *128 IPO* aaye!
कितनों ने पैसा बनाया >> Kitno ne *PAISA BANAYA?*
पूरा report card देखो >> Poora *REPORT CARD* dekho!'''),
 A=mk('hookA','reel99/audio/hookA.wav','''2026 का हर तीसरा IPO >> 2026 ka *HAR TEESRA* IPO
अपने issue price >> apne *ISSUE PRICE*
से नीचे है >> se *NEECHE* hai!
कहीं तुम्हारे वाला भी तो नहीं >> Kahin *TUMHARE WALA* bhi toh nahi?'''),
 B=mk('hookB','reel992/audio/hookB.wav','''IPO में allotment नहीं मिला >> IPO mein *ALLOTMENT NAHI* mila
तो listing वाले दिन ही >> toh *LISTING* wale din hi
share खरीद लिया >> share *KHAREED* liya?
ये number ज़रूर देखो >> Ye *NUMBER* zaroor dekho!'''),
 C=mk('hookC','reel993/audio/hookC.wav','''2026 में IPO में >> 2026 mein *IPO* mein
सबसे ज़्यादा पैसा किसने लगाया >> sabse zyada paisa *KISNE* lagaya?
विदेशी funds ने नहीं >> *VIDESHI FUNDS* ne nahi
हमने >> *HUMNE!*'''))
F=lambda S,i:S.caps[i][0]
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('2026: 21 DEC TAK 128 IPO','KISNE PAISA BANAYA?','y'),'A':('HAR TEESRA IPO','ISSUE PRICE SE NEECHE','r'),'B':('LISTING KE DIN KHAREEDA?','YE NUMBER DEKHO','r'),'C':('IPO MEIN SABSE ZYADA PAISA','KISNE LAGAYA?','y')}
m,n,o,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('yr',-.6,F(m,2)-g,-.6),v('q',F(m,2),F(m,3)-g,F(m,2)-.1),v('rc',F(m,3),None)],
 'A':[v('dots',-.6,F(n,3)-g,-1.6),['emo',F(n,3),None,'🤔',540,900,300]],
 'B':[['emo',-.6,F(o,1)-g,'📄',540,900,300],['emo',F(o,1),F(o,3)-g,'🔔',540,900,300],['emo',F(o,3),None,'⚠️',540,900,300]],
 'C':[['emo',-.6,F(z,2)-g,'🤔',540,900,300],['emo',F(z,2),F(z,3)-g if F(z,3)-F(z,2)>.4 else F(z,2)+.4,'⚖️',540,900,300],v('rtl',max(F(z,3),F(z,2)+.45),None)]}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([p[8],p[20]],p[9],p[25]),([q[6],q[20]],q[9],q[28]),([r[9],r[17]],r[9],r[28])]
if __name__=='__main__' and len(sys.argv)>1:
    for k,s in (('M',a),('B',b),('C',c),*H.items()): print(k,[(i,t,x) for i,(t,x) in enumerate(s.caps)])
