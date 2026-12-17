# Reel 35 (Day 2 six-pack): procedural music bed (one per look) + house SFX cues, synthesized in-house (no third-party audio).
# usage: python3 synth27.py V   (run from the reel folder) -> audio/music_V.wav, audio/sfx_V.wav
import numpy as np, json, wave, sys
VS = sys.argv[1]; TL = json.load(open(f'web/tl_{VS}.json')); V = 'A' if VS == 'M' else VS; OFF = TL['off']; SR = 48000; DUR = TL['duration']; N = int(SR * DUR); rng = np.random.default_rng(24)
def write(p, a):
    a = np.clip(a, -1, 1); st = np.stack([a, a], 1)
    with wave.open(p, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
def lpf(a, fc): X = np.fft.rfft(a); f = np.fft.rfftfreq(len(a), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(a))
def hpf(a, fc): X = np.fft.rfft(a); f = np.fft.rfftfreq(len(a), 1 / SR); X *= 1 / (1 + (fc / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(a))
def add(buf, sig, t, g=1.):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < len(buf) and j > i: buf[i:j] += sig[:j - i] * g
tt = lambda d: np.arange(int(d * SR)) / SR
norm = lambda a: a / max(1e-9, np.max(np.abs(a))) * .9
noise = lambda d: rng.standard_normal(int(d * SR))

# ---------- house SFX kit (in-house versions of the brand.md roles) ----------
def sweep(d, f0, f1, k=4):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR)
HS = {}
t = tt(1.1); HS['deep_whoosh'] = norm(lpf(noise(1.1), 900) * np.sin(np.pi * t / 1.1) ** 2 + .5 * sweep(1.1, 140, 45) * np.exp(-t * 2.5))
t = tt(.04); HS['click'] = norm(hpf(noise(.04), 2500) * np.exp(-t * 180) + .6 * np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 220))
t = tt(.35); HS['quick_whoosh'] = norm(hpf(lpf(noise(.35), 5000), 600) * np.sin(np.pi * t / .35) ** 3)
t = tt(1.2); b = sweep(1.2, 110, 38) * np.exp(-t * 2.2); HS['vine_boom'] = norm(np.tanh(b * 3) + .2 * lpf(noise(1.2), 200) * np.exp(-t * 6))
t = tt(1.6); HS['riser'] = norm(hpf(noise(1.6), 300) * (t / 1.6) ** 2 * .5 + sweep(1.6, 200, 1400) * (t / 1.6) ** 2 * .5)
def shut():
    t = tt(.09); c = hpf(noise(.09), 1800) * np.exp(-t * 90); o = np.zeros(int(.22 * SR)); add(o, c, 0); add(o, c * .7, .11); return norm(o)
HS['camera_shutter'] = shut()
def tone(f, d, dec=6): t = tt(d); return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * dec)
o = np.zeros(int(.6 * SR)); add(o, tone(880, .4), 0); add(o, tone(1318, .45), .09); HS['right'] = norm(o)
t = tt(.5); HS['wrong'] = norm(lpf(np.sign(np.sin(2 * np.pi * 140 * t)) + np.sign(np.sin(2 * np.pi * 148 * t)), 1500) * np.minimum(1, (.5 - t) / .05) * .5)
t = tt(.5); HS['swish_zoom'] = norm(hpf(noise(.5), 1200) * np.sin(np.pi * t / .5) ** 2 * (1 + np.sin(2 * np.pi * 9 * t)) * .5)
def typing(d):
    o = np.zeros(int(d * SR)); r = np.random.default_rng(3); tk = 0
    while tk < d - .05: add(o, HS['click'] * (.5 + .5 * r.random()), tk); tk += .06 + r.random() * .06
    return o
