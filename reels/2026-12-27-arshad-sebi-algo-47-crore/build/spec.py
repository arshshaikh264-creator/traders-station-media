import re
BCUT=0.0
HOOK=dict(M=["[shocked] SEBI ke upar","bhoot sawaar","ho gaya hai!","[serious] Saintalees karod ka >> ₹47 crore ka","action le chuki hai!"],
 A=["[curious] Trading software","bech rahe the,","[whispers] ya software ke","naam par tips?"],
 B=["[curious] Algo software","khareedne wale ho?","[shocked] Ruko!","[serious] Pehle ye chaar cheezein >> Pehle ye 4 cheezein","check karo!"],
 C=["[whispers] Ek software,","jo batata tha","kab khareedna hai,","kab bechna hai.","[shocked] Phir SEBI aa gayi!"])
HV=dict(M=[dict(h1="SEBI KE UPAR",h2="BHOOT SAWAAR!",c="r",clip="sbgav"),dict(at="Saintalees",h1="BADA ACTION",h2="₹47 CRORE",c="y",clip="card")],
 A=[dict(h1="TRADING SOFTWARE",h2="YA TIPS?",c="y",clip="sbbot"),dict(at="ya software",h1="SOFTWARE KA NAAM",h2="ANDAR TIPS?",c="r",clip="notips")],
 B=[dict(h1="ALGO SOFTWARE",h2="KHAREED RAHE HO?",c="y",clip="sbbot"),dict(at="Ruko",h1="RUKO!",h2="4 CHEEZEIN CHECK",c="g",clip="sbreg")],
 C=[dict(h1="EK SOFTWARE",h2="KAB LO, KAB BECHO",c="y",clip="sbbot"),dict(at="Phir SEBI",h1="PHIR AA GAYI",h2="SEBI!",c="r",clip="sbgav")])
BODY=["[curious] Hua kya?","Teis December ko >> 23 December ko","SEBI ne ek","antarim order diya.","[serious] Baarah log aur companiyan, >> 12 log aur companiyan,","share market se baahar.","Aur saintalees karod >> Aur ₹47 crore","unsath laakh rupaye >> 59 lakh","jama karne ko kaha.","[curious] Aarop kya hai?","SEBI ke mutabik,","naam algo software ka tha,","[shocked] par asal mein","dete the tips!","Kahan entry,","kitni quantity,","kahan target.","[serious] Aur inmein se","kisi ke paas","salaah dene ka","SEBI registration nahi tha.","Pachpan niveshakon ne >> 55 niveshakon ne","shikayat ki thi.","[whispers] Dhyaan rahe,","ye antarim order hai,","aakhri faisla baaki hai.","[relieved] Aapke liye seekh?","Software ho ya insaan,","trade ki salaah de raha hai,","toh pehle SEBI","registration number maango.","[excited] Ye reel us dost ko bhejo,","jo algo khareedne","wala hai!","Aur follow kar lo."]
SEC=[dict(at="Hua kya",tag="23 DECEMBER",h1="SEBI KA ORDER",h2="12 BAAHAR",c="r",clip="news"),
 dict(at="Aur saintalees",tag="RAKAM",h1="JAMA KARNE KO KAHA",h2="₹47.59 CRORE",c="y",clip="card"),
 dict(at="Aarop kya",tag="AAROP",h1="NAAM SOFTWARE KA",h2="ANDAR TIPS",c="r",clip="sbbot"),
 dict(at="Kahan entry",tag="TIPS",h1="SEBI KE MUTABIK",h2="YE BATATE THE",c="y",card="list",d=dict(head="Software ke naam par:",items=[["KAHAN ENTRY","w","Kahan entry"],["KITNI QUANTITY","y","kitni"],["KAHAN TARGET","r","kahan target"]])),
 dict(at="Aur inmein",tag="REGISTRATION",h1="SALAAH KA",h2="REGISTRATION NAHI",c="r",clip="sbreg"),
 dict(at="Pachpan",tag="SHIKAYAT",h1="55 NIVESHAKON KI",h2="SHIKAYAT",c="y",clip="news"),
 dict(at="Dhyaan rahe",tag="DHYAAN RAHE",h1="ANTARIM ORDER HAI",h2="FAISLA BAAKI",c="y",clip="sbgav"),
 dict(at="Aapke liye",tag="SEEKH",h1="TIPS DE RAHA HAI?",h2="NUMBER MAANGO",c="g",clip="sbreg"),
 dict(at="Ye reel us",tag="FOLLOW",h1="DOST KO BHEJO",h2="FOLLOW KARO",c="g",card="follow")]
