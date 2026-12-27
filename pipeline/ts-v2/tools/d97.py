import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='Jio Payments Bank: 17 minute mein 3.63 crore'; LABEL='CYBER ALERT'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel97/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel97/audio/body.wav',["Toh *HUA KYA?*","Unnees December, >> *19 DECEMBER,*","dopahar paune teen baje >> dopahar *2:48* baje","Reports ke mutabik","hacker seedhe *BANK* mein","*NAHI GHUSA!*","Wo ek *SOFTWARE COMPANY*","ke system mein ghusa","jo bank ke *AGENTS* ke","transaction sambhalti thi","Aur wahan se","satrah minute mein >> *17 MINUTE* mein","ek sau das transfer! >> *110 TRANSFER!*","Paisa *ALAG-ALAG* accounts mein","*POLICE* ab tak","kareeb adsath lakh hi >> kareeb *₹68 LAKH* hi","*FREEZE* kar paayi hai","Aur ye *AKELA* case nahi hai","December mein","kam se kam saat bankon se >> kam se kam *7 BANKON* se","*CYBER* ghatna ki khabar aayi","*ASLI SABAK* kya hai?","Bank *AKELA* nahi chalta","Ek bhi *KADI KAMZOR*","aur hacker *ANDAR!*","Par *GHABRAKAR*","saara paisa *MAT NIKALO*","Ye chaar kaam karo >> Ye *4 KAAM* karo","Pehla >> *PEHLA*","Bank *DOOBE* toh beema","sirf paanch lakh tak ka hai >> sirf *₹5 LAKH* tak ka hai","Zyada hai toh","do teen bankon mein baanto >> *2-3 BANKON* mein baanto","Doosra >> *DOOSRA*","har transaction ka","*ALERT ON* rakho","Teesra >> *TEESRA*","*UPI* ki *LIMIT* kam rakho","Chautha >> *CHAUTHA*","*GADBAD* dikhe toh","*BANK* ko batao","aur unnees tees par call karo >> aur *1930* par call karo","Tumhara paisa *KITNE*","bankon mein hai?","*COMMENT* karo","Aur *FOLLOW* kar lo"])
S1=mk('bodyB','reel972/audio/body.wav',["*JIO PAYMENTS BANK*","ke case mein","reports ke mutabik","paisa *MULE ACCOUNTS* mein gaya","*MULE ACCOUNT* kya hota hai?","Wo account jo","*KISI AUR* ke naam par hota hai","par chalata *THAG* hai","*CHORI KA PAISA*","pehle wahan aata hai","phir *MINUTON* mein","aage nikal jaata hai","Aur ye account","*DETA KAUN HAI?*","Koi *STUDENT*","koi *BEROZGAAR*","jise *AASAAN KAMAI* ka","laalach diya gaya","Phir *POLICE* kiske","ghar pahunchti hai?","*JISKE NAAM* par account hai!","Account *FREEZE*","aur *CASE* alag se","Toh teen baatein yaad rakho >> Toh *3 BAATEIN* yaad rakho","Ek >> *EK*","Apna *ACCOUNT,*","*ATM CARD* ya *SIM*","kisi ko *KIRAAYE*","par *MAT DO*","Do >> *DO*","*ANJAAN PAISA* aaye","toh aage *MAT BHEJO*","pehle *BANK* ko batao","Teen >> *TEEN*","*COMMISSION* lekar","paisa *GHUMANE* wali naukri","naukri nahi, *JAAL* hai!","Ye reel apne *COLLEGE*","wale dost ko *BHEJO*","Aur *FOLLOW* kar lo"])
S2=mk('bodyC','reel973/audio/body.wav',["Khabron ke mutabik","ye alert bees December ko gaya >> ye alert *20 DECEMBER* ko gaya","Matlab *SOFTWARE* ke wo","*CHHED* jinse hacker","pehle hi *GHUS* rahe hain","*RBI* ne kaha","*TURANT* theek karo","ya wo system *ALAG* kar do","Ab bank ka software","toh tum *THEEK NAHI* kar sakte","Par *APNI TARAF* ke","chaar darwaze band >> *4 DARWAZE* band","kar sakte ho","Pehla darwaza >> *PEHLA* darwaza","*PURANA APP*","Bank ka app aaj hi","*UPDATE* karo","Doosra >> *DOOSRA*","Ek hi *PASSWORD*","Har bank ka *ALAG* rakho","Teesra >> *TEESRA*","UPI ki *BADI LIMIT*","Jitni *ZAROORAT*","utni *LIMIT*","Chautha >> *CHAUTHA*","*BAND PADE* alert","*SMS* aur *APP*","dono *ON* karo","Aur sabse *ZAROORI*","*OTP,* pin, password","kisi ko *NAHI*","Koi *BANK WALA* bankar","call kare, tab bhi *NAHI!*","Aur agar bank ka","app hi *BAND* ho jaaye?","Do teen din ka cash >> *2-3 DIN* ka cash","*GHAR* par rakho","poori savings *NAHI*","Chaar mein se tumhare >> *4* mein se tumhare","kitne darwaze *BAND* hain?","*COMMENT* karo","Aur *FOLLOW* kar lo"])
C=[S0.caps,S1.caps,S2.caps]; a,b,c=S0,S1,S2; g=.05
v=lambda n,t0,t1,h=560,st=None,y=910: ['refp',t0,t1,'v_'+n,540,y,h,0,(t0 if st is None else st)]
a_=[t for t,_ in a.caps]; b_=[t for t,_ in b.caps]; k=[t for t,_ in c.caps]
A_=a_;K=k
E=[[
 v('map',.05,A_[3]-g,640),v('hack',A_[3],A_[8]-g,480,A_[3]),['stamp',A_[5],A_[6]-g,'BANK MEIN NAHI!',540,1190,64,'g'],
 v('chain',A_[8],A_[10]-g,680,A_[8]-1.6),['pill',A_[8]+.4,A_[10]-g,'AGENTS KE TRANSACTION',540,1290,42,'b'],
 ['num',A_[10],A_[12]-g,'17 MINUTE',540,900,170,'y'],v('acc',A_[12],A_[14]-g,560,A_[12]-1.),
 v('frz',A_[14],A_[17]-g,580,A_[14]-.3),
 v('toi',A_[17],A_[18]-g,580,A_[17]-1.4),
 ['num',A_[18],A_[21]-g,'7 BANK',540,780,190,'r'],['pill',A_[19],A_[21]-g,'KOTAK · JIO PAYMENTS',540,950,46,'b'],['pill',A_[19]+.5,A_[21]-g,'MAHARASHTRA · PUNJAB & SIND',540,1060,46,'y'],['pill',A_[19]+1.,A_[21]-g,'BOI · CSB · SARASWAT',540,1170,46,'g'],
 v('chain',A_[21],A_[25]-g,690,A_[21]-2.1),
 v('bed',A_[25],A_[27]-g,620,A_[25]-2.6),['stamp',A_[26],A_[27]-g,'GHABRAO MAT!',540,1260,60,'g'],
 ['num',A_[27],A_[28]-g,'4 KAAM',540,900,210,'g'],
 v('ins',A_[28],A_[31]-g,570,A_[28]),['rows',A_[31],A_[33]-g,820,[['🏦','BANK 1','₹5 LAKH TAK','b',A_[31]],['🏦','BANK 2','₹5 LAKH TAK','g',A_[32]],['🏦','BANK 3','₹5 LAKH TAK','y',A_[32]+.5]],150],
 v('alr',A_[33],A_[38]-g,440,A_[36]-1.7 if A_[36]-1.7>A_[33] else A_[33]),['pill',A_[35],A_[36]-g,'ALERT ON ✓',540,1190,54,'g'],['pill',A_[37],A_[38]-g,'LIMIT KAM',540,1190,54,'y'],
 v('tel',A_[38],A_[42]-g,560,A_[38]),
 ['emo',A_[42],A_[44]-g,'🏦',540,800,270],['num',A_[42]+.3,A_[44]-g,'1? 2? 3?',540,1090,150,'y'],['pill',A_[44],A_[45]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',A_[45],None]],[
 v('jio',.05,b_[2]-g,640),v('acc',b_[2],b_[4]-g,560,b_[2]-1.4),
 ['emo',b_[4],b_[5]-g,'❓',540,900,300],
 ['rows',b_[5],b_[8]-g,820,[['🪪','NAAM','KISI AUR KA','b',b_[6]],['🥷','CHALATA HAI','THAG','r',b_[7]]],170],
 v('acc',b_[8],b_[12]-g,560,b_[8]-.4),['pill',b_[10],b_[12]-g,'MINUTON MEIN AAGE',540,1260,48,'r'],
 ['emo',b_[12],b_[14]-g,'🤔',540,900,300],
 ['rows',b_[14],b_[18]-g,820,[['🎓','STUDENT','','b',b_[14]],['💼','BEROZGAAR','','y',b_[15]],['💸','AASAAN KAMAI','LAALACH','r',b_[16]]],160],
 ['emo',b_[18],b_[20]-g,'🚨',540,800,270],['stamp',b_[19],b_[20]-g,'GHAR PAR POLICE',540,1090,64,'r'],
 ['rows',b_[20],b_[23]-g,820,[['🪪','JISKE NAAM PAR','ACCOUNT','y',b_[20]],['🧊','ACCOUNT','FREEZE','b',b_[21]],['⚖️','CASE','ALAG SE','r',b_[22]]],160],
 ['num',b_[23],b_[24]-g,'3 BAATEIN',540,900,170,'y'],
 ['clist',b_[24],b_[29]-g,'KIRAAYE PAR MAT DO',540,740,860,[['BANK ACCOUNT',0,b_[25]],['ATM CARD',0,b_[26]],['SIM CARD',0,b_[26]+.45]]],
 ['emo',b_[29],b_[32]-g,'💰',540,780,250],['stamp',b_[31],b_[32]-g,'AAGE MAT BHEJO!',540,1060,66,'r'],v('tel',b_[32],b_[33]-g,560,b_[32]),
 ['rows',b_[33],b_[36]-g,820,[['💼','"NAUKRI"','PAISA GHUMAO','y',b_[33]],['🤑','COMMISSION','MILEGA','g',b_[34]]],170],['emo',b_[36],b_[37]-g,'🕸️',540,790,260],['stamp',b_[36]+.35,b_[37]-g,'YE JAAL HAI!',540,1070,76,'r'],
 ['emo',b_[37],b_[39]-g,'🎓',540,800,260],['pill',b_[38],b_[39]-g,'DOST KO BHEJO 📲',540,1080,60,'g'],['follow',b_[39],None]],[
 v('rbi',.05,K[2]-g,540,-1.9),['emo',K[2],K[5]-g,'🕳️',540,760,230],v('hack',K[3],K[3]+.01,10) if 0 else ['stamp',K[4],K[5]-g,'HACKER ANDAR!',540,1060,70,'r'],
 v('rbi',K[5],K[8]-g,520,K[5]-2.4,870),['stamp',K[6],K[8]-g,'TURANT THEEK KARO!',540,1220,58,'g'],
 v('chain',K[8],K[10]-g,690,K[8]-5),['num',K[10],K[13]-g,'4 DARWAZE',540,1080,150,'g'],['emo',K[10],K[13]-g,'🚪',540,800,250],
 ['emo',K[13],K[17]-g,'📲',540,790,250],['num',K[14],K[15]-g,'PURANA APP',540,1070,130,'r'],['num',K[15],K[17]-g,'UPDATE ✓',540,1070,140,'g'],
 ['rows',K[17],K[20]-g,820,[['🔑','EK HI PASSWORD','GALAT','r',K[17]+.1],['🔐','HAR BANK KA','ALAG','g',K[19]]],170],
 v('alr',K[20],K[24]-g,440,K[21]-1.3),['pill',K[22],K[24]-g,'JITNI ZAROORAT, UTNI LIMIT',540,1200,48,'b'],
 ['emo',K[24],K[26]-g,'🔕',540,900,290],['clist',K[26],K[28]-g,'ALERT ON KARO',540,760,820,[['SMS ALERT',1,K[26]],['APP ALERT',1,K[26]+.45]]],
 ['num',K[28],K[29]-g,'SABSE ZAROORI',540,900,140,'y'],v('otp',K[29]-.1,K[33]-g,650,K[29]-.1),
 ['emo',K[33],K[35]-g,'📵',540,900,290],v('cash',K[35],K[38]-g,540,K[35]),
 ['num',K[38],K[40]-g,'0 · 1 · 2 · 3 · 4',540,900,140,'y'],['pill',K[40],K[41]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',K[41],None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
        if e[0]=='refp': e[8]=round(e[8],2)
B=[[(0,'KAB','19 DECEMBER','HUA KYA?','y'),(A_[3]-g,'KAISE','HACKER GHUSA','VENDOR KE RAASTE','r'),(A_[10]-g,'17 MINUTE','SIRF 17 MINUTE','110 TRANSFER','y'),(A_[14]-g,'POLICE','AB TAK FREEZE','₹68 LAKH','b'),(A_[17]-g,'AUR BANK','AKELA CASE NAHI','7 BANK, 1 MAHINA','r'),(A_[21]-g,'SABAK','ASLI SABAK','EK KADI KAMZOR','r'),(A_[25]-g,'SHAANT','SAARA PAISA','MAT NIKALO','g'),(A_[27]-g,'KAAM','AB KYA KAREIN?','4 KAAM KARO','g'),(A_[28]-g,'1','KAAM 1','₹5 LAKH BEEMA','b'),(A_[33]-g,'2','KAAM 2','ALERT ON','g'),(A_[36]-g,'3','KAAM 3','UPI LIMIT KAM','y'),(A_[38]-g,'4','KAAM 4','1930 PAR CALL','y'),(A_[42]-g,'SAWAAL','TUMHARA PAISA','KITNE BANK MEIN?','g')],
 [(0,'KAHAN GAYA','CHORI KA PAISA','KAHAN GAYA?','y'),(b_[4]-g,'KYA HAI','YE HOTA KYA HAI?','MULE ACCOUNT','r'),(b_[8]-g,'KAISE','CHORI KA PAISA','AAGE NIKAL JAATA','y'),(b_[12]-g,'KAUN','ACCOUNT DETA','KAUN HAI?','b'),(b_[18]-g,'POLICE','POLICE KISKE','GHAR JAAYEGI?','r'),(b_[23]-g,'YAAD RAKHO','YAAD RAKHO','3 BAATEIN','g'),(b_[24]-g,'1','BAAT 1','KIRAAYE PAR NAHI','r'),(b_[29]-g,'2','BAAT 2','ANJAAN PAISA','y'),(b_[33]-g,'3','BAAT 3','COMMISSION JAAL','r'),(b_[37]-g,'BHEJO','COLLEGE WALE','DOST KO BHEJO','g')],
 [(0,'ALERT','RBI KA ALERT','20 DECEMBER','b'),(K[2]-g,'MATLAB','SOFTWARE KE','22 CHHED','r'),(K[5]-g,'RBI','RBI NE KAHA','TURANT THEEK KARO','y'),(K[8]-g,'TUM','TUM KYA KARO?','4 DARWAZE BAND','g'),(K[13]-g,'1','DARWAZA 1','PURANA APP','y'),(K[17]-g,'2','DARWAZA 2','EK HI PASSWORD','r'),(K[20]-g,'3','DARWAZA 3','BADI UPI LIMIT','b'),(K[24]-g,'4','DARWAZA 4','BAND ALERT','y'),(K[28]-g,'OTP','SABSE ZAROORI','OTP KISI KO NAHI','r'),(K[33]-g,'APP BAND','APP BAND HO TOH?','2-3 DIN KA CASH','g'),(K[38]-g,'SAWAAL','TUMHARE KITNE','DARWAZE BAND?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel97/audio/hookM.wav',["*JIO PAYMENTS BANK* se,","sirf satrah minute mein >> sirf *17 MINUTE* mein","teen crore tirsath lakh rupaye >> *₹3 CRORE 63 LAKH*","*GAAYAB!*","Aur haan, wahi *JIO,*","*RELIANCE* wala"]),
 A=mk('hookA','reel97/audio/hookA.wav',["Bank ki *TIJORI*","toh *MAZBOOT* thi","Toh phir *HACKER*","saadhe teen crore lekar >> *₹3.5 CRORE* lekar","nikla *KAISE?*"]),
 B=mk('hookB','reel972/audio/hookB.wav',["Tumhara *BANK ACCOUNT*","*KIRAAYE* par chahiye","mahine ke das hazaar milenge >> mahine ke *₹10,000* milenge","Aisa *MESSAGE* aaya hai?","*RUK JAO!*"]),
 C=mk('hookC','reel973/audio/hookC.wav',["*RBI* ne bankon ko","*ALERT* bheja hai","Baees aisi *KAMZORIYAN* >> *22* aisi *KAMZORIYAN*","jinka *HACKER*","faayda utha rahe hain!"]))
F=lambda S,i:S.caps[i][0]
HOOKT={q:x.caps for q,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('SIRF 17 MINUTE MEIN','₹3.63 CRORE GAAYAB','r'),'A':('TIJORI MAZBOOT THI','₹3.5 CRORE KAISE?','y'),'B':('"ACCOUNT KIRAAYE PAR DO"','RUK JAO!','r'),'C':('RBI KA ALERT','22 KAMZORIYAN','r')}
m,q,r,z=[H[x] for x in 'MABC']
HOOKE={'M':[v('jio',-.6,F(m,1)-g,640,-.6),['num',F(m,1),F(m,2)-g,'17 MIN',540,900,230,'y'],v('toi',F(m,2),F(m,4)-g,580,F(m,2)),v('jio',F(m,4),None,640)],
 'A':[['emo',-.6,F(q,2)-g,'🏦',540,820,300],['stamp',F(q,1),F(q,2)-g,'TIJORI MAZBOOT ✓',540,1100,62,'g'],v('hack',F(q,2),None,480,F(q,2)-.4)],
 'B':[['rows',-.6,F(r,3)-g,820,[['💬','ACCOUNT CHAHIYE','KIRAAYE PAR','b',-.6],['💸','HAR MAHINE','₹10,000','g',F(r,2)]],180],['emo',F(r,3),F(r,4)-g,'📩',540,900,300],['emo',F(r,4),None,'✋',540,900,320]],
 'C':[v('rbi',-.6,F(z,3)-g,540,-.6),v('chain',F(z,3),None,690,F(z,3)-6.1)]}
HOOKE={x:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in L] for x,L in HOOKE.items()}
RY=[([A_[12],A_[24]],A_[17],A_[27]),([b_[8],b_[18]],b_[18],b_[23]),([K[3],K[29]],K[8],K[28])]
if __name__=='__main__' and len(sys.argv)>1:
    for n,s in (('M',a),('B',b),('C',c)): print(n,[(i,t,x) for i,(t,x) in enumerate(s.caps)])
