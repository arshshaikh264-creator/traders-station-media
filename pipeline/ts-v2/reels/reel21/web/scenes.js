// ===== Reel 21 · The 1024-trader "Baltimore stockbroker" scam =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 10.8, "SETUP"], ["b2", 10.8, 23.5, "DIN 1"], ["b3", 23.5, 36.2, "HALVING"], ["b4", 36.2, 49.5, "THE ASK"], ["b5", 49.5, 56.6, "GAYAB"],
  ["b6", 56.6, 68.2, "TRUTH"], ["b7", 68.2, 79.1, "BACHO"], ["b8", 79.1, 999, "NEXT"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "TRADING SCAM", 40, "gr"), h(0.1, null, "SMART SCAM", 110, "y")],
  b2: [h(10.8, null, "DIN 1 · NIFTY", 40, "gr"), h(10.9, null, "512 vs 512", 110, "w")],
  b3: [h(23.5, null, "HAR DIN", 40, "gr"), h(23.6, null, "AADHE BLOCK", 104, "y")],
  b4: [h(36.2, null, "32 LOGON KE LIYE", 40, "gr"), h(36.3, null, "5/5 SAHI", 120, "w")],
  b5: [h(49.5, null, "DIN 6", 40, "gr"), h(49.6, null, "₹32 LAKH", 120, "g")],
  b6: [h(56.6, null, "SABSE KHATARNAK", 40, "gr"), h(56.7, null, "992 GAYAB", 110, "y")],
  b7: [h(68.2, null, "AGLI BAAR", 40, "gr"), h(68.3, null, "100% ACCURACY?", 84, "w")],
  b8: [h(79.1, null, "MARKET KE KHEL", 40, "gr"), h(79.8, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "₹32 LAKH?", 116, "w"]],
  B: [[-0.6, null, "5/5 SAHI", 120, "w"]],
  C: [[-0.6, null, "1024 NUMBERS", 100, "w"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"]],
};
function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; Object.assign(HEADS, mkHeads()); HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const INK = () => K.S.chipInk || "#fff";
const IND = "#D9822B", RED = "#FF3B1F", GRN = "#39FF14";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "HD", w: 900, al, ls: -.02, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col, al = "center") => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al, ls: .03, a: eo(p) }); };
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
// ---------- drawn props ----------
// phone with one chat message
function phone(cx, cy, s, p, msg, col, sub) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100);
  K.st(() => { x.beginPath(); x.roundRect(-110, -200, 220, 400, 34); }, "#1E2A36", .8);
  x.fillStyle = "#0E1621"; x.beginPath(); x.roundRect(-96, -170, 192, 340, 18); x.fill();
  x.fillStyle = "#2B3A4A"; x.beginPath(); x.roundRect(-30, -188, 60, 8, 4); x.fill();
  if (msg) { const ls = msg.split("\n"); x.fillStyle = col || "#2E7D5B"; x.beginPath(); x.roundRect(-84, -60 - ls.length * 22, 168, 40 + ls.length * 44, 16); x.fill();
    ls.forEach((l, i) => T(l, 0, -40 - ls.length * 22 + 36 + i * 44, 34, "#fff", { f: "A", w: 400, al: "center", ls: .02 })); }
  if (sub) T(sub, 0, 120, 26, "#8FA3B5", { f: "A", w: 400, al: "center", ls: .04 });
  x.restore();
}
// 32x32 grid of 1024 traders. day k (1..5) blocks those whose bit (k-1) is set. dayT[k] = time block starts.
function grid(cx, cy, sp, p, t, dayT, o = {}) {
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const r = sp * .36;
  for (let i = 0; i < 1024; i++) {
    const gx = i % 32, gy = (i / 32) | 0; let dead = 0, red = 0, when = -1;
    for (let k = 1; k <= 5; k++) { if ((i >> (k - 1)) & 1) { const tk = dayT[k]; if (tk != null && t >= tk) { when = tk; } break; } }
    let col = o.base || "#E8E8E2", a = 1;
    if (when >= 0) { const u = cl((t - when) / .5); if (o.keepDead) { col = RED; a = lerp(1, .35, u); } else { col = RED; a = lerp(1, .12, cl((t - when - .5) / .6)); } }
    else if (o.win && (i & 31) === 0) col = GRN;
    const intro = o.intro != null ? cl((t - o.intro - (gx + gy) * .012) / .25) : 1;
    x.globalAlpha = eo(p) * a * intro; x.fillStyle = col; x.beginPath(); x.arc(cx + (gx - 15.5) * sp, cy + (gy - 15.5) * sp, r * (o.win && (i & 31) === 0 ? 1.5 : 1), 0, 7); x.fill();
  }
  x.restore();
}
function people(cx, cy, n, cols, sp, s, p, col) { for (let i = 0; i < n; i++) { const q = cl(p * 1.6 - i / n * .6); if (q <= 0) continue; K.icon("person", cx + ((i % cols) - (cols - 1) / 2) * sp, cy + (((i / cols) | 0) - (Math.ceil(n / cols) - 1) / 2) * sp * 1.15, s * eo(q), col); } }
function checks(cx, cy, n, gap, t, t0, dt) { for (let i = 0; i < n; i++) mark(true, cx + (i - (n - 1) / 2) * gap, cy, 70, P(t, t0 + i * dt, .3)); }
function upArrow(cx, cy, s, p, col, down) { if (p <= 0) return; x.save(); x.translate(cx, cy); if (down) x.scale(1, -1); x.scale(eo(p), eo(p));
  K.st(() => { x.beginPath(); x.moveTo(0, -s * .5); x.lineTo(s * .4, 0); x.lineTo(s * .16, 0); x.lineTo(s * .16, s * .5); x.lineTo(-s * .16, s * .5); x.lineTo(-s * .16, 0); x.lineTo(-s * .4, 0); x.closePath(); }, col, .8); x.restore(); }
