import re
BCUT=0.0
def bar(v,top,l1,c,l2=''): return dict(v=v,top=top,l1=l1,c=c,l2=l2)
BODY=["Pehla, Bank of Maharashtra.","[shocked] Arre, chaudah se satrah December ke beech, >> Arre, 14 se 17 December ke beech,","lagbhag baanve crore rupaye >> lagbhag ₹92 crore","nikaal liye gaye.","[serious] Police ke mutabik,","sarkaari scheme aur BCCI ke","account nishaane par the.","Doosra, Bank of India.","Chaubees December ko, >> 24 December ko,","cyber attack ki koshish ke baad,","bank ne online fund transfer rok diye.","Kuch customers ke login details","leak hone ka shak hai.","[relieved] Par ghabrao mat.","Bank ke mutabik,","kaam par koi bada asar nahi hua.","[curious] Toh tumhe kya karna hai?","Bas chaar kaam. >> Bas 4 kaam.","Ek, bank ki official app update karo, >> 1, bank ki official app update karo,","aur password badlo.","Do, apna email aur phone number >> 2, apna email aur phone number","bank mein sahi rakho,","taaki har alert mile.","Teen, purana card use nahi karte? >> 3, purana card use nahi karte?","Toh use block karwa do.","[serious] Chaar, OTP aur PIN >> 4, OTP aur PIN","kisi ko mat batao.","[whispers] Bank waale ko bhi nahi.","[serious] Aur paisa kat jaye,","toh turant unnees sau tees par call karo. >> toh turant 1930 par call karo.","[excited] Ye video family group mein bhejo,","aur follow karo."]
SEC=[dict(at="Pehla, Bank",tag="BANK 1",h1="BANK OF MAHARASHTRA",h2="₹92 CRORE GAYE",c="r",clip="news92",foot="Police ki shuruaati jaanch ke mutabik"),
 dict(at="Police ke",tag="BANK 1",h1="NISHAANE PAR THE",h2="SARKAARI ACCOUNT",c="y",clip="laser"),
 dict(at="Doosra, Bank",tag="BANK 2",h1="BANK OF INDIA",h2="TRANSFER ROKE",c="y",clip="boimap",foot="24 December 2026 · app mein dekho abhi kya chalu hai"),
 dict(at="Kuch customers",tag="BANK 2",h1="KUCH LOGIN DETAILS",h2="LEAK KA SHAK",c="r",clip="boinote",foot="Bank of India ka notice"),
 dict(at="Par ghabrao",tag="GHABRAO MAT",h1="BANK KE MUTABIK",h2="BADA ASAR NAHI",c="g",clip="banksafe"),
 dict(at="Toh tumhe",tag="4 KAAM",h1="TOH TUMHE",h2="KYA KARNA HAI?",c="y",clip="redlist"),
 dict(at="Ek, bank ki",tag="KAAM 1",h1="OFFICIAL APP UPDATE",h2="PASSWORD BADLO",c="g",clip="appbank"),
 dict(at="Do, apna",tag="KAAM 2",h1="EMAIL AUR PHONE",h2="SAHI RAKHO",c="y",card="list",d=dict(head="Bank mein check karo:",items=[["SAHI EMAIL","g","apna email"],["SAHI PHONE NUMBER","y","phone number"],["HAR ALERT MILEGA","w","taaki har"]])),
 dict(at="Teen, purana",tag="KAAM 3",h1="PURANA CARD",h2="BLOCK KARWAO",c="r",clip="cardlock"),
 dict(at="Chaar, OTP",tag="KAAM 4",h1="OTP AUR PIN",h2="KISI KO NAHI",c="r",clip="noshare"),
 dict(at="Aur paisa",tag="PAISA KATA?",h1="PAISA KAT GAYA?",h2="1930 PAR CALL",c="g",clip="call1930"),
 dict(at="Ye video",tag="SHARE KARO",h1="FAMILY GROUP MEIN",h2="BHEJO AUR FOLLOW",c="g",card="follow")]
HOOK=dict(M=["[serious] Bahut zyada satark ho jao,","agar tumhara bank account","in bankon mein hai.","[shocked] Jitne bankon se","paise chori hone ki","khabar aa rahi hai,","[whispers] cyber attack ka shak hai."],
 A=["[whispers] Suno...","Kya tumhare phone mein bhi","bank ki app hai?","[serious] Toh ye chaar kaam, >> Toh ye 4 kaam,","aaj hi kar lo."],
 B=["Bank se baanve crore gaye, >> Bank se ₹92 crore gaye,","toh headline ban gayi.","[shocked] Par logon ke","das hazaar crore gaye... >> ₹10,000 crore gaye...","[curious] uska kya?"],
 C=["[curious] Account se paisa","chori ho gaya.","Toh nuksaan kiska?","[whispers] Aapka...","[surprised] ya bank ka?"])
