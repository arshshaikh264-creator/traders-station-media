import json,sys,re; sys.path[:0]=['/home/user/arshad/lib','/home/user/traders_station/tools']; import walign,align
from d88 import cap
import d88
TITLE='Sarkari app store aur farzi APK'; LABEL='PHONE SAFETY'; VS=('MA','B','C')
A='/home/user/traders_station/'; d88.WT=json.load(open(A+'reel95/audio/words.json')); Sp=d88.Sp
mk=lambda k,w,L:Sp(k,A+w,list(map(cap,L)))
S0=mk('body','reel95/audio/body.wav',["Naam hai gav dot in app store >> Naam hai *GOV.IN APPSTORE*","Website eps dot gav dot in >> Website *APPS.GOV.IN*","Yahan ikkees sau se zyada >> Yahan *2,100+*","sarkari apps hain","Teis sector >> *23 SECTOR*","aur saare chhattees states aur UTs >> aur saare *36* states aur UTs","*DIGILOCKER,* BHIM,","Aarogya Setu, sab *YAHIN!*","*SECTOR* se dhoondho","ya apne *STATE* se","Sarkar ka kehna hai","har app list hone se pehle","*CHECK* hoti hai","Phone mein *KAISE* daalein?","*ANDROID* par iski APK","eps dot gav dot in se hi >> *APPS.GOV.IN* se hi","download hoti hai","*PLAY STORE* par nahi hai","*IPHONE* wale abhi","sirf website par dekh sakte hain","Par ek baat *YAAD RAKHO*","*WHATSAPP,* SMS","ya anjaan link se aayi *APK*","kabhi *INSTALL MAT KARNA!*","Chahe us par *SARKARI LOGO*","hi kyun na ho","Ye reel *MUMMY PAPA* ko bhejo","aur unka phone *SAFE* rakho","Aur *FOLLOW* kar lo"])
S1=mk('bodyB','reel952/audio/body.wav',["Aapka *CHALAN* pending hai","Payment ke liye","ye app *DOWNLOAD* karein","Bas yahin se *KHEL*","shuru hota hai!","*STEP EK* >> *STEP 1*","Message mein ek *FILE* aati hai","Naam ke aakhir mein","likha hota hai dot apk >> likha hota hai *.APK*","*STEP DO* >> *STEP 2*","Aap *INSTALL* karte ho","App maangti hai","*SMS* padhne ki permission","*STEP TEEN* >> *STEP 3*","Ab aapka *OTP*","seedha *THAG* ke paas","aur account *KHAALI!*","Pehchanoge *KAISE?*","Teen nishani! >> *3 NISHANI!*","Pehli >> *PEHLI*","Message mein app ki file","aaye toh *SHAK* karo","Doosri >> *DOOSRI*","*JALDI KARO,* warna jurmana","aisa *DARR* dikhaye","Teesri >> *TEESRI*","Number *ANJAAN* ho","ya link mein gav dot in na ho >> ya link mein *GOV.IN* na ho","Aur agar *INSTALL* kar di","*INTERNET* band karo","app *HATAO*","*BANK* ko batao","aur unnees tees par call karo! >> aur *1930* par call karo!","Asli sarkari app chahiye toh","eps dot gav dot in par >> *APPS.GOV.IN* par","jaakar dhoondho","*SAVE* kar lo","Aur *FOLLOW* kar lo"])
S2=mk('bodyC','reel953/audio/body.wav',["Aapke kaam ki","paanch cheezein >> *5 CHEEZEIN*","sarkari store par","Ek >> *EK*","*DIGILOCKER*","Aadhaar, licence, marksheet","sab *PHONE* mein","Do >> *DO*","*BHIM*","Sarkar ka apna *UPI* app","Teen >> *TEEN*","*HEALTH* wali apps","jaise Aarogya Setu","Chaar >> *CHAAR*","*KHETI* aur kisan wali apps","Paanch >> *PAANCH*","Aapki apni *STATE* ki apps","bijli, paani ya certificate","ke kaam ki","Aur dhoondhna *AASAAN* hai","App store gav dot in kholo >> App Store *GOV.IN* kholo","*STATE* chuno ya *SECTOR* chuno","App ka *NAAM* dekho","aur kis *VIBHAAG* ki hai","wo bhi dekho","Bas ek *NIYAM*","App hamesha yahin se","ya *PLAY STORE* se lo","*WHATSAPP* par aayi file se","*KABHI NAHI!*","Aap kaun si sarkari app","chalaate ho?","*COMMENT* karo!","Aur *FOLLOW* kar lo"])
C=[S0.caps,S1.caps,S2.caps]; a,b,c=S0,S1,S2; g=.05
v=lambda n,t0,t1,h=560,st=None,y=900: ['refp',t0,t1,'v_'+n,540,y,h,0,(t0 if st is None else st)]
o=lambda n,t0,t1,h=560,y=910: ['refp',t0,t1,n,540,y,h]
def pr(*L):
    for t,x in zip([c for c in L][::2],[c for c in L][1::2]): pass
