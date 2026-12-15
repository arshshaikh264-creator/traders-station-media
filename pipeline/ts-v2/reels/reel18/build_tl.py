import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Kal raat *MIAMI* se badi khabar"),(2.3,"*INDIA-US* interim *TRADE DEAL*"),(4.4,"pe *SIGN* ho gaye"),(5.4,"Wahi deal, *FEB 2025* se baatcheet"),
(8.6,"kabhi *AGRICULTURE*, kabhi *TARIFF*"),(10.6,"pe atak jaati thi"),(11.9,"Trump ke *DORAL* resort mein"),(13.5,"*MODI* aur *TRUMP* ne sign kiya"),
(16.3,"Par ek baat *DHYAN SE* suno"),(17.9,"Jo sign hua, usme likha hai"),(19.5,"baatcheet *SUBSTANTIALLY CONCLUDED*"),(21.8,"Deal *LAAGU* tab hogi"),
(23.0,"jab *FINAL TEXT* sign ho"),(24.4,"aur dono desh *LEGAL PROCESS* poori karein"),(27.1,"Tariff ki baat karein to"),(28.0,"baaki Indian saamaan pe *17% TARIFF*"),
(31.5,"wahi rate jo *NOVEMBER* mein offer hua"),(33.6,"Trump: *$500 BILLION* ki deal"),(36.5,"par *INDEPENDENT CONFIRMATION* nahi"),(39.9,"Trader ke liye *MATLAB?*"),
(41.2,"*TEXTILE, PHARMA, IT, AUTO PARTS*"),(44.1,"*EXPORT* sectors pe nazar rakho"),(46.0,"Full text aane tak"),(47.8,"sirf *HEADLINE* pe trade *MAT* karo"),
(49.9,"Details aate hi *YAHIN* breakdown")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*INDIA-US TRADE DEAL*"),(1.4,"pe *SIGN* ho gaye"),(2.7,"Par ek line"),(3.6,"jo *KOI NAHI* bata raha")],
 'B':[(0.1,"*17 PERCENT*"),(1.3,"Ye ek number"),(2.4,"*EXPORTERS* ki kismat tay karega")],
 'C':[(0.1,"*2 SAAL* ki baatcheet"),(1.6,"kal raat *MIAMI* mein ek signature"),(3.6,"Par deal *ABHI LAAGU NAHI*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"Trade deal *KAHAN* sign hui?"),(3.3,"*DELHI*,"),(4.1,"*WASHINGTON*,"),(5.0,"ya *MIAMI?*"),(6.0,"Answer *REEL* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
