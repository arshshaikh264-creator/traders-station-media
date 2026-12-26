BCUT=7.12
BODY=["UK, Sweden, Netherlands aur New Zealand","jaise kai desh, apne logon ko bol rahe hain,","thoda cash ghar par rakho.","Ye sab ho raha hai,","badhte cyber attacks ke beech.","India mein bhi, December mein,","chhe bankon ne >> 6 banks ne","cyber se jude incidents bataye.","Kotak bank ki services,","lagbhag unnees ghante band rahi. >> lagbhag 19 ghante band rahi.","Aur Indian Bank ki net banking,","chauthe din bhi atki hui thi.","Ab socho.","Aksar poori family ke account,","ek hi bank mein hote hain.","Agar wahi bank down ho gaya,","toh poori family ka paisa,","ek saath ruk jaayega.","Aur kisi emergency mein,","aap phas sakte ho.","Upar se, hum UPI par","bahut depend hain.","India mein roz,","lagbhag bayaasi crore UPI payments hote hain. >> lagbhag 82 crore UPI payments hote hain.","Toh kya karein?","Pehla kaam.","Do se teen alag bankon mein, >> 2 se 3 alag banks mein,","account rakho.","Doosra kaam.","Thoda cash ghar par rakho,","sirf kuch din ke kharche jitna.","Par ghabrao mat.","RBI ne India mein,","aisi koi salah nahi di hai.","Aur poora paisa nikaalne ki,","koi zaroorat nahi.","Bas taiyaar raho.","Video save karo,","family group mein bhejo,","aur follow karo."]
SEC=[dict(at="UK, Sweden",tag="DUNIYA",h1="KAI DESH BOL RAHE",h2="CASH GHAR PAR",c="g",clip="maps",warp=[[0,.0],[.15,.25],[.76,.72],[1.0,1.0],[1.4,1.25],[2.0,1.72],[2.35,2.2],[2.9,2.6]]),
 dict(at="Ye sab ho",tag="CYBER ATTACK",h1="ISKE PEECHE HAIN",h2="CYBER ATTACKS",c="r",clip="hack2"),
 dict(at="India mein bhi",tag="INDIA",h1="DECEMBER 2026 MEIN",h2="6 BANKS",c="y",card="banks",imgs=["kotak","bom","indian","psb","boi","csb"]),
 dict(at="Kotak bank",tag="KOTAK",h1="KOTAK BANK",h2="19 GHANTE BAND",c="r",clip="kotak"),
 dict(at="Aur Indian Bank",tag="INDIAN BANK",h1="NET BANKING BAND",h2="CHAUTHA DIN",c="r",clip="indian",foot="Baad mein services wapas shuru ho gayi"),
 dict(at="Ab socho",tag="FAMILY",h1="AKSAR POORI FAMILY",h2="EK HI BANK",c="y",clip="tree"),
 dict(at="Agar wahi bank",tag="RISK",h1="BANK DOWN HUA TOH",h2="SAB RUK GAYA",c="r",clip="stop"),
 dict(at="Aur kisi emergency",tag="EMERGENCY",h1="ZAROORAT KE WAQT",h2="PAYMENT FAILED",c="r",clip="emerg"),
 dict(at="Upar se",tag="UPI",h1="CHAI SE KIRAYE TAK",h2="SAB KUCH UPI",c="g",clip="upi"),
 dict(at="India mein roz",tag="UPI",h1="INDIA MEIN ROZ",h2="82 CRORE UPI",c="g",card="upi"),
 dict(at="Toh kya karein",tag="KAAM 1",h1="PEHLA KAAM",h2="2-3 ALAG BANK",c="g",clip="three"),
 dict(at="Doosra kaam",tag="KAAM 2",h1="DOOSRA KAAM",h2="THODA CASH",c="y",clip="safe"),
 dict(at="Par ghabrao",tag="DHYAAN RAKHO",h1="PANIC NAHI KARNA",h2="GHABRAO MAT",c="g",card="rbi"),
 dict(at="Bas taiyaar",tag="SAVE KARO",h1="BAS TAIYAAR RAHO",h2="SAVE AUR FOLLOW",c="g",card="follow")]
HOOK=dict(M=["UK, Sweden, Netherlands aur New Zealand","samet kai countries,","apne citizens ko bol rahi hain,","ki ghar par cash rakho.","Aur Australia ne toh,","apni kai government online services,","chaar January tak band kar di hain. >> 4 January tak band kar di hain."],
 A=["Agar aapka bank,","kal unnees ghante ke liye band ho jaaye, >> kal 19 ghante ke liye band ho jaaye,","toh aap kya karoge?"],
 B=["Duniya digital ho rahi hai,","par kai desh bol rahe hain,","cash wapas ghar par rakho.","Aisa kyun?"],
 C=["Sweden, har adult ko","ek hazaar kronor cash, >> 1,000 kronor cash,","ghar par rakhne ki salah de raha hai.","Iski wajah, kam log jaante hain."],
 D=["Poori family ka paisa,","ek hi bank mein rakha hai?","Toh ek minute ruko,","ye baat dhyaan se suno."],
 E=["Agar aap chai se lekar kiraye tak,","sab kuch UPI se pay karte ho,","toh ye video aapke liye hai."],
 F=["Sirf UPI,","ya thoda cash bhi?","Emergency mein,","kaun kaam aayega?"])
HV=dict(M=[dict(h1="KAI DESH BOL RAHE",h2="CASH GHAR PAR RAKHO",c="g",clip="maps",warp=[[0,.27],[.66,.72],[.95,1.0],[1.6,1.25],[2.2,1.72],[2.55,2.2],[3.1,2.6]]),dict(at="ki ghar par",h1="KAI DESH BOL RAHE",h2="CASH GHAR PAR RAKHO",c="g",clip="cash"),dict(at="Aur Australia",h1="AUSTRALIA MEIN",h2="ONLINE SERVICES BAND",c="r",clip="ausn"),dict(at="chaar January",h1="AUSTRALIA MEIN",h2="4 JANUARY TAK BAND",c="r",clip="ausm")],
 A=[dict(h1="AAPKA BANK KAL",h2="19 GHANTE BAND?",c="r",clip="emerg")],B=[dict(h1="DIGITAL DUNIYA MEIN",h2="CASH WAPAS KYUN?",c="y",clip="safe")],
 C=[dict(h1="SWEDEN KI SALAH",h2="1,000 KRONOR CASH",c="y",clip="cash")],D=[dict(h1="POORI FAMILY",h2="EK HI BANK MEIN?",c="r",clip="family")],
 E=[dict(h1="CHAI SE KIRAYE TAK",h2="SAB KUCH UPI SE?",c="g",clip="upi")],F=[dict(h1="EMERGENCY MEIN",h2="UPI YA CASH?",c="y",card="versus")])
