import re
BCUT=0.0
HOOK=dict(M=["[curious] YES Bank ab","acquire hone wala hai,","[shocked] aisa market mein","nazar aa raha hai!"],
 A=["[shocked] CEO ne ek shabd bola,","aur share kareeb","das pratishat uchhal gaya! >> 10% uchhal gaya!","[whispers] Woh shabd tha,","open."],
 B=["[shocked] Badi khabar aayi,","aur share bhaag gaya!","[serious] Khareedne se pehle","ye teen cheezein >> ye 3 cheezein","dekh lo."],
 C=["[curious] Chaubees dashamlav nau nau pratishat. >> 24.99%.","[whispers] Poore pachees >> Poore 25","kyun nahi liye?"])
HV=dict(M=[dict(h1="YES BANK AB",h2="ACQUIRE HOGA?",c="y",clip="racq"),dict(at="aisa market",h1="MARKET MEIN",h2="YE BAAT HAI",c="r",clip="ybdeal")],
 A=[dict(h1="CEO KA EK SHABD",h2="SHARE +10%",c="g",clip="rprice"),dict(at="Woh shabd",h1="WOH SHABD?",h2="OPEN",c="y",clip="ybopen")],
 B=[dict(h1="BADI KHABAR AAYI",h2="SHARE BHAAGA!",c="g",clip="rprice"),dict(at="Khareedne",h1="KHAREEDNE SE PEHLE",h2="3 CHECK",c="y",clip="yb3")],
 C=[dict(h1="JAPAN KA HISSA",h2="24.99%",c="y",clip="yb2499"),dict(at="Poore",h1="POORE 25%",h2="KYUN NAHI?",c="r",clip="rring")])
BODY=["[curious] Baat kya hai?","Guruvaar ko","YES Bank ka share","kareeb das pratishat >> kareeb 10%","upar gaya.","Wajah? Japan ke","bade bank group SMFG ke","CEO ka ek bayaan.","Unhone kaha,","hissa badhane ke liye","hum open hain.","[serious] Bas itna hi!","Open hona alag hai,","deal hona alag.","Abhi na daam tay hai,","na tareekh.","[curious] Unke paas abhi","kitna hissa hai?","Kareeb pachees pratishat, >> Kareeb 25%,","sabse bade shareholder.","[shocked] Par aage ka raasta","aasaan nahi!","Zyada hissa lene ke liye","RBI ki manzoori chahiye.","Aur pachees pratishat chhoote hi, >> Aur 25% chhoote hi,","baaki shareholders ko","open offer dena padta hai.","[relieved] Seekh?","Headline par nahi,","exchange par aaye","company ke bayaan par","bharosa karo.","[excited] Ye reel us dost ko bhejo,","jo khabar dekhte hi","share khareed leta hai!","Aur follow kar lo."]
SEC=[dict(at="Baat kya",tag="24 DECEMBER",h1="EK DIN MEIN",h2="KAREEB +10%",c="g",clip="rprice"),
 dict(at="Wajah",tag="WAJAH",h1="JAPAN KE CEO BOLE",h2="HUM OPEN HAIN",c="y",clip="ybopen"),
 dict(at="Bas itna",tag="SACH",h1="OPEN HONA ALAG",h2="DEAL ALAG",c="r",clip="rneq"),
 dict(at="Unke paas",tag="HISSA",h1="ABHI KITNA HAI?",h2="KAREEB 25%",c="g",clip="rring"),
 dict(at="Par aage",tag="RAASTA",h1="AAGE KA RAASTA",h2="AASAAN NAHI",c="r",clip="rdoor"),
 dict(at="Zyada hissa",tag="NIYAM",h1="AAGE BADHNE KE LIYE",h2="2 SHART",c="y",card="list",d=dict(head="Zyada hissa chahiye?",items=[["RBI KI MANZOORI","g","RBI ki"],["OPEN OFFER","y","open offer dena"]],note="25% chhoote hi open offer: SEBI ka niyam")),
 dict(at="Seekh",tag="SEEKH",h1="HEADLINE NAHI",h2="BAYAAN DEKHO",c="g",clip="yb3"),
 dict(at="Ye reel us",tag="FOLLOW",h1="DOST KO BHEJO",h2="FOLLOW KARO",c="g",card="follow")]
