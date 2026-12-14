// ===== Reel 16 · 21 December: Gann date, Nifty history, gap-up trap plan =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 9.1, "DATE"], ["b2", 9.1, 20.8, "HISTORY"], ["b3", 20.8, 33.6, "CLUE"], ["b4", 33.6, 41.2, "GAP-UP"], ["b5", 41.2, 50.3, "PLAN"],
  ["b6", 50.3, 999, "DISCLAIMER"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.2, null, "SAVE KARO", 40, "gr"), h(0.3, null, "21 DECEMBER", 110, "y")],
  b2: [h(9.1, null, "HAAL KE SAAL", 40, "gr"), h(9.2, null, "NIFTY HISTORY", 96, "w")],
  b3: [h(20.8, null, "21 DEC 2026", 40, "gr"), h(20.9, null, "MONDAY", 110, "y")],
  b4: [h(33.6, null, "AGAR CLOSING STRONG", 40, "gr"), h(36.3, null, "GAP-UP TRAP", 100, "w")],
  b5: [h(41.2, null, "TRADING PLAN", 40, "gr"), h(41.3, null, "15 MIN RULE", 104, "y")],
  b6: [h(50.3, null, "EDUCATION ONLY", 40, "gr"), h(54.1, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "YE DATE SAVE KARO", 80, "w"]],
  B: [[-0.6, null, "2020 · NIFTY -3%+", 84, "w"]],
  C: [[-0.6, null, "GANN DATE", 100, "w"]],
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
const RED = "#FF3B1F", GRN = "#39FF14";
function calendar(cx, cy, s, day, mon, p, sub) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(-.04);
  K.st(() => { x.beginPath(); x.roundRect(-110, -120, 220, 240, 22); }, "#F3F3EF", .8); x.fillStyle = "#E23B3B"; x.beginPath(); x.roundRect(-110, -120, 220, 66, [22, 22, 0, 0]); x.fill();
  T(mon, 0, -72, 40, "#fff", { f: "A", w: 400, al: "center", ls: .1 }); T(day, 0, 70, 120, "#111", { f: "HD", w: 900, al: "center", ls: -.03 }); if (sub) T(sub, 0, 104, 22, "#666", { f: "A", w: 400, al: "center", ls: .08 }); x.restore(); }
function sun(cx, cy, r, p, t) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx, cy); x.rotate(t * .3); x.strokeStyle = COL.y; x.lineWidth = 8; x.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; x.beginPath(); x.moveTo(Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25); x.lineTo(Math.cos(a) * r * 1.55, Math.sin(a) * r * 1.55); x.stroke(); }
  x.fillStyle = COL.y; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore(); }
function gannWheel(cx, cy, r, p, t) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx, cy); x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 3;
  [1, .7, .4].forEach(f => { x.beginPath(); x.arc(0, 0, r * f, 0, 7); x.stroke(); }); x.rotate(-t * .15);
  for (let i = 0; i < 8; i++) { x.beginPath(); x.moveTo(0, 0); const a = i * Math.PI / 4; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); x.stroke(); }
  const q = eo(P(t, B(7.6), .5)); if (q > 0) { x.fillStyle = COL.y; x.beginPath(); x.arc(0, -r, 18 * q, 0, 7); x.fill(); } x.restore(); }
function candles(list, x0, yMid, cw, sc, p, t, t0, opt = {}) { // list of [o,h,l,c]; values relative
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  list.forEach(([o, hi, lo, c], i) => { const q = eo(P(t, t0 + i * (opt.step || .12), .3)); if (q <= 0) return; const cx = x0 + i * cw * 1.6, col = c >= o ? GRN : RED;
    const Y = v => yMid - v * sc; x.strokeStyle = col; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, Y(hi)); x.lineTo(cx, Y(lo)); x.stroke();
    x.fillStyle = col; const y1 = Y(Math.max(o, c)), hh = Math.max(4, Math.abs(Y(o) - Y(c))) * q; x.fillRect(cx - cw / 2, y1, cw, hh); });
  x.restore(); }
