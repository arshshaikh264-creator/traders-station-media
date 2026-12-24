from dsl import *; from fmap import *
N=763; TITLE="Finance vs stock market"
S=body(N,"""Chalo *MAP* pe dhoondhte hain.| *STOCK MARKET* ke upar hai,| *CAPITAL MARKET*.| Kyunki wahan shares ke saath *BONDS* bhi hain.| Capital market ke upar hai,| *FINANCIAL MARKETS*.| Jahan *FOREX*, *COMMODITY*,| *DERIVATIVES*, aur *MONEY MARKET* bhi hain.| Financial markets ke upar hai,| *FINANCIAL SYSTEM*.| Jahan *BANK*, *INSURANCE*, *PAYMENT*,| aur *SEBI* jaise regulator bhi hain.| Aur uske upar hai, *FINANCE*.| Jismein aapka *PERSONAL* finance,| company ka *CORPORATE* finance,| aur sarkar ka *PUBLIC* finance bhi hai.| Yaani stock market,| *CHAUTHE LEVEL* pe baitha hai. >> *LEVEL 4* pe baitha hai|
Ab *TEST*.| Aapki *FD* kahan aayegi?| Jawaab, *INSTRUMENTS* mein.| *UPI* kahan aayega?| Jawaab, *SERVICES* mein.| Sarkar ka *BUDGET*?| Jawaab, *PUBLIC FINANCE* mein.| Company ka *IPO*?| Jawaab, *CORPORATE FINANCE* mein.| Aur *DOLLAR* ka rate?| Jawaab, *FOREX MARKET* mein.|
Paanch mein se kitne sahi? >> *5* mein se *KITNE SAHI*?| *COMMENT* karo.| Ab jab koi bole,| finance matlab *SHARE MARKET*,| toh use ye *MAP BHEJ DO*.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
J=lambda n:A("Jawaab",n)
BEATS,HEADS=beats(S,[("Chalo MAP","MAP","NEECHE SE UPAR","KAUN BADA HAI?","y"),("Ab TEST","QUIZ","AB AAPKI BAARI","5 SAWAAL","y"),("Aapki FD","SAWAAL 1","SAWAAL 1","FD KAHAN?","y"),("UPI kahan","SAWAAL 2","SAWAAL 2","UPI KAHAN?","y"),("Sarkar ka BUD","SAWAAL 3","SAWAAL 3","BUDGET KAHAN?","y"),("Company ka IPO","SAWAAL 4","SAWAAL 4","IPO KAHAN?","y"),("Aur DOLLAR","SAWAAL 5","SAWAAL 5","DOLLAR KAHAN?","y"),("Paanch mein se","SCORE","APNA SCORE BATAO","5 MEIN SE?","g"),("Ab jab koi","SHARE","SHARE MARKET ≠ FINANCE","MAP BHEJ DO","g"),("Follow karo","FOLLOW","AISE HI SEEKHTE RAHO","LEARN & EARN","g")])
HK=hooks(N,{"C":"*FINANCE* ya *STOCK MARKET*,| *BADA* kaun hai?| Aap *KYA BOLOGE*?","F":"*STOCK MARKET* samajhte ho?| Toh aap top pachaas percent mein ho. >> Toh aap *TOP 50%* mein ho| Ab *POORA MAP* dekho."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"C":[("BADA KAUN HAI?",108,"y")],"F":[("AAP TOP 50% MEIN HO?",78,"g")]}
HOOKE={"C":[["num",0.05,None,"🌍 FINANCE",540,840,110,"y"],["lab",0.3,None,"YA",540,930,60,"w"],["num",0.5,None,"📈 STOCK MARKET",540,1040,76,"g"],["stamp",HK["C"].at("Aap KYA"),None,"AAP KYA BOLOGE? 👇",540,1185,46,"o"]],
"F":[["num",0.05,HK["F"].at("Ab POORA")-.35,"📈 STOCK MARKET",540,820,76,"w"],["num",HK["F"].at("Toh aap"),HK["F"].at("Ab POORA")-.35,"TOP 50%",540,1010,160,"g"],["tree",HK["F"].at("Ab POORA"),None,[HK["F"].at("Ab POORA")]+[HK["F"].at("Ab POORA")+.2*i for i in (1,2,3,4)]]]}
qz=lambda ph,em,n,ans,sub: [["num",A(ph),None,em,540,950,230,"w"],["stamp",J(n),None,ans,540,1080,66,"g"],["lab",J(n)+.35,None,sub,540,1185,42,"w"]]
BODYE=[["tree",0.1,None,[A("Aur uske upar"),A("Financial markets ke"),A("Capital market ke"),A("CAPITAL MARKET. K"),A("STOCK MARKET ke")]],["stamp",A("CHAUTHE"),None,"LEVEL 4 📍",880,1212,36,"g"],
["num",A("Ab TEST"),None,"TEST 📝",540,1000,170,"y"],*qz("Aapki FD","🏦",0,"INSTRUMENTS ✓","FINANCIAL SYSTEM KE ANDAR"),*qz("UPI kahan","📱",1,"SERVICES ✓","FINANCIAL SYSTEM KE ANDAR"),*qz("Sarkar ka BUD","📺",2,"PUBLIC FINANCE ✓","SARKAR KA PAISA"),*qz("Company ka IPO","🏢",3,"CORPORATE FINANCE ✓","COMPANY KA PAISA LAANA"),*qz("Aur DOLLAR","💱",4,"FOREX MARKET ✓","MARKETS KE ANDAR"),
["num",A("Paanch mein se"),None,"? / 5",540,980,240,"y"],["lab",A("COMMENT karo"),None,"💬 COMMENT KARO",540,1140,60,"g"],
["num",A("Ab jab koi"),A("toh use")-.1,"📈 = 🌍 ?",540,930,150,"w"],["mark",A("SHARE MARKET, toh"),A("toh use")-.1,0,540,1080,110],["tree",A("toh use"),None,[A("toh use")+.15*i for i in range(5)]],
["follow",A("Follow karo"),None]]
TURN=A("Ab TEST"); Q=A("Paanch mein se"); RISERS=[A("Ab TEST")-.1]
