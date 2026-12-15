// ===== Reel 23 · FD vs tax and inflation (A/B/C only) =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 4.8, "SAFE?"], ["b2", 4.8, 9.8, "7% FD"], ["b3", 9.8, 25.6, "CHOR #1"], ["b4", 25.6, 40.6, "CHOR #2"], ["b5", 40.6, 51.3, "FD KAB?"], ["b6", 51.3, 999, "NEXT"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "FIXED DEPOSIT", 40, "gr"), h(0.1, null, "SAFE HAI?", 120, "y")],
  b2: [h(4.8, null, "MAAN LO", 40, "gr"), h(4.9, null, "7% FD", 130, "w")],
  b3: [h(9.8, null, "PEHLA CHOR", 40, "gr"), h(9.9, null, "TAX", 140, "y")],
  b4: [h(25.6, null, "DOOSRA CHOR", 40, "gr"), h(25.7, null, "MEHNGAAI", 120, "y")],
  b5: [h(40.6, null, "FD BEKAAR NAHI", 40, "gr"), h(40.7, null, "SAHI JAGAH", 110, "w")],
  b6: [h(51.3, null, "PAISE KA HISAAB", 40, "gr"), h(55.6, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "FD: BADHA YA GHATA?", 78, "w"]],
  B: [[-0.6, null, "7% FD = 0%?", 110, "w"]],
  C: [[-0.6, null, "FD KE 2 CHOR", 110, "w"]],
};
function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; Object.assign(HEADS, mkHeads()); HEADS.hook = HOOKH[V] || HOOKH.A; K.init({ G, IMG, TL }); }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const INK = () => K.S.chipInk || "#fff";
const RED = "#FF3B1F", GRN = "#39FF14", SKIN = "#C9D6E3", GOLD = "#E8B931";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "HD", w: 900, al, ls: -.02, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col, al = "center") => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al, ls: .03, a: eo(p) }); };
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
// masked thief: person icon + eye mask band
function thief(cx, cy, s, p, label) { if (p <= 0) return; K.icon("person", cx, cy, s * eo(p), "#3A3A44"); x.save(); x.globalAlpha *= eo(p); x.fillStyle = "#111"; x.fillRect(cx - s * .2, cy - s * .33, s * .4, s * .09); x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - s * .08, cy - s * .29, s * .025, 0, 7); x.arc(cx + s * .08, cy - s * .29, s * .025, 0, 7); x.fill(); x.restore(); if (label) K.tag(label, cx, cy + s * .62, p); }
function vbar(cx, base, w, hgt, p, col, top, bot) { if (p <= 0) return; const hh = hgt * e3(p); K.st(() => { x.beginPath(); x.roundRect(cx - w / 2, base - hh, w, hh, 10); }, col, .8); if (top) lab(top, cx, base - hh - 22, 40, p, col); if (bot) lab(bot, cx, base + 48, 34, p); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      O(() => { const p = pp(t, -.2); K.icon("lock", 540, 880, 220 * eo(p), GOLD); lab("FD", 540, 920, 60, p, "#111"); upDown(t); });
    }
    if (V === "B") {
      O(() => { num("7%", 330, 1000, 220, COL.y, pp(t, -.2)); lab("FD", 330, 1070, 44, pp(t, -.2)); lab("=", 560, 990, 90, P(t, 1.6, .3)); num("0%?", 790, 1000, 180, RED, P(t, 2.7, .35)); lab("ASLI RETURN", 790, 1070, 36, P(t, 1.8, .3)); });
    }
    if (V === "C") {
      O(() => { thief(340, 860, 200, pp(t, -.1), "TAX"); thief(740, 860, 200, P(t, .9, .4), "MEHNGAAI"); K.stamp("HAR SAAL", 540, 1170, P(t, 2.6, .3), -.05, 80, RED); });
    }
  }
  function upDown(t) { const a = P(t, .9, .4), b = P(t, 2.1, .4); if (a > 0) { lab("BADHA?", 330, 1130, 50, a * (1 - .6 * b), GRN); } if (b > 0) { lab("GHATA?", 750, 1130, 50, b, RED); K.burst("?", 860, 740, 70, P(t, 2.8, .3), COL.y, "#111", 70); } }
  if (n === "b1") {
    O(() => { const p = pp(t, B(0.0)); K.icon("lock", 540, 860, 220 * eo(p), GOLD); lab("FD", 540, 900, 60, p, "#111"); K.stamp("SAFE?", 540, 1060, P(t, B(1.6), .3) * out(t, B(2.7)), -.05, 90, COL.y); K.tag("EK BAAR HISAAB DEKHO", 540, 1100, P(t, B(2.8), .3)); });
  }
  if (n === "b2") {
    O(() => { num("7%", 540, 900, 220, COL.y, pp(t, B(4.9))); lab("SAAL KA INTEREST", 540, 970, 40, pp(t, B(5.2))); num("₹1,00,000", 540, 1080, 70, INK(), P(t, B(7.3), .3)); num("+ ₹7,000", 540, 1170, 80, GRN, P(t, B(8.4), .3)); });
  }
  if (n === "b3") {
    const s2 = P(t, B(15.0), .4);
    O(() => { const m = 1 - s2; if (m > 0) { thief(540, 860, 210, pp(t, B(9.9)) * m, "CHOR #1: TAX"); K.tag("INTEREST PE SLAB SE TAX", 540, 1170, P(t, B(12.3), .3) * m); } });
    O(() => { if (s2 > 0) { lab("30% SLAB", 540, 712, 44, s2, COL.y);
      const base = 1040, H7 = 240, cut = P(t, B(16.8), .6) * 72; vbar(380, base, 170, H7, P(t, B(15.2), .5), GRN, "₹7,000", "INTEREST");
      if (cut > 0) { x.save(); x.fillStyle = RED; x.globalAlpha *= .9; x.fillRect(380 - 85, base - H7, 170, cut); x.restore(); lab("− ₹2,100", 380, base - H7 + 60, 36, P(t, B(18.6), .3), "#fff"); }
      vbar(720, base, 170, H7 * .7, P(t, B(19.8), .5), COL.y, "₹4,900", "HAATH MEIN");
      num("4.9%", 540, 1190, 90, COL.y, P(t, B(23.6), .3)); } });
  }
  if (n === "b4") {
    const s2 = P(t, B(29.6), .4), s3 = P(t, B(36.8), .4);
    O(() => { const m = 1 - s2; if (m > 0) { thief(540, 860, 210, pp(t, B(25.7)) * m, "CHOR #2: MEHNGAAI"); num("5%", 540, 1180, 110, RED, P(t, B(28.7), .3) * m); } });
    O(() => { const m = s2 * (1 - s3); if (m > 0) { x.save(); x.globalAlpha *= m; const base = 1110;
      vbar(320, base, 190, 330, P(t, B(31.2), .5), RED, "₹1,05,000", "CHEEZ KA DAAM"); vbar(760, base, 190, 327, P(t, B(33.6), .5), GRN, "₹1,04,900", "AAPKE PAAS"); x.restore();
      lab("₹100 KAM!", 760, 720, 44, P(t, B(35.3), .3) * (1 - s3), COL.y); } });
    O(() => { if (s3 > 0) { K.icon("wallet", 540, 880, 200 * eo(s3), GOLD); K.tag("PAISA BADHA", 540, 1050, P(t, B(36.9), .3)); K.stamp("TAAKAT GHATI", 540, 1160, P(t, B(38.7), .3), -.05, 70, RED); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(46.6), .4);
    O(() => { const m = 1 - s2; if (m > 0) { K.icon("shield", 540, 820, 170 * eo(pp(t, B(40.7))) * m, GRN); K.stamp("BEKAAR NAHI", 540, 960, P(t, B(41.6), .3) * m * out(t, B(42.5)), -.05, 70, GRN);
      [["EMERGENCY FUND", 42.6], ["SHORT TERM GOALS", 43.7]].forEach(([s, a], i) => { const y = 1000 + i * 100, q = P(t, B(a), .3) * m; mark(true, 260, y - 14, 60, q); lab(s, 320, y, 46, q, COL.y, "left"); }); } });
    O(() => { if (s2 > 0) { K.icon("chart", 540, 860, 200 * eo(s2), GRN); K.tag("LONG TERM WEALTH", 540, 1010, P(t, B(46.9), .3)); K.stamp("BEAT MEHNGAAI", 540, 1120, P(t, B(48.6), .3), -.05, 70, COL.y); } });
  }
  if (n === "b6") {
    const f2 = P(t, B(55.4), .4);
    O(() => { const p = pp(t, B(51.3)) * (1 - f2); if (p > 0) { K.icon("lock", 540, 880, 180 * eo(p), GOLD); K.tag("HISAAB = SAMAJH", 540, 1080, p); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(56.4), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 6, hookLabel: "FD vs MEHNGAAI" };
