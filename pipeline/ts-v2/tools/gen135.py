import json,os,shutil,re
A='/home/user/arshad/'
cl=lambda s:' '.join(re.sub(r'[।,.!?…]',' ',re.sub(r'\[[^\]]*\]|<[^>]*>','',s)).split())
import sys
CAP={135:{'hM':['*GALAT* payment method chuna, toh paisa *GHANTON ATAK* sakta hai!','Aur *AAKHIRI WAALA,* apne aap paisa kaat-ta hai'],
'hA':['Yaar, *3 LAKH* turant bhejne hain? *NEFT MAT* dabana!','*SAHI BUTTON* kaun sa hai? Suno'],
'bM':['*NEFT,* ek train jaisa hai. Har *AADHE GHANTE* mein nikalti hai','Isliye paisa, hamesha *TURANT NAHI* pahunchta','*IMPS,* rocket hai. Turant! Par limit, *5 LAKH*','*RTGS,* bada truck hai. Kam se kam, *2 LAKH*','*BADI RAQAM,* aur wo bhi *TURANT*','*UPI,* roz ka saathi. Aam limit, *1 LAKH*','*DD?* Ismein bank, *PAISA PEHLE* hi le leta hai. Isliye log bharosa karte hain','Aur aakhiri, *NACH. EMI* aur *SIP,* aksar isi se kat-ti hai','Us din *BALANCE NAHI* tha? Toh *CHARGE* lag sakta hai!','Isliye *EK DIN PEHLE,* balance dekh lo','Tumhara paisa, *KABHI ATKA* hai?','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
136:{'hM':['*SIP SE 1 CRORE?* Calculator haan bolta hai. Asli zindagi, *NAHI!*','Aur wajah, *RETURNS NAHI* hai'],
'hA':['Yaar, *25* ki umar mein SIP shuru ki. *30* mein, *SAB NIKAL GAYA!*','Paisa *GAYA KAHAN?* Suno'],
'bM':['Calculator maan leta hai, ki tum paisa *KABHI NAHI* nikaaloge','Par phir aayi, *SHAADI!*','Phir *GAADI.* Phir *GHAR*','Aur har baar, *WAHI SIP TOOTI*','Toh ek SIP nahi, *3 BANAO!*','Maan lo, mahine ke *₹18,000* hain','*₹6,000,* retirement ke liye. Ise *CHHOONA NAHI!*','*₹6,000,* beech waale goal ke liye. *SHAADI, YA GHAR*','Aur *₹6,000,* jaldi waale kharch ke liye. Ye *FD* ya saving mein','Ab *GOA* jaoge, toh retirement *NAHI TOOTEGA!*','Tumhara *PEHLA GOAL,* kya hai?','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
137:{'hM':['*ITR* bharte ho? Toh ye *4 CHEEZEIN,* badal gayi hain!','Puraane tareeke se bhara, toh *GALTI PAKKI*'],
'hA':['Yaar, ITR mein *GALTI* ho gayi thi? *AB BHI THEEK* kar sakte ho!','Par *1 JANUARY* se, iski *FEES* lagti hai'],
'bM':['Pehli. Galti sudhaarne ka *TIME BADH GAYA*','Pehle tha, *31 DECEMBER.* Ab hai, *31 MARCH!*','Par January se March tak, *FEES LAGEGI*','5 lakh tak ki income par, *₹1,000.* Usse oopar, *₹5,000!*','Doosri. *15G aur 15H,* dono gaye. Ab ek hi form, *121*','Tax banta hi nahi? Toh *TDS, ISI SE RUKTA* hai','Teesri. *HRA* lete ho, aur kiraaya *PAPA KO* dete ho?','Ab form mein, wo *RISHTA BHI LIKHNA* padega','Chauthi. AIS ki jagah ab, *FORM 168*','Aur jo nahi badli? Last date. Wahi, *31 JULY*','Tum ITR *KHUD* bharte ho, ya *CA SE?*','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
138:{'hM':['*TRADING* karoon, ya *INVESTING?* Jawaab, *KACHHUE AUR KHARGOSH* ke paas hai!','Aur is race mein, *100 MEIN SE 91* khargosh haare'],
'hA':['Yaar, F&O mein, *100 MEIN SE 91* log haare!','Ye main nahi, *SEBI KI STUDY* kehti hai'],
'bM':['*KHARGOSH* hai, trader. Minute, ghante, din. *FATAFAT* khareedo, fatafat becho!','Aur *KACHHUA* hai, investor. Saal, 10 saal. *AARAAM SE*','Khargosh ko chahiye, *TIME, SCREEN,* aur *PLAN*','Kachhue ko chahiye, bas *SABAR*','Ab *SEBI* ka number suno','Ek saal mein, F&O karne waale *91%* log, *GHAATE MEIN* rahe','Kul ghaata? *₹1 LAKH CRORE* se zyada!','Par iska matlab, trading *BURI NAHI* hai','Matlab, *BINA SEEKHE* mat koodo','Pehle *KACHHUA BANO.* Saath mein, khargosh ki *TRAINING* lo','Tum kaun ho, *KACHHUA YA KHARGOSH?*','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']}}
SC={135:('jhNef jhTur jhImp jhRtg jhBad jhUpi jhDd jhNac jhBal jhEkd jhAtk jhCom',['jhWrH','jhAkH'],['jh3LH','jhSaH']),
136:('jiCal jiSha jiGaa jiToo ji3B ji18 jiRet jiBee jiJal jiGoa jiGol jiCom',['ji1CH','jiWaH'],['ji25H','jiKaH']),
137:('jj1Ti jjMar jjJaM jjFee jj121 jjTds jjHra jjRis jj168 jjLas jjKau jjCom',['jj4BH','jjPuH'],['jjGaH','jjFeH']),
138:('jkKha jkKac jkChK jkSab jkSeb jk91 jkGha jkBur jkBin jkPeh jkKau jkCom',['jkTrH','jk91H'],['jkFoH','jkSeH'])}
BT={135:("7 payment methods","PAISA KAISE BHEJEIN",[(0,'TRAIN','1. NEFT','HAR AADHA GHANTA','g'),(2,'ROCKET','2. IMPS','TURANT, 5 LAKH','b'),(3,'TRUCK','3. RTGS','2 LAKH SE OOPAR','r'),(5,'ROZ','4. UPI','1 LAKH TAK','y'),(6,'BHAROSA','5. DD','PAISA PEHLE','g'),(7,'APNE AAP','6. NACH','EMI AUR SIP','r'),(10,'SAWAAL','TUMHARA PAISA','KABHI ATKA?','y')],{'M':('GALAT METHOD CHUNA?','PAISA ATAK GAYA!','r'),'A':('₹3 LAKH TURANT?','NEFT MAT DABANA!','r')},([2,7],8,10)),
136:("SIP toot kyun jaati hai","3 SIP KA TAREEKA",[(0,'GALTI','CALCULATOR KA','JHOOTH?','r'),(1,'ZINDAGI','SHAADI, GAADI, GHAR','SIP TOOTI','r'),(4,'TAREEKA','EK NAHI','3 SIP BANAO','g'),(6,'DIBBA 1','LAMBA GOAL','RETIREMENT','g'),(7,'DIBBA 2','BEECH KA GOAL','SHAADI, GHAR','b'),(8,'DIBBA 3','JALDI KA GOAL','FD YA SAVING','y'),(10,'SAWAAL','TUMHARA','PEHLA GOAL?','y')],{'M':('SIP SE ₹1 CRORE?','ZINDAGI BOLI: NAHI!','r'),'A':('25 MEIN SIP SHURU','30 MEIN SAB NIKLA','r')},([1,4],6,10)),
137:("ITR ke 4 badlaav","ITR 2027",[(0,'NO. 1','GALTI SUDHAARO','31 MARCH TAK','g'),(2,'FEES','JANUARY SE','FEES LAGEGI','r'),(4,'NO. 2','15G, 15H GAYE','FORM 121','b'),(6,'NO. 3','HRA MEIN','RISHTA LIKHO','y'),(8,'NO. 4','AIS KI JAGAH','FORM 168','g'),(9,'SAME','LAST DATE','31 JULY','b'),(10,'SAWAAL','KHUD BHARTE HO','YA CA SE?','y')],{'M':('ITR BHARTE HO?','4 CHEEZEIN BADLI','r'),'A':('ITR MEIN GALTI?','AB BHI THEEK HOGI','g')},([1,4],3,10)),
138:("Trading ya investing","KACHHUA YA KHARGOSH",[(0,'KHARGOSH','TRADER','FATAFAT','r'),(1,'KACHHUA','INVESTOR','AARAAM SE','g'),(2,'ZAROORAT','KISKO KYA','CHAHIYE?','y'),(4,'SEBI','F&O KARNE WAALE','91% HAARE','r'),(7,'MATLAB','TRADING BURI NAHI','PEHLE SEEKHO','g'),(9,'TAREEKA','PEHLE','KACHHUA BANO','b'),(10,'SAWAAL','TUM','KAUN HO?','y')],{'M':('TRADING YA INVESTING?','91 KHARGOSH HAARE','r'),'A':('F&O MEIN 100 MEIN SE','91 LOG HAARE!','r')},([0,5],6,10))}
H={k:{} for k in CAP}
for n in ([int(a) for a in sys.argv[1:]] or CAP):
    V={}
    for l in open(f'{A}v_t{n}.txt'):
        l=l.strip()
        if l: k,x=l.split('|',1); V.setdefault(k,[]).append(cl(x.split('>>')[0]))
    W=json.load(open(f'{A}t{n}/words.json')); D={}; heard={}
    for k,o in (('hM','hookM'),('hA','hookA'),('bM','body')):
        assert len(V[k])==len(CAP[n][k]),(n,k,len(V[k]),len(CAP[n][k]))
        D[o]='\n'.join(a+' >> '+b for a,b in zip(V[k],CAP[n][k])); hw=' '.join(V[k]).split(); assert len(hw)==len(W[k]),(n,k,len(hw),len(W[k]))
        heard[o]=[[h,w[1]] for h,w in zip(hw,W[k])]
    open(f'tx{n}.py','w').write('T='+repr({'body':D['body']})+'\nK='+repr({k:D[k] for k in('hookM','hookA')}))
    for s in('audio','src'): os.makedirs(f'vo{n}/{s}',exist_ok=True)
    json.dump(heard,open(f'vo{n}/src/heard.json','w'),ensure_ascii=False)
    for k,o in (('hM','hookM'),('hA','hookA'),('bM','body')): shutil.copy(f'{A}t{n}/audio/{k}.wav',f'vo{n}/audio/{o}.wav')
    s=open('d129.py').read(); t,lab,bb,hh,(rs,tu,qu)=BT[n]; P,hm,ha=SC[n]; L=len(CAP[n]['bM'])
    s=s.replace('tx129','tx%d'%n).replace('vo129','vo%d'%n).replace('reel129','reel%d'%n).replace("('M',129),('A',129)",f"('M',{n}),('A',{n})")
    s=re.sub(r"TITLE='[^']*'; LABEL='[^']*'",f"TITLE={t!r}; LABEL={lab!r}",s).replace('len(p)==14',f'len(p)=={L}')
    a=s.index('E=[seq'); b=s.index('for L in E:')
    B='['+','.join(f"({'0' if i==0 else f'p[{i}]-g'},{x!r},{y!r},{z!r},{c!r})" for i,x,y,z,c in bb)+']'
    s=s[:a]+f"E=[seq(p,'{P}'.split())+[['follow',p[{L-1}],None]]]\nB=[{B}]\nHOOKH={hh!r}\nHS={dict(M=[(x,i) for i,x in enumerate(hm)],A=[(x,i) for i,x in enumerate(ha)])!r}\n"+s[b:]
    s=re.sub(r'RY=\[.*',f"RY=[([{','.join(f'p[{i}]' for i in rs)}],p[{tu}],p[{qu}])]",s); open(f'd{n}.py','w').write(s)
print('ok')
