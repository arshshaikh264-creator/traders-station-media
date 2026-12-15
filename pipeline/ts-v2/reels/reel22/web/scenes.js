// ===== Reel 22 · 1 Jan 2027: SMS alerts, fraud compensation, loan-insurance bundling =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 7.6, "1 JAN 2027"], ["b2", 7.6, 27.9, "SMS ALERTS"], ["b3", 27.9, 34.1, "SOLUTION"], ["b4", 34.1, 53.2, "FRAUD"], ["b5", 53.2, 69.4, "INSURANCE"],
  ["b6", 69.4, 999, "SHARE"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "BANK + LOAN", 40, "gr"), h(0.1, null, "3 NEW RULES", 106, "y")],
  b2: [h(7.6, null, "UPDATE 1", 40, "gr"), h(7.7, null, "SMS ALERTS", 106, "w")],
  b3: [h(27.9, null, "KYA KAREIN", 40, "gr"), h(28.0, null, "ALERTS ON", 110, "y")],
  b4: [h(34.1, null, "UPDATE 2", 40, "gr"), h(34.2, null, "FRAUD REFUND", 96, "w")],
  b5: [h(53.2, null, "UPDATE 3", 40, "gr"), h(53.3, null, "NO FORCED INSURANCE", 70, "y")],
  b6: [h(69.4, null, "FAMILY KO BHEJO", 40, "gr"), h(71.3, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "1 JAN · 3 RULES", 96, "w"]],
  B: [[-0.6, null, "₹25,000 WAPAS?", 92, "w"]],
  C: [[-0.6, null, "SMS BAND?", 110, "w"]],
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
const RED = "#FF3B1F", GRN = "#39FF14", BLU = "#6EC1FF";
function calendar(cx, cy, s, day, mon, p, sub) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(-.04);
  K.st(() => { x.beginPath(); x.roundRect(-110, -120, 220, 240, 22); }, "#F3F3EF", .8); x.fillStyle = "#E23B3B"; x.beginPath(); x.roundRect(-110, -120, 220, 66, [22, 22, 0, 0]); x.fill();
  T(mon, 0, -72, 40, "#fff", { f: "A", w: 400, al: "center", ls: .1 }); T(day, 0, 70, 120, "#111", { f: "HD", w: 900, al: "center", ls: -.03 }); if (sub) T(sub, 0, 104, 22, "#666", { f: "A", w: 400, al: "center", ls: .08 }); x.restore(); }
function phone(cx, cy, s, p, t, msgs) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.roundRect(-110, -200, 220, 400, 34); }, "#1E2A36", .8); x.fillStyle = "#0E1620"; x.beginPath(); x.roundRect(-94, -176, 188, 352, 20); x.fill();
  (msgs || []).forEach(([txt, col, a], i) => { const q = eo(P(t, a, .3)); if (q <= 0) return; x.save(); x.globalAlpha *= q; x.fillStyle = "#F3F3EF"; x.beginPath(); x.roundRect(-84, -160 + i * 70, 168, 56, 12); x.fill();
    T(txt, -70, -124 + i * 70, 24, col || "#111", { f: "A", w: 400, ls: .02 }); x.restore(); }); x.restore(); }
function toggle(cx, cy, lbl, on, p) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); K.st(() => { x.beginPath(); x.roundRect(cx - 50, cy - 28, 100, 56, 28); }, on > 0 ? GRN : "#55606B", .6);
  x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - 22 + 44 * eo(on), cy, 22, 0, 7); x.fill(); x.restore(); T(lbl, cx - 80, cy + 14, 40, INK(), { f: "A", w: 400, al: "right", ls: .03, a: eo(p) }); }
function mail(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); K.st(() => { x.beginPath(); x.rect(-60, -40, 120, 80); }, "#F3F3EF", .8);
  x.strokeStyle = "#333"; x.lineWidth = 5; x.beginPath(); x.moveTo(-60, -40); x.lineTo(0, 8); x.lineTo(60, -40); x.stroke(); x.restore(); }
function days(t, p, t0) { if (p <= 0) return; for (let i = 0; i < 6; i++) { const q = P(t, t0 + i * .15, .3); if (q <= 0) continue; const late = i === 5, cx = 165 + i * 150;
  x.save(); x.globalAlpha *= eo(q); K.st(() => { x.beginPath(); x.roundRect(cx - 58, 960, 116, 120, 16); }, late ? RED : COL.y, .6); x.restore();
  T(late ? "LATE" : "DAY", cx, 995, 22, "#111", { f: "A", w: 400, al: "center", ls: .06, a: eo(q) }); T(String(i + 1), cx, 1062, 60, "#111", { f: "HD", w: 900, al: "center", a: eo(q) }); } }
