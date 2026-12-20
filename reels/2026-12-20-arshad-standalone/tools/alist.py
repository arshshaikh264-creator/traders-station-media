#!/usr/bin/env python3
"""@arshad_76__ standalone reels in the Traders Station ts-v2 list-reel style (6 versions A-F -> kits A,A,B,B,C,C).
usage: python3 tsa/tools/alist.py rNN [setup|tl|scenes|synth|mix|all]
Reads rNN/ts/spec.py (same fields as ts-v2 tools/listreel.py; HOOKH/HOOKE keyed A-F; times: body seconds / hook seconds).
Voice + caption text come from the existing rNN/web/tl_V.json and rNN/audio/voice_V.wav."""
import sys, json, subprocess, importlib.util, os, re
SP = '/tmp/claude-0/s/192500004830/scratchpad'; TSA = f'{SP}/tsa'
N = sys.argv[1]; what = sys.argv[2] if len(sys.argv) > 2 else 'all'
R = f'{SP}/{N}/ts'; VERS = 'ABCDEF'; KIT = dict(zip(VERS, 'AABBCC'))
BPM = {'r40': 104, 'r41': 98, 'r42': 90, 'r43': 100, 'r44': 96}.get(N, 100)

def setup():
    for d in ('web/img', 'audio', 'out/final/zoom2', 'stills'): os.makedirs(f'{R}/{d}', exist_ok=True)
    for f in os.listdir(f'{TSA}/web'):
        if f in ('scenes.js', 'img') or f.startswith('tl_'): continue
        dst = f'{R}/web/{f}'
        if not os.path.lexists(dst): os.symlink(f'{TSA}/web/{f}', dst)
    for f in ('render.cjs',):
        if not os.path.lexists(f'{R}/{f}'): os.symlink(f'{TSA}/{f}', f'{R}/{f}')

def chunk(c, maxw=5, ws=None):
    toks = []
    for seg in re.split(r'(\*[^*]+\*)', c['t']):
        if not seg: continue
        em = seg.startswith('*')
        toks += [(w, em) for w in seg.replace('*', '').split()]
    groups, cur = [], []
    for i, tk in enumerate(toks):
        cur.append(tk); left = len(toks) - i - 1
        if (len(cur) >= maxw or (tk[0][-1] in ',.?!' and len(cur) >= 3)) and left >= 2: groups.append(cur); cur = []
    if cur:
        if groups and len(cur) == 1 and len(groups[-1]) < 6: groups[-1] += cur
        else: groups.append(cur)
    out = []
    if ws is not None and len(ws) == len(toks):  # v2: real aligned word times -> chunk shows as its first word is spoken
        j = 0
        for gi, g in enumerate(groups):
            txt = ' '.join(f'*{w}*' if em else w for w, em in g)
            out.append([round(c['s'] if gi == 0 else max(ws[j][0] - .06, out[-1][0] + .25), 3), txt]); j += len(g)
    else:
        tot = sum(len(''.join(w for w, _ in g)) + len(g) for g in groups); a, b = c['s'], c.get('se', c['e']); t = a
        for g in groups:
            txt = ' '.join(f'*{w}*' if em else w for w, em in g)
            out.append([round(t, 3), txt]); t += (b - a) * (len(''.join(w for w, _ in g)) + len(g)) / tot
    res = []
    for i, (s, txt) in enumerate(out):
        e = out[i + 1][0] if i + 1 < len(out) else c['e']
        res.append({'s': s, 'e': round(e, 3), 't': txt})
    return res

def tl():
    for v in VERS:
        S = json.load(open(f'{SP}/{N}/web/tl_{v}.json')); C = []; W = S.get('words') or []; j = 0
        ntot = sum(len(c['t'].replace('*', '').split()) for c in S['captions']); aligned = len(W) == ntot
        for c in S['captions']:
            n = len(c['t'].replace('*', '').split()); C += chunk(c, ws=W[j:j + n] if aligned else None); j += n
        C[0]['s'] = -0.4
        json.dump({'v': v, 'fps': 30, 'width': 1080, 'height': 1920, 'duration': S['duration'], 'bs': S['off'], 'cuts': [], 'captions': C},
                  open(f'{R}/web/tl_{v}.json', 'w'), indent=1)
        print(v, S['off'], S['duration'], len(C))

