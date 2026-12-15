// ===== Reel 19 · OYO (PRISM) IPO: 7 IPO terms =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b0", 0, 20.8, "OYO IPO"], ["b1", 20.8, 27.8, "IPO"], ["b2", 27.8, 49.8, "FRESH vs OFS"], ["b3", 49.8, 66.1, "DRHP"], ["b4", 66.1, 80.9, "LOT SIZE"],
  ["b5", 80.9, 102.4, "QUOTA"], ["b6", 102.4, 125.8, "ALLOTMENT"], ["b7", 125.8, 136.7, "LISTING"], ["b8", 136.7, 999, "FOLLOW"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b0: [h(0.0, null, "OYO · PRISM", 40, "gr"), h(0.1, null, "IPO TERMS", 110, "y")],
  b1: [h(20.8, null, "TERM 1", 40, "gr"), h(20.9, null, "IPO", 130, "w")],
  b2: [h(27.8, null, "TERM 2", 40, "gr"), h(27.9, null, "FRESH vs OFS", 100, "y")],
  b3: [h(49.8, null, "TERM 3", 40, "gr"), h(49.9, null, "DRHP · RHP", 106, "w")],
  b4: [h(66.1, null, "TERM 4", 40, "gr"), h(66.2, null, "BAND · LOT", 106, "y")],
  b5: [h(80.9, null, "TERM 5", 40, "gr"), h(81.0, null, "RETAIL·HNI·QIB", 84, "w")],
  b6: [h(102.4, null, "TERM 6", 40, "gr"), h(102.5, null, "ALLOTMENT", 104, "y")],
  b7: [h(125.8, null, "TERM 7", 40, "gr"), h(125.9, null, "LISTING GAIN", 96, "w")],
  b8: [h(136.7, null, "AAPNE APPLY KIYA?", 40, "gr"), h(139.6, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "OYO IPO · 7 TERMS", 84, "w"]],
  B: [[-0.6, null, "₹15,000 = 1 LOT", 92, "w"]],
  C: [[-0.6, null, "RETAIL SIRF 10%", 92, "w"]],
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
// ---------- drawn props ----------
const RED = "#FF3B1F", GRN = "#39FF14", OYO = "#EE2A24";
function calendar(cx, cy, s, day, mon, p, sub) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(-.04);
  K.st(() => { x.beginPath(); x.roundRect(-110, -120, 220, 240, 22); }, "#F3F3EF", .8); x.fillStyle = "#E23B3B"; x.beginPath(); x.roundRect(-110, -120, 220, 66, [22, 22, 0, 0]); x.fill();
  T(mon, 0, -72, 40, "#fff", { f: "A", w: 400, al: "center", ls: .1 }); T(day, 0, 70, 120, "#111", { f: "HD", w: 900, al: "center", ls: -.03 }); if (sub) T(sub, 0, 104, 22, "#666", { f: "A", w: 400, al: "center", ls: .08 }); x.restore(); }
function oyo(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.roundRect(-120, -60, 240, 120, 24); }, OYO, .8); T("OYO", 0, 30, 84, "#fff", { f: "HD", w: 900, al: "center", ls: -.02 }); x.restore(); }
function share(cx, cy, s, p, col, rot = 0) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.roundRect(-60, -40, 120, 80, 10); }, col || "#F3F3EF", .8); T("SHARE", 0, 10, 26, "#333", { f: "A", w: 400, al: "center", ls: .08 }); x.restore(); }
function arrowR(x1, y, x2, p, col) { if (p <= 0) return; const xe = x1 + (x2 - x1) * eo(p); x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y); x.lineTo(xe - 16, y); x.stroke();
  x.beginPath(); x.moveTo(xe, y); x.lineTo(xe - 30, y - 22); x.lineTo(xe - 30, y + 22); x.fill(); x.restore(); }
function hbar(lbl, y, frac, p, col, val) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.fillStyle = "rgba(255,255,255,.08)"; x.fillRect(300, y - 30, 600, 60); x.fillStyle = col; x.fillRect(300, y - 30, 600 * frac * eo(p), 60); x.restore();
  T(lbl, 280, y + 14, 38, INK(), { f: "A", w: 400, al: "right", ls: .04, a: eo(p) }); T(val, 310 + 600 * frac * eo(p), y + 16, 40, "#fff", { f: "HD", w: 900, a: eo(p) }); }
