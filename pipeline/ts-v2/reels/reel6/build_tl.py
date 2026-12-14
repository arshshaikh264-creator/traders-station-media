import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),2)
BODY0=[(0.0,"Toh hua ye: *TVS FAMILY* mein aisi ladaai chhidi hai"),(3.5,"ki pita, maa, beta, beti, sab *COURT* tak pahunch gaye"),
(10.4,"*4 KIRDAAR*:"),(11.5,"pita *VENU SRINIVASAN*"),(13.2,"maa *MALLIKA SRINIVASAN*"),(15.0,"beta *SUDARSHAN VENU*"),(16.7,"aur beti *LAKSHMI VENU*"),
(18.6,"Venu ki side kehti hai:"),(19.9,"*2014 SE 2024* tak, kai agreements mein"),(23.0,"sab kuch *BANT CHUKA* tha"),(24.0,"Ise kehte hain *ODYSSEUS CONTRACT*:"),(26.5,"aaj faisla *LOCK* kar do"),(28.1,"taaki kal *PALAT* hi na sako"),
(30.0,"Par asli kahani *PAISE* ki hai"),(32.6,"*2020* ke family restructuring mein"),(35.0,"Venu Srinivasan ne karib *₹1,600 CRORE*"),(37.6,"ka *LOAN* uthaaya"),(38.9,"Unki side ka daava:"),(40.2,"is bojh mein *KISI AUR NE* haath nahi bantaaya"),
(43.0,"Yahan aata hai *NASSIM TALEB* ka concept:"),(45.6,"*SKIN IN THE GAME*"),(47.0,"Jo *RISK* uthaaye"),(48.2,"*GAIN* par bhi haq usi ka"),
(49.5,"Phir *MARCH 2024* mein chaaron ne *MOU* sign kiya"),(53.0,"bete ke paas *TVS MOTOR*"),(54.8,"beti ke paas *SUNDARAM-CLAYTON*"),
(56.9,"Lekin *16 NOVEMBER* ko"),(58.3,"Lakshmi ne pita ko *LEGAL NOTICE* bhej diya"),(60.9,"*HINDU SUCCESSION ACT* ke tahat"),(63.0,"*BARABAR* ka bantwaara chahiye"),(64.9,"Aur maa *MALLIKA*, beti ke saath khadi hain"),
(67.8,"*LAKSHMI* ki side:"),(69.1,"MOU sirf *BRAND* aur *ROLES* ka tha"),(71.2,"*PAISE* ka nahi"),(72.3,"aur zyaadatar daulat *BETE* ke paas gayi"),
(74.2,"Sunne mein *UNFAIR* lagta hai"),(76.1,"Par doosra sawaal:"),(77.4,"agar wo kaagaz *BEMAANI* tha"),(79.5,"toh *SIGN KYUN* kiya?"),
(81.5,"Aur aaj? *TVS MOTOR* ne August mein"),(84.0,"*₹4,398* ka *ALL-TIME HIGH* banaaya"),(87.6,"jabki *SUNDARAM-CLAYTON*"),(89.0,"pichhli do timaahiyon mein, har baar"),(91.1,"*₹50 CRORE+* ka *LOSS* dikha rahi hai"),
(93.7,"Ab aap sochenge, ye toh bas *FAMILY DRAMA* hai"),(96.5,"Par investor ke liye ye *GOVERNANCE RISK* hai"),(99.3,"Promoter family *COURT* mein ho"),(101.1,"toh stock par *ANISHCHITTA* ka saaya rehta hai"),
(104.0,"*ARISTOTLE* ne kaha tha:"),(105.5,"*JUSTICE* is treating equals equally"),(108.6,"Par *UNEQUAL RISK* par *EQUAL SHARE*"),(111.0,"kya ye *JUSTICE* hai?"),(112.3,"Ya *DEAL IS A DEAL?*"),
(114.1,"*COMMENT* mein batao, aap kiske saath ho"),(117.9,"*FOLLOW* karo *TRADERS STATION*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"Bharat ke sabse bade *TWO-WHEELER* gharaanon mein se ek..."),(3.3,"aur aaj *PITA* aur *BETI*"),(5.4,"*COURT* mein aamne-saamne")],
 'B':[(0.1,"Ek *BETA*, ek *BETI*"),(1.8,"aur *HAZAARON CRORE* ka sawaal:"),(4.1,"*DEAL IS A DEAL?*")],
 'C':[(0.1,"*ODYSSEUS* ne kaha tha:"),(1.1,"mujhe *MAST* se baandh do"),(3.0,"chillaaun tab bhi *MAT KHOLNA*"),(4.9,"*TVS FAMILY* ne bhi yahi try kiya")],
 'D':[(0.0,"*QUIZ TIME!*"),(1.4,"*2024* mein MOU sign hua"),(4.0,"*2026* mein *LEGAL NOTICE*"),(6.5,"Deal *PAKKI*, ya nahi?")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+1.2,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
