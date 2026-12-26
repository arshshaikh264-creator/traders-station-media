import re
BCUT=0.0
HOOK=dict(M=["[curious] Dosto, ye chart dekho!","Aap stop loss,","last low ke theek neeche","lagate ho.","Sab wahin lagate hain!","[serious] Isliye price wahan tak","aata hai,","aapko bahar nikaalta hai,","[shocked] aur phir upar","chala jaata hai!"],
 A=["[shocked] Stop loss hit hua,","aur phir price","upar bhaag gaya!","[curious] Aapke saath bhi hota hai?"],
 B=["[curious] Stop loss kahan lagayein?","[excited] Jawaab candle mein nahi,","chart ki bheed mein hai!"],
 C=["[serious] Stop loss lagate ho,","phir bhi loss bada hota hai?","[curious] Galti shayad","stop loss ki nahi,","quantity ki hai!"])
HV=dict(M=[dict(h1="YE CHART DEKHO",h2="STOP LOSS YAHAN?",c="r",clip="h1"),dict(at="Sab wahin",h1="PROBLEM KYA HAI?",h2="SAB WAHIN LAGATE",c="r",clip="h2"),dict(at="Isliye price",h1="STOP LOSS HIT",h2="PHIR PRICE UPAR",c="g",clip="h3")],
 A=[dict(h1="STOP LOSS HIT",h2="PHIR PRICE UPAR!",c="r",clip="h3"),dict(at="Aapke saath",h1="AAPKE SAATH BHI",h2="HOTA HAI?",c="y",clip="slhit")],
 B=[dict(h1="STOP LOSS",h2="KAHAN LAGAYEIN?",c="y",clip="lastlow"),dict(at="Jawaab candle",h1="JAWAAB HAI",h2="CHART KI BHEED",c="g",clip="vprof")],
 C=[dict(h1="STOP LOSS LAGAYA",h2="PHIR BHI BADA LOSS?",c="r",clip="slhit"),dict(at="Galti shayad",h1="GALTI KAHAN HAI?",h2="QUANTITY MEIN",c="y",clip="qty")])
BODY=["[curious] Par aisa kyon?","Last low toh bas","ek candle ka","sabse neeche wala price hai.","Wo ye nahi batata,","ki wahan kitna trade hua.","Ye batata hai,","volume profile.","[excited] Jitni lambi patti,","us price par","utna zyada trade!","[serious] Ab dekho.","Last low ke theek neeche,","lambi pattiyon ka","ek block hai.","Price aksar is block ko","test karne aata hai.","Aur aapka stop loss?","[shocked] Isi block ke andar tha!","[relieved] Toh seekh kya hai?","Stop loss block ke","andar nahi,","block ke us paar socho.","Jahan pattiyan patli hain.","[serious] Par stop loss door gaya,","toh quantity kam karo.","Taaki nuksaan aapki","limit mein rahe.","[whispers] Aur ek sach.","Ye tareeka bhi har baar","kaam nahi karta.","Isliye pehle","paper trading par dekho.","[excited] Save kar lo,","aur agle chart par","khud dhoondho!"]
SEC=[dict(at="Par aisa kyon",tag="LAST LOW",h1="LAST LOW KYA HAI?",h2="BAS EK CANDLE",c="y",clip="lastlow"),
 dict(at="Wo ye nahi",tag="KAMI",h1="YE NAHI BATATA",h2="KITNA TRADE HUA",c="r",clip="kitna"),
 dict(at="Ye batata hai",tag="VOLUME PROFILE",h1="YE BATATA HAI",h2="VOLUME PROFILE",c="g",clip="vprof"),
 dict(at="Ab dekho",tag="BLOCK",h1="LAST LOW KE NEECHE",h2="LAMBA BLOCK",c="y",clip="block"),
 dict(at="Price aksar",tag="TEST",h1="PRICE YAHAN AATA HAI",h2="STOP LOSS HIT",c="r",clip="test"),
 dict(at="Toh seekh",tag="SEEKH",h1="STOP LOSS SOCHO",h2="BLOCK KE US PAAR",c="g",clip="paar"),
 dict(at="Par stop loss",tag="RISK",h1="STOP LOSS DOOR?",h2="QUANTITY KAM KARO",c="y",clip="risk"),
 dict(at="Aur ek sach",tag="SACH",h1="YE TAREEKA BHI",h2="HAR BAAR NAHI",c="r",clip="tfall"),
 dict(at="Isliye pehle",tag="PEHLE YE",h1="ASLI PAISA NAHI",h2="PAPER TRADING",c="g",clip="journal"),
 dict(at="Save kar lo",tag="FOLLOW",h1="AGLE CHART PAR",h2="KHUD DHOONDHO",c="g",card="follow")]
