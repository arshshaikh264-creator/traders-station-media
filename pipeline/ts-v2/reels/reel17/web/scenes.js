// ===== Reel 17 · Strait of Hormuz attacks: Indian crew, oil flow, market impact =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 12.9, "BREAKING"], ["b2", 12.9, 24.0, "5TH STRIKE"], ["b3", 24.0, 34.8, "OIL FLOW"], ["b4", 34.8, 47.4, "MARKET"], ["b5", 47.4, 52.9, "REAL PEOPLE"],
  ["b6", 52.9, 999, "UPDATES"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "BREAKING", 40, "gr"), h(0.8, null, "HORMUZ ATTACK", 96, "y")],
  b2: [h(13.0, null, "IS MAHINE", 40, "gr"), h(13.1, null, "5 STRIKES", 116, "w")],
  b3: [h(24.0, null, "ASAR SAAF", 40, "gr"), h(26.3, null, "OIL FLOW ↓", 110, "y")],
  b4: [h(34.8, null, "MARKET IMPACT", 40, "gr"), h(34.9, null, "BRENT $85", 110, "w")],
  b5: [h(47.4, null, "SIRF MARKET NAHI", 40, "gr"), h(49.2, null, "ASLI LOG", 116, "y")],
  b6: [h(52.9, null, "UPDATES", 40, "gr"), h(53.0, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "HORMUZ · PHIR HAMLA", 80, "w"]],
  B: [[-0.6, null, "2 INDIAN LAAPATA", 90, "w"]],
  C: [[-0.6, null, "OIL KA RAASTA", 100, "w"]],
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
const RED = "#FF3B1F", GRN = "#39FF14", SEA = "#2E86AB";
function fire(cx, cy, s, p, t) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx, cy);
  for (let i = 0; i < 5; i++) { const ph = t * 6 + i * 1.7, hh = s * (.7 + .25 * Math.sin(ph)), ww = s * .32; x.fillStyle = i % 2 ? "#FFB347" : RED; x.beginPath(); x.moveTo((i - 2) * ww * .6 - ww / 2, 0); x.quadraticCurveTo((i - 2) * ww * .6, -hh * 1.2, (i - 2) * ww * .6 + ww / 2, 0); x.fill(); }
  x.restore(); }
function dhow(cx, cy, s, p, t, burn) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy + Math.sin(t * 2) * 4); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.moveTo(-60, 0); x.lineTo(60, 0); x.lineTo(42, 26); x.lineTo(-48, 26); x.closePath(); }, "#B07A4A", .8);
  K.st(() => { x.beginPath(); x.moveTo(-4, -6); x.lineTo(-4, -90); x.lineTo(46, -14); x.closePath(); }, "#F3F3EF", .8); x.restore();
  if (burn > 0) fire(cx + 10, cy - 4, s * .45, burn, t); }
function tanker(cx, cy, s, p, hit, t) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.moveTo(-60, -10); x.lineTo(60, -10); x.lineTo(50, 14); x.lineTo(-56, 14); x.closePath(); }, hit ? "#5A5A5A" : "#3A6EA5", .8);
  K.st(() => { x.beginPath(); x.rect(-50, -28, 22, 18); }, "#F3F3EF", .8); x.restore(); if (hit) fire(cx + 10 * s / 100, cy - 10 * s / 100, s * .35, 1, t); }
function bar(cx, base, w, hgt, p, col, val, labTxt) { if (p <= 0) return; const hh = hgt * eo(p); x.save(); K.st(() => { x.beginPath(); x.roundRect(cx - w / 2, base - hh, w, hh, 14); }, col, .8); x.restore();
  num(val, cx, base - hh - 20, 80, INK(), p); lab(labTxt, cx, base + 50, 32, p); }