def spec():
    sp = importlib.util.spec_from_file_location('spec', f'{R}/spec.py'); S = importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
    if os.path.exists(f'{R}/tmap.json'):  # v2 re-paced voice: move every visual cue with its words (tools/tmap.py)
        import numpy as np; M = json.load(open(f'{R}/tmap.json'))
        def mk(P):
            P = np.array(P, float)
            def f(t):
                if t is None or t >= 900: return t
                if t <= P[-1][0]: return round(float(np.interp(t, P[:, 0], P[:, 1])), 3)
                return round(t + P[-1][1] - P[-1][0], 3)
            return f
        fb = mk(M['body'])
        S.BEATS = [[b[0], fb(b[1]), fb(b[2])] + list(b[3:]) for b in S.BEATS]
        S.HEADS = {k: [(fb(h[0]),) + tuple(h[1:]) for h in v] for k, v in S.HEADS.items()}
        S.BODYE = [[e[0], fb(e[1]), fb(e[2])] + list(e[3:]) for e in S.BODYE]
        if hasattr(S, 'RISERS'): S.RISERS = [fb(t) for t in S.RISERS]
        S.HOOKE = {V: [[e[0], mk(M['hook'][V])(e[1]), mk(M['hook'][V])(e[2])] + list(e[3:]) for e in L] for V, L in S.HOOKE.items()}
    return S

def scenes():
    S = spec(); src = open('/home/user/arshshaikh264-creator/traders-station-media/pipeline/ts-v2/tools/listreel.py').read()
    SCENE = re.search(r"SCENE = r'''(.*?)'''", src, re.S).group(1)
    SCENE = SCENE.replace('V = window.VER;', 'V = window.VER0;').replace('lockup("TRADERS", "station"', 'lockup("ARSHAD", "shaikh"')
    PIC = '''function pic(g, p) { const [nm, cx, cy, hh] = g; const im = IMG && IMG[nm]; if (!im) return; const ww = Math.min(hh * im.width / im.height, 940), h2 = ww * im.height / im.width, k = back(p);
  x.save(); x.translate(cx, cy); x.scale(k, k); x.globalAlpha *= eo(p); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 30; x.shadowOffsetY = 12;
  x.fillStyle = "#000"; x.beginPath(); x.roundRect(-ww / 2, -h2 / 2, ww, h2, 18); x.fill(); x.shadowColor = "transparent";
  x.beginPath(); x.roundRect(-ww / 2, -h2 / 2, ww, h2, 18); x.clip(); x.drawImage(im, -ww / 2, -h2 / 2, ww, h2); x.restore(); }
function el('''
    SCENE = SCENE.replace('function el(', PIC, 1).replace('  else if (k === "follow")', '  else if (k === "pic") pic(g, p);\n  else if (k === "follow")', 1)
    imgs = sorted(f[:-4] for f in os.listdir(f'{R}/web/img') if f.endswith('.jpg')); json.dump(imgs, open(f'{R}/web/img/list.json', 'w'))
    SCENE = SCENE.replace('(generated by tools/listreel.py)', '(@arshad_76__, generated by tsa/tools/alist.py)')
    assert 'window.VER0' in SCENE and '"ARSHAD"' in SCENE
    hd = {k: [list(x) for x in v] for k, v in S.HEADS.items()}
    js = SCENE % dict(N=N, TITLE=S.TITLE, BEATS=json.dumps(S.BEATS), HEADS=json.dumps(hd), HOOKH=json.dumps(S.HOOKH, ensure_ascii=False),
                      HOOKE=json.dumps(S.HOOKE, ensure_ascii=False), BODYE=json.dumps(S.BODYE, ensure_ascii=False), TOTAL=len(S.BEATS), HL=json.dumps(S.TITLE.upper()[:24]))
    open(f'{R}/web/scenes.js', 'w').write(js); print('scenes.js written')