F=lambda S,i:S.caps[i][0]
a1=F(a,1);a2=F(a,2);a3=F(a,4);a4=F(a,5);a5=F(a,6);a6=F(a,8);a7=F(a,9);a8=F(a,10);a9=F(a,12);a10=F(a,13);a11=F(a,14);a12=F(a,15);a13=F(a,17);a14=F(a,18);a15=F(a,20);a16=F(a,21);a17=F(a,23);a18=F(a,24);a19=F(a,26);a20=F(a,27);a21=F(a,28)
B_=[F(b,i) for i in range(len(b.caps))]; K=[F(c,i) for i in range(len(c.caps))]
E=[[
 v('govin',.05,a1-g,440),v('url',a1,a2-g,460),v('n2100',a2,a3-g,480),v('s23',a3,a4-g,600),v('st36',a4,a5-g,600),
 v('apps3',a5,a6-g,540),v('sector',a6,a7-g,580),v('state',a7,a8-g,580),
 v('phone',a8,a9-g,620),v('check',a9,a10-g,580,a9-.5),
 ['num',a10,a11-g,'KAISE?',540,900,190,'y'],
 v('android',a11,a12-g,600),v('dl',a12,a13-g,540,a12-1.6),
 ['emo',a13,a14-g,'🏪',540,820,260],['stamp',a13+.15,a14-g,'PLAY STORE PAR NAHI',540,1070,58,'r'],
 v('iphone',a14,a15-g,560),
 ['emo',a15,a16-g,'☝️',540,900,300],
 v('wasms',a16,a17-g,520),v('noinst',a17,a18-g,600),
 v('farzi',a18,a19-g,500,a18-.4),['pill',a18+.3,a19-g,'LOGO BHI NAKLI HO SAKTA HAI',540,1190,40,'r'],
 v('mp',a19,a20-g,560),v('safe',a20,a21-g,540),['follow',a21,None]],[
 v('chal',.05,B_[2]-g,600),v('apk2',B_[2],B_[3]-g,560),
 ['num',B_[3],B_[5]-g,'KHEL SHURU',540,900,130,'r'],
 v('apk2',B_[5],B_[7]-g,560,B_[5]),['num',B_[7],B_[9]-g,'.APK',540,900,260,'r'],
 o('apapk',B_[9],B_[11]-g,620,900),
 ['rows',B_[11],B_[13]-g,840,[['📩','SMS PADHNE KI','PERMISSION?','r',B_[11]],['🔑','ISI SE JAATA HAI','OTP','r',B_[12]]],160],
 ['emo',B_[13],B_[15]-g,'🔑',540,800,240],['num',B_[14],B_[15]-g,'OTP',540,1060,190,'y'],
 ['emo',B_[15],B_[17]-g,'🥷',540,830,300],['stamp',B_[16],B_[17]-g,'ACCOUNT KHAALI!',540,1120,64,'r'],
 ['num',B_[17],B_[19]-g,'3 NISHANI',540,900,150,'y'],
 v('farzi',B_[19],B_[22]-g,520,B_[19]-.2),['pill',B_[21],B_[22]-g,'APP KI FILE = SHAK KARO',540,1200,46,'r'],
 ['emo',B_[22],B_[25]-g,'😰',540,810,260],['stamp',B_[23],B_[25]-g,'JALDI KARO WARNA...',540,1070,60,'r'],
 v('wasms',B_[25],B_[27]-g,500),['num',B_[27],B_[28]-g,'GOV.IN',540,860,190,'g'],['stamp',B_[27]+.5,B_[28]-g,'NAHI? RUK JAO!',540,1090,70,'r'],
 v('noinst',B_[28],B_[29]-g,600),
 ['clist',B_[29],B_[33]-g,'INSTALL HO GAYI? YE KARO',540,700,900,[['INTERNET BAND KARO',1,B_[29]],['APP HATAO',1,B_[30]],['BANK KO BATAO',1,B_[31]],['1930 PAR CALL KARO',1,B_[32]]]],
 v('dl',B_[33],B_[36]-g,520,B_[33]),['pill',B_[34],B_[36]-g,'APPS.GOV.IN',540,1190,56,'g'],
 ['pill',B_[36],B_[37]-g,'SAVE KAR LO 🔖',540,900,70,'y'],['follow',B_[37],None]],[
 v('store',.05,K[1]-g,600),o('apfive',K[1],K[3]-g,620,900),
 ['rows',K[3],K[7]-g,820,[['📁','DIGILOCKER','PEHLI','b',K[3]],['🪪','AADHAAR, LICENCE','PHONE MEIN','g',K[5]]],160],
 ['emo',K[7],K[9]-g,'💸',540,730,210],['num',K[8],K[10]-g,'BHIM',540,1040,180,'g'],['emo',K[9],K[10]-g,'📱',540,730,200],
 v('apps3',K[10],K[13]-g,540),['pill',K[11],K[13]-g,'HEALTH APPS',540,1200,50,'r'],
 ['emo',K[13],K[15]-g,'🌾',540,830,290],['pill',K[14],K[15]-g,'KHETI + KISAN APPS',540,1110,54,'g'],
 v('state',K[15],K[17]-g,580),
 ['rows',K[17],K[19]-g,760,[['💡','BIJLI','BILL','y',K[17]],['💧','PAANI','SEWA','b',K[17]+.4],['📜','CERTIFICATE','APPLY','g',K[17]+.9]],145],
 v('phone',K[19],K[20]-g,620),v('url',K[20],K[21]-g,460),v('sector',K[21],K[22]-g,580),
 ['clist',K[22],K[25]-g,'PEHLE YE DEKHO',540,770,840,[['APP KA NAAM',1,K[22]],['KIS VIBHAAG KI HAI',1,K[23]]]],
 ['num',K[25],K[26]-g,'1 NIYAM',540,900,180,'y'],
 v('dl',K[26],K[28]-g,520,K[26]-.4),['pill',K[27],K[28]-g,'YA PLAY STORE',540,1190,52,'g'],
 v('noinst',K[28],K[30]-g,620),
 v('n2100',K[30],K[32]-g,480,K[30]-.3),['pill',K[32],K[33]-g,'COMMENT KARO 👇',540,900,60,'y'],['follow',K[33],None]]]
