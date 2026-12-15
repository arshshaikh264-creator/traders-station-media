import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"OYO IPO bidding *15 DEC* ko band"),(2.6,"*16 DEC* allotment, *18 DEC* listing"),(5.7,"Par sach batao"),(6.7,"*FRESH ISSUE, OFS, RHP*"),(9.4,"*QIB, LOT SIZE, ALLOTMENT*"),
(11.8,"*LISTING GAIN* - sab clear hai?"),(14.5,"Nahi to *ANDHERE MEIN TEER*"),(18.0,"Chalo, *7 TERMS*, ek ek karke"),
(20.8,"*1. IPO*"),(22.0,"Company pehli baar shares *PUBLIC* ko bechti hai"),(25.3,"phir *NSE* aur *BSE* pe list"),
(27.8,"*2. FRESH ISSUE vs OFS*"),(31.4,"Fresh issue: *NAYE SHARES*"),(33.7,"paisa *COMPANY* ke paas"),(35.4,"business badhane ya *KARZ* chukane"),
(37.5,"OFS: *PURANE INVESTORS* bechte hain"),(40.6,"paisa *UNKI JEB* mein"),(42.6,"company ko *KUCH NAHI*"),(44.4,"OYO: *₹3,350 CR*"),(48.0,"*POORA FRESH ISSUE*"),
(49.8,"*3. DRHP aur RHP*"),(52.8,"Company *SEBI* ke paas moti file deti hai"),(56.7,"*BUSINESS, PROMOTERS, KARZ, RISKS*"),(60.6,"Final version = *RHP*"),(62.9,"Serious investor ka *ASLI SYLLABUS*"),
(66.1,"*4. PRICE BAND aur LOT SIZE*"),(68.8,"OYO band: *₹12 - ₹13*"),(71.7,"Apply hamesha *LOT* mein"),(74.0,"1 lot = *1,153 SHARES*"),(76.0,"upper band pe *~₹15,000*"),(78.9,"Isse kam mein *APPLY NAHI*"),
(80.9,"*5. RETAIL, HNI, QIB*"),(84.1,"*₹2 LAKH* tak: *RETAIL*"),(87.4,"₹2 lakh se upar: *HNI*"),(89.4,"Banks, mutual funds: *QIB*"),(93.0,"Aksar retail: *KAM SE KAM 35%*"),
(96.6,"OYO mein retail *SIRF 10%*"),(99.9,"aur *75%+ QIB* ke liye"),
(102.4,"*6. OVERSUBSCRIPTION aur ALLOTMENT*"),(105.6,"Shares *1 LAKH*, demand *10 LAKH*"),(109.3,"= *10X OVERSUBSCRIBED*"),(111.9,"Retail mein *LOTTERY*"),
(113.9,"Number laga to aksar *1 HI LOT*"),(116.8,"chahe zyada lagaye hon"),(118.4,"*TENSION MAT LO*"),(119.6,"Paisa katta nahi, sirf *BLOCK*"),(122.5,"Mile to *KATEGA*, nahi to *UNBLOCK*"),
(125.8,"*7. LISTING GAIN*"),(127.8,"IPO price se *UPAR* khula = *GAIN*"),(131.8,"*NEECHE* khula = *LOSS*"),(134.1,"*GUARANTEE NAHI*"),
(136.7,"Aapne OYO mein *APPLY* kiya?"),(139.6,"*COMMENT* karo"),(140.8,"aur *TRADERS STATION* follow karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"OYO ka *IPO* apply kar diya?"),(2.2,"Par ye *7 TERMS* nahi pata"),(4.0,"to *ANDHERE MEIN TEER*")],
 'B':[(0.1,"*₹15,000* mein OYO ka *1 LOT*"),(2.4,"Par allotment kisko milega"),(3.8,"*LOTTERY* decide karegi")],
 'C':[(0.1,"OYO IPO mein *RETAIL* ka hissa"),(2.0,"*SIRF 10%*"),(3.4,"*KYUN?* Samajhna zaroori")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"OYO IPO mein *RETAIL QUOTA* kitna?"),(4.6,"*10%*,"),(5.5,"*35%*,"),(6.4,"ya *50%?*"),(7.7,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
