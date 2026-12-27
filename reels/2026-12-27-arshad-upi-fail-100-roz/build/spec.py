import re
BCUT=0.0
HOOK=dict(M=["[curious] Agar aap UPI payment","karte ho,","aur paisa kat gaya,","[shocked] par payment","fail ho gaya?","[excited] Toh aapko compensation","mil sakta hai,","sau rupaye roz! >> ₹100 roz!"],
 A=["[shocked] UPI fail,","paisa gayab?","[serious] Har din ki deri,","bank ko mehengi","pad sakti hai!"],
 B=["[serious] Somvaar ko","do hazaar kate. >> ₹2,000 kate.","Shukravaar tak","wapas nahi aaye!","[curious] Toh bank kitna dega?"],
 C=["[curious] UPI mein","paisa atka?","[serious] Sau rupaye roz, >> ₹100 roz,","har baar nahi milte!"])
HV=dict(M=[dict(h1="UPI PAYMENT FAIL",h2="PAISA KAT GAYA?",c="r",clip="upfail"),dict(at="Toh aapko",h1="COMPENSATION",h2="₹100 ROZ!",c="g",clip="card")],
 A=[dict(h1="UPI FAIL",h2="PAISA GAYAB?",c="r",clip="upfail"),dict(at="Har din",h1="HAR DIN KI DERI",h2="BANK KO MEHENGI",c="y",clip="up100")],
 B=[dict(h1="SOMVAAR KO KATE",h2="₹2,000",c="r",clip="upfail"),dict(at="Shukravaar tak",h1="SHUKRAVAAR TAK NAHI",h2="BANK KITNA DEGA?",c="y",clip="up100")],
 C=[dict(h1="UPI MEIN",h2="PAISA ATKA?",c="r",clip="upfail"),dict(at="Sau rupaye",h1="₹100 ROZ?",h2="HAR BAAR NAHI!",c="y",clip="card")])
BODY=["[serious] Niyam samjho.","Dost ya rishtedaar ko bheja?","Toh agle din tak","paisa wapas aana chahiye.","Dukaan ya online shopping mein?","Toh paanch din tak. >> Toh 5 din tak.","ATM se cash nahi nikla,","par paisa kat gaya?","Wahan bhi paanch din. >> Wahan bhi 5 din.","[shocked] Isse zyada der hui,","toh har din ke","sau rupaye! >> ₹100!","Aur ye apne aap","account mein aana chahiye,","bina complaint ke.","[serious] RBI ke naye niyam mein","bhi yahi hai,","jo chaubis December se >> jo 24 December se","laagu hain.","[curious] Nahi aaya?","Toh chup mat baitho.","Pehle app mein complaint,","phir bank ko likho.","Phir bhi nahi suna,","toh RBI ke Ombudsman","ke paas jao.","[excited] Save kar lo,","kabhi bhi kaam","aa sakta hai!","Aur follow kar lo."]
SEC=[dict(at="Niyam samjho",tag="DOST KO",h1="DOST KO BHEJA?",h2="AGLE DIN TAK",c="g",clip="updost"),
 dict(at="Dukaan ya",tag="DUKAAN",h1="DUKAAN YA ONLINE?",h2="5 DIN TAK",c="y",clip="upfail"),
 dict(at="ATM se",tag="ATM",h1="CASH NAHI NIKLA?",h2="WAHAN BHI 5 DIN",c="y",clip="upatm"),
 dict(at="Isse zyada",tag="DERI",h1="ISSE ZYADA DER?",h2="HAR DIN ₹100",c="g",clip="up100"),
 dict(at="Aur ye apne",tag="AUTOMATIC",h1="BINA COMPLAINT KE",h2="APNE AAP",c="g",clip="card"),
 dict(at="RBI ke naye",tag="RBI",h1="RBI KA NIYAM",h2="24 DEC SE LAAGU",c="y",clip="uprbi"),
 dict(at="Nahi aaya",tag="COMPLAINT",h1="PAISA NAHI AAYA?",h2="YE 3 KADAM",c="r",card="list",d=dict(head="Is order mein:",items=[["1. APP MEIN","w","Pehle app"],["2. BANK KO LIKHO","y","phir bank"],["3. RBI OMBUDSMAN","g","toh RBI ke Ombudsman"]])),
 dict(at="Save kar lo",tag="FOLLOW",h1="SAVE KAR LO",h2="KAAM AAYEGA",c="g",card="follow")]
