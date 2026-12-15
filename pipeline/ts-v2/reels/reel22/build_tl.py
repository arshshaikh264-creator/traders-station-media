import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"*1 JANUARY 2027* se"),(1.7,"bank account aur loan ke *3 BADE RULES*"),(4.8,"Dhyan nahi diya to *NUKSAAN*"),
(7.6,"*UPDATE 1: SMS ALERTS*"),(9.7,"*₹500 SE UPAR*: SMS zaroori"),(15.1,"*₹500 YA KAM*: bank ki marzi"),(20.0,"*HDFC*: 1 Jan se UPI ≤₹500 *SMS BAND*"),
(24.6,"*ICICI, CANARA* bhi rules badal rahe"),(27.9,"*SOLUTION?*"),(28.7,"App *NOTIFICATIONS* + *EMAIL ALERTS ON*"),(31.6,"Email link nahi? *ABHI KARWAO*"),
(34.1,"*UPDATE 2: FRAUD COMPENSATION*"),(36.0,"*₹50,000* tak ka digital fraud"),(39.3,"net nuksaan ka *85%*"),(41.2,"*MAX ₹25,000* wapas"),
(43.8,"Par *ZINDAGI MEIN EK BAAR*"),(45.7,"Shart: *5 DIN* ke andar"),(48.0,"*BANK + 1930* pe report"),(51.0,"Late kiya to *PAISA GAYA*"),
(53.2,"*UPDATE 3: ZABARDASTI INSURANCE*"),(56.2,"Loan ki shart pe insurance *FORCE NAHI*"),(61.0,"*MIS-SELLING* saabit hui to"),(62.9,"*POORA REFUND*"),
(65.3,"Pehle *BANK* mein complaint"),(67.0,"phir *RBI OMBUDSMAN*"),(69.4,"Video *FAMILY* ke saath share karo"),(71.3,"*TRADERS STATION* follow karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*1 JANUARY* se"),(1.0,"bank account ke *3 RULES* badal rahe"),(3.0,"*TEESRA* sabse zaroori")],
 'B':[(0.1,"Fraud mein *PAISA GAYA?*"),(1.6,"1 Jan se *₹25,000* tak wapas"),(4.3,"Par *EK SHART* hai")],
 'C':[(0.1,"*₹500* tak ke payment ka SMS"),(1.8,"ab shayad *AAYEGA HI NAHI*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"Fraud report *KITNE DIN* mein?"),(4.3,"*5*,"),(5.0,"*10*,"),(5.6,"ya *30 DIN?*"),(6.9,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
