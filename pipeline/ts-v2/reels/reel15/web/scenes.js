// ===== Reel 15 · Sasta share vs undervalued: 5 checks + value trap =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 15.4, "CHECK 1"], ["b2", 15.4, 22.9, "CHECK 2"], ["b3", 22.9, 26.6, "SAVE"], ["b4", 26.6, 34.9, "CHECK 3"], ["b5", 34.9, 44.3, "CHECK 4"],
  ["b6", 44.3, 53.6, "CHECK 5"], ["b7", 53.6, 60.0, "WARNING"], ["b8", 60.0, 999, "AAP BATAO"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "CHECK 1 / 5", 40, "gr"), h(0.1, null, "PE RATIO", 110, "y")],
  b2: [h(15.4, null, "CHECK 2 / 5", 40, "gr"), h(15.5, null, "PB RATIO", 110, "y")],
  b3: [h(22.9, null, "RUKO!", 40, "gr"), h(23.0, null, "SAVE KARO", 100, "w")],
  b4: [h(26.6, null, "CHECK 3 / 5", 40, "gr"), h(26.7, null, "GROWTH", 110, "y")],
  b5: [h(34.9, null, "CHECK 4 / 5", 40, "gr"), h(35.0, null, "DEBT", 110, "y")],
  b6: [h(44.3, null, "CHECK 5 / 5", 40, "gr"), h(44.4, null, "CASH FLOW", 110, "y")],
  b7: [h(53.6, null, "WARNING", 40, "gr"), h(58.0, null, "VALUE TRAP", 110, "w")],
  b8: [h(60.0, null, "AAPKI BAARI", 64, "w"), h(62.6, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "SASTA ≠ UNDERVALUED", 76, "w"]],
  B: [[-0.6, null, "₹100 vs ₹10,000", 84, "w"]],
  C: [[-0.6, null, "DIAMOND YA KAANCH?", 80, "w"]],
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
function panel(cx, cy, w, hh, p, fn) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-w / 2, -hh / 2, w, hh, 28); }, K.S.quizFill || "#F3F3EF", .8); fn(w, hh); x.restore(); }
function hbars(t, rows, y0, p, t0) { // [label, value, color]; max 30
  rows.forEach(([lb, v, c], i) => { const q = eo(P(t, t0 + i * .5, .5)) * p, y = y0 + i * 120; if (q <= 0) return;
    T(lb, 120, y - 14, 34, "#fff", { f: "A", w: 400, ls: .04, a: q }); x.fillStyle = c; x.fillRect(120, y, 620 * v / 30 * q, 50);
    T(String(v), 140 + 620 * v / 30 * q, y + 42, 50, c, { f: "HD", w: 900, a: q }); }); }
function diamond(cx, cy, s, p, col = "#7FE7FF") { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.moveTo(-60, -20); x.lineTo(-30, -55); x.lineTo(30, -55); x.lineTo(60, -20); x.lineTo(0, 60); x.closePath(); }, col, .8);
  x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 3; x.beginPath(); x.moveTo(-60, -20); x.lineTo(60, -20); x.moveTo(-15, -55); x.lineTo(0, 60); x.lineTo(15, -55); x.stroke(); x.restore(); }
function lines(t, a, p, bad) { // profit vs OCF lines over 5 years
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const X0 = 140, X1 = 940, Y0 = 1180, Hh = 380;
  x.strokeStyle = "rgba(255,255,255,.3)"; x.lineWidth = 3; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X1, Y0); x.stroke();
  const pr = [.2, .35, .5, .68, .85], oc = bad ? [.18, .15, .1, .08, .05] : [.15, .3, .46, .62, .8], q = eio(cl((t - a) / 1.6));
  [[pr, "#FFD400", "PROFIT"], [oc, bad ? "#FF3B1F" : "#39FF14", "CASH FLOW"]].forEach(([d, c, lb]) => { x.strokeStyle = c; x.lineWidth = 12; x.lineCap = "round"; x.beginPath();
    const m = q * 4; for (let i = 0; i <= Math.ceil(m); i++) { const j = Math.min(i, m), i0 = Math.floor(j), fr = j - i0, v = i0 < 4 ? lerp(d[i0], d[i0 + 1], fr) : d[4];
      const xx = X0 + (X1 - X0) * j / 4, yy = Y0 - Hh * v; i ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke();
    if (q > .95) T(lb, X1, Y0 - Hh * d[4] + (lb === "PROFIT" ? -30 : 56), 34, c, { f: "A", w: 400, al: "right", ls: .04 }); });
  x.restore(); }
