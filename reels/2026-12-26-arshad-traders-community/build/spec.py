import re
BCUT=0.0
BODY=["Ek aisa group, jahan hum","apni trading journey share karein.","Ek doosre ke kaam ko","like aur comment karein,","aur ek doosre ko","sachcha feedback dein.","[serious] Na koi jalan,","na koi competition,","na koi ego.","Bas ek doosre ko","aage badhane ki soch.","[whispers] Kyunki akele grow karna","mushkil hai.","[excited] Lekin jab hazaaron traders","ek saath aate hain,","toh seekhne ke mauke","badh jaate hain!","[curious] Aur sabse achhi baat?","Hum sirf himmat nahi denge.","Saath milkar","apni galtiyan pakdenge,","aur risk sambhalna seekhenge.","[serious] Yahan koi tip nahi,","koi profit ki guarantee nahi.","[curious] Agar tum bhi is community ka","hissa banna chahte ho,","toh follow karo,","aur comment mein JOIN likho.","Main tumhe joining link","bhej dunga.","[excited] Chalo, is baar akele nahi,","saath milkar grow karte hain!"]
SEC=[dict(at="Ek aisa group",tag="EK GROUP",h1="CHHOTE TRADERS KA",h2="APNA GROUP",c="g",clip="crew"),
 dict(at="Ek doosre ke kaam",tag="SUPPORT",h1="LIKE, COMMENT",h2="SACHCHA FEEDBACK",c="g",clip="likes"),
 dict(at="Na koi jalan",tag="NIYAM",h1="YAHAN NAHI CHALEGA",h2="JALAN YA EGO",c="r",clip="nojeal"),
 dict(at="Bas ek doosre",tag="SOCH",h1="EK DOOSRE KO",h2="AAGE BADHAO",c="g",clip="lift"),
 dict(at="Kyunki akele",tag="AKELE",h1="AKELE GROW KARNA",h2="MUSHKIL HAI",c="r",clip="solo"),
 dict(at="Lekin jab",tag="SAATH",h1="HAZAARON TRADERS",h2="EK SAATH",c="g",clip="crowd"),
 dict(at="Aur sabse",tag="SEEKHO",h1="GALTIYAN PAKDO",h2="RISK SAMBHALO",c="y",clip="journal"),
 dict(at="Yahan koi tip",tag="SACH",h1="KOI TIP NAHI",h2="GUARANTEE NAHI",c="r",clip="notips"),
 dict(at="Agar tum",tag="JOIN KARO",h1="HISSA BANNA HAI?",h2="COMMENT: JOIN",c="g",clip="joinb"),
 dict(at="Main tumhe",tag="LINK",h1="JOINING LINK",h2="BHEJ DUNGA",c="y",clip="link"),
 dict(at="Chalo, is",tag="CHALO",h1="AKELE NAHI",h2="SAATH MILKAR",c="g",card="follow")]
HOOK=dict(M=["[curious] Kyun na hum sabhi","chhote traders milkar,","ek aisi community banayein,","jahan hazaaron traders,","[excited] ek doosre ko support karein!"],
 A=["[whispers] Trading mein loss hota hai,","toh hum kisi ko batate nahi...","[serious] aur wahi galti,","chupchaap repeat hoti rehti hai."],
 B=["[curious] Do naye trader.","Ek akela seekhta hai,","doosra group mein.","[surprised] Chhe mahine baad, >> 6 mahine baad,","farak kahan aata hai?"],
 C=["[serious] Achhi trading community mein,","ye paanch cheezein >> ye 5 cheezein","kabhi nahi honi chahiye.","[curious] Tumhare group mein kitni hain?"])
HV=dict(M=[dict(h1="CHHOTE TRADERS KI",h2="EK COMMUNITY?",c="g",clip="crew"),dict(at="jahan hazaaron",h1="HAZAARON TRADERS",h2="EK DOOSRE KE SAATH",c="g",clip="crowd")],
 A=[dict(h1="LOSS HUA?",h2="KISI KO BATAYA?",c="r",clip="hush"),dict(at="aur wahi",h1="WAHI GALTI",h2="PHIR SE REPEAT",c="r",clip="solo")],
 B=[dict(h1="AKELA TRADER",h2="YA GROUP WALA?",c="y",clip="duo")],
 C=[dict(h1="TRADING GROUP MEIN",h2="YE 5 CHEEZEIN?",c="r",clip="gflag"),dict(at="Tumhare group",h1="TUMHARE GROUP MEIN",h2="KITNI HAIN?",c="y",clip="crew")])