HS['keyboard_typing'] = typing(.6)
o = np.zeros(int(1.4 * SR)); [add(o, tone(f, 1.0, 4) * .5, i * .07) for i, f in enumerate([1046, 1318, 1568, 2093, 2637])]; t = tt(1.4); HS['magic_reveal'] = norm(o + .25 * hpf(noise(1.4), 6000) * np.exp(-t * 3))
t = tt(.12); HS['pop'] = norm(np.sin(2 * np.pi * np.cumsum(300 + 900 * np.exp(-t * 40)) / SR) * np.exp(-t * 30))

# ---------- music bed per look (major, uplifting: I–V–vi–IV in D) ----------
BPM = 104; beat = 60 / BPM; mus = np.zeros(N)
prog = [(73.4, [293.7, 370.0, 440.0]), (55.0, [220.0, 277.2, 329.6]), (61.7, [246.9, 293.7, 370.0]), (49.0, [196.0, 246.9, 293.7])]
def kick(): t = tt(.4); f = 45 + 100 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
def hat(): t = tt(.05); return hpf(rng.standard_normal(len(t)), 7000) * np.exp(-t * 90) * .14
def snare(): t = tt(.22); return hpf(rng.standard_normal(len(t)), 1200) * np.exp(-t * 18) * .3 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30) * .2
def block(): t = tt(.08); return np.sin(2 * np.pi * 1100 * t) * np.exp(-t * 60) * .25
def bass(f, d):
    t = tt(d)
    if V == 'D': s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6) * 1.4                                     # tuba oom-pah
    elif V in 'CE': s = (2 * ((f * t) % 1) - 1) * .7                                                        # synth saw bass
    elif V == 'B': s = np.sin(2 * np.pi * f * t) * np.exp(-t * 3) * 1.2                                     # upright pluck
    else: s = np.sin(2 * np.pi * f * t) + .3 * np.sign(np.sin(2 * np.pi * f * t))
    return lpf(s, 420) * np.minimum(1, t / .01) * np.minimum(1, (d - t) / .04) * .42
def lead(f, d=.32):
    t = tt(d)
    if V == 'A': return (np.sin(2 * np.pi * f * t) + .4 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 9) * .09          # piano-ish pluck
    if V == 'B': return (np.sin(2 * np.pi * f * t) + .25 * np.sin(8 * np.pi * f * t)) * np.exp(-t * 3.5) * (1 + .3 * np.sin(2 * np.pi * 6 * t)) * .07  # vibraphone
    if V == 'C': return lpf((2 * ((f * t) % 1) - 1) * np.exp(-t * 5), 2800) * .07                                  # saw arp
    if V == 'D': return lpf(np.sign(np.sin(2 * np.pi * f * t)) * (1 + .2 * np.sin(2 * np.pi * 5 * t)), 1800) * np.minimum(1, t / .02) * np.exp(-t * 3) * .05  # clarinet-ish
    if V == 'E': return (np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 6))) * np.exp(-t * 5) * .08  # FM bell
    return (np.sin(2 * np.pi * f * t) + .5 * np.sign(np.sin(2 * np.pi * f * t)) * .3) * np.exp(-t * 6) * .08      # bright pluck
