import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Pehla check: *PE RATIO*"),(2.1,"*₹1 PROFIT* ke liye"),(4.5,"aap *KITNE ₹* de rahe ho?"),(7.9,"apne *PURANE PE*"),(9.9,"aur *INDUSTRY AVERAGE*"),
(11.2,"dono se *COMPARE* karo"),(12.7,"Dono se kam?"),(14.0,"*PEHLA SIGNAL* mil gaya"),(15.4,"Doosra: *PB RATIO*"),(17.0,"*BANKS* aur *FINANCE* ke liye"),
(18.8,"ye PE se *ZYADA KAAM* ka"),(20.4,"business hi *BOOK VALUE* pe"),(22.9,"Reel *SAVE* kar lo"),(24.2,"sabse important *WARNING* end mein"),
(26.6,"Teesra: *GROWTH*"),(28.2,"Sasta share tabhi kaam ka"),(29.7,"jab *SALES* aur *PROFIT* badhein"),(34.9,"Chautha: *DEBT*"),(36.2,"Zyada *KARZ* wali company"),
(38.1,"*SASTI* dikh sakti hai"),(39.4,"par *RISKY* hoti hai"),(40.6,"*DEBT TO EQUITY*"),(41.7,"jitna *KAM*, utna behtar"),(44.3,"Paanchva: *CASH FLOW*"),
(46.3,"Profit *KAAGAZ* pe dikh sakta hai"),(48.4,"*OPERATING CASH FLOW*"),(49.8,"= *ASLI PAISA*"),(51.3,"Dono saath badhein? *ACHHA SIGN*"),
(53.6,"Par dhyaan rahe..."),(54.5,"kabhi share isliye *SASTA*"),(56.4,"kyunki *BUSINESS KHARAB* ho raha"),(58.0,"Ise kehte hain *VALUE TRAP*"),
(60.0,"Ab *AAPKI BAARI*"),(61.0,"*UNDERVALUED* company ka naam"),(62.0,"*COMMENT* karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Sasta dikhne wala *HAR SHARE*"),(1.8,"*SASTA NAHI* hota"),(3.2,"Undervalued pehchaano:"),(4.6,"*5 CHECKS*")],
 'B':[(0.1,"*₹100* ka share sasta?"),(1.5,"*₹10,000* ka mehenga?"),(2.9,"*GALAT!*"),(3.8,"Asli sasta pehchaano"),(5.3,"*5 CHECKS* mein")],
 'C':[(0.1,"Kuch shares *DIAMOND*"),(1.8,"kuch sirf *CHAMAKTE* hain"),(3.4,"Farak pehchaano"),(4.5,"*5 CHECKS* mein")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.1,"*BANK SHARES* ke liye best ratio?"),(3.6,"*PE RATIO*,"),(4.6,"*PB RATIO*,"),(5.5,"ya *DIVIDEND YIELD?*"),(6.6,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