BODY_B=["Maan lo, dono se","ek hi galti hui.","Stop loss nahi lagaya.","[serious] Akele wale ne kya kiya?","Market ko dosh diya.","Phir ek tip dhoondhi.","[shocked] Aur wahi galti, dobara!","[relieved] Group wale ne","apna trade share kiya.","[curious] Kisi ne poocha,","bhai, tumhara stop loss","kahan tha?","Bas ek sawaal.","Aur agle trade mein,","pehle stop loss laga.","[surprised] Farak dimaag ka nahi tha,","farak feedback ka tha!","[whispers] Par ek sach bhi sun lo.","[serious] Group profit ki","guarantee nahi deta.","Trade tumhara,","faisla tumhara,","risk bhi tumhara.","[relieved] Group bas aaina dikhata hai.","[excited] Chhote traders ki","community mein aana hai?","Comment mein JOIN likho,","aur follow karo!"]
SEC_B=[dict(at="Maan lo, dono",tag="GALTI",h1="DONO SE GALTI HUI",h2="NO STOP LOSS",c="r",clip="tfall"),
 dict(at="Akele wale",tag="AKELA",h1="MARKET KO DOSH",h2="PHIR NAYI TIP",c="r",clip="lonely"),
 dict(at="Aur wahi",tag="AKELA",h1="WAHI GALTI",h2="DOBARA!",c="r",clip="solo"),
 dict(at="Group wale",tag="GROUP",h1="TRADE SHARE KIYA",h2="SAWAAL AAYA",c="g",clip="ideas"),
 dict(at="Bas ek sawaal",tag="GROUP",h1="AGLE TRADE MEIN",h2="PEHLE STOP LOSS",c="g",clip="journal"),
 dict(at="Farak dimaag",tag="FARAK",h1="FARAK KISKA THA?",h2="FEEDBACK KA",c="y",clip="duo"),
 dict(at="Par ek sach",tag="SACH",h1="PROFIT KI",h2="GUARANTEE NAHI",c="r",clip="notips"),
 dict(at="Trade tumhara",tag="YAAD RAKHO",h1="FAISLA TUMHARA",h2="RISK BHI TUMHARA",c="y",card="list",d=dict(head="Zimmedari:",items=[["TRADE TUMHARA","g",.1],["FAISLA TUMHARA","y","faisla"],["RISK TUMHARA","r","risk bhi"]])),
 dict(at="Chhote traders",tag="JOIN KARO",h1="AANA HAI?",h2="COMMENT: JOIN",c="g",clip="joinb"),
 dict(at="aur follow",tag="FOLLOW",h1="SAATH SEEKHTE HAIN",h2="FOLLOW KARO",c="g",card="follow")]
BODY_C=["Pehli. Buy karo, sell karo wali tips.","[serious] Group seekhne ke liye","hota hai,","copy karne ke liye nahi.","Doosri. Sirf profit ka dikhava.","[curious] Loss wala trade","kaun dikhayega?","Teesri. Naye trader ka mazaak.","[relieved] Sawaal poochna","galti nahi hai.","Chauthi. Udhaar lekar","trade karne ki salah.","[shocked] Ye toh sabse khatarnaak hai!","[serious] Aur paanchvi.","Jaldi paisa double","karne ka sapna.","[relieved] Toh hona kya chahiye?","Apna journal, khule sawaal,","aur sachcha feedback.","[whispers] Bas itna hi kaafi hai.","[curious] Tumhare hisaab se,","chhathi cheez kya honi chahiye?","[excited] Aur aisi community mein","aana hai?","Comment mein JOIN likho,","aur follow karo!"]
SEC_C=[dict(at="Pehli. Buy",tag="NAHI 1",h1="BUY / SELL WALI",h2="TIPS",c="r",clip="notips"),
 dict(at="Doosri. Sirf",tag="NAHI 2",h1="SIRF PROFIT KA",h2="DIKHAVA",c="y",clip="gflag"),
 dict(at="Teesri. Naye",tag="NAHI 3",h1="NAYE TRADER KA",h2="MAZAAK",c="r",clip="lonely"),
 dict(at="Chauthi. Udhaar",tag="NAHI 4",h1="UDHAAR LEKAR",h2="TRADING",c="r",clip="solo"),
 dict(at="Aur paanchvi",tag="NAHI 5",h1="JALDI PAISA",h2="DOUBLE?",c="y",clip="tfall"),
 dict(at="Toh hona",tag="HONA CHAHIYE",h1="ACHHA GROUP",h2="KAISA HO?",c="g",card="list",d=dict(head="Bas ye 3:",items=[["APNA JOURNAL","g","Apna journal"],["KHULE SAWAAL","y","khule"],["SACHCHA FEEDBACK","g","sachcha"]])),
 dict(at="Tumhare hisaab",tag="AAP BATAO",h1="CHHATHI CHEEZ?",h2="COMMENT KARO",c="y",clip="ideas"),
 dict(at="Aur aisi",tag="JOIN KARO",h1="AANA HAI?",h2="COMMENT: JOIN",c="g",clip="joinb"),
 dict(at="aur follow",tag="FOLLOW",h1="SAATH SEEKHTE HAIN",h2="FOLLOW KARO",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
