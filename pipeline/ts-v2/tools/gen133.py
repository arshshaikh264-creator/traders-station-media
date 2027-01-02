import json,os,shutil,re
A='/home/user/arshad/'
cl=lambda s:' '.join(re.sub(r'[।,.!?…]',' ',re.sub(r'\[[^\]]*\]|<[^>]*>','',s)).split())
import sys
CAP={133:{'hM':['Iran ke *SUPREME LEADER* kahan hain? Abhi kisi ko *PAKKA NAHI* pata!','Par asli jhatka, *MONDAY* ko dikhega'],
'hA':['Yaar, market *2 DIN BAND* hai. Aur isi beech, *JUNG BADH GAYI!*','*MONDAY* se pehle, ye baatein jaan lo'],
'bM':['Ek hi raat mein, *3 BADE NISHAANE*','Pehla, *FARSI ISLAND.* Yahan gira, *MOTHER OF ALL BOMBS!*','Doosra, *FORDOW.* Pahaad ke neeche bani, nuclear site','Teesra, *MASHHAD.* Jahan nishaane par, leader khud the','Wo bache ya nahi? Abhi *PAKKI KHABAR NAHI* hai','Ab *PAISE KI BAAT*','Tel Thursday ko hi, *7%* uchhalkar, *$90* par band hua!','Aur ye hamla, *USKE BAAD* hua','Yaani asli asar, abhi bhaav mein *AAYA HI NAHI*','Bharat apna qareeb, *90%* kachcha tel, *BAAHAR SE* khareedta hai','Toh dar mein, *KUCHH MAT BECHO.* Pehle khabar, *2 JAGAH* check karo','Tumhein kya lagta hai, Monday ko market *KAISA KHULEGA?*','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']},
134:{'hM':['*MONDAY* ko Nifty girega ya nahi? Pehla ishaara, *4 GHANTE PEHLE* milega!','Bas tumhein pata ho, *DEKHNA KAHAN HAI*'],
'hA':['Yaar, Monday ko *4:30 BAJE* ka alarm laga lo!','Nifty ka *PEHLA ISHAARA,* wahin milega'],
'bM':['*AAKHIRI ISHAARA,* sabse zyada log bhool jaate hain','Subah *4:30 BAJE,* kachcha tel khulta hai','Thursday ko ye, *$90* par band hua tha','Isse *BAHUT OOPAR* khula, toh market par *DABAAV*','Phir *5:15 BAJE, GIFT NIFTY*','Ye batata hai, hamara Nifty *KAHAN KHUL SAKTA* hai','Par ye ishaara hai, *GUARANTEE NAHI*','*9 BAJE, PRE-OPEN.* Yahan asli bhaav, banne lagta hai','Aur *9:15 BAJE,* market khula!','Ab wo baat, jo log *BHOOL JAATE* hain','Pehle *15 MINUTE, SIRF DEKHO!* Bhaav sabse tez, yahin uchhalta hai','In 4 mein se, tum *KAUN SA ISHAARA* dekhte ho?','Neeche *COMMENT* karo','aur *FOLLOW* kar lo']}}
SC={133:('jfRaa jfFar jfFor jfMas jfBac jfPai jfTel jfBaa jfAbh jf90 jfDar jfKai jfCom',['jfWhH','jfMoH'],['jfOfH','jfMoH']),134:('jgAak jgTel jgNin jgDab jgGif jgBat jgGua jgPre jgOpe jgBho jg15 jg4Q jgCom',['jg4H','jgKaH'],['jgAlH','jgNiH'])}
BT={133:("Iran aur Monday","JUNG AUR MARKET",[(0,'1 RAAT','IRAN PAR','3 BADE NISHAANE','r'),(4,'PAKKI KHABAR?','LEADER BACHE?','ABHI NAHI PATA','y'),(5,'PAISA','TEL $90 PAR','BAND HUA THA','g'),(7,'ASAR','HAMLA','USKE BAAD HUA','r'),(9,'BHARAT','90% KACHCHA TEL','BAAHAR SE','b'),(10,'SEEKH','DAR MEIN','KUCHH MAT BECHO','g'),(11,'SAWAAL','MONDAY KO','KAISA KHULEGA?','y')],{'M':('IRAN KE LEADER KAHAN?','JHATKA MONDAY KO!','r'),'A':('MARKET 2 DIN BAND','JUNG BADH GAYI!','r')},([1,3],6,11)),
134:("Monday ke 4 ishaare","MONDAY CHECK",[(0,'4 ISHAARE','MONDAY KO','YE 4 DEKHO','y'),(1,'ISHAARA 1','4:30 BAJE','KACHCHA TEL','r'),(4,'ISHAARA 2','5:15 BAJE','GIFT NIFTY','b'),(7,'ISHAARA 3','9:00 BAJE','PRE-OPEN','y'),(8,'MARKET OPEN','9:15 BAJE','MARKET KHULA','g'),(9,'ISHAARA 4','PEHLE 15 MINUTE','SIRF DEKHO','r'),(11,'SAWAAL','TUM KAUN SA','DEKHTE HO?','b')],{'M':('MONDAY NIFTY GIREGA?','4 GHANTE PEHLE ISHAARA','y'),'A':('SUBAH 4:30 BAJE','ALARM LAGA LO!','r')},([1,4],6,11))}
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
