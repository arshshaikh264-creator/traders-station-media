# Reel 36 · Day 3 "Pip kya hai?" six-pack + main feed -> audio/voice_V.wav + web/tl_V.json
import json, subprocess, re, sys
CAP = [(0.1, "Zero se trading seekhne ka"), (1.8, "aaj *Day 3.*"), (3.4, "Trading mein sab bolte hain,"), (4.5, "aaj itne *pips* kamaaye."),
 (6.1, "Lekin pehla *sawaal*:"), (7.4, "*pip* hota kya hai?"), (8.7, "Formula *simple* hai."), (10.1, "Pip *matlab*:"), (10.9, "price ka *sabse chhota*"), (12.3, "*standard move.*"),
 (13.5, "Simple hai:"), (14.3, "jaise road pe doori *kilometer* mein naapte ho,"), (16.5, "waise hi market ka move *pips* mein naapte hain."),
 (18.4, "Maan lo, *gold*"), (19.4, "*$3,700* se *$3,701* pe gaya."), (22.7, "Sirf *$1* ka move,"), (24.3, "lekin ye hai *10 pips.*"),
 (26.7, "Kyunki gold mein *zyaadatar brokers* pe,"), (28.6, "*10 cent* ka move matlab *1 pip.*"),
 (31.2, "Pips ke *chaar* simple *rules* hain."), (33.2, "*Number 1*:"), (34.0, "forex pairs, jaise *EUR/USD* mein,"), (36.7, "decimal ke baad *4th digit* ka move, *1 pip.*"),
 (39.8, "*Number 2*:"), (40.7, "*Yen* waale pairs mein,"), (42.0, "decimal ke baad *2nd digit.*"),
 (44.0, "*Number 3*:"), (44.9, "gold mein *10 cent*, *1 pip*,"), (47.2, "yaani *$1* matlab *10 pips.*"),
 (49.8, "Aur *number 4*:"), (51.1, "1 pip ki *value*"), (52.1, "tumhaare *lot size* pe depend karti hai."),
 (54.3, "Gold mein *1 lot* pe,"), (56.2, "1 pip *$10* ka."), (57.9, "Aur *0.01 lot* pe,"), (59.6, "sirf *10 cent* ka."),
 (60.6, "Is reel ko *SAVE* karo,"), (61.8, "kyunki har trade mein ye *calculation* kaam aayegi."),
 (64.7, "Ab ek *sach* baat:"), (65.7, "*pips paisa nahi* hain."), (66.9, "Koi bole maine *500 pips* kamaaye,"), (68.6, "toh pehle poochho:"), (69.6, "*kitne lot* pe?"),
 (70.8, "Kyunki *0.01 lot* pe *500 pips*,"), (73.2, "matlab sirf *$50.*"), (74.8, "Aur *1 lot* pe sirf *50 pips*,"), (76.6, "matlab *$500.*"),
 (77.6, "Profit *pips* se nahi,"), (79.0, "*lot size* se banta hai."), (80.4, "Toh shuruaat *aise* karo:"),
 (81.8, "Pehle apne *broker* pe check karo,"), (83.4, "gold mein *1 pip* kitne ka hai."), (85.3, "Phir har trade se pehle,"), (86.7, "*stop loss* pips mein gino."),
 (88.4, "Aur phir *lot size* aisa chuno,"), (90.2, "ki loss hamesha tumhaari *limit* mein rahe."),
 (92.7, "Isliye *yaad* rakho:"), (93.9, "*pips* se move naapo,"), (95.2, "*lot* se paisa."), (96.2, "*Comment* mein batao:"), (97.2, "gold mein *$2* ka move,"), (99.0, "*kitne pips?*"),
 (100.3, "Kal, *Day 4* mein,"), (101.2, "*candle* ki poori *bhasha* seekhenge."), (103.1, "Follow karo, *Trade with Arshad*."), (104.8, "Kal milte hain.")]
SEC = [(0, "DAY 3 · PIP KYA HAI?"), (8.6, "PIP FORMULA"), (13.4, "PIPS = MARKET KA KM"), (18.3, "GOLD: $1 = 10 PIPS"), (31.1, "PIPS KE 4 RULES"),
 (60.5, "SAVE KARO"), (64.6, "SACH BAAT"), (80.3, "SHURUAAT AISE KARO"), (92.6, "YAAD RAKHO"), (96.1, "KAL · DAY 4"), (103.0, "TRADE WITH ARSHAD")]
