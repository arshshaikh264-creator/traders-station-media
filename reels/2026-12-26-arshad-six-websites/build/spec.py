import re
BCUT=0.0
def bar(v,top,l1,c,l2=''): return dict(v=v,top=top,l1=l1,c=c,l2=l2)
BODY=["[curious] Pehli, UDGAM.","Purane bank account ka","bhoola hua paisa yahan dhoondho.","[surprised] Aise bahattar hazaar crore se zyada >> Aise ₹72,000 crore se zyada","rupaye pade hain!","[serious] Doosri, Bima Bharosa.","Purani insurance policy ka","paisa yahan dekho.","Teesri, MITRA.","Bhoole hue mutual fund","yahan milenge.","Chauthi, IEPF.","Purane share aur dividend","yahan dhoondho.","Paanchvi, EPFO.","Purani company ka PF","yahan check karo.","[whispers] Aur chhathi sabse alag hai.","[serious] Sanchar Saathi.","Dekho, tumhare naam par","kitne SIM chal rahe hain.","[relieved] In sab par","dekhna bilkul free hai.","[serious] Kisi agent ko,","OTP ya paisa mat dena.","[excited] Video save karo,","aur follow karo."]
SEC=[dict(at="Pehli, UDGAM",tag="WEBSITE 1",h1="PURANA BANK PAISA",h2="UDGAM",c="g",clip="udgam",foot="udgam.rbi.org.in"),
 dict(at="Aise bahattar",tag="WEBSITE 1",h1="BHOOLA HUA PAISA",h2="₹72,000 CRORE+",c="y",clip="safe",foot="RBI ke DEA Fund mein, January 2026"),
 dict(at="Doosri, Bima",tag="WEBSITE 2",h1="INSURANCE KA PAISA",h2="BIMA BHAROSA",c="g",clip="bima",foot="bimabharosa.irdai.gov.in"),
 dict(at="Teesri, MITRA",tag="WEBSITE 3",h1="PURANE MUTUAL FUND",h2="MITRA",c="y",clip="mitra",foot="mfcentral.com par MITRA"),
 dict(at="Chauthi, IEPF",tag="WEBSITE 4",h1="SHARE AUR DIVIDEND",h2="IEPF",c="g",clip="magn",foot="iepf.gov.in"),
 dict(at="Paanchvi, EPFO",tag="WEBSITE 5",h1="PURANI COMPANY KA PF",h2="EPFO",c="y",clip="passbook",foot="epfindia.gov.in"),
 dict(at="Aur chhathi",tag="WEBSITE 6",h1="TUMHARE NAAM PAR",h2="KITNE SIM?",c="r",clip="sim",foot="sancharsaathi.gov.in"),
 dict(at="In sab",tag="FREE HAI",h1="DEKHNA",h2="BILKUL FREE",c="g",clip="laptop6"),
 dict(at="Kisi agent",tag="SAVDHAAN",h1="AGENT KO",h2="PAISA MAT DO",c="r",clip="otplock"),
 dict(at="Video save",tag="SAVE KARO",h1="SAVE KARO",h2="AUR FOLLOW KARO",c="g",card="follow")]
HOOK=dict(M=["[serious] Ek minute!","Agar maine tumhe ye chhe websites >> Agar maine tumhe ye 6 websites","nahi batayi,","[shocked] toh tum apna bahut bada","nuksaan karwa loge,","[curious] ya bahut bada fayda","chhod doge."],
 A=["[whispers] Tumhare naam par,","kahin paisa pada ho sakta hai...","[curious] aur tumhe pata hi nahi."],
 B=["[curious] Kya har mahine,","tumhare account se,","[whispers] chupchaap paisa","kat raha hai?"],
 C=["[curious] Papa ya dada ji ka","purana bank account...","[serious] uska paisa kahan gaya?"])
HV=dict(M=[dict(h1="YE 6 WEBSITES",h2="ABHI DEKHO",c="g",clip="laptop6"),dict(at="toh tum",h1="BADA NUKSAAN",h2="YA BADA FAYDA?",c="r",clip="magn")],
 A=[dict(h1="TUMHARE NAAM PAR",h2="PAISA PADA HAI?",c="y",clip="magn"),dict(at="aur tumhe",h1="6 WEBSITES PAR",h2="CHECK KARO",c="g",clip="laptop6")],
 B=[dict(h1="HAR MAHINE",h2="PAISA KAT RAHA?",c="r",clip="autopay")],
 C=[dict(h1="PAPA, DADA JI KA",h2="PURANA ACCOUNT",c="y",clip="passbook"),dict(at="uska paisa",h1="PAISA",h2="KAHAN GAYA?",c="r",clip="safe")])
