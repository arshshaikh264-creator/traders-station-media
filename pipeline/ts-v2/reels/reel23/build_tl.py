import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"*FD* mein paisa rakh ke"),(1.3,"soch rahe ho ki *SAFE* hai?"),(2.7,"Ek baar ye *HISAAB* dekh lo"),
(4.8,"Maan lo FD pe *7%* milta hai"),(7.3,"*₹1 LAKH* pe saal ka *₹7,000*"),(9.8,"Ab pehla *CHOR*: *TAX*"),(12.3,"Interest pe aapke *SLAB* se tax"),
(15.0,"*30% SLAB* mein ho to"),(16.6,"7,000 mein se lagbhag *₹2,100* gaye"),(19.8,"Haath mein bache *₹4,900*"),(22.3,"Yaani asli return *4.9%*"),
(25.6,"Ab doosra *CHOR*: *MEHNGAAI*"),(27.8,"Maan lo mehngaai *5%*"),(29.6,"Jo cheez aaj *₹1 LAKH* ki"),(31.2,"saal baad *₹1,05,000* ki"),
(33.5,"Aur aapke paas *₹1,04,900*"),(36.8,"Paisa *BADHA*, par"),(38.0,"khareedne ki *TAAKAT* ghat gayi"),(40.6,"Matlab ye nahi ki FD *BEKAAR* hai"),
(42.6,"*EMERGENCY FUND*, *SHORT TERM* goals"),(44.8,"ke liye FD *BILKUL SAHI*"),(46.6,"Par lambe time ki *WEALTH* ke liye"),(48.5,"*MEHNGAAI KO BEAT* karne waale options"),
(55.3,"Aise hi paise ke hisaab ke liye"),(57.3,"*TRADERS STATION* follow karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Aapki *FD* paisa badha rahi hai"),(2.1,"ya chupke se *GHATA* rahi hai?")],
 'B':[(0.1,"*7% FD*"),(1.6,"par asli return"),(2.7,"shayad *ZERO SE BHI KAM*")],
 'C':[(0.1,"Aapki FD ke *DO CHOR* hain"),(2.5,"aur dono *HAR SAAL* aate hain")]}
bd=dur('audio/body_cut.wav')
for v in 'ABC':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
