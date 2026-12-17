# Reel 35 · Day 2 "Kaun sa trader?" six-pack (hooks A-F, colour combos) -> audio/voice_V.wav + web/tl_V.json
import json, subprocess, re
CAP = [(0, "*Day 2.*"), (1.2, "Trader *banna* hai,"), (2.4, "lekin *kaun sa?*"), (3.8, "Aur pehla *sawaal*:"), (4.9, "trader ka *type* decide kaise hota hai?"),
 (7.3, "Formula *simple* hai."), (8.6, "Trader ka type *matlab*:"), (10.2, "tum trade ko *kitni der* hold karte ho."),
 (12.9, "Maan lo, *chaar traders*"), (14.4, "gold *$3,700* pe khareedte hain,"), (16.7, "aur sabka profit *same* hai:"), (18.4, "*$100.*"),
 (19.0, "Trader *number 1*,"), (20.0, "sirf *2 minute* mein *20 pips* pakadta hai,"), (22.2, "aur *$100* book."),
 (23.6, "*Number 2*,"), (24.4, "*shaam tak* *200 pips*,"), (26.1, "phir bhi wahi *$100.*"),
 (27.6, "*Number 3*,"), (28.5, "*ek week* mein *600 pips*,"), (30.4, "phir bhi *$100.*"),
 (32.0, "Aur *number 4*,"), (33.0, "*do mahine* mein *1000 pips*,"), (35.0, "phir bhi wahi *$100.*"),
 (36.4, "Profit *same*,"), (37.3, "bas *time* aur *lot size* alag."), (39.1, "*Chhota move*, toh *bada lot*."), (40.7, "*Bada move*, toh *chhota lot*."),
 (43.0, "Ise *cricket* se samjho."), (44.2, "Number 1, *scalper*,"), (45.9, "jaise *T20*."), (47.4, "Seconds aur minutes ke *fast trades*,"), (49.4, "*1 minute* aur *5 minute* ka chart."),
 (51.8, "Number 2, *intraday* trader,"), (53.7, "jaise *ODI*, matlab *ek din*."), (56.0, "*Subah* trade, *shaam* tak band."),
 (58.0, "Number 3, *swing* trader,"), (59.7, "jaise *Test match*."), (60.9, "Kuch *din* se kuch *hafte* tak hold,"), (62.8, "*4 hour* aur *daily* chart."),
 (64.0, "Aur number 4, *positional* trader,"), (66.1, "jaise *poori series*."), (67.5, "*Hafton* se *mahinon* tak,"), (69.0, "bade *trend* ke saath."),
 (70.7, "Is reel ko *SAVE* karo,"), (71.8, "kyunki apna *type* chunne mein ye kaam aayegi."),
 (74.4, "Ab ek *sach* baat:"), (75.5, "naye log *scalping* se shuru karte hain,"), (77.8, "kyunki wo *fast paisa* lagta hai."),
 (79.4, "Lekin jitna *fast paisa*,"), (81.0, "utna hi *fast loss*."), (82.8, "Best type wo nahi jo *fast* ho."), (84.8, "Best type wo hai, jo tumhari *life* mein *fit* ho."),
 (87.6, "Toh apna type *aise* chuno:"), (89.4, "Pehle apna *time* dekho."), (91.1, "*Job* ya *business* hai,"), (92.3, "toh *swing* ya *positional*."),
 (94.0, "Phir apna *nature* dekho:"), (95.3, "*sabr* hai, ya *speed?*"), (97.1, "Phir sirf *ek type* chuno,"), (98.6, "aur usi pe *practice* karo."),
 (100.1, "Aur type koi bhi ho,"), (101.0, "*stop loss* har trade mein *zaroori* hai."), (103.0, "Isliye *yaad* rakho:"), (104.4, "type apni *life* se chuno,"),
 (106.3, "*doosron ki screen* dekh ke nahi."), (108.2, "*Comment* mein batao,"), (109.0, "tum *kaun se* trader ho."), (110.3, "Kal, *Day 3* mein,"),
 (111.1, "*candle* ki poori *bhasha* seekhenge."), (113.0, "Follow karo, *Trade with Arshad*."), (114.8, "Kal milte hain.")]
SEC = [(0, "DAY 2 · KAUN SA TRADER"), (7.2, "TYPE FORMULA"), (12.8, "4 TRADERS, SAME PROFIT"), (36.3, "TIME + LOT SIZE"), (42.9, "CRICKET SE SAMJHO"),
 (70.6, "SAVE KARO"), (74.3, "SACH BAAT"), (87.5, "TYPE KAISE CHUNO"), (102.9, "YAAD RAKHO"), (108.1, "KAL · DAY 3"), (112.9, "TRADE WITH ARSHAD")]
