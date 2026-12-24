from dsl import *; from ema_data import EMA
N=753; TITLE="EMA quiz: 5 sawaal"
S=body(N,"""Paanch sawaal, ek line, *EMA*. >> *5 SAWAAL*, ek line: *EMA*|
Sawaal ek. >> *SAWAAL 1*| Price EMA ke *UPAR* hai.| Trend *KAISA*?| Jawaab, *MAZBOOT*.|
Sawaal do. >> *SAWAAL 2*| Price EMA se *BAHUT DOOR* hai.| Abhi *ENTRY*?| Jawaab, *JALDBAAZI NAHI*.| Zyada khincha *RUBBER BAND*| aksar *WAAPAS* aata hai.|
Sawaal teen. >> *SAWAAL 3*| Stock *BHAAGA*, ruka,| aur EMA ko chhoo ke *PHIR CHALA*.| Ise *KYA KEHTE* hain?| Jawaab, *SECOND LEG*.|
Sawaal chaar. >> *SAWAAL 4*| *BREAKOUT* hua,| par EMA *BAHUT NEECHE*.| *ASLI* ya *TRAP*?| Jawaab, *TRAP KA KHATRA* zyada.|
Sawaal paanch. >> *SAWAAL 5*| Price EMA ke *NEECHE CLOSE* hua.| Ab *KYA*?| Jawaab, *STOP LOSS*, bahar.|
Aur *RSI*?| Wo batata hai *SPEED*, yaani momentum.| *EMA* batata hai *DIRECTION*.| Par koi bhi indicator| *HAR BAAR SAHI* nahi hota.| Paanch mein se kitne sahi? >> *5* mein se *KITNE SAHI*?| *COMMENT* karo.| Ye sirf *EDUCATION* hai.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Paanch sawaal","QUIZ","CHART DEKHO, JAWAAB DO","5 SAWAAL","y"),("Sawaal ek","SAWAAL 1","SAWAAL 1","TREND KAISA?","y"),("Sawaal do","SAWAAL 2","SAWAAL 2","ABHI ENTRY?","y"),("Sawaal teen","SAWAAL 3","SAWAAL 3","YE KYA HAI?","y"),("Sawaal chaar","SAWAAL 4","SAWAAL 4","ASLI YA TRAP?","y"),("Sawaal paanch","SAWAAL 5","SAWAAL 5","AB KYA?","y"),("Aur RSI","RSI VS EMA","DONO KA KAAM ALAG","RSI vs EMA","g"),("Paanch mein se","SCORE","APNA SCORE BATAO","5 MEIN SE?","g"),("Follow karo","FOLLOW","AISE HI SEEKHTE RAHO","LEARN & EARN","g")])
HK=hooks(N,{"C":"*RSI*, ya *EMA*?| Zindagi bhar sirf *EK MILEGA*.| Aap *KYA CHUNOGE*?","F":"Chart pe *EMA* lagana aata hai?| Toh aap top pachaas percent >> Toh aap *TOP 50%*| traders mein ho.| Ab *ASLI TEST* do."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"C":[("RSI ya EMA?",124,"y")],"F":[("AAP TOP 50% MEIN HO?",78,"g")]}
HOOKE={"C":[["num",0.05,None,"RSI",250,900,120,"b"],["lab",0.3,None,"SPEED",250,980,48,"w"],["lab",0.4,None,"YA",518,885,56,"w"],["num",0.6,None,"EMA",810,900,120,"y"],["lab",0.8,None,"DIRECTION",810,980,48,"w"],["stamp",HK["C"].at("EK MILEGA"),None,"SIRF EK MILEGA",540,1135,66,"g"]],
"F":[["ema",-0.6,HK["F"].at("Toh aap")-.4,"trend",[[17,"EMA","y",0.8,-1]],None,0,[]],["num",HK["F"].at("Toh aap"),None,"TOP 50%",540,930,160,"g"],["stamp",HK["F"].at("Ab ASLI"),None,"AB 5 SAWAAL 🔥",540,1110,68,"r"]]}
def q(sym,ph,marks,lev=None,tl=0,gaps=[]): return ["ema",A(ph),None,sym,marks,lev,tl,gaps]
J=lambda n: A("Jawaab",n)
BODYE=[["num",0.1,None,"5",540,1010,300,"y"],["lab",0.4,None,"SAWAAL · 1 LINE",540,1120,60,"w"],
q("trend","Sawaal ek",[[26,"MAZBOOT ✓","g",J(0),1]]),
q("far","Sawaal do",[[17,"JALDBAAZI NAHI","r",J(1),1],[24,"WAAPAS","b",A("WAAPAS"),-1]],None,0,[[17,A("BAHUT DOOR")]]),
q("leg","Sawaal teen",[[16,"EMA KO CHHUA","y",A("EMA ko chhoo"),-1],[26,"SECOND LEG ✓","g",J(2),1]]),
q("trap","Sawaal chaar",[[19,"BREAKOUT","b",A("BREAKOUT hua"),1],[26,"TRAP KA KHATRA","r",J(3),-1]],125.2,A("BREAKOUT hua"),[[19,A("BAHUT NEECHE")]]),
q("exit","Sawaal paanch",[[20,"NEECHE CLOSE","r",A("NEECHE CLOSE"),1],[25,"STOP LOSS","o",J(4),1]]),
["card",A("Aur RSI"),None,"RSI  =  SPEED ⚡",540,820,720,130,"rgba(110,193,255,.22)"],["card",A("EMA batata"),None,"EMA  =  DIRECTION 🧭",540,985,720,130,"rgba(255,212,0,.20)"],["stamp",A("HAR BAAR"),None,"HAR BAAR SAHI NAHI",540,1150,56,"r"],
["num",A("Paanch mein se"),None,"? / 5",540,980,240,"y"],["lab",A("COMMENT karo"),None,"💬 COMMENT KARO",540,1140,60,"g"],
["follow",A("Follow karo"),None]]
TURN=A("Sawaal chaar"); Q=A("Aur RSI"); RISERS=[J(3)-.1]
