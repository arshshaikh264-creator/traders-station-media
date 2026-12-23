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
class Screen(Item):
    """Content drawn in perspective on the blank LED screen inside a street picture (four corners from the 3D render)."""
    z = 20
    def __init__(self, pr, quad, draw, doc, t_in=0): super().__init__(t_in, sfx=False); self.pr, self.q, self.fn, self.doc = pr, quad, draw, doc
    def bounds(self, res): return self.pr.bounds(res)
    def draw(self, c, res, t):
        pts = [self.doc.on(self.pr, *p) for p in self.q]; src = [(0, 0), (SW, 0), (SW, SH), (0, SH)]; A = []; B = []
        for (x, y), (u, v) in zip(src, pts): A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
        m = np.linalg.solve(np.array(A, float), np.array(B, float)); c.save(); M = skia.Matrix(); M.setAll(*[float(v) for v in m], 1.0); c.concat(M)
        c.clipRect(skia.Rect.MakeWH(SW, SH), True); c.drawRect(skia.Rect.MakeWH(SW, SH), paint((8, 13, 26))); self.fn(c, res, t); c.restore()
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
    def __init__(self, doc): super().__init__(0, sfx=False); self.ch = chunks(doc)
    def draw(self, c, res, t):
        k = res.scale * 3840 / 1080; c.save(); c.resetMatrix(); c.scale(k, k)
        for blur, a in ((8, .55), (0, .92)): 
            f = res.font("labelm", 34); s = "@arshad_76__"; c.drawString(s, 56, 1425, f, paint((0, 0, 0) if blur else OFF, a, blur=blur or None))
        for s0, s1, txt in self.ch:
            if s0 <= t < s1:
                hot = False; ws = []
                for w in txt.split(): st = w.startswith("*"); hot = hot or st; ws.append((w.replace("*", ""), hot)); hot = hot and not (w.rstrip(".,?!:").endswith("*") and (len(w) > 1))
                f = res.font("cond", 66); sp = 20; tot = sum(f.measureText(w) for w, _ in ws) + sp * (len(ws) - 1)
                if tot > 960: f = res.font("cond", 66 * 960 / tot); sp *= 960 / tot; tot = 960
                u = ease_out_cubic(ramp(t, s0, .12)); y = 274 + 14 * (1 - u)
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
    Wd, Hd = 3200, 3200 * 16 / 9; GX, GY = 3360, 5860; pos = {}
    def scene(k, i, t, row=0): pos[k] = (i * GX, row * GY); return f.add(Print(k, *pos[k], Wd, t_in=t, pin=False, border=.006, sfx=False))
    def at(t, k, fx, fy, z, rot=0): x, y = pos[k]; f.shot(t, x + (fx - .5) * Wd, y + (fy - .5) * Hd, z, rot, radius=6000 / z, strength=.0)
    for n, k in enumerate(("day1", "closeup", "buysell", "market", "types", "candle", "lean", "order", "day2")):
        row = n // 3; scene(k, n % 3 if row != 1 else 2 - n % 3, -1, row)          # snake path, so the wall is a 3 x 3 portrait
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
    for k, fn in (("buysell", d_buysell), ("types", d_types), ("candle", d_candle), ("order", d_order)): f.add(Screen([p for p in f.items if isinstance(p, Print) and p.key == k][0], Q[k], fn, doc))
    f.add(Overlay(doc))
    # camera: push in on the word that matters, pull back to the whole picture, glide to the next street
    F = 1.225                                          # picture fills the frame
    at(0, "day1", .5, .5, F); at(1.0, "day1", .54, .46, 1.42, .4); at(3.0, "day1", .5, .5, F)
    at(L(2) + .35, "closeup", .5, .5, F, .3); at(E(2) - .1, "closeup", .55, .47, 1.42, -.3)
    at(L(3) + .35, "buysell", .5, .5, F); at(W(3, "mehenga"), "buysell", .52, .43, 1.42, .3); at(E(3) - .2, "buysell", .5, .47, 1.28)
    at(L(4) + .4, "market", .5, .5, F); at(L(4) + 2.4, "market", .44, .44, 1.38, -.3); at(E(4) - .1, "market", .5, .5, F)
    at(L(5) + .45, "types", .5, .5, F); at(L(7), "types", .5, .44, 1.40, .3); at(E(9), "types", .5, .465, 1.36, -.2); at(E(10) - .1, "types", .49, .45, 1.42)
    at(L(11) + .45, "candle", .5, .5, F); at(W(12, "upar"), "candle", .48, .43, 1.44, .3); at(E(12), "candle", .48, .45, 1.38, -.2); at(E(13) - .1, "candle", .5, .5, F)
    at(L(14) + .5, "lean", .5, .5, F); at(L(14) + 4.2, "lean", .5, .54, 1.45, -.5); at(E(14), "lean", .5, .5, 1.28, .3); at(E(15) - .1, "lean", .5, .55, 1.5)
    at(L(16) + .5, "order", .5, .5, F); at(W(16, "bina paise"), "order", .53, .45, 1.42, .3); at(E(16) - .1, "order", .5, .5, F)
    f.shot(L(17) + 1.0, GX, GY, .372, 0, 60000, 0); f.shot(E(17) - .3, GX, GY, .395, 0, 60000, 0)
    at(L(18) + .5, "day2", .5, .5, F); at(E(18), "day2", .5, .46, 1.38, .3)
    at(L(19) + .5, "closeup", .5, .5, F); at(doc.duration, "closeup", .54, .48, 1.36)
    return f