function lotto(cx, cy, r, p, t, win) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); K.st(() => { x.beginPath(); x.arc(0, 0, r, 0, 7); }, "rgba(255,255,255,.08)", .8);
  for (let i = 0; i < 9; i++) { const a = t * 3 + i * 2.1, rr = r * .55 * (.4 + .6 * ((i * 37) % 10) / 10); x.fillStyle = [COL.y, RED, "#6EC1FF", GRN][i % 4]; x.beginPath(); x.arc(Math.cos(a) * rr, Math.sin(a * 1.3) * rr, r * .14, 0, 7); x.fill(); }
  x.restore(); if (win > 0) { x.save(); x.fillStyle = COL.y; x.beginPath(); x.arc(cx + r * 1.2, cy + r * .6, r * .22 * back(win), 0, 7); x.fill(); x.restore(); T("1 LOT", cx + r * 1.2, cy + r * .6 + 64, 36, COL.y, { f: "A", w: 400, al: "center", a: eo(win) }); } }
function candle(cx, base, up, s, p) { if (p <= 0) return; const col = up ? GRN : RED, hh = s * eo(p); x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 6;
  x.beginPath(); x.moveTo(cx, base - (up ? hh + 40 : 40)); x.lineTo(cx, base + (up ? 40 : hh + 40)); x.stroke(); x.fillRect(cx - 40, up ? base - hh : base, 80, hh); x.restore(); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 2.2, .35);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { oyo(540, 880, 150, p); K.stamp("APPLIED ✓", 540, 1080, P(t, .8, .3) * (1 - s2), -.06, 64, GRN); } });
      O(() => { if (s2 > 0) { ["FRESH", "OFS", "RHP", "QIB", "LOT", "ALLOT", "LISTING"].forEach((w, i) => K.tag(w, 260 + (i % 3) * 280, 780 + Math.floor(i / 3) * 120, P(t, 2.3 + i * .12, .3))); K.stamp("?", 540, 1180, P(t, 4.0, .3), -.06, 90, RED); } });
    }
    if (V === "B") {
      const s3 = P(t, 2.4, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { num("₹14,989", 540, 960, 150, COL.y, p); lab("1 LOT · 1,153 SHARES", 540, 1040, 42, P(t, .8, .3) * (1 - s3)); oyo(540, 780, 90, p); } });
      O(() => { if (s3 > 0) { lotto(480, 920, 170, s3, t, P(t, 3.8, .4)); } });
    }
    if (V === "C") {
      const s3 = P(t, 3.4, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { hbar("RETAIL", 860, .10, p, COL.y, "10%"); hbar("NII", 960, .15, P(t, .6, .4) * (1 - s3), "#6EC1FF", "15%"); hbar("QIB", 1060, .75, P(t, 1.0, .4) * (1 - s3), "#8C9EB0", "75%"); } });
      O(() => { if (s3 > 0) { K.stamp("KYUN?", 540, 920, s3, -.06, 110, RED); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.0, .35) * out(t, 4.6); if (p > 0) { oyo(540, 860, 150, p); K.icon("person", 540, 1060, 120 * eo(p), "#C9D6E3"); } });
      O(() => K.quiz(540, 1000, P(t, 4.6, .35), t, t > 4.6 && t < 5.5 ? 0 : t >= 5.5 && t < 6.4 ? 1 : t >= 6.4 ? 2 : -1, 4.6, [["A", "10%"], ["B", "35%"], ["C", "50%"]]));
    }
  }
  if (n === "b0") {
    const s2 = P(t, B(5.7), .4);
    O(() => { const m = 1 - s2; if (m > 0) { oyo(540, 740, 100, pp(t, B(0.0)) * m); [["15", "BAND"], ["16", "ALLOT"], ["18", "LIST"]].forEach(([d, l], i) => { const q = P(t, B([0.8, 2.8, 4.0][i]), .35) * m; calendar(250 + i * 290, 1000, 95, d, "DEC", q, l); }); } });
    O(() => { if (s2 > 0) { const ws = [["FRESH ISSUE", 6.7], ["OFS", 7.7], ["RHP", 8.5], ["QIB", 9.4], ["LOT SIZE", 10.1], ["ALLOTMENT", 11.1], ["LISTING GAIN", 11.8]];
      ws.forEach(([w, a], i) => K.tag(w, 300 + (i % 2) * 480, 740 + Math.floor(i / 2) * 110, P(t, B(a), .3) * (1 - P(t, B(14.3), .3))));
      const q = P(t, B(14.5), .4); if (q > 0) { K.stamp("ANDHERE MEIN TEER?", 540, 900, q, -.05, 60, RED); }
      const r = P(t, B(18.7), .4); if (r > 0) { num("7", 540, 1130, 200, COL.y, r); lab("TERMS", 540, 1180, 40, r); } } });
  }
  if (n === "b1") {
    { const m = pp(t, B(20.9)); if (m > 0) { const cam = camAt(t, [[0, 1000, 950, .5, 1]]); const pj = K.map(cam, { "356": IND }, eo(m) * .9);
      K.pin(pj(pt("mumbai")), "NSE · BSE", P(t, B(25.8), .35), COL.y, 1); O(() => K.flagX("IN", 860, 1200, 110, m));
      O(() => { K.icon("build", 300, 760, 150 * eo(P(t, B(22.3), .4)), "#C9D6E3"); [0, 1, 2].forEach(i => share(480 + i * 70, 770 + i * 10, 70, P(t, B(24.0) + i * .15, .3), "#F3F3EF", -.1 + i * .1)); K.icon("person", 760, 760, 90 * eo(P(t, B(24.3), .3)), "#C9D6E3"); }); } }
  }
  if (n === "b2") {
    const s2 = P(t, B(37.5), .4), s3 = P(t, B(44.4), .4);
    O(() => { const m = 1 - s2; if (m > 0) { lab("FRESH ISSUE", 540, 740, 48, pp(t, B(31.4)) * m, GRN); share(380, 900, 120, P(t, B(32.5), .3) * m, "#DFFFD6"); lab("NEW", 380, 980, 30, P(t, B(32.6), .3) * m, GRN);
      arrowR(470, 900, 650, P(t, B(33.9), .4) * m, GRN); K.icon("build", 760, 890, 160 * eo(P(t, B(34.2), .3) * m), "#C9D6E3");
      K.tag("GROWTH · KARZ", 540, 1120, P(t, B(35.8), .3) * m); } });
    O(() => { const m = s2 * (1 - s3); if (m > 0) { lab("OFFER FOR SALE", 540, 740, 48, m, ORG); K.icon("person", 330, 890, 140 * eo(m), "#C9D6E3"); share(330, 1000, 80, P(t, B(39.6), .3) * (1 - s3), "#F3F3EF");
      arrowR(430, 900, 620, P(t, B(40.8), .4) * (1 - s3), ORG); K.icon("wallet", 750, 890, 150 * eo(P(t, B(41.3), .3) * (1 - s3)), "#D9A86C");
      K.stamp("COMPANY: ₹0", 540, 1140, P(t, B(43.2), .3) * (1 - s3), -.05, 56, RED); } });
    O(() => { if (s3 > 0) { oyo(540, 780, 100, s3); num("₹3,350 CR", 540, 1000, 140, COL.y, P(t, B(45.6), .4)); K.tag("100% FRESH · OFS 0", 540, 1120, P(t, B(48.0), .3)); } });
  }
  if (n === "b3") {
    const s2 = P(t, B(60.6), .4);
    O(() => { const p = pp(t, B(49.9)); if (p > 0) { K.icon("doc", 540 - 200 * s2, 880, 260 * eo(p), "#F3F3EF"); lab(s2 > .5 ? "DRHP" : "DRHP → SEBI", 540 - 200 * s2, 1060, 40, p, COL.y);
      ["BUSINESS", "PROMOTERS", "KARZ", "RISKS"].forEach((w, i) => K.tag(w, 260 + (i % 2) * 560, 760 + Math.floor(i / 2) * 400, P(t, B([57.1, 57.8, 58.6, 59.2][i]), .3) * (1 - s2)));
      if (s2 > 0) { K.icon("doc", 760, 880, 260 * eo(s2), "#DFFFD6"); lab("RHP · FINAL", 760, 1060, 40, s2, GRN); K.stamp("ASLI SYLLABUS", 540, 1180, P(t, B(64.1), .3), -.05, 56, COL.y); } } });
  }
  if (n === "b4") {
    const s2 = P(t, B(71.7), .4);
    O(() => { const m = 1 - s2; if (m > 0) { num("₹12 - ₹13", 540, 960, 150, COL.y, P(t, B(70.1), .4) * m); lab("PRICE BAND", 540, 1040, 44, P(t, B(69.3), .3) * m); oyo(540, 780, 80, pp(t, B(66.2)) * m); } });
    O(() => { if (s2 > 0) { K.icon("box", 300, 880, 220 * eo(s2), "#D9A86C"); num("1,153", 720, 860, 120, "#fff", P(t, B(74.7), .3)); lab("SHARES / LOT", 720, 910, 32, P(t, B(75.6), .3));
      num("₹14,989", 720, 1050, 100, COL.y, P(t, B(77.8), .3)); lab("@ ₹13", 720, 1095, 30, P(t, B(78.0), .3)); K.stamp("MIN 1 LOT", 540, 1190, P(t, B(79.7), .3), -.05, 56, RED); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(93.0), .4);
    O(() => { const m = 1 - s2; if (m > 0) { [["RETAIL", "≤ ₹2 LAKH", 84.1, "#6EC1FF"], ["HNI", "> ₹2 LAKH", 87.4, "#C9A44C"], ["QIB", "BANKS · MF", 89.6, "#8C9EB0"]].forEach(([a, b, s, c], i) => {
      const q = P(t, B(s), .35) * m; if (q <= 0) return; K.icon(i === 2 ? "build" : "person", 220 + i * 320, 840, (i === 1 ? 150 : 130) * eo(q), c); lab(a, 220 + i * 320, 980, 44, q, c); lab(b, 220 + i * 320, 1030, 28, q); }); } });
    O(() => { if (s2 > 0) { hbar("AKSAR", 800, .35, s2, "#6EC1FF", "35%+"); lab("RETAIL QUOTA", 600, 740, 30, s2); hbar("OYO", 940, .10, P(t, B(98.7), .4), COL.y, "10%"); hbar("QIB", 1060, .75, P(t, B(100.8), .4), "#8C9EB0", "75%+");
      if (V === "D") K.burst("A ✓", 880, 1170, 80, P(t, B(98.7), .3), COL.y, "#111", 46); } });
  }
  if (n === "b6") {
    const s2 = P(t, B(111.9), .4), s3 = P(t, B(118.4), .4);
    O(() => { const m = 1 - s2; if (m > 0) { [0, 1, 2].forEach(i => share(300 + i * 40, 840 + i * 20, 90, P(t, B(106.6), .35) * m)); lab("1 LAKH", 340, 980, 40, P(t, B(106.8), .3) * m);
      for (let i = 0; i < 10; i++) K.icon("person", 600 + (i % 5) * 80, 820 + Math.floor(i / 5) * 110, 70 * eo(P(t, B(108.4) + i * .05, .3) * m), "#C9D6E3"); lab("10 LAKH DEMAND", 760, 1060, 36, P(t, B(108.6), .3) * m);
      K.stamp("10X", 540, 1170, P(t, B(110.1), .3) * m, -.06, 80, COL.y); } });
    O(() => { const m = s2 * (1 - s3); if (m > 0) lotto(480, 920, 170, m, t, P(t, B(115.7), .4) * (1 - s3)); });
    O(() => { if (s3 > 0) { K.icon("lock", 380, 880, 180 * eo(P(t, B(121.5), .4)), COL.y); lab("BLOCK", 380, 1030, 40, P(t, B(121.8), .3), COL.y);
      lab("MILE → KATEGA", 720, 860, 40, P(t, B(123.5), .3), GRN); lab("NAHI → UNBLOCK", 720, 960, 40, P(t, B(124.8), .3), "#6EC1FF"); lab("UPI MANDATE", 540, 1170, 36, P(t, B(119.8), .3)); } });
  }
  if (n === "b7") {
    O(() => { const p = pp(t, B(125.9)); if (p > 0) { x.save(); x.setLineDash([14, 10]); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 4; x.globalAlpha *= eo(p); x.beginPath(); x.moveTo(140, 960); x.lineTo(940, 960); x.stroke(); x.restore();
      lab("IPO PRICE", 940, 1000, 32, p, "#ccc", "right"); candle(360, 960, true, 160, P(t, B(130.1), .4)); lab("GAIN", 360, 740, 44, P(t, B(131.4), .3), GRN);
      candle(700, 960, false, 140, P(t, B(132.3), .4)); lab("LOSS", 700, 1200, 44, P(t, B(133.3), .3), RED); K.stamp("NO GUARANTEE", 540, 820, P(t, B(135.6), .3), -.05, 56, RED); } });
  }
  if (n === "b8") {
    const f2 = P(t, B(139.6), .4);
    O(() => { const p = pp(t, B(136.8)) * (1 - f2); if (p > 0) { oyo(540, 860, 120, p); K.bubble("APPLY KIYA?", 540, 1080, 420, 120, P(t, B(137.3), .35) * (1 - f2), 540, 960, 50); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(141.0), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 9, hookLabel: "OYO IPO" };
