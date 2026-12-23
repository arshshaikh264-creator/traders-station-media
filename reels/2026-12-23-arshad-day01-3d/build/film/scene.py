import pathlib, skia, numpy as np
import engine
from engine import *
# keep photos at full resolution in vertical 1080 (the stock cap would shrink them to 770 px)
def _image(self, key, max_side=None):
    if key not in self.imgs:
        p = self.prep / key if "." in key else self.prep / "photos" / f"{key}.jpg"
        a = np.ascontiguousarray(np.asarray(Image.open(p).convert("RGBA")))
        self.imgs[key] = skia.Image.fromarray(a, colorType=skia.ColorType.kRGBA_8888_ColorType).withDefaultMipmaps()
    return self.imgs[key]
engine.Res.image = _image
GREEN, REDC, YEL, NAVY, OFF = (24, 200, 110), (232, 52, 62), (250, 204, 40), (13, 18, 32), (248, 248, 246)


import json, math
SW, SH = 1600, 1200                                   # drawing size of every street screen
def quad_to(c, src, pts):
    A = []; B = []
    for (x, y), (u, v) in zip(src, pts): A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
    m = np.linalg.solve(np.array(A, float), np.array(B, float)); M = skia.Matrix(); M.setAll(*[float(v) for v in m], 1.0); c.concat(M)
SM = skia.SamplingOptions(skia.CubicResampler.Mitchell())
def smooth(u): u = clamp(u); return u * u * u * (u * (6 * u - 15) + 10)
class Stage(Item):
    """All street scenes, drawn in frame units (1080 x 1920). Street and rider are separate layers: the street flows past
    while the rider stays put. Scenes change with a zoom through the rider, so the bike never leaves the frame."""
    z = 5; T = .55                                       # length of a scene change
    def __init__(self, doc, scenes): super().__init__(-1, sfx=False); self.doc, self.sc = doc, scenes; self.box = json.load(open(doc.dir / "assets" / "riders.json"))
    def zoom(self, s, t):
        ks = s["keys"]
        if t <= ks[0][0]: return ks[0][1:]
        for a, b in zip(ks, ks[1:]):
            if t < b[0]: u = smooth((t - a[0]) / (b[0] - a[0])); return tuple(p + (q - p) * u for p, q in zip(a[1:], b[1:]))
        return ks[-1][1:]
    def layer(self, c, res, s, t, extra, alpha):
        k = s["key"]; b = self.box[k]; ax, ay = (b[0] + b[2]) / 2 * 1080, (b[1] * .45 + b[3] * .55) * 1920   # rider centre
        z, dy, dx = self.zoom(s, t); z *= extra
        # keep the picture covering the frame: zoom about the rider, then clamp
        ox = clamp(ax - ax * z + (540 - ax) * .5 * min(1, (z - 1) * 3) + dx, 1080 - 1080 * z, 0); oy = clamp(ay - ay * z + dy, 1920 - 1920 * z, 0)
        c.saveLayerAlpha(None, int(255 * alpha)) if alpha < 1 else c.save()
        c.clipRect(skia.Rect.MakeWH(1080, 1920)); c.translate(ox, oy); c.scale(z, z)
        u = clamp((t - s["t0"]) / (s["t1"] - s["t0"])); fl = s["flow"]; vx, vy = s["vp"][0] * 1080, s["vp"][1] * 1920
        g = 1 + (abs(fl) - 1) * (u if fl > 0 else 1 - u) + (.004 if fl else 0)                # riding: the street grows (seen from behind) or falls back (seen from the front)
        c.save(); c.translate(vx, vy); c.scale(g, g); c.translate(-vx, -vy); R = skia.Rect.MakeWH(1080, 1920)
        c.drawImageRect(res.image(k + "_street.png"), R, SM)
        if s.get("quad"):
            c.save(); quad_to(c, [(0, 0), (SW, 0), (SW, SH), (0, SH)], [(x * 1080, y * 1920) for x, y in s["quad"]]); c.clipRect(skia.Rect.MakeWH(SW, SH), True); c.drawRect(skia.Rect.MakeWH(SW, SH), paint((8, 13, 26))); s["fn"](c, res, t); c.restore()
        c.restore()
        bob = 1.6 * math.sin(t * 9.1) + 1.1 * math.sin(t * 15.7 + 1); sway = .22 * math.sin(t * 1.9) + .10 * math.sin(t * 4.3)   # suspension and balance
        c.drawImageRect(res.image(k + "_shadow.png"), R, SM)
        c.save(); c.translate(ax, b[3] * 1920); c.rotate(sway); c.scale(1, 1 + bob * .0009); c.translate(-ax, -b[3] * 1920); c.drawImageRect(res.image(k + "_bike.png"), R, SM); c.restore()
        c.restore()
    def draw(self, c, res, t):
        k = res.scale * 3840 / 1080; c.save(); c.resetMatrix(); c.scale(k, k); T = self.T
        for i, s in enumerate(self.sc):
            if not (s["t0"] - T / 2 <= t < s["t1"] + T / 2): continue
            ui = 1 if i == 0 else clamp((t - s["t0"] + T / 2) / T); uo = 0 if i == len(self.sc) - 1 else clamp((t - s["t1"] + T / 2) / T)
            ex = 1 + .30 * (1 - smooth(.5 + ui / 2)) * 2 * (ui < 1) + .30 * smooth(uo / 2) * 2 * (uo > 0)
            self.layer(c, res, s, t, ex, 1 if i == 0 else smooth((ui - .34) / .32))
        c.restore()
