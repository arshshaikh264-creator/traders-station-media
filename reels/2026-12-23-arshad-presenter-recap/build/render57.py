# Reel 57 renderer: Arshad as presenter (still-photo puppet rig + procedural mouth), style-video edit
# (red gradient kinetic type, text-behind-subject, pixel squares, sparkles, red-framed cards,
# punch zooms, zoom-blur / swoosh / halftone / line-wipe / star-wipe transitions).
# Photos/cut-outs are private and NOT in the repo: CUT dir in scratchpad.
# usage: python3 render57.py frames <start> <end> <out.mp4> | cover <out.jpg> | still <t> <out.jpg>
import sys, os, math, json, subprocess
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rig import Arm, Close, env, ease

W, H, FPS = 1080, 1920, 30
DUR = 48.67
NF = int(round(DUR * FPS))
FD = '/usr/share/fonts/opentype/inter/'
F = {'black': FD + 'Inter-Black.otf', 'blackit': FD + 'Inter-BlackItalic.otf', 'xb': FD + 'Inter-ExtraBold.otf',
     'xbit': FD + 'Inter-ExtraBoldItalic.otf', 'semi': FD + 'Inter-SemiBold.otf', 'bold': FD + 'Inter-Bold.otf'}
RED = (215, 20, 30); DRED = (110, 7, 16); INK = (40, 24, 26); BG = (236, 232, 232)
VOICE = os.environ.get('R57_VOICE', '/tmp/claude-0/s/192500004830/scratchpad/r56/audio/voice_A.wav')

def font(k, s): return ImageFont.truetype(F[k], s)
def eob(p, k=1.70158):  # ease-out-back
    p = min(1, max(0, p)) - 1; return 1 + (k + 1) * p ** 3 + k * p ** 2
def eo(p): p = min(1, max(0, p)); return 1 - (1 - p) ** 3

# ---------------------------------------------------------------- compositing
def blend(dst, spr, x0, y0, a=1.0):
    h, w = spr.shape[:2]; X0, Y0 = max(0, x0), max(0, y0); X1, Y1 = min(W, x0 + w), min(H, y0 + h)
    if X1 <= X0 or Y1 <= Y0 or a <= 0: return
    s = spr[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0]; al = s[:, :, 3:4] * (a / 255.)
    d = dst[Y0:Y1, X0:X1]; d *= (1 - al); d += s[:, :, :3] * al

def place(dst, spr, cx, cy, s=1.0, ang=0.0, a=1.0):
    """draw sprite (float32 RGBA) centred at (cx,cy), scaled s, rotated ang degrees"""
    if a <= 0.004 or s <= 0.01: return
    h, w = spr.shape[:2]
    if abs(s - 1) < 1e-3 and abs(ang) < 1e-3:
        blend(dst, spr, int(round(cx - w / 2)), int(round(cy - h / 2)), a); return
    M = cv2.getRotationMatrix2D((w / 2, h / 2), -ang, s)
    r = 0.5 * math.hypot(w, h) * s + 2
    x0, y0 = int(cx - r), int(cy - r); bw = bh = int(2 * r) + 1
    M[0, 2] += cx - w / 2 - x0; M[1, 2] += cy - h / 2 - y0
    o = cv2.warpAffine(spr, M, (bw, bh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))
    blend(dst, o, x0, y0, a)

def to_f(img): return np.asarray(img, np.float32)

def grad_text(txt, fk, size, glow=True, top=DRED, bot=RED, pad=None, stroke=0, vbox=None):
    pad = pad or max(40, int(size * 0.4)); f = font(fk, size); l, t, r, b = f.getbbox(txt)
    if vbox:  # letter mode: advance-width box + word's vertical box (keeps baseline / commas right)
        t, b = vbox; w, h = int(math.ceil(f.getlength(txt))) + 2 * pad, b - t + 2 * pad
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).text((pad, pad - t), txt, font=f, fill=255)
    else:
        w, h = r - l + 2 * pad, b - t + 2 * pad
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).text((pad - l, pad - t), txt, font=f, fill=255)
    g = np.linspace(0, 1, h)[:, None, None]
    col = (np.array(top) * (1 - g) + np.array(bot) * g) * np.ones((1, w, 1))
    rgba = np.zeros((h, w, 4), np.float32); rgba[:, :, :3] = col; rgba[:, :, 3] = np.asarray(m, np.float32)
    if glow:
        gl = cv2.GaussianBlur(np.asarray(m, np.float32), (0, 0), size / 9) * 0.55
        out = np.zeros_like(rgba); out[:, :, :3] = (255, 60, 60); out[:, :, 3] = gl
        a1 = rgba[:, :, 3:4] / 255.; out[:, :, :3] = out[:, :, :3] * (1 - a1) + rgba[:, :, :3] * a1
        out[:, :, 3] = np.maximum(gl, rgba[:, :, 3]); rgba = out
    return rgba

