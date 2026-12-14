import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
BODY=[(0.0,"Toh hua ye: Pakistan mein ek *BADA HAMLA*"),(3.5,"aur hamesha ki tarah ungli *BHARAT* par"),(6.3,"Interior Minister *MOHSIN NAQVI*:"),(8.5,"\"humare paas *SABOOT* hai\""),(10.3,"Wo saboot kya hai? *BAAD MEIN*"),(12.6,"hansi bhi aayegi. Pehle *KAHANI*"),
(15.3,"*4 DECEMBER* ki raat, Balochistan ka"),(17.4,"*REKO DIQ*: duniya ki sabse badi"),(19.4,"*COPPER* aur *GOLD* khadaanon mein se ek"),(21.4,"*15 MILLION TON* copper"),(23.3,"*26 MILLION OUNCE* gold"),
(25.0,"Yahan *BALOCHISTAN LIBERATION FRONT* ne"),(27.2,"workers ke camp par *HAMLA* kiya"),(29.0,"*HOSTAGES* lene ki koshish hui"),(30.8,"aur *8 LOGON* ki jaan gayi"),(32.7,"jinmein ek *AUSTRALIAN* aur do *SOUTH AFRICAN*"),
(35.9,"Ab Pakistan ka *SABOOT*?"),(37.4,"*INTERCEPTED CALLS*"),(38.9,"jo seedhe *RAW* se jod diye gaye"),(40.8,"Matlab, *KUCH BHI!*"),
(42.5,"Bharat ne saaf kaha: aarop *BEBUNIYAAD*"),(45.0,"Pakistan pehle *APNE GHAR* ki haalat dekhe"),
(47.2,"Aur ghar ki haalat ye hai:"),(48.7,"Balochistan, Pakistan ki lagbhag *44%* zameen"),(52.2,"sabse zyada *KHANIJ* wala praant"),(54.1,"phir bhi karib *71%* log *GAREEBI* mein"),
(57.5,"Jo aawaaz uthaaye, wo *GAAYAB*"),(59.4,"Pakistan ke apne *HUMAN RIGHTS COMMISSION*"),(62.0,"ki report kehti hai"),
(63.0,"Aur Field Marshal *ASIM MUNIR*?"),(65.4,"White House mein *TRUMP* ko"),(67.3,"Balochistan ke *MINERALS* ka dibba dikha rahe the"),
(69.6,"Ab aap sochenge, ye toh bas *POLITICS* hai"),(72.1,"Lekin *MARKET* ne turant jawaab diya"),(74.4,"*BARRICK* ne poori khadaan ka kaam *ROK DIYA*"),(76.7,"aur Pakistan ka *KSE-100* karib *1%* gira"),(80.0,"*OGDC* aur *PPL* dabaav mein"),
(82.2,"Aur ye *1948* se Balochistan ki"),(84.6,"*PAANCHVI INSURGENCY* hai"),(86.0,"Har baar aag pichhli baar se *BADI*"),
(88.6,"Trader ke liye *SABAK*:"),(90.0,"zameen ke neeche *SONA* ho"),(91.4,"par zameen ke upar *SHAANTI* na ho"),(93.3,"toh stock mein *BHAROSA NAHI*"),
(94.5,"Agla *GEOPOLITICAL RISK*"),(96.0,"aapke *PORTFOLIO* ko kahan chhuega?"),(97.9,"*COMMENT* karo aur *FOLLOW* karo"),(99.4,"*TRADERS STATION*")]
HOOK={'A':[(0.1,"Duniya ki sabse badi *COPPER-GOLD*"),(2.3,"khadaanon mein se ek..."),(3.7,"aur *EK RAAT* mein"),(4.6,"us par *TAALA* lag gaya")],
 'B':[(0.1,"*15 MILLION TON* copper"),(2.1,"*26 MILLION OUNCE* gold"),(4.4,"Aur ek hamle ne sab *ROK DIYA*")],
 'C':[(0.1,"Agar *AAPKA PAISA*"),(0.9,"is khadaan mein laga hota..."),(2.5,"toh *4 DECEMBER* ki raat"),(4.0,"aapki *NEEND* ud jaati")],
 'D':[(0.0,"*3 SECOND* hain aapke paas:"),(2.0,"sone ki khadaan par *HAMLA* ho"),(3.8,"toh kiska *STOCK* girega?")]}
bd=dur('audio/body.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+1.2,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
