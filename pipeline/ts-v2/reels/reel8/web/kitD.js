// D · MIDCENTURY TOON (main) + MICROGAME accent — flat UPA-style shapes, misregistered print offsets,
// atomic starbursts & boomerangs on a dark teal night; pixel HUD (risk meter) + pixel stamps as the game accent
import { W, H, COL, cl, eo, back, lerp, x, T, tw, rng } from "./core.js";
import { makeKit } from "./base.js";
const NAVY = "#0E1B22", TEAL = "#2BA39A", MUS = "#E8B23A", CORAL = "#E8553E", CREAM = "#F2E6CF", INK = "#101418";
const NAMES = { "356": "INDIA", "586": "PAKISTAN", "144": "SRI LANKA", "050": "BANGLADESH", "524": "NEPAL" };
const OFF = { "356": [-60, 120], "586": [80, 60], "144": [0, 0], "050": [0, 0], "524": [0, 0] };
let GR, PX, px, DEC = [];
const S = {
  dash: [22, 14], bld: "#25404A", bld2: "#2F5560", win: "rgba(232,178,58,.85)", bubbleFill: CREAM, bubbleInk: INK, tagFill: MUS, mtn: "#3E6A6A", wheel: CREAM, quizFill: CREAM, lineCol: CREAM, chipInk: CREAM,
  init() {
    GR = document.createElement("canvas"); GR.width = 540; GR.height = 960; const g = GR.getContext("2d"), im = g.createImageData(540, 960), r = rng(41);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0);
    PX = document.createElement("canvas"); PX.width = 300; PX.height = 40; px = PX.getContext("2d");
    const r2 = rng(7); for (let i = 0; i < 14; i++) DEC.push([r2() * 1000 + 40, 260 + r2() * 1200, 14 + r2() * 26, r2() * 6.28, r2() < .5 ? 0 : 1, [MUS, TEAL, CORAL, CREAM][i % 4]]);
  },
  outline(build, fill, lw = 1, path) { // flat print shape: offset shadow plate + thin cream key-line
    x.lineJoin = "round"; x.lineCap = "round"; if (!path) build();
    x.save(); x.translate(7 * lw, 7 * lw); x.fillStyle = "rgba(0,0,0,.45)"; path ? x.fill(path, "evenodd") : x.fill("evenodd"); x.restore();
    x.fillStyle = fill; path ? x.fill(path, "evenodd") : x.fill("evenodd");
    x.lineWidth = 3.5 * lw; x.strokeStyle = INK; path ? x.stroke(path) : x.stroke();
  },
  drawLand(m, paths, hi, cam) {
    const z = cam.z; m.fillStyle = "#13262E"; m.fillRect(-400, -400, 2800, 2800);
    m.strokeStyle = "rgba(242,230,207,.06)"; m.lineWidth = 2 / z; for (let i = -2000; i < 4000; i += 40) { m.beginPath(); m.moveTo(i, -400); m.lineTo(i - 1600, 2400); m.stroke(); }
    for (const c of paths) { m.save(); m.translate(8 / z, 8 / z); m.fillStyle = "rgba(0,0,0,.5)"; m.fill(c.p); m.restore(); m.fillStyle = "#2C4A4F"; m.fill(c.p); m.lineWidth = 3 / z; m.strokeStyle = "rgba(242,230,207,.35)"; m.stroke(c.p); }
    for (const c of paths) if (hi[c.id]) { m.fillStyle = hi[c.id]; m.fill(c.p); m.lineWidth = 4 / z; m.strokeStyle = INK; m.stroke(c.p); }
    for (const c of paths) if (NAMES[c.id] && c.c) { m.save(); m.font = `400 ${30 / z}px A`; m.textAlign = "center"; m.fillStyle = hi[c.id] ? INK : "rgba(242,230,207,.55)"; m.letterSpacing = (3 / z).toFixed(1) + "px"; const off = OFF[c.id] || [0, 0]; m.fillText(NAMES[c.id], c.c[0] + off[0], c.c[1] + off[1]); m.restore(); }
  },
  drawBal(m, bp, col, cam, a) { m.globalAlpha = a; m.fillStyle = col; m.fill(bp); m.save(); m.clip(bp); m.strokeStyle = "rgba(16,20,24,.25)"; m.lineWidth = 6 / cam.z; for (let i = -2000; i < 4000; i += 26 / cam.z) { m.beginPath(); m.moveTo(i, 0); m.lineTo(i + 1400, 1400); m.stroke(); } m.restore(); m.lineWidth = 5 / cam.z; m.strokeStyle = INK; m.stroke(bp); m.globalAlpha = 1; },
  label(s, X, Y, side, a) { x.save(); x.globalAlpha *= a; const w = tw(s, 36, 400, "A", .04) + 30; const X0 = side > 0 ? X : X - w; x.fillStyle = "rgba(0,0,0,.45)"; x.beginPath(); x.roundRect(X0 + 5, Y - 36 + 5, w, 50, 25); x.fill(); x.fillStyle = CORAL; x.beginPath(); x.roundRect(X0, Y - 36, w, 50, 25); x.fill(); T(s, X0 + 15, Y + 1, 36, CREAM, { f: "A", w: 400, ls: .04 }); x.restore(); },
  frame(X, Y, w, h) { x.fillStyle = [CORAL, TEAL, MUS][Math.abs(Math.round(X + w)) % 3]; x.beginPath(); x.roundRect(X - 2, Y + 4, w + 34, h + 34, 26); x.fill(); x.fillStyle = CREAM; x.beginPath(); x.roundRect(X - 16, Y - 16, w + 32, h + 32, 22); x.fill(); x.save(); x.beginPath(); x.roundRect(X, Y, w, h, 12); x.clip(); },
  frameTop(X, Y, w, h) { x.globalAlpha = .12; x.globalCompositeOperation = "multiply"; x.fillStyle = MUS; x.fillRect(X, Y, w, h); x.restore(); },
  bigText(s, sz, col) { x.font = s.includes("%") ? `900 ${sz}px IT` : `400 ${sz}px A`; x.textAlign = "center"; x.letterSpacing = "2px"; x.fillStyle = col === MUS ? CORAL : MUS; x.fillText(s, sz * .05, sz * .36 + sz * .05); x.fillStyle = col; x.fillText(s, 0, sz * .36); },
  chartBg(w, h) { x.fillStyle = "rgba(0,0,0,.4)"; x.beginPath(); x.roundRect(10, 10, w, h, 24); x.fill(); x.fillStyle = "#1B3138"; x.beginPath(); x.roundRect(0, 0, w, h, 24); x.fill(); x.strokeStyle = "rgba(242,230,207,.12)"; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(0, i * h / 5); x.lineTo(w, i * h / 5); x.stroke(); } },
};
const K = makeKit(S); K.accent = MUS;
const atom = (cx, cy, r, rot, col) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = col; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .18 : r; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); x.restore(); };
const boomer = (cx, cy, r, rot, col) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = col; x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(-r * .2, -r * .9, r, -r * .3); x.quadraticCurveTo(0, -r * .35, -r * .55, r * .35); x.closePath(); x.fill(); x.restore(); };
K.bg = (t) => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0B151B"); g.addColorStop(.55, NAVY); g.addColorStop(1, "#13262B"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.save(); x.globalAlpha = .16; for (const [X, Y, r, ph, kd, c] of DEC) { const yy = Y + Math.sin(t * .5 + ph) * 14; kd ? boomer(X, yy, r * 1.6, ph + t * .2, c) : atom(X, yy, r, ph + t * .4, c); } x.restore();
};
// pixel text (microgame accent): rendered tiny, blown up nearest-neighbour
export function pix(s, cx, cy, hpx, col, a = 1) {
  px.clearRect(0, 0, 300, 40); px.font = "900 13px IT"; px.letterSpacing = "1px"; px.textBaseline = "middle"; const w = Math.ceil(px.measureText(s).width) + 4; px.fillStyle = col; px.fillText(s, 2, 20);
  const k = hpx / 14; x.save(); x.globalAlpha *= a; x.imageSmoothingEnabled = false; x.drawImage(PX, 0, 10, w, 20, cx - w * k / 2, cy - 10 * k, w * k, 20 * k); x.restore();
}
K.stamp = (text, cx, cy, p, rot = -.05, sz = 52, col = CORAL) => {
  if (p <= 0) return; const k = 1 + (1 - eo(p)) * .6; x.save(); x.globalAlpha *= cl(p * 3); x.translate(cx, cy); x.rotate(Math.round(rot * 10) / 10 * .5); x.scale(k, k);
  const hp = sz * 1.1; x.save(); x.font = "900 13px IT"; x.letterSpacing = "1px"; const w = (x.measureText(text).width + 4) * hp / 14 + 48; x.restore(); const h = hp * 1.5, st = 8;
  const box = (dx, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(-w / 2 + st + dx, -h / 2 + dx); x.lineTo(w / 2 - st + dx, -h / 2 + dx); x.lineTo(w / 2 - st + dx, -h / 2 + st + dx); x.lineTo(w / 2 + dx, -h / 2 + st + dx); x.lineTo(w / 2 + dx, h / 2 - st + dx); x.lineTo(w / 2 - st + dx, h / 2 - st + dx); x.lineTo(w / 2 - st + dx, h / 2 + dx); x.lineTo(-w / 2 + st + dx, h / 2 + dx); x.lineTo(-w / 2 + st + dx, h / 2 - st + dx); x.lineTo(-w / 2 + dx, h / 2 - st + dx); x.lineTo(-w / 2 + dx, -h / 2 + st + dx); x.lineTo(-w / 2 + st + dx, -h / 2 + st + dx); x.closePath(); x.fill(); };
  box(8, "rgba(0,0,0,.5)"); box(0, INK); x.scale(.94, .88); box(0, col); x.setTransform(x.getTransform()); x.restore();
  x.save(); x.globalAlpha *= cl(p * 3); x.translate(cx, cy); x.rotate(Math.round(rot * 10) / 10 * .5); x.scale(k, k); pix(text, 0, 2, hp, CREAM); x.restore();
};
K.compose = () => {};
let RISK = 0; K.risk = v => { RISK = v; };
K.post = (t, sec) => {
  // microgame HUD: pixel RISK meter rises with the story (sits in the free band above the footer)
  const lv = sec.idx == null ? 1 : sec.idx, n = 13, bw = 26, X0 = 540 - (n * (bw + 6)) / 2 + 60, Y = 1392;
  pix("RISK", X0 - 70, Y + 9, 26, CORAL);
  for (let i = 0; i < n; i++) { const on = i < lv; x.fillStyle = on ? (i > 9 ? CORAL : i > 5 ? MUS : TEAL) : "rgba(242,230,207,.12)"; x.fillRect(X0 + i * (bw + 6), Y, bw, 18); }
  x.save(); x.globalAlpha = .06; x.globalCompositeOperation = "overlay"; x.drawImage(GR, 0, 0, W, H); x.restore();
  const g = x.createRadialGradient(540, 930, 440, 540, 930, 1150); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.45)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
};
export const PAL = { NAVY, TEAL, MUS, CORAL, CREAM, INK };
export default K;
