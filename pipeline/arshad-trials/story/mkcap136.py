import os
F='\n\n➕ Follow @arshad_76__\n\n'
C={
'r136/M':'''1 hafte mein internet band, 1 mahine mein LPG khatam? 😳

Ye darr har jagah ghoom raha hai. Saboot dekho:

📌 Cable kaatne ki dhamki: sach hai
📌 Par Gulf ki in cables mein duniya ka 1% se bhi kam data hai
📌 LPG ka khatra asli hai: pichhle saal stock 25 din tak gira tha, phir bhi supply ruki nahi

Isliye cylinder jama mat karo. Booking time par karo, aur bina jaanche message forward mat karo.

Tumhare paas aisa message aaya? Neeche comment karo 👇'''+F+'''Khabar 2 January 2027 tak. Sirf jaankari ke liye.

#lpg #internet #gasprice #factcheck #iran #personalfinance''',
'r136/A':'''Kya sach mein poori duniya ka internet band ho sakta hai? 🌊

Jawaab samundar ke neeche hai.

📌 Dhamki: sach
📌 Poori duniya ka band hona: saboot nahi
📌 LPG ka stock: pichhle saal sirf 25 din ka bacha tha

Darr ke message aur sach mein fark samjho.

Tumhare ghar mein kitne cylinder hain? Neeche comment karo 👇'''+F+'''Khabar 2 January 2027 tak. Sirf jaankari ke liye.

#lpg #internet #submarinecable #factcheck #gasprice #personalfinance''',
'r136c/B':'''Subah 7 baje. Chai chadhi, aur gas khatam! ☕

TV par jung ki khabar ho, toh darr aur badh jaata hai.

📌 Gulf se gas 5 se 7 din mein aati hai, America se 45 din ya zyada
📌 Ek cylinder khaali, toh agla turant book karo
📌 Ghar mein ek induction rakho
📌 Darr ke maare black mein mat khareedo

Ye video ghar ke group mein bhejo. Tumhara cylinder kitne din chalta hai? Neeche comment karo 👇'''+F+'''Khabar 2 January 2027 tak. Sirf jaankari ke liye.

#lpg #gascylinder #kitchen #householdtips #gasprice #personalfinance''',
'r137/M':'''Qatar ne apne 2 bade gas port band kar diye! Ab tumhari gas ka kya hoga? ⛽

📌 2 January: hamle ke khatre se Ras Laffan aur Mesaieed port band
📌 Jung se pehle India ki baahar se aane wali LNG ka kareeb 45% Qatar se aata tha
📌 Yahi gas CNG, pipe wali rasoi gas aur khaad mein lagti hai
📌 Kami ki abhi koi khabar nahi. Asli khatra daam ka hai

Tumhare ghar pipe wali gas aati hai ya cylinder? Neeche comment karo 👇'''+F+'''Khabar 2 January 2027 tak. Sirf jaankari ke liye.

#qatar #lng #cng #gasprice #indianeconomy #personalfinance''',
'r137/A':'''Port Qatar ka band hua. Tumhari gaadi ki CNG se kya lena-dena? 🚕

Lena-dena hai, aur kaafi gehra hai.

📌 LNG: itni thandi gas ki paani jaisi ban jaye
📌 Yahi gas CNG banti hai, rasoi aur khaad tak jaati hai
📌 Door ki gas mehngi padti hai

Tumhare ghar pipe wali gas aati hai ya cylinder? Neeche comment karo 👇'''+F+'''Khabar 2 January 2027 tak. Sirf jaankari ke liye.

#cng #lng #qatar #gasprice #indianeconomy #personalfinance''',
'r137c/B':'''Minus 160 degree. Itni thand mein gas paani ban jaati hai! ❄️

Aur yahi paani jahaz mein baithkar tumhari rasoi tak aata hai.

📌 Thandi hote hi gas 600 guna chhoti ho jaati hai
📌 Gujarat ke Dahej mein ise phir se garam karke pipe mein chhodte hain
📌 Ab Qatar ke port band hain. Gas door se aayegi, aur kiraya zyada lagega

Tumhare shehar mein CNG ka kya bhaav hai? Neeche comment karo 👇'''+F+'''Khabar 2 January 2027 tak. Sirf jaankari ke liye.

#lng #cng #qatar #dahej #gasprice #personalfinance''',
'r138/M':'''Ek magazine ne November mein hi likh diya tha ki Trump aur aggressive honge! 😳

The Economist ka andaaza (jaadu nahi). Uske 3 khatre abhi baaki hain:

📌 1. Taiwan: duniya ki kareeb 90% sabse advanced chips yahin banti hain
📌 2. AI ka bulbula: par November mein videshi paisa ulta India aaya, ₹1.5 lakh crore se zyada
📌 3. Sarkaron ka karz: America ka 10 saal ka bond yield 5% ke upar

Tumhe sabse bada khatra kaun sa lagta hai? Neeche comment karo 👇'''+F+'''Aankde 2 January 2027 tak. Ye andaaze hain, koi salah nahi.

#economy2027 #taiwan #aibubble #bondyield #indianeconomy #personalfinance''',
'r138/A':'''Is saal ke 3 khatre. Aur teesra seedha tumhari EMI par aata hai 🏠

Ye main nahi, The Economist magazine keh rahi hai.

📌 Chips: gadbad hui toh phone mehnge
📌 AI ka bulbula: India mein kahani ulti nikli
📌 Karz: America ka yield badha, toh EMI ghatne ka intezaar lamba

Tumhe sabse bada khatra kaun sa lagta hai? Neeche comment karo 👇'''+F+'''Aankde 2 January 2027 tak. Ye andaaze hain, koi salah nahi.

#emi #homeloan #economy2027 #aibubble #bondyield #personalfinance''',
'r138c/B':'''₹50 lakh ka home loan, EMI ₹44,000. Aur iski ek chaabi America ke paas bhi hai! 🔑

📌 America ka 10 saal ka bond yield saal ke ant mein 5% ke upar. Itna ooncha ant 1999 ke baad nahi hua
📌 Wahin achha byaaj mile, toh videshi paisa India kam aata hai
📌 Rupaya kamzor, mehngai zyada, aur RBI ke liye rate ghatana mushkil

Toh EMI kam hone ke bharose naya loan mat lo. Aaj ki EMI dekhkar faisla karo.

Tumhare loan ka rate kitna hai? Neeche comment karo 👇'''+F+'''EMI: ₹50 lakh, 20 saal, 8.75% par kareeb ₹44,186. Sirf jaankari ke liye, loan ki salah nahi.

#homeloan #emi #bondyield #rbi #interestrate #personalfinance'''}
for k,v in C.items():
    d,n=k.split('/'); os.makedirs(f'{d}/captions',exist_ok=True); open(f'{d}/captions/{n}.txt','w').write(v+'\n')
    if n=='B': open(f'{d}/captions/C.txt','w').write(v+'\n')
