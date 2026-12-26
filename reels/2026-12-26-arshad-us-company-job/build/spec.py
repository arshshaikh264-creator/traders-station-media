import re
BCUT=0.0
def bar(v,top,l1,c,l2=''): return dict(v=v,top=top,l1=l1,c=c,l2=l2)
BODY=["[curious] Baat kya hai?","Trump ne ek review ka order diya hai.","Jo American companies office wale kaam","doosre desh bhejti hain, unki jaanch hogi.","IT, engineering, accounting,","sab isme aa sakte hain.","[serious] India ke liye ye badi baat hai.","Yahan videshi companies ke","do hazaar se zyada GCC hain, >> 2,000 se zyada GCC hain,","yaani unke apne office.","Inme teis lakh se zyada log >> Inme 23 lakh se zyada log","kaam karte hain.","[relieved] Par ghabrao mat.","Abhi na koi ban hai, na naya tax.","Sirf review hai.","Report aane mein","lagbhag teen mahine lagenge. >> lagbhag 3 mahine lagenge.","[curious] Toh tab tak kya karein?","Ek, chhe mahine ka kharcha >> 1, 6 mahine ka kharcha","alag rakho.","Do, naya bada loan soch kar lo. >> 2, naya bada loan soch kar lo.","Teen, apni skill aur resume >> 3, apni skill aur resume","update rakho.","[whispers] Aur golden period?","[excited] Kuch log maante hain,","companies India mein","aur bhi kaam badhayengi.","[serious] Par ye sirf andaaza hai,","guarantee nahi.","[excited] American company wale","dost ko ye video bhejo,","aur follow karo."]
SEC=[dict(at="Baat kya",tag="KHABAR",h1="BAAT KYA HAI?",h2="US MEIN REVIEW",c="y",clip="itoday",foot="24 December 2026"),
 dict(at="Jo American",tag="KHABAR",h1="OFFICE WALE KAAM",h2="KI JAANCH HOGI",c="r",clip="btoday"),
 dict(at="IT, engineering",tag="KIS PAR ASAR",h1="IT, ENGINEERING",h2="ACCOUNTING",c="y",clip="meeting"),
 dict(at="India ke",tag="INDIA",h1="INDIA KE LIYE",h2="BADI BAAT",c="r",clip="iexp"),
 dict(at="Yahan videshi",tag="INDIA",h1="2,000+ GCC",h2="23 LAKH+ LOG",c="g",clip="gccmap",foot="Nasscom-Zinnov report, FY26"),
 dict(at="Par ghabrao",tag="GHABRAO MAT",h1="ABHI NA BAN",h2="NA NAYA TAX",c="g",clip="umbrella",foot="Report lagbhag March 2027 tak"),
 dict(at="Toh tab",tag="3 KAAM",h1="TAB TAK",h2="KYA KAREIN?",c="y",clip="office"),
 dict(at="Ek, chhe",tag="KAAM 1",h1="6 MAHINE KA",h2="KHARCHA ALAG",c="g",clip="safe"),
 dict(at="Do, naya",tag="KAAM 2",h1="NAYA BADA LOAN",h2="SOCH KAR LO",c="r",clip="calc"),
 dict(at="Teen, apni",tag="KAAM 3",h1="SKILL AUR RESUME",h2="UPDATE RAKHO",c="g",clip="resume"),
 dict(at="Aur golden",tag="GOLDEN PERIOD?",h1="GOLDEN PERIOD?",h2="SIRF ANDAAZA",c="y",clip="tower",foot="Guarantee nahi"),
 dict(at="American company wale",tag="SHARE KARO",h1="US COMPANY WALE",h2="DOST KO BHEJO",c="g",card="follow")]
HOOK=dict(M=["[serious] Please, agle do saal >> Please, agle 2 saal","kharcha mat karo,","agar kisi American company","mein job karte ho.","[curious] Par uske baad...","[excited] tumhara golden period","start hai."],
 A=["[curious] Tumhari salary,","kisi American company se","aati hai?","[serious] Toh ye khabar,","tumhare liye hai."],
 B=["India mein ek industry hai,","atthanve billion dollar ki. >> $98 billion ki.","[whispers] Par zyadatar log,","iska naam bhi nahi jaante."],
 C=["[serious] Socho,","kal se salary band.","[curious] Kitne mahine","chala paoge?"])
