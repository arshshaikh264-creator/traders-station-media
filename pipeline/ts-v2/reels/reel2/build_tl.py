import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
BODY=[(0.0,"Is hafte Modi ji *PRAGUE* gaye"),(2.1,"*CZECH* Republic"),(3.2,"Rishta seedha *STRATEGIC PARTNERSHIP*"),(6.4,"Par asli game *16 DECEMBER*"),(8.6,"ko *BRUSSELS* mein hai"),(9.6,"Kaunse *SECTORS* hilenge?"),(11.1,"End mein bataunga"),(12.1,"Pehle *NUMBERS*"),(13.4,"2025: India–Czech trade"),(15.8,"lagbhag *$4 BILLION*"),(17.6,"Target? *2030* tak *DOUBLE*"),(20.3,"Ab tum sochoge..."),(21.3,"*$4 BILLION?* Chhota number"),(23.5,"Sahi... par Czech sirf"),(24.9,"ek *DARWAZA* hai"),(26.1,"Poore *EUROPEAN UNION* ka"),(28.0,"*27* desh!"),(30.1,"Priority list dekho"),(31.6,"*AUTO* · *AEROSPACE*"),(33.3,"*RAILWAYS* · *DEFENCE*"),(35.5,"India ab sirf buyer nahi..."),(37.4,"*PARTNER* hai"),(38.8,"Ab wo *PROMISE*"),(39.9,"*16 DEC* · India–EU"),(42.2,"*FREE TRADE DEAL* sign hogi"),(44.0,"EU exports ka *90%+*"),(47.1,"turant *ZERO DUTY*"),(49.2,"Textiles: 16% tak duty?"),(51.3,"*ZERO!*"),(52.1,"Leather: 17% tak?"),(53.9,"*ZERO!*"),(54.8,"Lekin *TWIST*..."),(56.6,"India bhi EU ke *93%* imports"),(59.2,"pe duty hatayega"),(60.3,"European *MACHINERY* aur *CARS*"),(62.1,"ke liye bhi raasta khulega"),(63.6,"Trader ke liye seekh simple"),(65.2,"Headline nahi, *SECTOR* dekho"),(67.2,"Aur yaad rakho..."),(68.3,"EU *PARLIAMENT* approval baaki")]
HOOK={'A':[(0,"Apni *SHIRT* ka label dekho"),(1.8,"*MADE IN INDIA* likha hai?"),(3.4,"*16 DECEMBER* se Europe mein"),(5.2,"iski kahani badalne wali hai..."),(6.9,"aur shayad tumhare *PORTFOLIO* ki bhi")],
 'B':[(0,"Sirf *3 DIN*"),(1.6,"3 din baad ek *DEAL* sign hogi"),(3.3,"jise log *MOTHER OF ALL DEALS*"),(4.9,"bol rahe hain..."),(5.6,"aur zyadatar *TRADERS* ko pata bhi nahi")],
 'C':[(0,"Is hafte Modi ji ek aise *DESH* gaye"),(2.2,"jise aadha India *MAP* pe"),(3.8,"dhoondh nahi payega..."),(4.9,"aur uska *CONNECTION*"),(6.2,"tumhari *TRADING SCREEN* se hai")]}
END={'A':[(0.1,"Toh agli baar *SHIRT* ka label dekho"),(2.0,"wo ek *TRADE SIGNAL* hai"),(3.5,"*COMMENT* karo: kaunsa sector?"),(6.1,"*FOLLOW* karo"),(7.0,"signing day update yahin")],
 'B':[(0.1,"Toh *GHADI* chal rahi hai..."),(1.5,"*COMMENT* karo: kaunsa sector?"),(4.1,"*FOLLOW* karo"),(5.0,"signing day update yahin")],
 'C':[(0.1,"Jis desh ko map pe dhoondhna mushkil tha"),(2.5,"wahi ab *EUROPE* ka darwaza hai"),(4.9,"*COMMENT* karo: kaunsa sector?"),(7.3,"*FOLLOW* karo"),(7.9,"signing day update yahin")]}
bd=dur('audio/body.wav')
for v in 'ABC':
    hd=dur(f'audio/hook{v}.wav'); ed=dur(f'audio/end{v}.wav')
    bs=round(hd+0.35,2); es=round(bs+bd+0.4,2); D=round(es+ed+1.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body.wav','-i',f'audio/end{v}.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[2]aresample=48000,aformat=channel_layouts=mono,adelay={int(es*1000)}[c];[a][b][c]amix=inputs=3:normalize=0,apad,atrim=0:{D}[o]',
      '-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(s,t) for s,t in HOOK[v]]+[(bs+s,t) for s,t in BODY]+[(es+s,t) for s,t in END[v]]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.6,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'es':es,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,'hook',hd,'body@',bs,'end@',es,'dur',D)
