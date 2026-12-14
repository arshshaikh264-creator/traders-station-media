// ===== Reel 11 · Atomberg IPO: loss-making company, ~50% GMP — check 3 signals =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 7.2, "ATOMBERG"], ["b2", 7.2, 11.0, "46% SHARE"], ["b3", 11.0, 16.0, "REVENUE"], ["b4", 16.0, 18.4, "HAR SAAL LOSS"], ["b5", 18.4, 27.4, "PROFIT KA SACH"],
  ["b6", 27.4, 30.3, "15 DEC"], ["b7", 30.3, 35.2, "1 · QIB"], ["b8", 35.2, 40.6, "2 · HNI"], ["b9", 40.6, 46.6, "3 · GMP"], ["b10", 46.6, 50.9, "SKIP RULE"], ["b11", 50.9, 999, "AAP BATAO"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0, null, "IPO · 11–15 DEC", 40, "gr"), h(0.7, null, "ATOMBERG", 120, "w")],
  b2: [h(7.2, null, "PREMIUM FANS", 76, "w")],
  b3: [h(11.0, null, "REVENUE · 3 SAAL", 70, "w"), h(13.8, null, "+62%", 110, "g")],
  b4: [h(16.0, null, "PAR...", 44, "gr"), h(16.6, null, "HAR SAAL LOSS", 90, "r")],
  b5: [h(18.4, null, "H1 FY27 PROFIT?", 70, "w"), h(23.6, null, "ASLI TASVEER", 90, "y")],
  b6: [h(27.4, null, "APPLY SE PEHLE", 44, "gr"), h(28.7, null, "3 NUMBERS", 120, "y")],
  b7: [h(30.3, null, "SIGNAL 1", 44, "gr"), h(30.9, null, "QIB DEMAND", 96, "w")],
  b8: [h(35.2, null, "SIGNAL 2", 44, "gr"), h(36.0, null, "HNI DEMAND", 96, "w")],
  b9: [h(40.6, null, "SIGNAL 3", 44, "gr"), h(41.2, null, "GMP", 130, "y")],
  b10: [h(46.6, null, "RED FLAG", 44, "gr"), h(49.0, null, "SKIP", 140, "r")],
  b11: [h(50.9, null, "ADVICE NAHI · PADHAI", 50, "gr"), h(52.8, null, "APPLY YA SKIP?", 76, "w"), h(54.9, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "GMP ~50% · PAR LOSS!", 70, "w"]],
  B: [[-0.6, null, "LOSS + 50% PREMIUM?", 70, "w"]],
  C: [[-0.6, null, "PANKHA HIT · PROFIT NAHI", 60, "w"]],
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
function fan(cx, cy, s, p, t, spin = 1, col = "#EDEDE8") { // ceiling fan seen from below
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(t * 7 * spin);
  for (let i = 0; i < 3; i++) { x.save(); x.rotate(i * Math.PI * 2 / 3); K.st(() => { x.beginPath(); x.moveTo(-12, -14); x.quadraticCurveTo(-30, -70, -8, -118); x.quadraticCurveTo(26, -112, 20, -16); x.closePath(); }, col, .8); x.restore(); }
  K.st(() => { x.beginPath(); x.arc(0, 0, 26, 0, 7); }, "#3A3F45", .8); x.fillStyle = COL.y; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill();
  x.restore();
}
function donut(cx, cy, r, v, p, col = COL.y) {
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const a0 = -Math.PI / 2, e = eio(p);
  x.lineWidth = r * .34; x.strokeStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
  x.strokeStyle = col; x.beginPath(); x.arc(cx, cy, r, a0, a0 + Math.PI * 2 * v * e); x.stroke(); x.restore();
  num(Math.round(v * 100 * e) + "%", cx, cy + r * .2, r * .58, col, p);
}
function revBars(cx, cy, w, hh, t, p, items, money = 1) { // [label, value, t0, col]
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const mx = Math.max(...items.map(i => Math.abs(i[1]))), n = items.length, bw = w / n * .56;
  items.forEach(([lb, v, t0, col], i) => { const q = eo(P(t, t0, .6)), X = cx - w / 2 + (i + .5) * w / n, bh = hh * Math.abs(v) / mx * q;
    if (v >= 0) { K.st(() => { x.beginPath(); x.rect(X - bw / 2, cy + hh / 2 - bh, bw, bh); }, col || COL.g, .7); if (q > .3) num((money ? "₹" : "") + Math.round(v * q).toLocaleString("en-IN"), X, cy + hh / 2 - bh - 22, 54, col || COL.g, q); }
    else { const y0 = cy - hh / 2; K.st(() => { x.beginPath(); x.rect(X - bw / 2, y0, bw, bh); }, col || COL.r, .7); if (q > .3) num("−₹" + Math.round(-v * q), X, y0 + bh + 64, 54, col || COL.r, q); }
    lab(lb, X, v >= 0 ? cy + hh / 2 + 56 : cy - hh / 2 - 26, 36, q); });
  if (items[0][1] < 0) { x.fillStyle = "rgba(255,255,255,.5)"; x.fillRect(cx - w / 2, cy - hh / 2 - 2, w, 4); }
  x.restore();
}
function calendar(cx, cy, s, p, day = "15", mon = "DEC") {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.rotate(-.04);
  K.st(() => { x.beginPath(); x.roundRect(-s / 2, -s / 2, s, s, 22); }, "#F7F4EC", .9);
  x.fillStyle = COL.r; x.beginPath(); x.roundRect(-s / 2, -s / 2, s, s * .28, [22, 22, 0, 0]); x.fill();
  T(mon, 0, -s / 2 + s * .2, s * .16, "#fff", { f: "A", w: 400, al: "center", ls: .08 }); T(day, 0, s * .3, s * .5, "#111", { f: "HD", w: 900, al: "center", ls: -.02 });
  x.restore();
}
function gauge(cx, cy, r, v, mx, p, thr, col) { // speedometer, needle at v of mx; green zone beyond thr
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const A = a => Math.PI + a * Math.PI;
  x.lineWidth = r * .2; x.strokeStyle = "rgba(255,255,255,.2)"; x.beginPath(); x.arc(cx, cy, r, Math.PI, 0); x.stroke();
  x.strokeStyle = COL.r; x.beginPath(); x.arc(cx, cy, r, Math.PI, A(thr[0] / mx)); x.stroke();
  x.strokeStyle = COL.y; x.beginPath(); x.arc(cx, cy, r, A(thr[0] / mx), A(thr[1] / mx)); x.stroke();
  x.strokeStyle = COL.g; x.beginPath(); x.arc(cx, cy, r, A(thr[1] / mx), 0); x.stroke();
  const a = A(cl(v / mx)); x.strokeStyle = col || "#fff"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * r * .86, cy + Math.sin(a) * r * .86); x.stroke();
  x.fillStyle = col || "#fff"; x.beginPath(); x.arc(cx, cy, 22, 0, 7); x.fill(); x.restore();
}
function gmpCard(cx, cy, w, p, val, pct) {
  if (p <= 0) return; const k = back(p), hh = 300; x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-w / 2, -hh / 2, w, hh, 24); }, K.S.quizFill || "#F3F3EF", .8);
  T("ISSUE PRICE", -w / 2 + 40, -hh / 2 + 70, 36, "#444", { f: "A", w: 400, ls: .03 }); T("₹127", w / 2 - 40, -hh / 2 + 76, 60, "#111", { f: "HD", w: 900, al: "right", ls: -.02 });
  T("GMP", -w / 2 + 40, -hh / 2 + 170, 36, "#444", { f: "A", w: 400, ls: .03 }); T("+₹" + val, w / 2 - 40, -hh / 2 + 176, 60, "#14A44D", { f: "HD", w: 900, al: "right", ls: -.02 });
  x.fillStyle = "#ccc"; x.fillRect(-w / 2 + 40, -hh / 2 + 210, w - 80, 3);
  T("≈ " + pct + " PREMIUM", 0, -hh / 2 + 268, 44, "#111", { f: "A", w: 400, al: "center", ls: .03 });
  x.restore();
}
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.6, .4), s3 = P(t, 6.0, .4);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { gmpCard(540, 940, 700, p, "62", "50%"); K.burst("~50%", 820, 760, 110, P(t, 1.8, .3) * (1 - s2), COL.g, "#111", 52); } });
      O(() => { const p = s2 * (1 - s3); if (p > 0) { lockup("LOSS", "phir bhi?", 540, 900, 220, p, { q: P(t, 4.2, .5) }); } });
      O(() => { if (s3 > 0) { [["QIB", 0], ["HNI", 1], ["GMP", 2]].forEach(([s, i]) => { const q = P(t, 8.9 + i * .3, .3); if (q > 0) { K.tag(s, 300 + i * 240, 1100, q); } }); lockup("3 SIGNALS", "check karo", 540, 880, 150, s3, { q: P(t, 8.0, .5) }); } });
    }
    if (V === "B") {
      const s2 = P(t, 1.5, .35), s3 = P(t, 5.3, .35);
      O(() => { const p = pp(t, -.3) * (1 - s2); if (p > 0) revBars(540, 960, 720, 360, t, p, [["FY24", -199, -.2], ["FY25", -117, .2], ["FY26", -149, .5]]); });
      O(() => { const p = s2 * (1 - s3); if (p > 0) { gmpCard(540, 940, 700, p, "62", "50%"); K.stamp("KAISE?", 540, 1180, P(t, 4.0, .3), -.05, 64); } });
      O(() => { if (s3 > 0) { lockup("LISTING", "gain milega?", 540, 900, 180, s3, { q: P(t, 5.8, .5) }); [0, 1, 2].forEach(i => K.tag(["QIB", "HNI", "GMP"][i], 300 + i * 240, 1120, P(t, 7.4 + i * .25, .3))); } });
    }
    if (V === "C") {
      const s2 = P(t, 2.5, .4), s3 = P(t, 5.1, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) fan(540, 900, 330, p, t, 1 - s2 * .8); });
      O(() => { const p = s2 * (1 - s3); if (p > 0) { K.stamp("3 SAAL LOSS", 540, 1190, p, -.05, 60); } });
      O(() => { if (s3 > 0) { lockup("GMP 50%", "phir bhi!", 540, 900, 170, s3, { q: P(t, 5.9, .5) }); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.2, .35) * out(t, 6.2); if (p > 0) gmpCard(540, 940, 700, p, "62", "50%"); });
      O(() => { const p = P(t, 6.2, .35); if (p > 0) { K.quiz(540, 980, p, t, t > 6.3 && t < 6.6 ? 0 : t >= 6.6 && t < 7.2 ? 1 : -1, 6.2, [["A", "HAAN, PAKKA"], ["B", "NA"]]); lab("ANSWER: REEL KE BEECH", 540, 1200, 40, P(t, 7.4, .3), COL.y); } });
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const s2 = P(t, B(1.5), .4), s3 = P(t, B(3.8), .4);
    O(() => { const p = pp(t, B(0)) * (1 - s2); if (p > 0) fan(540, 930, 320, p, t); });
    { const m = s2 * (1 - s3); if (m > 0) { const cam = camAt(t, [[B(1.5), 760, 800, .5, 1], [B(3.0), 600, 1130, 1.25, 1.3]]); const pj = K.map(cam, { "356": IND }, eo(m));
      K.pin(pj(pt("mumbai")), "IIT BOMBAY", P(t, B(2.1), .35) * m, COL.r, 1); O(() => K.flagX("IN", 800, 1170, 140, P(t, B(1.8), .35) * m)); } }
    O(() => { if (s3 > 0) { fan(360, 900, 230, s3, t); K.tag("BLDC", 360, 1110, P(t, B(4.2), .3)); K.icon("house", 740, 900, 230 * eo(P(t, B(5.4), .35)), "#9FB4C7", 0); lab("HOME APPLIANCES", 740, 1110, 40, P(t, B(5.6), .3)); } });
  }
  if (n === "b2") {
    O(() => { donut(540, 900, 220, .46, pp(t, B(8.6), .9)); lab("MARKET SHARE · FY26", 540, 1180, 40, P(t, B(9.8), .35)); });
    O(() => lab("Source: Redseer report in DRHP", 540, 740, 26, P(t, B(10.0), .3), "rgba(255,255,255,.55)"));
  }
  if (n === "b3") {
    O(() => revBars(540, 880, 760, 320, t, pp(t, B(11.0)), [["FY24", 797, B(12.5), "#7FA88A"], ["FY25", 960, B(13.3), "#5CC27A"], ["FY26", 1294, B(13.9), COL.g]]));
    O(() => lab("₹ CRORE · REVENUE FROM OPERATIONS", 540, 1150, 34, P(t, B(11.4), .35)));
  }
  if (n === "b4") {
    O(() => revBars(540, 880, 760, 280, t, pp(t, B(16.0)), [["FY24", -199, B(16.4)], ["FY25", -117, B(16.9)], ["FY26", -149, B(17.4)]]));
    O(() => lab("₹ CRORE · NET LOSS", 540, 1150, 34, P(t, B(16.6), .35)));
  }
  if (n === "b5") {
    const s2 = P(t, B(23.6), .4);
    O(() => { const p = pp(t, B(18.5)) * (1 - s2); if (p > 0) { num("+₹16 CR", 540, 860, 150, COL.g, p); lab("H1 FY27 PROFIT", 540, 960, 44, p);
      const q = P(t, B(21.1), .35); if (q > 0) { K.stamp("₹93 CR ONE-TIME GAIN", 540, 1100, q, -.04, 46, COL.y); } } });
    O(() => { if (s2 > 0) { num("+16", 230, 900, 100, COL.g, s2); num("−93", 540, 900, 100, COL.r, P(t, B(24.0), .35)); num("=", 820, 900, 100, "#fff", P(t, B(24.6), .3)); num("−₹77 CR", 540, 1060, 150, COL.r, P(t, B(25.4), .35)); lab("BINA ONE-TIME GAIN", 540, 1150, 40, P(t, B(26.0), .35)); } });
  }
  if (n === "b6") {
    O(() => calendar(540, 870, 340, pp(t, B(27.5))));
    O(() => { [0, 1, 2].forEach(i => K.tag(["QIB", "HNI", "GMP"][i], 300 + i * 240, 1130, P(t, B(28.9) + i * .3, .3))); });
  }
  if (n === "b7") {
    O(() => { const p = pp(t, B(30.4)); const v = lerp(1, 32, eio(P(t, B(32.2), 1.6))); gauge(540, 1060, 260, v, 40, p, [10, 30]); num(Math.round(v) + "x", 540, 990, 100, v >= 30 ? COL.g : "#fff", p); });
    O(() => K.tag("STRONG SIGNAL", 540, 1150, P(t, B(34.1), .3)));
    O(() => lab("QIB = bade institutions", 540, 720, 40, P(t, B(31.0), .3), COL.y));
  }
  if (n === "b8") {
    O(() => { const p = pp(t, B(35.3)); const v = lerp(3, 20, eio(P(t, B(37.3), 1.4))); gauge(540, 1060, 260, v, 30, p, [8, 15]); num(Math.round(v) + "x", 540, 990, 100, v >= 15 ? COL.g : "#fff", p); });
    O(() => K.tag("DEMAND STRONG", 540, 1150, P(t, B(39.1), .3)));
    O(() => lab("HNI = bade investors", 540, 720, 40, P(t, B(36.0), .3), COL.y));
  }
  if (n === "b9") {
    const s2 = P(t, B(43.3), .35);
    O(() => { const p = pp(t, B(41.0)); gmpCard(540, 950, 700, p, "60", "~47%"); });
    O(() => K.stamp("UNOFFICIAL", 540, 1165, s2, -.06, 60));
    O(() => { if (V === "D") { const q = P(t, B(43.4), .35); if (q > 0) { K.burst("NA!", 880, 740, 100, q, COL.y, "#111", 48); } } });
    O(() => lab("SIRF MARKET KA MOOD", 540, 750, 40, P(t, B(45.0), .35), COL.y));
  }
  if (n === "b10") {
    O(() => { const p = pp(t, B(46.7)); if (p > 0) { lab("QIB", 330, 800, 52, p); num("↓", 330, 980, 170, COL.r, p); mark(false, 330, 1060, 80, P(t, B(47.2), .3)); lab("GMP", 750, 800, 52, P(t, B(48.0), .35)); num("↓", 750, 980, 170, COL.r, P(t, B(48.2), .35)); mark(false, 750, 1060, 80, P(t, B(48.5), .3)); } });
    O(() => K.stamp("SKIP THIS IPO", 540, 1165, P(t, B(49.6), .3), -.05, 58));
  }
  if (n === "b11") {
    const f2 = P(t, B(54.8), .4);
    O(() => { const p = pp(t, B(51.0)) * (1 - f2); if (p > 0) { lockup("APPLY", "ya skip?", 540, 900, 220, P(t, B(52.7), .4) * (1 - f2), { q: P(t, B(53.4), .5) }); K.stamp("NOT ADVICE · EDUCATION", 540, 760, p * out(t, B(52.7)), -.04, 46, COL.y); K.bubble("COMMENT\nKARO", 760, 1130, 340, 140, P(t, B(53.0), .35) * (1 - f2), 660, 1050, 42); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(55.4), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 11, hookLabel: "ATOMBERG IPO" };
