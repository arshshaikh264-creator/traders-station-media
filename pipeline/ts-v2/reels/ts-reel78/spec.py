from dsl import *
N=78; TITLE="Purana demat freeze?"
S=body(N,"""*ABHI* ka niyam samjho.| Baarah mahine tak demat mein >> *12 MAHINE* tak demat mein| koi activity *NAHI*,| toh account *DORMANT* ho jaata hai.| *SEBI* ka proposal hai,| ise chaubees mahine kar do. >> ise *24 MAHINE* kar do|
Par *ASLI BAAT* ye hai.| Dormant hone ke baad bhi| teen saal kuch nahi kiya, >> *3 SAAL* kuch nahi kiya| yaani total paanch saal, >> yaani total *5 SAAL*| toh account se *DEBIT BAND*.| Shares *PADE RAHENGE*,| par aap apne hi shares| *BECH NAHI* paoge.|
Aur account *KHAALI* hai,| saat saal se band pada hai? >> *7 SAAL* se band pada hai?| Toh wo *CLOSE* bhi ho sakta hai.|
Freeze ke baad *CHALU* karne ke liye,| *IN PERSON* ya *VIDEO* verification| karwana padega.|
Ab *ACHHI KHABAR*.| Juda hua *TRADING ACCOUNT* active hai,| toh ye *FREEZE NAHI* lagega.|
Aur haan, abhi ye sirf *PROPOSAL* hai.| SEBI ne chaar January tak >> SEBI ne *4 JANUARY* tak| logon ki *RAAY* maangi hai.|
Apna purana account *AAJ HI* check karo.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("ABHI ka","DORMANT","ACCOUNT KAB SOTA HAI?","DORMANT KAB?","y"),("Par ASLI","ASLI BAAT","SEBI PROPOSAL","5 SAAL BAAD?","r"),("Aur account KH","7 SAAL","ZERO BALANCE","7 SAAL BAAD?","r"),("Freeze ke baad","WAPAS CHALU","FREEZE KE BAAD","WAPAS CHALU?","y"),("Ab ACHHI","ACHHI KHABAR","GHABRAO MAT","ACHHI KHABAR","g"),("Aur haan","PROPOSAL","ABHI NIYAM NAHI BANA","SIRF PROPOSAL","y"),("Apna purana","FOLLOW","AAJ HI CHECK KARO","LEARN & EARN","g")])
HK=hooks(N,{"M":"*ZYADA LOG* nahi jaante,| ki purana *DEMAT ACCOUNT*| *FREEZE* ho sakta hai.| *KYUNKI* SEBI ek naya niyam| laane ki *TAIYAARI* mein hai.","A":"Aapko bhi lagta hai na,| ki purana *DEMAT ACCOUNT*| yun hi *CHHOD DENA* theek nahi?| *SAHI* socha.","D":"Purane demat account ko lekar| *GHABRANE* ki zaroorat *NAHI* hai.| Bas ye *PROPOSAL* samajh lo."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"M":[("PURANA DEMAT FREEZE?",80,"y")],"A":[("AAPNE SAHI SOCHA",92,"g")],"D":[("GHABRAO MAT",120,"g")]}
HOOKE={"M":[["demat",-0.6,None,540,920,1,"₹2,40,000",0.7,None],["stamp",HK["M"].at("KYUNKI"),None,"SEBI KA PROPOSAL",540,1180,56,"o"],["lab",0.3,HK["M"].at("KYUNKI")-.2,"❄️ FREEZE HO SAKTA HAI",540,1190,48,"b"]],
"A":[["demat",-0.6,None,540,920,1,"₹2,40,000",None,None],["stamp",HK["A"].at("SAHI socha"),None,"SAHI SOCHA ✓",540,1180,64,"g"]],
"D":[["demat",-0.6,None,540,920,1,"₹2,40,000",None,None],["stamp",HK["D"].at("Bas ye"),None,"ABHI SIRF PROPOSAL",540,1180,56,"o"]]}
c="rgba(255,255,255,.09)"
BODYE=[["lab",A("Baarah mah"),None,"ABHI KA NIYAM",540,745,36,"w"],["num",A("Baarah mah")+.1,None,"12 MONTHS",540,865,110,"y"],["lab",A("DORMANT ho"),None,"😴 KOI ACTIVITY NAHI = DORMANT",540,935,36,"w"],["lab",A("SEBI ka"),None,"SEBI KA PROPOSAL",540,1040,36,"b"],["xl",A("ise chaubees"),None,150,828,930,"r"],["num",A("ise chaubees"),None,"24 MONTHS",540,1165,124,"g"],
["tline",A("Par ASLI"),None,800,7,[[2,"2: DORMANT","y",A("Dormant hone")],[5,"5: DEBIT BAND","b",A("teen saal")]]],["demat",A("Dormant hone"),None,540,1070,.72,"₹2,40,000",A("DEBIT BAND"),None],["stamp",A("BECH NAHI"),None,"APNE HI SHARES BECH NAHI PAOGE",540,1225,40,"r"],
["demat",A("Aur account KH"),None,540,930,1,"₹0",A("saat saal"),A("CLOSE bhi")],["stamp",A("CLOSE bhi"),None,"NOTICE KE BAAD CLOSE",540,1185,56,"r"],
["lab",A("Freeze ke baad"),None,"❄️ → 🔓",540,840,120,"w"],["card",A("IN PERSON"),None,"🏢 IN-PERSON",293,1000,440,130,c],["card",A("VIDEO ver"),None,"📱 VIDEO VERIFY",787,1000,440,130,c],["stamp",A("karwana"),None,"VERIFICATION ZAROORI",540,1165,54,"g"],
["card",A("Juda hua"),None,"🔗 TRADING ACCOUNT ACTIVE",540,850,860,130,"rgba(57,255,20,.2)"],["stamp",A("toh ye FREEZE"),None,"FREEZE NAHI ✓",540,1060,88,"g"],
["cal",A("Aur haan"),None,540,920,1,"JAN 2027","4"],["stamp",A("PROPOSAL hai. SEBI"),None,"ABHI NIYAM NAHI",540,1175,60,"o"],
["follow",A("Apna purana"),None]]
TURN=A("Par ASLI"); Q=A("Ab ACHHI"); RISERS=[A("Par ASLI")-.1]