BODY_B=["[curious] Chalo, din gin kar","dekhte hain.","[serious] Somvaar.","Aapne dost ko","do hazaar bheje. >> ₹2,000 bheje.","Paisa kata,","par dost ko nahi mila.","Mangalvaar.","Aaj tak paisa","wapas aana chahiye tha.","Budhvaar.","[curious] Nahi aaya?","Ab ginti shuru,","sau rupaye! >> ₹100!","Guruvaar,","do sau. >> ₹200.","[excited] Shukravaar,","teen sau! >> ₹300!","Yaani shukravaar ko","paisa aaya,","toh do hazaar ke saath >> toh ₹2,000 ke saath","teen sau rupaye aur. >> ₹300 aur.","[serious] Par dukaan ko","payment kiya tha,","toh ginti paanch din >> toh ginti 5 din","ke baad shuru hogi.","[relieved] Isliye ek kaam karo.","Fail payment ka","screenshot,","aur UTR number,","turant save karo.","[curious] Aapka payment","kabhi atka hai?","[excited] Comment mein batao,","aur follow kar lo!"]
SEC_B=[dict(at="Chalo",tag="SOMVAAR",h1="SOMVAAR KO BHEJE",h2="₹2,000 ATKE",c="r",clip="updost"),
 dict(at="Mangalvaar",tag="MANGALVAAR",h1="AAJ TAK WAPAS",h2="AANA THA",c="y",clip="upfail"),
 dict(at="Budhvaar",tag="GINTI",h1="AB GINTI SHURU",h2="HAR DIN ₹100",c="g",card="list",d=dict(head="Der ke din:",items=[["BUDHVAAR ₹100","w","sau rupaye"],["GURUVAAR ₹200","y","Guruvaar"],["SHUKRAVAAR ₹300","g","Shukravaar"]],note="Dost ko bheje fail payment ka example")),
 dict(at="Yaani shukravaar",tag="TOTAL",h1="SHUKRAVAAR KO",h2="₹2,000 + ₹300",c="g",clip="up100"),
 dict(at="Par dukaan",tag="DUKAAN",h1="DUKAAN KO KIYA THA?",h2="5 DIN KE BAAD",c="y",clip="card"),
 dict(at="Isliye ek",tag="ABHI KARO",h1="SCREENSHOT + UTR",h2="SAVE KARO",c="g",clip="uputr"),
 dict(at="Aapka payment",tag="FOLLOW",h1="AAPKA ATKA HAI?",h2="COMMENT KARO",c="g",card="follow")]
BODY_C=["[curious] Kab nahi milenge?","[serious] Pehla.","Aapne galat UPI ID","par bhej diya.","Payment fail nahi hua,","bas galat insaan ko","chala gaya.","Wahan sau rupaye wala >> Wahan ₹100 wala","niyam nahi lagta.","Turant usse baat karo,","aur app mein","dispute daalo.","[whispers] Par paisa wapas aane ki","guarantee nahi hai.","[serious] Doosra.","Fraud hua?","Toh ye bhi","fail payment nahi hai.","[shocked] Turant unnees sau tees par >> Turant 1930 par","call karo!","[serious] Teesra.","Paisa time par","wapas aa gaya,","toh alag se","kuch nahi milega.","[curious] Toh kab milega?","[excited] Jab payment fail ho,","paisa kat jaaye,","aur time par","wapas na aaye.","[whispers] Aur haan,","refund ke naam par","koi link bheje,","toh click mat karna.","[excited] Save kar lo,","aur family ko bhejo!"]
SEC_C=[dict(at="Kab nahi",tag="GALAT ID",h1="GALAT UPI ID?",h2="₹100 NAHI",c="r",clip="upwrong"),
 dict(at="Turant usse",tag="KYA KAREIN",h1="USSE BAAT KARO",h2="APP MEIN DISPUTE",c="y",clip="npci"),
 dict(at="Doosra",tag="FRAUD",h1="FRAUD HUA?",h2="1930 PAR CALL",c="r",clip="call1930"),
 dict(at="Teesra",tag="TIME PAR",h1="TIME PAR AA GAYA?",h2="ALAG SE NAHI",c="y",clip="updost"),
 dict(at="Toh kab",tag="KAB MILEGA",h1="TOH KAB MILEGA?",h2="JAB YE 3 HON",c="g",card="list",d=dict(head="Teeno saath mein:",items=[["PAYMENT FAIL","w","Jab payment"],["PAISA KATA","y","paisa kat"],["TIME PAR NAHI AAYA","g","aur time par"]])),
 dict(at="Aur haan",tag="SAVDHAAN",h1="REFUND KA LINK?",h2="CLICK MAT KARNA",c="r",clip="otplock"),
 dict(at="Save kar lo",tag="FOLLOW",h1="SAVE KAR LO",h2="FAMILY KO BHEJO",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