def tx(c, res, s, x, y, sz, rgb=OFF, a=1, al="center", f="cond"): draw_text(c, res, s, x, y, sz, f, rgb, a, 0, al)
def pop(t, t0): return ramp(t, t0, .12), .86 + .14 * ease_out_back(ramp(t, t0, .35), 1.6)
def tile(c, x, y, w, h, rgb, t, t0, fn):
    a, s = pop(t, t0)
    if a <= 0: return
    c.save(); c.translate(x + w / 2, y + h / 2); c.scale(s, s); c.translate(-w / 2, -h / 2); c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeWH(w, h), 34, 34), paint(rgb, a)); fn(a); c.restore()
def candle(c, x, y, w, body, wick, rgb, a=1):
    c.drawRect(skia.Rect.MakeXYWH(x - 9, y - wick / 2, 18, wick), paint(rgb, a)); c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x - w / 2, y - body / 2, w, body), 12, 12), paint(rgb, a))
BLUE, AMB, VIO = (62, 124, 246), (238, 156, 26), (150, 92, 240)

def chunks(doc, lim=23):
    out = []
    for sg in doc.timing["segments"]:
        for s0, e0, txt in sg["caps"]:
            ws = txt.split(); n = sum(len(w) for w in ws); cur = []; t0 = s0; done = 0
            total = len(txt.replace("*", "")); k = max(1, math.ceil(total / lim)); goal = total / k
            for i, w in enumerate(ws):
                cur.append(w); done += len(w); L_ = len(" ".join(cur).replace("*", ""))
                nxt = len(ws[i + 1].replace("*", "")) + 1 if i + 1 < len(ws) else 0
                if not nxt or L_ + nxt > lim or L_ >= goal:
                    t1 = s0 + (e0 - s0) * done / n; out.append((t0, t1, " ".join(cur))); cur = []; t0 = t1
    return out