HV=dict(M=[dict(h1="AGLE 2 SAAL",h2="KHARCHA MAT KARO",c="r",clip="brief"),dict(at="agar kisi",h1="AMERICAN COMPANY",h2="MEIN JOB HAI?",c="y",clip="logos"),dict(at="Par uske",h1="USKE BAAD",h2="GOLDEN PERIOD?",c="g",clip="tower")],
 A=[dict(h1="SALARY AMERICAN",h2="COMPANY SE?",c="y",clip="salphone"),dict(at="Toh ye",h1="YE KHABAR",h2="AAPKE LIYE HAI",c="r",clip="itoday")],
 B=[dict(h1="INDIA KI INDUSTRY",h2="$98 BILLION",c="g",clip="tower"),dict(at="Par zyadatar",h1="ZYADATAR LOG",h2="NAAM NAHI JAANTE",c="y",clip="office")],
 C=[dict(h1="KAL SE",h2="SALARY BAND?",c="r",clip="salphone"),dict(at="Kitne mahine",h1="KITNE MAHINE",h2="CHALA PAOGE?",c="y",clip="cal6")])
BODY_B=["Naam hai, GCC.","Global Capability Centre.","[curious] Ye hota kya hai?","Maan lo, New York ka ek bank hai.","Wo Bengaluru mein","apna office kholta hai.","Log uske apne employee hote hain,","aur kaam bhi uska apna.","Coding, accounts, design,","sab yahin se.","[surprised] Aur ye chhota kaam nahi hai.","India mein ikkees sau se zyada GCC hain, >> India mein 2,100 se zyada GCC hain,","aur teis lakh se zyada log. >> aur 23 lakh se zyada log.","Do hazaar chaubees mein kamaai thi, >> 2024 mein kamaai thi,","lagbhag painsath billion dollar. >> lagbhag $65 billion.","[excited] Ab hai, atthanve billion! >> Ab hai, $98 billion!","Sabse zyada office Bengaluru mein,","phir Delhi NCR mein.","[serious] Par ab America mein,","iski jaanch shuru hui hai.","Faisla kya hoga,","abhi koi nahi jaanta.","[curious] Is field mein job chahiye?","Toh company ki apni website par,","careers page dekho.","[whispers] Aur job ke liye koi paisa maange,","[serious] toh samajh lo, wo scam hai.","[excited] Video save karo,","aur follow karo."]
SEC_B=[dict(at="Naam hai",tag="NAAM",h1="ISKA NAAM HAI",h2="GCC",c="g",clip="tower",foot="Global Capability Centre"),
 dict(at="Ye hota",tag="GCC KYA HAI",h1="GCC HOTA",h2="KYA HAI?",c="y",clip="logos"),
 dict(at="Wo Bengaluru",tag="GCC KYA HAI",h1="COMPANY KA APNA",h2="OFFICE INDIA MEIN",c="g",clip="office"),
 dict(at="Coding, accounts",tag="GCC KYA HAI",h1="CODING, ACCOUNTS",h2="SAB YAHIN SE",c="y",clip="coder"),
 dict(at="Aur ye",tag="KITNA BADA",h1="2,100+ GCC",h2="23 LAKH+ LOG",c="g",clip="gccmap",foot="Nasscom-Zinnov report, FY26"),
 dict(at="Do hazaar chaubees",tag="KAMAAI",h1="2 SAAL MEIN",h2="ITNI BADHI",c="g",card="bars",d=dict(a=bar(64.6,"$65 BILLION","FY 2024","y"),b=bar(98.4,"$98 BILLION","FY 2026","g"),t2="Ab hai"),foot="Nasscom-Zinnov report"),
 dict(at="Sabse zyada",tag="KAHAN HAI",h1="SABSE ZYADA",h2="BENGALURU MEIN",c="y",clip="gccmap",foot="Nasscom-Zinnov report, FY26"),
 dict(at="Par ab",tag="NAYI KHABAR",h1="AMERICA MEIN",h2="JAANCH SHURU",c="r",clip="iexp",foot="Abhi koi ban ya naya tax nahi"),
 dict(at="Is field",tag="JOB CHAHIYE?",h1="COMPANY KI WEBSITE",h2="CAREERS PAGE",c="g",clip="meeting"),
 dict(at="Aur job",tag="SAVDHAAN",h1="JOB KE LIYE PAISA?",h2="WO SCAM HAI",c="r",clip="resume"),
 dict(at="Video save",tag="SAVE KARO",h1="SAVE KARO",h2="AUR FOLLOW KARO",c="g",card="follow")]
