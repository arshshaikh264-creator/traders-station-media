import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),2)
BODY0=[(0.0,"Kal raat *JAMMU* ke *SAMBA SECTOR* mein"),(1.8,"kuch *GHUSPAITHIYE* Bharat mein ghusne ki koshish kar rahe the"),(4.7,"*BSF* ne *FIRING* ki"),(5.9,"aur wo *WAPAS BHAAG* gaye"),
(7.4,"Kahani yahin khatam ho jaati..."),(9.0,"par *AGLI SUBAH* jo mila"),(10.4,"usne sabko *CHAUNKA* diya"),(12.3,"Shanivaar raat karib *9 BAJE*"),(13.9,"*GHAGWAL* ilaake mein BSF ne *HALCHAL* dekhi"),
(16.4,"turant *FIRING* hui"),(17.4,"aur *CHAK SADDA* gaon ke logon ne"),(19.0,"zordaar *DHAMAKE* sune"),(20.0,"Agle din *SEARCH OPERATION* mein"),(21.5,"reports ke mutabik"),
(22.7,"karib *150 METER* lambi"),(24.4,"*UNDERGROUND TUNNEL* mili"),(25.7,"*CROSS-BORDER!*"),(26.7,"yaani *PAKISTAN* ki taraf se"),(28.0,"seedha *BHARAT* tak"),
(29.7,"Aisi tunnels ka istemaal hota hai"),(31.0,"*HATHIYAR*, *DRUGS*"),(32.1,"aur *GHUSPAITH* ke liye"),(33.3,"Aur ye *PEHLI BAAR* nahi"),(34.4,"*2022* mein bhi Samba mein"),(36.1,"aisi hi tunnel *PAKDI* gayi thi"),
(37.8,"Ab *REWIND* karo"),(38.8,"*MAY 2025*"),(40.0,"*OPERATION SINDOOR!*"),(41.1,"Bharat ne *PAKISTAN* aur *PoK* mein"),(43.1,"*9 AATANKI THIKANON* par strike ki thi"),
(45.2,"Uske baad *UPAR KA RAASTA* mushkil ho gaya"),(47.4,"toh ab shayad raasta"),(48.4,"*ZAMEEN KE NEECHE* se dhoondha ja raha hai"),(50.3,"Samba mein *EK HAFTE* mein"),(51.8,"ye *DOOSRI KOSHISH* hai"),
(53.0,"aur *NAVY CHIEF* pehle hi keh chuke hain"),(54.6,"*OPERATION SINDOOR* abhi *KHATAM NAHI* hua"),(57.1,"Ab *INVESTOR* ke liye sabak?"),(58.4,"aisi *HEADLINES* par market hilta hai"),
(60.4,"aur *PANIC* mein bechna"),(61.5,"sabse badi *GALTI* hoti hai"),(63.0,"*FACTS* ka intezaar karo"),(64.3,"*OFFICIAL STATEMENT* padho"),(65.6,"phir *FAISLA* lo"),
(66.8,"Comment mein batao:"),(67.8,"kya ye tunnel kisi *BADE PLAN* ka hissa hai?"),(70.2,"*FOLLOW* karo *TRADERS STATION*"),(71.7,"*JAI HIND, JAI BHARAT!*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.2,"*PAKISTAN* se *BHARAT* tak"),(1.6,"zameen ke neeche"),(2.5,"*150 METER* ki tunnel!"),(4.7,"*SAMBA* mein aakhir hua kya?")],
 'B':[(0.1,"*BSF* ne ghuspaithiye bhaga diye..."),(2.2,"par agli subah *ZAMEEN KE NEECHE*"),(4.1,"jo mila"),(4.7,"wo usse bhi *ZYADA KHATARNAAK* tha")],
 'C':[(0.1,"Raat *9 BAJE*"),(1.2,"*SAMBA BORDER* par *DHAMAKE*"),(3.1,"aur agli subah"),(4.1,"ek *SECRET TUNNEL!*")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.2,"*OPERATION SINDOOR* ke baad"),(2.8,"ghuspaith ka *NAYA RAASTA* kya hai?"),(5.4,"*DRONE*,"),(6.3,"*NADI*,"),(7.0,"ya *TUNNEL*?")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.2,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
