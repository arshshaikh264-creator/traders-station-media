// ===== Reel 12 · Vada pav wala kitna kamaata hai: a best-case street-food P&L =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 6.8, "SETUP"], ["b2", 6.8, 18.8, "MARGIN"], ["b3", 18.8, 26.6, "KHARCHA"], ["b4", 26.6, 40.9, "FOOTFALL"], ["b5", 40.9, 58.45, "HISAAB"],
  ["b6", 59.95, 76.5, "VS SALARY"], ["b7", 76.5, 92.0, "REALITY CHECK"], ["b8", 92.0, 999, "AAP BATAO"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0, null, "MAAN LO", 44, "gr"), h(0.6, null, "VADA PAV REHDI", 96, "w")],
  b2: [h(6.8, null, "1 VADA PAV", 44, "gr"), h(7.6, null, "₹25 → ₹12.5", 100, "w"), h(16.3, null, "50% MARGIN", 110, "g")],
  b3: [h(18.8, null, "UPAR KA KHARCHA", 64, "w"), h(24.0, null, "SAVE KARO", 44, "y")],
  b4: [h(26.6, null, "FOOTFALL", 44, "gr"), h(26.9, null, "5,000 LOG / DIN", 84, "w"), h(38.8, null, "300 VADA PAV", 96, "y")],
  b5: [h(40.9, null, "ASLI HISAAB", 44, "gr"), h(41.2, null, "₹ PER DIN", 90, "w"), h(53.0, null, "₹91,000 / MAHINA", 76, "g")],
  b6: [h(59.95, null, "COMPARE", 44, "gr"), h(60.2, null, "SALARY vs REHDI", 84, "w"), h(71.0, null, "TAX: ZERO?", 96, "y")],
  b7: [h(76.6, null, "RUKO", 120, "y"), h(77.1, null, "BEST CASE HAI", 70, "w"), h(88.0, null, "MARGIN × VOLUME", 74, "g")],
  b8: [h(92.1, null, "DOST KO BHEJO", 70, "w"), h(95.0, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "VADA PAV vs SALARY", 76, "w"]],
  B: [[-0.6, null, "₹25 → ₹91,000?", 90, "w"]],
  C: [[-0.6, null, "NAUKRI YA REHDI?", 86, "w"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"]],
};
function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; Object.assign(HEADS, mkHeads()); HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const INK = () => K.S.chipInk || "#fff";
const TEALC = "#2EC4B6", ORG = "#FF9F43", IND = "#D9822B";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "HD", w: 900, al, ls: -.02, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col, al = "center") => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al, ls: .03, a: eo(p) }); };
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
// ---------- drawn props (all own drawings) ----------
function vadaPav(cx, cy, s, p, t = 0) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy + Math.sin(t * 3) * s * .02); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.ellipse(0, 22, 92, 34, 0, 0, 7); }, "#E9B872", .8); // bottom bun
  K.st(() => { x.beginPath(); x.ellipse(0, 2, 84, 30, 0, 0, 7); }, "#C9822B", .8); // vada
  x.fillStyle = "#3BAA4E"; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(-60 + i * 30, -14, 16, 8, .3, 0, 7); x.fill(); } // chutney
  K.st(() => { x.beginPath(); x.moveTo(-90, -18); x.quadraticCurveTo(0, -110, 90, -18); x.closePath(); }, "#EDC07E", .8); // top bun
  x.fillStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse(-40 + i * 20, -50 - (i % 2) * 10, 5, 3, 0, 0, 7); x.fill(); }
  x.restore();
}
function cart(cx, cy, s, p, t = 0) { // rehdi
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.rect(-150, -150, 300, 16); }, "#D9534F", .8);
  for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? "#fff" : "#D9534F"; x.fillRect(-150 + i * 50, -134, 50, 34); }
  x.strokeStyle = "#8A939E"; x.lineWidth = 8; x.beginPath(); x.moveTo(-130, -100); x.lineTo(-130, 0); x.moveTo(130, -100); x.lineTo(130, 0); x.stroke();
  K.st(() => { x.beginPath(); x.roundRect(-160, 0, 320, 90, 10); }, "#2F6FB0", .8);
  T("VADA PAV", 0, 62, 44, "#fff", { f: "A", w: 400, al: "center", ls: .06 });
  K.st(() => { x.beginPath(); x.ellipse(-60, -12, 60, 16, 0, 0, 7); }, "#555", .6); // kadhai
  for (let i = 0; i < 3; i++) { x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 4; x.beginPath(); const yy = -30 - ((t * 40 + i * 20) % 60); x.moveTo(-70 + i * 10, -30); x.quadraticCurveTo(-90 + i * 14, (yy - 30) / 2, -70 + i * 10, yy); x.stroke(); }
  [[-110, 110], [110, 110]].forEach(([wx, wy]) => { K.st(() => { x.beginPath(); x.arc(wx, wy, 30, 0, 7); }, "#333", .7); });
  x.restore();
}
function crowd(cx, cy, n, cols, p, hiN = 0, t = 0) { // dot grid of people; first hiN highlighted
  if (p <= 0) return; const per = Math.ceil(Math.sqrt(n * 1.4)), rows = Math.ceil(n / per), g = Math.min(820 / per, 520 / rows);
  for (let i = 0; i < n; i++) { const r = Math.floor(i / per), c = i % per, q = cl(p * 2 - i / n); if (q <= 0) continue;
    x.fillStyle = i < hiN ? COL.y : (cols || "rgba(255,255,255,.35)"); x.beginPath(); x.arc(cx + (c - (per - 1) / 2) * g, cy + (r - (rows - 1) / 2) * g, g * .32 * eo(q), 0, 7); x.fill(); }
}
function clock(cx, cy, r, p, a1, a2, col) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.arc(0, 0, r, 0, 7); }, "#F7F4EC", .8); x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r * .86, -Math.PI / 2 + a1 / 12 * Math.PI * 2, -Math.PI / 2 + a2 / 12 * Math.PI * 2); x.closePath(); x.globalAlpha = .7; x.fill(); x.globalAlpha = 1;
  x.fillStyle = "#111"; x.beginPath(); x.arc(0, 0, 10, 0, 7); x.fill(); x.restore(); }
