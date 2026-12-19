// A · MAP-EXPLAINER × COMIC-HISTORY — warm paper stickers on a dark ink map, halftone, Swiss type
import { W, H, COL, cl, eo, x, T, rng } from "./core.js";
import { makeKit } from "./base.js";
const INK = "#0A0A0A", PAPER = "#EDE3C8";
let HT, NZ = [];
const NAMES = { "356": "INDIA" };
const OFF = { "356": [60, 80] };
const S = {
  init() {
    HT = document.createElement("canvas"); HT.width = W; HT.height = H; const g = HT.getContext("2d"); g.fillStyle = "rgba(237,227,200,.045)";
    for (let y = 0; y < H; y += 18) for (let X = (y / 18) % 2 ? 9 : 0; X < W; X += 18) { g.beginPath(); g.arc(X, y, 2.6, 0, 7); g.fill(); }
    for (let k = 0; k < 3; k++) { const c = document.createElement("canvas"); c.width = 360; c.height = 640; const gg = c.getContext("2d"), im = gg.createImageData(360, 640), r = rng(k * 17 + 3);
      for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = v; im.data[i + 1] = v * .95; im.data[i + 2] = v * .85; im.data[i + 3] = 255; } gg.putImageData(im, 0, 0); NZ.push(c); }
  },
  outline(build, fill, lw = 1, path) {
    x.lineJoin = "round"; x.lineCap = "round";
    const doS = (w, c) => { x.lineWidth = w; x.strokeStyle = c; path ? x.stroke(path) : x.stroke(); };
    if (!path) build(); doS(16 * lw, PAPER); doS(7 * lw, INK); x.fillStyle = fill; path ? x.fill(path, "evenodd") : x.fill("evenodd");
  },
  drawLand(m, paths, hi, cam) {
    const z = cam.z;
    for (const c of paths) { m.fillStyle = "#1C1A16"; m.fill(c.p); m.lineWidth = 2 / z; m.strokeStyle = "#4A4438"; m.stroke(c.p); }
    for (const c of paths) if (hi[c.id]) { m.lineJoin = "round"; m.lineWidth = 12 / z; m.strokeStyle = PAPER; m.stroke(c.p); m.lineWidth = 5 / z; m.strokeStyle = INK; m.stroke(c.p); m.globalAlpha = .9; m.fillStyle = hi[c.id]; m.fill(c.p); m.globalAlpha = 1; }
    for (const c of paths) if (NAMES[c.id] && c.c) { m.save(); m.font = `400 ${30 / z}px A`; m.textAlign = "center"; m.fillStyle = hi[c.id] ? INK : "rgba(237,227,200,.55)"; m.letterSpacing = (3 / z).toFixed(1) + "px"; const off = OFF[c.id] || [0, 0]; m.fillText(NAMES[c.id], c.c[0] + off[0], c.c[1] + off[1]); m.restore(); }
  },
  label(s, X, Y, side, a) { x.save(); x.globalAlpha *= a; x.font = "400 40px A"; x.textAlign = side > 0 ? "left" : "right"; x.lineWidth = 10; x.strokeStyle = INK; x.lineJoin = "round"; x.strokeText(s, X, Y); x.fillStyle = PAPER; x.fillText(s, X, Y); x.restore(); },
  frame(X, Y, w, h) { x.save(); x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = 30; x.shadowOffsetY = 14; x.fillStyle = PAPER; x.fillRect(X - 14, Y - 14, w + 28, h + 28); x.restore(); x.lineWidth = 5; x.strokeStyle = INK; x.strokeRect(X - 14, Y - 14, w + 28, h + 28); },
  frameTop(X, Y, w, h) { x.fillStyle = "rgba(237,227,200,.7)"; x.save(); x.translate(X + w / 2, Y - 10); x.rotate(-.05); x.fillRect(-60, -16, 120, 32); x.restore(); },
  bigText(s, sz, col) { x.font = s.includes("%") ? `900 ${sz}px IT` : `400 ${sz}px A`; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = sz * .2; x.strokeStyle = PAPER; x.strokeText(s, 0, sz * .36); x.lineWidth = sz * .09; x.strokeStyle = INK; x.strokeText(s, 0, sz * .36); x.fillStyle = col; x.fillText(s, 0, sz * .36); },
  chartBg(w, h) { x.fillStyle = "rgba(237,227,200,.06)"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(237,227,200,.15)"; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * h / 5); x.lineTo(w, i * h / 5); x.stroke(); } },
  chipInk: PAPER,
};
const K = makeKit(S);
K.bg = (t) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#161616"); g.addColorStop(.5, "#141C18"); g.addColorStop(1, "#123524"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = x.createRadialGradient(1000, 1560, 30, 1000, 1560, 760); r.addColorStop(0, "rgba(179,18,30,.42)"); r.addColorStop(1, "rgba(179,18,30,0)"); x.fillStyle = r; x.fillRect(0, 0, W, H);
  x.save(); x.translate(0, 1640); x.rotate(-.16); for (let i = 0; i < 3; i++) { x.globalAlpha = (.16 - i * .04) * (.8 + .2 * Math.sin(t * .9 + i)); x.fillStyle = "#B3121E"; x.fillRect(-300 + ((t * 40 + i * 300) % 600) - 300, i * 34, 1900, 8 - i * 2); } x.restore();
  x.drawImage(HT, 0, Math.sin(t * .3) * 6); };
K.post = (t) => { const f = Math.round(t * 30); x.save(); x.globalAlpha = .07; x.globalCompositeOperation = "overlay"; x.drawImage(NZ[f % 3], 0, 0, W, H); x.restore();
  const g = x.createRadialGradient(540, 930, 420, 540, 930, 1150); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.45)"); x.fillStyle = g; x.fillRect(0, 0, W, H); };
export default K;
