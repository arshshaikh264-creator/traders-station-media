import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.1,"*4 DECEMBER*: RBI ne"),(2.0,"repo rate *0.5%* badhaakar"),(3.8,"*6%* kar diya"),(5.3,"Matlab loans aur *MEHENGE*"),
(11.2,"Sabse sasta: *GOLD LOAN*"),(13.0,"lagbhag *7.5%* se"),(14.9,"kyunki *SONA GIRVI* hota hai"),(17.4,"Phir *HOME LOAN*"),(18.9,"takriban *8.35%* se"),
(21.0,"*CAR LOAN*: *8.75%* ke aas-paas"),(24.7,"*EDUCATION LOAN*: lagbhag *9%*"),(27.4,"List *SAVE* kar lo"),(28.5,"sabse *MEHENGA* abhi baaki hai"),
(30.4,"*PERSONAL LOAN*: *10.5%* se"),(33.3,"*24%* tak ja sakta hai"),(35.5,"kyunki *KOI GUARANTEE NAHI*"),(37.6,"Aur sabse mehenga..."),
(39.2,"*CREDIT CARD* ka bacha hua bill"),(41.3,"*3.75%* har mahina"),(44.4,"yaani saal ka *~45%!*"),(46.7,"Rule simple hai:"),
(48.0,"jitna *SECURED*, utna *SASTA*"),(50.7,"Card bill *HAMESHA POORA* bharo"),(54.1,"Aapka kaun sa *LOAN* chal raha hai?"),(55.7,"*COMMENT* mein ek word likho"),
(57.8,"*HOME · CAR · PERSONAL · GOLD*...")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Loan lene se *PEHLE*"),(1.3,"ye *LIST* zaroor dekh lo"),(3.0,"Sabse *SASTA* loan?"),(4.4,"aur sabse *MEHENGA*?")],
 'B':[(0.1,"Ek loan pe *7.5%* byaaj"),(2.4,"doosre pe *45%!*"),(4.2,"Itna *FARAK* kyun?"),(5.6,"Poori *LIST* dekho")],
 'C':[(0.1,"Credit card bill *POORA NAHI* bhara?"),(2.6,"To saal ka lagbhag"),(3.9,"*45% BYAAJ!*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.2,"Sabse *MEHENGA* loan kaun sa?"),(3.9,"*PERSONAL LOAN*,"),(5.0,"*CREDIT CARD*,"),(6.0,"ya *CAR LOAN?*"),(7.0,"Answer *END* mein")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
