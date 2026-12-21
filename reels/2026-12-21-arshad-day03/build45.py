# Reel 45 · Trading Day 3 "Share ka price upar-neeche kyun?" (ref DhA-JJwPCAu, script word for word)
# M (main, no hook) + six-pack A-F. v2 pacing: forced-aligned words, FIXED pauses, captions timed from aligned words.
# -> audio/{body,voice_V}.wav, web/tl_V.json, timing.txt
import sys, json, re, subprocess, wave, numpy as np
base = '/tmp/claude-0/s/192500004830/scratchpad/r45'
sys.path.insert(0, '/tmp/claude-0/s/192500004830/scratchpad/tsa/tools'); import walign
LINES = [  # (section title or '', caption line)  -- *word* = highlighted
 ("DAY 3 · PRICE KYUN HILTA?", "*Day 3.*"),
 ("KAL · DAY 2 MEIN", "Kal *Day 2* mein humne dekha ki"), ("", "*stock market* wo jagah hai"), ("", "jahan shares *buy-sell* hote hain."),
 ("SAWAAL", "Ab share ka *price*"), ("", "roz *upar-neeche* kyun hota hai?"),
 ("DEMAND & SUPPLY", "Answer hai:"), ("", "*demand* aur *supply.*"),
 ("BUYERS ZYADA", "Jab kisi share ko *buy* karne wale"), ("", "*zyada* hote hain,"), ("", "aur *sell* karne wale *kam,*"), ("", "toh price *upar* jaata hai."),
 ("SELLERS ZYADA", "Aur jab *sell* karne wale"), ("", "*zyada* ho jaate hain,"), ("", "toh price *neeche* aata hai."),
 ("KYUN?", "Ab *buyers* aur *sellers*"), ("", "kam-zyada *kyun* hote hain?"), ("", "Because: *news.*"),
 ("GOOD RESULT", "Jaise kisi company ka *result* aaya,"), ("", "aur *profit* expectation se *zyada* aaya,"), ("", "toh log bolte hain,"),
 ("", "*bhai*, yeh company *achha* kar rahi hai,"), ("", "aur *buy* karne lagte hain."), ("", "*Price upar!*"),
 ("BAD RESULT", "Agar result *kharab* aaya,"), ("", "toh log *sell* karte hain."), ("", "*Price neeche!*"),
 ("MATLAB KYA?", "*Matlab kya?*"), ("", "Price koi *ek insaan*"), ("", "*decide* nahi karta."), ("", "*Buyers* aur *sellers*"), ("", "milkar *decide* karte hain, right?"),
 ("KAL · DAY 4", "Kal *Day 4* mein hum seekhenge,"), ("", "*demat account* kya hota hai."),
 ("TRADE WITH ARSHAD", "Toh is reel ko *save* kar lo,"), ("", "aur *follow* kar lo."), ("", "*Kal milte hain!*"),
]
HOOKS = {  # pill, head (cover/hook card lines [text, highlight]), spoken line (= caption), theme, hook n
 'A': ('🤫 SECRET', [["PRICE KOI EK", 0], ["INSAAN DECIDE", 1], ["NAHI KARTA", 0]], "Main ye batana toh nahi chahta tha, par... *share* ka price koi *ek insaan* decide nahi karta.", 'map', 1),
 'B': ('💪 MEHNAT', [["IS EK REEL MEIN", 0], ["KITNI MEHNAT", 1], ["LAGI HAI?", 0]], "Aap *believe* nahi karoge, is ek reel ko banane mein kitni *mehnat* lagi hai.", 'map', 7),
 'C': ('🏫 NOT IN SCHOOL', [["SCHOOL NE", 0], ["NAHI SIKHAYA:", 0], ["PRICE KYUN HILTA?", 1]], "Ye baat shayad aapko *school* mein nahi sikhayi gayi hogi, par... share ka *price* upar-neeche kyun hota hai?", 'sci', 3),
 'D': ('🔄 ULTA SACH', [["SHARE KA PRICE", 0], ["COMPANY NAHI,", 0], ["LOG DECIDE KARTE", 1]], "Ye baat aapki seekhi hui har cheez ki bilkul *ulti* hai: share ka price company nahi, *log* decide karte hain.", 'sci', 6),
 'E': ('🧗 DHAKKE', [["Buyers zyada =", 0], ["price upar", 1]], "Maine ye sab bahut *dhakke* kha ke seekha hai: *buyers zyada,* toh price *upar.*", 'hd2d', 2),
 'F': ('🔥 TURNING POINT', [["Haar maanne", 0], ["wala tha, par...", 0], ["Price ka sach samjha", 1]], "Main bas *haar* maanne wala tha, par tabhi samjha ki *price* asal mein upar-neeche kyun hota hai.", 'hd2d', 5),
}
def rd(p):
    with wave.open(p) as w: a = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, w.getnchannels())[:, 0]; return a, w.getframerate()
