from dsl import *
N=773; TITLE="Bill A ya Bill B?"
S=body(N,"""Do *BILL* dekho.| *BILL A* mein GST laga hai,| GSTIN bhi likha hai.| *BILL B* mein GST *NAHI* laga,| aur upar likha hai,| *COMPOSITION TAXABLE PERSON*.| Kaunsa *SAHI*?| *DONO SAHI* ho sakte hain.|
Kyunki restaurant *DO TARAH* ke hote hain.| *REGULAR* wale,| jo aapse *GST LETE* hain,| aur sarkar ko *DETE* hain.| Aur *COMPOSITION* wale,| jo khud *KAM TAX* bharte hain,| par aapse *GST NAHI LE* sakte.|
Toh *GADBAD* kab hai?| Jab *COMPOSITION* wala bhi| bill mein *GST JOD* de.| Ya GSTIN *CANCELLED* ho.|
Check *KAISE* karein?| GST ki *OFFICIAL WEBSITE*,| *SEARCH TAXPAYER*,| aur bill ka pandrah character wala number. >> aur bill ka *15 CHARACTER* wala number| Wahan *TAXPAYER TYPE* aur *STATUS*| dono dikhte hain.|
Gadbad mile, toh bill ki *PHOTO* rakho,| aur GST department mein| *SHIKAYAT* kar sakte ho.| Aapne *KABHI CHECK* kiya hai?| *COMMENT* karo.| Follow karo *TRADERS STATION*.""")
A=S.at; BODY0=caps(S)
BEATS,HEADS=beats(S,[("Do BILL","A YA B","EXAMPLE · 2 BILL","KAUNSA SAHI?","y"),("Kyunki rest","2 TARAH","RESTAURANT KE 2 TYPE","REGULAR / COMPOSITION","y"),("Toh GADBAD","GADBAD","DHYAAN SE DEKHO","GADBAD KAB?","r"),("Check KAISE","CHECK","STEP BY STEP","KAISE CHECK KAREIN","y"),("Gadbad mile","SHIKAYAT","GADBAD MILE TOH?","AAPKA HAQ","g"),("Aapne KABHI","COMMENT","SACH BATAO","KABHI CHECK KIYA?","y"),("Follow karo","FOLLOW","AGLE BILL PE CHECK KARO","LEARN & EARN","g")])
HK=hooks(N,{"C":"*GST WALA* bill,| ya *BINA GST* wala bill?| Aap *KYA CHUNOGE*?","F":"Bill pe *GSTIN* dekhte ho?| Toh aap top pachaas percent >> Toh aap *TOP 50%*| customers mein ho.| Ab *ASLI CHECK* seekho."})
HOOK={v:caps(s) for v,s in HK.items()}
HOOKH={"C":[("BILL A ya BILL B?",98,"y")],"F":[("AAP TOP 50% MEIN HO?",78,"g")]}
two=lambda a,b: [["bill",a,None,295,950,.80,0,[["gst",a+.4]]],["bill",b,None,785,950,.80,1,[["top",b+.4]]]]
HOOKE={"C":two(-0.6,-0.6)+[["lab",0.1,None,"A · GST WALA",295,1225,40,"y"],["lab",0.2,None,"B · BINA GST",785,1225,40,"g"]],
"F":[["bill",-0.6,None,330,970,.93,0,[["gstin",0.4]]],["num",HK["F"].at("Toh aap"),None,"TOP",800,860,100,"g"],["num",HK["F"].at("Toh aap")+.1,None,"50%",800,980,130,"g"],["stamp",HK["F"].at("Ab ASLI"),None,"ASLI CHECK 👇",800,1110,46,"r"]]}
c="rgba(255,255,255,.09)"; G="rgba(57,255,20,.20)"; Rr="rgba(255,59,31,.22)"
v={"st":"ACTIVE","tt":"COMPOSITION"}
BODYE=two(A("BILL A mein"),A("BILL B mein"))+[["lab",A("BILL A mein"),None,"BILL A",295,1225,46,"y"],["lab",A("BILL B mein"),None,"BILL B",785,1225,46,"g"],["stamp",A("DONO SAHI"),None,"DONO SAHI HO SAKTE HAIN ✓",540,950,52,"g"],
["num",0.1,A("BILL A mein")-.1,"🧾 🧾",540,1000,200,"w"],
["card",A("REGULAR wale"),None,"🏬 REGULAR",540,790,820,120,G],["lab",A("jo aapse"),None,"AAPSE GST LETE  →  SARKAR KO DETE",540,905,38,"w"],["card",A("Aur COMP"),None,"🍵 COMPOSITION",540,1030,820,120,"rgba(255,212,0,.2)"],["lab",A("jo khud"),None,"KHUD KAM TAX BHARTE",540,1145,38,"w"],["lab",A("par aapse"),None,"AAPSE GST NAHI LE SAKTE ✕",540,1210,40,"r"],
["bill",A("Toh GADBAD"),A("Ya GSTIN")-.1,330,970,.93,0,[["gst",A("bill mein GST")]]],["stamp",A("Jab COMP"),A("Ya GSTIN")-.1,"COMPOSITION",800,860,48,"b"],["num",A("bill mein GST"),A("Ya GSTIN")-.1,"+ GST",800,1000,100,"w"],["stamp",A("bill mein GST")+.5,A("Ya GSTIN")-.1,"GADBAD ✕",800,1110,64,"r"],["gst",A("Ya GSTIN"),None,{"res":0,"name":A("Ya GSTIN")-1,"status":A("CANCELLED ho")-.2},{"st":"CANCELLED","tt":""}],
["gst",A("Check KAISE"),None,{"type":A("aur bill ka"),"res":A("Wahan TAX")-.2,"name":A("Wahan TAX")-.1,"tt":A("TAXPAYER TYPE aur"),"status":A("STATUS dono")},v],
["lab",A("Gadbad mile"),None,"📸",293,920,170],["lab",A("Gadbad mile")+.1,None,"BILL KI PHOTO",293,1030,44,"y"],["lab",A("aur GST dep"),None,"📝",787,920,170],["lab",A("aur GST dep")+.1,None,"GST SHIKAYAT",787,1030,44,"y"],["stamp",A("SHIKAYAT kar"),None,"AAPKA HAQ HAI ✓",540,1160,58,"g"],
["num",A("Aapne KABHI"),None,"HAAN / NAHI",540,960,110,"w"],["lab",A("COMMENT karo"),None,"💬 COMMENT KARO",540,1120,60,"g"],
["follow",A("Follow karo"),None]]
TURN=A("Toh GADBAD"); Q=A("Gadbad mile"); RISERS=[A("Toh GADBAD")-.1]
