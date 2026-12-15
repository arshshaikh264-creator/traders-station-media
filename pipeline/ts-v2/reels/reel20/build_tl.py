import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Insurance *AGENT* aapko"),(1.2,"*GALAT PLAN* na bech de"),(2.4,"isliye aaj *7 TARAH* ke insurance"),(4.8,"ek hi video mein"),
(6.4,"Pehle *BASIC*"),(7.4,"Har saal company ko"),(8.8,"ek chhoti rakam: *PREMIUM*"),(11.6,"Aur jab *BADA NUKSAAN* hota hai"),(13.0,"kharcha *COMPANY* uthaati hai"),
(15.1,"Number 1: *TERM INSURANCE*"),(16.9,"Aapko kuch ho gaya, to"),(18.0,"*FAMILY* ko badi rakam"),(19.8,"*KAMAANE WAALE* ho, to"),(21.2,"ye *PEHLA* kaam"),
(22.7,"Number 2: *HEALTH INSURANCE*"),(25.0,"Bimaari ho ya *ACCIDENT*"),(26.6,"*HOSPITAL BILL* ye sambhaalta hai"),(28.6,"Warna ek bill"),(29.9,"saalon ki *SAVINGS* kha jaata hai"),
(32.2,"Number 3: *LIFE INSURANCE*"),(34.8,"*ENDOWMENT* ya *MONEY BACK*"),(37.6,"Insurance ke saath *SAVING*"),(39.9,"Par dhyan do"),(41.0,"*COVER* aksar term se"),(42.9,"*KAAFI KAM* hota hai"),
(44.9,"Number 4: *VEHICLE INSURANCE*"),(47.3,"Bike ho ya car"),(48.6,"kam se kam *THIRD PARTY*"),(50.2,"*KANOON* se zaroori"),(51.5,"warna *CHALLAN* pakka"),
(53.4,"Number 5: *TRAVEL INSURANCE*"),(55.9,"Videsh mein *MEDICAL EMERGENCY*"),(57.7,"*FLIGHT CANCEL*"),(58.7,"ya bag hi *GAYAB*"),(60.1,"tab ye kaam aata hai"),
(61.7,"Number 6: *HOME INSURANCE*"),(63.7,"*AAG*, *BAADH* ya *CHORI*"),(65.5,"ghar aur saamaan ka *NUKSAAN*"),
(68.4,"Number 7: *PERSONAL ACCIDENT*"),(71.3,"*CHOT*, *DISABILITY* ya *MAUT*"),(73.9,"tab paison se *MADAD*"),
(75.8,"To yaad rakho"),(76.7,"*HEALTH*: sabke paas"),(78.8,"*TERM*: har kamaane waale ke paas"),(81.3,"gaadi hai, to *VEHICLE*"),
(84.0,"Ab *BONUS*"),(85.0,"Sarkar ki *PMSBY* scheme"),(87.2,"sirf *₹20* saal ka premium"),(89.5,"ek *CHAI* ke daam mein"),(91.0,"*₹2 LAKH* tak accident cover"),
(93.8,"Umar *18 SE 70* saal"),(95.2,"bas *BANK ACCOUNT* chahiye"),(96.7,"Batao, aapke paas"),(98.0,"kaun kaun sa insurance hai?"),(99.8,"*COMMENT* karo"),
(100.7,"Paise ki aisi baatein seekhne ke liye"),(103.3,"*TRADERS STATION* follow karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*7 TARAH* ke insurance"),(1.9,"aur zyaadatar log"),(2.9,"sirf *EK* jaante hain")],
 'B':[(0.1,"*₹20* saal mein"),(1.4,"*₹2 LAKH* ka cover"),(2.9,"Ye sarkari scheme *KITNO* ko pata hai?")],
 'C':[(0.1,"Ek *HOSPITAL BILL*"),(1.4,"aur saalon ki *SAVINGS* khatam"),(3.4,"Isse *BACHNE* ka tareeka")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"Kaun sa insurance *KANOON* se zaroori?"),(3.5,"*HEALTH*,"),(4.3,"*TERM*,"),(5.2,"ya *THIRD PARTY MOTOR?*"),(6.6,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
