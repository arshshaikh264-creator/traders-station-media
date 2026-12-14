import json,subprocess
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
M=json.load(open('audio/cuts.json')); f=lambda t: round(t-sum(min(b,t)-a for a,b in M if a<t),3)
BODY0=[(0.0,"Pichhle *200 SAAL* se"),(1.4,"duniya *EK HI RULE* par chal rahi hai"),(3.4,"Machine kitni bhi *BADI* ho"),(4.8,"use chalaane ke liye *INSAAN* chahiye"),
(7.3,"Isiliye *ECONOMY* har saal"),(9.4,"lagbhag *2%* badhti rahi"),(11.6,"aur kamaai ka ek *PAKKA HISSA*"),(13.7,"kaam karne waalon ki *SALARY* mein jaata raha"),
(15.7,"Lekin *STANFORD* ka ye paper kehta hai"),(17.9,"jis din *MACHINES*, bina kisi insaan ke"),(20.4,"khud *NAYI MACHINES* banaane lagengi"),(22.8,"us din ye *RULE TOOT* sakta hai"),
(24.8,"Socho, aaj *100 ROBOTS* hain"),(26.7,"agle saal *200*"),(28.2,"phir *400*"),(29.1,"phir *800!*"),(30.5,"Na *SALARY*, na *CHHUTTI*, na *APPRAISAL*"),(32.8,"Economy *ROCKET* ki tarah bhaagegi"),
(35.0,"Par us kamaai mein *INSAANON KA HISSA*"),(37.6,"girte girte *ZERO* ke paas pahunch sakta hai"),(40.8,"aur zyaadatar *PAISA* jaayega"),(42.3,"*MACHINES KE MAALIKON* ki tijori mein"),
(45.2,"Matlab, *OVERTIME* robot karega"),(48.2,"aur *BONUS* maalik le jaayega!"),(51.3,"Par *RUKO*."),(52.1,"Ye abhi ek *THEORY* hai"),(53.6,"*PAKKI PREDICTION* nahi"),
(60.2,"Par *ASAR* abhi se dikhne laga hai"),(62.7,"*STANFORD* ki hi ek aur study kehti hai"),(64.9,"AI se sabse zyaada *EXPOSED JOBS* mein"),(67.8,"*22 SE 25 SAAL* ke logon ki employment"),
(70.2,"baaki logon ke muqaable"),(71.9,"*19% PEECHE* chal rahi hai"),(74.0,"Ye *AMERICA* ka data hai"),(75.6,"researchers ise *SHURUAATI SIGNAL* maante hain"),
(80.2,"Sabse pehla asar, *NAYE LOGON* par"),(83.1,"Toh *KARNA KYA HAI?*"),(84.4,"Wo *SKILLS* seekho"),(85.5,"jo *AI KE SAATH* kaam karein"),(87.5,"AI se *LADEIN NAHI*"),
(89.2,"Sirf *EK SALARY* par depend mat raho"),(91.3,"aur aaj se *SAVING* aur *INVESTING* ki aadat daalo"),(94.4,"kyunki *MAALIK* wahi banta hai"),(96.1,"jiske paas machine ka *SHARE* hota hai"),
(98.8,"Comment mein batao"),(99.6,"AI se *DARR* ya *EXCITEMENT?*"),(101.9,"*FOLLOW* karo *TRADERS STATION*")]
BODY=[(f(s),t) for s,t in BODY0]
HOOK={'A':[(0.1,"*STANFORD* ke ek research paper ne"),(1.9,"duniya ko *DARA DIYA* hai"),(3.4,"kyunki agar *MACHINES*"),(4.6,"khud *MACHINES* banaane lagi"),(6.2,"toh tumhari *KAMAAI* ka hissa"),(7.8,"*ZERO* ki taraf ja sakta hai")],
 'B':[(0.1,"Socho, *ROBOTS*"),(1.4,"khud *ROBOTS* banaane lagein"),(3.2,"Economy *ROCKET* ban jaayegi"),(5.2,"par tumhari *SALARY?*"),(6.6,"*STANFORD* ka jawaab"),(8.0,"*DARR JAAOGE*")],
 'C':[(0.1,"*200 SAAL* purana ek rule"),(2.0,"*TOOT* sakta hai"),(3.0,"aur iska sabse bada *NUKSAAN*"),(4.9,"tumhari *KAMAAI* ko hoga")],
 'D':[(0.1,"*QUIZ TIME!*"),(1.4,"Agar machines khud *MACHINES* banaane lagein"),(4.2,"toh tumhari *KAMAAI KA HISSA* kya hoga?"),(8.2,"*DOUBLE*,"),(9.2,"*SAME*,"),(9.9,"ya *ZERO?*")]}
bd=dur('audio/body_cut.wav')
for v in 'ABCD':
    hd=dur(f'audio/hook{v}.wav'); bs=round(hd+0.35,2); D=round(bs+bd+3.0,2)
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'audio/hook{v}.wav','-i','audio/body_cut.wav','-filter_complex',
      f'[0]aresample=48000,aformat=channel_layouts=mono[a];[1]aresample=48000,aformat=channel_layouts=mono,adelay={int(bs*1000)}[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:{D}[o]','-map','[o]',f'audio/voice{v}.wav'],check=True)
    caps=[(-0.4 if i==0 else s,t) for i,(s,t) in enumerate(HOOK[v])]+[(bs+s,t) for s,t in BODY]
    C=[{'s':round(s,2),'e':round(caps[i+1][0] if i+1<len(caps) else D-0.4,2),'t':t} for i,(s,t) in enumerate(caps)]
    json.dump({'v':v,'fps':30,'width':1080,'height':1920,'duration':D,'bs':bs,'cuts':M,'captions':C},open(f'web/tl_{v}.json','w'),indent=1)
    print(v,hd,bs,D)