function ledger(cx, cy, w, rows, t, p) { // [label, value, t0, col]
  if (p <= 0) return; const k = back(p), hh = 110 + rows.length * 96; x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-w / 2, -hh / 2, w, hh, 24); }, K.S.quizFill || "#F3F3EF", .8);
  rows.forEach(([l, v, t0, col], i) => { const q = P(t, t0, .35); if (q <= 0) return; const y = -hh / 2 + 90 + i * 96;
    T(l, -w / 2 + 40, y, 40, "#333", { f: "A", w: 400, ls: .03, a: eo(q) }); T(v, w / 2 - 40, y + 4, 60, col || "#111", { f: "HD", w: 900, al: "right", ls: -.02, a: eo(q) });
    if (i < rows.length - 1) { x.fillStyle = "rgba(0,0,0,.12)"; x.fillRect(-w / 2 + 40, y + 34, w - 80, 2); } });
  x.restore();
}
function cmpBars(cx, cy, w, hh, t, items) { // [label, value, t0, col, txt]
  const mx = Math.max(...items.map(i => i[1])), n = items.length, bw = w / n * .5;
  items.forEach(([l, v, t0, col, txt], i) => { const q = eo(P(t, t0, .7)); if (q <= 0) return; const X = cx - w / 2 + (i + .5) * w / n, bh = hh * v / mx * q;
    K.st(() => { x.beginPath(); x.rect(X - bw / 2, cy + hh / 2 - bh, bw, bh); }, col, .7); num(txt, X, cy + hh / 2 - bh - 24, 60, col, q); lab(l, X, cy + hh / 2 + 54, 38, q); });
}
function cloud(cx, cy, s, p, t, rain = 1) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  K.st(() => { x.beginPath(); x.arc(cx - s * .4, cy, s * .38, 0, 7); x.arc(cx, cy - s * .22, s * .5, 0, 7); x.arc(cx + s * .45, cy, s * .36, 0, 7); }, "#9AA7B4", .8);
  if (rain) { x.strokeStyle = "#6EC3FF"; x.lineWidth = 6; for (let i = 0; i < 7; i++) { const yy = ((t * 500 + i * 47) % 160); x.beginPath(); x.moveTo(cx - s * .6 + i * s * .2, cy + s * .35 + yy); x.lineTo(cx - s * .62 + i * s * .2, cy + s * .35 + yy + 30); x.stroke(); } }
  x.restore(); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.0, .4);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { vadaPav(540, 920, 330, p, t); K.burst("?", 820, 760, 90, P(t, 1.8, .3) * (1 - s2), COL.y, "#111", 80); } });
      O(() => { if (s2 > 0) { lockup("SALARY", "sharma jaayegi", 540, 900, 200, s2, { q: P(t, 4.6, .5) }); } });
    }
    if (V === "B") {
      const s2 = P(t, 1.7, .35);
      O(() => { const p = pp(t, -.3) * (1 - s2); if (p > 0) { vadaPav(540, 920, 300, p, t); K.tag("₹25", 540, 1120, p); } });
      O(() => { if (s2 > 0) { num("₹91,000", 540, 960, 190, COL.g, s2); lab("PER MAHINA?", 540, 1060, 50, P(t, 2.8, .35), COL.y); K.stamp("HISAAB DEKHO", 540, 1180, P(t, 4.3, .3), -.05, 52); } });
    }
    if (V === "C") {
      const s2 = P(t, 1.2, .35), s3 = P(t, 3.6, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { K.icon("doc", 320, 930, 230 * eo(p), "#C9D6E3", 0); lab("NAUKRI", 320, 1110, 46, p); lab("VS", 540, 950, 70, s2 * (1 - s3), COL.y); cart(760, 930, 110, s2 * (1 - s3), t); } });
      O(() => { if (s3 > 0) lockup("HISAAB", "chaunk jaaoge", 540, 920, 200, s3, { q: P(t, 4.6, .5) }); });
    }
    if (V === "D") {
      O(() => { const p = P(t, .9, .35) * out(t, 4.4); if (p > 0) vadaPav(540, 930, 300, p, t); });
      O(() => K.quiz(540, 1000, P(t, 4.4, .35), t, t > 4.5 && t < 5.3 ? 0 : t >= 5.3 && t < 6.2 ? 1 : t >= 6.2 ? 2 : -1, 4.4, [["A", "₹20,000"], ["B", "₹50,000"], ["C", "₹90,000"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(4.0), .4);
    { const m = pp(t, B(0)) * (1 - s2); if (m > 0) { const cam = camAt(t, [[B(0), 760, 800, .5, 1], [B(2.2), 590, 1150, 1.3, 1.6]]); const pj = K.map(cam, { "356": IND }, eo(m));
      K.pin(pj(pt("mumbai")), "STATION KE BAHAR", P(t, B(1.6), .35) * m, COL.r, 1); O(() => K.flagX("IN", 820, 1170, 130, P(t, B(.6), .35) * m)); } }
    O(() => { if (s2 > 0) { cart(540, 860, 190, s2, t); num("₹25,000", 540, 1190, 90, COL.y, P(t, B(5.3), .35)); } });
  }
  if (n === "b2") {
    const s2 = P(t, B(9.4), .4), s3 = P(t, B(16.2), .4);
    O(() => { const p = pp(t, B(6.9)) * (1 - s2); if (p > 0) { vadaPav(540, 930, 300, p, t); K.tag("₹25", 540, 1120, P(t, B(8.2), .3) * (1 - s2)); } });
    O(() => { const p = s2 * (1 - s3); if (p > 0) { [["PAV", 9.5], ["AALOO", 10.1], ["BESAN", 10.6], ["TEL", 11.2], ["CHUTNEY", 11.6], ["GAS", 12.2]].forEach(([s, ts], i) => K.tag(s, 330 + (i % 2) * 420, 780 + Math.floor(i / 2) * 120, P(t, B(ts), .3) * (1 - s3))); num("= ₹12.5", 540, 1200, 110, COL.r, P(t, B(15.0), .35) * (1 - s3)); } });
    O(() => { if (s3 > 0) { donutish(t, s3); } });
  }
  if (n === "b3") {
    O(() => { const p = pp(t, B(18.9)); if (p > 0) { K.icon("gavel", 330, 900, 220 * eo(p), "#C9D6E3", 0); lab("MUNICIPALITY", 330, 1080, 40, p); K.icon("doc", 750, 900, 200 * eo(P(t, B(20.1), .35)), "#F2E6C8", 0); lab("PERMISSION", 750, 1080, 40, P(t, B(20.1), .35)); num("−₹250 / DIN", 540, 1190, 80, COL.r, P(t, B(22.5), .35)); } });
    O(() => K.stamp("SAVE THIS REEL", 540, 760, P(t, B(24.0), .3) * out(t, B(26.5)), -.05, 50, COL.y));
  }
  if (n === "b4") {
    const s2 = P(t, B(30.1), .4), s3 = P(t, B(35.5), .4);
    O(() => { const p = pp(t, B(26.9)) * (1 - s2); if (p > 0) crowd(540, 940, 100, null, p, 0, t); });
    O(() => { const p = s2 * (1 - s3); if (p > 0) { clock(330, 930, 150, p, 7, 11, COL.y); clock(750, 930, 150, P(t, B(32.7), .35) * (1 - s3), 5, 9, ORG); lab("SUBAH 7–11", 330, 1130, 40, p); lab("SHAAM 5–9", 750, 1130, 40, P(t, B(32.7), .35) * (1 - s3)); } });
    O(() => { if (s3 > 0) { crowd(540, 920, 100, null, s3, Math.round(6 * cl((t - B(36.2)) / .8)), t); num("6%", 860, 760, 110, COL.y, P(t, B(36.2), .35)); num("= 300 / DIN", 540, 1210, 90, COL.y, P(t, B(39.3), .35)); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(50.9), .4);
    O(() => ledger(540, 930, 820, [["300 × ₹25", "₹7,500", B(41.3), "#111"], ["− KHARCHA", "₹3,750", B(45.2), "#D63A2F"], ["− UPAR KA", "₹250", B(48.3), "#D63A2F"], ["= PROFIT / DIN", "₹3,500", B(49.8), "#14A44D"]], t, pp(t, B(41.0)) * (1 - s2)));
    O(() => { if (s2 > 0) { num("× 26 DIN", 540, 800, 80, "#fff", s2); num("₹91,000", 540, 980, 190, COL.g, P(t, B(53.3), .35)); if (V === "D") K.burst("C ✓", 880, 740, 90, P(t, B(53.5), .3), COL.y, "#111", 50); K.tag("SETUP WAPAS: 1 HAFTA", 540, 1150, P(t, B(57.0), .35)); } });
  }
  if (n === "b6") {
    const s2 = P(t, B(70.9), .4);
    O(() => { const p = pp(t, B(60.0)) * (1 - s2); if (p > 0) { cmpBars(540, 880, 760, 340, t, [["SALARIED AVG", 21, B(65.6), "#8AA1B5", "₹21K"], ["VADA PAV*", 91, B(68.0), COL.g, "₹91K"]]); K.burst("~4x", 850, 720, 100, P(t, B(69.8), .3), COL.y, "#111", 54); lab("Source: PLFS 2025 · *best case", 540, 1165, 28, p, "rgba(255,255,255,.6)"); } });
    O(() => { if (s2 > 0) { num("~₹11 LAKH / SAAL", 540, 860, 90, COL.y, s2); K.icon("shield", 540, 1030, 260 * eo(P(t, B(73.0), .35)), COL.g, 0); lab("₹12L TAK", 540, 1040, 32, P(t, B(73.4), .3), "#111"); K.stamp("TAX ZERO*", 540, 1190, P(t, B(75.5), .3), -.05, 56, COL.y); } });
  }
  if (n === "b7") {
    const s2 = P(t, B(78.6), .35), s3 = P(t, B(86.3), .4);
    O(() => { const p = pp(t, B(76.6), .3) * (1 - s2); if (p > 0) { K.icon("shield", 540, 930, 320 * back(p), COL.y, 0); lab("RUKO", 540, 940, 56, p, "#111"); } });
    O(() => { const p = s2 * (1 - s3); if (p > 0) { cloud(300, 760, 170, p, t); K.tag("COMPETITION", 750, 820, P(t, B(79.6), .3) * (1 - s3)); cmpBars(600, 1080, 560, 170, t, [["ACHHA DIN", 300, B(80.6), COL.g, "300"], ["BURA DIN", 200, B(81.6), COL.r, "200"]]); } });
    O(() => { if (s3 > 0) { lockup("MARGIN", "× volume", 540, 900, 220, s3, { q: P(t, B(89.0), .5) }); } });
  }
  if (n === "b8") {
    const f2 = P(t, B(94.9), .4);
    O(() => { const p = pp(t, B(92.1)) * (1 - f2); if (p > 0) { K.icon("person", 360, 930, 210, "#8AA1B5", 0); K.bubble("SALARY\nKAM HAI!", 700, 840, 330, 140, P(t, B(93.5), .35) * (1 - f2), 470, 880, 40); K.tag("SEND KARO ➜", 540, 1170, P(t, B(92.4), .3) * (1 - f2)); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(95.6), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function donutish(t, p) { x.save(); x.globalAlpha *= eo(p); const cx = 540, cy = 930, r = 200, e = eio(cl((t - B(16.4)) / 1)); x.lineWidth = 70; x.strokeStyle = COL.r; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.strokeStyle = COL.g; x.beginPath(); x.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * e); x.stroke(); x.restore(); num("50%", cx, cy + 40, 120, COL.g, p); lab("PROFIT", cx + 330, cy - 120, 40, p, COL.g); lab("KHARCHA", cx - 330, cy + 150, 40, p, COL.r); }
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 8, hookLabel: "VADA PAV" };
