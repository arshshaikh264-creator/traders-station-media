// C · HD-2D — pixel-art diorama world (low-res, nearest-neighbour) + depth-of-field, bloom, light shafts; crisp Swiss UI on top
import { W, H, COL, cl, eo, lerp, x, setCtx, T, rng } from "./core.js";
import { makeKit } from "./base.js";
const LW = 270, LH = 480, OUT = "#1A1020";
let lo, lx, main, BLUR, bx, DUST = [];
const NAMES = { "356": "INDIA", "586": "PAKISTAN", "144": "SRI LANKA", "050": "BANGLADESH", "524": "NEPAL" };
const OFF = { "356": [-60, 120], "586": [80, 60], "144": [0, 0], "050": [0, 0], "524": [0, 0] };
const S = {
  dash: [12, 12], bld: "#3A2F4A", bld2: "#4B3A5E", win: "rgba(255,200,110,.85)", tagFill: "#F2C14E",
  init() {
    lo = document.createElement("canvas"); lo.width = LW; lo.height = LH; lx = lo.getContext("2d");
    BLUR = document.createElement("canvas"); BLUR.width = W; BLUR.height = H; bx = BLUR.getContext("2d");
    const r = rng(5); for (let i = 0; i < 60; i++) DUST.push([r() * 1000 + 40, 300 + r() * 1150, r() * 2.5 + 1, r() * 6.28, r() * .6 + .2]);
  },
  outline(build, fill, lw = 1, path) {
    x.lineJoin = "round"; if (!path) build();
    if (x === lx) { x.lineWidth = 6 * lw; x.strokeStyle = OUT; path ? x.stroke(path) : x.stroke(); x.fillStyle = fill; path ? x.fill(path, "evenodd") : x.fill("evenodd"); return; }
    x.save(); x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 18; x.shadowOffsetY = 10; x.lineWidth = 9 * lw; x.strokeStyle = OUT; path ? x.stroke(path) : x.stroke(); x.restore();
    x.fillStyle = fill; path ? x.fill(path, "evenodd") : x.fill("evenodd");
    x.save(); path ? x.clip(path, "evenodd") : x.clip("evenodd"); x.globalCompositeOperation = "source-atop"; const g = x.createLinearGradient(0, -60, 0, 80); g.addColorStop(0, "rgba(255,240,200,.35)"); g.addColorStop(1, "rgba(0,0,0,.25)"); x.fillStyle = g; x.fillRect(-400, -400, 800, 800); x.restore();
  },
  drawLand(m, paths, hi, cam) {
    const z = cam.z; m.fillStyle = "#1E4A6B"; m.fillRect(-200, -200, 2400, 2400); m.globalAlpha = 1;
    m.strokeStyle = "rgba(255,255,255,.08)"; m.lineWidth = 3 / z; for (let Y = 0; Y < 2000; Y += 24 / z) { m.beginPath(); m.moveTo(-200, Y); m.lineTo(2200, Y); m.stroke(); }
    for (const c of paths) { m.fillStyle = "#C9A66B"; m.fill(c.p); m.lineWidth = 6 / z; m.strokeStyle = "#5B4630"; m.stroke(c.p); }
    for (const c of paths) if (hi[c.id]) { m.fillStyle = hi[c.id]; m.fill(c.p); m.lineWidth = 10 / z; m.strokeStyle = OUT; m.stroke(c.p); }
  },
  label(s, X, Y, side, a) { K.late.push(() => { x.save(); x.globalAlpha *= a; x.font = "400 40px A"; x.textAlign = side > 0 ? "left" : "right"; x.lineJoin = "round"; x.lineWidth = 10; x.strokeStyle = OUT; x.strokeText(s, X, Y); x.fillStyle = "#FFF3D6"; x.fillText(s, X, Y); x.restore(); }); },
  frame(X, Y, w, h) { x.save(); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 40; x.shadowOffsetY = 18; x.fillStyle = "#2A1E14"; x.fillRect(X - 16, Y - 16, w + 32, h + 32); x.restore();
    x.fillStyle = "#C9A25A"; x.fillRect(X - 12, Y - 12, w + 24, h + 24); x.fillStyle = "#6E5130"; x.fillRect(X - 6, Y - 6, w + 12, h + 12); },
  frameTop(X, Y, w, h) { const g = x.createLinearGradient(X, Y, X, Y + h); g.addColorStop(0, "rgba(255,220,150,.10)"); g.addColorStop(1, "rgba(20,10,40,.18)"); x.fillStyle = g; x.fillRect(X, Y, w, h); },
  bigText(s, sz, col) { x.font = s.includes("%") ? `900 ${sz}px IT` : `400 ${sz}px A`; x.textAlign = "center"; x.lineJoin = "round"; x.save(); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 20; x.shadowOffsetY = 10; x.lineWidth = sz * .12; x.strokeStyle = OUT; x.strokeText(s, 0, sz * .36); x.restore(); x.save(); x.shadowColor = col; x.shadowBlur = 40; x.fillStyle = col; x.fillText(s, 0, sz * .36); x.restore(); },
  chartBg(w, h) { x.save(); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 40; x.fillStyle = "rgba(26,16,32,.88)"; x.fillRect(0, 0, w, h); x.restore(); x.fillStyle = "#C9A25A"; x.fillRect(0, 0, w, 8); x.fillRect(0, h - 8, w, 8); },
};
const K = makeKit(S); K.accent = "#F2C14E"; K.late = [];
const inLo = f => (...a) => { const prev = x; setCtx(lx); lx.setTransform(LW / W, 0, 0, LH / H, 0, 0); const r = f(...a); setCtx(prev); return r; };
const baseMine = K.mine, baseMap = K.map, basePin = K.pin, baseArc = K.arc, baseBoom = K.boom, baseSky = K.skyline;
function bgLo(t, sec) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0B0B24"); g.addColorStop(.45, "#2A1E4A"); g.addColorStop(.72, "#8A4A5A"); g.addColorStop(.85, "#E0915A"); g.addColorStop(1, "#3A2418"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(3); x.fillStyle = "#FFF6D8"; for (let i = 0; i < 70; i++) { const X = r() * W, Y = r() * 900, tw = (Math.sin(t * 3 + i) + 1) / 2; if (tw > .3) x.fillRect(X, Y, 4, 4); }

  // distant dunes + far skyline parallax layers
  x.fillStyle = "#4A2E3A"; x.beginPath(); x.moveTo(0, 1300); for (let X = 0; X <= W; X += 40) x.lineTo(X, 1260 + Math.sin(X * .008 + t * .05) * 30); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  x.fillStyle = "#2E1E30"; const r2 = rng(8); for (let i = 0; i < 16; i++) { const X = i * 72 - ((t * 6) % 72), h = 60 + r2() * 160; x.fillRect(X, 1290 - h, 56, h); }
  x.fillStyle = "#24161E"; x.fillRect(0, 1290, W, H - 1290);
}
K.bg = inLo(bgLo);
K.map = inLo(baseMap);
K.arc = inLo(baseArc);
K.boom = inLo(baseBoom);
K.skyline = inLo(baseSky);
K.mine = inLo(baseMine);
K.pin = (p, label, pr, col, side = 1) => { inLo(basePin)(p, "", pr, col, side); if (pr > 0) S.label(label, p[0] + side * 34, p[1] - 26, side, eo(pr)); };
K.compose = (t) => {
  x.save(); x.imageSmoothingEnabled = false; x.drawImage(lo, 0, 0, W, H); x.restore();
  // depth of field: blur the top and bottom of the diorama (tilt-shift)
  bx.clearRect(0, 0, W, H); bx.filter = "blur(10px)"; bx.drawImage(x.canvas, 0, 0); bx.filter = "none";
  x.save(); let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(.3, "rgba(0,0,0,0)"); g.addColorStop(.66, "rgba(0,0,0,0)"); g.addColorStop(.8, "rgba(0,0,0,1)");
  bx.globalCompositeOperation = "destination-in"; bx.fillStyle = g; bx.fillRect(0, 0, W, H); bx.globalCompositeOperation = "source-over"; x.drawImage(BLUR, 0, 0); x.restore();
  // bloom
  x.save(); x.globalCompositeOperation = "lighter"; x.globalAlpha = .22; x.filter = "blur(18px)"; x.imageSmoothingEnabled = false; x.drawImage(lo, 0, 0, W, H); x.restore();
  // light shafts
  x.save(); x.globalCompositeOperation = "screen"; for (let i = 0; i < 3; i++) { const X = 200 + i * 300 + Math.sin(t * .3 + i) * 40; const gg = x.createLinearGradient(X, 300, X + 260, 1400); gg.addColorStop(0, "rgba(255,210,150,.10)"); gg.addColorStop(1, "rgba(255,210,150,0)"); x.fillStyle = gg; x.beginPath(); x.moveTo(X, 300); x.lineTo(X + 90, 300); x.lineTo(X + 360, 1400); x.lineTo(X + 200, 1400); x.fill(); } x.restore();
  // floating dust motes
  x.save(); for (const [dx, dy, s, ph, sp] of DUST) { const yy = dy - ((t * 20 * sp) % 1100), Y = yy < 320 ? yy + 1100 : yy; x.globalAlpha = .35 + .3 * Math.sin(t * 2 + ph); x.fillStyle = "#FFE6B0"; x.fillRect(dx + Math.sin(t + ph) * 12, Y, s * 2, s * 2); } x.restore();
  for (const f of K.late) f(); K.late = [];
};
K.post = (t) => { const g = x.createRadialGradient(540, 930, 420, 540, 930, 1150); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(20,8,30,.5)"); x.fillStyle = g; x.fillRect(0, 0, W, H); };
export default K;