function growth(t, a, p) { // sales & profit bars rising over 5 years
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const X0 = 170, Y0 = 1110;
  for (let i = 0; i < 5; i++) { const q = eo(P(t, a + i * .25, .45)); const s = (.3 + i * .14) * 380 * q, pr = (.18 + i * .1) * 380 * q;
    x.fillStyle = "#3D9BFF"; x.fillRect(X0 + i * 160, Y0 - s, 56, s); x.fillStyle = "#39FF14"; x.fillRect(X0 + i * 160 + 64, Y0 - pr, 56, pr);
    T("Y" + (i + 1), X0 + i * 160 + 60, Y0 + 40, 30, "rgba(255,255,255,.6)", { f: "A", w: 400, al: "center" }); }
  T("SALES", X0, 700, 36, "#3D9BFF", { f: "A", w: 400, ls: .04 }); T("PROFIT", X0 + 200, 700, 36, "#39FF14", { f: "A", w: 400, ls: .04 });
  x.restore(); }
function meter(t, cx, cy, v, lb, col, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  x.lineWidth = 30; x.lineCap = "round"; x.strokeStyle = "rgba(255,255,255,.15)"; x.beginPath(); x.arc(0, 0, 150, Math.PI, 2 * Math.PI); x.stroke();
  x.strokeStyle = col; x.beginPath(); x.arc(0, 0, 150, Math.PI, Math.PI + Math.PI * Math.min(1, v / 3) * eo(p)); x.stroke();
  T(v.toFixed(1), 0, -20, 90, col, { f: "HD", w: 900, al: "center" }); T(lb, 0, 60, 34, "#fff", { f: "A", w: 400, al: "center", ls: .04 }); x.restore(); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.2, .35);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { num("₹", 540, 960, 300, COL.y, p); K.stamp("SASTA NAHI", 540, 1120, P(t, 1.8, .3) * (1 - s2), -.06, 64, COL.r); } });
      O(() => { if (s2 > 0) lockup("5 CHECKS", "undervalued?", 540, 920, 190, s2, { q: P(t, 4.6, .5) }); });
    }
    if (V === "B") {
      const s2 = P(t, 2.9, .3), s3 = P(t, 3.8, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { num("₹100", 540, 820, 170, COL.g, p); num("₹10,000", 540, 1020, 150, COL.r, P(t, 1.5, .35) * (1 - s3)); K.stamp("GALAT!", 540, 920, s2 * (1 - s3), -.08, 90); } });
      O(() => { if (s3 > 0) lockup("5 CHECKS", "asli sasta", 540, 930, 190, s3, { q: P(t, 5.3, .5) }); });
    }
    if (V === "C") {
      const s3 = P(t, 3.4, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { diamond(360, 920, 240, p); diamond(740, 920, 240, P(t, 1.8, .35) * (1 - s3), "rgba(200,220,230,.35)"); lab("ASLI", 360, 1100, 44, p, COL.g); lab("SIRF CHAMAK", 740, 1100, 44, P(t, 1.8, .35) * (1 - s3), COL.r); } });
      O(() => { if (s3 > 0) lockup("5 CHECKS", "farak pehchaano", 540, 930, 190, s3, { q: P(t, 4.5, .5) }); });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.1, .35) * out(t, 3.5); if (p > 0) { K.icon("build", 540, 900, 240 * eo(p), "#C9D6E3", 0); lab("BANK SHARES · BEST RATIO?", 540, 1100, 42, p); } });
      O(() => K.quiz(540, 1000, P(t, 3.5, .35), t, t > 3.6 && t < 4.6 ? 0 : t >= 4.6 && t < 5.5 ? 1 : t >= 5.5 ? 2 : -1, 3.5, [["A", "PE RATIO"], ["B", "PB RATIO"], ["C", "DIVIDEND YIELD"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(7.9), .4);
    O(() => panel(540, 900, 860, 420, pp(t, B(0.1)) * (1 - s2), (w, hh) => {
      T("PRICE", -260, -60, 40, "#666", { f: "A", w: 400, al: "center", ls: .06 }); T("₹20", -260, 40, 120, "#111", { f: "HD", w: 900, al: "center" });
      T("÷", -40, 20, 90, "#999", { f: "HD", w: 900, al: "center" });
      T("PROFIT", 200, -60, 40, "#666", { f: "A", w: 400, al: "center", ls: .06 }); T("₹1", 200, 40, 120, "#14A44D", { f: "HD", w: 900, al: "center" });
      const q = P(t, B(4.6), .35); if (q > 0) T("PE = 20", 0, 160, 70, "#E0A800", { f: "HD", w: 900, al: "center", a: eo(q) }); }));
    O(() => { if (s2 > 0) { hbars(t, [["IS COMPANY KA PE AAJ", 15, "#39FF14"], ["APNA PURANA AVG", 22, "#8AA1B5"], ["INDUSTRY AVG", 25, "#8AA1B5"]], 760, s2, B(7.9)); lab("udaharan ke liye", 540, 1180, 30, s2, "rgba(255,255,255,.5)");
      if (P(t, B(14.0), .3) > 0) mark(true, 880, 760, 140, P(t, B(14.0), .3)); } });
  }
  if (n === "b2") {
    O(() => panel(540, 900, 860, 420, pp(t, B(15.5)), (w, hh) => {
      T("PRICE", -260, -60, 40, "#666", { f: "A", w: 400, al: "center", ls: .06 }); T("₹", -260, 40, 120, "#111", { f: "HD", w: 900, al: "center" });
      T("÷", -40, 20, 90, "#999", { f: "HD", w: 900, al: "center" });
      T("BOOK VALUE", 200, -60, 40, "#666", { f: "A", w: 400, al: "center", ls: .06 }); K.icon("doc", 200, 10, 120 * eo(P(t, B(20.6), .4)), "#C9D6E3", 0);
      const q = P(t, B(17.0), .35); if (q > 0) { K.icon("build", -330, 150, 90 * eo(q), "#3D5AFE", 0); T("BANKS · NBFC", 0, 175, 56, "#14A44D", { f: "HD", w: 900, al: "center", a: eo(q) }); } }));
    O(() => { if (V === "D") K.burst("B ✓", 900, 640, 90, P(t, B(15.6), .3), COL.y, "#111", 50); });
  }
  if (n === "b3") {
    O(() => { const p = pp(t, B(23.0)); if (p > 0) { K.icon("lock", 540, 820, 220 * eo(p), COL.y, -.05); K.stamp("WARNING · END MEIN", 540, 1080, P(t, B(24.4), .3), -.05, 54, COL.r); } });
  }
  if (n === "b4") {
    O(() => growth(t, B(29.0), pp(t, B(26.7))));
    O(() => mark(true, 880, 760, 130, P(t, B(31.2), .3)));
  }
  if (n === "b5") {
    const s2 = P(t, B(40.6), .4);
    O(() => { const p = pp(t, B(35.0)) * (1 - s2); if (p > 0) { K.icon("scale", 540, 860, 280 * eo(p), "#C9D6E3", Math.sin(t * 2) * .08); K.tag("KARZ ZYADA", 540, 1060, P(t, B(36.3), .3) * (1 - s2)); K.stamp("RISKY", 540, 1160, P(t, B(39.5), .3) * (1 - s2), -.06, 70, COL.r); } });
    O(() => { if (s2 > 0) { lab("DEBT ÷ EQUITY", 540, 700, 44, s2, COL.y); meter(t, 330, 980, 0.3, "ACHHA", "#39FF14", s2); meter(t, 750, 980, 2.5, "KHATRA", "#FF3B1F", P(t, B(41.8), .35)); lab("udaharan ke liye", 540, 1180, 30, s2, "rgba(255,255,255,.5)"); } });
  }
  if (n === "b6") {
    const s2 = P(t, B(48.4), .4);
    O(() => { const p = pp(t, B(44.4)) * (1 - s2); if (p > 0) { K.icon("doc", 360, 900, 220 * eo(p), "#C9D6E3", -.06); K.icon("wallet", 740, 900, 220 * eo(P(t, B(45.4), .4)) * (1 - s2), COL.g, .04); lab("KAAGAZ PE PROFIT", 360, 1080, 36, P(t, B(46.3), .3) * (1 - s2)); } });
    O(() => { if (s2 > 0) { lines(t, B(48.6), s2, false); if (P(t, B(52.6), .3) > 0) K.stamp("ACHHA SIGN", 540, 700, P(t, B(52.6), .3), -.05, 60, COL.g); } });
  }
  if (n === "b7") {
    const s2 = P(t, B(58.0), .35);
    O(() => { const p = pp(t, B(53.7)) * (1 - s2); if (p > 0) { lines(t, B(54.4), p, true); lab("BUSINESS KHARAB", 540, 700, 44, P(t, B(56.4), .3) * (1 - s2), COL.r); } });
    O(() => { if (s2 > 0) { lockup("VALUE", "trap!", 540, 900, 220, s2, { q: P(t, B(58.8), .5) }); K.stamp("SASTA ≠ ACHHA", 540, 1140, P(t, B(59.0), .3), -.05, 54, COL.r); } });
  }
  if (n === "b8") {
    const f2 = P(t, B(62.5), .4);
    O(() => { const p = pp(t, B(60.1)) * (1 - f2); if (p > 0) { lockup("AAPKI", "baari", 540, 840, 200, p, { q: P(t, B(60.4), .5) }); K.bubble("UNDERVALUED\nCOMPANY?", 700, 1110, 420, 150, P(t, B(61.0), .35) * (1 - f2), 600, 1030, 42); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(63.2), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 8, hookLabel: "5 CHECKS" };
