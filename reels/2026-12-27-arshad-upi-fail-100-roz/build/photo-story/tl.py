import json
ms='0 200 300 700 900 1100 | 1400 1700 2000 2200 | 2300 2500 2800 2900 3000 | 3600 3800 4100 4600 4800 5000 5200 6000 | 6700 7100 | 7700 8100 8150 8500 8600 | 8950 9100 9400 9600 9700 10000 10200 10400 | 10800 11100 11200 11500 11700 | 11900 12100 12300 12500 | 12900 13300 13400 13600 13700 | 14000 14100 14400 14500 | 14900 15100 15200 15400 | 15700 16100 16400 16600 | 16800 16900 17100 17300 17500 | 18200 18400 18600 19000 19200 19500 19600 19800 | 20100 20400 20800 | 21200 21700 21800 22000 22200 22300 22400 22700 | 22900 23000 23400 23700 23800 24100 | 24600 24800 | 25250 25400 25600 25800 | 26280 26600 26800 26900 | 27400 27500 27800 27900 | 28400 28600 28700 28900 | 29350 29600 30000 30100 30600 30700 30900 | 31430 31700 31800 | 32000 32200 32300 32600 32650 32900 | 33300 33400 33700 33800'
tx='Agar aap UPI payment karte ho, | aur paisa kat gaya, | par payment fail ho gaya? | Toh aapko compensation mil sakta hai, ₹100 roz! | Niyam samjho. | Dost ya rishtedaar ko bheja? | Toh agle din tak paisa wapas aana chahiye. | Dukaan ya online shopping mein? | Toh 5 din tak. | ATM se cash nahi nikla, | par paisa kat gaya? | Wahan bhi 5 din. | Isse zyada der hui, | toh har din ke ₹100! | Aur ye apne aap account mein aana chahiye, | bina complaint ke. | RBI ke naye niyam mein bhi yahi hai, | jo 24 December se laagu hain. | Nahi aaya? | Toh chup mat baitho! | Pehle app mein complaint, | phir bank ko likho. | Phir bhi nahi suna, | toh RBI ke Ombudsman ke paas jao. | Save kar lo, | kabhi bhi kaam aa sakta hai! | Aur follow kar lo.'
W=[]
for a,b in zip(ms.split('|'),tx.split('|')):
    a=a.split();b=b.split();assert len(a)==len(b),(a,b);W.append([[int(x)/1000,y] for x,y in zip(a,b)])
caps=[]
for ph in W:
    cl=[];g=[]
    for w in ph:
        g.append(w)
        if w[1][-1] in ',?!.:': cl.append(g);g=[]
    if g: cl.append(g)
    for g in cl:
        n=len(g); k=-(-n//3); i=0
        for j in range(k): m=-(-(n-i)//(k-j)); caps.append(g[i:i+m]); i+=m
out=[]
for i,g in enumerate(caps): n=caps[i+1][0][0] if i+1<len(caps) else 35.2; out.append(dict(w=g,t0=g[0][0],t1=min(n,g[-1][0]+1.0)))
json.dump(dict(fps=30,duration=35.4,caps=out),open('web/tl_M.json','w'),ensure_ascii=False); print(len(out),[' '.join(x[1] for x in c['w']) for c in out])