function week(t, p) { // Mon..Fri strip, then next Monday
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const days = [["MON", "14"], ["TUE", "15"], ["WED", "16"], ["THU", "17"], ["FRI", "18"]];
  days.forEach(([d, n], i) => { const cx = 150 + i * 150, q = eo(P(t, B(23.2) + i * .12, .35)); if (q <= 0) return; x.save(); x.globalAlpha *= q;
    const fri = i === 4, hot = fri && t > B(28.9); K.st(() => { x.beginPath(); x.roundRect(cx - 62, 700, 124, 150, 16); }, hot ? "#FFD9D3" : "#F3F3EF", .6);
    T(d, cx, 745, 28, "#666", { f: "A", w: 400, al: "center", ls: .08 }); T(n, cx, 820, 64, "#111", { f: "HD", w: 900, al: "center" }); x.restore(); });
  const wk = P(t, B(26.4), .4); if (wk > 0) { x.strokeStyle = RED; x.lineWidth = 10; x.lineCap = "round"; x.beginPath(); x.moveTo(110, 900); x.lineTo(110 + 640 * eo(wk), 900 + 60 * eo(wk)); x.stroke(); T("DUM NAHI", 120, 990, 40, RED, { f: "A", w: 400, ls: .06, a: eo(wk) }); }
  x.restore(); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 2.0, .35);
      O(() => { const p = pp(t, -.4); calendar(540, 900 - 120 * s2, 280 - 80 * s2, "21", "DEC", p); });
      O(() => { if (s2 > 0) { candles([[0, .3, -.2, .1], [.1, .2, -1.4, -1.2], [-1.2, -.9, -1.9, -1.7], [-1.7, -1.3, -2.0, -1.5]], 400, 1060, 60, 60, s2, t, 2.1, { step: .2 }); K.stamp("NIFTY ↓", 760, 1140, P(t, 3.5, .3), -.06, 64, RED); } });
    }
    if (V === "B") {
      const s3 = P(t, 4.0, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { num("2020", 540, 820, 150, "#fff", p); num("-3%+", 540, 1030, 200, RED, P(t, 1.8, .3) * (1 - s3)); lab("NIFTY · EK DIN MEIN", 540, 1110, 42, P(t, 1.8, .3) * (1 - s3)); } });
      O(() => { if (s3 > 0) { calendar(540, 900, 260, "21", "DEC", s3); K.stamp("PHIR AA RAHI", 540, 1140, P(t, 5.2, .3), -.05, 56, COL.y); } });
    }
    if (V === "C") {
      const s3 = P(t, 3.6, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { gannWheel(540, 920, 260, p, t); lab("GANN · TIME CYCLE", 540, 1240, 44, P(t, 1.6, .35) * (1 - s3), COL.y); } });
      O(() => { if (s3 > 0) { lockup("7 DIN", "baaki", 540, 900, 230, s3, { q: P(t, 4.3, .5) }); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.0, .35) * out(t, 3.5); if (p > 0) calendar(540, 900, 240, "21", "DEC", p, "2020"); });
      O(() => K.quiz(540, 1000, P(t, 3.5, .35), t, t > 3.6 && t < 4.4 ? 0 : t >= 4.4 && t < 5.1 ? 1 : t >= 5.1 ? 2 : -1, 3.5, [["A", "1%"], ["B", "2%"], ["C", "3% SE ZYADA"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(2.3), .4);
    O(() => calendar(540, 920 - 60 * s2, 220 - 80 * s2, "21", "DEC", pp(t, B(0.2)) * (1 - .3 * s2), "2026"));
    O(() => { if (s2 > 0) { gannWheel(540, 960, 170, s2, t); } });
    O(() => { const q = P(t, B(7.6), .4); if (q > 0) { sun(880, 720, 46, q, t); K.tag("WINTER SOLSTICE", 540, 1190, q); } });
  }
  if (n === "b2") {
    const s2 = P(t, B(16.2), .4);
    { const m = 1 - s2; if (m > 0) { const cam = camAt(t, [[0, 1000, 950, .5, 1]]); const pj = K.map(cam, { "356": IND }, eo(pp(t, B(9.2)) * m));
      K.pin(pj(pt("mumbai")), "NSE · NIFTY 50", P(t, B(10.6), .35) * m, COL.y, 1); O(() => K.flagX("IN", 840, 1250, 120, m));
      O(() => K.stamp("1%+ GIRAWAT · KAI BAAR", 540, 700, P(t, B(13.8), .3) * m, -.04, 48, RED)); } }
    O(() => { if (s2 > 0) { calendar(250, 780, 150, "21", "DEC", s2, "2020");
      candles([[0, .2, -.1, .1], [.1, .3, 0, .2], [.2, .25, -3.2, -3.1]], 560, 720, 70, 90, s2, t, B(16.4), { step: .35 });
      const q = P(t, B(19.0), .3); if (q > 0) { num("-3.1%", 760, 1180, 150, RED, q); lab("NIFTY · 21 DEC 2020", 760, 1240, 32, q); }
      if (V === "D") K.burst("C ✓", 880, 690, 90, P(t, B(19.0), .3), COL.y, "#111", 50); } });
  }
  if (n === "b3") {
    const s2 = P(t, B(23.1), .4);
    O(() => { const p = pp(t, B(20.9)) * (1 - s2); if (p > 0) { calendar(540, 900, 260, "21", "DEC", p, "MONDAY"); } });
    O(() => week(t, s2));
    O(() => { const q = P(t, B(31.6), .4); if (q > 0) { calendar(860, 1130, 110, "21", "MON", q); x.save(); x.strokeStyle = RED; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(640, 1080); x.lineTo(640, 1080 + 110 * eo(q)); x.stroke();
      x.fillStyle = RED; x.beginPath(); x.moveTo(610, 1180); x.lineTo(670, 1180); x.lineTo(640, 1220); x.fill(); x.restore(); T("KAMZOR OPEN?", 340, 1150, 40, RED, { f: "A", w: 400, al: "center", ls: .04, a: eo(q) }); } });
  }
  if (n === "b4") {
    O(() => { const p = pp(t, B(33.7)); if (p > 0) { candles([[0, .4, -.2, .3], [.3, .7, .2, .6], [.6, 1.0, .5, .95]], 220, 1000, 60, 160, p, t, B(33.8), { step: .25 }); K.tag("FRIDAY STRONG", 300, 700, P(t, B(35.0), .3));
      const g = P(t, B(36.4), .4); if (g > 0) { x.save(); x.setLineDash([12, 10]); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 3; x.beginPath(); x.moveTo(500, 1000 - .95 * 160); x.lineTo(900, 1000 - .95 * 160); x.stroke(); x.restore();
        candles([[1.6, 1.9, 1.5, 1.85]], 640, 1000, 60, 160, g, t, B(36.4)); T("GAP-UP", 760, 1000 - 1.95 * 160, 50, GRN, { f: "HD", w: 900, a: eo(g) }); }
      K.stamp("TRAP?", 740, 1150, P(t, B(39.8), .3), -.06, 80, RED); } });
  }
  if (n === "b5") {
    O(() => { const p = pp(t, B(41.3)); if (p > 0) { const yM = 1080, sc = 140;
      candles([[0, .9, -.1, .8], [.8, .85, -.6, -.5], [-.5, -.3, -1.4, -1.3]], 300, yM, 90, sc, p, t, B(42.4), { step: 2.0 });
      const b = P(t, B(42.6), .4); if (b > 0) { x.save(); x.strokeStyle = COL.y; x.lineWidth = 5; x.globalAlpha *= eo(b); x.strokeRect(230, yM - .9 * sc - 20, 140, 1.0 * sc + 40); x.restore(); lab("PEHLI 15 MIN", 300, yM - .9 * sc - 50, 34, b, COL.y); }
      const lw = P(t, B(44.4), .4); if (lw > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = 4; x.setLineDash([12, 8]); x.globalAlpha *= eo(lw); x.beginPath(); x.moveTo(230, yM + .1 * sc); x.lineTo(960, yM + .1 * sc); x.stroke(); x.restore(); lab("LOW", 960, yM + .1 * sc + 46, 34, lw, RED, "right"); }
      const sl = P(t, B(48.2), .4); if (sl > 0) { x.save(); x.strokeStyle = COL.y; x.lineWidth = 4; x.setLineDash([12, 8]); x.globalAlpha *= eo(sl); x.beginPath(); x.moveTo(230, yM - .9 * sc); x.lineTo(960, yM - .9 * sc); x.stroke(); x.restore(); lab("STOP LOSS = HIGH", 960, yM - .9 * sc - 16, 34, sl, COL.y, "right"); }
      K.stamp("SHORT", 760, 760, P(t, B(47.2), .3), -.06, 80, RED); } });
  }
  if (n === "b6") {
    const f2 = P(t, B(54.0), .4);
    O(() => { const p = pp(t, B(50.4)) * (1 - f2); if (p > 0) { K.icon("scale", 540, 820, 220 * eo(p), "#C9D6E3", 0); K.stamp("NO RECOMMENDATION", 540, 1020, P(t, B(50.6), .3) * (1 - f2), -.05, 52, RED); K.tag("SIRF EDUCATION", 540, 1140, P(t, B(51.8), .3) * (1 - f2)); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(55.0), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 6, hookLabel: "21 DECEMBER" };
