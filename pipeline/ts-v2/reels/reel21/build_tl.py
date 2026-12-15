import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Ye scam itna *SMART* hai"),(1.8,"ki aap bhi *PHAS* jaate"),(3.8,"Maan lo, *PUNE* ka *AMAN*"),(5.3,"*CHART* padhna bhi nahi aata"),
(7.1,"*1024 TRADERS* ke number"),(9.8,"jama karta hai"),(10.8,"*512* ko: kal Nifty *UPAR*"),(13.5,"baaki *512* ko: *NEECHE*"),
(15.9,"Market *UPAR* gaya"),(17.2,"Galat waale 512, *BLOCK*"),(19.0,"Baaki logon ki nazar mein"),(21.0,"Aman ban gaya *EXPERT*"),
(23.5,"Phir *DO HISSON* mein baanto"),(25.2,"*256 UPAR*, *256 NEECHE*"),(28.2,"Galat waale phir *BLOCK*"),(30.5,"Teesre din *128*"),
(32.6,"Chauthe din *64*"),(34.2,"Paanchve din *32*"),(36.2,"Un 32 logon ke liye"),(37.9,"*5 DIN, 5 CALLS*, paanchon *SAHI*"),
(41.4,"Aman ab tipster nahi,"),(43.6,"*JAADUGAR* hai"),(44.5,"Chhathe din message:"),(46.2,"agli call chahiye?"),(47.6,"*₹1 LAKH* lagega"),
(49.5,"32 log *PAISE* bhej dete hain"),(52.3,"*₹32 LAKH*"),(54.3,"Aur Aman *GAYAB*"),(56.6,"Sabse *KHATARNAK* baat?"),
(58.1,"Unme se kisi ko pata hi nahi"),(60.7,"ki *992* aur log the"),(63.0,"jinko *GALAT* call mili thi"),(65.2,"Ise kehte hain"),
(66.0,"*BALTIMORE STOCKBROKER* scam"),(68.2,"Agli baar *TELEGRAM* group ki"),(70.8,"*100% ACCURACY* dekho"),(72.8,"yaad rakhna, aapko"),
(74.4,"sirf *JEETNE WAALI* calls dikh rahi"),(76.8,"*SEBI REGISTRATION* zaroor check karo"),(79.1,"Market ke khel samajhne ke liye"),(81.3,"*TRADERS STATION* follow karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*ZERO* market knowledge"),(1.9,"ek bhi *TRADE* nahi"),(3.2,"aur *6 DIN* mein *₹32 LAKH*"),(6.6,"*KAISE?*")],
 'B':[(0.1,"*5 DIN*, *5 CALLS*"),(2.3,"paanchon *SAHI*"),(3.9,"Phir bhi, ye ek *SCAM* tha")],
 'C':[(0.1,"*1024* phone numbers"),(3.0,"aur sirf ek simple *MATH TRICK*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.3,"*1024* log, har din *AADHE* kam"),(5.2,"5 din baad kitne bachenge?"),(7.6,"*64*,"),(8.4,"*32*,"),(9.3,"ya *16?*"),(10.5,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
