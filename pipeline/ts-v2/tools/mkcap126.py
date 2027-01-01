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
go(126,T+'#TradersStation #Patang #MakarSankranti #TradingHindi #StockMarketIndia',{
'M':('Reference hook idea: do not ask for tips this year, learn trading from a 5 rupee kite (main feed)','''Is saal tip mat maango... ₹5 ki patang se trading seekho 🪁

👦 Raju ne tyohaar se 1 mahina pehle 100 patang li, ₹5 mein. Maang badhi, ₹12 mein bechi. Faayda ₹700
👦 Sonu ne wahi patang tyohaar ki subah li, ₹12 mein. Agle din bhaav ₹2. Nuksaan ₹1,000

Patang wahi, baazar wahi. Fark timing ka tha.

📌 Jab sab khareed rahe hon, bhaav aksar mehenga hota hai
📌 Timing har baar sahi nahi hogi, isliye stop loss pehle socho

Tum Raju ho ya Sonu? Neeche comment karo 👇

(Ye bas samjhane ka udaharan hai.)

Keywords: trading kya hai Hindi, demand supply share market, FOMO trading, stop loss kya hai'''),
'A':('Hook: two friends, one kite, one won and one lost (Trial)','''Do dost, ek hi patang. Ek ne ₹700 kamaye, doosre ne ₹1,000 ganwaye 😮

Galti kahan hui?
📌 Raju ne tab li jab koi nahi le raha tha
📌 Sonu ne tab li jab sab le rahe the

Timing har baar sahi nahi hoti, isliye stop loss pehle.

Tum Raju ho ya Sonu? Neeche comment karo 👇

(Ye bas samjhane ka udaharan hai.)

Keywords: trading timing Hindi, beginners trading, stop loss, share market kahani'''),
'B':('Hook: 14 January ₹12, 15 January ₹2 (Trial)','''14 January ko ₹12. 15 January ko ₹2! 🪁

Baat patang ki hai, par share ke saath bhi yahi hota hai.

📌 December: koi nahi poochta
📌 14 ki subah: sab maang rahe hain, sabse mehenga daam
📌 Shaam: tyohaar khatam, khareedne wala koi nahi

Khareedne se pehle khud se poocho: mere baad ise kaun khareedega? Jawaab nahi? Toh ruk jao ✋

Ye reel us dost ko bhejo jo hamesha aakhir mein khareedta hai 📲

Keywords: FOMO kya hai, share market mein late entry, demand supply Hindi, Makar Sankranti patang'''),
'C':('Cinematic: why vegetables are cheap at night (Trial)','''Raat 10 baje sabzi aadhe daam mein kyun milti hai? 🥬

Subah khareedne wale zyada, maal kam. Raat ko maal bacha hai, khareedne wale chale gaye.

Share ka bhaav bhi aise hi banta hai: demand aur supply.

Order se pehle 2 baatein likh lo ✍️
1️⃣ Kahan bechoge
2️⃣ Galat hue toh kahan nikloge

Save kar lo 📌

Keywords: demand supply kya hai, share ka bhaav kaise banta hai, trading psychology Hindi, exit plan'''),
},'# Reel 126 · trading explained with a ₹5 kite\n\nBest before 14 January 2027 (Makar Sankranti / Uttarayan). The kite and vegetable prices are made-up examples, and the caption says so. M and A use the same body, keep a gap between them.\n\nReference: https://www.instagram.com/reel/Dhpe9atukGF/\n\nSources: general idea of demand and supply; sums checked (100 x ₹5 = ₹500, sold for ₹1,200; 100 x ₹12 = ₹1,200, worth ₹200 next day).\n\nMusic: M the reference reel own track (voice removed); A, B, C other tracks by the same creators, a different one each.\n')
go(127,T+'#TradersStation #Internship #RBI #SEBI #FinanceCareer',{
'M':('Reference hook idea: 5 government finance internships (main feed)','''5 sarkari finance internship! Ek mein ₹45,000 mahina 🏛️

1️⃣ RBI Research: ₹45,000 mahina, 6 mahine, Mumbai. July batch ka form January se May
2️⃣ CCI: ₹15,000 mahina, zyada tar law ke students. Har mahine form
3️⃣ NITI Aayog: paisa nahi, certificate. UG walon ko 12vi mein 85% chahiye. Form 1 se 10 January
4️⃣ SEBI law internship: ₹10,000 tak. Form 1 se 7 January
5️⃣ RBI Summer Placement: ₹25,000 mahina. Is saal ka form band, agla 15 October se

Form sirf official website par bharo. Jo internship dene ke paise maange, wo scam hai 🚫

Tumhari padhai kya chal rahi hai? Neeche comment karo 👇

Keywords: RBI internship 2027, SEBI internship, NITI Aayog internship, CCI internship, finance internship India'''),
'A':('Hook: want a finance job but the CV is empty? (Trial)','''Finance mein job chahiye, par CV khaali hai? 📄

5 sarkari jagah mauka deti hain:
📌 RBI Research: ₹45,000 mahina
📌 CCI: ₹15,000 mahina
📌 NITI Aayog: form 10 January tak
📌 SEBI law: form 7 January tak
📌 RBI Summer: agla form 15 October se

Niyam official website par padh kar hi form bharo.

Tumhari padhai kya chal rahi hai? Neeche comment karo 👇

Keywords: finance internship freshers, RBI research internship, SEBI legal internship, CV kaise banaye'''),
'B':('Hook: internship confirmed, just send ₹1,999? Stop (Trial)','''"Badhai ho! Internship pakki, bas ₹1,999 bhej do" ... RUKO ✋

Nakli offer ke 3 nishaan:
1️⃣ Bina interview ke selection
2️⃣ Registration ya training ke naam par fees
3️⃣ Paisa kisi aadmi ki UPI ID par

Pehle us sanstha ki official website khud khol kar dekho. Paisa bhej diya hai? Turant 1930 par call karo (cybercrime.gov.in)

Ye reel us dost ko bhejo jo internship dhoondh raha hai 📲

Keywords: fake internship scam, internship registration fee fraud, 1930 cyber helpline, job scam Hindi'''),
'C':('Cinematic: where does the first experience come from? (Trial)','''Pehli job mein sab experience maangte hain. Par pehla experience milega kahan se? 🤔

Jawaab: internship. Finance mein RBI, SEBI, CCI aur NITI Aayog jaisi jagah par bhi.

Aaj ye 3 kaam kar lo ✅
1️⃣ CV ek page ka banao
2️⃣ College se NOC maango
3️⃣ Form ki taareekh phone mein likh lo

Mauka aksar kabiliyat se nahi, taareekh se chhoot-ta hai. Save kar lo 📌

Keywords: internship kaise milegi, fresher CV, college NOC internship, finance career Hindi'''),
},'# Reel 127 · five government finance internships\n\nPOST M AND A BEFORE 7 JANUARY 2027: they say the SEBI form closes on the 7th and the NITI Aayog form on the 10th. If that date is missed, do not post M and A in January (both forms open again from the 1st of each month, but the lines say "this week"). B and C are evergreen. M and A use the same body, keep a day between them.\n\nReference: https://www.instagram.com/reel/DhpiYonBuKl/\n\nSources: RBI research internship scheme (RBI notice, December 2024), RBI summer placement window 15 October to 15 December, niti.gov.in/internship, CCI and SEBI internship pages and reports; checked 1 January 2027. The ₹1,999 message is a made-up example.\n\nMusic: M the reference reel own track (voice removed); A, B, C other tracks by the same creators, a different one each.\n')