def wr(p, a, sr):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.astype('<i2').tobytes())
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())
src = open('/tmp/claude-0/s/192500004830/scratchpad/standalone/buildS.py').read()
exec(src[src.index('PAUSE_SECTION, PAUSE_SENT'):src.index('b, bsr = rd(')])   # PAUSE_*, toks, quiet_span, pace
# v2b (21 Dec, user: "still gaps and pauses" + "pacing medium, not too fast or too slow"): medium pauses; line breaks inside a sentence keep natural speech
PAUSE_SECTION, PAUSE_SENT, PAUSE_COMMA, PAUSE_LINE, PAUSE_WORD_MAX = .60, .45, .28, None, .26
b, bsr = rd(f'{base}/audio/body_fast_raw.wav')
LT = [toks(l) for _, l in LINES]; FLAT = [w for t in LT for w in t]; LID = [k for k, t in enumerate(LT) for _ in t]
wr(f'{base}/audio/body_raw.wav', b, bsr)
WA0 = walign.align(f'{base}/audio/body_raw.wav', FLAT)
def body_gap(i, g):
    if LID[i + 1] != LID[i]:
        k = LID[i + 1]; prev = LINES[k - 1][1].replace('*', '').strip()
        if LINES[k][0]: return PAUSE_SECTION
        if prev[-1:] in '.?!': return PAUSE_SENT
        if prev[-1:] in ',:;' or prev.endswith('...'): return PAUSE_COMMA if g > .1 else None
        return PAUSE_WORD_MAX if g > PAUSE_WORD_MAX else None
    if FLAT[i][-1:] in '.?!': return PAUSE_SENT
    if FLAT[i][-1:] in ',;:': return PAUSE_COMMA if g > .1 else None
    return PAUSE_WORD_MAX if g > PAUSE_WORD_MAX else None
nb, _ = pace(b, bsr, WA0, body_gap); wr(f'{base}/audio/body.wav', nb, bsr)
WB = walign.align(f'{base}/audio/body.wav', FLAT)
WO = walign.align(f'{base}/audio/body_v1.wav', FLAT); BDO = 61.76
K = [[0.0, 0.0]]
for (ns, ne), (os_, oe) in zip(WB, WO):
    for n_, o_ in ((ns, os_), (ne, oe)):
        if n_ > K[-1][0] + .01 and o_ > K[-1][1] + .01: K.append([round(n_, 3), round(o_, 3)])