for L in E:
    for e in L:
        e[1]=round(max(0,e[1]),2); e[2]=None if e[2] is None else round(e[2],2); assert e[2] is None or e[2]>e[1]+.25,e
B=[[(0,'NAAM','SARKAR KA APNA','APP STORE','g'),(a2-g,'KITNI','SAB EK JAGAH','2,100+ APPS','y'),(a6-g,'DHOONDHO','SECTOR YA STATE','AISE DHOONDHO','b'),(a8-g,'CHECK','SARKAR KA KEHNA','HAR APP CHECK','g'),(a10-g,'KAISE','PHONE MEIN','KAISE DAALEIN?','y'),(a14-g,'IPHONE','IPHONE WALE','SIRF WEBSITE','b'),(a15-g,'YAAD RAKHO','WHATSAPP WALI APK','INSTALL MAT KARO','r'),(a19-g,'SHARE','MUMMY PAPA KO','BHEJO','g')],
 [(0,'MESSAGE','AISA MESSAGE AAYA?','CHALAN PENDING','r'),(B_[5]-g,'STEP 1','STEP 1','FILE AATI HAI','y'),(B_[9]-g,'STEP 2','STEP 2','INSTALL KARTE HO','y'),(B_[13]-g,'STEP 3','STEP 3','ACCOUNT KHAALI','r'),(B_[17]-g,'PEHCHAN','PEHCHANOGE KAISE?','3 NISHANI','b'),(B_[19]-g,'NISHANI 1','NISHANI 1','APP KI FILE','y'),(B_[22]-g,'NISHANI 2','NISHANI 2','DARR DIKHANA','y'),(B_[25]-g,'NISHANI 3','NISHANI 3','ANJAAN NUMBER','y'),(B_[28]-g,'TURANT','INSTALL KAR DI?','YE 4 KAAM','r'),(B_[33]-g,'ASLI','ASLI APP','YAHAN SE LO','g')],
 [(0,'5 CHEEZEIN','AAPKE KAAM KI','5 CHEEZEIN','y'),(K[3]-g,'EK','NUMBER 1','DIGILOCKER','b'),(K[7]-g,'DO','NUMBER 2','BHIM UPI','g'),(K[10]-g,'TEEN','NUMBER 3','HEALTH APPS','r'),(K[13]-g,'CHAAR','NUMBER 4','KHETI APPS','y'),(K[15]-g,'PAANCH','NUMBER 5','STATE KI APPS','b'),(K[19]-g,'DHOONDHO','DHOONDHNA','AASAAN HAI','g'),(K[25]-g,'NIYAM','BAS EK NIYAM','SAHI JAGAH SE LO','r'),(K[30]-g,'BATAO','AAP KAUN SI APP','CHALATE HO?','y')]]