function paper(cx, cy, s, p, title, col, rot) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot || 0); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.roundRect(-100, -130, 200, 260, 14); }, "#F3F3EF", .8); x.fillStyle = col; x.fillRect(-100, -130, 200, 56); T(title, 0, -92, 26, "#fff", { f: "A", w: 400, al: "center", ls: .06 });
  for (let i = 0; i < 5; i++) { x.fillStyle = "#C9C9C2"; x.fillRect(-76, -50 + i * 30, i === 4 ? 90 : 152, 8); } x.restore(); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 1.0, .35);
      O(() => { calendar(540, 900 - 140 * s2, 260 - 120 * s2, "1", "JAN", pp(t, -.4), "2027"); });
      O(() => { if (s2 > 0) { ["SMS", "FRAUD", "INSURANCE"].forEach((w, i) => K.tag((i + 1) + ". " + w, 540, 960 + i * 95, P(t, 1.2 + i * .25, .3))); K.burst("!", 820, 1120, 60, P(t, 3.0, .3), COL.y, "#111", 60); } });
    }
    if (V === "B") {
      const s3 = P(t, 4.3, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { K.icon("wallet", 540, 820, 200 * eo(p), "#D9A86C"); num("₹25,000", 540, 1080, 140, GRN, P(t, 1.6, .3) * (1 - s3)); lab("WAPAS?", 540, 1150, 44, P(t, 2.6, .3) * (1 - s3)); } });
      O(() => { if (s3 > 0) K.stamp("1 SHART", 540, 950, s3, -.06, 110, RED); });
    }
    if (V === "C") {
      O(() => { phone(540, 920, 140, pp(t, -.4), t, [["₹120 debited", RED, .2], ["₹45 debited", RED, .5], ["₹499 debited", RED, .8]]); K.stamp("SMS BAND?", 540, 1180, P(t, 1.8, .3), -.06, 70, RED); });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.0, .35) * out(t, 4.3); if (p > 0) { K.icon("shield", 540, 880, 220 * eo(p), BLU); num("1930", 540, 1120, 110, COL.y, p); } });
      O(() => K.quiz(540, 1000, P(t, 4.3, .35), t, t > 4.3 && t < 5.0 ? 0 : t >= 5.0 && t < 5.6 ? 1 : t >= 5.6 ? 2 : -1, 4.3, [["A", "5 DIN"], ["B", "10 DIN"], ["C", "30 DIN"]]));
    }
  }
  if (n === "b1") {
    O(() => { calendar(540, 820, 170, "1", "JAN", pp(t, B(0.0)), "2027"); K.icon("build", 300, 1150, 120 * eo(P(t, B(2.1), .3)), "#C9D6E3"); K.icon("doc", 540, 1150, 110 * eo(P(t, B(2.8), .3)), "#F3F3EF");
      K.stamp("3 RULES", 780, 1150, P(t, B(3.4), .3), -.06, 60, COL.y); });
  }
  if (n === "b2") {
    const s2 = P(t, B(20.0), .4);
    { const m = pp(t, B(7.7)) * (1 - s2); if (m > 0) { const cam = camAt(t, [[0, 1000, 950, .5, 1]]); const pj = K.map(cam, { "356": IND }, eo(m) * .8);
      K.pin(pj(pt("mumbai")), "RBI", P(t, B(9.7), .35) * (1 - s2), COL.y, 1); O(() => { K.flagX("IN", 880, 1190, 110, m);
        const a = P(t, B(10.9), .35) * (1 - s2); if (a > 0) { K.tag("> ₹500: SMS ZAROORI", 540, 760, a); } const b = P(t, B(15.4), .35) * (1 - s2); if (b > 0) K.tag("≤ ₹500: BANK KI MARZI", 540, 860, b); }); } }
    O(() => { if (s2 > 0) { phone(330, 940, 120, s2, t, [["UPI ₹250", "#111", B(20.3)], ["UPI ₹80", "#111", B(20.6)], ["UPI ₹499", "#111", B(20.9)]]);
      x.save(); x.strokeStyle = RED; x.lineWidth = 14; x.lineCap = "round"; const q = eo(P(t, B(23.8), .3)); x.globalAlpha *= q; x.beginPath(); x.moveTo(230, 780); x.lineTo(430, 1100); x.stroke(); x.restore();
      K.tag("HDFC · 1 JAN", 760, 820, P(t, B(20.3), .3)); K.tag("ICICI", 760, 940, P(t, B(25.0), .3)); K.tag("CANARA", 760, 1060, P(t, B(25.8), .3)); } });
  }
  if (n === "b3") {
    O(() => { const p = pp(t, B(28.0)); if (p > 0) { toggle(820, 800, "APP NOTIFICATIONS", P(t, B(29.6), .4), p); toggle(820, 920, "EMAIL ALERTS", P(t, B(30.4), .4), P(t, B(30.3), .3));
      mail(320, 1090, 120, P(t, B(31.9), .3)); x.save(); x.globalAlpha *= eo(P(t, B(32.4), .3)); x.fillStyle = COL.y; x.fillRect(420, 1086, 180 * eo(P(t, B(32.4), .5)), 8); x.restore(); K.icon("build", 720, 1090, 120 * eo(P(t, B(32.4), .3)), "#C9D6E3");
      K.stamp("ABHI!", 880, 1180, P(t, B(33.1), .3), -.06, 56, RED); } });
  }
  if (n === "b4") {
    const s2 = P(t, B(43.8), .4);
    O(() => { const m = 1 - s2; if (m > 0) { K.icon("shield", 540, 800, 160 * eo(pp(t, B(34.2)) * m), BLU); lab("FRAUD LOSS", 300, 950, 34, P(t, B(36.9), .3) * m); num("≤ ₹50K", 300, 1040, 90, "#fff", P(t, B(36.9), .3) * m);
      lab("WAPAS", 780, 950, 34, P(t, B(40.3), .3) * m, GRN); num("85%", 780, 1040, 100, GRN, P(t, B(40.3), .3) * m); K.tag("MAX ₹25,000", 540, 1150, P(t, B(41.7), .3) * m); } });
    O(() => { if (s2 > 0) { K.stamp("1X · LIFETIME", 540, 800, s2 * (1 - P(t, B(45.7), .4)), -.05, 64, COL.y); days(t, P(t, B(45.9), .3), B(46.6));
      lab("BANK + 1930", 540, 900, 46, P(t, B(48.6), .3), COL.y); K.stamp("LATE = NO REFUND", 540, 1180, P(t, B(51.0), .3), -.05, 56, RED);
      if (V === "D") K.burst("A ✓", 860, 780, 80, P(t, B(46.6), .3), COL.y, "#111", 46); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(61.0), .4), s3 = P(t, B(65.3), .4);
    O(() => { const m = 1 - s2; if (m > 0) { paper(380, 860, 100, pp(t, B(54.2)) * m, "LOAN", "#3A6EA5", -.05); paper(700, 870, 90, P(t, B(55.7), .35) * m, "INSURANCE", "#7A4FD9", .06);
      K.stamp("FORCE NAHI", 540, 1130, P(t, B(59.6), .3) * m, -.05, 66, RED); } });
    O(() => { const m = s2 * (1 - s3); if (m > 0) { paper(540, 880, 90, m, "MIS-SOLD", "#7A4FD9", .04); num("100%", 540, 1100, 120, GRN, P(t, B(63.4), .3) * (1 - s3)); lab("REFUND", 540, 1160, 40, P(t, B(64.2), .3) * (1 - s3)); } });
    O(() => { if (s3 > 0) { K.icon("build", 320, 900, 150 * eo(s3), "#C9D6E3"); lab("1. BANK", 320, 1040, 40, s3); x.save(); x.globalAlpha *= eo(P(t, B(67.0), .3)); x.fillStyle = COL.y; x.fillRect(420, 896, 200, 10); x.restore();
      K.icon("gavel", 760, 900, 150 * eo(P(t, B(67.6), .3)), "#D9A86C"); lab("2. RBI OMBUDSMAN", 760, 1040, 36, P(t, B(68.1), .3)); } });
  }
  if (n === "b6") {
    const f2 = P(t, B(71.3), .4);
    O(() => { const p = pp(t, B(69.4)) * (1 - f2); if (p > 0) { [0, 1, 2, 3].forEach(i => K.icon("person", 300 + i * 160, 880, 120 * eo(P(t, B(69.6) + i * .12, .3) * (1 - f2)), ["#FF9F43", BLU, "#C9A44C", GRN][i])); K.tag("SHARE", 540, 1060, P(t, B(70.7), .3) * (1 - f2)); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(72.0), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 6, hookLabel: "1 JAN RULES" };
