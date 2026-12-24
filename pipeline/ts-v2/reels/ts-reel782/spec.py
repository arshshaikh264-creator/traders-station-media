from dsl import *
N=782; TITLE="Demat freeze: 3 check"
S=body(N,"""Check ek, >> *CHECK 1*| *AAKHRI ACTIVITY* kab hui thi?| Abhi ke niyam mein,| baarah mahine bina activity ke >> *12 MAHINE* bina activity ke| account *DORMANT* ho jaata hai.| SEBI ise chaubees mahine karna chahta hai. >> SEBI ise *24 MAHINE* karna chahta hai|
Check do, >> *CHECK 2*| koi *TRADING ACCOUNT* juda hai?| Agar juda hua trading account *ACTIVE* hai,| toh *FREEZE NAHI* lagega.| Agar sab *BAND* hain,| aur total paanch saal nikal gaye, >> aur total *5 SAAL* nikal gaye| toh *DEBIT BAND*.| Yaani shares *PADE RAHENGE*,| par *BECH NAHI* paoge.|
Check teen, >> *CHECK 3*| *KYC*, *MOBILE* aur *EMAIL* update hain?| Kyunki freeze karne se pehle| *NOTICE* aayega.| *PURANA NUMBER* hoga,| toh notice *MILEGA HI NAHI*.|
*FREEZE* ho gaya toh?| *IN PERSON* ya *VIDEO* verification se| dobara *CHALU* hoga.|
Dhyan rahe, abhi ye sirf| SEBI ka *PROPOSAL* hai,| chaar January tak >> *4 JANUARY* tak| *RAAY* maangi gayi hai.|
*SAVE* kar lo.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Check ek","CHECK 1","CHECK 1","AAKHRI ACTIVITY?","y"),("Check do","CHECK 2","CHECK 2","TRADING ACCOUNT?","y"),("Agar sab","5 SAAL","SEBI PROPOSAL","DEBIT BAND","r"),("Check teen","CHECK 3","CHECK 3","KYC UPDATE?","y"),("FREEZE ho","WAPAS CHALU","FREEZE HO GAYA TOH?","WAPAS CHALU","g"),("Dhyan rahe","PROPOSAL","ABHI NIYAM NAHI BANA","SIRF PROPOSAL","y"),("SAVE kar","FOLLOW","3 CHECK YAAD RAKHO","LEARN & EARN","g")])
HK=hooks(N,{"B":"Agar aapne *SAALON PEHLE* demat khola,| aur *BHOOL GAYE*,| toh ye reel *AAPKE LIYE* hai.","E":"Purane demat ko *FREEZE* se bachane ka| sabse *SIMPLE* tareeka,| bas teen check. >> bas *3 CHECK*"})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"B":[("DEMAT BHOOL GAYE?",88,"y")],"E":[("BAS 3 CHECK",120,"g")]}
c="rgba(255,255,255,.09)"; G="rgba(57,255,20,.2)"
HOOKE={"B":[["demat",-0.6,None,540,920,1,"₹2,40,000",HK["B"].at("BHOOL"),None],["stamp",HK["B"].at("toh ye"),None,"YE REEL AAPKE LIYE 👇",540,1180,52,"g"]],
"E":[["card",0.1,None,"🗓️ 1. AAKHRI ACTIVITY",540,800,800,120,c],["card",HK["E"].at("sabse"),None,"🔗 2. TRADING ACCOUNT",540,960,800,120,c],["card",HK["E"].at("bas teen"),None,"📱 3. KYC UPDATE",540,1120,800,120,G]]}
BODYE=[["lab",A("AAKHRI"),A("Abhi ke")-.1,"🗓️",540,980,230],["lab",A("Abhi ke"),None,"ABHI KA NIYAM",540,745,36,"w"],["num",A("baarah mah"),None,"12 MONTHS",540,865,110,"y"],["lab",A("DORMANT ho"),None,"😴 = DORMANT",540,935,40,"w"],["lab",A("SEBI ise"),None,"SEBI KA PROPOSAL",540,1040,36,"b"],["num",A("chaubees mah"),None,"24 MONTHS",540,1165,124,"g"],
["card",A("koi TRAD"),None,"🔗 DEMAT + TRADING ACCOUNT",540,840,880,130,c],["mark",A("ACTIVE hai"),None,1,540,975,90],["stamp",A("toh FREEZE"),None,"FREEZE NAHI",540,1140,88,"g"],
["tline",A("Agar sab"),None,800,7,[[2,"2: DORMANT","y",A("Agar sab")],[5,"5: DEBIT BAND","b",A("aur total")]]],["demat",A("Agar sab")+.3,None,540,1070,.72,"₹2,40,000",A("DEBIT BAND"),None],["stamp",A("BECH NAHI"),None,"BECH NAHI PAOGE",540,1225,46,"r"],
["card",A("KYC, MOB"),A("Kyunki freeze")-.1,"🪪 KYC",540,790,700,110,c],["card",A("MOBILE aur"),A("Kyunki freeze")-.1,"📱 MOBILE",540,930,700,110,c],["card",A("EMAIL up"),A("Kyunki freeze")-.1,"📧 EMAIL",540,1070,700,110,c],["lab",A("Kyunki freeze"),None,"📩",540,930,200],["lab",A("NOTICE aayega"),None,"FREEZE SE PEHLE NOTICE",540,1030,46,"y"],["stamp",A("toh notice"),None,"PURANA NUMBER = NOTICE NAHI",540,1165,42,"r"],
["card",A("IN PERSON"),None,"🏢 IN-PERSON",293,880,440,130,c],["card",A("VIDEO ver"),None,"📱 VIDEO VERIFY",787,880,440,130,c],["stamp",A("dobara CH"),None,"ACCOUNT CHALU ✓",540,1090,72,"g"],
["cal",A("Dhyan rahe"),None,540,920,1,"JAN 2027","4"],["stamp",A("PROPOSAL hai"),None,"ABHI NIYAM NAHI",540,1175,60,"o"],
["follow",A("SAVE kar"),None]]
TURN=A("Check do"); Q=A("FREEZE ho"); RISERS=[A("Agar sab")-.1]