BODY_B=["[curious] Ek mandi socho.","Jis daam par sabse zyada bheed,","wahi daam sabse zaroori.","Chart par bhi","yahi hota hai.","Volume profile,","side mein pattiyan dikhata hai.","Lambi patti,","yaani wahan bahut saude hue.","[serious] Wahan price","aksar rukta hai.","Patli patti,","yaani kam saude.","[excited] Wahan se price aksar","tezi se nikalta hai!","[curious] Toh stop loss kahan?","Bheed ke beech mein nahi.","Bheed ke us paar.","Aur target?","Agli bheed ke paas.","[serious] Par ye patthar ki","lakeer nahi hai.","Khabar aayi, toh koi bhi","level toot sakta hai.","[whispers] Isliye har trade mein","risk chhota rakho.","[relieved] Paanch puraane chart kholo, >> 5 puraane chart kholo,","aur sirf bheed dhoondho.","Paisa mat lagao.","[excited] Comment mein likho,","pehli bheed mili","ya nahi?"]
SEC_B=[dict(at="Ek mandi",tag="MANDI",h1="JAHAN ZYADA BHEED",h2="WAHI DAAM ZAROORI",c="y",clip="mandi"),
 dict(at="Chart par bhi",tag="CHART",h1="CHART KI BHEED",h2="VOLUME PROFILE",c="g",clip="vprof"),
 dict(at="Lambi patti",tag="LAMBI PATTI",h1="BAHUT SAUDE HUE",h2="PRICE RUKTA HAI",c="y",clip="block"),
 dict(at="Patli patti",tag="PATLI PATTI",h1="KAM SAUDE",h2="PRICE TEZ NIKLE",c="g",clip="patli"),
 dict(at="Toh stop loss",tag="STOP LOSS",h1="BHEED KE BEECH NAHI",h2="BHEED KE US PAAR",c="g",clip="paar"),
 dict(at="Aur target",tag="TARGET",h1="TARGET KAHAN?",h2="AGLI BHEED KE PAAS",c="g",clip="target"),
 dict(at="Par ye patthar",tag="SACH",h1="KHABAR AAYI TOH",h2="LEVEL TOOT JAAYE",c="r",clip="tfall"),
 dict(at="Isliye har",tag="RISK",h1="HAR TRADE MEIN",h2="RISK CHHOTA",c="y",clip="risk"),
 dict(at="Paanch puraane",tag="PRACTICE",h1="5 PURAANE CHART",h2="BHEED DHOONDHO",c="g",clip="journal"),
 dict(at="Comment mein",tag="FOLLOW",h1="PEHLI BHEED MILI?",h2="COMMENT KARO",c="g",card="follow")]
BODY_C=["[curious] Seedha hisaab dekho.","Maan lo, account mein","ek laakh rupaye hain. >> ₹1 lakh hain.","Aapne tay kiya,","ek trade mein zyada se zyada","ek percent risk. >> 1% risk.","Yaani ek hazaar rupaye. >> Yaani ₹1,000.","Ab stop loss","paanch rupaye door hai. >> ₹5 door hai.","Toh quantity?","Ek hazaar, bhaag paanch. >> 1,000 ÷ 5","Yaani do sau share. >> Yaani 200 share.","[serious] Par chart kehta hai,","sahi stop loss","das rupaye door hai. >> ₹10 door hai.","[shocked] Tab bhi do sau share liye, >> Tab bhi 200 share liye,","toh risk do hazaar! >> toh risk ₹2,000!","[relieved] Sahi tareeka?","Quantity aadhi.","Sau share. >> 100 share.","Risk wahi, ek hazaar. >> Risk wahi, ₹1,000.","[serious] Yaad rakho.","Pehle stop loss ki jagah,","phir quantity.","Ulta nahi.","[whispers] Aur gap aaya,","toh nuksaan isse zyada bhi","ho sakta hai.","[excited] Ye hisaab save kar lo,","aur us dost ko bhejo,","jo quantity andaaze se","leta hai!"]
SEC_C=[dict(at="Seedha hisaab",tag="HISAAB",h1="ACCOUNT ₹1 LAKH",h2="RISK SIRF 1%",c="y",card="list",d=dict(head="Maan lo:",items=[["ACCOUNT ₹1,00,000","w","ek laakh"],["1% RISK","y","ek percent"],["= ₹1,000","g","Yaani ek hazaar"]],note="Sirf example, salah nahi")),
 dict(at="Ab stop loss",tag="STEP 1",h1="STOP LOSS ₹5 DOOR",h2="KITNE SHARE?",c="g",card="list",d=dict(head="Quantity ka hisaab:",items=[["STOP LOSS ₹5 DOOR","w","paanch rupaye"],["₹1,000 / ₹5","y","Ek hazaar, bhaag"],["= 200 SHARE","g","Yaani do sau"]])),
 dict(at="Par chart",tag="CHART",h1="CHART KEHTA HAI",h2="STOP LOSS ₹10 DOOR",c="y",clip="paar"),
 dict(at="Tab bhi",tag="GALTI",h1="WAHI 200 SHARE?",h2="RISK DOUBLE!",c="r",card="bars",d=dict(a=dict(v=1000,top="₹1,000",l1="SOCHA THA",l2="stop loss ₹5 door",c="g"),b=dict(v=2000,top="₹2,000",l1="ASLI RISK",l2="stop loss ₹10 door",c="r"),t2="toh risk do")),
 dict(at="Sahi tareeka",tag="SAHI",h1="SAHI TAREEKA",h2="QUANTITY AADHI",c="g",card="list",d=dict(head="Stop loss ₹10 door:",items=[["₹1,000 / ₹10","y","Quantity aadhi"],["= 100 SHARE","g","Sau share"],["RISK WAHI ₹1,000","w","Risk wahi"]])),
 dict(at="Yaad rakho",tag="YAAD RAKHO",h1="PEHLE JAGAH",h2="PHIR QUANTITY",c="y",clip="qty"),
 dict(at="Aur gap",tag="SACH",h1="GAP AAYA TOH",h2="ZYADA NUKSAAN",c="r",clip="tfall"),
 dict(at="Ye hisaab",tag="SAVE",h1="YE HISAAB",h2="SAVE KAR LO",c="g",clip="journal"),
 dict(at="aur us dost",tag="FOLLOW",h1="DOST KO BHEJO",h2="FOLLOW KARO",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
