import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"*BREAKING*"),(0.8,"*STRAIT OF HORMUZ* mein ek aur hamla"),(2.9,"Oman ke *KHASAB* ke paas"),(4.1,"*MSV EMIRATES 5* dhow pe attack"),
(6.8,"Us pe *11 INDIAN CREW*"),(8.9,"*2 LAAPATA*, *3 GHAYAL*"),(11.4,"Aur ye *AKELA CASE NAHI*"),(13.0,"Is mahine *5VI TANKER STRIKE*"),
(15.2,"*11 DEC*: MT Captain Leon hit"),(17.8,"uske *19 INDIAN CREW SAFE*"),(19.5,"Iran: ships *MINES* se takraayi"),(21.6,"US *CENTCOM*: *REJECT*"),
(24.0,"Sach jo bhi ho, *ASAR SAAF*"),(26.3,"War se pehle roz *~13.5 MN BARREL*"),(31.4,"Is mahine *~10.5 MN*"),(34.8,"*BRENT* ab *$85* ke paas"),
(36.8,"kuch din pehle *$90+*"),(38.8,"India *~85% CRUDE IMPORT* karta hai"),(42.0,"Oil mehenga = *RUPAYA KAMZOR*"),(44.2,"*OMC, PAINT, AVIATION* pe pressure"),
(47.4,"Par ye sirf *MARKET* ki kahani nahi"),(49.2,"Ye *ASLI LOG* hain"),(50.4,"ghar waale *PHONE* ka intezaar kar rahe"),(52.9,"Update aate hi *YAHIN* bataunga")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*STRAIT OF HORMUZ*"),(1.3,"mein phir *HAMLA*"),(2.2,"Is baar crew *INDIAN* tha")],
 'B':[(0.1,"*2 INDIAN LAAPATA*"),(1.5,"Is mahine ye"),(2.5,"*5VA TANKER ATTACK*")],
 'C':[(0.1,"Duniya ka sabse *IMPORTANT*"),(1.3,"*OIL RAASTA*"),(2.4,"Aur wahan roz kuch *JAL RAHA* hai")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"India kitna *CRUDE IMPORT* karta hai?"),(4.0,"*50%*,"),(4.9,"*70%*,"),(5.7,"ya *85%?*"),(6.9,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
