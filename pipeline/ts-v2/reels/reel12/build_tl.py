import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Maan lo, *STATION* ke bahar"),(2.6,"*VADA PAV* ki rehdi lagaai"),(4.1,"Poora setup: *₹25,000*"),(6.8,"Ek vada pav bikega *₹25* ka"),
(9.5,"Pav, aaloo, besan, tel, chutney, gas"),(12.8,"sab milake kharcha *₹12.5*"),(16.3,"Matlab har vada pav par *AADHA PROFIT*"),
(18.8,"Upar se *MUNICIPALITY*, permission"),(20.9,"chhota-mota kharcha: *₹250 ROZ*"),(24.0,"Ye reel *SAVE* kar lo"),(25.0,"ab *ASLI HISAAB* aata hai"),
(26.8,"Station ke bahar se roz *5,000 LOG*"),(30.2,"Rehdi khulti hai *8 GHANTE*"),(31.8,"subah *7–11*, shaam *5–9*"),(35.6,"Agar sirf *6%* log ek vada pav khaayen"),
(38.8,"to roz *300 VADA PAV*"),(41.0,"300 × 25 = *₹7,500* sale"),(44.9,"Aadha kharcha nikaalo: *₹3,750*"),(48.1,"₹250 hataao: roz *₹3,500*"),
(51.1,"Mahine mein *26 DIN* kaam"),(53.0,"yaani *₹91,000* mahina!"),(55.0,"Rehdi ka ₹25,000"),(57.0,"sirf *EK HAFTE* mein wapas"),
(60.0,"Sarkari survey *PLFS* ke hisaab se"),(62.4,"ek *SALARIED* insaan ki average kamaai"),(65.6,"lagbhag *₹21,000* mahina"),(68.0,"Yaani vada pav wala *~4 GUNA*"),
(71.0,"Saal ki kamaai *~₹11 LAKH*"),(72.9,"*NEW REGIME*: ₹12 lakh tak"),(75.4,"tax *ZERO*"),(76.6,"Par *RUKO*"),(77.1,"Ye *BEST CASE* hisaab hai"),
(78.7,"*BAARISH*, *COMPETITION*"),(80.5,"bure din sale *200* tak gir sakti hai"),(86.3,"Phir bhi *SABAK* saaf hai"),(88.0,"*MARGIN* aur *VOLUME*, dono chahiye"),
(92.1,"Ye reel us dost ko *BHEJO*"),(93.5,"jo *SALARY* ka rona rota hai"),(95.0,"*FOLLOW* karo *TRADERS STATION*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Ek *VADA PAV* wala"),(1.2,"mahine mein *KITNA* kamaata hai?"),(3.0,"Jawaab sunke tumhari *SALARY*"),(4.6,"bhi *SHARMA* jaayegi!")],
 'B':[(0.1,"*₹25* ka ek vada pav"),(1.7,"aur mahine ke *₹91,000?*"),(4.3,"Ye *HISAAB* dhyaan se dekho")],
 'C':[(0.0,"*CORPORATE* ki naukri"),(1.2,"ya station ke bahar *VADA PAV* ki rehdi?"),(3.6,"Hisaab lagaoge, to *CHAUNK* jaaoge")],
 'D':[(0.1,"*QUIZ TIME!*"),(0.9,"Vada pav wala mahine mein *KITNA* kamaata hai?"),(4.5,"*₹20K*,"),(5.3,"*₹50K*,"),(6.2,"ya *₹90K?*"),(7.9,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