B=[[(round(x[0],2),)+x[1:] for x in l] for l in B]
H=dict(M=mk('hookM','reel95/audio/hookM.wav',["*WHATSAPP* par","RTO chalan ya PM Kisan wali >> *RTO CHALAN* ya PM Kisan wali","*APK FILE* aayi?","Wo *FARZI* ho sakti hai!","*ASLI* sarkari app","check karne ki","ab *EK JAGAH* hai"]),A=mk('hookA','reel95/audio/hookA.wav',["*SARKAR* ka apna","*APP STORE* aa gaya!","Aur ye *PLAY STORE* par","milega hi *NAHI!*"]),B=mk('hookB','reel952/audio/hookB.wav',["Ek *FILE* kholi","aur poora account *KHAALI!*","Ye message aapke paas","bhi aa sakta hai!"]),C=mk('hookC','reel953/audio/hookC.wav',["Ikkees sau se zyada >> *2,100+*","sarkari apps","ek hi *JAGAH!*","Aapke kaam ki *KAUN SI* hai?"]))
HOOKT={k:x.caps for k,x in H.items()}; HOOK={x:'' for x in 'MABC'}
HOOKH={'M':('YE FILE AAYI HAI?','APK FARZI HAI?','r'),'A':('PLAY STORE PAR NAHI','SARKARI APP STORE','g'),'B':('EK FILE KHOLI','ACCOUNT KHAALI!','r'),'C':('EK HI JAGAH','2,100+ SARKARI APPS','y')}
m,q,r,z=[H[k] for k in 'MABC']
HOOKE={'M':[v('chal',-.6,F(m,2)-g,620,-.6,930),v('apk2',F(m,2),F(m,3)-g,540,F(m,2)-.8,930),v('farzi',F(m,3),F(m,4)-g,540,None,930),o('apstore',F(m,4),None,640,920)],
 'A':[o('apstore',-.6,F(q,2)-g,660,920),['emo',F(q,2),None,'🏪',540,820,270],['stamp',F(q,3),None,'PLAY STORE PAR NAHI',540,1090,58,'r']],
 'B':[o('apapk',-.6,F(r,2)-g,660,920),v('chal',F(r,2),None,620,None,930)],
 'C':[v('store',-.6,F(z,3)-g,600,-.6,930),o('apfive',F(z,3),None,640,920)]}
HOOKE={k:[[e[0],e[1] if e[1]<0 else round(e[1],2),None if e[2] is None else round(e[2],2)]+e[3:] for e in x] for k,x in HOOKE.items()}
RY=[([a2,a9],a5,a10),([B_[9],B_[19]],B_[16],B_[29]),([K[3],K[19]],K[10],K[26])]
if __name__=='__main__':
    for s in (S0,S1,S2,*H.values()): print([(t,x) for t,x in s.caps])
