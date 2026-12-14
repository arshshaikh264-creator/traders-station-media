// ===== Film A · MAP-EXPLAINER × Swiss motion =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, MT, MTio, tw, rule, strike, circle, flag, icon, fmt } from "./core.js";
let G, TL, bs, es, paths = [], cam = [];
const MC = { x: 540, y: 905 };            // map screen anchor (below headline, above captions)
const HEADS = {
  hook: [[0.1, 3.2, "CHECK", 160, "w"], [0.5, 3.2, "YOUR LABEL", 96, "gr"], [3.5, null, "16.12 →", 160, "w"], [4.6, null, "EUROPE", 96, "b"], [7.6, null, "+ YOUR PORTFOLIO", 50, "g"]],
  end: [[0.1, null, "READ THE", 96, "gr"], [0.4, null, "LABEL.", 160, "w"], [3.5, null, "COMMENT ↓ YOUR SECTOR", 50, "g"], [6.1, null, "FOLLOW → 16.12 UPDATE", 50, "w"]],
};
const B = v => bs + v;
function key(t, cx, cy, z) { cam.push([t, cx, cy, z]); }
function camAt(t) {
  let i = 0; for (let j = 0; j < cam.length; j++) if (t >= cam[j][0]) i = j;
  const d = cam[i], src = cam[Math.max(0, i - 1)], k = i ? eio((t - d[0]) / 1.5) : 1;
  return [t, lerp(src[1], d[1], k), lerp(src[2], d[2], k), Math.exp(lerp(Math.log(src[3]), Math.log(d[3]), k))];
}
// keys: camera starts moving AT key time toward the next key's framing
function init(o) {
  G = o.GEO; TL = o.TL; bs = TL.bs; es = TL.es;
  paths = G.countries.map(c => ({ ...c, p: new Path2D(c.d) }));
  const IN = [1395, 855], EU = [1050, 640], PR = G.pts.prague, BR = G.pts.brussels;
  cam = [];
  key(0, 1222, 760, 1.85);
  key(B(0), PR[0] + 10, PR[1] + 18, 5.6); key(B(6.4), (PR[0] + BR[0]) / 2, PR[1] - 12, 6.2);
  key(B(12.1), PR[0], PR[1] + 40, 4.2); key(B(20.3), PR[0], PR[1] + 10, 9);
  key(B(24.9), 1035, 655, 3.1); key(B(30.1), 1225, 760, 1.9);
  key(B(38.8), 1225, 760, 1.9); key(B(63.6), 1225, 770, 1.9); key(es, 1225, 770, 1.95);
  // keys must be sorted; set each key to hold its framing until the next move
  const k2 = []; for (let i = 0; i < cam.length; i++) { k2.push(cam[i]); }
  cam = k2;
}
function toS(c, px, py) { return [MC.x + (px - c[1]) * c[3], MC.y + (py - c[2]) * c[3]]; }
// EU ripple + highlight colours
function fillFor(c, t) {
  if (c.id === "356") return [COL.g, cl(P(t, 2.0, .6) + (t > B(0) ? 1 : 0))];
  if (c.id === "203") return [COL.r, P(t, B(2.1), .5)];
  if (c.eu) { const d = Math.hypot(c.c[0] - G.pts.prague[0], c.c[1] - G.pts.prague[1]); return [COL.b, P(t, B(26.1) + d / 260, .35) * .9 + (c.id === "056" ? P(t, B(8.6), .4) * .6 : 0)]; }
  return [null, 0];
}
function mapDim(t) {
  const d = [[B(12.1), B(20.0)], [B(30.1), B(38.6)], [B(49.2), B(54.6)], [B(63.6), es + 99]];
  let k = 0; for (const [a, b] of d) k = Math.max(k, P(t, a, .5) * (1 - P(t, b, .5)));
  if (t < 3.6) k = Math.max(k, 1 - P(t, 3.2, .6));
  return k;
}
function drawMap(t, c) {
  const dim = mapDim(t);
  x.save(); x.globalAlpha = 1 - dim * .72;
  x.translate(MC.x, MC.y); x.scale(c[3], c[3]); x.translate(-c[1], -c[2]);
  for (const p of paths) {
    const [fc, a] = fillFor(p, t);
    x.fillStyle = "#1C1C1C"; x.fill(p.p);
    if (fc && a > 0) { x.globalAlpha = (1 - dim * .72) * cl(a); x.fillStyle = fc; x.fill(p.p); x.globalAlpha = 1 - dim * .72; }
    x.lineWidth = 1.1 / c[3]; x.strokeStyle = "#0A0A0A"; x.stroke(p.p);
  }
  x.restore();
  // fade map into the page at top and bottom so type stays clean (no frame, no box)
  let g = x.createLinearGradient(0, 330, 0, 640); g.addColorStop(0, COL.bg); g.addColorStop(1, "rgba(10,10,10,0)"); x.fillStyle = g; x.fillRect(0, 0, W, 640);
  g = x.createLinearGradient(0, 1150, 0, 1300); g.addColorStop(0, "rgba(10,10,10,0)"); g.addColorStop(1, COL.bg); x.fillStyle = g; x.fillRect(0, 1150, W, 770);
  { let g = x.createLinearGradient(0, 0, 110, 0); g.addColorStop(0, COL.bg); g.addColorStop(.32, COL.bg); g.addColorStop(1, "rgba(10,10,10,0)"); x.fillStyle = g; x.fillRect(0, 0, 110, H);
    g = x.createLinearGradient(W, 0, W - 110, 0); g.addColorStop(0, COL.bg); g.addColorStop(.32, COL.bg); g.addColorStop(1, "rgba(10,10,10,0)"); x.fillStyle = g; x.fillRect(W - 110, 0, 110, H); }
}
function arc(c, a, b, p, col, lift = .35, dash = false, rider = null) {
  if (p <= 0) return; const A = toS(c, ...a), Bp = toS(c, ...b);
  const mx = (A[0] + Bp[0]) / 2, my = (A[1] + Bp[1]) / 2 - Math.hypot(Bp[0] - A[0], Bp[1] - A[1]) * lift;
  const q = s => [(1 - s) * (1 - s) * A[0] + 2 * (1 - s) * s * mx + s * s * Bp[0], (1 - s) * (1 - s) * A[1] + 2 * (1 - s) * s * my + s * s * Bp[1]];
  x.save(); x.strokeStyle = col; x.lineWidth = 6; x.lineCap = "round"; if (dash) x.setLineDash([2, 16]);
  x.beginPath(); const n = 60, e = eo(p); for (let i = 0; i <= n * e; i++) { const [px, py] = q(i / n); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); x.restore();
  const [hx, hy] = q(e); circle(hx, hy, 10, col);
  if (rider) { const [rx, ry] = q(cl(rider.k)); icon(rider.n, rx, ry - 34, 64, COL.w, { a: rider.a }); }
}
function pin(c, pt, t0, t, label, fl, col = COL.w, side = 1) {
  const p = P(t, t0, .5); if (p <= 0) return; const [sx, sy] = toS(c, ...pt);
  const r = 12 * back(p); circle(sx, sy, r, col);
  const pulse = ((t - t0) % 1.6) / 1.6; x.save(); x.globalAlpha = (1 - pulse) * .7; x.strokeStyle = col; x.lineWidth = 4; x.beginPath(); x.arc(sx, sy, 14 + pulse * 46, 0, 7); x.stroke(); x.restore();
  // leader line + label, Swiss style
  const lx = sx + side * 34, ly = sy - 64; x.save(); x.strokeStyle = col; x.lineWidth = 3; x.globalAlpha = eo(p);
  x.beginPath(); x.moveTo(sx, sy); x.lineTo(lx, ly); x.lineTo(lx + side * 40, ly); x.stroke(); x.restore();
  const tx = lx + side * 52; const fw = 58;
  if (fl) flag(fl, side > 0 ? tx : tx - fw, ly - 52, fw, eo(p));
  MT(label, side > 0 ? tx : tx, ly + 12, 40, col, p, { w: 900, al: side > 0 ? "left" : "right" });
}
function draw(t, sec) {
  const c = camAt(t); drawMap(t, c); const n = sec.n;
  const IN = G.pts.delhi, PR = G.pts.prague, BR = G.pts.brussels;
  // ---- hook: the label ----
  if (t < 4.2) {
    const p = P(t, 1.6, .6), out = e3(P(t, 3.3, .5)); const sw = Math.sin(t * 2.6) * .06 * (1 - p * .6);
    icon("shirt", 540, 905 + out * 60, 560, "#1E1E1E", { a: 1 - out });
    if (p > 0) { x.save(); x.globalAlpha = 1 - out; x.translate(540, 700); x.rotate(sw + (1 - back(p)) * .6); x.translate(0, (1 - eo(p)) * -300);
      x.strokeStyle = COL.gr; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 70); x.stroke();
      x.fillStyle = COL.w; x.fillRect(-230, 70, 460, 300);
      T("MADE IN", -195, 160, 64, COL.bg, { w: 900 }); T("INDIA", -195, 290, 140, COL.bg, { w: 900 });
      flag("IN", 110, 102, 86); x.fillStyle = COL.g; x.fillRect(-230, 350, 460 * eo(P(t, 2.3, .6)), 20); x.restore(); }
  }
  if (t > 3.3 && t < B(0.6)) {
    pin(c, IN, 3.6, t, "INDIA", "IN", COL.g, -1); pin(c, BR, 4.0, t, "16.12", "EU", COL.w, 1);
    arc(c, IN, BR, P(t, 4.2, 1.4), COL.w, .3, true);
    // portfolio mini-candles
    const pk = P(t, B(-2.4), .4); if (pk > 0) for (let i = 0; i < 6; i++) { const k = eo(P(t, B(-2.4) + i * .08, .4)); const h = (40 + i * 22) * k, X = 700 + i * 50, Y = 1210 - i * 22;
      x.fillStyle = COL.g; x.fillRect(X - 2, Y - h - 14, 4, h + 28); x.fillRect(X - 14, Y - h, 28, h); }
  }
  // ---- b1: Prague ----
  if (n === "b1" || (n === "b2" && t < B(7))) {
    pin(c, PR, B(1.3), t, "PRAGUE", "CZ", COL.r, 1);
    arc(c, IN, PR, P(t, B(.2), 1.6), COL.g, .32, true);
  }
  // ---- b2: Brussels + open loop ----
  if (n === "b2") { pin(c, PR, B(6.4), t, "PRAGUE", "CZ", COL.r, 1); pin(c, BR, B(8.6), t, "BRUSSELS", "BE", COL.w, -1);
    const q = P(t, B(10.1), .5); if (q > 0) { T("?", 880, 1180, 260 * back(q), COL.r, { w: 900, al: "center", a: q }); } }
  // ---- b3: the numbers chart ----
  if (n === "b3") {
    const base = 1215, X1 = 150, X2 = 560, bw = 300, u = 52;
    rule(L, base, R - L, P(t, B(12.3), .6), COL.gr, 3);
    const h1 = 4.03 * u * eo(P(t, B(16.3), .9)); x.fillStyle = COL.r; x.fillRect(X1, base - h1, bw, h1);
    const p2 = eo(P(t, B(18.2), 1.0)), h2 = 8.06 * u * p2;
    x.save(); x.beginPath(); x.rect(X2, base - h2, bw, h2); x.clip(); x.strokeStyle = COL.g; x.lineWidth = 8; for (let i = -20; i < 40; i++) { x.beginPath(); x.moveTo(X2 + i * 26, base); x.lineTo(X2 + i * 26 + 500, base - 500); x.stroke(); } x.restore();
    if (h2 > 0) { x.fillStyle = COL.g; x.fillRect(X2, base - h2, bw, 8); }
    T("2025", X1, base + 46, 36, COL.gr, { w: 800, a: P(t, B(13.4)) }); T("2030 · TARGET", X2, base + 46, 36, COL.gr, { w: 800, a: P(t, B(17.6)) });
    const v1 = 4.03 * eo(P(t, B(16.3), .9)); if (v1 > 0) T("$" + fmt(v1, 2) + "B", X1, base - h1 - 22, 76, COL.w, { w: 900 });
    const v2 = 8 * p2; if (v2 > 0) T("≈$" + fmt(v2, 0) + "B", X2, base - h2 - 22, 76, COL.g, { w: 900 });
    MT("2×", X2 + bw - 10, base - 40, 120, COL.bg, P(t, B(19.4), .4), { w: 900, al: "right" });
  }
  // ---- b4: the door → EU 27 ----
  if (n === "b4") {
    const cnt = Math.round(27 * cl(P(t, B(26.1), 2.2)));
    if (cnt > 0) { T(String(cnt), R, 1215, 210, COL.w, { w: 900, al: "right" }); T("/ 27 EU", R, 1250, 34, COL.gr, { w: 800, al: "right" }); }
    if (t < B(25.5)) pin(c, PR, B(20.5), t, "$4B", "CZ", COL.r, 1);
  }
  // ---- b5: priority sectors ----
  if (n === "b5") {
    const S = [["car", "AUTO", 31.6], ["plane", "AEROSPACE", 32.4], ["train", "RAILWAYS", 33.3], ["shield", "DEFENCE", 34.1]];
    S.forEach(([ic, lb, tt], i) => { const p = P(t, B(tt), .45); if (p <= 0) return; const cx = 175 + i * 243, cy = 830;
      icon(ic, cx, cy + (1 - eo(p)) * 80, 150 * back(p), i === 3 ? COL.r : COL.w); MT(lb, cx, cy + 130, 34, COL.gr, p, { w: 800, al: "center", ls: .04 }); rule(cx - 90, cy + 160, 180, p, i === 3 ? COL.r : COL.g, 4); });
    const pb = P(t, B(35.5), .5); if (pb > 0) { MT("BUYER", L, 1150, 110, COL.gr, pb); strike(L, 1110, tw("BUYER", 110), P(t, B(36.9), .3)); MT("PARTNER", L + tw("BUYER", 110) + 40, 1150, 110, COL.g, P(t, B(37.4), .45)); }
  }
  // ---- b6: the promise → Brussels ----
  if (n === "b6") { pin(c, IN, B(39), t, "INDIA", "IN", COL.g, -1); pin(c, BR, B(39.9), t, "BRUSSELS", "EU", COL.w, 1);
    arc(c, IN, BR, P(t, B(41.2), 1.6), COL.g, .3, false, { n: "ship", k: P(t, B(44), 3.5), a: P(t, B(44), .4) }); }
  // ---- b7: tariffs to zero ----
  if (n === "b7") {
    const rows = [["shirt", "TEXTILES", 16, 49.2, 51.3, 760], ["bag", "LEATHER", 17, 52.1, 53.9, 1010]];
    for (const [ic, lb, v, t0, tz, y] of rows) { const p = P(t, B(t0), .5); if (p <= 0) continue;
      icon(ic, 150, y, 150 * back(p), COL.w); MT(lb, 280, y - 20, 56, COL.w, p, { w: 900 }); MT("EU IMPORT DUTY", 280, y + 30, 30, COL.gr, p, { w: 700, ls: .06 });
      const z = eo(P(t, B(tz) - .5, .6)); const val = Math.round(v * (1 - z)); const col = z >= 1 ? COL.g : COL.r;
      T((z < 1 ? "≤" : "") + val + "%", R, y + 40, 150, col, { w: 900, al: "right", a: p });
      rule(L, y + 90, R - L, p, "#2A2A2A", 3); }
  }
  // ---- b8: twist — reverse flow EU → India ----
  if (n === "b8") { pin(c, BR, B(54.8), t, "EU", "EU", COL.w, 1); pin(c, IN, B(55.4), t, "INDIA", "IN", COL.g, -1);
    arc(c, BR, IN, P(t, B(56.6), 1.8), COL.b, -.25, false, { n: t < B(61.4) ? "gear" : "car", k: P(t, B(59.4), 3.2), a: P(t, B(59.4), .4) });
  }
  // ---- b9: lesson ----
  if (n === "b9") { const p = P(t, B(68.3), .5); if (p > 0) { icon("build", 860, 1060, 260 * back(p), COL.w); const bl = (Math.floor(t * 2) % 2) ? 1 : .25; circle(980, 930, 18, COL.r); x.globalAlpha = bl; circle(980, 930, 30, "rgba(255,59,31,.35)"); x.globalAlpha = 1; } }
  // ---- end: label returns as trade signal ----
  if (n === "end") {
    const e = (v) => es + v; const p = P(t, e(0.2), .6);
    if (p > 0) { x.save(); x.translate(540, 760); x.rotate(Math.sin(t * 2.4) * .04); x.translate(0, (1 - eo(p)) * -320);
      x.strokeStyle = COL.gr; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 60); x.stroke(); x.fillStyle = COL.w; x.fillRect(-230, 60, 460, 260);
      const sw = P(t, e(2.0), .5); T(sw < .5 ? "MADE IN INDIA" : "TRADE SIGNAL", 0, 150, 52, COL.bg, { w: 900, al: "center" });
      for (let i = 0; i < 5; i++) { const h = (30 + i * 20) * eo(P(t, e(2.1) + i * .1, .4)); x.fillStyle = sw < .5 ? COL.gr : COL.ig; x.fillRect(-120 + i * 60 - 2, 290 - h - 12, 4, h + 24); x.fillRect(-120 + i * 60 - 14, 290 - h, 28, h); }
      x.restore(); }
    const p2 = P(t, e(3.5), .45); if (p2 > 0) icon("bubble", 250, 1085, 150 * back(p2), COL.g);
    const p3 = P(t, e(6.1), .45); if (p3 > 0) icon("person", 830, 1085, 150 * back(p3), COL.w);
  }
}
export default { init, draw, HEADS, hookLabel: "THE LABEL" };
