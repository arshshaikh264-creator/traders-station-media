from dsl import *; from ema_data import EMA
N=752; TITLE="Breakout trap: 2 check"
S=body(N,"""*BREAKOUT* dikha?| Sabse pehle ek line lagao, *EMA*.| Yaani *PRICE KA AVERAGE*,| jismein naye din ka wazan zyada hai.|
Check ek, doori. >> Check 1, *DOORI*| *Breakout level* dekho,| phir *EMA* dekho.| EMA *BAHUT NEECHE* hai?| Matlab stock pehle hi *BAHUT BHAAG* chuka hai.| Price aur EMA *RUBBER BAND* jaise hote hain.| Zyada khinche, toh aksar *WAAPAS* aate hain.| Aise breakout ke *FAIL* hone ka chance zyada hota hai.|
Check do, confirmation. >> Check 2, *CONFIRMATION*| Breakout ke baad *THODA RUKO*.| Kya *EMA bhi* us level ke upar nikal aaya?| *HAAN*, toh breakout mein dum hai.| *NAHI*, toh abhi ruko.| Aur *GALAT* nikle toh?| EMA ke neeche close, toh *BAHAR*.| Yahi *STOP LOSS*.|
Bas yaad rakho, *SIDEWAYS* market mein| EMA bhi *GALAT SIGNAL* deta hai.| *SAVE* kar lo,| agle breakout se pehle kaam aayega.| Ye sirf *EDUCATION* hai.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("BREAKOUT dikha","BREAKOUT","ENTRY SE PEHLE RUKO","BREAKOUT DIKHA?","y"),("Check ek","CHECK 1","CHECK 1","DOORI DEKHO","y"),("Price aur EMA","RUBBER BAND","CHECK 1","RUBBER BAND","y"),("Check do","CHECK 2","CHECK 2","CONFIRMATION","g"),("Aur GALAT","STOP LOSS","GALAT NIKLE TOH?","STOP LOSS","r"),("Bas yaad","DHYAAN DO","HAR BAAR KAAM NAHI KARTA","YAAD RAKHNA","y"),("SAVE kar","SAVE","2 CHECK YAAD RAKHO","SAVE KAR LO","g"),("Follow karo","FOLLOW","AISE HI SEEKHTE RAHO","LEARN & EARN","g")])
HK=hooks(N,{"B":"Agar aap har *BREAKOUT* mein| *PHAS JAATE* ho,| toh ye reel *AAPKE LIYE* hai.","E":"*BREAKOUT TRAP* se bachne ka| sabse *SIMPLE* tareeka,| bas do check. >> bas *2 CHECK*"})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"B":[("BREAKOUT MEIN PHASTE HO?",74,"r")],"E":[("BAS 2 CHECK",120,"g")]}
HOOKE={"B":[["ema",-0.6,None,"trap",[[19,"ENTRY","b",0.5,1],[26,"PHAS GAYE ✕","r",HK["B"].at("PHAS"),-1]],125.2,0.0,[]]],
"E":[["stamp",0.1,None,"BREAKOUT TRAP ✕",540,800,68,"r"],["card",HK["E"].at("SIMPLE"),None,"1️⃣  DOORI",540,970,620,120,"rgba(110,193,255,.22)"],["card",HK["E"].at("bas do"),None,"2️⃣  CONFIRMATION",540,1120,620,120,"rgba(57,255,20,.20)"]]}
BODYE=[["ema",0.1,None,"trap",[[19,"BREAKOUT","b",0.9,1],[13,"EMA","y",A("ek line"),-1]],125.2,0.5,[]],
["ema",A("Check ek"),None,"trap",[[19,"BREAKOUT","b",A("Breakout level"),1]],125.2,A("Breakout level"),[[19,A("BAHUT NEECHE")]]],
["ema",A("Price aur EMA"),None,"trap",[[19,"ZYADA KHINCHA","o",A("Zyada khinche"),1],[23,"WAAPAS","b",A("WAAPAS"),1],[26,"FAIL ✕","r",A("FAIL hone"),-1]],125.2,A("Price aur EMA"),[[19,A("RUBBER BAND")]]],
["ema",A("Check do"),None,"conf",[[19,"BREAKOUT","b",A("THODA RUKO"),1],[23,"EMA BHI UPAR","y",A("EMA bhi us"),-1],[27,"DUM HAI ✓","g",A("HAAN"),1]],110.4,A("Breakout ke baad"),[]],
["ema",A("Aur GALAT"),None,"exit",[[20,"NEECHE CLOSE","r",A("EMA ke neeche"),1],[25,"BAHAR","o",A("BAHAR"),1]],None,0,[]],
["ema",A("Bas yaad"),None,"side",[[7,"GALAT ✕","r",A("GALAT SIGNAL"),-1],[15,"GALAT ✕","r",A("GALAT SIGNAL")+.3,-1],[23,"GALAT ✕","r",A("GALAT SIGNAL")+.6,-1]],None,0,[]],
["card",A("SAVE kar"),None,"1️⃣  EMA KITNA DOOR?",540,820,760,130,"rgba(110,193,255,.22)"],["card",A("SAVE kar")+.4,None,"2️⃣  EMA LEVEL KE UPAR?",540,985,760,130,"rgba(57,255,20,.20)"],["lab",A("agle breakout"),None,"🔖 SAVE KAR LO",540,1150,52,"y"],
["follow",A("Follow karo"),None]]
TURN=A("Check do"); Q=A("Aur GALAT"); RISERS=[A("Check do")-.1]
