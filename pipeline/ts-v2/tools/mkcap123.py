import os
B='/home/user/traders_station/'
FMT='''Format: M, A, B, C over 3 DIFFERENT bodies (A = M's body with a new hook). Voice: AI Awaaz "New Voice" (the user's clone), with emotion, default speed. Look: M animated cartoon like our covers, with emotion effects; A and B the older plain look; C cinematic film clips. Instagram AI label: ON for every version.
Music: creators' own songs with the voice removed, a different one for each version.
Sound effects from the house library. Covers: own cartoon drawings, one per version. C film clips: Pexels (free licence), ids in pipeline/arshad-trials/story/clips_used.json.
'''
def go(n,F,C,N):
    O=B+f'final{n}/'; os.makedirs(O,exist_ok=True)
    for v,(h,c) in C.items(): open(O+f'caption_{v}.txt','w').write(c+F+'\n'); N+=f'\n## {v} · {h}\n{c}{F}\n'
    open(O+'post_captions.md','w').write(N)
T='\n\nFollow @traders_station____ for more.\nEducation only. Not financial advice.\n\n'
go(123,T+'#TradersStation #Nifty #Gann #StockMarketIndia #TradingHindi',{
'M':('Reference hook idea: mark 5 January on your chart, three Gann signals together (main feed)','''5 January chart par mark kar lo! Par kya Gann ki ye date sach mein chalti hai? 📅

Daava kya hai:
1️⃣ Gann ki seasonal date
2️⃣ Nifty ka record high 26,373 pichhle saal 5 January ko bana
3️⃣ 8 October ke low (22,179) se kareeb 90 din

Humne 2017 se 2026 tak ki 10 January dekhi:
📌 Mahine ka high ya low 5-6 January ke session mein sirf 1 baar bana (2026)
📌 Date ye nahi batati ki market oopar jaayega ya neeche

Ye sirf 10 saal ka chhota sample hai, aage ka anumaan nahi.

Tum date dekhte ho ya chart? Neeche comment karo 👇

Keywords: 5 January Gann date, Gann time cycle, Nifty January record, Nifty 10 saal data'''),
'A':('Hook: opened 10 years of Nifty, the date worked once (Trial)','''10 saal ka Nifty khola, ye date sirf 1 baar chali 😮

Gann ki 5 January ko lekar bahut baatein ho rahi hain. Humne 2017 se 2026 tak ki har January dekhi.

📌 Mahine ka high ya low 5-6 January ko: 10 mein se 1 baar
📌 Wo saal: 2026

Sirf 10 saal ka data hai, ise guarantee mat samajhna. Stop loss pehle, date baad mein.

Date ya chart? Neeche comment karo 👇

Keywords: Gann 5 January test, Nifty backtest Hindi, Gann theory sach ya jhooth'''),
'B':('Hook: the 5 January trick worked 4 times in 10 (Trial)','''5 January wali trick 10 mein se sirf 4 baar chali 🪙

Trick: 5 aur 6 January ke session ka high-low mark karo. Jis taraf range toote, market usi taraf jaayega.

Humara test (Nifty daily data, range tootne ke 20 trading din baad ka close):
✅ 2017, 2019, 2021, 2026
❌ 2018, 2020, 2022, 2023, 2024, 2025
📌 2021: +5%
📌 2022: oopar toota, phir 4% neeche

Sirf 10 saal ka chhota sample hai. Agli baar koi pakki date bataye, toh poocho: pichhle 10 saal mein kitni baar?

Ye reel us dost ko bhejo jo date dekhkar trade leta hai 📲

Keywords: 5 January range breakout, Gann trick Nifty, Nifty backtest 10 years'''),
'C':('Cinematic: new phone, same phone everywhere (Trial)','''Naya phone liya aur har haath mein wahi phone dikhne laga? 📱

Chart par bhi dimaag yahi khel khelta hai. Jo date sahi nikli wo yaad, jo galat nikli wo bhool gaye.

Ilaaj: ek diary 📓
1️⃣ Kya socha tha
2️⃣ Kya hua
10 baar likho, sach khud dikh jaayega.

Save kar lo aur apna record mark karo ✍️

Keywords: trading psychology Hindi, confirmation bias, trading journal kaise banaye, Gann date'''),
},'# Reel 123 · the 5 January Gann date, tested\n\nPost before 5 January 2027. Our own test on Nifty daily closes, highs and lows, 2017 to 2026 (10 samples only, not a forecast). M and A use the same body, keep a gap between them.\n\nReference: https://www.instagram.com/reel/DhpG2UZzZNn/\n\nSources: our own count on Yahoo Finance Nifty daily data (2017 to 2026); 52-week low 22,179.90 on 8 Oct 2026, record high 26,373.20 on 5 Jan 2026. No proper back-test of Gann dates was found.\n\nMusic: M the reference reel own track (voice removed); A, B, C other tracks by the same creators, a different one each.\n')
go(124,T+'#TradersStation #CyberFraud #MuleAccount #BankAccount #1930',{
'M':('Reference hook idea: gave your bank account on rent? Police case (main feed)','''Apna bank account kisi ko rent par diya? Ye seedha police case ban sakta hai 🚨

Ise kehte hain mule account: thagi ka paisa tumhare account se ghumaya jaata hai.

📌 Bengaluru ke ek student ne dost ko account aur SIM diya. Khabron ke mutabik kareeb ₹7 crore ghoom gaye.
📌 Sarkar aise 27 lakh se zyada account pakad chuki hai.

Kabhi mat do: account, ATM card, SIM, OTP
Agar de diya hai: aaj hi bank ko batao aur 1930 par call karo (cybercrime.gov.in)

Tumhein kabhi aisa offer aaya? Neeche comment karo 👇

Keywords: mule account kya hai, bank account rent, 1930 cyber helpline, cyber fraud account'''),
'A':('Hook: ₹7 crore through a student’s account (Trial)','''₹7 crore! Ek student ke bank account se ghoom gaye 😨

Usne bas dost ki madad ki thi: account aur SIM de diya. Mahino baad bank ka phone aaya (khabron ke mutabik, Bengaluru).

📌 Ghar baithe job, scholarship ya commission ke naam par account maangte hain
📌 Account, ATM card aur SIM kisi ko mat do
📌 De diya hai? Bank ko batao aur 1930 par call karo

Aisa offer aaya hai? Neeche comment karo 👇

Keywords: student mule account, ₹7 crore cyber fraud Bengaluru, bank account SIM fraud'''),
'B':('Hook: bro, give me your account (Trial)','''"Bhai, tera account de de, commission milega" ... RUKO ✋

Thag ke 3 bahane:
1️⃣ Ghar baithe job, salary ke liye naya account kholo
2️⃣ Scholarship aayegi, bas ATM card de do
3️⃣ Company ka payment tumhare account mein aayega

Ek sawaal poocho: inka apna account kahan hai?

Bank tumhara account rok sakta hai, aur tumhari apni salary bhi phans sakti hai.

Ye reel apne college group mein bhejo 📲

Keywords: mule account fraud, work from home job scam, scholarship scam, bank account freeze'''),
'C':('Cinematic: an account for ₹4,000 (Trial)','''Sirf ₹4,000 ke liye account diya... aur paune teen crore ghoom gaye 💧

Mumbai mein do log paani ki bottle bechte the. Khabron ke mutabik unke account se thagi ka paisa ghuma, aur police jaanch kar rahi hai.

Account tumhari pehchaan hai. Use kiraye par mat do.

Koi majboori mein ho toh ye baat use aaj hi batao 🙏
Madad: 1930, cybercrime.gov.in

Keywords: Mumbai mule account case, ₹2.74 crore fraud, bank account kiraye par, cyber crime helpline'''),
},'# Reel 124 · renting out a bank account\n\nFacts: Free Press Journal and Deccan Herald (Bengaluru student), Free Press Journal 18 Dec 2026 (Mumbai, one report, police still checking), I4C figure of over 27 lakh accounts. We state no jail term.\n\nReference: https://www.instagram.com/reel/DhpCbWdhT8y/\n\nSources: the reports named above, checked 1 January 2027.\n\nMusic: M the reference reel own track (voice removed); A, B, C other tracks by the same creators, a different one each.\n')
go(125,T+'#TradersStation #DematAccount #Zerodha #Groww #StockMarketIndia',{
'M':('Reference hook idea: your demat was opened free, so why is money cut? (main feed)','''Demat account free mein khula tha? Phir paisa kyun kat-ta hai 💸

3 charge samjho:
1️⃣ Brokerage: Zerodha mein share rakhne ke liye kharido toh ₹0. Groww mein ₹20 ya 0.1%, jo kam ho (kam se kam ₹5)
2️⃣ DP charge: share bechne par, ek company ka kareeb ₹15 se ₹20, chahe 1 becho ya 100
3️⃣ AMC (saal ka charge): Groww ₹0. Zerodha naye account par pehla saal free, phir ₹300 + GST

💡 Trick: BSDA account. Ek hi demat ho aur ₹4 lakh tak ke share, toh AMC zero. Apne broker se maango.

Tum kaun si app chalate ho? Neeche comment karo 👇

Keywords: demat account charges, DP charge kya hai, AMC zero kaise kare, BSDA account'''),
'A':('Hook: 3 charges cut quietly, one can be zero (Trial)','''Tumhare demat se 3 charge chupchaap kat-te hain 👀

📌 Brokerage: order lagane ki fees
📌 DP charge: bechne par kareeb ₹15 se ₹20
📌 AMC: saal bhar ka kiraya

AMC zero ho sakta hai: BSDA account maango (ek hi demat, ₹4 lakh tak ke share).

Kaun si app? Neeche comment karo 👇

Keywords: demat hidden charges, BSDA AMC zero, Zerodha Groww charges'''),
'B':('Hook: sold a ₹300 share, 5% gone in charges (Trial)','''₹300 ka share becha aur 5% charge mein hi chala gaya 😳

Iska naam hai DP charge. Zerodha mein kareeb ₹15.34, GST ke saath.

📌 1 share becho ya 1,000, charge wahi (ek company, ek din)
📌 ₹300 par ₹15 = 5%
📌 ₹30,000 par wahi ₹15 = 0.05%
📌 5 din thode thode becho = 5 baar charge, kareeb ₹77
📌 1 din mein saare = sirf ₹15

Bechne se pehle charge bhi jodo. Ye reel us dost ko bhejo jo roz 1 share bechta hai 📲

Keywords: DP charge Zerodha ₹15.34, share bechne par charge, demat charges Hindi'''),
'C':('Cinematic: the free gym month (Trial)','''Gym ka pehla mahina free tha... asli bill baad mein aaya 🏋️

Demat account bhi ek locker hai. Khulwana aksar free, par kiraya har saal lag sakta hai.

📌 Kitne demat khule pade hain? Gino
📌 Jo kaam ka nahi, use band karwa do
📌 Ek hi rakho aur uski charge list padho

Free ka matlab zero nahi hota. Save kar lo 📌

Keywords: demat account band kaise kare, demat AMC charge, free demat account sach'''),
},'# Reel 125 · what a free demat account costs\n\nPrices read on the Zerodha and Groww price pages on 1 January 2027; check them again if this goes out after 31 January. BSDA slab: Business Standard. M and A use the same body, keep a gap between them.\n\nReference: https://www.instagram.com/reel/DhpKNi1oQFx/\n\nSources: checked 1 January 2027, zerodha.com/charges, groww.in/pricing/stocks, Business Standard on BSDA.\n\nMusic: M the reference reel own track (voice removed); A, B, C other tracks by the same creators, a different one each.\n')
