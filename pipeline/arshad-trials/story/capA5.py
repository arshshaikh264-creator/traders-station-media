F='\n\n➕ Follow @arshad_76__\n\n'
C={
125:{'M':"""Gold ka 50 saal ka chart dekha? 😮

📌 1980 ka top $850: wahi bhaav dobara aane mein 28 saal
📌 2011 ka top $1,920: wapsi mein kareeb 9 saal
📌 January 2026 ka top $5,586: saal khatam hote hote 36% neeche

Iska matlab ye nahi ki agle 10 saal pakka zero return. India mein rupaya bhi girta hai, isliye yahan gold ka hisaab alag nikalta hai.

Tumne gold kis bhaav par liya? Neeche comment karo 👇""",
'A':"""Gold kabhi nahi girta? 50 saal mein 3 baar gira hai 📉

📌 1980 ke baad 70% neeche, wapsi mein 28 saal
📌 2011 ke baad 45% neeche, wapsi mein kareeb 9 saal
📌 2026 ke top se 36% neeche (31 December tak)

Par India mein rupaya bhi girta hai: 1980 mein 10 gram ₹1,330, aur 2000 mein ₹4,400.

Tumne gold kis bhaav par liya? Neeche comment karo 👇""",
'B':"""Gold 36% gira, toh sasta ho gaya? Pehle ye hisaab dekho 🧮

📌 ₹100 girkar ₹64 hue
📌 ₹64 se wapas ₹100 tak = 55% chadhna padega
📌 Pichhli baar 9 saal lage, usse pehle 28 saal

Shaadi ke liye lena hai toh taareekh dekho. Kamaane ke liye lena hai toh poochho: kitne saal ruk sakte ho?

Us dost ko bhejo jo bolta hai gold kabhi nahi girta.""",
'C':"""Daadi ke 10 gram ke kangan: 1980 mein ₹1,330, aaj kareeb ₹1,26,000 ✨

📌 Yaani kareeb 95 guna
📌 Par 46 saal mein baanto toh saal ka kareeb 10%
📌 Jaadu gold ka nahi, samay ka tha

Lene se pehle tay karo: pehenna hai ya kamaana? Dono ka hisaab alag hai.

Gold lene se pehle save kar lo 🔖""",
'foot':'Bhaav 1 January 2027 ke aas paas ke. Pehle jo hua, aage wahi ho, zaroori nahi. Education only.','tag':'#gold #goldprice #goldinvestment #sona #personalfinance #investing'},
126:{'M':"""Bull run kahan khatam hoga? Ek tool iska andaaza deta hai: Fibonacci extension 📐

Gold par 50 saal ka test:
✅ 1980 ke top aur low se nikla level $1,813. 2011 ka top $1,920 ke paas
❌ Agla level kareeb $4,700. Gold $5,500 ke paar chala gaya

Yaani ye andaaza hai, deewar nahi. Level par sirf dhyaan do, aankh band karke bharosa nahi.

Tum Fibonacci lagate ho? Neeche comment karo: haan ya nahi 👇""",
'A':"""Ek line ne gold ka top lagbhag sahi bataya. Agli baar wahi line toot gayi 😬

📌 Retracement: bhaav kahan tak GIR sakta hai
📌 Extension: bhaav kahan tak CHADH sakta hai
📌 2 khaas level: 2.6 aur 4.2

Level aaye toh bhi top mat maan lo. Pehle candle dekho: bhaav ruka ya nahi?

Tum Fibonacci lagate ho? Neeche comment karo 👇""",
'B':"""Covid mein Nifty gira, aur usi girawat ne aage ke top ka andaaza de diya? 📊

📌 Level 15,470: Feb 2021 mein Nifty paas hi ruka, phir 8% gira
📌 Level 20,390: Sep 2023 mein phir paas ruka
📌 Par 18,600 wala bada top kisi level par nahi tha, aur wahan se Nifty 18% gira

Tool jagah dikhata hai, guarantee nahi deta. Stop loss phir bhi chahiye.

Har jagah line kheenchne wale dost ko bhejo 😄""",
'C':"""Highway ka board batata hai shehar kitni door hai. Gaadi apne aap nahi rukti 🛣️

📌 Chart ka level bhi bas ek board hai
📌 Gold ek baar level ke paas ruka, ek baar seedha nikal gaya
📌 Board dekho, par haath steering par rakho: stop loss

Agla level kheenchne se pehle ye reel save kar lo 🔖""",
'foot':'Ye sirf padhai ke liye hai. Level par entry ki salah nahi. Education only.','tag':'#fibonacci #technicalanalysis #nifty #gold #trading #stockmarketindia'}}
import os
for n,d in C.items():
    for v in 'MABC':
        p=f"/home/user/arshad/r{n}{'c' if v=='C' else ''}/captions"; os.makedirs(p,exist_ok=True)
        open(f"{p}/{v}.txt",'w').write(d[v]+F+d['foot']+'\n\n'+d['tag']+'\n')
print('captions ok')
