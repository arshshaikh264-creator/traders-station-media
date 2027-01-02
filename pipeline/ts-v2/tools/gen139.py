import json,os,shutil,re
A='/home/user/arshad/'
cl=lambda s:' '.join(re.sub(r'[।,.!?…]',' ',re.sub(r'\[[^\]]*\]|<[^>]*>','',s)).split())
import sys
CAP={139:{'hM':['*100 KHAREEDAR* aa gaye, phir bhi *PRICE NAHI BADHA!*','Kyunki price bheed nahi, *AAKHIRI SAUDA* tay karta hai'],
'hA':['Yaar, tumhe lagta hai share ka price, *COMPANY* tay karti hai?','*GALAT!* Ye khel, *EK AAM* se samjho'],
'bM':['Ek aam, *₹100* mein bika. Toh *PRICE, ₹100*','Ab *100 LOG* aur aa gaye. Par sab, *₹90* hi de rahe hain','Bechne waala bola, *₹110 SE KAM NAHI!*','Sauda hua hi nahi. Toh price, *WAHIN KA WAHIN*','Tabhi ek bhai aaya, jise aam *ABHI* chahiye. Usne diye, *₹110!*','Bas *EK SAUDA,* aur price, *₹110*','Ab use wahi aam, *TURANT BECHNA* hai. Par saamne, *₹90 WAALE* hi khade hain','*₹90* mein becha, aur price, *SEEDHA ₹90!*','Share mein bhi, yahi hota hai. *AAKHIRI SAUDE* ka price hi, *LTP* hai','Isliye jis share mein khareedar *KAM* hon, wahan *LIMIT ORDER* lagao','Tum kaun sa order lagate ho, *MARKET YA LIMIT?*','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
140:{'hM':['*HOME LOAN* ke saath, bank *ZABARDASTI* insurance de raha hai?','*1 JANUARY* se, aap saaf *MANA KAR SAKTE HO!*'],
'hA':['Yaar, loan lene gaye, aur bank bola, *INSURANCE NAHI* toh *LOAN NAHI?*','Ab ye baat, *RBI KE NIYAM* ke khilaaf hai'],
'bM':['Pehle kya hota tha? Loan ki file ke saath, *INSURANCE KA FORM* bhi aa jaata tha','Aur uska paisa bhi, kai baar *LOAN MEIN JUD* jaata tha. Yaani insurance par bhi, *BYAAJ!*','Ab *3 BAATEIN,* yaad rakho','Pehli. Loan ke saath doosra product, *ZABARDASTI NAHI* jod sakte','Insurance sach mein zaroori hai? Toh aap, *DOOSRI COMPANY* se bhi le sakte ho','Doosri. Aapki *SAAF HAAN* ke bina, kuchh nahi bik sakta','Teesri. Galat bechna saabit hua, toh *POORA PAISA WAAPAS!*','Bank phir bhi na maane? Pehle bank ko, *LIKHIT SHIKAYAT* karo','*30 DIN* mein jawaab nahi? Toh *RBI KE PORTAL* par jao','Par ek baat. Insurance bura nahi hai. Bas *FAISLA, AAPKA* ho','Tumhare saath, *AISA HUA HAI?*','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']}}
_f='jkKha jkKac jkChK jkSab jkSeb jk91 jkGha jkBur jkBin jkPeh jkKau jkCom'
SC={139:(_f,['jkTrH','jk91H'],['jkFoH','jkSeH']),140:(_f,['jkTrH','jk91H'],['jkFoH','jkSeH'])}
BT={139:("Share ka price kaun tay karta hai","PRICE KAISE BANTA HAI",[(0,'AAM','EK SAUDA','PRICE ₹100','g'),(1,'BHEED','100 LOG','SAB ₹90 PAR','r'),(3,'RUKA','SAUDA NAHI','PRICE WAHIN','y'),(4,'SAUDA','EK BHAI AAYA','₹110 DIYE','g'),(6,'PALTI','TURANT BECHNA','PRICE ₹90','r'),(8,'LTP','AAKHIRI SAUDA','YAHI LTP HAI','b'),(10,'SAWAAL','TUM KAUN SA','ORDER LAGATE?','y')],{'M':('100 KHAREEDAR AAYE','PRICE NAHI BADHA!','r'),'A':('SHARE KA PRICE','KAUN TAY KARTA HAI?','y')},([1,5],8,10)),
140:("Loan ke saath insurance","LOAN + INSURANCE",[(0,'PEHLE','FILE KE SAATH','EK AUR FORM','y'),(1,'BYAAJ','INSURANCE KA PAISA','LOAN MEIN JUDA','r'),(2,'NIYAM','1 JANUARY SE','3 BAATEIN','g'),(5,'NO. 2','SAAF HAAN','KE BINA NAHI','b'),(6,'NO. 3','GALAT BECHA?','PAISA WAAPAS','g'),(7,'SHIKAYAT','PEHLE BANK','PHIR RBI','y'),(10,'SAWAAL','TUMHARE SAATH','AISA HUA?','y')],{'M':('HOME LOAN KE SAATH','ZABARDASTI INSURANCE?','r'),'A':('INSURANCE NAHI','TOH LOAN NAHI?','r')},([1,6],3,10))}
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