def flat_text(txt, fk, size, col, pad=12):
    f = font(fk, size); l, t, r, b = f.getbbox(txt)
    im = Image.new('RGBA', (r - l + 2 * pad, b - t + 2 * pad), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((pad - l, pad - t), txt, font=f, fill=col + (255,)); return to_f(im)

def fit_size(txt, fk, maxw, start):
    s = start
    while s > 40:
        l, t, r, b = font(fk, s).getbbox(txt)
        if r - l <= maxw: return s
        s -= 6
    return s

# ---------------------------------------------------------------- elements
class Big:
    """huge red-gradient word, letter-by-letter reveal with overshoot + ghost"""
    def __init__(s, t0, t1, txt, y, fk='black', size=230, maxw=960, x=W / 2, stag=0.045, behind=False):
        s.t0, s.t1, s.y, s.x, s.stag, s.behind = t0, t1, y, x, stag, behind
        size = fit_size(txt, fk, maxw, size); f = font(fk, size)
        s.letters = []; total = f.getlength(txt); x0 = -total / 2; _, vt, _, vb = f.getbbox(txt)
        for i, ch in enumerate(txt):
            adv = f.getlength(txt[:i]); w = int(math.ceil(f.getlength(ch)))
            if ch.strip(): s.letters.append((x0 + adv + w / 2, grad_text(ch, fk, size, vbox=(vt, vb))))
    def draw(s, dst, t):
        if not (s.t0 <= t < s.t1 + 0.01): return
        out = min(1, max(0, (s.t1 - t) / 0.16)); exs = 0.85 + 0.15 * out
        for i, (dx, spr) in enumerate(s.letters):
            u = t - s.t0 - i * s.stag
            if u < 0: continue
            p = min(1, u / 0.30); sc = (1.65 - 0.65 * eob(p)) * exs; a = min(1, u / 0.10) * out
            yo = (1 - eo(p)) * -40 - (1 - out) * 30
            if u < 0.22: place(dst, spr, s.x + dx * sc, s.y + yo - 30 * (1 - u / .22), sc * 1.3, 0, 0.28 * (1 - u / 0.22) * out)
            place(dst, spr, s.x + dx * exs, s.y + yo, sc, 0, a)

class Lead:
    def __init__(s, t0, t1, txt, y, col=RED, fk='xb', size=58, x=W / 2):
        s.t0, s.t1, s.y, s.x = t0, t1, y, x; s.spr = flat_text(txt, fk, size, col); s.behind = False
    def draw(s, dst, t):
        if not (s.t0 <= t < s.t1): return
        p = eo((t - s.t0) / 0.25); out = min(1, (s.t1 - t) / 0.14)
        place(dst, s.spr, s.x, s.y + 28 * (1 - p), 1, 0, min(1, (t - s.t0) / 0.12) * out)

class Pill:
    def __init__(s, t0, t1, txt, x, y, size=44, bg=RED, fg=(255, 255, 255), ang=-3, fk='xb'):
        s.t0, s.t1, s.x, s.y, s.ang, s.behind = t0, t1, x, y, ang, False
        f = font(fk, size); l, t, r, b = f.getbbox(txt); pw, ph = r - l + 2 * size * 0.62, (b - t) + size * 0.9
        im = Image.new('RGBA', (int(pw) + 30, int(ph) + 30), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.rounded_rectangle([15, 15, 15 + pw, 15 + ph], radius=ph / 2, fill=bg + (255,))
        d.text((15 + pw / 2 - (r + l) / 2, 15 + ph / 2 - (b + t) / 2), txt, font=f, fill=fg + (255,))
        sh = im.split()[3].filter(ImageFilter.GaussianBlur(9)).point(lambda v: v * .35)
        base = Image.new('RGBA', im.size, (60, 0, 0, 0)); base.putalpha(sh); base = Image.alpha_composite(base, im)
        s.spr = to_f(base)
    def draw(s, dst, t):
        if not (s.t0 <= t < s.t1): return
        p = (t - s.t0) / 0.32; out = min(1, (s.t1 - t) / 0.12)
        place(dst, s.spr, s.x, s.y, eob(p, 2.4) * (0.9 + 0.1 * out), s.ang * (2 - eo(p)), min(1, p * 4) * out)

def card_img(w, h, draw_fn, border=RED):
    pad = 40; im = Image.new('RGBA', (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    sh = Image.new('L', im.size, 0); ImageDraw.Draw(sh).rounded_rectangle([pad + 6, pad + 16, pad + w + 6, pad + h + 16], 30, fill=90)
    sh = sh.filter(ImageFilter.GaussianBlur(14)); base = Image.new('RGBA', im.size, (40, 10, 12, 0)); base.putalpha(sh)
    d = ImageDraw.Draw(base); d.rounded_rectangle([pad, pad, pad + w, pad + h], 30, fill=(255, 255, 255, 255), outline=border + (255,), width=7)
    draw_fn(d, pad, pad, w, h); return to_f(base)

class Card:
    def __init__(s, t0, t1, x, y, spr, ang=-4, frm='left'):
        s.t0, s.t1, s.x, s.y, s.spr, s.ang, s.frm, s.behind = t0, t1, x, y, spr, ang, frm, False
    def draw(s, dst, t):
        if not (s.t0 <= t < s.t1): return
        p = (t - s.t0) / 0.38; out = min(1, (s.t1 - t) / 0.15)
        dx = (-1 if s.frm == 'left' else 1) * 160 * (1 - eo(p))
        place(dst, s.spr, s.x + dx, s.y + 30 * (1 - eo(p)), eob(p, 2.0) * (0.85 + 0.15 * out), s.ang + (1 - eo(p)) * s.ang * 2, min(1, p * 3) * out)

class Pix:
    """pixel-square glitch accents"""
    def __init__(s, t0, x, y, n=9, spread=(260, 90), seed=0, life=0.9):
        r = np.random.default_rng(seed); s.t0, s.behind = t0, False
        cols = [RED, DRED, (240, 90, 100), (190, 15, 30)]
        s.sq = [(x + r.uniform(-1, 1) * spread[0], y + r.uniform(-1, 1) * spread[1], int(r.choice([14, 18, 22, 28])),
                 cols[r.integers(4)], t0 + r.uniform(0, .25), r.uniform(.35, life)) for _ in range(n)]
        s.t1 = t0 + 1.3
    def draw(s, dst, t):
        if not (s.t0 <= t < s.t1): return
        for x, y, z, c, ta, li in s.sq:
            u = t - ta
            if 0 <= u < li and not (0.18 < u % 0.3 < 0.22):
                x0, y0 = int(x), int(y); a = 0.95
                dst[max(0, y0):max(0, y0 + z), max(0, x0):max(0, x0 + z)] = dst[max(0, y0):max(0, y0 + z), max(0, x0):max(0, x0 + z)] * (1 - a) + np.array(c, np.float32) * a

def star_burst(R=70, rays=8, col=RED):
    n = 2 * R + 20; im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im); c = n / 2
    for i in range(rays):
        a = 2 * math.pi * i / rays; L = R if i % 2 == 0 else R * 0.62; wdt = 0.16
        pts = [(c + math.cos(a) * L, c + math.sin(a) * L), (c + math.cos(a + wdt) * L * .18, c + math.sin(a + wdt) * L * .18),
               (c, c), (c + math.cos(a - wdt) * L * .18, c + math.sin(a - wdt) * L * .18)]
        d.polygon(pts, fill=col + (255,))
    return to_f(im)
SPARK = None
class Spark:
    def __init__(s, t0, x, y, R=60, life=1.1):
        global SPARK
        if SPARK is None: SPARK = star_burst()
        s.t0, s.t1, s.x, s.y, s.R, s.behind = t0, t0 + life, x, y, R, False
    def draw(s, dst, t):
        if not (s.t0 <= t < s.t1): return
        u = t - s.t0; p = eob(u / 0.3, 2.5); out = min(1, (s.t1 - t) / 0.25)
        place(dst, SPARK, s.x, s.y, p * out * s.R / 70, u * 90, 1)

class Chart:
    def __init__(s, t0, t1, x, y):
        P = [(9.25, 25608.10), (12.25, 25345.30), (12.75, 25247.85), (13.25, 25268.50), (14.25, 25375.95), (15.25, 25433.15), (15.48, 25446.30), (15.5, 25465.20)]
        cw, ch = 470, 380
        def fn(d, X, Y, w, h):
            d.text((X + 28, Y + 22), 'NIFTY 50 · 22 DEC', font=font('xb', 30), fill=INK + (255,))
            gx0, gx1, gy0, gy1 = X + 40, X + w - 40, Y + 95, Y + h - 70
            for k in range(4): yy = gy0 + k * (gy1 - gy0) / 3; d.line([gx0, yy, gx1, yy], fill=(232, 226, 226, 255), width=2)
            vx = lambda t: gx0 + (t - 9.25) / (15.5 - 9.25) * (gx1 - gx0); vy = lambda v: gy0 + (25640 - v) / (25640 - 25220) * (gy1 - gy0)
            pts = [(vx(t), vy(v)) for t, v in P]
            d.line(pts, fill=RED + (255,), width=8, joint='curve')
            for (px, py), lab, dy in [(pts[0], '~25,608', -44), (pts[2], '~25,248', 14), (pts[-1], '25,465', -46)]:
                d.ellipse([px - 11, py - 11, px + 11, py + 11], fill=DRED + (255,))
                tw = font('xb', 26).getlength(lab); d.text((min(max(px - tw / 2, X + 12), X + w - tw - 12), py + dy), lab, font=font('xb', 26), fill=INK + (255,))
            d.text((X + 28, Y + h - 46), 'Simplified · hourly points', font=font('semi', 22), fill=(120, 110, 110, 255))
        s.card = Card(t0, t1, x, y, card_img(cw, ch, fn), ang=-4, frm='left'); s.behind = False; s.t0, s.t1 = t0, t1
        s.P = P
    def draw(s, dst, t): s.card.draw(dst, t)

def info_card(title, value, sub, w=420, h=230, vcol=RED, vsize=74):
    def fn(d, X, Y, ww, hh):
        d.text((X + 28, Y + 22), title, font=font('xb', 32), fill=(90, 70, 72, 255))
        d.text((X + 26, Y + 68), value, font=font('black', vsize), fill=vcol + (255,))
        if sub: d.text((X + 28, Y + hh - 52), sub, font=font('semi', 28), fill=INK + (255,))
    return card_img(w, h, fn)

# ---------------------------------------------------------------- timeline (video seconds = voice seconds + 0.1)
TOPY = 300; LEADY = 150; SUBY = 440
def build_elements():
    E = []
    # HOOK 0-2.7
    E += [Lead(0.05, 1.32, 'Kal', LEADY), Big(0.22, 1.32, 'NIFTY', TOPY, size=250), Pill(0.7, 1.32, 'mein kya hua?', 540, 1265, size=56, ang=-3),
          Pix(0.25, 820, 250, seed=1), Spark(0.5, 160, 300)]
    E += [Lead(1.35, 2.68, 'Simple mein', LEADY), Big(1.42, 2.68, 'SAMJHO', TOPY, fk='blackit', size=230), Pix(1.45, 250, 420, seed=2), Spark(1.6, 930, 250, 50)]
    # 22 DEC 2.7-7.3
    E += [Lead(2.75, 7.25, '22 December', LEADY), Big(2.85, 7.25, '22 DEC', TOPY, fk='blackit', size=240), Pill(3.6, 7.25, 'TUESDAY', 540, SUBY + 10),
          Pix(2.95, 240, 260, seed=3), Pill(4.55, 5.72, 'din kaisa raha?', 540, 1265, size=52, bg=DRED, ang=-2), Spark(5.75, 900, 470, 55),
          Pill(5.74, 7.25, 'SIMPLE MEIN SAMJHO', 540, 1395, size=40, bg=DRED, ang=2)]
    # OPEN / LOW 7.3-13.7
    E += [Lead(7.3, 10.0, 'OPEN · upar khula', LEADY), Big(7.35, 10.0, '25,600+', TOPY, size=230), Pix(7.4, 860, 430, seed=4), Spark(7.5, 120, 250, 50),
          Chart(8.1, 13.65, 290, 830)]
    E += [Lead(10.05, 13.65, 'phisal ke · LOW', LEADY), Big(10.1, 13.65, '~25,250', TOPY, size=230), Pix(10.2, 220, 430, seed=5),
          Pill(11.0, 13.65, 'GIRAWAT', 830, 1190, ang=4)]
    # -360 (close-up) 13.7-17.25
    E += [Lead(13.72, 17.2, 'upar se lagbhag', LEADY), Big(13.78, 17.2, '\u2212360', TOPY, size=260), Lead(15.95, 17.2, 'points ki girawat', SUBY, col=INK, fk='xbit', size=56),
          Pix(13.9, 850, 250, seed=6), Spark(14.0, 150, 420, 60)]
    # recovery + close 17.25-24.15
    E += [Lead(17.3, 19.55, 'neeche se recover', LEADY), Big(17.35, 19.55, '200+', TOPY, size=250), Lead(18.4, 19.55, 'points wapas', SUBY, col=INK, fk='xbit', size=56),
          Pix(17.4, 820, 300, seed=7)]
    E += [Lead(19.6, 24.1, 'CLOSE', LEADY), Big(19.65, 24.1, '25,465', TOPY, size=250), Spark(19.8, 950, 230, 60), Pix(19.7, 200, 450, seed=8),
          Card(20.4, 24.1, 805, 1120, info_card('NIFTY 50 · CLOSE', '25,465.20', '\u221297.35 (\u22120.38%)', w=440, vsize=64), ang=4, frm='right'),
          Pill(22.15, 24.1, '\u221297 PTS · \u22120.38%', 540, SUBY + 5)]
    # 2nd day + drags 24.15-31.7
    E += [Lead(24.2, 27.25, 'lagaatar', LEADY), Big(24.25, 27.25, 'DOOSRA DIN', TOPY, fk='blackit', size=200),
          Big(25.45, 31.6, 'GIRAWAT', 610, fk='black', size=300, maxw=1040, behind=True, stag=0.05), Pix(24.35, 860, 450, seed=9),
          Card(26.0, 31.6, 230, 1215, info_card('AIRTEL', '\u2193 dabaav', 'sabse bade drags', w=380, h=210, vsize=60), ang=-5, frm='left'),
          Card(27.35, 31.6, 850, 1215, info_card('BANKS', '\u2193 dabaav', 'banking shares', w=380, h=210, vsize=60), ang=5, frm='right')]
    E += [Lead(27.3, 29.05, 'sabse zyada', LEADY), Big(27.35, 29.05, 'DABAAV', TOPY, fk='blackit', size=230),
          Lead(29.1, 31.6, 'aur crude oil', LEADY), Big(29.15, 31.6, 'CRUDE ~$90', TOPY, size=200), Lead(30.3, 31.6, 'chinta bani rahi', SUBY, col=INK, fk='xbit', size=52),
          Spark(29.3, 140, 470, 50), Pix(29.2, 900, 250, seed=10)]
    # levels 31.7-40.4
    E += [Lead(31.75, 40.35, 'dhyaan mein rakho', LEADY), Big(31.8, 40.35, '2 LEVELS', TOPY, size=240), Pix(31.9, 200, 260, seed=11), Spark(32.8, 920, 460, 55),
          Card(33.5, 40.35, 235, 860, info_card('NEECHE', '25,250', 'kal ka LOW', w=390, h=230), ang=-5, frm='left'),
          Card(36.9, 40.35, 845, 860, info_card('UPAR', '25,600', 'kal ka HIGH', w=390, h=230), ang=5, frm='right'),
          Lead(33.5, 40.35, '\u2193 support zone nahi, sirf level', 1395, col=INK, fk='semi', size=1) if False else Pix(33.6, 300, 1100, seed=12)]
    # prediction nahi (close-up) 40.4-43.5
    E += [Pill(40.42, 43.45, 'PREDICTION NAHI', 540, TOPY - 10, size=74, ang=-4), Lead(41.55, 43.45, 'sirf dekhne wale levels', SUBY - 20, col=INK, fk='xbit', size=56),
          Pix(40.5, 860, 200, seed=13), Spark(40.6, 150, 230, 55)]
    # CTA 43.5-48.67
    E += [Lead(43.5, 45.05, 'roz ka', LEADY), Big(43.55, 45.05, 'RECAP', TOPY, fk='blackit', size=260), Pill(44.3, 45.05, 'chahiye?', 540, 1265, size=56, ang=3),
          Pix(43.6, 830, 420, seed=14)]
    E += [Lead(45.1, 48.67, 'follow karo', LEADY), Big(45.15, 48.67, 'FOLLOW', TOPY, size=260), Pill(45.7, 48.67, '@arshad_76__', 540, 1330, size=58, ang=-2),
          Spark(45.4, 930, 250, 60), Pix(45.2, 180, 300, seed=15)]
    return E

# shots / camera
# Close-up photo dropped: Wav2Lip mouth is too soft at close-up size, so punch-ins use the wide (lip-synced) shot
SHOTS = [(0.0, 99, 'A')]
AKEYS = [(0, 1.24), (1.32, 1.0), (5.70, 1.16), (7.25, 1.0), (7.3, 1.08), (10.0, 1.24), (12.0, 1.0), (13.7, 1.42), (17.25, 1.1), (19.55, 1.26), (21.6, 1.0),
         (24.15, 1.0), (27.3, 1.15), (29.1, 1.0), (40.4, 1.42), (43.5, 1.3), (45.1, 1.45), (47.0, 1.0)]
CUTS = [2.70, 13.7, 17.25, 24.15, 40.4, 43.5, 45.1, 47.0]   # zoom-blur hits
STAR = 31.7
def shot_at(t):
    for a, b, k in SHOTS:
        if a <= t < b: return k, a
    return 'A', 47.0
def zoom_at(t):
    z = AKEYS[0][1]; prev = z
    for tk, zk in AKEYS:
        if t >= tk:
            p = (t - tk) / 0.16; zz = prev + (zk - prev) * eob(p, 1.2); z = zz; prev = zk
    return z

# pose: gestures / body / head / mouth
GEST = [(0.25, 'L'), (2.85, 'R'), (7.35, 'L'), (10.1, 'R'), (17.35, 'L'), (19.65, 'R'), (24.25, 'L'), (27.35, 'R'), (29.15, 'L'),
        (32.75, 'B'), (33.55, 'L'), (36.95, 'R'), (40.45, 'B'), (43.55, 'L'), (45.15, 'R')]
def load_cues():
    try:
        tl = json.load(open('/tmp/claude-0/s/192500004830/scratchpad/r56/ts/web/tl_A.json'))
        cs = tl.get('caps') or tl.get('captions') or tl.get('cues') or []
        return [c['start'] + 0.1 for c in cs if 'start' in c]
    except Exception: return []
NODS = [0.22, 1.42, 2.85, 5.75, 7.35, 10.1, 13.78, 17.35, 19.65, 22.15, 24.25, 25.45, 27.35, 29.15, 31.8, 33.55, 36.95, 40.45, 43.55, 45.15]

def mouth_curve():
    import wave
    w = wave.open(VOICE); sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels()
    a = np.frombuffer(w.readframes(n), np.int16).astype(np.float32).reshape(-1, ch).mean(1) / 32768
    X = np.fft.rfft(a); f = np.fft.rfftfreq(len(a), 1 / sr); X[(f < 250) | (f > 3500)] = 0; b = np.fft.irfft(X, len(a))
    out = np.zeros(NF); hop = sr / FPS
    for i in range(NF):
        tv = i / FPS - 0.1; c = int(tv * sr)
        if c < 0 or c >= len(b): continue
        seg = b[max(0, c - int(hop * .6)):c + int(hop * .6)]; out[i] = np.sqrt(np.mean(seg ** 2)) if len(seg) else 0
    ref = np.percentile(out[out > 0], 92); m = np.clip((out / ref - 0.10) / 0.8, 0, 1) ** 0.85
    sm = np.zeros_like(m); v = 0
    for i, x in enumerate(m): v = v + (x - v) * (0.75 if x > v else 0.5); sm[i] = v
    return sm
MOUTHC = None
def pose(t, fi):
    P = {}
    P['breath'] = 0.006 * math.sin(2 * math.pi * t / 3.7)
    P['lean'] = 0.9 * math.sin(2 * math.pi * t / 6.8 + .4)
    P['ux'] = 2.5 * math.sin(2 * math.pi * t / 9.1)
    head = 1.1 * math.sin(2 * math.pi * t / 5.3 + 1.0); hy = 0.0
    for tn in NODS:
        e = env(t, tn - 0.05, .14, .06, .32); hy += 4.5 * e; head += (1.4 if int(tn * 10) % 2 else -1.4) * e
    P['head'] = head; P['hy'] = hy
    for tg, side in GEST:
        e = env(t, tg - 0.1, .35, .75, .55)
        if e <= 0: continue
        k = 0.6 if side == 'B' else 1.0
        if side in 'LB': P['handL'] = P.get('handL', 0) - 9.5 * e * k; P['liftL'] = P.get('liftL', 0) - 11 * e * k; P['foreL'] = P.get('foreL', 0) - 2 * e * k
        if side in 'RB': P['handR'] = P.get('handR', 0) + 8 * e * k; P['liftR'] = P.get('liftR', 0) - 7 * e * k; P['foreR'] = P.get('foreR', 0) - 1.5 * e * k
        P['lean'] += 0.5 * e
    P['mouth'] = float(MOUTHC[min(fi, len(MOUTHC) - 1)]) if MOUTHC is not None else 0
    if os.environ.get('R57_LIP', '1') == '1': P['lipf'] = fi - 3  # voice is delayed 0.1 s in the mix
    return P

# ---------------------------------------------------------------- background / transitions
def make_bg():
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    v = 1 - 0.10 * (((xx - W / 2) / W) ** 2 + ((yy - 800) / H) ** 2)
    bg = np.stack([v * BG[0], v * BG[1], v * BG[2]], -1)
    g = np.zeros((H, W), np.float32)
    vpx, vpy = 540, 700
    for k in range(-14, 15):
        x1 = 540 + k * 170; cv2.line(g, (vpx, vpy), (int(x1 * 3 - 2 * vpx), int(H * 3 - 2 * vpy)), 1.0, 2)
    for yl in [1500, 1560, 1640, 1740, 1870]: cv2.line(g, (0, yl), (W, yl), 1.0, 2)
    g *= np.clip((yy - 1440) / 200, 0, 1)
    bg -= g[..., None] * 14
    sh = np.zeros((H, W), np.float32); cv2.ellipse(sh, (556, 1604), (420, 34), 0, 0, 360, 1, -1); cv2.ellipse(sh, (488, 1730), (95, 16), 0, 0, 360, 1, -1)
    sh = cv2.GaussianBlur(sh, (0, 0), 16); bg *= (1 - 0.22 * sh[..., None])
    return bg.astype(np.float32)

def zoom_blur(img, k, cx=W / 2, cy=H * 0.42):
    if k <= 0.01: return img
    acc = img.copy(); n = 6
    for i in range(1, n):
        s = 1 + 0.10 * k * i / n; M = np.float32([[s, 0, cx - s * cx], [0, s, cy - s * cy]])
        acc += cv2.warpAffine(img, M, (W, H), borderMode=cv2.BORDER_REFLECT)
    return acc / n

def star_poly(cx, cy, R, rot=0):
    pts = []
    for i in range(10):
        r = R if i % 2 == 0 else R * 0.47; a = -math.pi / 2 + i * math.pi / 5 + rot
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return np.array(pts, np.int32)

HT = None
def overlays_fx(dst, t):
    global HT
    # 2.7: red swoosh + pink halftone ring
    if 2.52 <= t < 3.05:
        u = (t - 2.52) / 0.33
        pts = np.array([(x, 1300 - 900 * (x / W) + 160 * math.sin(x / W * math.pi)) for x in np.linspace(-200, W + 200, 80)], np.float32)
        a0, a1 = int(80 * max(0, u - 0.45)), int(80 * min(1, u))
        if a1 > a0 + 1:
            lay = np.zeros((H, W), np.float32); cv2.polylines(lay, [pts[a0:a1].astype(np.int32)], False, 1.0, 34, cv2.LINE_AA)
            lay2 = cv2.GaussianBlur(lay, (0, 0), 10); al = np.clip(lay * .95 + lay2 * .5, 0, 1)[..., None]
            dst[:] = dst * (1 - al) + np.array(RED, np.float32) * al
        if t >= 2.66:
            if HT is None:
                yy, xx = np.mgrid[11:H:24, 11:W:24]; HT = (xx.ravel(), yy.ravel(), np.hypot(xx.ravel() - 540, yy.ravel() - 700))
            r = (t - 2.66) / 0.38 * 1500; lay = np.zeros((H, W), np.float32)
            sel = (HT[2] < r) & (HT[2] > r - 260)
            for x, y, dd in zip(HT[0][sel], HT[1][sel], HT[2][sel]):
                cv2.circle(lay, (int(x), int(y)), int(2 + 7 * (1 - (r - dd) / 260)), 1.0, -1, cv2.LINE_AA)
            al = (lay * 0.75)[..., None]; dst[:] = dst * (1 - al) + np.array((247, 150, 170), np.float32) * al
    # 24.15 vertical line wipe
    if 24.02 <= t < 24.32:
        u = (t - 24.02) / 0.3; x = int(-80 + u * (W + 160))
        for off, wd, a in [(0, 46, 1.0), (-70, 10, .6), (-120, 6, .4), (60, 8, .5)]:
            x0, x1 = max(0, x + off), min(W, x + off + wd)
            if x1 > x0: dst[:, x0:x1] = dst[:, x0:x1] * (1 - a) + np.array(RED, np.float32) * a
    # 31.7 star wipe
    if STAR - 0.32 <= t < STAR + 0.30:
        if t < STAR: u = (t - STAR + 0.32) / 0.32; cx, cy = -250 + u * 790, 1450 - u * 600; R = 90 + 2900 * u ** 2.2; rot = u * 1.5
        else: u = (t - STAR) / 0.30; cx, cy = 540 + u * 900, 850 - u * 500; R = 2990 * (1 - u) ** 2.0; rot = 1.5 + u
        lay = np.zeros((H, W), np.float32)
        for gk, ga in [(-0.12, .35), (-0.06, .6), (0, 1.0)]:
            cv2.fillPoly(lay, [star_poly(cx + gk * 900, cy - gk * 500, max(1, R * (1 + gk)), rot)], ga, cv2.LINE_AA)
        lay = cv2.GaussianBlur(lay, (0, 0), 6); al = np.clip(lay, 0, 1)[..., None]
        dst[:] = dst * (1 - al) + np.array((200, 16, 28), np.float32) * al

# ---------------------------------------------------------------- frame
class R57:
    def __init__(s):
        global MOUTHC
        s.arm, s.close = Arm(), Close(); s.bg = make_bg(); s.E = build_elements(); MOUTHC = mouth_curve()
        s.disc = flat_text('Educational only · Not investment advice', 'semi', 24, (120, 110, 112))
    def presenter(s, dst, t, fi, kind, z, seg0):
        P = pose(t, fi)
        if kind == 'A':
            spr = s.arm.frame(P); sc, ox, oy = 0.75, 540 - 577 * 0.75, 295; fx, fy = 573, 690
        else:
            spr = s.close.frame(P); sc, ox, oy = 1.2, 540 - 640 * 1.2, 1920 - 1254 * 1.2; fx, fy = 612, 900
            z = 1.0 + 0.05 * min(1, (t - seg0) / 3.5)
        Z = z
        M = np.float32([[Z * sc, 0, Z * ox + fx * (1 - Z)], [0, Z * sc, Z * oy + fy * (1 - Z)]])
        if Z * sc < 0.95: spr = cv2.GaussianBlur(spr, (0, 0), 0.45)
        o = cv2.warpAffine(spr, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0)).astype(np.float32)
        al = o[:, :, 3:4] / 255.; dst *= (1 - al); dst += o[:, :, :3] * al
        return Z, fx, fy
    def frame(s, fi):
        t = fi / FPS; kind, seg0 = shot_at(t); z = zoom_at(t) if kind == 'A' else 1.0
        if kind == 'A': fx, fy = 573, 690
        else: fx, fy = 612, 900
        Zb = z if kind == 'A' else 1.0 + 0.05 * min(1, (t - seg0) / 3.5)
        M = np.float32([[Zb, 0, fx * (1 - Zb)], [0, Zb, fy * (1 - Zb)]])
        dst = cv2.warpAffine(s.bg, M, (W, H), borderMode=cv2.BORDER_REPLICATE) if Zb != 1 else s.bg.copy()
        for e in s.E:
            if e.behind: e.draw(dst, t)
        s.presenter(dst, t, fi, kind, z, seg0)
        for e in s.E:
            if not e.behind: e.draw(dst, t)
        place(dst, s.disc, 540, 58, 1, 0, 0.85)
        k = 0
        for c in CUTS:
            d = abs(t - c); k = max(k, 1 - d / 0.12 if d < 0.12 else 0)
        if 2.55 < t < 2.9: k = max(k, 1 - abs(t - 2.70) / 0.2)
        dst = zoom_blur(dst, k)
        overlays_fx(dst, t)
        return np.clip(dst, 0, 255).astype(np.uint8)

def enc(out, start, end, r):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for fi in range(start, end): p.stdin.write(r.frame(fi).tobytes())
    p.stdin.close(); p.wait()

if __name__ == '__main__':
    cmd = sys.argv[1]; r = R57()
    if cmd == 'frames': enc(sys.argv[4], int(sys.argv[2]), min(NF, int(sys.argv[3])), r)
    elif cmd == 'still':
        for tt in sys.argv[2].split(','):
            Image.fromarray(r.frame(int(round(float(tt) * FPS)))).save(sys.argv[3].replace('%', tt), quality=90)

def cover(out):
    r = R57(); dst = r.bg.copy()
    P = {'head': 0, 'mouth': 0}; spr = r.close.frame(P)
    sc = 1.2; Z = 1.0; M = np.float32([[sc, 0, 540 - 640 * sc], [0, sc, 1920 - 1254 * sc + 60]])
    o = cv2.warpAffine(spr, M, (W, H), flags=cv2.INTER_LINEAR, borderValue=(0, 0, 0, 0)).astype(np.float32)
    Big(0, 99, 'NIFTY', 560, size=330, maxw=1040, behind=True).draw(dst, 5)
    al = o[:, :, 3:4] / 255.; dst *= (1 - al); dst += o[:, :, :3] * al
    for e in [Lead(0, 99, '22 DEC · market recap', 120, size=62), Big(0, 99, '\u221297 PTS', 290, size=250, fk='blackit'),
              Pill(0, 99, 'SIMPLE MEIN SAMJHO', 540, 1440, size=58, ang=-3), Pix(4.6, 880, 420, seed=3), Spark(4.6, 150, 200, 60)]:
        e.draw(dst, 5)
    Image.fromarray(np.clip(dst, 0, 255).astype(np.uint8)).save(out, quality=92)

if __name__ == '__main__' and sys.argv[1] == 'cover': cover(sys.argv[2])
