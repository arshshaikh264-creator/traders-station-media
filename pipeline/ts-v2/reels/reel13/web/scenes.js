// ===== Reel 13 · India ki 10 sabse profitable companies (FY26), 5 sarkari =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 1.12, 9.8, "#10 · #9"], ["b2", 9.8, 17.4, "#8 · #7"], ["b3", 17.4, 24.7, "#6"], ["b4", 24.7, 33.2, "#5 · #4"], ["b5", 33.2, 42.6, "#3"],
  ["b6", 42.6, 47.0, "#2"], ["b7", 47.0, 53.0, "#1"], ["b8", 53.0, 63.7, "TOTAL"], ["b9", 63.7, 999, "AAP BATAO"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(1.2, null, "FY26 · NET PROFIT", 40, "gr"), h(1.3, null, "TOP 10 COUNTDOWN", 76, "w")],
  b2: [h(9.8, null, "FY26 · NET PROFIT", 40, "gr"), h(9.9, null, "TOP 10 COUNTDOWN", 76, "w")],
  b3: [h(17.4, null, "FY26 · NET PROFIT", 40, "gr"), h(17.5, null, "TOP 10 COUNTDOWN", 76, "w")],
  b4: [h(24.7, null, "AB TOP 5", 40, "gr"), h(24.8, null, "TOP 5", 120, "y")],
  b5: [h(33.2, null, "AB TOP 3", 40, "gr"), h(33.3, null, "TOP 3", 120, "y")],
  b6: [h(42.6, null, "RUNNER-UP", 40, "gr"), h(42.7, null, "NUMBER 2", 110, "w")],
  b7: [h(47.0, null, "AUR NUMBER 1...", 40, "gr"), h(48.3, null, "NUMBER 1", 120, "y")],
  b8: [h(53.0, null, "10 COMPANIES · 1 SAAL", 40, "gr"), h(55.4, null, "₹6 LAKH CR+", 110, "g")],
  b9: [h(63.7, null, "AAPKE PAAS KAUN SA?", 64, "w"), h(66.8, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "TOP 10 PROFIT KINGS", 76, "w"]],
  B: [[-0.6, null, "₹6 LAKH CR · 1 SAAL", 76, "w"]],
  C: [[-0.6, null, "SARKARI = GHAATA?", 84, "w"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"]],
};
// [rank, name, profit ₹ cr, PSU?, city key, body time]
const L10 = [[10, "COAL INDIA", 31094, 1, "kolkata", 1.2], [9, "INDIAN OIL", 43677, 1, "delhi", 5.9], [8, "TCS", 49454, 0, "mumbai", 9.8], [7, "ONGC", 49793, 1, "delhi", 13.5], [6, "ICICI BANK", 54208, 0, "mumbai", 17.4],
  [5, "LIC", 57453, 1, "mumbai", 24.7], [4, "HDFC BANK", 76026, 0, "mumbai", 28.8], [3, "TATA MOTORS PV", 82390, 0, "mumbai", 33.2], [2, "SBI", 86666, 1, "mumbai", 42.6], [1, "RELIANCE", 95754, 0, "mumbai", 47.0]];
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
function rankCard(it, t, p) { // big rank card: #N, name, counting profit, bar vs #1, SARKARI badge
  if (p <= 0) return; const [rk, name, v, psu, , ts] = it, k = back(p), w = 860, hh = 420; x.save(); x.translate(540, 920); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-w / 2, -hh / 2, w, hh, 28); }, K.S.quizFill || "#F3F3EF", .8);
  T("#" + rk, -w / 2 + 40, -hh / 2 + 145, 128, rk === 1 ? "#E0A800" : "#111", { f: "HD", w: 900, ls: -.03 });
  const nsz = Math.min(76, 480 / Math.max(1, tw(name, 76, 400, "A", .02) / 76)); T(name, -w / 2 + 340, -hh / 2 + 110, nsz, "#111", { f: "A", w: 400, ls: .02 });
  if (psu) { x.save(); x.translate(-w / 2 + 340 + 120, -hh / 2 + 170); x.fillStyle = "#14A44D"; x.beginPath(); x.roundRect(-120, -30, 240, 56, 28); x.fill(); T("SARKARI", 0, 12, 34, "#fff", { f: "A", w: 400, al: "center", ls: .06 }); x.restore(); }
  const q = eio(cl((t - B(ts) - .3) / 1.2)); T("₹" + Math.round(v * q).toLocaleString("en-IN") + " CR", w / 2 - 40, hh / 2 - 120, 84, "#14A44D", { f: "HD", w: 900, al: "right", ls: -.02 });
  x.fillStyle = "rgba(0,0,0,.1)"; x.fillRect(-w / 2 + 40, hh / 2 - 70, w - 80, 28); x.fillStyle = rk === 1 ? "#E0A800" : "#14A44D"; x.fillRect(-w / 2 + 40, hh / 2 - 70, (w - 80) * v / 95754 * q, 28);
  x.restore();
}
function ladder(t, upto, p) { // all revealed so far, small bars
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const items = L10.filter(i => i[0] >= upto), y0 = 760, gap = 50;
  items.slice().reverse().forEach((it, i) => { const [rk, name, v, psu] = it, y = y0 + i * gap, q = eo(P(t, B(it[5]), .4));
    T("#" + rk, 120, y + 14, 30, "#fff", { f: "A", w: 400, ls: .02 }); x.fillStyle = psu ? "#14A44D" : "#8AA1B5"; x.fillRect(190, y - 14, 560 * v / 95754 * q, 30);
    T(name, 200 + 560 * v / 95754 * q + 10, y + 12, 26, "#fff", { f: "A", w: 400, ls: .02 }); });
  x.restore();
}
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  const cardFor = (a, b) => { const it = L10.find(i => i[5] === a), it2 = b && L10.find(i => i[5] === b); const s2 = it2 ? P(t, B(b), .35) : 0;
    O(() => rankCard(it, t, pp(t, B(a) + .05) * (1 - s2))); if (it2) O(() => rankCard(it2, t, s2)); };
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.2, .4);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { num("TOP 10", 540, 960, 190, COL.y, p); lab("PROFITABLE COMPANIES · FY26", 540, 1060, 42, P(t, 1.4, .35) * (1 - s2)); } });
      O(() => { if (s2 > 0) { lockup("5 SARKARI", "aadhi list!", 540, 920, 170, s2, { q: P(t, 4.2, .5) }); } });
    }
    if (V === "B") {
      const s2 = P(t, 2.0, .35), s3 = P(t, 4.2, .35);
      O(() => { const p = pp(t, -.3) * (1 - s2); if (p > 0) { num("1 SAAL", 540, 860, 130, "#fff", p); num("10 COMPANIES", 540, 1010, 110, COL.y, P(t, 1.0, .35) * (1 - s2)); } });
      O(() => { const p = s2 * (1 - s3); if (p > 0) { num("₹6 LAKH CR", 540, 960, 150, COL.g, p); lab("NET PROFIT · FY26", 540, 1060, 42, p); } });
      O(() => { if (s3 > 0) lockup("NUMBER 1", "kaun hai?", 540, 930, 190, s3, { q: P(t, 4.8, .5) }); });
    }
    if (V === "C") {
      const s2 = P(t, 2.6, .3), s3 = P(t, 3.6, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { K.icon("gavel", 540, 900, 260 * eo(p), "#C9D6E3", 0); lab("SARKARI = GHAATA?", 540, 1100, 50, p, COL.r); } });
      O(() => K.stamp("GALAT!", 540, 760, s2 * (1 - s3), -.06, 80));
      O(() => { if (s3 > 0) lockup("5 / 10", "sarkari", 540, 920, 230, s3, { q: P(t, 4.6, .5) }); });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.1, .35) * out(t, 3.5); if (p > 0) { num("#1 ?", 540, 960, 230, COL.y, p); } });
      O(() => K.quiz(540, 1000, P(t, 3.5, .35), t, t > 3.6 && t < 4.4 ? 0 : t >= 4.4 && t < 5.0 ? 1 : t >= 5.0 ? 2 : -1, 3.5, [["A", "RELIANCE"], ["B", "SBI"], ["C", "HDFC BANK"]]));
    }
  }
  if (n === "b1") cardFor(1.2, 5.9);
  if (n === "b2") cardFor(9.8, 13.5);
  if (n === "b3") { cardFor(17.4); }
  if (n === "b4") cardFor(24.7, 28.8);
  if (n === "b5") { cardFor(33.2); O(() => K.stamp("ONE-TIME DEMERGER GAIN", 540, 1170, P(t, B(38.9), .3), -.04, 44, COL.y)); }
  if (n === "b6") cardFor(42.6);
  if (n === "b7") { cardFor(47.0); O(() => { if (V === "D") K.burst("A ✓", 880, 690, 90, P(t, B(48.4), .3), COL.y, "#111", 50); }); O(() => lab("consolidated · SBI standalone list mein #1", 540, 1180, 28, P(t, B(50.5), .35), "rgba(255,255,255,.6)")); }
  if (n === "b8") {
    const s2 = P(t, B(58.0), .4);
    O(() => { const p = pp(t, B(53.1)) * (1 - s2); if (p > 0) ladder(t + 99, 1, p); });
    { const m = s2; if (m > 0) { const cam = camAt(t, [[B(58), 1000, 950, .5, 1]]); const pj = K.map(cam, { "356": IND }, eo(m));
      [["kolkata", "COAL INDIA", 58.6], ["delhi", "IOC · ONGC", 59.0], ["mumbai", "SBI · LIC", 59.4]].forEach(([c, s, ts], i) => K.pin(pj(pt(c)), s, P(t, B(58) + (ts - 58) * .5, .35), COL.g, c === "kolkata" ? -1 : 1));
      O(() => K.flagX("IN", 840, 1120, 120, m)); O(() => K.stamp("5 SARKARI", 300, 740, P(t, B(58.4), .3), -.05, 56, COL.g)); } }
  }
  if (n === "b9") {
    const f2 = P(t, B(66.7), .4);
    O(() => { const p = pp(t, B(63.8)) * (1 - f2); if (p > 0) { lockup("SHARE", "kiska hai?", 540, 880, 220, p, { q: P(t, B(64.6), .5) }); K.bubble("COMMENT\nKARO", 760, 1130, 340, 140, P(t, B(65.9), .35) * (1 - f2), 660, 1050, 42); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(67.3), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 9, hookLabel: "TOP 10 PROFIT" };
