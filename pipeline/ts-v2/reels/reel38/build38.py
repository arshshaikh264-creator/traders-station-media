# Reel 38 · NEW SERIES Day 1 "Trading from zero" (ref Dg2cTi0hnhs) six-pack + main feed -> audio/voice_V.wav + web/tl_V.json
import json, subprocess, re, sys
CAP = [(0.1, "*Day 1.*"), (1.1, "Aaj se hum *trading* seekhna shuru kar rahe hain,"), (3.1, "bilkul *zero* se."), (4.3, "Pehle sabse bada *sawaal*:"), (5.6, "*trading* hoti kya hai?"),
 (7.1, "*Sasta* buy karo,"), (7.9, "*mehenga* sell karo,"), (8.9, "aur beech ka jo *difference* hai,"), (10.4, "woh aapka *profit.*"),
 (11.7, "*Share market* mein aap shares buy-sell karte ho."), (13.8, "Share matlab kisi *company* ka"), (15.2, "ek *chhota sa hissa.*"),
 (16.5, "Aur market mainly *chaar type* ke hote hain."), (18.4, "Pehla, *equity*,"), (19.7, "jahaan companies ke *shares* milte hain."),
 (21.5, "Doosra, *F&O*,"), (22.9, "jahaan bade *contracts* trade hote hain."), (24.8, "Teesra, *commodity*,"), (26.0, "jahaan *gold*, *silver* aur *oil* trade hota hai."),
 (28.7, "Chautha, *crypto*,"), (29.8, "jahaan *Bitcoin* jaise digital coins milte hain."), (32.6, "Shuruaat hamesha *equity* se hoti hai,"), (34.5, "toh hum bhi *wahin* se shuru karenge."),
 (36.7, "Ab *chart* dekho."), (37.5, "Ye *green* aur *red* dabbe,"), (38.9, "inko *candle* bolte hain."), (40.3, "Har candle batati hai ki price"),
 (41.9, "kahaan se *start* hua,"), (43.0, "kitna *upar* gaya,"), (44.0, "kitna *neeche* aaya,"), (45.0, "aur kahaan *close* hua."),
 (46.4, "*Green* matlab price upar gaya,"), (47.9, "*red* matlab neeche aaya."), (49.4, "Ab ek *sach baat* bolta hoon."),
 (50.9, "Zyaadatar log trading mein paisa isliye *nahi* haarte"), (53.2, "ki market *kharaab* hai."), (54.2, "Woh isliye haarte hain, kyunki"), (56.3, "bina seekhe *jaldi ameer* banna chahte hain."),
 (58.6, "Main bhi starting mein yahi *mistake* karta tha."), (60.9, "Trading *gambling* nahi hai,"), (62.3, "ye ek *skill* hai."),
 (63.8, "Pehle *seekho*,"), (64.6, "phir *demat account* kholo,"), (66.0, "phir *bina paise* ke practice karo,"), (68.0, "aur jab *real paisa* lagao na,"),
 (69.5, "toh utna hi, jitna loss hone pe"), (71.2, "aapki *neend* na ude."), (72.2, "Isliye main bolta hoon:"), (73.3, "*paisa baad mein*,"), (74.2, "*seekhna pehle.*"),
 (75.4, "Kal *Day 2* mein hum seekhenge ki"), (77.2, "*stock* actually hota kya hai."), (79.0, "Trading sach mein seekhni hai, toh *follow* kar lo."), (81.1, "Kal milte hain.")]
SEC = [(0, "DAY 1 · TRADING FROM ZERO"), (4.3, "TRADING KYA HAI?"), (11.7, "SHARE MARKET"), (16.5, "MARKET KE 4 TYPE"), (32.6, "SHURUAAT: EQUITY"),
 (36.7, "CANDLE KYA HAI?"), (49.4, "SACH BAAT"), (63.8, "SAHI ORDER"), (72.2, "PEHLE SEEKHNA"), (75.4, "KAL · DAY 2"), (79.0, "TRADE WITH ARSHAD")]
BD = 82.1
GAP = .35
HOOKS = {
 'A': dict(n=1, theme='map', combo='A', pill='🤫 SECRET', head=[["ZYAADATAR LOG", 0], ["MARKET SE", 0], ["NAHI HAARTE", 1]],
   caps=[(0, "Main ye batana toh nahi chahta tha, par..."), (2.2, "zyaadatar log trading mein, *market* ki wajah se *nahi* haarte.")]),
 'B': dict(n=7, theme='map', combo='B', pill='💪 MEHNAT', head=[["IS EK REEL MEIN", 0], ["KITNI MEHNAT", 1], ["LAGI HAI?", 0]],
   caps=[(0, "Aap *believe* nahi karoge,"), (1.83, "is ek reel ko banane mein kitni *mehnat* lagi hai.")]),
 'C': dict(n=3, theme='sci', combo='C', pill='🏫 NOT IN SCHOOL', head=[["SCHOOL MEIN", 0], ["NAHI SIKHAYA:", 0], ["TRADING KYA HAI?", 1]],
   caps=[(0, "Ye baat shayad aapko *school* mein nahi sikhayi gayi hogi, par..."), (2.97, "*trading* hoti kya hai?")]),
 'D': dict(n=6, theme='sci', combo='D', pill='🔄 ULTA SACH', head=[["TRADING", 0], ["GAMBLING NAHI,", 0], ["SKILL HAI", 1]],
   caps=[(0, "Ye baat aapki seekhi hui har cheez ki bilkul *ulti* hai:"), (3.29, "trading *gambling* nahi, ek *skill* hai.")]),
 'E': dict(n=2, theme='hd2d', combo='E', pill='🧗 DHAKKE', head=[["Paisa baad mein,", 0], ["seekhna pehle", 1]],
   caps=[(0, "Maine ye sab bahut *dhakke* kha ke seekha hai:"), (2.46, "*paisa* baad mein, *seekhna* pehle.")]),
 'F': dict(n=5, theme='hd2d', combo='F', pill='🔥 TURNING POINT', head=[["Haar maanne", 0], ["wala tha, par...", 0], ["Gambling nahi, skill hai", 1]],
   caps=[(0, "Main bas *haar* maanne wala tha,"), (1.8, "par tabhi samjha ki trading *gambling* nahi, ek *skill* hai.")]),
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
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': BD, 'theme': 'map', 'combo': 'M', 'ver': 'M', 'off': 0, 'hook': None, 'sections': secs, 'captions': caps, 'words': words}, open('web/tl_M.json', 'w'), ensure_ascii=False); print('M', BD)
