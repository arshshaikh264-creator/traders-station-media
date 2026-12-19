// B · SCI-FI TOON — deep-space night, thick black toon outlines, neon cyan/magenta glow, hologram cards
import { W, H, COL, cl, eo, lerp, x, T, rng } from "./core.js";
import { makeKit } from "./base.js";
const OUT = "#07060F", CY = "#FFF200", MG = "#8B5CF6";
let STARS;
const NAMES = { "356": "INDIA" };
const OFF = { "356": [60, 80] };
const S = {
  dash: [4, 16], bld: "#26223A", bld2: "#352C55", win: "rgba(255,242,0,.6)", bubbleFill: "#F4F1FF", tagFill: CY,
  init() {
    STARS = document.createElement("canvas"); STARS.width = W; STARS.height = H * 2; const g = STARS.getContext("2d"), r = rng(21);
    for (let i = 0; i < 520; i++) { const X = r() * W, Y = r() * H * 2, s = r(); g.fillStyle = s > .93 ? CY : s > .86 ? MG : "rgba(255,255,255,.75)"; g.beginPath(); g.arc(X, Y, s * 2.4 + .4, 0, 7); g.fill(); }
  },
  outline(build, fill, lw = 1, path) {
    x.lineJoin = "round"; x.lineCap = "round"; if (!path) build();
    x.save(); x.shadowColor = CY; x.shadowBlur = 22; x.lineWidth = 12 * lw; x.strokeStyle = OUT; path ? x.stroke(path) : x.stroke(); x.restore();
    x.fillStyle = fill; path ? x.fill(path, "evenodd") : x.fill("evenodd");
    // toon rim light
    x.save(); path ? x.clip(path, "evenodd") : x.clip("evenodd"); x.lineWidth = 10 * lw; x.strokeStyle = "rgba(255,255,255,.28)"; x.translate(3 * lw, 3 * lw); path ? x.stroke(path) : x.stroke(); x.restore();
  },
  drawLand(m, paths, hi, cam) {
    const z = cam.z; m.save(); m.strokeStyle = "rgba(255,61,216,.18)"; m.lineWidth = 1.5 / z; for (let X = 0; X <= 2000; X += 80) { m.beginPath(); m.moveTo(X, 0); m.lineTo(X, 2000); m.stroke(); } for (let Y = 0; Y <= 2000; Y += 80) { m.beginPath(); m.moveTo(0, Y); m.lineTo(2000, Y); m.stroke(); } m.restore();
    for (const c of paths) { m.fillStyle = "#140E36"; m.fill(c.p); }
    m.save(); m.shadowColor = CY; m.shadowBlur = 14; m.lineWidth = 2.5 / z; m.strokeStyle = "rgba(34,230,255,.75)"; for (const c of paths) m.stroke(c.p); m.restore();
    for (const c of paths) if (hi[c.id]) { m.save(); m.globalAlpha = .45; m.fillStyle = hi[c.id]; m.fill(c.p); m.globalAlpha = 1; m.shadowColor = hi[c.id]; m.shadowBlur = 24; m.lineWidth = 5 / z; m.strokeStyle = hi[c.id]; m.stroke(c.p); m.restore(); }
    for (const c of paths) if (NAMES[c.id] && c.c) { m.save(); m.font = `800 ${26 / z}px IT`; m.textAlign = "center"; m.fillStyle = hi[c.id] ? "#fff" : "rgba(34,230,255,.6)"; const off = OFF[c.id] || [0, 0]; m.fillText(NAMES[c.id], c.c[0] + off[0], c.c[1] + off[1]); m.restore(); }
  },
  label(s, X, Y, side, a) { x.save(); x.globalAlpha *= a; x.font = "800 36px IT"; x.textAlign = side > 0 ? "left" : "right"; x.shadowColor = CY; x.shadowBlur = 16; x.lineWidth = 8; x.strokeStyle = OUT; x.strokeText(s, X, Y); x.fillStyle = "#fff"; x.fillText(s, X, Y); x.restore(); },
  frame(X, Y, w, h) { x.save(); x.shadowColor = CY; x.shadowBlur = 50; x.fillStyle = "rgba(34,230,255,.35)"; x.beginPath(); x.roundRect(X - 10, Y - 10, w + 20, h + 20, 22); x.fill(); x.restore(); x.save(); x.beginPath(); x.roundRect(X, Y, w, h, 14); x.clip(); },
  frameTop(X, Y, w, h) {
    x.fillStyle = "rgba(34,230,255,.10)"; x.fillRect(X, Y, w, h); x.fillStyle = "rgba(0,0,0,.18)"; for (let yy = Y; yy < Y + h; yy += 6) x.fillRect(X, yy, w, 2);
    const g = x.createLinearGradient(X, Y, X + w, Y + h); g.addColorStop(0, "rgba(255,255,255,.18)"); g.addColorStop(.4, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(X, Y, w, h); x.restore();
  },
  bigText(s, sz, col) { x.font = `900 ${sz}px IT`; x.textAlign = "center"; x.letterSpacing = (-0.03 * sz).toFixed(1) + "px"; x.lineJoin = "round"; x.fillStyle = MG; x.fillText(s, -5, sz * .36 + 3); x.fillStyle = CY; x.fillText(s, 5, sz * .36 - 3); x.lineWidth = sz * .1; x.strokeStyle = OUT; x.strokeText(s, 0, sz * .36); x.save(); x.shadowColor = col; x.shadowBlur = 30; x.fillStyle = col; x.fillText(s, 0, sz * .36); x.restore(); },
  chartBg(w, h) { x.save(); x.shadowColor = CY; x.shadowBlur = 30; x.fillStyle = "rgba(20,14,54,.85)"; x.beginPath(); x.roundRect(0, 0, w, h, 24); x.fill(); x.restore(); x.strokeStyle = "rgba(34,230,255,.2)"; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, i * h / 6); x.lineTo(w, i * h / 6); x.stroke(); } },
};
const K = makeKit(S); K.accent = CY;
K.bg = (t) => {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0C0C0E"); g.addColorStop(.6, "#161616"); g.addColorStop(1, "#241845"); x.fillStyle = g; x.fillRect(0, 0, W, H); { const q = x.createRadialGradient(920, 330, 20, 920, 330, 620); q.addColorStop(0, "rgba(139,92,246,.30)"); q.addColorStop(1, "rgba(139,92,246,0)"); x.fillStyle = q; x.fillRect(0, 0, W, H); const q2 = x.createRadialGradient(120, 1580, 10, 120, 1580, 420); q2.addColorStop(0, "rgba(255,242,0,.10)"); q2.addColorStop(1, "rgba(255,242,0,0)"); x.fillStyle = q2; x.fillRect(0, 0, W, H); } //
  x.drawImage(STARS, 0, -((t * 18) % H)); x.drawImage(STARS, 0, H - ((t * 18) % H));
  // neon floor grid fading in from the bottom of the safe area
  x.save(); const hz = 1260; x.strokeStyle = MG; for (let i = -10; i <= 10; i++) { const gg = x.createLinearGradient(0, hz, 0, 1470); gg.addColorStop(0, "rgba(139,92,246,.0)"); gg.addColorStop(1, "rgba(139,92,246,.45)"); x.strokeStyle = gg; x.lineWidth = 2; x.beginPath(); x.moveTo(540 + i * 30, hz); x.lineTo(540 + i * 110, 1470); x.stroke(); }
  for (let k = 0; k < 6; k++) { const u = ((k + t * .8) % 6) / 6, yy = hz + (1470 - hz) * u * u; x.globalAlpha = u * .4; x.beginPath(); x.moveTo(60, yy); x.lineTo(1020, yy); x.stroke(); } x.restore();
};
K.live = null;
K.post = (t) => { x.save(); x.globalAlpha = .05; x.fillStyle = "#000"; for (let y = 0; y < H; y += 4) x.fillRect(0, y, W, 2); x.restore();
  const g = x.createRadialGradient(540, 930, 450, 540, 930, 1200); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(5,0,20,.5)"); x.fillStyle = g; x.fillRect(0, 0, W, H); };
export default K;
