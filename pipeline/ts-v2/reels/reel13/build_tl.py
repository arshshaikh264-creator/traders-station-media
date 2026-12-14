import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(1.2,"*NO. 10*: COAL INDIA"),(3.7,"lagbhag *₹31,000 CR*"),(5.9,"*NO. 9*: INDIAN OIL"),(7.5,"lagbhag *₹44,000 CR*"),(9.8,"*NO. 8*: TCS"),(11.5,"*₹49,500 CR*"),
(13.5,"*NO. 7*: ONGC"),(15.4,"lagbhag *₹50,000 CR*"),(17.4,"*NO. 6*: ICICI BANK"),(19.8,"*₹54,000 CR*+"),(24.7,"*NO. 5*: LIC"),(26.6,"*₹57,500 CR*"),
(28.8,"*NO. 4*: HDFC BANK"),(31.0,"lagbhag *₹76,000 CR*"),(33.2,"*NO. 3*: TATA MOTORS PV"),(36.3,"lagbhag *₹82,000 CR*"),(38.7,"par isme *ONE-TIME* demerger gain"),
(42.6,"*NO. 2*: SBI"),(44.8,"lagbhag *₹87,000 CR*"),(47.0,"aur *NO. 1*..."),(48.3,"*RELIANCE INDUSTRIES*"),(49.8,"lagbhag *₹96,000 CR!*"),
(53.0,"In 10 ne milkar ek saal mein"),(55.4,"*₹6 LAKH CR+* kamaaya"),(58.0,"aur inme se *5 SARKARI* hain"),(63.7,"Kiska *SHARE* aapke paas hai?"),(65.9,"*COMMENT* karo"),(66.8,"*FOLLOW* karo *TRADERS STATION*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"India ki *TOP 10*"),(1.4,"sabse *PROFITABLE* companies"),(3.2,"aur inme se *5 SARKARI!*")],
 'B':[(0.1,"*1 SAAL*, *10 COMPANIES*"),(2.0,"*₹6 LAKH CR* profit!"),(4.2,"*NUMBER 1* kaun?")],
 'C':[(0.1,"Sarkari companies sirf *GHAATA*?"),(2.6,"*GALAT!*"),(3.6,"Top 10 mein *AADHI SARKARI*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.1,"India ki sabse *PROFITABLE* company?"),(3.6,"*RELIANCE*,"),(4.4,"*SBI*,"),(5.0,"ya *HDFC BANK?*"),(6.2,"Answer *END* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