HV=dict(M=[dict(h1="BAHUT ZYADA",h2="SATARK HO JAO",c="r",clip="banner"),dict(at="Jitne bankon",h1="IN BANKON SE",h2="PAISE CHORI?",c="y",clip="laser"),dict(at="cyber attack",h1="BANKON PAR",h2="CYBER ATTACK?",c="r",clip="scammer")],
 A=[dict(h1="PHONE MEIN",h2="BANK KI APP HAI?",c="y",clip="otp"),dict(at="Toh ye",h1="YE 4 KAAM",h2="AAJ HI KAR LO",c="g",clip="redlist")],
 B=[dict(h1="BANK SE ₹92 CRORE",h2="HEADLINE BANI",c="y",clip="news92"),dict(at="Par logon",h1="LOGON KE GAYE",h2="₹10,000 CRORE",c="r",clip="grid")],
 C=[dict(h1="ACCOUNT SE PAISA",h2="CHORI HO GAYA",c="r",clip="otp"),dict(at="Toh nuksaan",h1="NUKSAAN KISKA?",h2="AAPKA YA BANK KA",c="y",clip="laser")])
BODY_B=["Ye sirf chhe mahine ka number hai. >> Ye sirf 6 mahine ka number hai.","January se June tak.","[shocked] Yaani har din,","lagbhag chhappan crore rupaye. >> lagbhag ₹56 crore.","[curious] Aisa kyun?","Kyunki bank ke paas","poori security team hoti hai.","Par aapka account khaali karne ko,","[whispers] sirf ek OTP kaafi hai. >> sirf 1 OTP kaafi hai.","[serious] Do hazaar atharah mein, >> 2018 mein,","UK ke TSB bank ka system fail hua.","Uske baad fraud attacks,","report ke mutabik,","sattar guna ho gaye. >> 70 guna ho gaye.","Lagbhag terah sau customers ka >> Lagbhag 1,300 customers ka","paisa chori hua.","[relieved] Haan, unhe paisa wapas mila.","[curious] Ab socho,","aapko ek call aata hai.","Sir, aapke bank par","cyber attack hua hai.","KYC update kar dijiye.","[shocked] Ruko! Yahi scam hai.","[serious] Call kaat do.","KYC sirf official app","ya branch se karo.","Kisi link se nahi.","Aur paisa kat jaye,","toh turant unnees sau tees par call karo. >> toh turant 1930 par call karo.","[excited] Mummy Papa ko ye video bhejo,","aur follow karo."]
SEC_B=[dict(at="Ye sirf",tag="6 MAHINE",h1="JANUARY SE JUNE",h2="₹10,178 CRORE",c="r",clip="grid",**{"from":70},foot="Saare reported cyber fraud, Jan se June 2026"),
 dict(at="Yaani har",tag="HAR DIN",h1="YAANI HAR DIN",h2="₹56 CRORE",c="r",clip="cal56",foot="₹10,178 crore ÷ 181 din"),
 dict(at="Aisa kyun",tag="KYUN?",h1="BANK KE PAAS",h2="SECURITY TEAM",c="g",clip="banksafe"),
 dict(at="Par aapka",tag="KYUN?",h1="AAPKE LIYE KAAFI",h2="SIRF 1 OTP",c="r",clip="otp"),
 dict(at="Do hazaar atharah",tag="UK, 2018",h1="TSB BANK KA",h2="SYSTEM FAIL",c="y",clip="tsbmap"),
 dict(at="Uske baad",tag="UK, 2018",h1="FRAUD ATTACKS",h2="70 GUNA",c="r",clip="bars70"),
 dict(at="Lagbhag terah",tag="UK, 2018",h1="1,300 CUSTOMERS",h2="PAISA CHORI",c="r",clip="people",foot="TSB ne kaha: baad mein paisa lautaya gaya"),
 dict(at="Ab socho",tag="AB SOCHO",h1="ANJAAN NUMBER SE",h2="CALL AATA HAI",c="y",clip="incall"),
 dict(at="Sir, aapke",tag="SCAM CALL",h1="\"SIR, BANK PAR",h2="ATTACK HUA HAI\"",c="r",clip="scammer"),
 dict(at="Ruko! Yahi",tag="YAHI SCAM HAI",h1="RUKO! YAHI",h2="SCAM HAI",c="r",clip="badlink"),
 dict(at="KYC sirf",tag="SAHI TAREEKA",h1="KYC SIRF YAHAN",h2="APP YA BRANCH",c="g",clip="appbank"),
 dict(at="Aur paisa",tag="PAISA KATA?",h1="PAISA KAT GAYA?",h2="1930 PAR CALL",c="g",clip="call1930"),
 dict(at="Mummy Papa",tag="SHARE KARO",h1="MUMMY PAPA KO",h2="BHEJO AUR FOLLOW",c="g",card="follow")]
