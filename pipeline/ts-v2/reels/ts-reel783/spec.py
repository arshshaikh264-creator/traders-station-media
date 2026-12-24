from dsl import *
N=783; TITLE="Demat: 2, 5, 7 saal"
S=body(N,"""Pehle *TIMELINE* samjho.| Maan lo aapne aaj ke baad| demat ko *CHHUA HI NAHI*.| *SEBI* ke proposal mein kya hoga?|
Do saal baad, >> *2 SAAL* baad| account *DORMANT*.| Abhi ye ek saal mein hota hai. >> Abhi ye *1 SAAL* mein hota hai|
Paanch saal baad, >> *5 SAAL* baad| *DEBIT FREEZE*.| Shares account mein *RAHENGE*,| par aap *BECH NAHI* paoge.| Ye tabhi, jab juda hua| *TRADING ACCOUNT* bhi active na ho.|
Saat saal baad, >> *7 SAAL* baad| agar account *KHAALI* hai,| aur koi *TRADING ACCOUNT* nahi juda,| toh account *CLOSE* ho sakta hai.| Har step se pehle| *NOTICE* aana chahiye.|
Toh aap *KYA KARO*?| *ISTEMAAL* karna hai,| toh *KYC UPDATE* rakho.| *NAHI* karna,| toh khud *BAND KARWA* do.|
Yaad rakhna, abhi ye *PROPOSAL* hai, niyam nahi.| SEBI ne chaar January tak >> SEBI ne *4 JANUARY* tak| *RAAY* maangi hai.|
Aapke paas *KITNE DEMAT* hain?| *COMMENT* karo.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Pehle TIME","TIMELINE","SEBI PROPOSAL","2 · 5 · 7 SAAL","y"),("Do saal","2 SAAL","2 SAAL BAAD","DORMANT","y"),("Paanch saal","5 SAAL","5 SAAL BAAD","DEBIT FREEZE","r"),("Saat saal","7 SAAL","7 SAAL BAAD","CLOSE?","r"),("Toh aap","KYA KARO","AAPKA FAISLA","AAP KYA KARO?","g"),("Yaad rakhna","PROPOSAL","ABHI NIYAM NAHI BANA","SIRF PROPOSAL","y"),("Aapke paas","COMMENT","SACH BATAO","KITNE DEMAT?","y"),("Follow karo","FOLLOW","AAJ HI CHECK KARO","LEARN & EARN","g")])
HK=hooks(N,{"C":"Purana demat account,| *CHALU RAKHNA*, ya *BAND KARNA*?| Aap *KYA CHUNOGE*?","F":"Apne *SAARE DEMAT* accounts yaad hain?| Toh aap top pachaas percent >> Toh aap *TOP 50%*| investors mein ho.| Ab ye bhi *JAANO*."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"C":[("CHALU ya BAND?",110,"y")],"F":[("AAP TOP 50% MEIN HO?",78,"g")]}
c="rgba(255,255,255,.09)"; G="rgba(57,255,20,.2)"; Rr="rgba(255,59,31,.22)"
HOOKE={"C":[["demat",-0.6,None,540,880,.86,"₹2,40,000",None,None],["card",HK["C"].at("CHALU"),None,"🔓 CHALU RAKHO",293,1130,440,130,G],["card",HK["C"].at("ya BAND"),None,"🔒 BAND KARO",787,1130,440,130,Rr]],
"F":[["demat",-0.6,HK["F"].at("Toh aap")-.35,540,930,1,"₹2,40,000",None,None],["num",HK["F"].at("Toh aap"),None,"TOP 50%",540,930,160,"g"],["stamp",HK["F"].at("Ab ye"),None,"2 · 5 · 7 SAAL ⏳",540,1110,68,"o"]]}
tl=lambda t0,k:["tline",t0,None,800,7,[[2,"2: DORMANT","y",A("Do saal")],[5,"5: FREEZE","b",A("Paanch saal")],[7,"7: CLOSE?","r",A("Saat saal")]][:k]]
BODYE=[["demat",0.1,None,540,960,1,"₹2,40,000",None,None],["stamp",A("CHHUA HI"),None,"KOI ACTIVITY NAHI 😴",540,1200,54,"o"],
tl(A("Do saal"),1),["num",A("account DOR"),None,"😴 DORMANT",540,1040,96,"y"],["lab",A("Abhi ye ek"),None,"ABHI KA NIYAM: 1 SAAL",540,1160,44,"w"],
tl(A("Paanch saal"),2),["demat",A("Paanch saal"),None,540,1060,.7,"₹2,40,000",A("DEBIT FREEZE"),None],["stamp",A("BECH NAHI"),A("Ye tabhi")-.1,"BECH NAHI PAOGE",540,1225,46,"r"],["lab",A("Ye tabhi"),None,"SIRF AGAR TRADING A/C BHI BAND",540,1238,36,"y"],
tl(A("Saat saal"),3),["demat",A("Saat saal"),A("Har step")-.1,540,1060,.7,"₹0",A("KHAALI hai"),A("CLOSE ho")],["lab",A("Har step"),None,"📩",540,1070,170],["lab",A("NOTICE aana"),None,"PEHLE NOTICE AANA CHAHIYE",540,1180,44,"y"],
["card",A("ISTEMAAL"),None,"✅ USE KARNA HAI?",540,790,860,120,G],["lab",A("toh KYC"),None,"KYC UPDATE RAKHO",540,910,52,"g"],["card",A("NAHI karna"),None,"❌ USE NAHI KARNA?",540,1050,860,120,Rr],["lab",A("toh khud"),None,"KHUD BAND KARWA DO",540,1170,52,"y"],
["cal",A("Yaad rakhna"),None,540,920,1,"JAN 2027","4"],["stamp",A("PROPOSAL hai"),None,"ABHI NIYAM NAHI",540,1175,60,"o"],
["num",A("Aapke paas"),None,"1 · 2 · 3+ ?",540,960,130,"w"],["lab",A("COMMENT karo"),None,"💬 COMMENT KARO",540,1120,60,"g"],
["follow",A("Follow karo"),None]]
TURN=A("Paanch saal"); Q=A("Toh aap"); RISERS=[A("Paanch saal")-.1]
