// ===== Reel 18 · India-US interim trade deal signed in Miami =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 11.9, "BREAKING"], ["b2", 11.9, 21.8, "SIGNED"], ["b3", 21.8, 27.1, "NOT YET"], ["b4", 27.1, 39.9, "TARIFF"], ["b5", 39.9, 49.9, "TRADERS"],
  ["b6", 49.9, 999, "NEXT"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "BREAKING · MIAMI", 40, "gr"), h(0.1, null, "INDIA-US DEAL", 96, "y")],
  b2: [h(11.9, null, "DORAL RESORT", 40, "gr"), h(12.0, null, "SIGNED", 120, "w")],
  b3: [h(21.8, null, "PAR ABHI", 40, "gr"), h(21.9, null, "LAAGU NAHI", 110, "y")],
  b4: [h(27.1, null, "INDIAN GOODS PE", 40, "gr"), h(27.2, null, "17% TARIFF", 110, "w")],
  b5: [h(39.9, null, "TRADER KE LIYE", 40, "gr"), h(40.0, null, "SECTOR WATCH", 100, "y")],
  b6: [h(49.9, null, "FULL TEXT KA WAIT", 40, "gr"), h(50.6, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "TRADE DEAL SIGNED", 84, "w"]],
  B: [[-0.6, null, "17 PERCENT", 110, "w"]],
  C: [[-0.6, null, "2 SAAL · 1 SIGN", 96, "w"]],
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
const RED = "#FF3B1F", GRN = "#39FF14", US = "#3C6FD9";
function doc(cx, cy, s, p, t, sig, title) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(.03);
  K.st(() => { x.beginPath(); x.roundRect(-130, -170, 260, 340, 14); }, "#F3F3EF", .8);
  T(title || "TRADE AGREEMENT", 0, -122, 22, "#333", { f: "A", w: 400, al: "center", ls: .06 });
  for (let i = 0; i < 7; i++) { x.fillStyle = "#C9C9C2"; x.fillRect(-100, -86 + i * 26, i === 6 ? 120 : 200, 8); }
  if (sig > 0) { x.strokeStyle = "#1D3FA8"; x.lineWidth = 4; x.lineCap = "round"; x.beginPath(); const n = Math.floor(40 * eo(sig)); for (let i = 0; i <= n; i++) { const u = i / 40; const X = -90 + u * 180, Y = 120 + Math.sin(u * 19) * 14 * (1 - u * .4) - u * 10; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
  x.fillStyle = "#999"; x.fillRect(-100, 140, 200, 2); x.restore(); }
function box(cx, cy, s, ok, p, label) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  K.st(() => { x.beginPath(); x.roundRect(cx - 40, cy - 40, 80, 80, 12); }, "#F3F3EF", .6);
  if (ok != null) mark(ok, cx, cy, 70, ok === "q" ? 0 : 1); T(label, cx + 70, cy + 16, 44, INK(), { f: "A", w: 400, ls: .02 }); x.restore(); }
function capsule(cx, cy, s, fill) { x.save(); x.translate(cx, cy); x.rotate(-.6); K.st(() => { x.beginPath(); x.roundRect(-s * .5, -s * .2, s, s * .4, s * .2); }, fill, .8); x.fillStyle = "#fff"; x.fillRect(0, -s * .2, s * .5 - s * .2, s * .4); x.restore(); }
function laptop(cx, cy, s, fill) { x.save(); x.translate(cx, cy); K.st(() => { x.beginPath(); x.roundRect(-s * .4, -s * .32, s * .8, s * .5, 8); }, fill, .8); x.fillStyle = "#0B1E2D"; x.fillRect(-s * .33, -s * .26, s * .66, s * .38);
  K.st(() => { x.beginPath(); x.roundRect(-s * .5, s * .2, s, s * .1, 6); }, fill, .8); x.restore(); }
function sector(i, n, lab, cx, cy, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-140, -120, 280, 240, 26); }, "rgba(255,255,255,.07)", .6);
  if (n === "pharma") capsule(0, -20, 120, "#FF6B6B"); else if (n === "it") laptop(0, -20, 130, "#C9D6E3"); else K.icon(n, 0, -24, 120, n === "shirt" ? "#6EC1FF" : "#FFB347");
  T(lab, 0, 92, 34, INK(), { f: "A", w: 400, al: "center", ls: .06 }); x.restore(); }
