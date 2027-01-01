import re,json,os
s=open('/home/user/arshad/metaA3.py').read(); A='/home/user/arshad/'
exec(re.search(r"VO='''.*?'''",s,re.S).group(0)); tail=s[s.index('for n in J:'):].replace("31 Dec 2026)","1 Jan 2027)")
MU={125:('DhpilQ','DhpzjU','Dhpyh6','DhnEU5'),126:('DhpsyU','DhptBP','DhjzIw','Dhh3cr')}
S={125:'''Idea: https://www.instagram.com/reel/DhpilQbyycl/ (never its creator, title or captions; its gold-bar picture is used whole in A and B, title cropped off).
- Dollar gold, monthly and daily futures closes (our own charts): top about $850 in Jan 1980, low $255 in Feb 2001 (-70%), above $850 again in Jan 2008 (28 years); top about $1,920 in 2011, low $1,046 in Dec 2015 (-45%), above it on 27 Jul 2020 (about 9 years); top $5,586 on 29 Jan 2026, $3,597 on 31 Dec 2026 (-36%, needs +55%).
- MCX record 1,80,501 on 29 Jan 2026: https://www.indiatvnews.com/business/markets/silver-mcx-gold-mcx-price-today-january-29-gold-24-carat-22-carat-city-wise-rates-chennai-delhi-mumbai-price-comex-2026-01-29-1027943
- 24K about 1.25 to 1.26 lakh per 10 g on 1 Jan 2027: https://groww.in/gold-rates ; https://theopenpress.in/article/gold-rate-today-january-1-prices-stay-last-close
- Yearly rupee prices (1980 1,330; 2000 4,400): https://www.bankbazaar.com/gold-rate/gold-rate-trend-india.html ; https://www.adityabirlacapital.com/abc-of-money/gold-price-history-in-india ; https://cleartax.in/s/gold-history-in-india
- 1,330 to 1,26,000 is about 95 times in 46 years, about 10.4% a year (own sum).
''',126:'''Idea: https://www.instagram.com/reel/DhpsyUzh0Nx/ (never its creator, title or captions).
- All levels are our own sums on daily closes and highs; charts drawn by us.
- Gold 1980 top 850, low 255: 2.618 = about 1,813, the 2011 top was about 1,920. Gold 2011 top and 2015 low: 4.236 = about 4,700, crossed on 20 Jan 2026, gold then went to 5,586 (the level failed).
- Nifty top 12,430 (Jan 2020), low 7,511 (Mar 2020): 1.618 = 15,471, top 15,432 in Feb 2021, then -8.3% to 14,151 on 22 Apr 2021. 2.618 = 20,390, top 20,222 in Sep 2023. The Oct 2021 top 18,604 was on no level; then -18.4% to 15,183 on 17 Jun 2022.
'''}
J={125:dict(folder='2027-01-01-arshad-gold-10-saal-zero-return',slug='gold-10-saal-zero-return',timely='M, A and B within about two weeks: prices are dated 31 December 2026 on screen; look at the gold price again after 15 January. C any day in January.',note='Three different videos: M and A (gold fell 3 times in 50 years), B (36% down needs 55% up), C (cinematic film clips: daadi ke kangan).',t='Gold: zero return for 10 years?',r='DhpilQbyycl/ (never its creator or title; its gold-bar picture is used whole)',b=['Never say gold will give zero return: the line is a question. Keep "pakka nahi hai".']),
126:dict(folder='2027-01-01-arshad-fibonacci-extension-test',slug='fibonacci-extension-test',timely='Evergreen, any day.',note='Three different videos: M and A (two tests on gold, one worked, one broke), B (three tests on Nifty after Covid), C (cinematic film clips: a level is only a road board).',t='Fibonacci extension tested on gold and Nifty',r='DhpsyUzh0Nx/ (never its creator or title)',b=['Always keep the failed test in: the tool is an estimate, not a signal.'])}
for n in J:
    for q in (f'r{n}',f'r{n}c'): os.makedirs(A+q+'/build',exist_ok=True)
exec(tail)
