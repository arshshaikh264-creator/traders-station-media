import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.2,"Date hai: *21 DECEMBER*"),(2.3,"*W.D. GANN* time cycle theory mein"),(4.6,"saal ki sabse *IMPORTANT* dates mein"),(7.6,"*WINTER SOLSTICE*"),
(9.1,"Haal ke saalon mein"),(10.4,"is date ke aas-paas *NIFTY*"),(12.0,"kai baar ek din mein *1%+ GIRAWAT*"),(16.2,"*2020* mein to"),(17.5,"*21 DEC* ko hi *3%+!*"),
(20.8,"Is baar 21 Dec: *MONDAY*"),(23.1,"*ASLI CLUE*: pichla hafta"),(26.4,"Poore hafte Nifty *DUM NAHI*"),(28.9,"Friday last hour *SELLING*"),(31.6,"to Monday *KAMZOR* khul sakta"),
(33.6,"Par Friday closing *STRONG*?"),(36.3,"to Monday *GAP-UP* bhi possible"),(38.6,"Aur yahin main *TRAP* dhoondhunga"),(41.2,"Gap-up ke baad *PEHLI 15 MIN* candle"),
(43.9,"Agli candle uska *LOW* tode"),(47.1,"to *SHORT*"),(48.1,"*STOP LOSS*: usi candle ka *HIGH*"),(50.3,"*RECOMMENDATION NAHI*"),(51.6,"bas ek *TRADING PLAN* ka example"),
(54.1,"Naya update aaya to *YAHIN* bataunga")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Ye date *ABHI SAVE* kar lo"),(2.0,"is date ke aas-paas *NIFTY*"),(3.5,"*BADI GIRAWAT* ka itihaas")],
 'B':[(0.1,"*2020* mein ek hi din"),(1.8,"Nifty *3%+ GIRA*"),(4.0,"Aur wo date"),(5.2,"is saal *PHIR AA RAHI* hai")],
 'C':[(0.1,"*GANN* traders ke liye"),(1.6,"saal ki sabse *IMPORTANT DATE*"),(3.6,"bas *EK HAFTE* door")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"2020, *21 DEC*: Nifty kitna gira?"),(3.6,"*1%*,"),(4.4,"*2%*,"),(5.1,"ya *3% SE ZYADA?*"),(6.3,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