BODY_B=["[serious] Pehli cheez,","registration.","Salaah dene wale se","SEBI number maango.","INA, yaani","investment adviser.","INH, yaani","research analyst.","Number mila?","Toh SEBI ki website par","naam khud milao.","[curious] Doosri.","Broker se poochho,","kya ye algo","exchange par registered hai?","[shocked] Teesri.","Pakke return ka vaada?","Wahin ruk jao!","Market mein guarantee","nahi hoti.","[serious] Aur chauthi.","Paisa kahan","maang rahe hain?","Kisi ke personal","account mein?","[whispers] Toh samajh jao,","kuch gadbad hai.","[serious] Aur apna demat password","ya OTP","kisi ko mat do.","[relieved] Shikayat karni ho,","toh SEBI ka","SCORES portal hai.","[excited] Save kar lo,","software khareedne se pehle","kaam aayega!"]
SEC_B=[dict(at="Pehli cheez",tag="CHECK 1",h1="SEBI NUMBER",h2="MAANGO",c="g",clip="sbreg"),
 dict(at="INA",tag="NUMBER",h1="NUMBER KAISA?",h2="INA YA INH",c="y",card="list",d=dict(head="Number ki shuruaat:",items=[["INA = ADVISER","g","INA"],["INH = ANALYST","y","INH"],["NAAM KHUD MILAO","w","Toh SEBI ki"]],note="SEBI ki website par muft mein dekho")),
 dict(at="Doosri",tag="CHECK 2",h1="BROKER SE POOCHHO",h2="ALGO REGISTERED?",c="y",clip="sbbot"),
 dict(at="Teesri",tag="CHECK 3",h1="PAKKA RETURN?",h2="WAHIN RUK JAO",c="r",clip="gflag"),
 dict(at="Market mein",tag="SACH",h1="MARKET MEIN",h2="GUARANTEE NAHI",c="r",clip="tfall"),
 dict(at="Aur chauthi",tag="CHECK 4",h1="PERSONAL ACCOUNT?",h2="GADBAD HAI",c="r",clip="sb18x"),
 dict(at="Aur apna",tag="SAVDHAAN",h1="PASSWORD YA OTP",h2="KISI KO NAHI",c="y",clip="otplock"),
 dict(at="Shikayat",tag="SHIKAYAT",h1="SHIKAYAT KAHAN?",h2="SEBI SCORES",c="g",card="list",d=dict(head="Galat salaah mili?",items=[["ONLINE SHIKAYAT","w","Shikayat karni"],["SEBI SCORES","g","toh SEBI ka"]])),
 dict(at="Save kar lo",tag="FOLLOW",h1="SAVE KAR LO",h2="KAAM AAYEGA",c="g",card="follow")]
BODY_C=["[curious] Samjho, SEBI ke mutabik","khel kaise chalta tha.","Pehla kadam,","naam software ka.","Baahar se lagta tha,","bas ek algo tool hai.","[serious] Doosra,","andar tips.","Kahan entry,","kitni quantity,","kahan target.","Teesra,","paisa.","Kareeb teen saal mein, >> Kareeb 3 saal mein,","atharah bank accounts mein >> 18 bank accounts mein","paisa aaya.","[shocked] Aur ab SEBI ne kaha,","saintalees karod unsath laakh >> ₹47 crore 59 lakh","jama karo!","[curious] Ismein galat kya hai?","Jo trade ki salaah deta hai,","use SEBI mein","register hona padta hai.","Naam software rakh dene se","niyam nahi badalta.","[whispers] Waise ye abhi","aarop hain,","aakhri faisla baaki hai.","[serious] Aur yaad rakhna,","asli algo bhi","nuksaan de sakta hai.","[excited] Aapko kabhi aisa","software becha gaya?","Comment mein batao,","aur follow kar lo!"]
SEC_C=[dict(at="Samjho",tag="KADAM 1",h1="BAAHAR SE",h2="BAS EK SOFTWARE",c="y",clip="sbbot"),
 dict(at="Doosra",tag="KADAM 2",h1="ANDAR SE",h2="SEEDHI TIPS",c="r",clip="notips"),
 dict(at="Teesra",tag="KADAM 3",h1="PAISA AAYA",h2="18 BANK ACCOUNTS",c="y",clip="sb18"),
 dict(at="Aur ab SEBI",tag="SEBI",h1="SEBI NE KAHA",h2="₹47.59 CRORE",c="r",clip="card"),
 dict(at="Ismein galat",tag="GALTI",h1="SALAAH DENI HAI?",h2="REGISTER KARO",c="g",clip="sbreg"),
 dict(at="Naam software rakh",tag="NIYAM",h1="NAAM BADALNE SE",h2="NIYAM NAHI BADALTA",c="y",clip="news"),
 dict(at="Waise ye",tag="DHYAAN RAHE",h1="ABHI AAROP HAIN",h2="FAISLA BAAKI",c="y",clip="sbgav"),
 dict(at="Aur yaad",tag="SACH",h1="ASLI ALGO BHI",h2="NUKSAAN DE SAKTA",c="r",clip="tfall"),
 dict(at="Aapko kabhi",tag="FOLLOW",h1="AAPKO BECHA GAYA?",h2="COMMENT KARO",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
