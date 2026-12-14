// ===== Film B · ISO-INFOGRAPHIC × Swiss motion =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, MT, MTio, tw, rule, strike, circle, flag, icon, fmt } from "./core.js";
let TL, bs, es;
const B = v => bs + v, E = v => es + v;
const C30 = Math.cos(Math.PI / 6);
let O = [540, 900];
const HEADS = {
  hook: [[0.1, null, "3 DIN", 160, "w"], [1.6, null, "→ ONE DEAL", 96, "gr"], [3.3, null, "“MOTHER OF ALL DEALS”", 48, "g"], [5.6, null, "MOST TRADERS: ?", 48, "r"]],
  end: [[0.1, null, "TICK, TOCK.", 130, "w"], [1.5, null, "COMMENT ↓ YOUR SECTOR", 50, "g"], [4.1, null, "FOLLOW → 16.12 UPDATE", 50, "w"]],
};
const iso = (px, py, pz) => [O[0] + (px - py) * C30, O[1] + (px + py) * .5 - pz];
function hex(c) { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function sh(c, f) { const [r, g, b] = hex(c); return `rgb(${r * f | 0},${g * f | 0},${b * f | 0})`; }
function poly(pts, fill) { x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fillStyle = fill; x.fill(); }
// iso prism: origin corner (px,py,pz), size w (x), d (y), h (z)
function box(px, py, pz, w, d, h, col, a = 1) {
  if (h <= 0.5 || w <= 0 || d <= 0) return; x.save(); x.globalAlpha *= a;
  const P0 = (u, v, z) => iso(px + u, py + v, pz + z);
  poly([P0(0, d, 0), P0(w, d, 0), P0(w, d, h), P0(0, d, h)], sh(col, .62));   // left (+y) face
  poly([P0(w, 0, 0), P0(w, d, 0), P0(w, d, h), P0(w, 0, h)], sh(col, .82));   // right (+x) face
  poly([P0(0, 0, h), P0(w, 0, h), P0(w, d, h), P0(0, d, h)], col);              // top
  x.restore();
}
// text on faces
function faceL(px, py, pz, s, sz, col, o = {}) { const [X, Y] = iso(px, py, pz); x.save(); x.setTransform(C30, .5, 0, 1, X, Y); T(s, 0, 0, sz, col, { w: 900, ...o }); x.restore(); }
function faceR(px, py, pz, s, sz, col, o = {}) { const [X, Y] = iso(px, py, pz); x.save(); x.setTransform(C30, -.5, 0, 1, X, Y); T(s, 0, 0, sz, col, { w: 900, ...o }); x.restore(); }
function faceT(px, py, pz, s, sz, col, o = {}) { const [X, Y] = iso(px, py, pz); x.save(); x.setTransform(C30, .5, -C30, .5, X, Y); T(s, 0, 0, sz, col, { w: 900, ...o }); x.restore(); }
function floorDots(a = 1) { x.save(); x.globalAlpha = .5 * a; x.fillStyle = "#2A2A2A"; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const [X, Y] = iso(i * 40, j * 40, 0); if (Y > 640 && Y < 1240 && X > 40 && X < 1040) { x.fillRect(X - 2, Y - 1, 4, 2); } } x.restore(); }
function shadow(px, py, w, d, a = .5) { x.save(); x.globalAlpha = a; poly([iso(px, py, 0), iso(px + w, py, 0), iso(px + w, py + d, 0), iso(px, py + d, 0)], "#050505"); x.restore(); }
function floatIcon(n, px, py, pz, s, col, a = 1) { const [X, Y] = iso(px, py, pz); icon(n, X, Y - s * .55, s, col, { a }); }
function lbl(s, px, py, pz, sz, col, a = 1, al = "center") { const [X, Y] = iso(px, py, pz); T(s, X, Y, sz, col, { w: 900, al, a }); }

