// ===== Reel 7 · GTA 6 nostalgia → India's digital + cash story · shared scenes (Swiss-motion grid) =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [];
const B = v => bs + v;
const O = f => OV.push(f);
const BEATS = [["b1", 0, 8.1, "NOSTALGIA"], ["b2", 8.1, 11.5, "10 MINUTE"], ["b3", 11.5, 16.0, "INTERNET CAFE"], ["b4", 16.0, 19.19, "LAKSHADWEEP"], ["b5", 19.19, 25.42, "DATA"], ["b6", 25.42, 32.82, "UPI"], ["b7", 32.82, 38.89, "THE TWIST"], ["b8", 38.89, 43.38, "BIGGER PIE"], ["b9", 43.38, 46.88, "CHEAT CODE"], ["b10", 46.88, 999, "SHARE"]];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: tl.bs + a, b: i === BEATS.length - 1 ? tl.duration : tl.bs + b, idx: i + 1, label: lab }));
  return s;
}
const HEADS = {
  b1: [[0.0, null, "FINALLY", 44, "gr"], [0.2, null, "GTA 6 AA GAYA", 100, "w"], [3.3, null, "DILLI · NEHRU PLACE", 56, "y"]],
  b2: [[8.1, null, "AUR AAJ?", 44, "gr"], [9.7, null, "10 MINUTE", 120, "y"]],
  b3: [[11.5, null, "BACHPAN", 44, "gr"], [13.2, null, "INTERNET CAFE", 90, "w"]],
  b4: [[16.0, null, "LAKSHADWEEP", 96, "w"], [17.1, null, "SAMUNDAR KE NEECHE FIBRE", 44, "y"]],
  b5: [[19.19, null, "1 GB DATA", 44, "gr"], [19.4, null, "2014 → AAJ", 100, "w"]],
  b6: [[25.42, null, "AUR CASH?", 44, "gr"], [26.8, null, "UPI · NOVEMBER", 84, "g"]],
  b7: [[32.82, null, "TWIST", 120, "y"], [33.89, null, "CASH BHI RECORD HIGH", 60, "r"]],
  b8: [[38.89, null, "DIGITAL NE CASH KO", 44, "gr"], [39.1, null, "MAARA NAHI", 100, "r"], [41.39, null, "ECONOMY BADI HUI", 70, "g"]],
  b9: [[43.38, null, "INVESTOR KA", 44, "gr"], [44.48, null, "ASLI CHEAT CODE", 84, "y"]],
  b10: [[46.88, null, "SHARE KARO", 96, "w"], [48.38, null, "CAFE WALE DOSTON KO", 52, "gr"], [52.18, null, "FOLLOW", 110, "g"]],
};
const HOOKH = {
  A: [[-0.6, null, "GTA 6", 130, "w"], [0.8, null, "10 MIN MEIN GHAR", 66, "y"], [2.4, null, "INDIA KI MARKET STORY", 56, "g"]],
  B: [[-0.6, null, "1 GB DATA", 110, "w"], [1.4, null, "₹269 → ₹8", 96, "y"], [4.4, null, "KAHANI GTA SE", 60, "gr"]],
  C: [[-0.6, null, "NEHRU PLACE", 100, "w"], [1.9, null, "CAFE · CHEAT CODES", 58, "gr"], [5.0, null, "AB 10 MIN MEIN", 70, "y"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"], [1.0, null, "UPI KE BAAD CASH?", 66, "w"]],
};
function init(o) { TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const IND = "#D9822B", INK = () => K.S.chipInk || "#fff";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "IT", w: 900, al, ls: -.03, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col) => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al: "center", ls: .03, a: eo(p) }); };
// typed cheat-code input
function typed(s, cx, cy, t, t0, p, ok) {
  if (p <= 0) return; const n = Math.min(s.length, Math.floor(Math.max(0, t - t0) * 12)); const w = 620;
  x.save(); x.globalAlpha *= eo(p); K.st(() => { x.beginPath(); x.roundRect(cx - w / 2, cy - 60, w, 120, 18); }, "#101418", .8);
  T("> " + s.slice(0, n) + (Math.floor(t * 3) % 2 ? "_" : " "), cx - w / 2 + 34, cy + 20, 58, COL.g, { f: "IT", w: 800, ls: .06 });
  if (ok && n >= s.length) T("CHEAT ACTIVATED", cx, cy + 110, 36, COL.y, { f: "A", w: 400, al: "center", ls: .06, a: eo(P(t, t0 + s.length / 12, .3)) });
  x.restore();
}
// shrinking data-price bars
function dataBars(t, t1, t2, p, cy = 1200) {
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  const h1 = 390 * eo(P(t, t1, .7)), h2 = 390 * 8 / 269 * eo(P(t, t2, .5));
  K.st(() => { x.beginPath(); x.rect(250, cy - h1, 200, Math.max(1, h1)); }, COL.r, .8); K.st(() => { x.beginPath(); x.rect(630, cy - Math.max(6, h2), 200, Math.max(6, h2)); }, COL.g, .8);
  num("₹" + Math.round(269 * eo(P(t, t1, .9))), 350, cy - h1 - 26, 76, COL.r, P(t, t1, .3)); num("₹8", 730, cy - 70, 96, COL.g, P(t, t2, .3));
  lab("2014", 350, cy + 50, 40, 1); lab("AAJ", 730, cy + 50, 40, P(t, t2 - .3, .3)); x.restore();
}
// economy pie that grows: UPI + cash both inside
function pie(t, t0, p) {
  if (p <= 0) return; const g = 1 + .22 * eo(P(t, t0 + 2.4, 1.2)); const R0 = 230 * g * back(p);
  x.save(); K.st(() => { x.beginPath(); x.arc(540, 960, R0, 0, 7); }, "#2A2F38", .8);
  const a = eo(P(t, t0 + .4, .5)); K.st(() => { x.beginPath(); x.moveTo(540, 960); x.arc(540, 960, R0 * .92, -Math.PI / 2, -Math.PI / 2 + 4.2 * a); x.closePath(); }, COL.g, .6);
  K.st(() => { x.beginPath(); x.moveTo(540, 960); x.arc(540, 960, R0 * .92, -Math.PI / 2 + 4.2 * a, -Math.PI / 2 + 6.283 * a); x.closePath(); }, COL.y, .6);
  lab("DIGITAL", 640, 930, 52, P(t, t0 + .7, .3), "#111"); lab("CASH", 410, 905, 48, P(t, t0 + .9, .3), "#111"); x.restore();
}

