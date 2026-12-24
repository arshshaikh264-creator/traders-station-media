from dsl import *
N=77; TITLE="Restaurant GST bill check"
S=body(N,"""Bill pe ek *GSTIN* likha hota hai,| pandrah character ka number. >> *15 CHARACTER* ka number| Bas use *NOTE* karo.|
Ab *GST* ki *OFFICIAL WEBSITE* kholo,| aur *SEARCH TAXPAYER* mein| wo *NUMBER* daalo.| *TURANT* dikhega.| Number *ASLI* hai ya nahi,| business ka *NAAM* kya hai,| aur status, *ACTIVE* ya *CANCELLED*.|
Ab *ASLI TWIST*.| *TAXPAYER TYPE* dekho.| Agar wahan likha hai *COMPOSITION*,| toh wo dukaan aapse| GST *LE HI NAHI* sakti.|
Composition wale *CHHOTE BUSINESS*,| khud *KAM TAX* bharte hain.| Unhe bill pe GST *ALAG SE LAGANA*| allowed *NAHI* hai.| Aur unke bill pe likha hona chahiye,| *COMPOSITION TAXABLE PERSON*.|
Phir bhi *GST LAGAYA* hai,| ya number *CANCELLED* hai?| Toh bill ki *PHOTO* rakho,| aur GST department mein| *SHIKAYAT* kar sakte ho.|
Agle bill pe *ZAROOR CHECK* karna.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Bill pe ek","GSTIN","STEP 1","GSTIN DHOONDHO","y"),("Ab GST","WEBSITE","STEP 2","WEBSITE PE DAALO","y"),("Ab ASLI","ASLI TWIST","STEP 3","ASLI TWIST","r"),("Composition wale","COMPOSITION","CHHOTE BUSINESS KE LIYE","COMPOSITION","y"),("Phir bhi","SHIKAYAT","GADBAD MILE TOH?","AAPKA HAQ","g"),("Agle bill","FOLLOW","AGLE BILL PE CHECK KARO","LEARN & EARN","g")])
HK=hooks(N,{"M":"*ZYADA LOG* nahi jaante,| ki *HAR RESTAURANT*| bill pe GST *NAHI LAGA SAKTA*.| *KYUNKI* kuch dukaanein| GST *LE HI NAHI* sakti.","A":"Aapko bhi *SHAK* hota hai na,| ki restaurant ke bill ka| GST *SAHI* hai ya nahi?| *SAHI* socha.","D":"Bill pe GST dekhkar,| *CHUP CHAAP PAY* karna| zaroori *NAHI* hai.| Pehle *EK NUMBER* check karo."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"M":[("BILL PE GST DIYA?",92,"y")],"A":[("AAPNE SAHI SOCHA",92,"g")],"D":[("PEHLE CHECK KARO",92,"y")]}
HOOKE={"M":[["bill",-0.6,None,330,970,.93,0,[["gst",0.5]]],["num",0.2,None,"₹29",800,900,150,"r"],["lab",0.4,None,"GST LAGA",800,970,44,"w"],["stamp",1.2,None,"SAHI YA GALAT?",805,1075,46,"g"]],
"A":[["bill",-0.6,None,540,970,.93,0,[["gst",HK["A"].at("GST SAHI")]]],["stamp",HK["A"].at("SAHI socha"),None,"SAHI SOCHA ✓",540,1130,64,"g"]],
"D":[["bill",-0.6,None,540,970,.93,0,[["gst",0.5],["gstin",HK["D"].at("Pehle EK")]]],["stamp",HK["D"].at("NAHI hai"),HK["D"].at("Pehle EK")-.2,"RUKO ✋",540,1090,90,"r"]]}
v={"st":"ACTIVE","tt":"COMPOSITION"}
BODYE=[["bill",0.1,None,540,970,.95,0,[["gstin",A("GSTIN likha")]]],["stamp",A("pandrah char"),None,"15 CHARACTER",840,880,50,"g"],
["gst",A("Ab GST"),None,{"type":A("SEARCH TAXP"),"res":A("TURANT"),"name":A("business ka NAAM"),"status":A("aur status")},v],["mark",A("Number ASLI"),A("aur status"),1,700,877,56],
["gst",A("Ab ASLI"),None,{"res":A("Ab ASLI"),"name":A("Ab ASLI")-1,"status":A("Ab ASLI")-1,"tt":A("TAXPAYER TYPE"),"mark":A("COMPOSITION,")},v],["stamp",A("GST LE HI"),None,"GST LE HI NAHI SAKTI ✕",540,1010,58,"r"],
["bill",A("Composition wale"),A("Aur unke")-.1,540,970,.95,0,[["gst",A("ALAG SE")]]],["stamp",A("khud KAM"),A("Unhe bill")-.1,"KHUD KAM TAX BHARTE HAIN",540,820,46,"g"],["stamp",A("NAHI hai. Aur"),A("Aur unke")-.1,"NOT ALLOWED ✕",540,1110,80,"r"],["bill",A("Aur unke"),None,540,970,.95,1,[["top",A("COMPOSITION TAXABLE")]]],
["card",A("Phir bhi"),A("Toh bill")-.1,"🧾 COMPOSITION + GST LAGAYA",540,850,860,120,"rgba(255,59,31,.22)"],["card",A("ya number"),A("Toh bill")-.1,"🚫 GSTIN CANCELLED",540,1010,860,120,"rgba(255,59,31,.22)"],["lab",A("Toh bill"),None,"📸",293,920,170],["lab",A("Toh bill")+.1,None,"BILL KI PHOTO",293,1030,44,"y"],["lab",A("aur GST dep"),None,"📝",787,920,170],["lab",A("aur GST dep")+.1,None,"GST SHIKAYAT",787,1030,44,"y"],["stamp",A("SHIKAYAT kar"),None,"AAPKA HAQ HAI ✓",540,1160,58,"g"],
["follow",A("Agle bill"),None]]
TURN=A("Ab ASLI"); Q=A("Phir bhi"); RISERS=[A("Ab ASLI")-.1]
