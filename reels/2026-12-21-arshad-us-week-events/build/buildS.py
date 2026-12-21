# usage: python3 buildS.py rNN   (run from scratchpad) -> rNN/audio/{body,hook1-6,voice_A-F}.wav, rNN/web/tl_A-F.json, rNN/timing.txt
# Standalone reels: 6 trial versions A-F (hook + body), slow pacing built into the body (pauses at caption breaks).
import sys, json, re, subprocess, wave, numpy as np
RN = sys.argv[1]; base = f'/tmp/claude-0/s/192500004830/scratchpad/{RN}'
exec(open('/tmp/claude-0/s/192500004830/scratchpad/standalone/scripts.py').read()); exec(open('/tmp/claude-0/s/192500004830/scratchpad/r4950tools/scripts_r4950.py').read()); S = R[RN]
SR = 24000
def rd(p):
    with wave.open(p) as w: a = np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, w.getnchannels())[:, 0]; return a, w.getframerate()
def wr(p, a, sr):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.astype('<i2').tobytes())
def sil(p, d=.12, n=-35):
    out = subprocess.run(['ffmpeg', '-v', 'info', '-i', p, '-af', f'silencedetect=n={n}dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    ev = re.findall(r'silence_(start|end): ([\d.]+)', out); r = []; st = None
    for k, v in ev:
        v = float(v)
        if k == 'start': st = v
        elif st is not None: r.append((st, v)); st = None
    return r
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())
# ---- hooks: split at the 5 longest silences
h, hsr = rd(f'{base}/audio/hooks_raw.wav'); HD = len(h) / hsr
hs = [s for s in sil(f'{base}/audio/hooks_raw.wav', .2) if s[0] > .3 and s[1] < HD - .1]
import itertools
lens = np.array([len(x[2]) for x in S['HOOKS']], float); spk = HD - sum(s[1] - s[0] for s in hs)
best = None
for comb in itertools.combinations(range(len(hs)), 5):
    ed = [0] + [x for j in comb for x in hs[j]] + [HD]; seg = np.array([ed[2 * i + 1] - ed[2 * i] for i in range(6)])
    exp = lens / lens.sum() * seg.sum()
    if seg.min() < 1.3: continue
    err = (((seg - exp) / exp) ** 2).sum() - .15 * sum(hs[j][1] - hs[j][0] for j in comb)
    if best is None or err < best[0]: best = (err, comb)
cut = [hs[j] for j in best[1]]
edges = [0] + [x for s in cut for x in s] + [HD]
import os
if os.path.exists(f'{base}/audio/hookcuts.json'):
    W = int(.02 * hsr); e = (h.astype(float) ** 2); bnd = []
    for t in json.load(open(f'{base}/audio/hookcuts.json')):
        c0 = int((t - .25) * hsr); best_ = min(range(c0, c0 + int(.5 * hsr) - W, W // 2), key=lambda k: e[k:k + W].mean()); bnd.append((best_ + W // 2) / hsr)
    edges = [0] + [x for t in bnd for x in (t, t)] + [HD]
for i in range(6):
    a, b = edges[2 * i], edges[2 * i + 1]; seg = h[int(a * hsr):int(b * hsr)]
    nz = np.where(np.abs(seg) > 300)[0]; seg = seg[max(0, nz[0] - int(.05 * hsr)):nz[-1] + int(.12 * hsr)]
    wr(f'{base}/audio/hook{i+1}.wav', seg, hsr)
# ---- body (v2, 20 Dec, user: "captions and voice not syncing" + "uneven pauses"):
# every word is force-aligned to the audio (tsa/tools/walign.py), every pause is set to a FIXED length by its kind,
# and captions are timed from the aligned words (no character-fraction guessing).
sys.path.insert(0, '/tmp/claude-0/s/192500004830/scratchpad/tsa/tools'); import walign
PAUSE_SECTION, PAUSE_SENT, PAUSE_COMMA, PAUSE_LINE, PAUSE_WORD_MAX = .60, .45, .28, None, .26   # MEDIUM pacing (user 21 Dec)
toks = lambda tx: tx.replace('*', '').split()
def quiet_span(a, e, s, sr):
    """Longest quiet run between word end e and next word start s (seconds); None if connected speech."""
    i0, i1 = int(max(0, e - .06) * sr), int((s + .06) * sr); seg = a[i0:i1].astype(float)
    if len(seg) < int(.03 * sr): return None
    fr = int(.01 * sr); n = len(seg) // fr
    if n < 3: return None
    rms = np.sqrt((seg[:n * fr].reshape(n, fr) ** 2).mean(1)); thr = max(np.sqrt((a.astype(float) ** 2).mean()) * .08, 60)
    best, cur = None, None
    for k, q in enumerate(rms < thr):
        if q and cur is None: cur = k
        if (not q or k == n - 1) and cur is not None:
            end = k + 1 if q else k
            if best is None or end - cur > best[1] - best[0]: best = (cur, end)
            cur = None
    if best is None or best[1] - best[0] < 4: return None
    return (i0 + best[0] * fr) / sr, (i0 + best[1] * fr) / sr
def pace(a, sr, WA, gap_target):
    """Rebuild audio a so each gap i (between word i and i+1) lasts gap_target(i, natural_gap) seconds (None = untouched).
    Returns new audio and the new [start, end] of every word."""
    pieces, cur, shift, out = [], int(max(0, WA[0][0] - .05) * sr), -max(0, WA[0][0] - .05), []
    sh = [0.0] * len(WA)
    for i in range(len(WA) - 1):
        sh[i] = shift; q = quiet_span(a, WA[i][1], WA[i + 1][0], sr)
        g = (q[1] - q[0]) if q else 0.0; tg = gap_target(i, g)
        if tg is None or q is None and tg <= 0: continue
        if q is None:  # no clean silence: insert at the quietest 10 ms near the boundary
            m = (WA[i][1] + WA[i + 1][0]) / 2; q = (m, m); g = 0.0
        if abs(tg - g) < .02: continue
        c0, c1 = int((q[0] + .03) * sr) if g > .06 else int(q[0] * sr), int((q[1] - .03) * sr) if g > .06 else int(q[1] * sr)
        keep = (c0 - int(q[0] * sr) + int(q[1] * sr) - c1) / sr
        pieces += [a[cur:c0], np.zeros(max(0, int((tg - keep) * sr)), a.dtype)]; cur = c1
        shift += (tg - keep) - (c1 - c0) / sr
    sh[-1] = shift
    end = min(len(a), int((WA[-1][1] + .3) * sr)); pieces.append(a[cur:end]); na = np.concatenate(pieces)
    return na, [[round(s + sh[i], 3), round(e + sh[i], 3)] for i, (s, e) in enumerate(WA)]
b, bsr = rd(f'{base}/audio/body_raw.wav')
LT = [toks(l) for _, l in S['LINES']]; FLAT = [w for t in LT for w in t]; LID = [k for k, t in enumerate(LT) for _ in t]
WA0 = walign.align(f'{base}/audio/body_raw.wav', FLAT)
def body_gap(i, g):
    if LID[i + 1] != LID[i]:
        k = LID[i + 1]; prev = S['LINES'][k - 1][1].replace('*', '').strip()
        return PAUSE_SECTION if S['LINES'][k][0] else (PAUSE_SENT if prev[-1:] in '.?!' else (PAUSE_COMMA if prev[-1:] in ',:;' or prev.endswith('...') else PAUSE_LINE))
    if FLAT[i][-1:] in '.?!': return PAUSE_SENT
    if FLAT[i][-1:] in ',;:': return PAUSE_COMMA if g > .1 else None
    return PAUSE_WORD_MAX if g > PAUSE_WORD_MAX else None
nb, WB = pace(b, bsr, WA0, body_gap); wr(f'{base}/audio/body.wav', nb, bsr)
WB = walign.align(f'{base}/audio/body.wav', FLAT)   # re-measure on the final audio
L = [l.replace('*', '') for _, l in S['LINES']]
fi = np.cumsum([0] + [len(t) for t in LT])
CAP = [(round(max(0, WB[fi[k]][0] - .06), 3), S['LINES'][k][1]) for k in range(len(LT))]
BD = round(len(nb) / bsr + 2.6, 2)  # 2.6 s outro hold after the last word
SEC = [(CAP[k][0], S['LINES'][k][0]) for k in range(len(L)) if S['LINES'][k][0]]

# ---- versions A-F
fix = lambda tx: re.sub(r'\*([^*]+)\*([.,:?!…]+)', r'*\1\2*', tx)
def mkcaps(caps, end, words, ntok, off=0):
    C = []; j = 0
    for k, (s, tx) in enumerate(caps):
        e = caps[k + 1][0] if k + 1 < len(caps) else end; n = ntok[k]
        C.append({'s': round(s + off, 3), 'e': round(e + off, 3), 'se': round(words[j + n - 1][1], 3), 't': fix(tx)}); j += n
    return C
THM = {'A': 'map', 'B': 'map', 'C': 'sci', 'D': 'sci', 'E': 'hd2d', 'F': 'hd2d'}; NUM = {'A': 1, 'B': 7, 'C': 3, 'D': 6, 'E': 2, 'F': 5}
GAP = .5
info = {}
for i, V in enumerate('ABCDEF'):
    pill, head, line = S['HOOKS'][i]; hk = f'{base}/audio/hook{i+1}.wav'
    ha, hsr_ = rd(hk); HT = toks(line); HW = walign.align(hk, HT)
    ha, HW = pace(ha, hsr_, HW, lambda j, g: (PAUSE_COMMA if HT[j][-1:] in ',.?!;:' and g > .1 else (PAUSE_WORD_MAX if g > PAUSE_WORD_MAX else None)))
    wr(hk, ha, hsr_); HW = walign.align(hk, HT); OFF = round(dur(hk) + GAP, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hk, '-i', f'{base}/audio/body.wav', '-filter_complex', f'[0]aresample=48000,apad=pad_dur={GAP}[h];[1]aresample=48000[b];[h][b]concat=n=2:v=0:a=1', '-ar', '48000', f'{base}/audio/voice_{V}.wav'], check=True)
    D = round(OFF + BD, 2); words = [[round(s, 3), round(e, 3)] for s, e in HW] + [[round(s + OFF, 3), round(e + OFF, 3)] for s, e in WB]
    caps = mkcaps([(0, line)], OFF, words, [len(HT)]) + mkcaps(CAP, BD, words[len(HT):], [len(t) for t in LT], OFF)
    secs = [{'a': 0, 'b': OFF, 'title': pill.split(' ', 1)[1]}] + [{'a': round(a + OFF, 3), 'b': round((SEC[k + 1][0] if k + 1 < len(SEC) else BD) + OFF, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
    tl = {'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'theme': THM[V], 'combo': V, 'ver': V, 'off': OFF,
          'hook': {'n': NUM[V], 'pill': pill, 'head': head}, 'sections': secs, 'captions': caps, 'words': words}
    subprocess.run(['mkdir', '-p', f'{base}/web']); json.dump(tl, open(f'{base}/web/tl_{V}.json', 'w'), ensure_ascii=False); info[V] = (OFF, D)
with open(f'{base}/timing.txt', 'w') as f:
    f.write(f'{RN} · {S["title"]}\nBODY CLOCK (seconds from body start; the hook plays before 0). Body length BD = {BD} s (last {2.6} s = outro hold).\n\n')
    for k, (t, tx) in enumerate(CAP):
        sec = S['LINES'][k][0]
        if sec: f.write(f'\n== STATION: {sec} (starts {t})\n')
        f.write(f'{t:7.2f}  {tx}\n')
print(RN, 'BD', BD, 'hooks', {k: v[0] for k, v in info.items()}, 'body', round(len(b)/bsr,1), '->', round(len(nb)/bsr,1))
