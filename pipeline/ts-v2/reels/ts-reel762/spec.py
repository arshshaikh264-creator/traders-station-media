from dsl import *; from fmap import *
N=762; TITLE="Poora finance: 4 level"
S=body(N,"""Level ek, >> *LEVEL 1*| finance ke *CHHEH HISSE*. >> finance ke *6 HISSE*| *PERSONAL*, yaani aapka paisa.| *CORPORATE*, yaani company ka paisa.| *PUBLIC*, yaani sarkar ka paisa.| *INVESTMENT*, yaani paisa badhaana.| *FINANCIAL SYSTEM*,| yaani wo raasta jahan paisa chalta hai.| Aur *SPECIALIZED*, jaise fintech.|
Shuru *KAHAN SE* karein?| *PERSONAL FINANCE* se.| *KAMAAI*, *BACHAT*, *UDHAAR*,| aur *EMERGENCY FUND*.|
Level do, >> *LEVEL 2*| *FINANCIAL SYSTEM* kholo.| Yahan *PAANCH CHEEZEIN* hain. >> Yahan *5 CHEEZEIN* hain| *MARKETS*, *INSTITUTIONS*,| *INSTRUMENTS*, *SERVICES*,| aur *REGULATORS*.| Aapka *BANK*, institution hai.| Aapki *FD*, instrument hai.| Aapka *UPI PAYMENT*, service hai.| Aur *SEBI*, *RBI*, regulator hain.|
Level teen, markets. >> *LEVEL 3*, markets| Kam samay ke liye *MONEY MARKET*,| lambe samay ke liye *CAPITAL MARKET*.| Phir *FOREX*, *DERIVATIVES*,| *COMMODITY*, aur baaki.|
Level chaar, >> *LEVEL 4*| *CAPITAL MARKET* ke do hisse. >> *CAPITAL MARKET* ke *2 HISSE*| *DEBT*, yaani bonds,| jahan aap *UDHAAR* dete ho.| Aur *EQUITY*, yaani shares,| jahan aap *HISSEDAAR* bante ho.| Equity hi *STOCK MARKET* hai.|
Toh *SAHI KRAM* kya hai?| Pehle apna *PERSONAL FINANCE*,| phir *SYSTEM*, phir *MARKET*,| aur sabse aakhir mein *STOCK*.| *ULTA* chaloge, toh confuse hi rahoge.| *SAVE* kar lo.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Level ek","LEVEL 1","LEVEL 1","6 HISSE","y"),("Shuru KAHAN","SHURUAAT","YAHAN SE SHURU KARO","PERSONAL","g"),("Level do","LEVEL 2","LEVEL 2","FINANCIAL SYSTEM","y"),("Aapka BANK","ASLI EXAMPLE","ROZ KI CHEEZEIN","KAUN KAHAN?","y"),("Level teen","LEVEL 3","LEVEL 3","MARKETS","y"),("Level chaar","LEVEL 4","LEVEL 4","CAPITAL MARKET","y"),("Toh SAHI","SAHI KRAM","SEEKHNE KA ORDER","SAHI KRAM","g"),("SAVE kar","FOLLOW","MAP SAVE KAR LO","LEARN & EARN","g")])
HK=hooks(N,{"B":"Agar aap *FINANCE* seekhna chahte ho,| par samajh nahi aata| *SHURU KAHAN SE* karein,| toh ye reel *AAPKE LIYE* hai.","E":"*POORA FINANCE* samajhne ka| sabse *SIMPLE* tareeka,| bas chaar level. >> bas *4 LEVEL*"})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"B":[("SHURU KAHAN SE KAREIN?",74,"y")],"E":[("BAS 4 LEVEL",120,"g")]}
HOOKE={"B":[["lab",0.1,None,"💳 UPI   🏦 FD   📈 SHARES",540,820,48,"w"],["lab",0.5,None,"📜 BONDS   💱 FOREX   🧾 TAX",540,905,44,"w"],["num",HK["B"].at("SHURU"),None,"SHURU KAHAN SE? 🤔",540,1045,66,"y"],["stamp",HK["B"].at("toh ye"),None,"YE MAP AAPKE LIYE 🗺️",540,1180,54,"g"]],
"E":[["tree",-0.5,None,[0.0,0.5,1.2,1.9,2.6]]]}
c="rgba(255,255,255,.09)"
BODYE=[lvl(0.1,"🌍 FINANCE","y",L1,[A("PERSONAL, y"),A("CORPORATE, y"),A("PUBLIC, y"),A("INVESTMENT, y"),A("FINANCIAL SYSTEM, y"),A("Aur SPEC")]),
["num",A("Shuru KAHAN"),None,"💰",540,850,130,"w"],["card",A("KAMAAI"),None,"💼 KAMAAI",293,950,440,110,c],["card",A("BACHAT"),None,"🐷 BACHAT",787,950,440,110,c],["card",A("UDHAAR, aur"),None,"🧾 UDHAAR",293,1090,440,110,c],["card",A("EMERGENCY"),None,"🛟 EMERGENCY",787,1090,440,110,c],["lab",A("PERSONAL FINANCE se"),None,"AAPKA PAISA PEHLE",540,1215,42,"g"],
lvl(A("Level do"),"🏛️ FINANCIAL SYSTEM","b",L2,[A("MARKETS, INS"),A("INSTITUTIONS"),A("INSTRUMENTS"),A("SERVICES"),A("aur REGULATORS")]),
["card",A("Aapka BANK"),None,"🏦 BANK  →  INSTITUTION",540,770,860,104,c],["card",A("Aapki FD"),None,"📄 FD  →  INSTRUMENT",540,900,860,104,c],["card",A("Aapka UPI"),None,"💳 UPI  →  SERVICE",540,1030,860,104,c],["card",A("Aur SEBI"),None,"⚖️ SEBI, RBI  →  REGULATOR",540,1160,860,104,c],
lvl(A("Level teen"),"🛒 MARKETS","t",L3,[A("Kam samay"),A("lambe samay"),A("FOREX"),A("DERIVATIVES"),A("COMMODITY"),A("aur baaki")]),
lvl(A("Level chaar"),"🏗️ CAPITAL MARKET","o",L4,[A("DEBT, y"),A("Aur EQUITY")],1,A("Equity hi")),["stamp",A("Equity hi")+.3,None,"= STOCK MARKET 📈",540,1200,60,"g"],
["card",A("Pehle apna"),None,"1️⃣  PERSONAL FINANCE",540,770,800,104,"rgba(57,255,20,.2)"],["card",A("phir SYSTEM"),None,"2️⃣  FINANCIAL SYSTEM",540,900,800,104,c],["card",A("phir MARKET"),None,"3️⃣  MARKETS",540,1030,800,104,c],["card",A("aur sabse aakhir"),None,"4️⃣  STOCK",540,1160,800,104,c],
["follow",A("SAVE kar"),None]]
TURN=A("Level do"); Q=A("Toh SAHI"); RISERS=[A("Level do")-.1]
