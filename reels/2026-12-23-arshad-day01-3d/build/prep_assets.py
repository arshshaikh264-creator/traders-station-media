# Rebuilds the two local-only inputs of the v2 scene (neither is committed):
#  1) web/fonts/InterBlackNO.ttf — Inter Black (OFL) with overlapping contours merged (fixes the broken "A"/"D" in 3D)
#  2) assets/rider_jacket.png    — rider texture of the CC BY model with bare skin repainted as a black leather jacket
# usage: python3 prep_assets.py <InterBlack.ttf> <biker.glb>   (needs fontTools, skia-pathops, numpy, scipy, Pillow)
import sys, json, struct, io
from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from PIL import Image; import numpy as np
from scipy.ndimage import binary_dilation, gaussian_filter
f = TTFont(sys.argv[1]); removeOverlaps(f); f.save("web/fonts/InterBlackNO.ttf")
d = open(sys.argv[2], "rb").read(); l = struct.unpack("<I", d[12:16])[0]; j = json.loads(d[20:20 + l]); b0 = 20 + l + 8
bv = j["bufferViews"][j["images"][0]["bufferView"]]; o = b0 + bv.get("byteOffset", 0)
a = np.asarray(Image.open(io.BytesIO(d[o:o + bv["byteLength"]])).convert("RGB")).astype(float); H, W, _ = a.shape
R, G, B = a[..., 0], a[..., 1], a[..., 2]; lum = .3 * R + .59 * G + .11 * B; yy, xx = np.mgrid[0:H, 0:W]
m = (R > G + 6) & (G >= B - 4) & (R - B > 22) & (lum > 35) & ~(yy > 775) & ~((xx > 690) & (yy < 140))
m |= (yy > 520) & (yy < 700) & (xx < 580) & (R > B + 10); m2 = binary_dilation(m, iterations=4)
sh = np.clip(.6 + .4 * lum / np.median(lum[m]), .45, 1.4); n = gaussian_filter(np.random.default_rng(1).normal(0, 1, (H, W)), 1.2) * 5
L = np.array([36, 34, 34.])[None, None, :] * sh[..., None] + n[..., None]; out = a.copy(); out[m2] = L[m2]
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save("assets/rider_jacket.png")