BODY_C=["Ek January se, >> 1 January 2027 se,","RBI ke naye rule aa rahe hain.","Teen case samjho. >> 3 case samjho.","Case ek. Galti bank ki hai. >> Case 1. Galti bank ki hai.","[relieved] Toh aapka nuksaan zero.","Chahe aapne report kiya ho, ya nahi.","Case do. >> Case 2.","Galti na bank ki, na aapki.","Kisi teesre ki wajah se paisa gaya.","[serious] Toh paanch din ke andar, >> Toh 5 din ke andar,","bank ko batao.","Tab bhi nuksaan zero.","Case teen. >> Case 3.","[whispers] Dhokhe mein, aapne khud OTP de diya.","[curious] Toh kya sab gaya?","[surprised] Nahi!","Pachaas hazaar tak ka nuksaan hai, >> ₹50,000 tak ka nuksaan hai,","toh uska pachaasi percent, >> toh uska 85%,","ya pachees hazaar, >> ya ₹25,000,","jo bhi kam ho, wo mil sakta hai.","Par life mein, sirf ek baar. >> Par life mein, sirf 1 baar.","[serious] Aur paanch din ke andar, >> Aur 5 din ke andar,","bank ko, aur unnees sau tees par, >> bank ko, aur 1930 par,","report karna zaroori hai.","Ek baat aur.","Report karne ke baad jo paisa kate,","[relieved] wo bank bharega.","[excited] Video save kar lo,","aur follow karo."]
SEC_C=[dict(at="Ek January",tag="RBI RULE",h1="1 JANUARY 2027 SE",h2="RBI KE NAYE RULE",c="y",clip="cal27"),
 dict(at="Case ek",tag="CASE 1",h1="GALTI BANK KI?",h2="NUKSAAN ZERO",c="g",clip="laser",foot="Report karo ya na karo, tab bhi"),
 dict(at="Case do",tag="CASE 2",h1="GALTI KISI",h2="TEESRE KI?",c="y",clip="scammer"),
 dict(at="Toh paanch",tag="CASE 2",h1="5 DIN MEIN BATAO",h2="NUKSAAN ZERO",c="g",clip="cal5"),
 dict(at="Case teen",tag="CASE 3",h1="DHOKHE MEIN",h2="OTP DE DIYA?",c="r",clip="noshare"),
 dict(at="Nahi!",tag="CASE 3",h1="₹50,000 TAK KE",h2="NUKSAAN PAR",c="y",card="bars",d=dict(a=bar(40,"₹40,000","Nuksaan","r"),b=bar(25,"₹25,000","Mil sakta hai","g"),t2="toh uska pachaasi"),foot="Example · 85% ya ₹25,000, jo kam ho"),
 dict(at="Par life",tag="CASE 3",h1="YAAD RAKHO",h2="YE SHARTEIN HAIN",c="r",card="list",d=dict(head="Paisa tabhi milega:",items=[["LIFE MEIN 1 BAAR","r","Par life"],["5 DIN MEIN REPORT","y","Aur paanch din"],["BANK + 1930 DONO","g","bank ko, aur"]]),foot="Abhi ye 1 saal ka pilot hai (2027)"),
 dict(at="Ek baat",tag="EK BAAT AUR",h1="REPORT KE BAAD",h2="BANK BHAREGA",c="g",clip="call1930"),
 dict(at="Video save",tag="SAVE KARO",h1="SAVE KARO",h2="AUR FOLLOW KARO",c="g",card="follow")]
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in dict({'hook'+k:v for k,v in HOOK.items()},body=BODY,bodyB=BODY_B,bodyC=BODY_C).items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
