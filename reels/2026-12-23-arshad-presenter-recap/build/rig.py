# 2D puppet rig for Arshad's armchair cut-out: breathing, torso sway, head nods/tilts, small hand gestures.
# Backward-map displacement (cv2.remap) = sum of weighted rigid transforms; small motions only.
import numpy as np, cv2, math
from PIL import Image
CUT = '/tmp/claude-0/s/192500004830/scratchpad/r57/cut/'
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def env(t, t0, a=.35, h=.5, r=.5):  # attack-hold-release envelope 0..1
    if t < t0 or t > t0 + a + h + r: return 0.
    if t < t0 + a: return ease((t - t0) / a)
    if t < t0 + a + h: return 1.
    return 1 - ease((t - t0 - a - h) / r)
def blurmask(shape, polys=(), ellipses=(), sig=20):
    m = np.zeros(shape, np.float32)
    for p in polys: cv2.fillPoly(m, [np.array(p, np.int32)], 1.)
    for (cx, cy, rx, ry) in ellipses: cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 1., -1)
    return cv2.GaussianBlur(m, (0, 0), sig)

class Arm:
    def __init__(self):
        im = np.array(Image.open(CUT + 'arm.png').convert('RGBA'))
        self.img = im; H, W = im.shape[:2]; self.H, self.W = H, W
        pm = np.array(Image.open(CUT + 'arm_u2net_human_seg.png'))[:, :, 3].astype(np.float32) / 255
        pm = cv2.GaussianBlur(pm, (0, 0), 3)
        self.FX, self.FY = np.mgrid[0:H, 0:W].astype(np.float32)[::-1]
        q = 4; self.q = q; h4, w4 = H // q, W // q
        pm = cv2.resize(pm, (w4, h4), interpolation=cv2.INTER_AREA)
        yy, xx = (np.mgrid[0:h4, 0:w4].astype(np.float32) * q); self.xx, self.yy = xx, yy
        def bm(shape, polys=(), ellipses=(), sig=20):
            m = blurmask((H, W), polys, ellipses, sig); return cv2.resize(m, (w4, h4), interpolation=cv2.INTER_AREA)
        vert = np.clip((1130 - yy) / 230, 0, 1)                      # upper body fades out toward the hips
        self.w_upper = cv2.GaussianBlur(pm * vert, (0, 0), 3)
        self.w_torso = cv2.GaussianBlur(pm * np.clip((1060 - yy) / 160, 0, 1) * np.clip((yy - 600) / 60, 0, 1), (0, 0), 3.5)
        self.w_head = bm((H, W), ellipses=[(592, 440, 165, 215)], sig=16) * np.clip((660 - yy) / 70, 0, 1)
        self.w_head = np.clip(self.w_head * 1.15, 0, 1)
        # image-left hand (his right) on the knee + forearm
        self.w_handL = bm((H, W), polys=[[(296, 925), (395, 915), (470, 985), (465, 1075), (360, 1080), (300, 1010)]], sig=6) * pm
        self.w_foreL = bm((H, W), polys=[[(150, 930), (330, 915), (470, 990), (460, 1075), (180, 1050)]], sig=16) * pm
        # image-right hand (his left) on the armrest (below the watch)
        self.w_handR = bm((H, W), polys=[[(955, 955), (1095, 950), (1100, 1080), (1050, 1115), (965, 1100)]], sig=6) * pm
        self.w_foreR = bm((H, W), polys=[[(900, 760), (1110, 860), (1105, 1110), (950, 1105), (930, 900)]], sig=18) * pm
    @staticmethod
    def rot(xx, yy, px, py, ang, tx=0, ty=0, s=1.):
        c, s_ = math.cos(ang), math.sin(ang); dx, dy = xx - px, yy - py
        return (px + s * (c * dx - s_ * dy) + tx) - xx, (py + s * (s_ * dx + c * dy) + ty) - yy
    def frame(self, P):
        """P: dict of pose params -> RGBA uint8 frame."""
        xx, yy = self.xx, self.yy; DX = np.zeros_like(xx); DY = np.zeros_like(yy)
        def addT(w, d):
            nonlocal DX, DY; DX += w * d[0]; DY += w * d[1]
        # torso sway / lean about the hips; breathing scale about the belly
        addT(self.w_upper, self.rot(xx, yy, 600, 1180, math.radians(P.get('lean', 0)), P.get('ux', 0), P.get('uy', 0)))
        b = P.get('breath', 0)
        addT(self.w_torso, (np.zeros_like(xx) + (xx - 600) * b * .6, (yy - 1000) * b))
        addT(self.w_head, self.rot(xx, yy, 600, 625, math.radians(P.get('head', 0)), P.get('hx', 0), P.get('hy', 0)))
        addT(self.w_foreL, self.rot(xx, yy, 200, 995, math.radians(P.get('foreL', 0))))
        addT(self.w_handL, self.rot(xx, yy, 305, 965, math.radians(P.get('handL', 0)), 0, P.get('liftL', 0)))
        addT(self.w_foreR, self.rot(xx, yy, 960, 760, math.radians(P.get('foreR', 0))))
        addT(self.w_handR, self.rot(xx, yy, 1040, 955, math.radians(P.get('handR', 0)), 0, P.get('liftR', 0)))
        # backward map (first-order inverse of a small forward displacement)
        DX = cv2.resize(DX, (self.W, self.H)); DY = cv2.resize(DY, (self.W, self.H))
        mx = self.FX - DX; my = self.FY - DY
        src = apply_lip(self.img, 'arm', P) if 'lipf' in P else apply_mouth(self.img, MOUTH['arm'], P.get('mouth', 0))
        return cv2.remap(src, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0, 0, 0, 0))