WARP = K
fi = np.cumsum([0] + [len(t) for t in LT])
CAP = [(round(max(0, WB[fi[k]][0] - .06), 3), LINES[k][1]) for k in range(len(LT))]
BD = round(len(nb) / bsr + 2.6, 2); WARP.append([BD, BDO])
SEC = [(CAP[k][0], LINES[k][0]) for k in range(len(LINES)) if LINES[k][0]]
fix = lambda tx: re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', tx)
def mkcaps(caps, end, words, ntok, off=0):
    C = []; j = 0
    for k, (s, tx) in enumerate(caps):
        e = caps[k + 1][0] if k + 1 < len(caps) else end; n = ntok[k]
        C.append({'s': round(s + off, 3), 'e': round(e + off, 3), 'se': round(words[j + n - 1][1], 3), 't': fix(tx)}); j += n
    return C
GAP = .5; info = {}
for i, V in enumerate('ABCDEF'):
    pill, head, line, th, n = HOOKS[V]; hk = f'{base}/audio/hook{i+1}.wav'
    ha, hsr_ = rd(hk); HT = toks(line); HW = walign.align(hk, HT)
    ha, HW = pace(ha, hsr_, HW, lambda j, g: (PAUSE_COMMA if HT[j][-1:] in ',.?!;:' and g > .1 else (PAUSE_WORD_MAX if g > PAUSE_WORD_MAX else None)))
    hp = f'{base}/audio/hookp{i+1}.wav'; wr(hp, ha, hsr_); HW = walign.align(hp, HT); OFF = round(dur(hp) + GAP, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hp, '-i', f'{base}/audio/body.wav', '-filter_complex', f'[0]aresample=48000,apad=pad_dur={GAP}[h];[1]aresample=48000[b];[h][b]concat=n=2:v=0:a=1', '-ar', '48000', f'{base}/audio/voice_{V}.wav'], check=True)
    D = round(OFF + BD, 2); words = [[round(s, 3), round(e, 3)] for s, e in HW] + [[round(s + OFF, 3), round(e + OFF, 3)] for s, e in WB]
    caps = mkcaps([(0, line)], OFF, words, [len(HT)]) + mkcaps(CAP, BD, words[len(HT):], [len(t) for t in LT], OFF)
    secs = [{'a': 0, 'b': OFF, 'title': pill.split(' ', 1)[1]}] + [{'a': round(a + OFF, 3), 'b': round((SEC[k + 1][0] if k + 1 < len(SEC) else BD) + OFF, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
    tl = {'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'theme': th, 'combo': V, 'ver': V, 'off': OFF,
          'hook': {'n': n, 'pill': pill, 'head': head}, 'sections': secs, 'captions': caps, 'words': words}
    tl['warp'] = WARP; json.dump(tl, open(f'{base}/web/tl_{V}.json', 'w'), ensure_ascii=False); info[V] = (OFF, D)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{base}/audio/body.wav', '-ar', '48000', f'{base}/audio/voice_M.wav'], check=True)
words = [[round(s, 3), round(e, 3)] for s, e in WB]
caps = mkcaps(CAP, BD, words, [len(t) for t in LT])
secs = [{'a': round(a, 3), 'b': round(SEC[k + 1][0] if k + 1 < len(SEC) else BD, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
json.dump({'fps': 30, 'width': 1080, 'height': 1920, 'duration': BD, 'theme': 'map', 'combo': 'M', 'ver': 'M', 'off': 0, 'hook': None, 'sections': secs, 'captions': caps, 'words': words, 'warp': WARP}, open(f'{base}/web/tl_M.json', 'w'), ensure_ascii=False)
with open(f'{base}/timing.txt', 'w') as f:
    f.write(f'r45 · Day 3 "Share ka price upar-neeche kyun?"\nBODY CLOCK (seconds from body start; the hook plays before 0). BD = {BD} s (last 2.6 s = outro hold).\n')
    for k, (t, tx) in enumerate(CAP):
        if LINES[k][0]: f.write(f'\n== STATION: {LINES[k][0]} (starts {t})\n')
        f.write(f'{t:7.2f}  {tx}\n')
print('BD', BD, 'hooks', {k: v[0] for k, v in info.items()}, 'body', round(len(b)/bsr, 1), '->', round(len(nb)/bsr, 1))