BODY_B=["Ise kehte hain,","UPI autopay.","Maan lo, tumne kabhi","ek free trial liya.","Phir app delete kar di.","[shocked] Par paisa katna,","band nahi hua!","[serious] Maan lo teen subscription hain, >> Maan lo 3 subscription hain,","do sau rupaye waale. >> ₹200 waale.","Mahine ke chhe sau rupaye. >> Mahine ke ₹600.","[surprised] Saal ke saat hazaar do sau! >> Saal ke ₹7,200!","[relieved] Band karna aasaan hai.","Apna UPI app kholo.","Autopay ya mandates par jao.","Jo nahi chahiye,","use cancel karo.","[serious] Do baatein yaad rakho. >> 2 baatein yaad rakho.","App delete karne se,","autopay band nahi hota.","Aur card par bhi,","autopay laga ho sakta hai.","Toh bank ki app mein bhi dekho.","[curious] Tumhare kitne autopay nikle?","[excited] Comment karo,","aur follow karo."]
SEC_B=[dict(at="Ise kehte",tag="KYA HAI",h1="ISE KEHTE HAIN",h2="UPI AUTOPAY",c="y",clip="npci"),
 dict(at="Maan lo, tumne",tag="KAISE HUA",h1="FREE TRIAL LIYA",h2="APP DELETE KI",c="y",clip="autopay"),
 dict(at="Par paisa",tag="KAISE HUA",h1="PAISA KATNA",h2="BAND NAHI HUA",c="r",clip="magn"),
 dict(at="Maan lo teen",tag="HISAAB",h1="₹200 x 3",h2="SUBSCRIPTION",c="y",card="bars",d=dict(a=bar(600,"₹600","1 mahina","y"),b=bar(7200,"₹7,200","1 saal","r"),t2="Saal ke"),foot="Example: ₹200 x 3 x 12"),
 dict(at="Band karna",tag="BAND KARO",h1="BAND KARNA",h2="AASAAN HAI",c="g",clip="process"),
 dict(at="Do baatein",tag="YAAD RAKHO 1",h1="APP DELETE SE",h2="BAND NAHI HOTA",c="r",clip="autopay"),
 dict(at="Aur card",tag="YAAD RAKHO 2",h1="CARD KA AUTOPAY",h2="BHI DEKHO",c="y",clip="cards"),
 dict(at="Tumhare kitne",tag="COMMENT KARO",h1="KITNE AUTOPAY?",h2="COMMENT KARO",c="g",card="follow")]
BODY_C=["Das saal tak account use na ho, >> 10 saal tak account use na ho,","toh paisa RBI ke","ek fund mein chala jaata hai.","[relieved] Par ghabrao mat.","Wo paisa ab bhi,","aapke parivaar ka hai.","[curious] Wapas kaise milega?","Step ek, UDGAM website par >> Step 1, UDGAM website par","naam se dhoondho.","Is par tees bank hain. >> Is par 30 bank hain.","[serious] Yaad rakho,","UDGAM sirf dhoondhta hai.","Paisa bank hi deta hai.","Step do, us bank ki branch jao. >> Step 2, us bank ki branch jao.","Step teen, KYC aur >> Step 3, KYC aur","purani passbook le jao.","Account holder nahi rahe,","toh death certificate bhi lagega.","[surprised] Aur ab ek account mein,","chaar nominee rakh sakte ho! >> 4 nominee rakh sakte ho!","[whispers] Agar koi bole,","fees do, main paisa nikalwa dunga...","[serious] toh mana kar do.","[excited] Ye video ghar ke bado ko bhejo,","aur follow karo."]
SEC_C=[dict(at="Das saal",tag="KAHAN GAYA",h1="10 SAAL BAND?",h2="RBI KE FUND MEIN",c="y",clip="safe",foot="DEA Fund: Depositor Education and Awareness"),
 dict(at="Par ghabrao",tag="GHABRAO MAT",h1="PAISA AB BHI",h2="PARIVAAR KA HAI",c="g",clip="safe"),
 dict(at="Step ek",tag="STEP 1",h1="NAAM SE DHOONDHO",h2="UDGAM PAR",c="g",clip="udgam",foot="udgam.rbi.org.in"),
 dict(at="Yaad rakho",tag="YAAD RAKHO",h1="SIRF DHOONDHTA HAI",h2="PAISA BANK DEGA",c="y",clip="magn"),
 dict(at="Step do",tag="STEP 2 AUR 3",h1="BANK KI BRANCH",h2="KYC + PASSBOOK",c="g",clip="passbook"),
 dict(at="Account holder",tag="PAPERS",h1="ACCOUNT HOLDER",h2="NAHI RAHE?",c="y",card="list",d=dict(head="Saath le jao:",items=[["KYC + PASSBOOK","g","Account holder"],["DEATH CERTIFICATE","y","death"]]),foot="Bank aur papers bhi maang sakta hai"),
 dict(at="Aur ab ek",tag="NOMINEE",h1="EK ACCOUNT MEIN",h2="4 NOMINEE",c="g",clip="safe"),
 dict(at="Agar koi",tag="SAVDHAAN",h1="FEES MAANGE TOH",h2="MANA KAR DO",c="r",clip="otplock"),
 dict(at="Ye video",tag="SHARE KARO",h1="GHAR KE BADO KO",h2="BHEJO AUR FOLLOW",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
