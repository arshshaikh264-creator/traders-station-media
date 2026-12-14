import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Ye hai *ATOMBERG*"),(1.6,"*IIT BOMBAY* alumni ki company"),(3.8,"jo *BLDC PANKHE* aur home appliances banati hai"),
(7.2,"Premium fans mein lagbhag *46%* market share"),(11.0,"Revenue teen saal mein"),(12.5,"*₹797* se *₹1,294 CRORE*"),
(16.0,"Par company *HAR SAAL GHAATE* mein rahi"),(18.4,"Aur is saal ke pehle *6 MAHINE* ka profit?"),(20.8,"Wo *₹93 CR* ki *ONE-TIME* kamaai se"),
(23.6,"Use hatao, to abhi bhi"),(25.0,"lagbhag *₹77 CR* ka ghaata"),(27.6,"*15 DECEMBER* se pehle"),(28.7,"ye *3 NUMBERS* check karo"),
(30.3,"Pehla: *QIB DEMAND*"),(32.0,"Aakhri din *30x* se upar gaya"),(34.0,"to *STRONG SIGNAL*"),(35.2,"Doosra: *HNI SUBSCRIPTION*"),
(37.3,"*15–20x* se upar"),(38.7,"matlab demand *STRONG*"),(40.6,"Teesra: *GMP*"),(42.0,"abhi lagbhag *₹60*"),(43.3,"Par GMP *OFFICIAL NAHI* hai"),
(45.0,"sirf market ka *MOOD* hai"),(46.6,"*QIB KAMZOR* aur *GMP NEECHE?*"),(49.0,"to is IPO ko *SKIP* karo"),(51.0,"Ye *ADVICE NAHI*, padhai hai"),
(52.8,"Comment karo: *APPLY* ya *SKIP?*"),(54.9,"*FOLLOW* karo *TRADERS STATION*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Is company ka *GMP*"),(1.4,"lagbhag *50%* tak pahunch gaya"),(3.6,"aur company *GHAATE* mein hai!"),(6.0,"*LISTING GAIN* ke liye apply karne wale ho"),(7.8,"to sirf GMP nahi"),(8.9,"ye *3 SIGNALS* bhi check karo")],
 'B':[(0.1,"*GHAATE* wali company"),(1.5,"par grey market mein *50% PREMIUM!*"),(4.0,"Ye *KAISE* ho sakta hai?"),(5.3,"Aur kya *LISTING GAIN* milega?"),(7.4,"*3 SIGNALS* sab bata denge")],
 'C':[(0.1,"Iska *PANKHA* lakhon gharon mein"),(1.8,"ghoom raha hai"),(2.5,"par company *3 SAAL* se ghaate mein"),(5.1,"Phir bhi IPO ka *GMP 50%!*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.2,"Ek IPO ka *GMP 50%* hai"),(4.0,"Kya matlab *PAKKA LISTING GAIN?*"),(6.3,"*HAAN* ya *NA?*"),(7.3,"Socho... answer reel ke *BEECH* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