BODY_C=["Formula simple hai.","Jama paisa,","divide by mahine ka kharcha.","Example dekho.","Kharcha hai chaalis hazaar, >> Kharcha hai ₹40,000,","aur bank mein hain assi hazaar. >> aur bank mein hain ₹80,000.","[shocked] Toh sirf do mahine! >> Toh sirf 2 mahine!","[serious] Kam se kam,","chhe mahine ka kharcha rakho. >> 6 mahine ka kharcha rakho.","Yaani, do lakh chaalis hazaar. >> Yaani, ₹2.4 lakh.","[relieved] Ek saath nahi karna hai.","Har mahine aath hazaar alag karo, >> Har mahine ₹8,000 alag karo,","toh bees mahine mein ho jayega. >> toh 20 mahine mein ho jayega.","[curious] Ye paisa kahan rakhein?","Savings account ya FD mein.","Share market mein nahi.","[serious] Aur do galti mat karna. >> Aur 2 galti mat karna.","Ek, sirf company ke >> 1, sirf company ke","health insurance par rehna.","[whispers] Job gayi,","toh wo bhi ja sakta hai.","Do, job jaate hi, >> 2, job jaate hi,","saara PF nikaal lena.","[curious] Aapka number kitna aaya?","[excited] Comment mein batao,","aur follow karo."]
SEC_C=[dict(at="Formula simple",tag="FORMULA",h1="FORMULA SIMPLE",h2="APNA NUMBER",c="g",card="list",d=dict(head="Kitne mahine chalega?",items=[["JAMA PAISA","g","Jama paisa"],["÷ MAHINE KA KHARCHA","y","divide by"]])),
 dict(at="Example dekho",tag="EXAMPLE",h1="₹80,000 JAMA",h2="₹40,000 KHARCHA",c="y",clip="calc"),
 dict(at="Toh sirf",tag="EXAMPLE",h1="SIRF",h2="2 MAHINE",c="r",card="bars",d=dict(a=bar(2,"2 MAHINE","Abhi","r"),b=bar(6,"6 MAHINE","Kam se kam","g"),t2="chhe mahine")),
 dict(at="Yaani, do",tag="TARGET",h1="TARGET HAI",h2="₹2.4 LAKH",c="g",clip="cal6",foot="₹40,000 x 6 mahine"),
 dict(at="Har mahine",tag="KAISE KAREIN",h1="HAR MAHINE ₹8,000",h2="20 MAHINE MEIN",c="g",card="num",d=dict(v=8000,dp=0,pre="₹",unit="HAR MAHINE",sub="₹80,000 hai, ₹1.6 lakh aur chahiye",note="₹1.6 lakh ÷ ₹8,000 = 20 mahine",c="g")),
 dict(at="Ye paisa",tag="KAHAN RAKHEIN",h1="SAVINGS YA FD",h2="SHARE MEIN NAHI",c="y",clip="safe"),
 dict(at="Aur do",tag="GALTI 1",h1="SIRF COMPANY KA",h2="HEALTH INSURANCE",c="r",clip="umbrella"),
 dict(at="Do, job",tag="GALTI 2",h1="JOB JAATE HI",h2="SAARA PF MAT LO",c="r",clip="brief"),
 dict(at="Aapka number",tag="COMMENT KARO",h1="AAPKA NUMBER",h2="COMMENT KARO",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