const PUNE = [647, 1190];
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s3 = P(t, 3.6, .35);
      O(() => { const p = pp(t, -.2) * (1 - s3); if (p > 0) { num("0", 330, 990, 240, COL.y, p); lab("MARKET KNOWLEDGE", 330, 1070, 36, p); num("0", 750, 990, 240, COL.y, P(t, 1.9, .3) * (1 - s3)); lab("TRADES", 750, 1070, 36, P(t, 1.9, .3) * (1 - s3)); } });
      O(() => { if (s3 > 0) { lab("6 DIN MEIN", 540, 840, 48, s3, COL.y); num("₹32 LAKH", 540, 1000, 140, GRN, P(t, 4.5, .35)); K.burst("KAISE?", 540, 1150, 110, P(t, 6.6, .3), COL.y, "#111", 50); } });
    }
    if (V === "B") {
      const s2 = P(t, 3.9, .35);
      O(() => { const p = pp(t, -.2) * (1 - s2); if (p > 0) { phone(540, 940, 120, p, "NIFTY UP\nKAL", "#2E7D5B", "TIP"); x.save(); x.globalAlpha *= 1 - s2; checks(540, 1170, 5, 150, t, .1, .55); x.restore(); } });
      O(() => { if (s2 > 0) { checks(540, 860, 5, 150, 99, 0, 0); K.stamp("SCAM", 540, 1060, P(t, 5.6, .3), -.06, 150, RED); } });
    }
    if (V === "C") {
      O(() => { const p = pp(t, -.2); grid(540, 900, 12, p, t, {}, { intro: 0 }); num("1024", 540, 1170, 120, COL.y, P(t, .4, .35) * out(t, 3.0)); if (t > 3.0) K.tag("+ 1 MATH TRICK", 540, 1170, P(t, 3.0, .3)); });
    }
    if (V === "D") {
      O(() => { const p = pp(t, -.2) * out(t, 5.2); if (p > 0) { grid(540, 880, 11, p, t, {}, { intro: 0 }); num("1024 ÷ 2 ÷ 2 ...", 540, 1150, 80, COL.y, P(t, 3.9, .3) * out(t, 5.2)); } });
      O(() => K.quiz(540, 1000, P(t, 5.2, .35), t, t > 7.6 && t < 8.4 ? 0 : t >= 8.4 && t < 9.5 ? 1 : t >= 9.5 ? 2 : -1, 5.2, [["A", "64"], ["B", "32"], ["C", "16"]]));
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(3.8), .4), s3 = P(t, B(7.1), .4);
    O(() => { const p = pp(t, B(0.0)) * (1 - s2); if (p > 0) { phone(540, 920, 110, p, "100% SURE\nCALL", "#2E7D5B", "VIP GROUP"); K.stamp("SMART SCAM", 540, 1170, P(t, B(1.3), .3) * (1 - s2), -.05, 76, RED); } });
    { const m = s2 * (1 - s3); if (m > 0) { const cam = camAt(t, [[0, 700, 1080, 1.1, 1]]); const pj = K.map(cam, { "356": IND }, eo(m)); K.pin(pj(PUNE), "PUNE", P(t, B(4.2), .35) * (1 - s3), COL.y, -1);
      O(() => { K.flagX("IN", 230, 740, 120, m); K.icon("person", 840, 900, 170 * eo(P(t, B(4.7), .35)) * (1 - s3), "#C9D6E3"); lab("AMAN", 840, 1030, 46, P(t, B(4.7), .3) * (1 - s3), COL.y);
        K.tag("CHART? NAHI AATA", 540, 1170, P(t, B(5.4), .3) * (1 - s3)); }); } }
    O(() => { if (s3 > 0) { grid(540, 880, 11, s3, t, {}, { intro: B(7.2) }); num("1024", 540, 1150, 110, COL.y, P(t, B(7.7), .35)); } });
  }
  if (n === "b2") {
    const s2 = P(t, B(19.0), .4);
    O(() => { const m = 1 - s2; if (m <= 0) return; const blk = P(t, B(17.2), .35);
      x.save(); x.globalAlpha *= 1 - .6 * blk; phone(760, 900, 80, P(t, B(13.5), .4) * m, "KAL NIFTY\nNEECHE", "#8A2A20", "512 LOG"); x.restore();
      phone(320, 900, 80, pp(t, B(10.8)) * m, "KAL NIFTY\nUPAR", "#2E7D5B", "512 LOG");
      upArrow(540, 1120, 120, P(t, B(15.9), .35) * m, GRN); lab("MARKET UP", 540, 1210, 40, P(t, B(16.0), .3) * m, GRN);
      mark(false, 760, 900, 160, blk * m); K.stamp("BLOCK", 760, 1080, P(t, B(18.3), .3) * m, -.06, 60, RED); });
    O(() => { if (s2 > 0) { K.icon("person", 540, 900, 230 * eo(s2), "#C9D6E3"); K.burst("EXPERT!", 760, 760, 110, P(t, B(21.9), .3), COL.y, "#111", 46); K.tag("512 KI NAZAR MEIN", 540, 1150, P(t, B(19.6), .3)); } });
  }
  if (n === "b3") {
    const dT = { 1: B(10.8) - 5, 2: B(28.2), 3: B(30.5), 4: B(32.6), 5: B(34.2) };
    const c = t < B(28.2) ? [1, 512] : t < B(30.5) ? [2, 256] : t < B(32.6) ? [3, 128] : t < B(34.2) ? [4, 64] : [5, 32];
    O(() => { const p = pp(t, B(23.5)); grid(540, 880, 11, p, t, dT, {});
      if (t < B(28.2)) { lab("256 UPAR", 320, 1130, 38, P(t, B(25.2), .3), GRN); lab("256 NEECHE", 760, 1130, 38, P(t, B(26.6), .3), RED); }
      else { const k = c[0]; const q = P(t, [0, 0, B(28.2), B(30.5), B(32.6), B(34.2)][k], .25); x.save(); x.translate(540, 1150); x.scale(1 + .25 * (1 - eo(q)), 1 + .25 * (1 - eo(q))); num("DIN " + k + " · " + c[1], 0, 0, 96, k === 5 ? GRN : COL.y, 1); x.restore(); }
      if (V === "D") K.burst("B ✓", 860, 700, 90, P(t, B(34.3), .3), COL.y, "#111", 50); });
  }
  if (n === "b4") {
    const s2 = P(t, B(44.5), .4);
    O(() => { const m = 1 - s2; if (m <= 0) return; people(540, 810, 32, 8, 90, 70, pp(t, B(36.2), .8) * m, "#C9D6E3"); x.save(); x.globalAlpha *= m; checks(540, 1075, 5, 150, t, B(37.9), .45); x.restore();
      const tp = P(t, B(41.4), .3) * m; if (tp > 0) { K.tag("TIPSTER", 540, 1180, tp * out(t, B(43.4))); if (t > B(43.4)) K.stamp("JAADUGAR!", 540, 1160, P(t, B(43.5), .3) * m, -.05, 70, COL.y); } });
    O(() => { if (s2 > 0) { phone(540, 900, 105, s2, t < B(47.4) ? "AGLI CALL\nCHAHIYE?" : "₹1 LAKH\nBHEJO", t < B(47.4) ? "#2E7D5B" : "#B8860B", "DIN 6"); num("₹1,00,000", 540, 1180, 96, COL.y, P(t, B(47.6), .3)); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(54.3), .4);
    O(() => { const m = 1 - s2; if (m > 0) { people(540, 790, 32, 8, 90, 70, m, "#C9D6E3"); lab("32 × ₹1 LAKH", 540, 1065, 52, pp(t, B(49.6)) * m, COL.y); num("= ₹32 LAKH", 540, 1185, 120, GRN, P(t, B(52.3), .35) * m); } });
    O(() => { if (s2 > 0) { const g = 1 - P(t, B(55.0), .6); x.save(); x.globalAlpha *= g; K.icon("person", 540, 900, 230, "#C9D6E3"); x.restore(); K.icon("bag", 540, 900, 160 * eo(s2) * g, "#B8860B");
      K.stamp("GAYAB", 540, 1120, P(t, B(55.3), .3), -.06, 130, RED); } });
  }
  if (n === "b6") {
    const s2 = P(t, B(65.2), .4);
    O(() => { const m = 1 - s2; if (m <= 0) return; const all = { 1: -99, 2: -99, 3: -99, 4: -99, 5: -99 };
      grid(540, 860, 11, pp(t, B(56.6)) * m, t, P(t, B(58.1), .1) > 0 ? all : {}, { keepDead: 1, win: P(t, B(58.1), .1) > 0 });
      if (t < B(60.7)) K.tag("32 KO DIKHA: 5/5", 540, 1150, P(t, B(58.3), .3) * m);
      else { num("992", 540, 1130, 130, RED, P(t, B(60.7), .35) * m); lab("GALAT CALL WAALE", 540, 1195, 38, P(t, B(61.5), .3) * m); } });
    O(() => { if (s2 > 0) { K.flagX("US", 540, 800, 260, s2); K.tag("BALTIMORE STOCKBROKER", 540, 960, P(t, B(66.0), .3)); K.stamp("SCAM", 540, 1090, P(t, B(67.7), .3), -.06, 110, RED); } });
  }
  if (n === "b7") {
    const s2 = P(t, B(72.8), .4), s3 = P(t, B(76.8), .4);
    O(() => { const m = 1 - s2; if (m > 0) { phone(540, 880, 100, pp(t, B(68.2)) * m, "100%\nACCURACY", "#2E7D5B", "TELEGRAM GROUP"); K.burst("?", 800, 740, 70, P(t, B(71.7), .3) * m, COL.y, "#111", 70); } });
    O(() => { const m = s2 * (1 - s3); if (m > 0) { grid(540, 860, 10, m, t, { 1: -99, 2: -99, 3: -99, 4: -99, 5: -99 }, { win: 1 }); K.tag("SIRF JEETNE WAALI CALLS", 540, 1150, P(t, B(74.4), .3) * (1 - s3)); } });
    O(() => { if (s3 > 0) { K.icon("shield", 540, 880, 230 * eo(s3), GRN); lab("SEBI", 540, 905, 54, P(t, B(76.9), .3), "#0A0A0A"); K.tag("REGISTRATION CHECK KARO", 540, 1130, P(t, B(77.6), .3)); } });
  }
  if (n === "b8") {
    const f2 = P(t, B(79.6), .4);
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(80.6), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 8, hookLabel: "1024 SCAM" };
