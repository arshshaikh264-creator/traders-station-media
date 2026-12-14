import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
BODY=[(0.0,"Pehle *HOUTHIS* ne warning di:"),(1.6,"Riyadh ka *KINGDOM TOWER* khaali karo"),(3.9,"Aur *9 DECEMBER*, raat 1:30 baje"),(6.2,"theek *WAHIN* hamla"),(7.8,"*13 LOG* ghayal"),(8.9,"jinmein ek *BHARATIYA* bhi"),(10.2,"Aur ye tab, jab Saudi ka"),(11.9,"*PAKISTAN* aur *TURKEY* ke saath"),(13.2,"*DEFENCE PACT* hai"),(14.5,"Saudi ne 2025 mein defence pe"),(17.1,"*$83.2 BILLION* kharch kiye"),(19.7,"Duniya ka *8TH* sabse bada budget"),(21.7,"Pakistan ne *TROOPS* bheje"),(23.25,"Phir bhi, *8 NOVEMBER* se ab tak"),(25.75,"Riyadh ke skyscrapers pe"),(27.35,"kam se kam *6 HAMLE*"),(29.05,"Toh sawaal ye hai:"),(30.05,"Saudi ye *KAB TAK* jhel payega?"),(32.35,"Par traders ke liye"),(33.35,"asli kahani *TOWER NAHI* hai"),(34.85,"Har hamle pe *BRENT CRUDE* uchhalta hai"),(37.85,"Ek din mein *3.5%* tak"),(39.75,"Aur Bharat apna *85%+* crude"),(42.35,"*IMPORT* karta hai"),(43.45,"Matlab ye missile aapke"),(44.95,"*PETROL*, *RUPEE* aur *PORTFOLIO* tak"),(48.05,"Aisi market wali geopolitics ke liye"),(50.05,"*FOLLOW* karo Traders Station"),(51.75,"Comment karo: agla asar"),(53.05,"kis *SECTOR* pe?"),(54.25,"*JAI HIND!*")]
HOOK={'A':[(0.1,"Duniya ka *8TH* sabse bada"),(2.1,"*DEFENCE BUDGET*..."),(3.1,"aur ek *WARNING* ke baad bhi"),(5.1,"Saudi apna sabse famous *TOWER*"),(7.4,"*NAHI BACHA PAYA*")],
 'B':[(0.0,"Pehle bataya *KAHAN* marenge"),(1.8,"Phir theek *WAHIN* maara"),(3.4,"Aur *$83 BILLION* ka defence"),(6.1,"bas *DEKHTA* reh gaya")],
 'C':[(0.1,"Ek *MISSILE*"),(1.1,"Riyadh ka ek *TOWER*..."),(2.7,"aur Bharat ke har *TRADER*"),(4.6,"ke liye ek *WARNING*")]}
bd=dur('audio/body_cut.wav')
for v in 'ABC':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+1.0,2); es=round(bs+48.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(s,t) for s,t in HOOK[v]]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.3,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'es':es,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
