from dsl import *; from ema_data import EMA
N=75; TITLE="Ek EMA line, 5 kaam"
S=body(N,"""EMA, yaani *PRICE KA AVERAGE*,| jismein *naye din* ka wazan zyada hota hai.| Is *EK LINE* se *PAANCH KAAM* hote hain. >> Is *EK LINE* se *5 KAAM* hote hain|
Pehla, trend. >> Pehla, *TREND*| Price EMA ke upar, toh trend *MAZBOOT*.| Doosra, doori. >> Doosra, *DOORI*| Price EMA se *RUBBER BAND* jaisa juda hota hai.| Zyada khinch gaya, toh aksar *WAAPAS* aata hai.| Isliye door hai, toh *JALDI ENTRY NAHI*.|
Teesra, second leg. >> Teesra, *SECOND LEG*| Stock bhaaga, thoda ruka,| *EMA ke paas* aaya,| aur wahin se *PHIR CHALA*.| Chautha, breakout trap. >> Chautha, *BREAKOUT TRAP*| Breakout ho raha hai,| par EMA *BAHUT NEECHE* hai.| Matlab stock pehle hi *THAK CHUKA* hai,| aise breakout *FAIL* hone ke chance zyada.|
Paanchva, confirmation. >> Paanchva, *CONFIRMATION*| Breakout ke baad *EMA bhi* us level ke upar aaye,| toh breakout mein *DUM* hai.| Aur *STOP LOSS*?| EMA ke neeche close, toh *BAHAR*.|
Par yaad rakhna, *SIDEWAYS* market mein| EMA baar baar *GALAT SIGNAL* deta hai.| Ye sirf *EDUCATION* hai.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("EMA, yaani","EMA KYA HAI","EMA = EXPONENTIAL MOVING AVERAGE","EK LINE · 5 KAAM","y"),("Pehla, trend","TREND","KAAM 1","TREND","g"),("Doosra, doori","DOORI","KAAM 2","DOORI","y"),("Teesra, second","SECOND LEG","KAAM 3","SECOND LEG","g"),("Chautha, breakout","TRAP","KAAM 4","BREAKOUT TRAP","r"),("Paanchva, conf","CONFIRMATION","KAAM 5","CONFIRMATION","g"),("Aur STOP LOSS","STOP LOSS","GALAT NIKLE TOH?","STOP LOSS","r"),("Par yaad","DHYAAN DO","HAR BAAR KAAM NAHI KARTA","YAAD RAKHNA","y"),("Follow karo","FOLLOW","AISE HI SEEKHTE RAHO","LEARN & EARN","g")])
HK=hooks(N,{"M":"*ZYADA LOG* nahi jaante,| ki sirf *EK LINE* se| *PAANCH KAAM* ho sakte hain. >> *5 KAAM* ho sakte hain| *KYUNKI* EMA ko sab| sirf *TREND* ke liye dekhte hain.",
"A":"Aapko bhi lagta hai na,| ki zyada *INDICATORS* se| chart aur *CONFUSING* ho jaata hai?| *SAHI* socha.","D":"Das indicator lagana >> *10 INDICATOR* lagana| zaroori *NAHI* hai.| *EK LINE* se bhi kaam chal sakta hai."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"M":[("EK LINE, 5 KAAM",100,"y")],"A":[("AAPNE SAHI SOCHA",92,"g")],"D":[("10 INDICATOR? NAHI",84,"r")]}
HOOKE={"M":[["ema",-1.2,None,"trend",[[24,"EK LINE = EMA","y",0.4,-1]],None,0,[]]],
"A":[["num",0.1,None,"RSI + MACD + VWAP",540,810,66,"r"],["num",0.6,None,"+ BANDS + ADX + ATR",540,910,60,"o"],["stamp",HK["A"].at("chart aur"),None,"CHART CONFUSING 😵",540,1040,58,"r"],["stamp",HK["A"].at("SAHI"),None,"SAHI SOCHA ✓",540,1185,64,"g"]],
"D":[["num",0.1,None,"10 INDICATOR",540,860,100,"r"],["mark",HK["D"].at("NAHI"),None,0,540,960,110],["num",HK["D"].at("EK LINE"),None,"1 LINE: EMA",540,1170,100,"g"]]}
Z=A("Paanchva, conf")
BODYE=[["ema",0.1,None,"trend",[[25,"PRICE","g",A("PRICE KA"),1],[17,"EMA","y",A("naye din"),-1]],None,0,[]],
["ema",A("Pehla, trend"),None,"trend",[[26,"TREND MAZBOOT","g",A("trend MAZBOOT"),1]],None,0,[]],
["ema",A("Doosra, doori"),None,"far",[[17,"ZYADA KHINCHA","r",A("Zyada khinch"),1],[24,"WAAPAS","b",A("WAAPAS"),-1],[17,"JALDI ENTRY NAHI ✕","r",A("JALDI ENTRY"),1]],None,0,[[17,A("RUBBER BAND")]]],
["ema",A("Teesra, second"),None,"leg",[[9,"LEG 1","o",A("Stock bhaaga"),1],[16,"EMA KE PAAS","y",A("EMA ke paas"),-1],[26,"LEG 2","g",A("PHIR CHALA"),1]],None,0,[]],
["ema",A("Chautha, breakout"),None,"trap",[[19,"BREAKOUT","b",A("Breakout ho"),1],[26,"FAIL ✕","r",A("FAIL hone"),-1]],125.2,A("Breakout ho"),[[19,A("BAHUT NEECHE")]]],
["ema",Z,None,"conf",[[19,"BREAKOUT","b",A("Breakout ke baad"),1],[23,"EMA BHI UPAR","y",A("EMA bhi us"),-1],[27,"DUM HAI ✓","g",A("DUM hai"),1]],110.4,A("Breakout ke baad"),[]],
["ema",A("Aur STOP LOSS"),None,"exit",[[20,"NEECHE CLOSE","r",A("EMA ke neeche close"),1],[25,"BAHAR","o",A("BAHAR"),1]],None,0,[]],
["ema",A("Par yaad"),None,"side",[[7,"GALAT ✕","r",A("GALAT SIGNAL"),-1],[15,"GALAT ✕","r",A("GALAT SIGNAL")+.3,-1],[23,"GALAT ✕","r",A("GALAT SIGNAL")+.6,-1]],None,0,[]],
["follow",A("Follow karo"),None]]
TURN=A("Chautha"); Q=A("Aur STOP LOSS"); RISERS=[A("Chautha")-.1]