BODY_B=["[serious] Pehli cheez,","shabd dekho.","Open hain,","soch rahe hain,","baat chal rahi hai.","Ye sab iraada hai,","deal nahi.","[curious] Doosri cheez,","source dekho.","Khabar sootron se hai,","ya company ne khud","exchange ko bataya hai?","NSE aur BSE ki website par","announcement muft mein","dikh jaata hai.","[serious] Teesri cheez,","manzoori.","Daam tay hua?","Tareekh tay hui?","RBI ya SEBI ki","manzoori mili?","[shocked] Agar jawab na hai,","toh abhi sirf khabar hai!","[whispers] Aur khabar ki tezi","utni hi jaldi","thandi bhi pad sakti hai.","[curious] Misaal? YES Bank.","CEO ne sirf open kaha,","aur share ek din mein","kareeb das pratishat >> kareeb 10%","upar gaya.","[excited] Save kar lo,","agli badi headline par","kaam aayega!"]
SEC_B=[dict(at="Pehli cheez",tag="CHECK 1",h1="SHABD DEKHO",h2="IRAADA YA DEAL?",c="y",clip="rneq"),
 dict(at="Doosri",tag="CHECK 2",h1="KHABAR KISNE DI?",h2="SOURCE DEKHO",c="g",clip="ybsrc"),
 dict(at="NSE aur",tag="KAHAN DEKHEIN",h1="MUFT MEIN DEKHO",h2="NSE / BSE",c="y",clip="ybnse"),
 dict(at="Teesri",tag="CHECK 3",h1="KYA TAY HUA?",h2="MANZOORI",c="g",card="list",d=dict(head="Ye 3 sawaal poocho:",items=[["DAAM TAY HUA?","w","Daam tay"],["TAREEKH TAY HUI?","y","Tareekh"],["RBI / SEBI MANZOORI?","g","RBI ya"]])),
 dict(at="Agar jawab",tag="SACH",h1="JAWAB NA HAI?",h2="SIRF KHABAR HAI",c="r",clip="ybdeal"),
 dict(at="Aur khabar",tag="DHYAAN RAHE",h1="KHABAR KI TEZI",h2="THANDI BHI HOTI",c="r",clip="rglass"),
 dict(at="Misaal",tag="MISAAL",h1="YES BANK",h2="KAREEB +10%",c="g",clip="rprice"),
 dict(at="Save kar lo",tag="FOLLOW",h1="SAVE KAR LO",h2="KAAM AAYEGA",c="g",card="follow")]
BODY_C=["[curious] Japan ke SMBC ke paas","YES Bank ka itna hi","hissa hai.","Pachees se zara sa kam. >> 25% se zara sa kam.","Iske peeche","ek niyam samjho.","[serious] SEBI ka niyam kehta hai,","kisi listed company mein","pachees pratishat ya zyada >> 25% ya zyada","hissa hote hi,","open offer dena padta hai.","[curious] Open offer matlab?","Baaki shareholders se","kam se kam","chhabbees pratishat share >> 26% share","aur khareedne ki peshkash.","Maan lo company ke","sau share hain. >> 100 share hain.","Aapne pachees liye, >> Aapne 25 liye,","toh chhabbees aur ke liye >> toh 26 aur ke liye","offer dena hoga.","[shocked] Fayda kiska?","Chhote niveshak ka!","Maalik badal raha ho,","toh use bhi","bechne ka mauka milta hai.","[whispers] Par zaroori nahi","ki saare share bik jaayein.","[serious] Aur bank ho,","toh RBI ki manzoori","alag se chahiye.","[excited] Open offer pehle suna tha?","Comment mein batao,","aur follow kar lo!"]
SEC_C=[dict(at="Japan ke",tag="HISSA",h1="YES BANK MEIN",h2="25% SE ZARA KAM",c="g",clip="rring"),
 dict(at="SEBI ka",tag="NIYAM",h1="25% YA ZYADA?",h2="OPEN OFFER",c="y",clip="rdoor"),
 dict(at="Open offer matlab",tag="MATLAB",h1="KAM SE KAM 26% AUR",h2="KHAREEDNE KA OFFER",c="y",card="list",d=dict(head="Open offer kya hai?",items=[["BAAKI SHAREHOLDERS SE","w","Baaki"],["KAM SE KAM 26% SHARE","y","kam se kam"],["KHAREEDNE KI PESHKASH","g","aur khareedne"]])),
 dict(at="Maan lo",tag="MISAAL",h1="100 SHARE KI COMPANY",h2="25 LIYE, 26 KA OFFER",c="g",card="list",d=dict(head="100 share ki company:",items=[["AAPNE LIYE: 25","g","Aapne"],["OFFER DO: 26 AUR","y","toh chhabbees"]])),
 dict(at="Fayda",tag="FAYDA",h1="CHHOTE NIVESHAK KO",h2="BECHNE KA MAUKA",c="g",clip="ybmauka"),
 dict(at="Par zaroori",tag="DHYAAN RAHE",h1="SAARE SHARE BIKEIN",h2="ZAROORI NAHI",c="r",clip="rglass"),
 dict(at="Aur bank ho",tag="BANK",h1="BANK KE LIYE",h2="RBI KI MANZOORI",c="y",clip="uprbi"),
 dict(at="Open offer pehle",tag="FOLLOW",h1="PEHLE SUNA THA?",h2="COMMENT KARO",c="g",card="follow")]
_f={'hook'+k:v for k,v in HOOK.items()}; _f.update(body=BODY,bodyB=BODY_B,bodyC=BODY_C)
TTS={k:' '.join(l.split(' >> ')[0] for l in v) for k,v in _f.items()}
_s=lambda L:[re.sub(r'\[[a-z]+\] ?','',l) for l in L]
BODY,BODY_B,BODY_C=map(_s,(BODY,BODY_B,BODY_C)); HOOK={k:_s(v) for k,v in HOOK.items()}
BK=dict(B=('bodyB',BODY_B,SEC_B),C=('bodyC',BODY_C,SEC_C))