def pad(fs, d): t = tt(d); s = sum(np.sin(2 * np.pi * f * t) + np.sin(2 * np.pi * f * 1.006 * t + 1) for f in fs); return lpf(s, 1400) * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .6) * .03
end = TL['sections'][-1]['a']
for b in range(int(DUR / beat) + 1):
    t0 = b * beat
    if t0 >= DUR - 1.2: break
    root, ch = prog[(b // 4) % 4]; hot = t0 < OFF - .2 or 70.7 + OFF <= t0 < 82.4 + OFF or 103 + OFF <= t0 < 112 + OFF
    if V == 'D':
        add(mus, bass(root if b % 2 == 0 else root * 1.5, beat * .5), t0, 1); add(mus, block(), t0 + beat * .5, .9)
        for k, f in enumerate(ch): add(mus, lead(f * 2, beat * .45), t0 + beat * .5 + k * .02, .5)
        if b % 2 == 0: add(mus, lead(ch[(b // 2) % 3] * 4, beat * .9), t0, .8)
    else:
        add(mus, kick(), t0, .8 if (b % 2 == 0 or hot or V in 'CE') else 0)
        add(mus, hat(), t0 + beat * (.66 if V == 'B' else .5), .8)
        if (hot or V in 'CEF') and b % 2 == 1: add(mus, snare(), t0, .6)
        add(mus, bass(root, beat * .45), t0, .9); add(mus, bass(root, beat * .2), t0 + beat * .75, .5)
        for k in range(2): add(mus, lead(ch[[0, 2, 1, 2][(b * 2 + k) % 4]] * (1 if V != 'C' else 2)), t0 + k * beat / 2, 1)
        if b % 4 == 0: add(mus, pad(ch, 4 * beat), t0, 1.2)
fo = np.ones(N); a = int((DUR - 2.2) * SR); fo[a:] = np.linspace(1, 0, N - a) ** 1.5; mus *= fo; fi = int(.25 * SR); mus[:fi] *= np.linspace(0, 1, fi)
write(f'audio/music_{VS}.wav', norm(mus))

# ---------- SFX cues (reel 28 choreography) ----------
sfx = np.zeros(N); S = lambda n, t, g=1.: add(sfx, HS[n], t + OFF, g)
if OFF > 0: add(sfx, HS['vine_boom'], 0.05, .55); add(sfx, HS['pop'], .3, .4); add(sfx, HS['riser'], OFF - 1.6, .35); add(sfx, HS['deep_whoosh'], OFF - .2, .6)
else: add(sfx, HS['deep_whoosh'], 0.0, .4)
MOVES = [6.9, 12.4, 18.6, 23.3, 27.3, 31.7, 36.0, 42.6, 51.3, 57.5, 63.5, 70.2, 74.0, 82.4, 87.2, 93.6, 96.7, 99.7, 102.6, 107.8, 112.4]
for a in MOVES: S('quick_whoosh', a, .5)
R = [.15, 1.2, 2.4, 3.8, 4.7, 7.3, 7.8, 8.6, 9.3, 10.2, 10.9, 12.9, 14.4, 16.5, 19.0, 20.0, 22.4, 23.6, 24.4, 26.7, 27.6, 28.5, 31.0, 32.0, 33.0, 35.6, 36.4, 37.4, 38.1, 39.2, 40.7, 41.8, 43.0, 44.2, 45.9, 47.4, 49.4, 50.4, 51.8, 53.7, 56.0, 58.0, 59.7, 60.9, 62.8, 64.0, 66.1, 67.5, 69.0, 70.7, 71.3, 71.8, 74.4, 75.5, 77.8, 78.6, 80.8, 82.8, 83.3, 84.8, 87.0, 87.6, 89.2, 91.1, 92.3, 95.3, 97.4, 98.6, 101.6, 103.0, 104.4, 105.0, 106.3, 108.2, 109.0, 110.1, 111.1, 111.6, 112.8, 113.4, 114.2]
for t in R: S('pop', t, .42)
S('camera_shutter', 9.3, .5); S('magic_reveal', 16.5, .45); [S('click', a, .5) for a in (20.0, 24.4, 28.5, 33.0)]
S('swish_zoom', 38.1, .45); S('magic_reveal', 71.0, .5); S('swish_zoom', 78.6, .5); S('wrong', 81.0, .5); S('vine_boom', 81.05, .45)
S('wrong', 84.2, .45); S('right', 84.8, .5); S('click', 102.3, .6); S('right', 104.4, .45); S('wrong', 107.0, .45); S('magic_reveal', 109.0, .5)
S('click', 114.8, .7); S('right', 115.0, .5)
write(f'audio/sfx_{VS}.wav', norm(sfx)); print('ok')