function arcLine(a, b, p, col) { if (p <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = 6; x.setLineDash([16, 12]); x.lineCap = "round"; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 260;
  x.beginPath(); const n = 50, m = Math.floor(n * eo(p)); for (let i = 0; i <= m; i++) { const u = i / n; const X = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], Y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * my + u * u * b[1]; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.restore(); }
function worldMap(t, m, keys) { const cam = camAt(t, keys); const pj = K.map(cam, { "840": US, "356": IND }, eo(m)); return pj; }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 2.7, .35);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { K.flagX("IN", 360, 880, 220, p); K.flagX("US", 720, 880, 220, P(t, -.2, .45) * (1 - s2)); K.stamp("SIGNED", 540, 1080, P(t, 1.4, .3) * (1 - s2), -.06, 90, GRN); } });
      O(() => { if (s2 > 0) { doc(540, 900, 160, s2, t, 1); x.save(); x.fillStyle = "rgba(255,217,61,.45)"; x.fillRect(540 - 170, 900 - 20, 340 * eo(P(t, 3.6, .4)), 40); x.restore(); lab("EK LINE...", 540, 1170, 52, P(t, 3.6, .3), COL.y); } });
    }
    if (V === "B") {
      const s3 = P(t, 2.4, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { num("17%", 540, 1020, 300, COL.y, p); lab("TARIFF · INDIAN GOODS", 540, 1110, 42, P(t, 1.3, .3) * (1 - s3)); } });
      O(() => { if (s3 > 0) { K.icon("ship", 540, 900, 280 * eo(s3), "#C9D6E3"); K.stamp("EXPORTERS", 540, 1120, P(t, 2.9, .3), -.05, 64, COL.y); } });
    }
    if (V === "C") {
      const s3 = P(t, 3.6, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { lockup("2 SAAL", "baatcheet", 540, 820, 200, p, { q: P(t, .5, .5) }); doc(540, 1080, 70, P(t, 1.6, .4) * (1 - s3), t, P(t, 2.2, 1.0)); } });
      O(() => { if (s3 > 0) { K.stamp("ABHI LAAGU NAHI", 540, 920, s3, -.05, 80, RED); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.0, .35) * out(t, 3.3); if (p > 0) { doc(540, 900, 150, p, t, 1); } });
      O(() => K.quiz(540, 1000, P(t, 3.3, .35), t, t > 3.3 && t < 4.1 ? 0 : t >= 4.1 && t < 5.0 ? 1 : t >= 5.0 ? 2 : -1, 3.3, [["A", "DELHI"], ["B", "WASHINGTON"], ["C", "MIAMI"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(5.4), .4);
    { const m = pp(t, B(0.0)) * (1 - s2); if (m > 0) { const pj = worldMap(t, m, [[0, 900, 940, .42, 1]]);
      const mi = pj(pt("miami")), dl = pj(pt("delhi")); K.pin(mi, "MIAMI", P(t, B(0.6), .35) * (1 - s2), COL.y, -1); K.pin(dl, "NEW DELHI", P(t, B(2.3), .35) * (1 - s2), COL.y, 1);
      O(() => arcLine(dl, mi, P(t, B(2.6), 1.4) * (1 - s2), COL.y));
      O(() => { K.flagX("US", 280, 1150, 130, P(t, B(2.4), .4) * (1 - s2)); K.flagX("IN", 800, 1150, 130, P(t, B(2.4), .4) * (1 - s2)); K.stamp("SIGNED", 540, 1150, P(t, B(4.4), .3) * (1 - s2), -.06, 70, GRN); });
      if (V === "D") O(() => K.burst("C ✓", 860, 760, 90, P(t, B(0.6), .3) * (1 - s2), COL.y, "#111", 50)); } }
    O(() => { if (s2 > 0) { const yrs = [["FEB", "2025"], ["2025", "TALKS"], ["2026", "TALKS"], ["DEC", "2026"]];
      x.save(); x.globalAlpha *= eo(s2); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 6; x.beginPath(); x.moveTo(140, 900); x.lineTo(140 + 800 * eo(P(t, B(5.6), 1.2)), 900); x.stroke(); x.restore();
      yrs.forEach(([a, b], i) => { const q = P(t, B(5.6) + i * .35, .3); if (q <= 0) return; const cx = 160 + i * 250; x.save(); x.globalAlpha *= eo(q); x.fillStyle = i === 3 ? GRN : COL.y; x.beginPath(); x.arc(cx, 900, 16, 0, 7); x.fill(); x.restore();
        T(a, cx, 850, 34, INK(), { f: "A", w: 400, al: "center", ls: .04, a: eo(q) }); T(b, cx, 970, 30, "#9AA", { f: "A", w: 400, al: "center", ls: .04, a: eo(q) }); });
      K.tag("AGRICULTURE", 330, 1050, P(t, B(9.3), .3)); K.tag("TARIFF", 760, 1050, P(t, B(10.3), .3)); K.stamp("ATAK!", 540, 1170, P(t, B(10.8), .3), -.06, 70, RED); } });
  }
  if (n === "b2") {
    const s2 = P(t, B(16.3), .4);
    O(() => { const p = pp(t, B(12.0)) * (1 - s2); if (p > 0) { K.icon("build", 540, 820, 200 * eo(p), "#C9D6E3"); lab("DORAL · MIAMI", 540, 980, 44, P(t, B(12.4), .3) * (1 - s2), COL.y);
      K.flagX("IN", 380, 1080, 150, P(t, B(13.6), .4) * (1 - s2)); K.flagX("US", 700, 1080, 150, P(t, B(14.4), .4) * (1 - s2)); lab("MODI", 380, 1190, 40, P(t, B(13.8), .3) * (1 - s2)); lab("TRUMP", 700, 1190, 40, P(t, B(14.7), .3) * (1 - s2)); } });
    O(() => { if (s2 > 0) { doc(540, 880, 120, s2, t, 1); const hl = P(t, B(19.6), .6); if (hl > 0) { x.save(); x.fillStyle = "rgba(255,217,61,.5)"; x.fillRect(540 - 125, 845, 250 * eo(hl), 32); x.restore(); }
      K.tag("SUBSTANTIALLY CONCLUDED", 540, 1180, P(t, B(20.2), .3)); K.burst("!", 820, 680, 60, P(t, B(16.4), .3), COL.y, "#111", 60); } });
  }
  if (n === "b3") {
    O(() => { const p = pp(t, B(21.9)); if (p > 0) { box(220, 780, 1, B(23.6) < t ? "q" : null, P(t, B(23.0), .3), "FINAL TEXT SIGN"); box(220, 930, 1, null, P(t, B(25.0), .3), "INDIA: LEGAL PROCESS"); box(220, 1080, 1, null, P(t, B(25.3), .3), "USA: LEGAL PROCESS");
      K.stamp("PENDING", 540, 1190, P(t, B(26.0), .3), -.05, 70, ORG); } });
  }
  if (n === "b4") {
    const s2 = P(t, B(33.6), .4);
    O(() => { const p = pp(t, B(27.2)) * (1 - s2); if (p > 0) { K.icon("box", 300, 880, 180 * eo(p), "#D9A86C"); num("17%", 720, 940, 230, COL.y, P(t, B(29.8), .3) * (1 - s2)); lab("TARIFF", 720, 1010, 44, P(t, B(30.6), .3) * (1 - s2));
      K.tag("NOV 2026 OFFER = SAME", 540, 1140, P(t, B(32.4), .3) * (1 - s2)); } });
    O(() => { if (s2 > 0) { num("$500 BN", 540, 960, 190, GRN, s2); lab("TRUMP KA DAAVA", 540, 1040, 44, P(t, B(34.3), .3)); K.stamp("UNCONFIRMED", 540, 1150, P(t, B(37.8), .3), -.06, 80, RED); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(46.0), .4);
    O(() => { const m = 1 - s2; if (m > 0) { [["shirt", "TEXTILE", 41.2], ["pharma", "PHARMA", 42.0], ["it", "IT", 42.7], ["car", "AUTO PARTS", 43.3]].forEach(([ic, l, a], i) =>
      sector(i, ic, l, 330 + (i % 2) * 420, 760 + Math.floor(i / 2) * 260, P(t, B(a), .35) * m)); K.tag("EXPORT SECTORS · WATCH", 540, 1180, P(t, B(44.1), .3) * m); } });
    O(() => { if (s2 > 0) { doc(540, 860, 110, s2, t, 0, "FULL TEXT?"); K.stamp("HEADLINE ≠ TRADE", 540, 1150, P(t, B(48.6), .3), -.05, 64, RED); } });
  }
  if (n === "b6") {
    const f2 = P(t, B(50.8), .4);
    O(() => { const p = pp(t, B(49.9)) * (1 - f2); if (p > 0) { doc(540, 880, 120, p, t, 1); K.tag("DETAILS · JALD", 540, 1160, P(t, B(50.2), .3) * (1 - f2)); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(51.4), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 6, hookLabel: "INDIA-US DEAL" };