function init(o) { TL = o.TL; bs = TL.bs; es = TL.es; }
function draw(t, sec) {
  const n = sec.n; const kin = eo(P(t, sec.a, .55)), kout = e3(P(t, sec.b - .22, .22));
  x.save(); x.translate(0, (1 - kin) * 140 - kout * 60); x.globalAlpha = kin * (1 - kout);
  O = [540, n === 'hook' ? 1090 : 1090]; floorDots();
  if (n === "hook") {
    // calendar cube flipping 13 → 16
    const day = 13 + Math.min(3, Math.floor(P(t, .2, 1.4) * 4)); const s = 200, pop = back(P(t, .1, .5));
    shadow(-100, -100, s, s); box(-100, -100, 0, s, s, s * pop, COL.w);
    if (pop > .9) { faceT(-100 + 36, -100 + 26, s, "DEC", 56, COL.r, { al: "left" }); faceL(-100 + 24, 100, s * .78, String(day), 130, COL.bg); faceR(100, 100 - 22, s * .5, "2026", 40, "#333"); }
    // deal block glides in, glowing green
    const pd = P(t, 1.8, .6); if (pd > 0) { const z = (1 - eo(pd)) * 300; shadow(170, -40, 150, 110, .4 * pd); box(170, -40, z, 150, 110, 90, COL.g); if (pd > .9) faceL(185, 70, z + 60, "DEAL", 44, COL.bg); }
    // traders: small grey cubes with "?" tops
    const pq = P(t, 5.6, .5); if (pq > 0) for (let i = 0; i < 4; i++) { const k = back(P(t, 5.6 + i * .12, .45)); box(-400 + i * 60, 80 - i * 60, 0, 46, 46, 70 * k, "#8A8A8A"); if (k > .9) lbl("?", -400 + i * 60 + 23, 103 - i * 60, 100, 52, COL.r); }
  }
  if (n === "b1") {
    const pi = back(P(t, B(.2), .6)), pc = back(P(t, B(1.3), .6));
    shadow(-300, 40, 200, 160); box(-300, 40, 0, 200, 160, 120 * pi, COL.g);
    shadow(120, -260, 200, 160); box(120, -260, 0, 200, 160, 120 * pc, COL.r);
    if (pi > .9) { faceL(-286, 200, 82, "INDIA", 54, COL.bg); const [X, Y] = iso(-200, 120, 120); flag("IN", X - 50, Y - 110, 100); x.fillStyle = COL.w; x.fillRect(X - 52, Y - 110, 4, 110); }
    if (pc > .9) { faceL(134, -100, 82, "CZECH", 54, COL.bg); const [X, Y] = iso(220, -180, 120); flag("CZ", X - 50, Y - 110, 100); x.fillStyle = COL.w; x.fillRect(X - 52, Y - 110, 4, 110); }
    const pb = eo(P(t, B(4.4), 1.0)); if (pb > 0) { box(-100, -40, 100, 220 * pb, 60, 20, COL.w); }
  }
  if (n === "b2") {
    const pc = back(P(t, B(6.8), .6)), s = 230;
    shadow(-260, -80, s, s); box(-260, -80, 0, s, s, s * pc, COL.b);
    if (pc > .9) { faceT(-220, -50, s, "DEC", 64, COL.w); faceL(-238, 150, s * .78, "16", 160, COL.w); }
    for (let i = 0; i < 3; i++) { const k = back(P(t, B(10.1) + i * .15, .5)); if (k <= 0) continue; const px = 90 + i * 0, py = -200 + i * 130;
      shadow(px, py, 90, 90, .4); box(px, py, 0, 90, 90, 90 * k, COL.r); if (k > .9) faceL(px + 22, py + 90, 70, "?", 64, COL.w); }
  }
  if (n === "b3") {
    const u = 52; const h1 = 4.03 * u * eo(P(t, B(16.3), .9)), h2 = 8.06 * u * eo(P(t, B(18.2), 1));
    O = [540, 1180]; floorDots();
    shadow(-280, -40, 150, 150); box(-280, -40, 0, 150, 150, h1, COL.r);
    shadow(80, -260, 150, 150); box(80, -260, 0, 150, 150, h2, COL.g, .9);
    if (h1 > 0) lbl("$" + fmt(4.03 * h1 / (4.03 * u), 2) + "B", -205, 35, h1 + 50, 64, COL.w);
    if (h2 > 0) lbl("≈$" + fmt(8 * h2 / (8.06 * u), 0) + "B", 155, -185, h2 + 50, 64, COL.g);
    if (h1 > 40) faceL(-270, 110, 18, "2025", 34, COL.w); if (h2 > 40) faceL(90, -110, 18, "2030 TARGET", 26, COL.bg);
    if (P(t, B(19.4)) > 0) lbl("2×", 155, -185, h2 * .5, 110, COL.bg, P(t, B(19.4)));
  }
  if (n === "b4") {
    if (t < B(25)) { const k = back(P(t, B(21.3), .5)); shadow(-40, -40, 80, 80, .4); box(-40, -40, 0, 80, 80, 80 * k, COL.r); if (k > .9) faceL(-34, 40, 30, "$4B", 34, COL.w); }
    else {
      // door frame + opening panel, then 27 cubes
      const pf = eo(P(t, B(24.9), .5)); box(-260, 150, 0, 30, 30, 300 * pf, COL.w); box(-260, 330, 0, 30, 30, 300 * pf, COL.w); box(-260, 150, 300 * pf, 30, 210, 30 * pf, COL.w);
      const op = eio(P(t, B(25.4), .9)), an = op * 1.4;           // panel hinged at (-230,180)
      const hx = -230, hy = 180, len = 150, dx = Math.sin(an) * len, dy = Math.cos(an) * len;
      if (pf > .9) { const z = 300; poly([iso(hx, hy, 0), iso(hx + dx, hy + dy, 0), iso(hx + dx, hy + dy, z), iso(hx, hy, z)], an < .6 ? sh(COL.r, .85) : sh(COL.r, .62)); }
      for (let i = 0; i < 27; i++) { const gx = i % 9, gy = Math.floor(i / 9); const k = back(P(t, B(26.1) + i * .075, .4)); if (k <= 0) continue;
        const px = -120 + gx * 52, py = -260 + gy * 52; box(px, py, 0, 40, 40, (i === 13 ? 70 : 46) * k, i === 13 ? COL.r : COL.b); }
      const cnt = Math.round(27 * cl(P(t, B(26.1), 2.2))); if (cnt > 0) { T(String(cnt), L, 1225, 170, COL.w, { w: 900 }); T("/ 27 EU", L + tw(String(cnt), 170) + 16, 1225, 40, COL.gr, { w: 800 }); }
    }
  }
  if (n === "b5") {
    const S = [["car", "AUTO", 31.6], ["plane", "AEROSPACE", 32.4], ["train", "RAILWAYS", 33.3], ["shield", "DEFENCE", 34.1]];
    O = [540, 1030];
    S.forEach(([ic, lb, tt], i) => { const k = back(P(t, B(tt), .5)); if (k <= 0) return; const px = -330 + i * 150, py = 120 - i * 150;
      box(px, py, 0, 110, 110, 70 * k, i === 3 ? COL.r : "#3A3A3A"); faceL(px + 8, py + 100, 26, lb, 18, COL.w, { ls: .04 });
      floatIcon(ic, px + 55, py + 55, 70 * k + 30 + Math.sin(t * 3 + i) * 8, 130, i === 3 ? COL.r : COL.w, Math.min(1, k)); });
    const pb = P(t, B(35.5), .5); if (pb > 0) { MT("BUYER", L, 1180, 110, COL.gr, pb); strike(L, 1140, tw("BUYER", 110), P(t, B(36.9), .3)); MT("PARTNER", L + tw("BUYER", 110) + 40, 1180, 110, COL.g, P(t, B(37.4), .45)); }
  }
  if (n === "b6" || n === "b8") {
    const rev = n === "b8"; O = [540, 1110];
    // EU gate (arch) on the right-back, India block front-left
    const pg = back(P(t, sec.a + .2, .6));
    box(180, -320, 0, 40, 40, 220 * pg, COL.b); box(180, -120, 0, 40, 40, 220 * pg, COL.b); box(180, -320, 220 * pg, 40, 240, 40 * pg, COL.b);
    if (pg > .9) { const [X, Y] = iso(200, -200, 300); flag("EU", X - 60, Y - 40, 120); }
    box(-380, 180, 0, 160, 140, 90 * pg, COL.g); if (pg > .9) { const [X, Y] = iso(-300, 250, 90); flag("IN", X - 50, Y - 80, 100); }
    // containers moving along the lane
    const t0 = rev ? B(56.6) : B(41.2), N = 10;
    for (let i = 0; i < N; i++) {
      let u = cl((t - t0 - i * .35) / 4.2); if (u <= 0) continue; if (rev) u = 1 - u;
      const px = lerp(-300, 200, eio(u)), py = lerp(120, -200, eio(u));
      let col = rev ? COL.b : "#BDBDBD"; if (!rev && P(t, B(45.3) + i * .08, .3) > 0 && i < 9) col = COL.g; if (rev && P(t, B(57.9) + i * .06, .3) > 0 && i > 0) col = "#6F86FF";
      box(px, py, 0, 70, 46, 46, col);
      if (rev && i % 3 === 0) floatIcon(i % 2 ? "car" : "gear", px + 35, py + 23, 70, 56, COL.w);
    }
  }
  if (n === "b7") {
    const rows = [["shirt", "TEXTILES", 16, 49.2, 51.3, -260], ["bag", "LEATHER", 17, 52.1, 53.9, 60]];
    O = [540, 1170];
    for (const [ic, lb, v, t0, tz, px] of rows) { const k = back(P(t, B(t0), .5)); if (k <= 0) continue;
      const z = eo(P(t, B(tz) - .5, .6)); const h = v * 20 * Math.min(1, k) * (1 - z) + 6; const col = z >= 1 ? COL.g : COL.r;
      shadow(px, -60, 130, 130, .4); box(px, -60, 0, 130, 130, h, col);
      floatIcon(ic, px + 65, -60 + 65, h + 40, 96, COL.w);
      lbl((z < 1 ? "≤" : "") + Math.round(v * (1 - z)) + "%", px + 65, 5, h + 170, 92, col);
      faceL(px + 6, 70, 10, lb, 24, COL.w, { ls: .05 }); }
  }
  if (n === "b9") {
    O = [540, 1120];
    const fall = eio(P(t, B(65.7), .8)); const k1 = back(P(t, B(65.2), .5));
    if (k1 > 0) { x.save(); const [X, Y] = iso(-200, 40, 0); x.translate(X, Y); x.rotate(fall * .9); x.translate(-X, -Y + fall * 140); x.globalAlpha *= 1 - fall * .6; box(-260, -20, 0, 120, 120, 160 * k1, "#555"); faceL(-252, 100, 60, "NEWS", 30, COL.w); x.restore(); }
    const k2 = back(P(t, B(66.1), .6)); if (k2 > 0) { box(40, -200, 0, 130, 130, 280 * k2, COL.g); if (k2 > .9) faceL(50, -70, 120, "SECTOR", 30, COL.bg); }
    const k3 = back(P(t, B(68.3), .5)); if (k3 > 0) { box(250, 60, 0, 150, 100, 70 * k3, COL.w); for (let i = 0; i < 4; i++) box(262 + i * 36, 160, 70 * k3, 14, 14, 50 * k3, COL.w); box(250, 60, 120 * k3, 150, 110, 16 * k3, COL.w);
      const [X, Y] = iso(325, 110, 175 * k3); circle(X, Y - 16, 16, Math.floor(t * 2) % 2 ? COL.r : "#5a1408"); }
  }
  if (n === "end") {
    const k = back(P(t, E(.1), .6)), s = 230; shadow(-115, -115, s, s); box(-115, -115, 0, s, s, s * .55 * k, COL.w);
    if (k > .9) { // clock face on top
      const [X, Y] = iso(0, 0, s * .55); x.save(); x.translate(X, Y); x.scale(1, .58); x.rotate(Math.PI / 4);
      x.beginPath(); x.arc(0, 0, 120, 0, 7); x.fillStyle = COL.bg; x.fill(); x.strokeStyle = COL.g; x.lineWidth = 8;
      const a1 = (t - E(0)) * 3, a2 = (t - E(0)) * .25; for (const [a, l] of [[a1, 96], [a2, 64]]) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a - 1.57) * l, Math.sin(a - 1.57) * l); x.stroke(); }
      x.restore(); }
    const p2 = back(P(t, E(1.5), .5)); if (p2 > 0) { box(-420, 120, 0, 110, 110, 60 * p2, COL.g); floatIcon("bubble", -365, 175, 60 * p2 + 30, 110, COL.g); }
    const p3 = back(P(t, E(4.1), .5)); if (p3 > 0) { box(260, -260, 0, 110, 110, 60 * p3, "#2E2E2E"); floatIcon("person", 315, -205, 60 * p3 + 30, 110, COL.w); }
  }
  x.restore();
}
export default { init, draw, HEADS, hookLabel: "3 DAYS" };