class Overlay(Item):
    """Captions and watermark, fixed to the frame (1080-wide units), no box."""
    z = 900
    def __init__(self, doc, ys): super().__init__(0, sfx=False); self.ch = chunks(doc); self.ys = ys      # ys: [(from time, caption height)]
    def draw(self, c, res, t):
        k = res.scale * 3840 / 1080; c.save(); c.resetMatrix(); c.scale(k, k)
        for blur, a in ((8, .55), (0, .92)): 
            f = res.font("labelm", 34); s = "@arshad_76__"; c.drawString(s, 56, 1425, f, paint((0, 0, 0) if blur else OFF, a, blur=blur or None))
        for s0, s1, txt in self.ch:
            s1 = min([s1] + [a - .06 for a, _ in self.ys if s0 + .25 < a < s1])      # a caption never crosses into the next scene
            if s0 <= t < s1:
                hot = False; ws = []
                for w in txt.split(): st = w.startswith("*"); hot = hot or st; ws.append((w.replace("*", ""), hot)); hot = hot and not (w.rstrip(".,?!:").endswith("*") and (len(w) > 1))
                f = res.font("cond", 66); sp = 20; tot = sum(f.measureText(w) for w, _ in ws) + sp * (len(ws) - 1)
                if tot > 960: f = res.font("cond", 66 * 960 / tot); sp *= 960 / tot; tot = 960
                u = ease_out_cubic(ramp(t, s0, .12)); y = [h for a, h in self.ys if s0 >= a - .3][-1] + 14 * (1 - u)
                for ps in range(2):
                    x = 540 - tot / 2
                    for w, h in ws:
                        if ps == 0: c.drawString(w, x, y + 4, f, paint((0, 0, 0), .8 * u, blur=9)); c.drawString(w, x, y + 3, f, paint((0, 0, 0), .75 * u, stroke=7))
                        else: c.drawString(w, x, y, f, paint(YEL if h else OFF, u))
                        x += f.measureText(w) + sp
        c.restore()

