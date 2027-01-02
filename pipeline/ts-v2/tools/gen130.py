import json,os,shutil,re
A='/home/user/arshad/'
cl=lambda s:' '.join(re.sub(r'[।,.!?…]',' ',re.sub(r'\[[^\]]*\]|<[^>]*>','',s)).split())
CAP={130:{'hM':['*₹200* mein, 10 saal ke bachche ne, *DUKAAN KA HISSA* khareed liya!','Aur tum wahan, *SIRF PANI POORI* kha rahe ho?'],
'hA':['Yaar, *PANI POORI* waale ne mujhe, *SHARE MARKET* samjha diya!','Bas *₹200* mein!'],
'bM':['Raju bhaiya ko, *DOOSRA STALL* kholna tha. Chahiye the *₹1,000*','Bank bola, *KAL AANA!*','Toh bhaiya ne dukaan ke, *20 BARABAR HISSE* kiye','*10* apne paas rakhe. *10* beche, *₹100-₹100* mein','*CHINTU* ne 2 le liye. Ab wo customer nahi, *CHHOTA MAALIK* hai!','Isi ek hisse ko kehte hain, *SHARE*','Chintu bola, ek sookhi poori free do! Bhaiya bole, maalik ho, *PEHLE PLATE DHOO!*','Doosra stall chal pada. Ab usi hisse ke, log *₹200* dene lage!','Chintu ke ₹200, ho gaye *₹400!*','Phir ek din, kisi ka pet kharaab. *LINE GAAYAB!* Wahi hissa, *₹50* ka','Yaani share *LOTTERY NAHI* hai. Uske peeche, *ASLI DUKAAN* hoti hai','Tum apni gali ki, *KAUN SI DUKAAN* ka hissa loge?','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
131:{'hM':['Suno! *2027* mein paise ke maamle mein sakht banna hai, toh ye *4 AADATEIN* mat chhodna!','Warna wallet, agle saal bhi, *ITNA HI KHAALI* rahega'],
'hA':['Yaar, roz ke *SIRF ₹100,* saal ke *₹36,000* ban jaate hain!','Ye *4 AADATEIN,* abhi pakad lo'],
'bM':['Aakhiri waali, *CHUPCHAAP* jeb kaatti hai','Pehli. Salary aate hi *BACHAT,* kharch uske baad','₹20,000 ki salary? *₹2,000,* pehle din hi alag','Doosri. *6 MAHINE* ka kharch, emergency ke liye','Warna ek *HOSPITAL KA BILL,* aur seedha loan!','Teesri. Paisa lagaane se pehle, *SEEKHO*','Jo cheez samajh nahi aati, usme *EK RUPAYA BHI NAHI*','Aur chauthi, wo chupchaap waali. Roz ki, *10 MINUTE* waali delivery!','Roz ₹100. Saal ke, *₹36,500!*','Band mat karo. Bas hafte mein *2 DIN* kar do. *₹26,000* bach jaayenge!','In 4 mein se, tumhari *KAUN SI* chhoottti hai?'.replace('ttt','tt'),'Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
132:{'hM':['*HIGHWAY* kahan banega, ye *4 SARKARI KAAGAZ,* maheenon pehle bata dete hain!','Aur ye chaaron, *FREE* mein milte hain'],
'hA':['Yaar, *PLOT* lene se pehle, ye *4 SARKARI KAAGAZ* dekh lo!','Ek mein toh, *GAON KA NAAM* tak likha hota hai'],
'bM':['Pehla. *NHAI* ki website par, *BALANCE FOR AWARD* list','Ismein wo project hain, jinka *THEKA* dena abhi baaki hai','Doosra. *PARIVESH* portal','Yahan dikhta hai, environment ki *MANZOORI* kahan tak pahunchi','Teesra. *SARKARI GAZETTE.* Zameen lene se pehle ismein chhapta hai. *GAON* aur *SURVEY NUMBER* tak!','Aur chautha, tumhara roz ka *AKHBAAR!*','Kanoon hai, ye notice *2 LOCAL* akhbaaron mein chhapna zaroori hai','Par *EK GALTI* mat karna','Plot highway ke raaste par hi hua, toh sarkar le legi. Milega sirf *MUAAVZA*','Aur har project, *TIME PAR NAHI* banta','Isliye plot ke papers, *VAKEEL* se zaroor check karaana','Tumhare *SHAHAR* ke paas, kaun sa highway ban raha hai?','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']}}
SC={130:('jcOpn jcBnk jcBis jcSol jcChi jcSha jcPla jcChl jc400 jcPet jcAsl jcGal jcCom',['jcHiH','jcKhH'],['jcShH','jcBaH']),131:('jdJeb jdBac jd20 jd6 jdHos jdSee jdRup jdDel jd365 jdDin jd4Q jdCom',['jd4H','jdWaH'],['jd36H','jd4H']),132:('jeNha jeThe jePar jeMan jeGaz jeAkh jeDo jeGal jeMua jeTim jeVak jeSha jeCom',['je4H','jeFrH'],['jePlH','jeGaH'])}
BT={130:("DUKAAN KA SHARE","SHARE KYA HAI",[(0,'KAHANI','RAJU BHAIYA KO','₹1,000 CHAHIYE','y'),(2,'HISSE','DUKAAN KE','20 HISSE','g'),(4,'MAALIK','CHINTU BANA','CHHOTA MAALIK','b'),(7,'BHAAV UPAR','EK HISSA','₹200 KA','g'),(9,'BHAAV NEECHE','PHIR WAHI HISSA','₹50 KA','r'),(10,'SEEKH','SHARE MATLAB','ASLI DUKAAN','y'),(11,'SAWAAL','TUM KISKA','HISSA LOGE?','b')],{'M':('10 SAAL KA BACHCHA','₹200 MEIN MAALIK!','y'),'A':('PANI PURI WAALE NE','SHARE SAMJHA DIYA','g')},([7],9,11)),
131:('4 money habits','4 AADATEIN',[(0,'NO. 4','AAKHIRI WAALI','JEB KAATTI HAI','r'),(1,'AADAT 1','PEHLE BACHAT','PHIR KHARCH','g'),(3,'AADAT 2','EMERGENCY FUND','6 MAHINE KA','b'),(5,'AADAT 3','PAISE SE PEHLE','SEEKHO','y'),(7,'AADAT 4','ROZ KI','10 MIN DELIVERY','r'),(9,'HAL','HAFTE MEIN','BAS 2 DIN','g'),(10,'SAWAAL','TUMHARI','KAUN SI?','b')],{'M':('2027 MEIN YE','4 AADATEIN PAKDO','y'),'A':('ROZ KE ₹100','SAAL KE ₹36,000!','r')},([1,3],5,10)),
132:('Highway papers','HIGHWAY CHECK',[(0,'KAAGAZ 1','NHAI KI LIST','BALANCE FOR AWARD','b'),(2,'KAAGAZ 2','PARIVESH','ENVIRONMENT MANZOORI','g'),(4,'KAAGAZ 3','SARKARI','GAZETTE','y'),(5,'KAAGAZ 4','2 LOCAL','AKHBAAR','b'),(7,'SAAVDHAAN','YE EK GALTI','MAT KARNA','r'),(10,'CHECK','PLOT KE PAPERS','VAKEEL KO DIKHAO','g'),(11,'SAWAAL','TUMHARE SHAHAR','KE PAAS?','y')],{'M':('HIGHWAY KAHAN BANEGA?','4 KAAGAZ BATAATE HAIN','y'),'A':('PLOT LENE SE PEHLE','4 KAAGAZ DEKHO','r')},([2,4],7,11))}
H={k:{} for k in CAP}
for n in CAP:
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