BD = 106.4
GAP = .35
HOOKS = {
 'A': dict(n=1, theme='map', combo='red', pill='🤫 SECRET', head=[["500 PIPS KA", 0], ["MATLAB KUCH", 1], ["NAHI HOTA", 0]],
   caps=[(0, "Main ye batana toh nahi chahta tha, par..."), (2.3, "*500 pips* ka matlab, *kuch nahi* hota.")]),
 'B': dict(n=7, theme='map', combo='yellow', pill='💪 MEHNAT', head=[["IS EK REEL MEIN", 0], ["KITNI MEHNAT", 1], ["LAGI HAI?", 0]],
   caps=[(0, "Aap *believe* nahi karoge,"), (1.56, "is ek reel ko banane mein kitni *mehnat* lagi hai.")]),
 'C': dict(n=3, theme='sci', combo='black', pill='🏫 NOT IN SCHOOL', head=[["SCHOOL MEIN", 0], ["NAHI SIKHAYA:", 0], ["PIP KYA HAI?", 1]],
   caps=[(0, "Ye baat shayad aapko *school* mein nahi sikhayi gayi hogi, par..."), (2.9, "*pip* hota kya hai?")]),
 'D': dict(n=6, theme='sci', combo='red', pill='🔄 ULTA SACH', head=[["PIPS", 0], ["PAISA", 1], ["NAHI HAIN", 0]],
   caps=[(0, "Ye baat aapki seekhi hui har cheez ki bilkul *ulti* hai:"), (3.75, "*pips*, paisa *nahi* hain.")]),
 'E': dict(n=2, theme='hd2d', combo='yellow', pill='🧗 DHAKKE', head=[["Profit pips se nahi", 0], ["lot size se", 1], ["banta hai", 0]],
   caps=[(0, "Maine ye sab bahut *dhakke* kha ke seekha hai:"), (2.63, "profit *pips* se nahi, *lot size* se banta hai.")]),
 'F': dict(n=5, theme='hd2d', combo='black', pill='🔥 TURNING POINT', head=[["Haar maanne", 0], ["wala tha, par...", 0], ["Paisa lot se banta hai", 1]],
   caps=[(0, "Main bas *haar* maanne wala tha,"), (1.95, "par tabhi samjha ki paisa *pips* se nahi, *lot* se banta hai.")]),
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
    if len(sys.argv) > 1 and V not in sys.argv[1]: continue
    hk = f'audio/hook{i+1}.wav'; OFF = round(dur(hk) + GAP, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hk, '-i', 'audio/body.wav', '-filter_complex', f'[0]apad=pad_dur={GAP}[h];[h][1]concat=n=2:v=0:a=1', '-ar', '48000', f'audio/voice_{V}.wav'], check=True)
    D = round(OFF + BD, 2); words = speech(f'audio/voice_{V}.wav', dur(f'audio/voice_{V}.wav'))
    caps = mkcaps(h['caps'], OFF, words) + mkcaps(CAP, BD, words, OFF)
    secs = [{'a': 0, 'b': OFF, 'title': h['pill'].split(' ', 1)[1]}] + [{'a': round(a + OFF, 3), 'b': round((SEC[k + 1][0] if k + 1 < len(SEC) else BD) + OFF, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
    tl = {'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'theme': h['theme'], 'combo': h['combo'], 'ver': V, 'off': OFF,
          'hook': {'n': h['n'], 'pill': h['pill'], 'head': h['head']}, 'sections': secs, 'captions': caps, 'words': words}
    json.dump(tl, open(f'web/tl_{V}.json', 'w'), ensure_ascii=False); print(V, h['theme'], h['combo'], 'OFF', OFF, 'D', D)

import shutil; shutil.copy('audio/body.wav', 'audio/voice_M.wav')
words = speech('audio/voice_M.wav', dur('audio/voice_M.wav')); caps = mkcaps(CAP, BD, words, 0)
secs = [{'a': round(a, 3), 'b': round(SEC[k + 1][0] if k + 1 < len(SEC) else BD, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': BD, 'theme': 'map', 'combo': 'red', 'ver': 'M', 'off': 0, 'hook': None, 'sections': secs, 'captions': caps, 'words': words}, open('web/tl_M.json', 'w'), ensure_ascii=False); print('M', BD)
