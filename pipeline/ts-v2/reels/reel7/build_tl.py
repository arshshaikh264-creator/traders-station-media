import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),2)
BODY0=[(0.0,"Toh bhai, *GTA 6* finally aa gaya!"),(2.2,"Aur yaad aa gayi *DILLI* ki wo sardiyaan"),(4.6,"jab *NEHRU PLACE* jaakar"),(5.8,"*VICE CITY* aur *SAN ANDREAS* ki CDs dhoondhte the"),
(8.1,"Aur aaj? Wahi game"),(9.7,"*10 MINUTE* mein ghar par deliver!"),(11.5,"Bachpan mein ghar par *INTERNET* nahi tha"),(13.2,"*INTERNET CAFE* jaate the"),(14.6,"*CHEAT CODES* likhkar"),
(16.0,"Aaj *LAKSHADWEEP* tak"),(18.6,"samundar ke neeche *FIBRE* pahunch gaya"),(20.7,"*2014* mein 1 GB data"),(23.0,"karib *₹269* ka tha"),(25.0,"Aaj karib *₹8*!"),
(27.2,"Aur *CASH*?"),(28.2,"November mein *UPI* par"),(29.9,"karib *25 BILLION* transactions"),(32.2,"yaani roz karib *82 CRORE*!"),
(35.1,"Par *TWIST* suno:"),(36.6,"cash bhi *RECORD HIGH* par hai"),(39.3,"*₹40 LAKH CRORE* se upar"),(41.6,"Matlab digital ne cash ko *MAARA NAHI*"),(44.1,"*ECONOMY* hi badi ho gayi"),
(46.4,"Investor ke liye *ASLI CHEAT CODE*:"),(49.2,"*COMPOUNDING*"),(50.1,"Ye reel us *GROUP* mein bhejo"),(51.9,"jinke saath internet cafe mein *CHEAT CODES* share kiye the"),
(55.4,"*FOLLOW* karo *TRADERS STATION*"),(57.2,"*JAI HIND!*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*GTA 6*"),(0.8,"*10 MINUTE* mein ghar pahunch gaya..."),(2.4,"aur ye India ki sabse badi *MARKET STORY* hai!")],
 'B':[(0.1,"1 GB data:"),(1.4,"*₹269* se *₹8*!"),(4.4,"aur iski kahani *GTA* se shuru hoti hai")],
 'C':[(0.1,"*NEHRU PLACE* ki CDs"),(1.9,"*INTERNET CAFE*, aur *CHEAT CODES*..."),(4.1,"yaad hai?"),(5.0,"wo bachpan ab *10 MINUTE* mein deliver hota hai")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.0,"*UPI* aane ke baad"),(2.6,"India mein cash *BADHA*, ya *GHATA*?"),(5.2,"*GUESS* karo!")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+1.2,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
