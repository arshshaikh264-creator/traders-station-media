# M (main page) version of a finished reel: new hook + the reel's own checked body. rNN -> r1NN (rendered as version A)
import json,os,sys,glob,shutil,subprocess,wave,re,numpy as np
S='/tmp/claude-0/s/192500004830/scratchpad/'; sys.path.insert(0,S+'tsa/tools'); import walign
T='/root/.claude/projects/-home-user/b107870d-fea1-5c89-8fd5-ead6d63d6bfa/tool-results/'
pic=lambda n,h=560,t0=.15,t1=None:['pic',t0,t1,n,540,930,h]
M={73:('wvdech',"OYO aur Atomberg ka IPO toh, chhoot gaya haath se. Lekin ab, kaunsa IPO aa raha hai? Video ko save kar lo, aur last tak dekhna.",('2 IPO CHHOOT GAYE','w','AB AGLA KAUNSA?','y'),[pic('recap',560,.05,2.35),pic('dates',560,2.4,4.25),pic('save',560,4.3)]),
72:('zsw8dp',"Bigg Boss jaise faltu show mein, Scout aur Qazi haar gaye, but Yung DSA jeet gaya. Lekin aaj main aapko, 10 aise small caps ke baare mein bataunga, jinhe apne market mein harana mushkil hai. Kyun? Kyunki in companies ke paas, apne segment ka 40% se zyada hissa hai. Yaani ek tarah se, monopoly.",('10 SMALLCAPS','w','40%+ MARKET SHARE','r'),[pic('bb',528,.05,1.55),pic('lost',560,1.6,3.15),pic('win',600,3.2,4.8),['vid',4.85,6.7,'bik',58,30,540,930,594],pic('tease',560,6.75,9.0),['vid',9.05,11.4,'fac',12,30,540,930,594],['vid',11.45,15.7,'skt',72,30,540,930,594],['vid',15.75,None,'mon',40,30,540,930,594]]),
71:('k5ecpj',"Ek aisa sector, jahan India lagbhag 70% saamaan bahar se mangata hai. Ab ye badal sakta hai. Kaise? Ye samjho.",('YE SECTOR','w','BADAL SAKTA HAI?','y'),[['vid',.05,4.6,'imp',99,30,540,930,474],['vid',4.65,None,'mig',126,30,540,930,506]]),
70:('7hkv61',"Koi movie ya series dekhne ka plan kar rahe ho, but abhi tak time nahi mila? Toh shayad se, abhi aapko mauka mil jaaye. Because, COVID-19 ka naya variant, 30 countries mein detect ho chuka hai.",('COVID-19','r','IS BACK?','w'),[pic('sofa',560,.05,4.55),pic('variant',560,4.6,6.75),pic('map',560,6.8)]),
69:('8ou7t5',"Agar aap Kashmir ghoomne jaa rahe ho, toh apni houseboat ki booking, ek baar check kar lo.",('KASHMIR JAA RAHE HO?','w','BOOKING CHECK KARO','r'),[['vid',.05,None,'fa',75,15,540,930,560]]),
68:('ookqes',"Agar aapko lag raha hai ki, Scout ke live par one million aana, aaj ki sabse badi breaking news hai, toh ye news aapko pata hi nahi hai.",('SCOUT LIVE KA 1M','w','YA YE BADI KHABAR?','y'),[pic('scout',560,.15,4.6),pic('breaking',560,4.65)]),
46:('6snstk',"Trading mein problem hai? Ab seedha mujhse poochh sakte ho.",('TRADING PROBLEM?','w','SEEDHA POOCHO','g'),[pic('wa_card',500)]),
50:('zz34s4',"Ek central bank ne apna lagbhag aadha gold bech diya. Aisa kyun kiya?",('AADHA GOLD BECHA','y','AISA KYUN KIYA?','w'),[pic('rba',470)]),
54:('g4ol4e',"Ye ek SMS aapka bank account khaali kar sakta hai. Pehchaan lo.",('YE EK SMS','w','ACCOUNT KHAALI?','r'),[pic('sms',500)]),
55:('vkllgu',"Saadhe teen baje ke baad bhi, ek market raat tak chalta hai. Kaunsa?",('3:30 KE BAAD BHI','w','TRADING CHALTI HAI','y'),[pic('hours',450)]),
58:('xj7ll7',"January ki ye do tareekhein, gold ko hila sakti hain. Kaunsi?",('JANUARY KI 2 DATES','y','GOLD PAR ASAR?','w'),[pic('jan13',470,.15,1.9),pic('fed27',450,1.95)]),
59:('gy3erd',"Pehli baar, ek sarkari bijli distribution company ka IPO? Samjho.",('PEHLI SARKARI','w','BIJLI CO. KA IPO?','y'),[pic('tower',530)]),
62:('jj1hq8',"Share bazaar mein, ek sau chauntees din tak koi weekday chhutti nahi. Kab?",('134 DIN TAK','r','KOI CHHUTTI NAHI','w'),[pic('year',560)]),
63:('ffaayx',"Solah saal mein, bankon ke cash ki sabse badi kami. Par kyun?",('16 SAAL MEIN','w','SABSE BADI KAMI','r'),[pic('atm',530)]),
64:('zhb2po',"SME IPO ke rules badalne wale hain. Aap par kya asar hoga?",('SME IPO KE RULES','w','BADALNE WALE HAIN','y'),[pic('rules',560)]),
65:('jf5yim',"Nifty ke itihaas mein, hafte ka ek din baaki sab par bhaari tha. Kaunsa?",('HAFTE KA 1 DIN','y','SAB PAR BHAARI','w'),[pic('cal5',560)]),
66:('neiwhy',"Zerodha sirf broker nahi raha. Uska naya kaam kya hai?",('ZERODHA SIRF','w','BROKER NAHI RAHA','y'),[pic('licence',570)])}
z=lambda s,m=112:min(m,int(1290/len(s)))
if __name__=='__main__':
  for n in map(int,sys.argv[1:]):
    tag,line,(h1,c1,h2,c2),vis=M[n]; o=f'{S}r{n}'; d=f'{S}r{100+n}'
    for x in ('audio','web','ts/web/img'): os.makedirs(f'{d}/{x}',exist_ok=True)
    t=json.load(open(f'{o}/web/tl_A.json')); O0=t['off']; toks=line.split(); src=glob.glob(T+f'*{tag}.wav')[0]
    w=wave.open(src); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,w.getnchannels())[:,0]
    nz=np.where(np.abs(a.astype(int))>300)[0]; a=a[max(0,nz[0]-int(.05*sr)):nz[-1]+int(.12*sr)]
    hk=f'{d}/audio/hook1.wav'; w=wave.open(hk,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.astype('<i2').tobytes()); w.close()
    W=walign.align(hk,toks); O=round(len(a)/sr+.5,3)
    subprocess.run(['ffmpeg','-y','-v','error','-i',hk,'-i',f'{o}/audio/voice_A.wav','-filter_complex',f'[0]aresample=48000,apad=whole_dur={O}[h];[1]aresample=48000,atrim=start={O0},asetpts=PTS-STARTPTS[b];[h][b]concat=n=2:v=0:a=1','-ar','48000',f'{d}/audio/voice_A.wav'],check=True)
    q=O-O0; nh=len(t['captions'][0]['t'].replace('*','').split()); k=1
    while t['captions'][k]['s']<O0-.05: nh+=len(t['captions'][k]['t'].replace('*','').split()); k+=1
    C=[{'s':0,'e':O,'se':round(W[-1][1],3),'t':line}]+[{**c,'s':round(c['s']+q,3),'e':round(c['e']+q,3),**({'se':round(c['se']+q,3)} if 'se' in c else {})} for c in t['captions'][k:]]
    ws=[[round(x,3),round(y,3)] for x,y in W]+[[round(x+q,3),round(y+q,3)] for x,y in t['words'][nh:]]
    assert len(ws)==sum(len(c['t'].replace('*','').split()) for c in C),(n,len(ws))
    t.update(off=O,duration=round(t['duration']+q,2),captions=C,words=ws); t['sections']=[{'a':0,'b':O,'title':'SAWAAL'}]+[{**s,'a':round(s['a']+q,3),'b':round(s['b']+q,3)} for s in t['sections'] if s['a']>=O0-.05]
    json.dump(t,open(f'{d}/web/tl_A.json','w'),ensure_ascii=False)
    for f in glob.glob(f'{o}/ts/web/img/*'): shutil.copy(f,f'{d}/ts/web/img/')
    s=open(f'{o}/ts/spec.py').read(); open(f'{d}/ts/spec.py','w').write(s+f"\nHOOKH['A']={[(h1,z(h1),c1),(h2,z(h2),c2)]!r}\nHOOKE['A']={vis!r}\n")
    print(n,'hook',O,'dur',t['duration'],'words',len(ws),flush=True)
