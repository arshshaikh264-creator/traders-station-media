// ===== Reel 14 · Loan list: sabse sasta se sabse mehenga (RBI repo 6%) =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 11.1, "RBI"], ["b2", 11.1, 21.0, "SASTE"], ["b3", 21.0, 27.4, "BEECH"], ["b4", 27.4, 37.6, "PERSONAL"], ["b5", 37.6, 46.7, "CREDIT CARD"],
  ["b6", 46.7, 54.1, "RULE"], ["b7", 54.1, 999, "AAP BATAO"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.1, null, "4 DEC · RBI POLICY", 40, "gr"), h(0.2, null, "REPO RATE 6%", 96, "y")],
  b2: [h(11.2, null, "SABSE SASTE", 40, "gr"), h(11.3, null, "LOAN LIST", 96, "w")],
  b3: [h(21.0, null, "BEECH WALE", 40, "gr"), h(21.1, null, "LOAN LIST", 96, "w")],
  b4: [h(27.4, null, "AB MEHENGE", 40, "gr"), h(30.4, null, "PERSONAL LOAN", 90, "w")],
  b5: [h(37.6, null, "SABSE MEHENGA", 40, "gr"), h(39.2, null, "CREDIT CARD", 100, "y")],
  b6: [h(46.7, null, "RULE SIMPLE HAI", 40, "gr"), h(48.0, null, "SECURED = SASTA", 84, "g")],
  b7: [h(54.1, null, "AAPKA KAUN SA?", 64, "w"), h(58.5, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "LOAN LENE SE PEHLE", 76, "w"]],
  B: [[-0.6, null, "7.5% vs 45%", 96, "w"]],
  C: [[-0.6, null, "CREDIT CARD TRAP", 84, "w"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"]],
};
// [name, icon, rate label, annual % for bar, tag, show time, rate time]
const LN = [["GOLD LOAN", "ingot", "~7.5%", 7.5, "SECURED", 11.2, 13.0], ["HOME LOAN", "house", "~8.35%", 8.35, "SECURED", 17.4, 18.9], ["CAR LOAN", "car", "~8.75%", 8.75, "SECURED", 21.0, 22.5],
  ["EDUCATION LOAN", "doc", "~9%", 9, "", 24.7, 26.3], ["PERSONAL LOAN", "person", "10.5–24%", 24, "UNSECURED", 30.4, 31.6], ["CREDIT CARD", "ccard", "~45%", 45, "UNSECURED", 39.2, 44.4]];
const rateCol = r => r < 9.5 ? "#14A44D" : r < 30 ? "#F08A24" : "#E23B3B";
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
function ccard(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(-.08);
  K.st(() => { x.beginPath(); x.roundRect(-80, -50, 160, 100, 12); }, "#2D3E8C", .8); x.fillStyle = "#E8C547"; x.fillRect(-58, -18, 32, 24); x.fillStyle = "rgba(255,255,255,.75)"; x.fillRect(-58, 22, 110, 8); x.restore(); }
function loanIcon(n, cx, cy, s, p) { if (p <= 0) return; if (n === "ccard") return ccard(cx, cy, s, p); const k = back(p); K.icon(n, cx, cy, s * k, n === "ingot" ? "#E8B923" : "#C9D6E3", 0); }
function loanCard(it, t, p, y = 920) { // icon, name, rate, bar vs 45%, SECURED/UNSECURED tag
  if (p <= 0) return; const [name, ic, rl, r, tg, ts, tr] = it, k = back(p), w = 860, hh = 420; x.save(); x.translate(540, y); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-w / 2, -hh / 2, w, hh, 28); }, K.S.quizFill || "#F3F3EF", .8);
  loanIcon(ic, -w / 2 + 130, -hh / 2 + 130, 150, P(t, B(ts) + .1, .4));
  const nsz = Math.min(64, 520 / Math.max(1, tw(name, 64, 400, "A", .02) / 64)); T(name, -w / 2 + 250, -hh / 2 + 105, nsz, "#111", { f: "A", w: 400, ls: .02 });
  if (tg) { const tw2 = tg.length * 25 + 64; x.save(); x.translate(-w / 2 + 250 + tw2 / 2, -hh / 2 + 165); x.fillStyle = tg === "SECURED" ? "#14A44D" : "#E23B3B"; x.beginPath(); x.roundRect(-tw2 / 2, -28, tw2, 52, 26); x.fill(); T(tg, 0, 11, 30, "#fff", { f: "A", w: 400, al: "center", ls: .06 }); x.restore(); }
  const q = eio(cl((t - B(tr)) / .9)); if (q > 0) T(rl, w / 2 - 40, hh / 2 - 110, 96, rateCol(r), { f: "HD", w: 900, al: "right", ls: -.02, a: eo(q) });
  x.fillStyle = "rgba(0,0,0,.1)"; x.fillRect(-w / 2 + 40, hh / 2 - 70, w - 80, 28); x.fillStyle = rateCol(r); x.fillRect(-w / 2 + 40, hh / 2 - 70, (w - 80) * r / 45 * q, 28);
  x.restore();
}
function ladder(t, p) { // all six, sorted cheap -> costly
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const y0 = 680, gap = 100;
  LN.forEach((it, i) => { const [name, ic, rl, r, tg] = it, y = y0 + i * gap, q = eo(P(t, B(46.8) + i * .18, .4)), bw = 520 * r / 45 * q;
    loanIcon(ic, 130, y, 76, q); x.fillStyle = rateCol(r); x.fillRect(200, y - 8, Math.max(6, bw), 40);
    T(name, 200, y - 20, 30, "#fff", { f: "A", w: 400, ls: .03 }); T(rl, 200 + bw + 16, y + 28, 42, rateCol(r), { f: "HD", w: 900, ls: -.02 }); });
  const s = P(t, B(48.6), .35); if (s > 0) { x.strokeStyle = "#14A44D"; x.lineWidth = 6; x.setLineDash([14, 10]); x.globalAlpha *= eo(s); x.strokeRect(80, y0 - 70, 920, gap * 3 - 10); x.setLineDash([]); }
  x.restore();
}
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  const cardFor = (a, b) => { const it = LN.find(i => i[5] === a), it2 = b != null && LN.find(i => i[5] === b); const s2 = it2 ? P(t, B(b), .35) : 0;
    O(() => loanCard(it, t, pp(t, B(a) + .05) * (1 - s2))); if (it2) O(() => loanCard(it2, t, s2)); };
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.0, .35);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { K.icon("doc", 540, 880, 260 * eo(p), "#C9D6E3", -.05); lab("LOAN LIST · DEC 2026", 540, 1110, 44, P(t, 1.3, .35) * (1 - s2)); } });
      O(() => { if (s2 > 0) { lockup("SASTA", "ya mehenga?", 540, 900, 200, s2, { q: P(t, 4.4, .5) }); } });
    }
    if (V === "B") {
      const s2 = P(t, 2.4, .3), s3 = P(t, 4.2, .35);
      O(() => { const p = pp(t, -.3) * (1 - s3); if (p > 0) { num("7.5%", 300, 960, 170, "#14A44D", p); num("vs", 540, 950, 70, "#fff", s2); num("45%", 790, 960, 190, "#E23B3B", s2); } });
      O(() => { if (s3 > 0) lockup("FARAK", "kyun?", 540, 930, 210, s3, { q: P(t, 5.0, .5) }); });
    }
    if (V === "C") {
      const s3 = P(t, 3.9, .35);
      O(() => { const p = pp(t, -.4) * (1 - s3); if (p > 0) { ccard(540, 900, 300, p); K.stamp("BILL BAAKI", 540, 1120, P(t, 1.4, .3) * (1 - s3), -.06, 60); } });
      O(() => { if (s3 > 0) lockup("45%", "byaaj!", 540, 930, 260, s3, { q: P(t, 4.6, .5) }); });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.2, .35) * out(t, 3.8); if (p > 0) { num("₹ ?", 540, 960, 230, COL.y, p); lab("SABSE MEHENGA LOAN?", 540, 1080, 44, p); } });
      O(() => K.quiz(540, 1000, P(t, 3.8, .35), t, t > 3.9 && t < 5.0 ? 0 : t >= 5.0 && t < 6.0 ? 1 : t >= 6.0 ? 2 : -1, 3.8, [["A", "PERSONAL LOAN"], ["B", "CREDIT CARD"], ["C", "CAR LOAN"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(5.3), .4);
    { const m = 1 - s2; if (m > 0) { const cam = camAt(t, [[0, 1000, 950, .5, 1]]); const pj = K.map(cam, { "356": IND }, eo(pp(t, B(0)) * m));
      K.pin(pj(pt("mumbai")), "RBI · MUMBAI", P(t, B(1.2), .35) * m, COL.y, 1); O(() => K.flagX("IN", 840, 1250, 120, m));
      O(() => { const q = eio(cl((t - B(3.6)) / .7)); if (P(t, B(2.0), .35) * m > 0) { num((5.5 + .5 * q).toFixed(1) + "%", 540, 700, 150, q >= 1 ? COL.y : "#fff", P(t, B(2.0), .35) * m); lab("+0.5% · REPO", 540, 780, 38, P(t, B(3.8), .3) * m, COL.g); } }); } }
    O(() => { if (s2 > 0) { lockup("LOANS ↑", "mehenge?", 540, 900, 200, s2, { q: P(t, B(6.2), .5) }); } });
  }
  if (n === "b2") { cardFor(11.2, 17.4); O(() => K.stamp("SONA GIRVI", 540, 1180, P(t, B(15.6), .3) * out(t, B(17.4)), -.05, 50, COL.y)); }
  if (n === "b3") cardFor(21.0, 24.7);
  if (n === "b4") {
    const s2 = P(t, B(30.4), .35);
    O(() => { const p = pp(t, B(27.4)) * (1 - s2); if (p > 0) { K.icon("lock", 540, 860, 220 * eo(p), COL.y, -.05); lockup("SAVE", "karo", 540, 1120, 130, p, { q: P(t, B(28.5), .5) }); } });
    cardFor(30.4); O(() => K.stamp("NO GUARANTEE", 540, 1190, P(t, B(35.9), .3), -.05, 50, COL.r));
  }
  if (n === "b5") {
    O(() => { if (V === "D") K.burst("B ✓", 880, 690, 90, P(t, B(39.4), .3), COL.y, "#111", 50); });
    const s2 = P(t, B(41.3), .35);
    O(() => { const p = pp(t, B(37.7)) * (1 - s2); if (p > 0) { ccard(540, 900, 380, p); } });
    O(() => { if (s2 > 0) { const q = eio(cl((t - B(44.6)) / 1.0)); x.save(); x.globalAlpha *= eo(s2);
      num("3.75%", 540, 760, 140, "#fff", s2); lab("HAR MAHINA", 540, 830, 40, s2, COL.y);
      num("× 12", 540, 960, 90, "rgba(255,255,255,.7)", P(t, B(43.4), .3));
      if (q > 0) { num("~" + Math.round(45 * q) + "%", 540, 1150, 210, "#E23B3B", q); lab("SAAL KA BYAAJ", 540, 1225, 40, q, COL.y); } x.restore(); } });
  }
  if (n === "b6") {
    const s2 = P(t, B(50.7), .35);
    O(() => ladder(t, pp(t, B(46.8)) * (1 - s2)));
    O(() => { if (s2 > 0) { ccard(540, 860, 260, s2); K.stamp("HAMESHA POORA BHARO", 540, 1100, P(t, B(52.0), .3), -.04, 50, COL.g); } });
  }
  if (n === "b7") {
    const f2 = P(t, B(58.4), .4);
    O(() => { const p = pp(t, B(54.2)) * (1 - f2); if (p > 0) { lockup("KAUN SA?", "aapka loan", 540, 820, 170, p, { q: P(t, B(55.0), .5) });
      ["HOME", "CAR", "PERSONAL", "GOLD", "EDU"].forEach((w, i) => K.tag(w, 200 + (i % 3) * 340, 1020 + Math.floor(i / 3) * 100, P(t, B(57.8) + i * .12, .3) * (1 - f2))); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(59.2), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 7, hookLabel: "LOAN LIST" };
