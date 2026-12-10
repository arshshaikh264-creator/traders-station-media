"""Original 120 BPM music bed (Am-F-C-G), whooshes on line wipes, sidechain ducking under voice, final mix."""
import json, wave, numpy as np
from scipy.signal import butter, lfilter

sr = 48000
T = json.load(open('video/timeline.json')); L = T['L']; DUR = T['duration']
n = int(DUR * sr)
rng = np.random.default_rng(7)
t_all = np.arange(n) / sr

def rd(f):
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2).mean(1)
    assert w.getframerate() == sr, (f, w.getframerate())
    out = np.zeros(n); m = min(n, len(x)); out[:m] = x[:m]; return out

voice = np.zeros(n); sfx = np.zeros(n)
music = np.zeros(n)
def put(buf, t, x, g=1.0):
    i = int(t * sr)
    if i >= n: return
    x = x[:n - i]; buf[i:i + len(x)] += g * x
tt = lambda d: np.arange(int(d * sr)) / sr
bp = lambda x, lo, hi: lfilter(*butter(2, [lo / (sr / 2), hi / (sr / 2)], 'band'), x)
hp = lambda x, f: lfilter(*butter(2, f / (sr / 2), 'high'), x)
lp = lambda x, f: lfilter(*butter(2, f / (sr / 2), 'low'), x)

BPM = 104; beat = 60 / BPM; bar = 4 * beat
def kick():
    t = tt(0.35); f = 48 + 110 * np.exp(-t * 28); return np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 9)
def clap():
    t = tt(0.22); return bp(rng.standard_normal(len(t)), 900, 4000) * np.exp(-t * 22) * 1.6
def hat(open_=False):
    t = tt(0.18 if open_ else 0.05); return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * (14 if open_ else 70)) * 0.6
def saw(f, d):
    t = tt(d); return 2 * ((t * f) % 1) - 1
def pluck(f, d=0.22, bright=2200):
    t = tt(d); x = saw(f, d) * 0.6 + np.sin(2 * np.pi * f * t) * 0.4; return lp(x, bright) * np.exp(-t * 9)
def pad(fs, d):
    t = tt(d); x = sum(np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) for f in fs) / len(fs)
    env = np.minimum(1, t / 0.08) * np.minimum(1, (d - t) / 0.3); return x * env
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
# Am F C G (roots, chord tones)
prog = [(48, [55, 60, 64]), (43, [55, 59, 62]), (45, [57, 60, 64]), (41, [53, 57, 60])]
arp_pat = [0, 1, 2, 1, 2, 1, 0, 2]

reveal = 1e9            # "Aur aaj?" — the payoff line
gap0, gap1 = -9, -9  # silent beat before reveal
t = 0.0; b = 0
while t < DUR + bar:
    root, ch = prog[b % 4]
    intro = t < bar * 1 - 1e-6    # first bar lighter
    for k in range(4):
        bt = t + k * beat
        if gap0 <= bt < gap1: continue
        put(music, bt, kick(), 0.9)
        if k in (1, 3) and not intro: put(music, bt, clap(), 0.35)
        put(music, bt + beat / 2, hat(k == 3), 0.5)
        put(music, bt, hat(), 0.3)
    for e in range(8):  # bass eighths
        bt = t + e * beat / 2
        if gap0 <= bt < gap1: continue
        put(music, bt, pluck(mid(root), 0.2, 900), 0.55)
    if not intro:
        for e in range(8):  # arp 8ths
            bt = t + e * beat / 2
            if gap0 <= bt < gap1: continue
            put(music, bt, pluck(mid(ch[arp_pat[e]] + 12), 0.18, 3200), 0.16)
    p = pad([mid(m) for m in ch], bar);
    if not (gap0 - bar < t < gap1): put(music, t, p, 0.12)
    else:
        seg = p[:max(0, int((gap0 - t) * sr))]; put(music, t, seg, 0.12)
    t += bar; b += 1

music /= np.abs(music).max() + 1e-9
m2 = (music * 0.9 * 32767).astype(np.int16)
w = wave.open('music_only.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(m2.tobytes()); w.close(); print('music ok')
