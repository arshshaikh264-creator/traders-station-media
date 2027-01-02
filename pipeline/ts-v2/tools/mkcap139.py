src=open('/home/user/traders_station/mkcap133.py').read(); i=src.index("WAR='"); exec(src[:i])
import re
T_='/home/user/traders_station/'
def go3(N,tags,caps,notes): go(N,tags,caps,notes)
go(139,T+'#TradersStation #ShareMarketHindi #LTP #LimitOrder #StockMarketIndia',{
'M':('Reference hook idea: 100 buyers came and the price did not move (main feed)','''100 khareedar aa gaye, phir bhi price nahi badha! 🥭

📌 Price bheed nahi, AAKHIRI SAUDA tay karta hai
📌 100 log ₹90 bolein, sauda na ho = price wahin ka wahin
📌 Ek aadmi ₹110 de de = price ₹110

Share mein bhi yahi hota hai. Screen par jo LTP dikhta hai, wo bas aakhiri saude ka price hai.

Jis share mein khareedar kam hon, wahan limit order lagao.

Tum kaun sa order lagate ho, market ya limit? Neeche comment karo 👇'''+EX+'LTP kya hota hai, share ka price kaise badhta hai, limit order Hindi, share market basics'),
'A':('Hook: who sets the price of a share, the company? (Trial)','''Yaar, tumhe lagta hai share ka price company tay karti hai? 🤔

📌 Galat. Aakhiri sauda jis bhaav par hua, wahi price
📌 Ek aam ki kahani: ₹100 se ₹110, phir seedha ₹90

Limit order kyon zaroori hai, ab samajh aayega.

Market ya limit? Neeche comment karo 👇'''+EX+'share price kaun tay karta hai, LTP meaning Hindi, market order vs limit order'),
'B':('Hook: the screen said 100, Ravi got 104 (Trial)','''Screen par ₹100. Ravi ko mila ₹104 mein. Ye ₹4 gaye kahan? 📱

📌 ₹100 = aakhiri sauda, jo ho chuka
📌 Abhi bechne waala kya maang raha hai, wo alag bhaav hai
📌 Dono ke beech ka farak = spread

Agla order lagane se pehle ye reel save kar lo 🔖'''+EX+'bid ask spread Hindi, market order nuksaan, limit order kaise lagaye')},
'''# Reel 139: share ka price kaun tay karta hai (aam ki kahani)

Idea: https://www.instagram.com/reel/Dhsa5i9Oc6M/ (idea only, never its creator, title or captions). Our own drawings and our own 3D models; B is a made-up story.
Facts checked on 3 January 2027. Source: general market rule (the last traded price is the price of the last completed trade; a market order is filled at the best price on the other side), as explained by NSE and SEBI investor education. Evergreen.
''')
go(140,T+'#TradersStation #HomeLoan #RBI #Insurance #PersonalFinanceIndia',{
'M':('Reference hook idea: the bank forces insurance with a loan, from 1 January you can say no (main feed)','''Home loan ke saath bank zabardasti insurance de raha hai? 🏦

1 January 2027 se RBI ke niyam saaf hain:

1️⃣ Loan ke saath doosra product zabardasti nahi jod sakte
2️⃣ Insurance sach mein zaroori ho, toh doosri company se bhi le sakte ho
3️⃣ Aapki saaf HAAN ke bina kuchh nahi bik sakta
4️⃣ Galat bechna saabit hua, toh poora paisa waapas

Bank na maane? Pehle bank ko likhit shikayat, 30 din mein jawaab na mile toh RBI ka portal (cms.rbi.org.in).

Insurance bura nahi hai. Bas faisla aapka ho.

Tumhare saath aisa hua hai? Neeche comment karo 👇'''+EX+'home loan insurance zaroori hai kya, RBI new rules January 2027, loan ke saath insurance, bank mis selling'),
'A':('Hook: no insurance, no loan, said the bank (Trial)','''Yaar, loan lene gaye aur bank bola: insurance nahi toh loan nahi? 😡

Ab ye baat RBI ke niyam ke khilaaf hai.

📌 Zabardasti jodna band
📌 Saaf haan zaroori
📌 Galat becha toh poora paisa waapas

Jiska loan chal raha hai, use ye bhej do 🙏

Tumhare saath aisa hua hai? Neeche comment karo 👇'''+EX+'loan insurance compulsory, RBI rule 2027, bank complaint kaise kare'),
'B':('Hook: a loan of 30 lakh, the paper said 31.2 lakh (Trial)','''Loan ₹30 lakh ka. Kaagaz par likha tha ₹31.2 lakh! 😳

Farak ka ₹1.2 lakh insurance ka tha, jo maanga hi nahi tha. 20 saal mein 8.5% par ye qareeb ₹2.5 lakh ban jaata hai.

Sign se pehle 3 sawaal zaroor poochho. Reel save kar lo 🔖'''+EX+'home loan hidden charges, loan agreement check, credit life insurance Hindi')},
'''# Reel 140: loan ke saath zabardasti insurance, ab mana kar sakte ho

Idea: https://www.instagram.com/reel/DhsksEAAlNX/ (idea only, never its creator, title or captions). Our own drawings and our own 3D models; B is a made-up story (Pooja).
Facts checked on 3 January 2027. Sources: rbi.org.in notification 13485, moneylife.in, businesstoday.in, upstox.com and taxguru.in on the RBI directions that start on 1 January 2027 (no compulsory bundling, explicit consent, full refund when mis-selling is established). 30 days: the RBI ombudsman rule. Sum checked: 1.2 lakh rupees at 8.5% over 20 years is 2.499 lakh rupees in EMIs. Best in January 2027.
''')
