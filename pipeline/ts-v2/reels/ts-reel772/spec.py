from dsl import *
N=772; TITLE="GST bill: 3 step check"
S=body(N,"""Step ek, bill uthao. >> *STEP 1*, bill uthao| Maan lo khaana hua| paanch sau assi rupaye ka. >> *₹580* ka| Upar se CGST dhaai percent, >> Upar se *CGST 2.5%*,| SGST dhaai percent, >> *SGST 2.5%*,| yaani untees rupaye GST. >> yaani *₹29 GST*| Total, chheh sau nau. >> Total *₹609*| Ab isi bill pe *GSTIN* dhoondho,| pandrah character ka number. >> *15 CHARACTER* ka number|
Step do, >> *STEP 2*| GST ki *OFFICIAL WEBSITE* pe| *SEARCH TAXPAYER* kholo,| aur *NUMBER* daalo.| *NAAM* match karta hai?| Status *ACTIVE* hai?|
Step teen, sabse zaroori. >> *STEP 3*, sabse zaroori| *TAXPAYER TYPE* dekho.| *REGULAR* likha hai, toh GST lena theek hai.| *COMPOSITION* likha hai,| toh wo aapse| GST *LE HI NAHI* sakte.| Yaani wo untees rupaye >> Yaani wo *₹29*| lagne hi *NAHI CHAHIYE* the.|
Number hi *NA MILE*, ya *CANCELLED* ho?| Toh bill ki *PHOTO* rakho,| aur GST department mein| *SHIKAYAT* kar sakte ho.|
*SAVE* kar lo,| agle *DINNER* pe kaam aayega.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Step ek","STEP 1","STEP 1 · EXAMPLE","BILL UTHAO","y"),("Step do","STEP 2","STEP 2","NUMBER DAALO","y"),("Step teen","STEP 3","STEP 3 · SABSE ZAROORI","TAXPAYER TYPE","r"),("Yaani wo unt","HISAAB","COMPOSITION HAI TOH","₹29 KYUN DIYE?","r"),("Number hi","SHIKAYAT","GADBAD MILE TOH?","AAPKA HAQ","g"),("SAVE kar","FOLLOW","3 STEP YAAD RAKHO","LEARN & EARN","g")])
HK=hooks(N,{"B":"Agar aap *HAR WEEKEND*| bahar *KHAATE* ho,| toh ye reel *AAPKE LIYE* hai.","E":"Restaurant ka *GST BILL* check karne ka| sabse *SIMPLE* tareeka,| bas teen step. >> bas *3 STEP*"})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"B":[("BAHAR KHAATE HO?",96,"y")],"E":[("BAS 3 STEP",120,"g")]}
c="rgba(255,255,255,.09)"
HOOKE={"B":[["lab",0.05,None,"🍛 🍕 ☕",540,880,150],["num",0.6,None,"HAR WEEKEND BAHAR?",540,1000,64,"w"],["stamp",HK["B"].at("toh ye"),None,"BILL KA GST CHECK KIYA?",540,1140,52,"r"]],
"E":[["card",0.1,None,"🧾 1. GSTIN DHOONDHO",540,800,800,120,c],["card",HK["E"].at("sabse"),None,"🔎 2. WEBSITE PE DAALO",540,960,800,120,c],["card",HK["E"].at("bas teen"),None,"✅ 3. TAXPAYER TYPE",540,1120,800,120,"rgba(57,255,20,.20)"]]}
BODYE=[["bill",0.1,None,540,970,.95,0,[["total",A("Total, ch")],["gst",A("Upar se")],["gstin",A("Ab isi")]]],["stamp",A("yaani unt"),A("Ab isi")-.1,"₹29 GST",855,1030,60,"r"],["stamp",A("pandrah char"),None,"15 CHARACTER",840,880,50,"g"],
["gst",A("Step do"),None,{"type":A("aur NUMBER"),"res":A("NAAM match")-.3,"name":A("NAAM match"),"status":A("Status AC")},{"st":"ACTIVE","tt":""}],
["gst",A("Step teen"),A("REGULAR likha")-.1,{"res":0,"name":A("Step teen")-1,"status":A("Step teen")-1,"tt":A("TAXPAYER TYPE")},{"st":"ACTIVE","tt":"? ? ?"}],["card",A("REGULAR likha"),None,"✅ REGULAR",540,820,860,150,"rgba(57,255,20,.22)"],["lab",A("toh GST lena"),None,"GST LENA THEEK HAI",540,945,44,"g"],["card",A("COMPOSITION likha"),None,"🚫 COMPOSITION",540,1050,860,150,"rgba(255,59,31,.25)"],["lab",A("GST LE HI"),None,"GST LE HI NAHI SAKTE",540,1175,44,"r"],
["num",A("Yaani wo unt"),None,"₹29",540,1010,260,"r"],["xl",A("NAHI CHAHIYE"),None,300,920,780,"y"],["lab",A("NAHI CHAHIYE"),None,"LAGNE HI NAHI CHAHIYE THE",540,1130,46,"w"],
["lab",A("Number hi"),A("Toh bill")-.1,"❌ NUMBER NA MILE",540,860,56,"w"],["lab",A("ya CANC"),A("Toh bill")-.1,"🚫 YA CANCELLED HO",540,980,56,"w"],["lab",A("Toh bill"),None,"📸",293,920,170],["lab",A("Toh bill")+.1,None,"BILL KI PHOTO",293,1030,44,"y"],["lab",A("aur GST dep"),None,"📝",787,920,170],["lab",A("aur GST dep")+.1,None,"GST SHIKAYAT",787,1030,44,"y"],["stamp",A("SHIKAYAT kar"),None,"AAPKA HAQ HAI ✓",540,1160,58,"g"],
["follow",A("SAVE kar"),None]]
TURN=A("Step teen"); Q=A("Number hi"); RISERS=[A("Step teen")-.1]
