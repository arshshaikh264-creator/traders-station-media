// ===== Reel 8 · Memoir errors vs the Emergency record · shared scenes (Swiss-motion grid) =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [];
const B = v => bs + v;
const O = f => OV.push(f);
const BEATS = [["b1", 0, 7.8, "THE BOOK"], ["b2", 7.8, 18.6, "55 GALTIYAN"], ["b3", 18.6, 38.2, "ELEMENTARY"], ["b4", 38.2, 46.5, "TYPO?"], ["b5", 46.5, 57.1, "GALTI KISKI?"], ["b6", 57.1, 63.8, "SANJAY"], ["b7", 63.8, 80.1, "THE RECORD"], ["b8", 80.1, 91.6, "CRACKDOWN"], ["b9", 91.6, 104.8, "ZIMMEDARI"], ["b10", 104.8, 112.6, "HISTORY"], ["b11", 112.6, 121.6, "SABAK"], ["b12", 121.6, 999, "VERDICT"]];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: tl.bs + a, b: i === BEATS.length - 1 ? tl.duration : tl.bs + b, idx: i + 1, label: lab }));
  return s;
}
const HEADS = {
  b1: [[0.0, null, "YE MAIN NAHI", 44, "gr"], [1.4, null, "SONIA GANDHI KI MEMOIR", 66, "w"], [4.0, null, "BELONGING", 100, "y"]],
  b2: [[7.8, null, "FACTUAL", 44, "gr"], [10.6, null, "GALTIYON KI LIST", 80, "w"], [17.1, null, "DO TARAH KI", 56, "y"]],
  b3: [[18.6, null, "PEHLI", 44, "gr"], [19.0, null, "ELEMENTARY MISTAKES", 70, "r"]],
  b4: [[38.2, null, "TYPO MAAN LO", 70, "w"], [41.8, null, "PAR KUCH BAATEIN", 44, "gr"], [43.4, null, "CHHODI NAHI JA SAKTI", 66, "r"]],
  b5: [[46.5, null, "CREDIT", 44, "gr"], [47.5, null, "\"EMERGENCY GALAT THI\"", 64, "g"], [50.7, null, "PAR GALTI KISKI?", 84, "y"]],
  b6: [[57.1, null, "SANJAY PAR SAWAAL", 64, "w"], [59.4, null, "JAYAZ HAIN", 90, "y"]],
  b7: [[63.8, null, "LEKIN", 44, "gr"], [64.0, null, "RECORD SAAF HAI", 90, "w"]],
  b8: [[80.1, null, "PHIR", 44, "gr"], [80.3, null, "CRACKDOWN", 110, "r"]],
  b9: [[91.6, null, "SANJAY GANDHI", 64, "w"], [93.2, null, "1980 MEIN NIDHAN", 50, "gr"], [99.7, null, "ZIMMEDARI KISKI?", 80, "y"]],
  b10: [[104.8, null, "TAREEKH KI GALTI", 60, "w"], [105.9, null, "MAAF", 50, "g"], [107.8, null, "HISTORY REWRITE?", 80, "r"]],
  b11: [[112.6, null, "TRADER HO YA VOTER", 50, "gr"], [114.3, null, "SABAK EK", 100, "y"]],
  b12: [[121.6, null, "AAP BATAO", 44, "gr"], [122.0, null, "MEMOIR YA RECORD?", 80, "w"], [125.3, null, "FOLLOW", 110, "g"]],
};
const HOOKH = {
  A: [[-0.6, null, "EK KITAAB", 100, "w"], [1.3, null, "55 GALTIYAN", 96, "r"], [4.3, null, "EMERGENCY PAR!", 72, "y"]],
  B: [[-0.6, null, "GUJARAT KI CAPITAL?", 70, "w"], [2.0, null, "RSS 1921?", 96, "r"], [4.7, null, "BADI MEMOIR MEIN", 60, "y"]],
  C: [[-0.6, null, "25 JUNE 1975", 110, "w"], [3.1, null, "EMERGENCY", 80, "r"], [4.8, null, "BLAME KIS PAR?", 80, "y"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"], [1.3, null, "EMERGENCY KISNE LAGAYI?", 60, "w"]],
};
function init(o) { TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const IND = "#D9822B", INK = () => K.S.chipInk || "#fff";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "IT", w: 900, al, ls: -.03, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col) => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al: "center", ls: .03, a: eo(p) }); };
// tick / cross marks drawn as strokes (no font glyph dependency)
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
// correction: wrong value struck out, right value lands below
function fix(label, wrong, right, cy, t, t0, t1, t2, p, sz = 110) {
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  lab(label, 540, cy - 150, 40, 1);
  const w1 = tw(wrong, sz, 900, "IT", -.03);
  num(wrong, 540, cy, sz, COL.r, P(t, t0, .3)); strike(540 - w1 / 2, cy - sz * .34, w1, P(t, t1, .35), COL.r, 12);
  mark(false, 540 + w1 / 2 + 70, cy - sz * .35, 80, P(t, t1, .3));
  const w2 = tw(right, sz, 900, "IT", -.03);
  num(right, 540, cy + sz * 1.25, sz, COL.g, P(t, t2, .3)); mark(true, 540 + w2 / 2 + 70, cy + sz * .9, 80, P(t, t2 + .1, .3));
  x.restore();
}
function counter(v, cx, cy, t, t0, d, p, col = COL.r, sz = 260, suf = "") { if (p <= 0) return; const k = eo(P(t, t0, d)); num(Math.round(v * k) + suf, cx, cy, sz, col, p); }
// date chips on a horizontal timeline
function dates(t, p, items, cy = 1160) {
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const X0 = 150, X1 = 930;
  x.fillStyle = "rgba(255,255,255,.35)"; x.fillRect(X0, cy - 2, (X1 - X0) * eo(p), 4);
  items.forEach(([s, ts, col], i) => { const q = P(t, ts, .35); if (q <= 0) return; const X = lerp(X0 + 60, X1 - 60, i / Math.max(1, items.length - 1));
    x.fillStyle = col; x.beginPath(); x.arc(X, cy, 16 * back(q), 0, 7); x.fill(); lab(s, X, cy + 64, 34, q); });
  x.restore();
}
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const mp = P(t, 2.5, .45);
      O(() => K.card(IMG.book, 540, 900, 380, pp(t, -.5) * (1 - mp), -.03));
      O(() => K.burst("55", 800, 1100, 130, P(t, 1.3, .3) * (1 - mp), COL.r, "#fff", 96));
      if (mp > 0) { const cam = camAt(t, [[2.5, 900, 700, .45, 1], [4.4, 870, 360, .9, 1.6]]); const pj = K.map(cam, { "356": IND }, eo(mp)); K.pin(pj(pt("delhi")), "DELHI", P(t, 4.3, .35), COL.r, 1); }
      O(() => K.flagX("IN", 850, 1150, 140, P(t, 2.9, .4)));
      O(() => K.stamp("EMERGENCY 1975", 540, 1180, P(t, 4.4, .35), -.04, 58));
    }
    if (V === "B") {
      O(() => fix("GUJARAT KI CAPITAL", "AHMEDABAD", "GANDHINAGAR", 800, t, -.5, 1.1, 1.3, pp(t, -.6, .3) * out(t, 2.4), 96));
      O(() => fix("RSS KI STHAPNA", "1921", "1925", 800, t, 2.4, 3.0, 3.3, P(t, 2.4, .3) * out(t, 4.6), 150));
      O(() => K.card(IMG.book, 540, 960, 340, P(t, 4.7, .4), .03));
      O(() => K.stamp("~55 ERRORS", 780, 1170, P(t, 6.0, .35), -.06, 56));
    }
    if (V === "C") {
      const s2 = P(t, 4.8, .4);
      O(() => K.card(IMG.procl, 540, 860, 760, pp(t, -.5) * (1 - s2), -.02));
      O(() => K.stamp("EMERGENCY", 540, 1060, P(t, 3.4, .3) * (1 - s2), -.05, 80));
      O(() => K.card(IMG.sanjay, 330, 920, 330, s2, -.05));
      O(() => K.card(IMG.indira, 760, 910, 360, P(t, 5.3, .4), .04));
      O(() => { const p = P(t, 6.3, .3); if (p > 0) K.big("?", 545, 940, 220 * (1 + Math.sin(t * 6) * .06), COL.y, p, .08); });
    }
    if (V === "D") {
      O(() => { const p = P(t, -.6, .3) * out(t, 3.0); if (p > 0) K.big("?", 540, 920, 260 * (1 + Math.sin(t * 6) * .06), COL.y, p, .08); });
      O(() => K.quiz(540, 1000, P(t, 3.0, .35), t, t > 5.0 && t < 6.0 ? 0 : t >= 6.0 && t < 7.2 ? 1 : t >= 7.2 ? Math.floor(t * 6) % 3 : -1, 3.0, [["A", "SANJAY GANDHI"], ["B", "INDIRA SARKAR"], ["C", "CABINET"]]));
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const s2 = P(t, B(3.3), .45);
    O(() => K.card(IMG.sonia, lerp(540, 320, eo(s2)), 900, lerp(400, 330, eo(s2)), pp(t, B(1.6)), -.03));
    O(() => K.card(IMG.book, 760, 900, 340, s2, .04));
    O(() => K.icon("doc", 540, 1120, 110 * back(P(t, B(5.6), .35)), COL.y, -.05));
    O(() => K.tag("BADE AKHBAAR", 540, 1190, P(t, B(6.2), .35)));
  }
  if (n === "b2") {
    const c = P(t, B(14.3), .4);
    O(() => K.card(IMG.book, 540, 900, 380, pp(t, B(7.9)) * (1 - c), -.03));
    O(() => K.stamp("FACTUAL ERRORS", 540, 1150, P(t, B(11.6), .35) * (1 - c), -.04, 60));
    O(() => { counter(55, 540, 1010, t, B(15.2), 1.4, c, COL.r, 300); lab("GALTIYAN · INDIA TODAY", 540, 1090, 40, P(t, B(15.6), .3)); });
    O(() => { const p = P(t, B(17.1), .35); K.tag("1 · ELEMENTARY", 330, 1210, p); K.tag("2 · SERIOUS", 760, 1210, P(t, B(17.5), .35)); });
  }
  if (n === "b3") {
    const m1 = pp(t, B(19.9), .4) * out(t, B(25.3)), m2 = P(t, B(25.2), .4) * out(t, B(30.7));
    if (m1 > 0) { const cam = camAt(t, [[B(20.4), 900, 700, .45, 1], [B(21.6), 560, 720, 1.5, 1.3]]); const pj = K.map(cam, { "356": IND }, eo(m1));
      K.pin(pj(pt("ahmedabad")), "AHMEDABAD", P(t, B(20.9), .35), COL.r, -1); K.pin(pj(pt("gandhinagar")), "GANDHINAGAR", P(t, B(24.1), .35), COL.g, 1);
      O(() => mark(false, 300, 1170, 110, P(t, B(22.1), .3) * out(t, B(25.3)))); O(() => K.tag("CAPITAL: GANDHINAGAR", 640, 1180, P(t, B(24.3), .35) * out(t, B(25.3))));
      O(() => K.flagX("IN", 880, 760, 120, P(t, B(20.6), .4) * out(t, B(25.3)))); }
    if (m2 > 0) { const cam = { x: 1006, y: 875, z: .7 }; const pj = K.map(cam, { "356": IND }, eo(m2) * .5); K.pin(pj(pt("nagpur")), "NAGPUR", P(t, B(28.6), .35) * m2, COL.g, 1);
      O(() => fix("RSS KI STHAPNA", "1921", "1925", 800, t, B(25.9), B(27.6), B(28.0), m2, 150)); }
    O(() => fix("AHMED PATEL · NIDHAN", "2022", "NOV 2020", 800, t, B(33.6), B(35.2), B(36.0), P(t, B(30.7), .4), 140));
    O(() => K.tag("POLITICAL SECRETARY", 540, 640, P(t, B(31.0), .35) * out(t, B(33.4))));
  }
  if (n === "b4") {
    const s2 = P(t, B(41.7), .4);
    O(() => { const p = pp(t, B(38.3)) * (1 - s2); if (p > 0) { K.big("TYPO", 540, 900, 180, COL.w, p, -.04); K.icon("doc", 540, 1120, 140 * back(p), COL.y, .05); } });
    O(() => K.stamp("EMERGENCY", 540, 960, P(t, B(44.8), .35), -.05, 110));
    O(() => K.icon("scale", 540, 840, 180 * back(s2) * out(t, B(44.9)), COL.y, 0));
  }
  if (n === "b5") {
    const s2 = P(t, B(53.5), .4);
    O(() => K.card(IMG.book, lerp(540, 300, eo(s2)), 900, lerp(380, 300, eo(s2)), pp(t, B(46.6)), -.03));
    O(() => K.stamp("\"GALAT THI\"", 540, 1180, P(t, B(49.4), .35) * (1 - s2), -.04, 64, "#1FA34A"));
    O(() => K.bubble("CRITICS:\nBLAME SANJAY PAR", 720, 1160, 520, 160, P(t, B(54.6), .35), 640, 1060, 42));
    O(() => K.card(IMG.sanjay, 770, 860, 290, P(t, B(55.6), .4), .05));
  }
  if (n === "b6") {
    O(() => K.card(IMG.sanjay, 540, 880, 380, pp(t, B(57.2)), -.03));
    O(() => K.tag("SAWAAL JAYAZ", 540, 1160, P(t, B(59.5), .35) * out(t, B(60.1))));
    O(() => K.stamp("JABRAN NASBANDI", 540, 1180, P(t, B(60.2), .35), -.04, 56));
    O(() => K.tag("KAALA SACH", 800, 700, P(t, B(62.7), .35)));
  }
  if (n === "b7") {
    const m = P(t, B(71.2), .5) * out(t, B(80.1));
    O(() => K.card(IMG.hc, 540, 790, 600, pp(t, B(66.0)) * (1 - P(t, B(71.1), .4)), -.03));
    O(() => K.card(IMG.void, 540, 1060, 660, P(t, B(69.4), .4) * (1 - P(t, B(71.1), .4)), .02));
    O(() => { const p = P(t, B(64.9), .35) * out(t, B(66.2)); num("12 JUNE 1975", 540, 900, 110, COL.y, p); });
    if (m > 0) { const cam = { x: 1040, y: 430, z: .85 }; const pj = K.map(cam, { "356": IND }, eo(m) * .9); const a = pj(pt("allahabad")), d = pj(pt("delhi"));
      K.pin(a, "ALLAHABAD", P(t, B(71.4), .35), COL.y, 1); K.arc(a, d, P(t, B(72.0), 1.2), COL.r); K.pin(d, "DELHI", P(t, B(73.0), .35), COL.r, -1);
      O(() => K.card(IMG.procl, 540, 950, 720, P(t, B(74.6), .4), -.02));
      O(() => K.stamp("EMERGENCY", 540, 1070, P(t, B(76.1), .3), -.05, 70)); }
    O(() => dates(t, P(t, B(71.2), .4) * out(t, B(80.1)), [["12 JUNE", B(71.3), COL.y], ["25 JUNE RAAT", B(72.3), COL.r], ["CABINET: 26 SUBAH", B(78.4), COL.g]], 1170));
    if (V === "D") O(() => K.stamp("ANSWER: B · PM KI SALAH", 540, 660, P(t, B(73.5), .35) * out(t, B(77.6)), -.03, 44, "#1FA34A"));
  }
  if (n === "b8") {
    const s2 = P(t, B(88.3), .4);
    O(() => K.card(IMG.jailed, 540, 880, 560, pp(t, B(80.3)) * (1 - P(t, B(83.8), .4)), -.03));
    O(() => { const p = P(t, B(83.9), .4) * (1 - s2); counter(1, 540, 960, t, B(84.0), .6, p, COL.r, 260, " LAKH+"); lab("LOG DETAIN · TRIAL KE BINA", 540, 1040, 40, p); });
    O(() => K.icon("lock", 540, 1170, 140 * back(P(t, B(84.5), .35)) * (1 - s2), COL.y, 0));
    O(() => { if (s2 > 0) { K.icon("scale", 330, 920, 200 * back(s2), COL.y, 0); K.tag("CONSTITUTIONAL AUTHORITY", 540, 1120, s2); num("PM", 760, 960, 200, COL.w, P(t, B(90.0), .35)); } });
  }
  if (n === "b9") {
    const s2 = P(t, B(97.0), .4), s3 = P(t, B(102.5), .4);
    O(() => K.card(IMG.sanjay, 540, 860, 340, pp(t, B(91.7)) * (1 - s2), -.03));
    O(() => { const p = P(t, B(93.2), .35) * (1 - s2); num("1980", 820, 720, 110, COL.y, p); });
    O(() => K.tag("JAWAB DENE KE LIYE NAHI", 540, 1170, P(t, B(94.9), .35) * (1 - s2)));
    O(() => K.card(IMG.sanjay, lerp(540, 300, eo(s3)), 900, 300, s2, -.04));
    O(() => K.icon("scale", 760, 880, 200 * back(P(t, B(99.7), .35)) * (1 - s3), COL.y, 0));
    O(() => K.card(IMG.indira, 760, 880, 360, s3, .04));
    O(() => K.stamp("ZIMMEDARI", 760, 1170, P(t, B(103.2), .3), -.05, 64));
    if (V === "D") O(() => K.stamp("QUIZ ANSWER: B", 300, 1170, P(t, B(103.6), .35), .04, 44, "#1FA34A"));
  }
  if (n === "b10") {
    const s2 = P(t, B(107.7), .4);
    O(() => { const p = pp(t, B(104.9)) * (1 - s2); if (p > 0) { num("DATE ERROR", 540, 900, 110, COL.r, p); mark(true, 540, 1060, 120, P(t, B(106.0), .3) * (1 - s2)); lab("MAAF", 540, 1180, 56, P(t, B(106.0), .3) * (1 - s2)); } });
    O(() => { if (s2 > 0) { K.icon("doc", 540, 880, 220 * back(s2), COL.w, .04); strike(380, 880, 320, P(t, B(108.6), .4), COL.r, 16); } });
    O(() => K.stamp("SAWAAL UTHENGE", 540, 1140, P(t, B(109.7), .35), -.04, 64));
    O(() => K.tag("SAHI WAJAH SE", 540, 1250, P(t, B(110.9), .35)));
  }
  if (n === "b11") {
    const s2 = P(t, B(118.3), .4);
    O(() => { const p = pp(t, B(115.4)) * (1 - s2); if (p > 0) { T("HEADLINE", 540, 880, 90, COL.gr, { f: "IT", w: 900, al: "center", ls: -.03, a: eo(p) }); strike(330, 850, 420, P(t, B(116.0), .35), COL.r, 12); num("PRIMARY SOURCE", 540, 1030, 96, COL.g, P(t, B(116.8), .35) * (1 - s2)); } });
    O(() => { if (s2 > 0) { K.icon("doc", 330, 920, 220 * back(s2), COL.g, -.04); lab("ANNUAL REPORT", 330, 1090, 44, s2); K.icon("chart", 760, 920, 200 * back(P(t, B(119.7), .35)), COL.r, .05); lab("PROMOTER KI KAHANI", 760, 1090, 40, P(t, B(119.7), .35)); mark(false, 760, 1180, 90, P(t, B(120.3), .3)); mark(true, 330, 1180, 90, P(t, B(118.9), .3)); } });
  }
  if (n === "b12") {
    const f = P(t, B(125.3), .4);
    O(() => K.poll(540, 960, pp(t, B(121.7)) * (1 - f), t, B(122.8), "KISPAR BHAROSA?", [["MEMOIR", COL.y, -180], ["RECORD", COL.g, 180]]));
    O(() => K.follow(540, 860, f, t));
    O(() => K.flagX("IN", 540, 1080, 190, P(t, B(127.0), .4)));
  }
  K.compose(t, sec);
  for (const f of OV) f();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 12, hookLabel: "MEMOIR VS RECORD" };
