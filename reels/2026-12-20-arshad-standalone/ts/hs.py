import numpy as np
SR = 48000; rng = np.random.default_rng(24)
def lpf(a, fc): X = np.fft.rfft(a); f = np.fft.rfftfreq(len(a), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(a))
def hpf(a, fc): X = np.fft.rfft(a); f = np.fft.rfftfreq(len(a), 1 / SR); X *= 1 / (1 + (fc / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(a))
def add(buf, sig, t, g=1.):
    i = int(t * SR); j = min(len(buf), i + len(sig))
    if 0 <= i < len(buf) and j > i: buf[i:j] += sig[:j - i] * g
tt = lambda d: np.arange(int(d * SR)) / SR
norm = lambda a: a / max(1e-9, np.max(np.abs(a))) * .9
noise = lambda d: rng.standard_normal(int(d * SR))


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
# cash register "ka-ching": drawer click + two bright bells
o = np.zeros(int(.8 * SR)); add(o, HS['click'], 0); add(o, tone(2093, .5), .05, .8); add(o, tone(2637, .6), .14, .9); HS['cash_register'] = norm(o)