function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const mp = P(t, 2.4, .45);
      O(() => K.card(IMG.gta6, 540, 940, 470, pp(t, -.5) * (1 - mp), -.03));
      O(() => K.burst("10\nMIN", 790, 1130, 120, P(t, .8, .3) * (1 - mp), COL.y, "#111", 54));
      if (mp > 0) K.map({ x: 1000, y: 1000, z: .5 }, { "356": IND }, eo(mp));
      O(() => K.flagX("IN", 830, 780, 150, P(t, 2.6, .4)));
      O(() => K.stamp("MARKET STORY", 540, 1180, P(t, 4.2, .35), -.04, 58, "#1FA34A"));
    }
    if (V === "B") {
      O(() => dataBars(t, -.4, 3.2, pp(t, -.6, .3) * out(t, 5.6)));
      O(() => K.stamp("−97%", 760, 760, P(t, 4.0, .35) * out(t, 5.6), -.06, 70));
      O(() => K.card(IMG.gta6, 540, 960, 440, P(t, 5.7, .4), .03));
    }
    if (V === "C") {
      const s2 = P(t, 1.9, .35), s3 = P(t, 5.0, .35);
      O(() => K.card(IMG.cds, 540 - s2 * 120, 900, 560, pp(t, -.5) * (1 - s3), -.03));
      O(() => K.card(IMG.cafe, 640, 1000, 460, s2 * (1 - s3), .04));
      O(() => typed("HESOYAM", 540, 1180, t, 3.1, P(t, 3.0, .3) * (1 - s3), false));
      O(() => { if (s3 > 0) { K.card(IMG.gta6, 540, 940, 430, s3, -.02); K.burst("10\nMIN", 800, 1120, 120, P(t, 6.1, .3), COL.y, "#111", 54); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, -.6, .3) * out(t, 2.4); if (p > 0) K.big("?", 540, 920, 260 * (1 + Math.sin(t * 6) * .06), COL.y, p, .08); });
      O(() => K.quiz(540, 1010, P(t, 2.4, .35), t, t > 4.6 ? Math.floor(t * 6) % 3 : -1, 2.4, [["A", "CASH BADHA"], ["B", "CASH GHATA"], ["C", "WAHI KA WAHI"]]));
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const s2 = P(t, B(3.2), .4), s3 = P(t, B(5.7), .4);
    O(() => K.card(IMG.gta6, 540 - s2 * 200, 900, 440, pp(t, B(0.2)) * out(t, B(6.0)), -.03));
    O(() => K.card(IMG.winter, 700, 930, 400, s2 * (1 - P(t, B(4.7), .4)), .04));
    O(() => K.card(IMG.cds, 700, 880, 520, P(t, B(4.7), .4) * (1 - s3), .03));
    O(() => { if (s3 > 0) K.card(IMG.classic, 540, 930, 700, s3, -.02); });
    O(() => K.tag("VICE CITY · SAN ANDREAS", 540, 1200, P(t, B(6.6), .35)));
  }
  if (n === "b2") {
    O(() => K.card(IMG.gta6, 330, 930, 380, pp(t, B(8.2)), -.04));
    O(() => { const p = P(t, B(9.6), .35); if (p <= 0) return; const left = Math.max(0, 10 - (t - B(9.6)) * 4.5); K.icon("bag", 800, 880, 200 * back(p), COL.y, .05);
      num("0" + Math.floor(left) + ":" + String(Math.floor((left % 1) * 60)).padStart(2, "0"), 790, 1110, 84, COL.g, p); lab("DELIVERED", 790, 1180, 40, P(t, B(10.8), .3)); });
  }
  if (n === "b3") {
    O(() => K.card(IMG.cafe, 540, 880, 640, pp(t, B(11.6)), -.02));
    O(() => K.stamp("GHAR PAR INTERNET: NAHI", 540, 1110, P(t, B(12.5), .35) * out(t, B(14.5)), -.03, 44));
    O(() => typed("HESOYAM", 540, 1120, t, B(14.7), P(t, B(14.5), .3), true));
  }
  if (n === "b4") {
    const cam = camAt(t, [[B(16.0), 980, 1250, .55, 1], [B(17.0), 680, 1640, 1.25, 1.4]]);
    const pj = K.map(cam, { "356": IND }, eo(P(t, B(15.8), .4)));
    const k = pj(pt("kochi")), l = pj(pt("kavaratti"));
    K.pin(k, "KOCHI", P(t, B(16.6), .35), COL.y, 1);
    const u = P(t, B(17.1), 1.4); if (u > 0) { x.save(); x.setLineDash([14, 10]); x.lineWidth = 8; x.strokeStyle = "#4FC3F7"; x.beginPath(); const e = eio(u); x.moveTo(k[0], k[1]); x.quadraticCurveTo((k[0] + l[0]) / 2, Math.max(k[1], l[1]) + 90, lerp(k[0], l[0], e), lerp(k[1], l[1], e) + Math.sin(e * Math.PI) * 50); x.stroke(); x.restore(); }
    K.pin(l, "LAKSHADWEEP", P(t, B(17.9), .35), COL.r, -1);
    O(() => K.card(IMG.island, 540, 760, 440, P(t, B(16.4), .4), -.03));
    O(() => K.flagX("IN", 880, 1150, 130, P(t, B(16.2), .4)));
  }
  if (n === "b5") {
    O(() => dataBars(t, B(19.6), B(23.35), pp(t, B(19.2), .3)));
    O(() => K.stamp("−97%", 760, 760, P(t, B(24.0), .35), -.06, 70, "#1FA34A"));
  }
  if (n === "b6") {
    const up = P(t, B(26.8), .4);
    O(() => { K.card(IMG.cash, lerp(540, 250, eo(up)), lerp(900, 800, eo(up)), lerp(520, 300, eo(up)), pp(t, B(25.5)), -.04); });
    O(() => { if (up > 0) { const k = eo(P(t, B(27.9), 1.4)); num((25 * k).toFixed(1) + " BN", 690, 880, 110, COL.g, P(t, B(27.9), .3)); lab("UPI TRANSACTIONS · NOV", 690, 950, 34, P(t, B(28.0), .3)); } });
    O(() => { const p = P(t, B(30.2), .35); if (p > 0) { K.burst("", 600, 1120, 150, p, COL.y, "#111", 10); num("82 CR", 600, 1120, 64, "#111", p); lab("ROZ", 600, 1170, 36, p, "#111"); } });
  }
  if (n === "b7") {
    O(() => K.card(IMG.cash, 330, 890, 380, pp(t, B(33.0)), -.04));
    O(() => K.tag("RECORD HIGH", 780, 760, P(t, B(34.99), .35)));
    O(() => { const p = P(t, B(36.59), .35); if (p > 0) { const k = eo(P(t, B(36.59), 1.2)); num("₹" + Math.round(40 * k) + " LAKH", 760, 900, 84, COL.y, p); lab("CRORE+ · CASH IN CIRCULATION", 760, 960, 30, p); } });
    O(() => K.icon("chart", 780, 1100, 150 * back(P(t, B(37.4), .35)), COL.g, 0));
    if (V === "D") O(() => K.stamp("ANSWER: A · BADHA!", 540, 1200, P(t, B(35.2), .35), -.03, 44, "#1FA34A"));
  }
  if (n === "b8") {
    O(() => pie(t, B(39.0), pp(t, B(38.95), .4)));
  }
  if (n === "b9") {
    K.chartLabel = "COMPOUNDING";
    O(() => typed("COMPOUNDING", 540, 760, t, B(45.9), P(t, B(43.5), .3), true));
    O(() => K.chart(540, 1030, 800, 300, eo(P(t, B(44.0), 2.4)), P(t, B(43.6), .4), t));
  }
  if (n === "b10") {
    const f = P(t, B(52.1), .4);
    O(() => { const p = pp(t, B(46.95)) * (1 - f); K.card(IMG.classic, 330, 860, 380, p, -.04); K.card(IMG.cafe, 760, 900, 360, pp(t, B(47.4)) * (1 - f), .05); });
    O(() => K.bubble("SHARE\nKARO!", 760, 1150, 300, 130, P(t, B(48.4), .35) * (1 - f), 680, 1020, 44));
    O(() => K.follow(540, 860, f, t));
    O(() => K.flagX("IN", 540, 1080, 190, P(t, B(53.9), .4)));
  }
  K.compose(t, sec);
  for (const f of OV) f();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 10, hookLabel: "NOSTALGIA" };
