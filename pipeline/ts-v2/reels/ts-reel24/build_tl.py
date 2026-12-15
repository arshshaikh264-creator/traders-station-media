import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Kabhi America ne India pe *50%*"),(3.7,"aur aaj wahi America"),(6.2,"deal *SIGN* kar chuka hai"),(8.3,"naya proposed rate:"),(9.8,"*17%*"),(10.9,"Ye *HUA KAISE?*"),
(12.2,"*22 MAHINE* ki baatcheet"),(13.9,"India apni *SHARTON* pe tika raha"),(16.0,"Ab *ASLI GAME* dekho"),(17.4,"Proposed rates: *BANGLADESH*"),(19.1,"*INDONESIA*: 18% tak"),
(21.0,"*VIETNAM, CHINA*: 20% tak"),(23.6,"aur *INDIA*: sirf *17%*"),(25.8,"Matlab American buyer"),(27.6,"Bangladesh ya China ke kapdon se"),(30.0,"*INDIAN MAAL SASTA*"),
(32.5,"Ab *NUMBER* dekho"),(33.5,"America har saal *$111 BILLION*"),(36.0,"ka *TEXTILE* import karta hai"),(38.7,"India ka hissa sirf *$10 BILLION*"),(41.6,"*TOYS* market: *$18 BILLION*"),
(44.6,"India ka hissa *BAHUT CHHOTA*"),(47.2,"Yahi *GAP* deal bharna chahti hai"),(50.3,"Par India ne *KYA MANA* kiya?"),(53.6,"*DAIRY*, *POULTRY*, *MEAT*"),(55.7,"*CEREALS*, *MAKKA*, *GM*"),
(58.3,"sab deal se *BAHAR*"),(59.8,"*KISAANON* ka sensitive sector"),(63.1,"Ek baat aur: *1,850+* products"),(64.9,"pe *EXTRA TARIFF NAHI*"),(68.0,"Par abhi sab *PROPOSED* hai"),
(69.6,"*FINAL TEXT* tak headline pe"),(71.3,"*TRADE MAT KARO*"),(72.9,"*TRADE DEALS* ka season hai"),(75.0,"*UK* ke saath deal ho chuki"),(76.9,"kal *16 DECEMBER*"),(78.5,"*EUROPEAN UNION* ke saath badi deal"),
(81.4,"Poori kahani *NEXT REEL* mein"),(83.7,"*TRADERS STATION* follow karo")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*50%* se *17%*"),(3.3,"India ne America se"),(4.4,"ye deal *KAISE NIKAALI?*")],
 'B':[(0.1,"*CHINA*: 20%"),(1.3,"*BANGLADESH*: 18%"),(2.9,"aur *INDIA*: sirf *17%*"),(4.7,"Iska *MATLAB* samjho")],
 'C':[(0.1,"*DAIRY, POULTRY, MAKKA*"),(2.4,"India ne ye deal se"),(3.4,"*BAHAR KYUN* rakhe?")]}
bd=dur('audio/body_cut.wav')
for v in 'ABC':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