function people(n, cx, cy, s, p, col) { for (let i = 0; i < n; i++) { const q = P(p * 3, i * .15, .4); if (q <= 0) continue; K.icon("person", cx + (i - (n - 1) / 2) * s * 1.05, cy, s * eo(q), col); } }
function phone(cx, cy, s, p, t) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(Math.sin(t * 20) * .04 * (Math.sin(t * 2) > 0 ? 1 : 0)); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.roundRect(-48, -90, 96, 180, 18); }, "#1E2A36", .8); x.fillStyle = "#2EC4B6"; x.fillRect(-38, -70, 76, 130); T("...", 0, 10, 40, "#fff", { f: "HD", w: 900, al: "center" }); x.restore(); }
function regionMap(t, m, keys, hi) { const cam = camAt(t, keys); return K.map(cam, hi || { "364": "#7A8B6E", "512": "#C9A44C", "784": "#8C9EB0", "356": IND }, eo(m)); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 2.2, .35);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { dhow(540, 960, 260, p, t, P(t, 1.3, .4)); K.stamp("HAMLA", 540, 1180, P(t, 1.3, .3) * (1 - s2), -.06, 80, RED); } });
      O(() => { if (s2 > 0) { K.flagX("IN", 540, 860, 260, s2); K.tag("CREW: INDIAN", 540, 1080, P(t, 2.6, .3)); } });
    }
    if (V === "B") {
      const s3 = P(t, 1.5, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { people(2, 540, 900, 200, p, "#C9D6E3"); K.stamp("LAAPATA", 540, 1120, P(t, .4, .3) * (1 - s3), -.06, 80, RED); } });
      O(() => { if (s3 > 0) { for (let i = 0; i < 5; i++) tanker(250 + (i % 3) * 290, 830 + Math.floor(i / 3) * 220, 150, P(t, 1.6 + i * .2, .3), P(t, 2.5 + i * .12, .2) > .5, t); num("#5", 540, 1260 - 80, 120, RED, P(t, 2.5, .3)); } });
    }
    if (V === "C") {
      { const p = pp(t, -.4); const pj = regionMap(t, p, [[0, 900, 860, .48, 1], [2.4, 775, 760, 1.3, 1.8]]); K.pin(pj(pt("hormuz")), "HORMUZ", P(t, 1.3, .35), COL.y, 1);
        O(() => fire(540, 900, 120, P(t, 2.6, .4), t)); O(() => K.icon("barrel", 860, 1160, 140 * eo(P(t, 1.3, .4)), "#3A3A3A")); }
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.0, .35) * out(t, 4.0); if (p > 0) { K.icon("barrel", 540, 880, 240 * eo(p), "#3A3A3A"); K.flagX("IN", 760, 1040, 120, p); } });
      O(() => K.quiz(540, 1000, P(t, 4.0, .35), t, t > 4.0 && t < 4.9 ? 0 : t >= 4.9 && t < 5.7 ? 1 : t >= 5.7 ? 2 : -1, 4.0, [["A", "50%"], ["B", "70%"], ["C", "85%"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(6.8), .4);
    { const m = pp(t, B(0.0)) * (1 - s2); if (m > 0) { const pj = regionMap(t, m, [[0, 1000, 880, .5, 1], [B(2.9), 780, 760, 1.25, 1.6]]);
      K.pin(pj(pt("khasab")), "KHASAB · OMAN", P(t, B(2.9), .35) * (1 - s2), COL.y, 1); K.pin(pj(pt("mumbai")), "MUMBAI", P(t, B(0.8), .35) * (1 - s2) * (1 - P(t, B(2.9), .5)), COL.y, -1);
      O(() => { K.flagX("OM", 200, 1190, 120, P(t, B(3.0), .4) * (1 - s2)); K.flagX("IR", 880, 1190, 120, P(t, B(1.6), .4) * (1 - s2)); dhow(540, 1120, 120, P(t, B(4.1), .4) * (1 - s2), t, P(t, B(6.1), .4)); }); } }
    O(() => { if (s2 > 0) { K.flagX("IN", 540, 760, 160, s2); people(11, 540, 930, 70, P(t, B(7.0), 1.2), "#C9D6E3");
      const q = P(t, B(8.9), .35); if (q > 0) { num("2", 330, 1130, 130, RED, q); lab("LAAPATA", 330, 1185, 36, q, RED); num("3", 750, 1130, 130, ORG, P(t, B(10.2), .35)); lab("GHAYAL", 750, 1185, 36, P(t, B(10.2), .35), ORG); } } });
  }
  if (n === "b2") {
    const s2 = P(t, B(19.5), .4);
    O(() => { const m = 1 - s2; if (m > 0) { for (let i = 0; i < 5; i++) tanker(250 + (i % 3) * 290, 760 + Math.floor(i / 3) * 170, 140, P(t, B(13.2) + i * .25, .3) * m, P(t, B(13.6) + i * .25, .2) > .5, t);
      const q = P(t, B(15.2), .35) * m; if (q > 0) { K.tag("11 DEC · MT CAPTAIN LEON", 540, 1080, q); const r = P(t, B(17.8), .35) * m; mark(true, 200, 1180, 70, r); lab("19 INDIAN CREW SAFE", 610, 1196, 40, r, GRN); } } });
    O(() => { if (s2 > 0) { K.flagX("IR", 300, 820, 170, s2); K.bubble("MINES!", 300, 1020, 280, 110, P(t, B(20.3), .35), 300, 900, 50); K.flagX("US", 780, 820, 170, P(t, B(21.6), .4)); K.stamp("REJECT", 780, 1030, P(t, B(22.8), .3), -.06, 66, RED);
      lab("CENTCOM", 780, 930, 34, P(t, B(22.2), .3)); } });
  }
  if (n === "b3") {
    O(() => { const p = pp(t, B(24.1)); if (p > 0) { bar(360, 1160, 200, 330, P(t, B(28.6), .6), "#8C9EB0", "13.5", "WAR SE PEHLE"); bar(720, 1160, 200, 257, P(t, B(32.9), .6), RED, "10.5", "DEC 2026");
      lab("MN BARREL / DIN (APPROX)", 540, 1260 - 30, 28, P(t, B(33.6), .3)); } });
  }
  if (n === "b4") {
    const s2 = P(t, B(38.8), .4), s3 = P(t, B(42.0), .4);
    O(() => { const m = 1 - s2; if (m > 0) { K.icon("barrel", 300, 900, 200 * eo(pp(t, B(34.9)) * m), "#3A3A3A"); num("$85", 720, 920, 180, COL.y, P(t, B(35.6), .3) * m); lab("BRENT · AB", 720, 990, 36, P(t, B(35.8), .3) * m);
      lab("KUCH DIN PEHLE: $90+", 540, 1150, 44, P(t, B(37.7), .3) * m, RED); } });
    O(() => { const m = s2 * (1 - s3); if (m > 0) { K.flagX("IN", 540, 800, 180, m); num("~85%", 540, 1060, 170, COL.y, P(t, B(39.7), .3) * (1 - s3)); lab("CRUDE IMPORT", 540, 1130, 40, P(t, B(40.8), .3) * (1 - s3));
      if (V === "D") K.burst("C ✓", 860, 700, 90, P(t, B(39.7), .3) * (1 - s3), COL.y, "#111", 50); } });
    O(() => { if (s3 > 0) { K.icon("rupee", 540, 800, 160 * eo(s3), "#C9D6E3"); x.save(); x.fillStyle = RED; x.globalAlpha *= eo(s3); x.beginPath(); x.moveTo(680, 760); x.lineTo(740, 760); x.lineTo(710, 830); x.fill(); x.restore();
      [["OMC", 44.5], ["PAINT", 45.1], ["AVIATION", 45.4]].forEach(([l, a], i) => { const q = P(t, B(a), .3); if (q > 0) { K.tag(l, 220 + i * 320, 1010, q); x.save(); x.fillStyle = RED; x.globalAlpha *= eo(q); x.beginPath(); x.moveTo(205 + i * 320, 1080); x.lineTo(235 + i * 320, 1080); x.lineTo(220 + i * 320, 1110); x.fill(); x.restore(); } });
      K.stamp("PRESSURE", 540, 1180, P(t, B(46.6), .3), -.05, 60, RED); } });
  }
  if (n === "b5") {
    O(() => { const p = pp(t, B(47.5)); if (p > 0) { people(3, 540, 880, 150, p, "#C9D6E3"); phone(540, 1100, 110, P(t, B(51.4), .4), t); } });
  }
  if (n === "b6") {
    const f2 = P(t, B(53.4), .4);
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(53.9), .5) }); });
    O(() => { const p = pp(t, B(52.9)) * (1 - f2); if (p > 0) K.tag("UPDATE · YAHIN", 540, 900, p); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 6, hookLabel: "HORMUZ" };