def build_film(doc):
    L, E, W = doc.L, doc.E, doc.W; f = Film(doc.duration, fps=60, look="night")
    f.look.update(grain=.006, glow=.06, vignette=.16, curve=.06, grade=(1.0, 1.0, 1.0)); f.fade_in = 0; f.fade_out = .5
    Q = {n: json.load(open(doc.dir / "assets" / f"quad_{n}.json")) for n in ("buysell", "types", "candle", "order")}
    def d_buysell(c, res, t):
        def b(a): tx(c, res, "SASTA", 60, 130, 92, OFF, a, "left", "labelm"); tx(c, res, "BUY", 60, 350, 230, OFF, a, "left")
        def s(a): tx(c, res, "MEHENGA", 60, 130, 92, OFF, a, "left", "labelm"); tx(c, res, "SELL", 60, 350, 230, OFF, a, "left")
        tile(c, 70, 330, 700, 420, (14, 156, 84), t, W(3, "sasta"), b); tile(c, 830, 330, 700, 420, (214, 38, 50), t, W(3, "mehenga"), s)
        if t < W(3, "sasta"): tx(c, res, "TRADING", 800, 560, 250); tx(c, res, "KYA HAI?", 800, 850, 250, YEL)
        else: tx(c, res, "TRADING", 800, 220, 170)
        a, z = pop(t, W(3, "profit") - .1)
        if a > 0: c.save(); c.translate(800, 1010); c.scale(z, z); tx(c, res, "= PROFIT", 0, 60, 250, YEL, a); c.restore()
    def d_types(c, res, t):
        tx(c, res, "MARKET KE 4 TYPE", 800, 180, 142)
        for i, (n, sub, col) in enumerate((("EQUITY", "shares", GREEN), ("F&O", "contracts", BLUE), ("COMMODITY", "gold · silver · oil", AMB), ("CRYPTO", "Bitcoin", VIO))):
            hot = t > W(10, "equity") - .1; x, y = 60 + (i % 2) * 755, 260 + (i // 2) * 460
            def g(a, n=n, sub=sub, col=col): c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(0, 0, 26, 420), 13, 13), paint(col, a)); tx(c, res, n, 70, 205, 150 if len(n) < 8 else 96, OFF, a, "left"); tx(c, res, sub, 70, 320, 82, col, a, "left", "labelm")
            c.saveLayerAlpha(None, 90 if hot and i else 255); tile(c, x, y, 725, 420, (26, 36, 62), t, L(6 + i), g); c.restore()
            if hot and i == 0: c.drawRRect(skia.RRect.MakeRectXY(skia.Rect.MakeXYWH(x, y, 725, 420), 34, 34), paint(YEL, ramp(t, W(10, "equity") - .1, .2), stroke=20))
    def d_candle(c, res, t):
        if t < L(13) - .1:
            tx(c, res, "CANDLE", 90, 190, 150, OFF, 1, "left"); u = ease_out_cubic(ramp(t, L(11) + .1, .5)); candle(c, 800, 640, 230, 480 * u, 940 * u, GREEN)
            for n, y, sd, tl in (("OPEN", 880, 1, "start"), ("HIGH", 180, 1, "upar"), ("LOW", 1100, -1, "neeche"), ("CLOSE", 400, -1, "close")):
                a = ramp(t, W(12, tl) - .1, .2); x0 = 800 + sd * (125 if n in ("OPEN", "CLOSE") else 20); x1 = 800 + sd * 230
                if a > 0: c.drawLine(x0, y, x0 + (x1 - x0) * a, y, paint(YEL, a, stroke=9)); tx(c, res, n, x1 + sd * 24, y + 46, 128, OFF, a, "left" if sd > 0 else "right")
        else:
            for x, y, col, n, sub, tl in ((430, 560, GREEN, "GREEN", "price upar", L(13)), (1170, 560, REDC, "RED", "price neeche", W(13, "red"))):
                a = ramp(t, tl - .1, .2)
                if a > 0: candle(c, x, 460, 220, 420, 720, col, a); tx(c, res, n, x, 985, 160, col, a); tx(c, res, sub, x, 1100, 90, OFF, a, "center", "labelm")
    def d_order(c, res, t):
        tx(c, res, "SAHI ORDER", 800, 170, 150)
        for i, (n, w, col) in enumerate((("SEEKHO", "seekho", GREEN), ("DEMAT ACCOUNT", "demat", BLUE), ("PRACTICE", "bina paise", AMB), ("REAL PAISA", "real paisa", REDC))):
            def g(a, i=i, n=n, col=col): c.drawCircle(105, 105, 72, paint(col, a)); tx(c, res, str(i + 1), 105, 142, 104, OFF, a); tx(c, res, n, 220, 150, 128, OFF, a, "left")
            tile(c, 70, 235 + i * 235, 1460, 210, (26, 36, 62), t, W(16, w) - .1, g)
    M = [0] + [L(i) - .12 for i in (2, 3, 4, 5, 11, 14, 16, 17, 18, 19)] + [doc.duration + 1]
    def sc(key, n, keys, flow, vp, fn=None): return dict(key=key, t0=M[n], t1=M[n + 1], keys=keys, flow=flow, vp=vp, fn=fn, quad=Q.get(key))
    S = [sc("day1", 0, [(0, 1.0, 0, 0), (1.5, 1.16, 0, -70), (3.6, 1.03, 0, 0)], -1.13, (.60, .60)),
         sc("closeup", 1, [(L(2) + .3, 1.0, 0, 0), (E(2), 1.20, 0, 0)], -1.14, (.30, .36)),
         sc("buysell", 2, [(L(3) + .3, 1.0, 0, 0), (W(3, "mehenga") + .3, 1.12, 40, 0), (W(3, "profit") - .3, 1.03, 0, 0), (E(3), 1.12, 40, 0)], 1.16, (.50, .62), d_buysell)]
    f.add(Stage(doc, S))
    f.add(Overlay(doc, [(M[0], 812), (M[1], 300), (M[2], 985)]))
    # soft sounds on the words that make something land
    for tt in [W(3, "sasta"), W(3, "mehenga")] + [L(i) for i in (6, 7, 8, 9)] + [W(12, w) for w in ("start", "upar", "neeche", "close")] + [L(13), W(13, "red")] + [W(16, w) for w in ("seekho", "demat", "bina paise", "real paisa")]: f.cue("pop", tt - .06, .7)
    for tt, g in ((0.05, .55), (W(3, "profit") - .1, .6), (W(10, "equity") - .1, .4), (L(18) + .45, .5)): f.cue("impact", tt, g)
    f.cam(0, 0, 0, 1); f.cam(doc.duration, 0, 0, 1)      # the frame itself is fixed: all movement is inside Stage
    for m in M[1:-1]: f.cue("whoosh", m - .25, .45)
    return f