class Close:
    def __init__(self):
        im = np.array(Image.open(CUT + 'close_isnet-general-use.png').convert('RGBA')); self.img = im
        H, W = im.shape[:2]; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); self.xx, self.yy = xx, yy
        self.w_head = np.clip(blurmask((H, W), ellipses=[(610, 330, 330, 360)], sig=30) * 1.2, 0, 1) * np.clip((700 - yy) / 120, 0, 1)
        self.w_body = np.clip((yy - 560) / 200, 0, 1)
    def frame(self, P):
        xx, yy = self.xx, self.yy
        a = math.radians(P.get('head', 0) * 1.3); c, s = math.cos(a), math.sin(a); dx, dy = xx - 640, yy - 640
        DX = self.w_head * ((640 + c * dx - s * dy + P.get('hx', 0)) - xx); DY = self.w_head * ((640 + s * dx + c * dy + P.get('hy', 0)) - yy)
        b = P.get('breath', 0); DY += self.w_body * (yy - 1254) * b * .8; DX += self.w_body * (xx - 640) * b * .5
        src = apply_lip(self.img, 'close', P) if 'lipf' in P else apply_mouth(self.img, MOUTH['close'], P.get('mouth', 0))
        return cv2.remap(src, xx - DX, yy - DY, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

# ---- procedural mouth (own code): jaw drop below the lip line + dark mouth interior + hint of teeth ----
MOUTH = {'arm': dict(cx=622, ly=511, hw=34, jaw=(622, 534, 36, 34), dmax=9.0),
         'close': dict(cx=710, ly=465, hw=68, jaw=(710, 508, 72, 66), dmax=16.0)}
def apply_mouth(img, M, m, cache={}):
    if m < 0.03: return img
    cx, ly, hw, (jx, jy, jrx, jry), dmax = M['cx'], M['ly'], M['hw'], M['jaw'], M['dmax']
    d = dmax * m
    x0, x1 = int(jx - jrx - 10), int(jx + jrx + 10); y0, y1 = int(ly - 25), int(jy + jry + 10)
    P = img[y0:y1, x0:x1].astype(np.float32)
    key = (id(img), x0, y0)
    if key not in cache:
        yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
        w = blurmask(img.shape[:2], ellipses=[(jx, jy, jrx, jry)], sig=max(4, jrx / 5))[y0:y1, x0:x1]
        below = np.clip((yy - ly + 2) / 5, 0, 1)
        cache[key] = (xx, yy, w * below)
    xx, yy, w = cache[key]
    out = cv2.remap(P, xx - x0, yy - y0 - w * d, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    # interior (drawn in the gap between upper lip and lowered lower lip)
    ow = hw * (0.62 + 0.2 * m); oh = d * 0.72
    ey = ly + d * 0.42
    r2 = ((xx - cx) / ow) ** 2 + ((yy - ey) / max(oh, 1)) ** 2
    inner = np.clip((1 - r2) / 0.55, 0, 1); inner = inner * inner * (3 - 2 * inner) * np.clip(m * 2.5, 0, 1)
    core = np.clip((1 - r2) / 0.9, 0, 1)[..., None]
    col = np.array([92, 46, 46], np.float32) * (1 - core) + np.array([28, 12, 14], np.float32) * core
    out[:, :, :3] = out[:, :, :3] * (1 - inner[..., None]) + col * inner[..., None]
    t2 = ((xx - cx) / (ow * 0.55)) ** 2 + ((yy - (ly + d * 0.16)) / max(d * 0.17, .6)) ** 2
    teeth = np.clip((1 - t2) / 0.6, 0, 1) * np.clip((m - .4) * 1.8, 0, 1) * .42
    out[:, :, :3] = out[:, :, :3] * (1 - teeth[..., None]) + np.array([182, 170, 160], np.float32) * teeth[..., None]
    res = img.copy(); res[y0:y1, x0:x1] = out.clip(0, 255).astype(np.uint8); return res

# ---- Wav2Lip lip-sync (free, local CPU): mouth-region patches pre-extracted from Wav2Lip GAN output on his own photo ----
W2L = '/tmp/claude-0/s/192500004830/scratchpad/w2l/'
LIP = {'arm': dict(box=(520, 440, 730, 620), c=(624, 522), r=(66, 50), sig=10),
       'close': dict(box=(540, 330, 900, 640), c=(714, 482), r=(92, 62), sig=12)}
_LP = {}
def _lip(name):
    if name not in _LP:
        L = LIP[name]; x0, y0, x1, y1 = L['box']
        pt = np.load(W2L + f'{name}_patch.npy', mmap_mode='r')
        yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
        m = (((xx - L['c'][0]) / L['r'][0]) ** 2 + ((yy - L['c'][1]) / L['r'][1]) ** 2 < 1).astype(np.float32)
        m = cv2.GaussianBlur(m, (0, 0), L['sig'])[..., None]
        _LP[name] = (pt, m)
    return _LP[name]
def apply_lip(img, name, P):
    pt, m = _lip(name); fi = int(P['lipf'])
    if fi < 0 or fi >= len(pt): return img
    x0, y0, x1, y1 = LIP[name]['box']
    patch = pt[fi].astype(np.float32)
    base = img[y0:y1, x0:x1, :3].astype(np.float32)
    # sharpen the 96px-upscaled Wav2Lip mouth and match colour to the sharp photo
    bl = cv2.GaussianBlur(patch, (0, 0), 1.6); patch = patch + 0.9 * (patch - bl)
    patch += (base.mean((0, 1)) - patch.mean((0, 1))) * 0.8
    out = img.copy(); out[y0:y1, x0:x1, :3] = (base * (1 - m) + patch * m).clip(0, 255).astype(np.uint8)
    return out