BD = 116.6
GAP = .35
HOOKS = {
 'A': dict(n=1, theme='map', combo='red', pill='🤫 SECRET', head=[["SAHI TRADER TYPE", 0], ["= AADHI GAME", 1], ["JEET LI", 0]],
   caps=[(0, "Main ye batana toh nahi chahta tha, par..."), (2.1, "sahi *trader type* chun liya, toh aadhi game wahin *jeet* li.")]),
 'B': dict(n=7, theme='map', combo='yellow', pill='💪 MEHNAT', head=[["IS EK REEL MEIN", 0], ["KITNI MEHNAT", 1], ["LAGI HAI?", 0]],
   caps=[(0, "Aap *believe* nahi karoge,"), (1.62, "is ek reel ko banane mein kitni *mehnat* lagi hai.")]),
 'C': dict(n=3, theme='sci', combo='black', pill='🏫 NOT IN SCHOOL', head=[["SCHOOL MEIN", 0], ["NAHI SIKHAYA:", 0], ["TRADER KE 4 TYPE", 1]],
   caps=[(0, "Ye baat shayad aapko *school* mein nahi sikhayi gayi hogi, par..."), (2.8, "trader *chaar type* ke hote hain.")]),
 'D': dict(n=6, theme='sci', combo='red', pill='🔄 ULTA SACH', head=[["FAST PAISA", 0], ["MATLAB", 0], ["FAST LOSS", 1]],
   caps=[(0, "Ye baat aapki seekhi hui har cheez ki bilkul *ulti* hai:"), (3.18, "*fast paisa*, matlab *fast loss*.")]),
 'E': dict(n=2, theme='hd2d', combo='yellow', pill='🧗 DHAKKE', head=[["Galat trader type", 0], ["matlab galat", 1], ["result", 1]],
   caps=[(0, "Maine ye sab bahut *dhakke* kha ke seekha hai:"), (2.33, "galat *trader type*, matlab galat *result*.")]),
 'F': dict(n=5, theme='hd2d', combo='black', pill='🔥 TURNING POINT', head=[["Haar maanne", 0], ["wala tha, par...", 0], ["Type hi galat tha", 1]],
   caps=[(0, "Main bas *haar* maanne wala tha,"), (1.6, "par tabhi samjha ki mera *trader type* hi galat tha.")]),
}
fix = lambda tx: re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', tx)
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
def speech(f, total):
    out = subprocess.run(['ffmpeg', '-v', 'info', '-i', f, '-af', 'silencedetect=n=-35dB:d=0.07', '-f', 'null', '-'], capture_output=True, text=True).stderr
    ev = re.findall(r'silence_(start|end): ([\d.]+)', out); segs = []; cur = 0.0
    for k, v in ev:
        v = float(v)
        if k == 'start':
            if v - cur > .05: segs.append((cur, v))
        else: cur = v
    if total - cur > .05: segs.append((cur, total))
    W = []
    for a, b in segs:
        n = max(1, round((b - a) / .3)); W += [[a + (b - a) * i / n, a + (b - a) * (i + 1) / n] for i in range(n)]
    return W
def mkcaps(caps, end, words, off=0):
    C = []
    for k, (s, tx) in enumerate(caps):
        e = caps[k + 1][0] if k + 1 < len(caps) else end
        sp = [b for a, b in words if s + off - .05 <= a < e + off - .05]
        C.append({'s': round(s + off, 3), 'e': round(e + off, 3), 'se': round(max(sp) if sp else e + off, 3), 't': fix(tx)})
    return C
for i, (V, h) in enumerate(HOOKS.items()):
    hk = f'audio/hook{i+1}.wav'; OFF = round(dur(hk) + GAP, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hk, '-i', 'audio/body.wav', '-filter_complex', f'[0]apad=pad_dur={GAP}[h];[h][1]concat=n=2:v=0:a=1', '-ar', '48000', f'audio/voice_{V}.wav'], check=True)
    D = round(OFF + BD, 2); words = speech(f'audio/voice_{V}.wav', dur(f'audio/voice_{V}.wav'))
    caps = mkcaps(h['caps'], OFF, words) + mkcaps(CAP, BD, words, OFF)
    secs = [{'a': 0, 'b': OFF, 'title': h['pill'].split(' ', 1)[1]}] + [{'a': round(a + OFF, 3), 'b': round((SEC[k + 1][0] if k + 1 < len(SEC) else BD) + OFF, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
    tl = {'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'theme': h['theme'], 'combo': h['combo'], 'ver': V, 'off': OFF,
          'hook': {'n': h['n'], 'pill': h['pill'], 'head': h['head']}, 'sections': secs, 'captions': caps, 'words': words}
    json.dump(tl, open(f'web/tl_{V}.json', 'w'), ensure_ascii=False); print(V, h['theme'], h['combo'], 'OFF', OFF, 'D', D)
