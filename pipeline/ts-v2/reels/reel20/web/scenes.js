// ===== Reel 20 · 7 types of insurance + PMSBY bonus =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 6.4, "7 TYPES"], ["b2", 6.4, 15.1, "BASICS"], ["b3", 15.1, 22.7, "#1 TERM"], ["b4", 22.7, 32.2, "#2 HEALTH"], ["b5", 32.2, 44.9, "#3 LIFE"],
  ["b6", 44.9, 53.4, "#4 VEHICLE"], ["b7", 53.4, 61.7, "#5 TRAVEL"], ["b8", 61.7, 68.4, "#6 HOME"], ["b9", 68.4, 75.8, "#7 ACCIDENT"], ["b10", 75.8, 84.0, "RECAP"],
  ["b11", 84.0, 96.7, "BONUS"], ["b12", 96.7, 999, "NEXT"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "AGENT SE BACHO", 40, "gr"), h(0.1, null, "7 INSURANCE", 110, "y")],
  b2: [h(6.4, null, "PEHLE BASIC", 40, "gr"), h(6.5, null, "PREMIUM", 120, "w")],
  b3: [h(15.1, null, "NUMBER 1", 40, "gr"), h(15.2, null, "TERM", 130, "y")],
  b4: [h(22.7, null, "NUMBER 2", 40, "gr"), h(22.8, null, "HEALTH", 130, "y")],
  b5: [h(32.2, null, "NUMBER 3", 40, "gr"), h(32.3, null, "LIFE (ENDOWMENT)", 80, "y")],
  b6: [h(44.9, null, "NUMBER 4", 40, "gr"), h(45.0, null, "VEHICLE", 130, "y")],
  b7: [h(53.4, null, "NUMBER 5", 40, "gr"), h(53.5, null, "TRAVEL", 130, "y")],
  b8: [h(61.7, null, "NUMBER 6", 40, "gr"), h(61.8, null, "HOME", 130, "y")],
  b9: [h(68.4, null, "NUMBER 7", 40, "gr"), h(68.5, null, "ACCIDENT", 120, "y")],
  b10: [h(75.8, null, "YAAD RAKHO", 40, "gr"), h(75.9, null, "MUST-HAVE", 110, "w")],
  b11: [h(84.0, null, "BONUS · SARKARI", 40, "gr"), h(84.1, null, "PMSBY", 130, "g")],
  b12: [h(96.7, null, "COMMENT KARO", 40, "gr"), h(100.7, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "7 INSURANCE", 110, "w"]],
  B: [[-0.6, null, "₹20 = ₹2 LAKH", 100, "w"]],
  C: [[-0.6, null, "1 HOSPITAL BILL", 96, "w"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"]],
};
function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; Object.assign(HEADS, mkHeads()); HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const INK = () => K.S.chipInk || "#fff";
const IND = "#D9822B", RED = "#FF3B1F", GRN = "#39FF14", BLU = "#6EC1FF", SKIN = "#C9D6E3";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "HD", w: 900, al, ls: -.02, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col, al = "center") => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al, ls: .03, a: eo(p) }); };
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
const IC = [["person", SKIN], ["shield", GRN], ["ingot", "#E8B931"], ["car", BLU], ["plane", SKIN], ["house", "#FFB347"], ["fire", RED]];
const NAMES = ["TERM", "HEALTH", "LIFE", "VEHICLE", "TRAVEL", "HOME", "ACCIDENT"];
// big icon with a number badge
function hero(n, fill, cx, cy, s, p, no) { if (p <= 0) return; K.icon(n, cx, cy, s * eo(p), fill); if (no) K.burst(String(no), cx + s * .55, cy - s * .45, 54, p, COL.y, "#111", 54); }
function cross(cx, cy, s, p) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.fillStyle = RED; x.fillRect(cx - s / 2, cy - s / 6, s, s / 3); x.fillRect(cx - s / 6, cy - s / 2, s / 3, s); x.restore(); }
function ring(cx, cy, r, t, t0, s) { IC.forEach(([n, c], i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7; K.icon(n, cx + Math.cos(a) * r, cy + Math.sin(a) * r, s * eo(P(t, t0 + i * .18, .3)), c); }); }
function bar(cx, base, w, hgt, p, col, l1, l2) { if (p <= 0) return; const hh = hgt * e3(p); K.st(() => { x.beginPath(); x.roundRect(cx - w / 2, base - hh, w, hh, 10); }, col, .8); lab(l1, cx, base - hh - 24, 38, p, col); lab(l2, cx, base + 50, 34, p); }
function rowCheck(i, ic, c, label, sub, t, t0) { const y = 780 + i * 170, p = P(t, t0, .35); if (p <= 0) return; K.icon(ic, 240, y, 110 * eo(p), c); lab(label, 340, y - 4, 50, p, COL.y, "left"); lab(sub, 340, y + 46, 34, p, INK(), "left"); mark(true, 900, y, 80, P(t, t0 + .3, .3)); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 1.9, .35);
      O(() => { const p = pp(t, -.2) * (1 - s2); if (p > 0) { x.save(); x.globalAlpha *= p; ring(540, 940, 250, t, -.1, 120); num("7", 540, 1000, 200, COL.y, p); x.restore(); } });
      O(() => { if (s2 > 0) { K.icon("person", 540, 900, 200 * eo(s2), SKIN); K.tag("SIRF 1 PATA HAI", 540, 1120, P(t, 2.6, .3)); } });
    }
    if (V === "B") {
      const s2 = P(t, 2.9, .35);
      O(() => { const p = pp(t, -.2) * (1 - s2); if (p > 0) { num("₹20", 330, 1000, 180, COL.y, p); lab("SAAL KA", 330, 1070, 38, p); lab("=", 540, 990, 90, P(t, 1.0, .3) * (1 - s2), INK()); num("₹2 LAKH", 790, 1000, 120, GRN, P(t, 1.2, .3) * (1 - s2)); lab("COVER", 790, 1070, 38, P(t, 1.2, .3) * (1 - s2)); } });
      O(() => { if (s2 > 0) { K.flagX("IN", 540, 860, 220, s2); K.stamp("KITNO KO PATA?", 540, 1110, P(t, 3.6, .3), -.05, 70, RED); } });
    }
    if (V === "C") {
      const s3 = P(t, 3.4, .35);
      O(() => { const p = pp(t, -.2) * (1 - s3); if (p > 0) { K.icon("doc", 540, 900, 230 * eo(p), "#F3F3EF"); num("₹₹₹₹₹", 540, 1120, 100, RED, P(t, .5, .3) * (1 - s3)); K.stamp("SAVINGS KHATAM", 540, 1000, P(t, 1.5, .3) * (1 - s3), -.06, 66, RED); } });
      O(() => { if (s3 > 0) { K.icon("shield", 540, 900, 240 * eo(s3), GRN); K.tag("BACHNE KA TAREEKA", 540, 1120, P(t, 3.7, .3)); } });
    }
    if (V === "D") {
      O(() => { const p = pp(t, -.1) * out(t, 3.3); if (p > 0) { K.icon("gavel", 540, 920, 230 * eo(p), "#D9A86C"); } });
      O(() => K.quiz(540, 1000, P(t, 3.3, .35), t, t > 3.5 && t < 4.3 ? 0 : t >= 4.3 && t < 5.2 ? 1 : t >= 5.2 ? 2 : -1, 3.3, [["A", "HEALTH"], ["B", "TERM"], ["C", "3RD PARTY MOTOR"]]));
    }
  }
  if (n === "b1") {
    O(() => { const p = pp(t, B(0.0)); ring(540, 920, 250, t, B(3.4), 115); num("7", 540, 985, 190, COL.y, P(t, B(3.4), .35)); K.stamp("GALAT PLAN? NO!", 540, 1190, P(t, B(1.2), .3) * out(t, B(3.3)), -.05, 64, RED); lab("1 VIDEO · SAB TYPES", 540, 1200, 40, P(t, B(4.8), .3)); });
  }
  if (n === "b2") {
    O(() => { const p = pp(t, B(6.5)); K.icon("person", 230, 880, 160 * eo(p), SKIN); K.icon("build", 850, 880, 180 * eo(P(t, B(8.2), .35)), BLU); lab("COMPANY", 850, 1010, 38, P(t, B(8.3), .3));
      const a = P(t, B(9.0), 1.0); if (a > 0) { K.icon("rupee", lerp(330, 740, e3(a)), 840, 80, COL.y); }
      K.tag("PREMIUM · HAR SAAL", 540, 1090, P(t, B(10.4), .3) * out(t, B(11.6)));
      const b = P(t, B(12.1), .9); if (b > 0) { K.icon("fire", 540, 1110 - 0 * b, 90 * eo(b), RED); K.icon("rupee", lerp(740, 330, e3(P(t, B(13.0), 1.0))), 980, 90, GRN); K.tag("KHARCHA COMPANY KA", 540, 1190, P(t, B(13.5), .3)); } });
  }
  if (n === "b3") {
    O(() => { hero("person", SKIN, 540, 830, 190, pp(t, B(15.2)), 1); if (t > B(16.9)) { K.icon("person", 380, 1010, 110 * eo(P(t, B(18.0), .3)), "#9EB1C4"); K.icon("person", 540, 1010, 90 * eo(P(t, B(18.15), .3)), "#9EB1C4"); K.icon("person", 700, 1010, 110 * eo(P(t, B(18.3), .3)), "#9EB1C4"); }
      K.tag("FAMILY KO BADI RAKAM", 540, 1150, P(t, B(18.7), .3) * out(t, B(19.8))); K.stamp("MUST HAI", 540, 1160, P(t, B(20.2), .3), -.05, 80, GRN); });
  }
  if (n === "b4") {
    const s2 = P(t, B(28.6), .4);
    O(() => { const m = 1 - s2; if (m > 0) { K.icon("build", 540, 860, 220 * eo(pp(t, B(22.8))) * m, "#F3F3EF"); cross(540, 820, 70, pp(t, B(23.2)) * m); K.burst("2", 680, 720, 54, pp(t, B(22.8)) * m, COL.y, "#111", 54);
      K.tag("BIMAARI · ACCIDENT", 540, 1060, P(t, B(25.0), .3) * m); K.tag("HOSPITAL BILL = COVER", 540, 1160, P(t, B(26.6), .3) * m); } });
    O(() => { if (s2 > 0) { K.icon("doc", 540, 880, 200 * eo(s2), "#F3F3EF"); num("₹₹₹₹₹", 540, 1060, 100, RED, P(t, B(29.1), .3)); K.stamp("SAVINGS KHATAM", 540, 1170, P(t, B(30.6), .3), -.06, 64, RED); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(39.9), .4);
    O(() => { const m = 1 - s2; if (m > 0) { hero("shield", GRN, 400, 880, 170, pp(t, B(32.3)) * m, 3); lab("+", 540, 900, 90, P(t, B(37.9), .3) * m); K.icon("ingot", 690, 880, 150 * eo(P(t, B(38.9), .35)) * m, "#E8B931");
      K.tag("ENDOWMENT · MONEY BACK", 540, 1060, P(t, B(35.0), .3) * m); lab("INSURANCE + SAVING", 540, 1170, 44, P(t, B(37.9), .3) * m, COL.y); } });
    O(() => { if (s2 > 0) { bar(370, 1130, 180, 360, P(t, B(42.1), .6), GRN, "BADA", "TERM PLAN"); bar(710, 1130, 180, 110, P(t, B(41.3), .6), COL.y, "KAM", "ENDOWMENT"); K.burst("!", 860, 700, 60, P(t, B(43.4), .3), COL.y, "#111", 60); } });
  }
  if (n === "b6") {
    O(() => { hero("car", BLU, 540, 840, 230, pp(t, B(45.0)), 4); K.tag("BIKE HO YA CAR", 540, 1010, P(t, B(47.3), .3) * out(t, B(49.0)));
      K.tag("3RD PARTY = KANOON SE ZAROORI", 540, 1010, P(t, B(49.2), .3)); K.stamp("WARNA CHALLAN", 540, 1150, P(t, B(51.6), .3), -.05, 70, RED);
      if (V === "D") K.burst("C ✓", 860, 700, 90, P(t, B(50.8), .3), COL.y, "#111", 50); });
  }
  if (n === "b7") {
    O(() => { hero("plane", SKIN, 540, 830, 230, pp(t, B(53.5)), 5); const items = [["MEDICAL EMERGENCY", 56.5], ["FLIGHT CANCEL", 57.7], ["BAG GAYAB", 58.9]];
      items.forEach(([s, a], i) => K.tag(s, 540, 1000 + i * 90, P(t, B(a), .3))); });
  }
  if (n === "b8") {
    O(() => { hero("house", "#FFB347", 540, 840, 220, pp(t, B(61.8)), 6); [["AAG", 63.7], ["BAADH", 64.2], ["CHORI", 64.8]].forEach(([s, a], i) => K.tag(s, 260 + i * 280, 1050, P(t, B(a), .3)));
      K.icon("fire", 540, 870, 90 * eo(P(t, B(63.7), .3)) * out(t, B(65.5)), RED); lab("GHAR + SAAMAAN", 540, 1170, 44, P(t, B(65.5), .3), COL.y); });
  }
  if (n === "b9") {
    O(() => { hero("person", SKIN, 540, 830, 200, pp(t, B(68.5)), 7); K.icon("shield", 660, 900, 100 * eo(P(t, B(70.2), .35)), GRN); [["CHOT", 71.3], ["DISABILITY", 72.6], ["MAUT", 73.3]].forEach(([s, a], i) => K.tag(s, 230 + i * 310, 1050, P(t, B(a), .3)));
      lab("PAISON SE MADAD", 540, 1170, 44, P(t, B(74.2), .3), COL.y); });
  }
  if (n === "b10") {
    O(() => { rowCheck(0, "shield", GRN, "HEALTH", "SABKE PAAS", t, B(76.7)); rowCheck(1, "person", SKIN, "TERM", "HAR KAMAANE WAALA", t, B(78.8)); rowCheck(2, "car", BLU, "VEHICLE", "GAADI HAI TO", t, B(81.6)); });
  }
  if (n === "b11") {
    const s2 = P(t, B(93.8), .4);
    { const m = pp(t, B(84.0)) * (1 - s2); if (m > 0) { const cam = camAt(t, [[0, 1000, 950, .42, 1]]); K.map(cam, { "356": IND }, eo(m) * .55); } }
    O(() => { const m = 1 - s2; if (m > 0) { K.flagX("IN", 540, 760, 150, pp(t, B(84.3)) * m); num("₹20", 280, 960, 130, COL.y, P(t, B(87.7), .3) * m); lab("SAAL KA PREMIUM", 280, 1030, 34, P(t, B(88.0), .3) * m);
      num("₹2 LAKH", 760, 960, 92, GRN, P(t, B(91.0), .3) * m); lab("ACCIDENT COVER", 760, 1030, 34, P(t, B(92.0), .3) * m); K.tag("1 CHAI KE DAAM MEIN", 540, 1150, P(t, B(89.5), .3) * m); } });
    O(() => { if (s2 > 0) { num("18 – 70", 540, 960, 170, COL.y, s2); lab("SAAL", 540, 1030, 44, s2); K.tag("BAS BANK ACCOUNT", 540, 1150, P(t, B(95.2), .3)); } });
  }
  if (n === "b12") {
    const f2 = P(t, B(100.7), .4);
    O(() => { const p = pp(t, B(96.7)) * (1 - f2); if (p > 0) { x.save(); x.globalAlpha *= p; ring(540, 900, 230, t, B(96.8), 100); x.restore(); K.bubble("AAPKE PAAS\nKAUN SA?", 540, 900, 380, 190, P(t, B(97.4), .35), 640, 1020, 36); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(101.6), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 12, hookLabel: "7 INSURANCE" };
