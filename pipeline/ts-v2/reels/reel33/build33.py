# Reel 33 · Day 1 v2 six-pack (hooks A-F) -> audio/voice_V.wav + web/tl_V.json
import json, subprocess, re
B = json.load(open('../r32/web/tl.json'))   # body timeline (captions, sections) of reel 32
GAP = .35
HOOKS = {
 'A': dict(n=1, theme='map', pill='🤫 SECRET', head=[["TRADING KA", 0], ["SABSE SIMPLE", 1], ["RAASTA", 1]],
   caps=[(0, "Main ye batana toh nahi chahta tha, par..."), (2.2, "trading zero se seekhne ka sabse *simple raasta* yahi hai.")]),
 'B': dict(n=7, theme='map', pill='💪 MEHNAT', head=[["IS EK REEL MEIN", 0], ["KITNI MEHNAT", 1], ["LAGI HAI?", 0]],
   caps=[(0, "Aap *believe* nahi karoge,"), (1.44, "is ek reel ko banane mein kitni *mehnat* lagi hai.")]),
 'C': dict(n=3, theme='sci', pill='🏫 NOT IN SCHOOL', head=[["SCHOOL MEIN", 0], ["NAHI SIKHAYA:", 0], ["TRADING KI ABCD", 1]],
   caps=[(0, "Ye baat shayad aapko *school* mein nahi sikhayi gayi hogi, par..."), (3.16, "trading ki *ABCD* bahut simple hai.")]),
 'D': dict(n=6, theme='sci', pill='🔄 ULTA SACH', head=[["MARKET", 0], ["KHATARNAK", 1], ["NAHI HAI", 0]],
   caps=[(0, "Ye baat aapki seekhi hui har cheez ki bilkul *ulti* hai:"), (3.39, "market *khatarnak nahi* hai.")]),
 'E': dict(n=2, theme='hd2d', pill='🧗 DHAKKE', head=[["Dhakke kha ke seekha,", 0], ["aapko ek reel", 1], ["mein milega", 1]],
   caps=[(0, "Maine ye sab bahut *dhakke* kha ke seekha hai,"), (2.39, "aapko bas *ek reel* mein mil jayega.")]),
 'F': dict(n=5, theme='hd2d', pill='🔥 TURNING POINT', head=[["Haar maanne", 0], ["wala tha, par...", 0], ["Zero se shuru", 1]],
   caps=[(0, "Main bas *haar* maanne wala tha,"), (1.74, "par tabhi maine trading ko *zero* se seekhna shuru kiya.")]),
}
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
for i, (V, h) in enumerate(HOOKS.items()):
    hk = f'audio/hook{i+1}.wav'; hd = dur(hk); OFF = round(hd + GAP, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hk, '-i', 'audio/body.wav', '-filter_complex', f'[0]apad=pad_dur={GAP}[h];[h][1]concat=n=2:v=0:a=1', '-ar', '48000', f'audio/voice_{V}.wav'], check=True)
    D = round(OFF + B['duration'], 2); words = speech(f'audio/voice_{V}.wav', dur(f'audio/voice_{V}.wav'))
    caps = []
    for k, (s, tx) in enumerate(h['caps']):
        e = h['caps'][k + 1][0] if k + 1 < len(h['caps']) else OFF
        sp = [b for a, b in words if s - .05 <= a < e - .05]; caps.append({'s': s, 'e': e, 'se': max(sp) if sp else e, 't': re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', tx)})
    caps += [{'s': round(c['s'] + OFF, 3), 'e': round(c['e'] + OFF, 3), 'se': round(c['se'] + OFF, 3), 't': c['t']} for c in B['captions']]
    secs = [{'a': 0, 'b': OFF, 'title': h['pill'].split(' ', 1)[1]}] + [{'a': round(c['a'] + OFF, 3), 'b': round(c['b'] + OFF, 3), 'title': c['title']} for c in B['sections']]
    tl = {'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'theme': h['theme'], 'ver': V, 'off': OFF, 'hook': {'n': h['n'], 'pill': h['pill'], 'head': h['head']},
          'sections': secs, 'captions': caps, 'words': words}
    json.dump(tl, open(f'web/tl_{V}.json', 'w'), ensure_ascii=False); print(V, h['theme'], 'hook', h['n'], 'OFF', OFF, 'D', D)