def synth():
    import numpy as np, wave
    sys.path.insert(0, f'{TSA}/tools'); from hs import HS
    S = spec()
    for V in VERS:
        K = KIT[V]; TL = json.load(open(f'{R}/web/tl_{V}.json')); SR = 48000; DUR = TL['duration']; Nn = int(SR*DUR); bs = TL['bs']; rng = np.random.default_rng(4 + VERS.index(V))
        B = lambda v: bs + v
        def write(p, s):
            s = np.clip(s, -1, 1); w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((s*32767).astype(np.int16).tobytes()); w.close()
        tt = lambda d: np.arange(int(d*SR))/SR
        def lpf(s, fc): X = np.fft.rfft(s); fr = np.fft.rfftfreq(len(s), 1/SR); X *= 1/(1+(fr/fc)**4); return np.fft.irfft(X, len(s))
        def hpf(s, fc): X = np.fft.rfft(s); fr = np.fft.rfftfreq(len(s), 1/SR); X *= 1/(1+(fc/np.maximum(fr,1))**4); return np.fft.irfft(X, len(s))
        def add(buf, sig, t, g=1.):
            i = int(t*SR)
            if i < 0: sig = sig[-i:]; i = 0
            n = min(len(sig), len(buf)-i)
            if n > 0: buf[i:i+n] += sig[:n]*g
        def kick(): t = tt(.45); fq = 42+95*np.exp(-t*28); return np.sin(2*np.pi*np.cumsum(fq)/SR)*np.exp(-t*7)
        def hat(): t = tt(.05); return hpf(rng.standard_normal(len(t)), 7000)*np.exp(-t*90)*.14
        def snare(): t = tt(.25); return hpf(rng.standard_normal(len(t)), 1200)*np.exp(-t*20)*.3+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.2
        def bass(fq, d): t = tt(d); s = np.sign(np.sin(2*np.pi*fq*t))*.5+np.sin(2*np.pi*fq*t); return lpf(s, 300 if K != 'B' else 500)*np.minimum(1, t/.01)*np.minimum(1, (d-t)/.04)*.42
        def lead(fq, d=.35):
            t = tt(d); s = (np.sin(2*np.pi*fq*t)+.3*np.sin(4*np.pi*fq*t))*np.exp(-t*7)*.09
            if K == 'C': s = (np.sign(np.sin(2*np.pi*fq*t))*.6)*np.exp(-t*9)*.06
            return s
        def pad(fs, d): t = tt(d); s = sum(np.sin(2*np.pi*q*t)+np.sin(2*np.pi*q*1.006*t+1) for q in fs); return lpf(s, 1200)*np.minimum(1, t/.8)*np.minimum(1, (d-t)/.8)*.035
        bpm = BPM + {'A': 0, 'B': 6, 'C': 4, 'D': 10, 'E': -4, 'F': 2}[V]; beat = 60/bpm
        progs = [[(36.7,[146.8,174.6,220]),(29.1,[116.5,146.8,174.6]),(32.7,[130.8,164.8,196]),(27.5,[110,138.6,164.8])],
                 [(32.7,[130.8,155.6,196]),(25.96,[103.8,130.8,155.6]),(38.9,[155.6,196,233.1]),(29.1,[116.5,146.8,174.6])]]
        prog = progs[VERS.index(V) % 2]
        mus = np.zeros(Nn); turn = B(getattr(S, 'TURN', 1e9)); q = B(getattr(S, 'Q', 1e9))
        for b in range(int(DUR/beat)+1):
            t0 = b*beat
            if t0 >= DUR-1.5: break
            if q-.05 <= t0 < q+1.0: continue
            root, ch = prog[(b//4) % 4]; hot = t0 >= turn
            add(mus, kick(), t0, .8 if (b % 2 == 0 or hot) else 0)
            add(mus, hat(), t0+beat*.5, .8)
            if hot and b % 2 == 1: add(mus, snare(), t0, .6)
            add(mus, bass(root, beat*.45), t0, .9); add(mus, bass(root, beat*.2), t0+beat*.75, .5)
            for k in range(2): add(mus, lead(ch[[0,2,1,2][(b*2+k) % 4]]*(2 if K != 'C' else 4)), t0+k*beat/2, 1)
            if b % 4 == 0: add(mus, pad(ch, 4*beat), t0, 1.2)
        fo = np.ones(Nn); a = int((DUR-2.5)*SR); fo[a:] = np.linspace(1, 0, Nn-a)**1.5; mus *= fo; fi = int(.3*SR); mus[:fi] *= np.linspace(0, 1, fi)
        import glob as _g
        rf = _g.glob(f'{SP}/refmus/{N}_ref_(Instrumental)*.wav')
        if rf:  # user (20 Dec): "Also use the background music" -> the reference's own music, separated from its voice
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', rf[0], '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
            src = np.frombuffer(raw, np.float32).astype(float); src = src[int(.3*SR):]; xf = int(1.0*SR); m = np.zeros(Nn); pos = 0
            ramp = np.linspace(0, 1, xf)
            while pos < Nn:
                seg = src.copy()
                if pos > 0: seg[:xf] *= ramp; m[pos:pos+xf] *= 1 - ramp[:max(0, min(xf, Nn-pos))] if pos+xf <= Nn else 1
                n = min(len(seg), Nn-pos); m[pos:pos+n] += seg[:n]; pos += len(seg) - xf
            mus = m * fo; mus[:fi] *= np.linspace(0, 1, fi)
        mus = mus/np.max(np.abs(mus))*.9; write(f'{R}/audio/music_{V}.wav', mus)
        sfx = np.zeros(Nn); Sx = lambda n, t, g=1.: add(sfx, HS[n], t, g)
        def riser_to(t_end, d=1.0, g=.5): s = HS['riser']; s = s[-int(d*SR):] if len(s) > d*SR else s; add(sfx, s, t_end-len(s)/SR, g)
        Sx('deep_whoosh', 0, 1.0); Sx('camera_shutter', bs-.04, .75)
        for bt in S.BEATS[1:]: Sx('camera_shutter', B(bt[1])-.04, .6)
        last = [-9]
        def ev(kind, t, args):
            if t - last[0] < .22: return
            last[0] = t
            if kind == 'stamp': Sx('vine_boom', t, .75)
            elif kind == 'num': Sx('cash_register' if any(c in str(args[0]) for c in '₹$') else 'swish_zoom', t, .6)
            elif kind == 'mark': Sx('right' if args[0] else 'wrong', t, .65)
            elif kind == 'burst': Sx('vine_boom', t, .6)
            elif kind in ('tag', 'card'): Sx('click', t, .5)
            elif kind in ('icon', 'flag'): Sx('quick_whoosh', t, .45)
            elif kind == 'follow': Sx('quick_whoosh', t, .7); Sx('right', t+.2, .6)
        for e in sorted(S.HOOKE.get(V, []), key=lambda e: e[1]): ev(e[0], max(.05, e[1]), e[3:])
        last[0] = -9
        for e in sorted(S.BODYE, key=lambda e: e[1]): ev(e[0], B(e[1]), e[3:])
        for t in getattr(S, 'RISERS', []): riser_to(B(t))
        sfx = sfx/np.max(np.abs(sfx))*.9; write(f'{R}/audio/sfx_{V}.wav', sfx); print(V, 'audio ok', bpm)

def mix():
    for V in VERS:
        D = json.load(open(f'{R}/web/tl_{V}.json'))['duration']; A = f'{R}/audio'
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{SP}/{N}/audio/voice_{V}.wav', '-i', f'{A}/music_{V}.wav', '-i', f'{A}/sfx_{V}.wav', '-filter_complex',
            f'[0]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:{D},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,volume=1.6,asplit[v][vk];'
            '[1]aresample=48000,aformat=channel_layouts=stereo,volume=0.70[m];[m][vk]sidechaincompress=threshold=0.08:ratio=2.5:attack=30:release=400[md];'
            '[2]aresample=48000,aformat=channel_layouts=stereo,volume=0.42[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11,adelay=100|100[o]',
            '-map', '[o]', '-ar', '48000', f'{A}/fmix_{V}.wav'], check=True)
        print(V, 'mix ok')

for k, fn in (('setup', setup), ('tl', tl), ('scenes', scenes), ('synth', synth), ('mix', mix)):
    if what in (k, 'all'): fn()
