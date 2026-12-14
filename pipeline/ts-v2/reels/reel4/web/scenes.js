// ===== Reel 4 · Houthi strike on Riyadh · shared scenes (Swiss-motion grid) — look comes from kitA/B/C =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [];
const B = v => bs + v;
const O = f => OV.push(f);
const BEATS = [["b1", 0, 7.7, "THE WARNING"], ["b2", 7.7, 10.1, "13 INJURED"], ["b3", 10.1, 14.4, "THE PACT"], ["b4", 14.4, 21.6, "THE BUDGET"], ["b5", 21.6, 29.0, "THE STRIKES"], ["b6", 29.0, 32.3, "BIG QUESTION"], ["b7", 32.3, 39.7, "REAL STORY"], ["b8", 39.7, 47.9, "INDIA LINK"], ["b9", 47.9, 99, "FOLLOW"]];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: tl.bs + a, b: i === BEATS.length - 1 ? tl.duration : tl.bs + b, idx: i + 1, label: lab }));
  return s;
}
const HEADS = {
  b1: [[0.0, null, "THE WARNING,", 46, "r"], [0.2, null, "THEN THE STRIKE", 92, "w"]],
  b2: [[7.8, null, "13 INJURED", 120, "w"], [8.9, null, "1 INDIAN AMONG THEM", 44, "y"]],
  b3: [[10.2, null, "SAUDI · PAKISTAN · TURKEY", 44, "gr"], [10.4, null, "DEFENCE PACT", 110, "w"]],
  b4: [[14.5, null, "DEFENCE SPEND 2025", 44, "gr"], [14.7, null, "WORLD #8", 120, "w"]],
  b5: [[21.7, null, "TROOPS SENT.", 92, "w"], [23.25, null, "STILL 6+ STRIKES", 92, "r"]],
  b6: [[29.05, null, "THE BIG", 56, "gr"], [29.3, null, "QUESTION", 120, "w"]],
  b7: [[32.35, null, "FOR TRADERS", 46, "gr"], [33.35, null, "IT'S NOT THE TOWER", 84, "y"]],
  b8: [[39.75, null, "INDIA IMPORTS", 46, "gr"], [39.9, null, "85%+ OF ITS CRUDE", 84, "w"]],
  b9: [[48.05, null, "FOLLOW", 120, "w"], [48.3, null, "TRADERS STATION", 76, "g"]],
};
const HOOKH = {
  A: [[0.1, null, "WORLD'S #8", 110, "w"], [2.1, null, "DEFENCE BUDGET", 72, "gr"], [7.4, null, "1 TOWER: NOT SAVED", 72, "r"]],
  B: [[0.0, null, "WARNED.", 120, "w"], [1.8, null, "THEN HIT.", 120, "r"]],
  C: [[0.1, null, "1 MISSILE.", 116, "w"], [1.1, null, "1 TOWER.", 116, "w"], [2.7, null, "1 WARNING FOR INDIA", 56, "y"]],
};
function init(o) { TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const seq = (t, t0) => IMG.seq[Math.floor(Math.max(0, t - t0) * 15) % IMG.seq.length];
const pt = n => G.pts[n];
// camera keyframes [time, cx, cy, z] in map coords
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, a, b, d = .3) => cl((b - t) / d); // fade-out helper
const SAU = "#3F8A4C", YEM = "#B8432F", IND = "#D9822B";

function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const cam = camAt(t, [[0, 760, 1180, 1.15, 1], [3.2, 740, 1200, 1.2, 1.2]]);
      const pj = K.map(cam, { "682": SAU, "887": YEM }, eo(P(t, -.4, .5)));
      const r = pj(pt("riyadh")), s = pj(pt("sanaa"));
      K.pin(r, "RIYADH", P(t, .4, .4), COL.y);
      const sh = P(t, .6, .45), crack = P(t, 6.6, .3);
      O(() => { K.icon("shield", 820, 880, 200 * back(sh), crack > 0 ? "#6b6b66" : COL.g, -.05, 1 - P(t, 7.0, .4) * .6); if (crack > 0) K.burst("BOOM!", 820, 870, 110, crack, COL.r, "#fff", 54); });
      O(() => K.big("$83.2B", 300, 790, 120, COL.g, P(t, -.25, .5), -.06));
      O(() => K.bubble("EVACUATE\nKINGDOM TOWER!", 260, 1080, 330, 140, P(t, 3.1, .35), s[0] - 10, s[1] - 10, 36));
      const u = P(t, 5.0, 1.6); if (u > 0) K.arc(s, r, u, COL.r);
      O(() => K.footage(seq(t, 7.0), 760, 960, 330, P(t, 7.0, .4), .05));
      O(() => K.stamp("NOT SAVED", 760, 1180, P(t, 7.5, .35), -.06));
    }
    if (V === "B") {
      O(() => { const p = P(t, -.3, .4); K.footage(seq(t, 0), 540, 930, 420, p, -.02); K.target(540, 760, 150, p, t); });
      O(() => K.bubble("TARGET:\nKINGDOM TOWER", 820, 700, 300, 130, P(t, .5, .35), 700, 760, 34));
      const u = P(t, 1.8, .9); if (u > 0 && u < 1) O(() => K.rocket(lerp(140, 520, eio(u)), lerp(1250, 790, eio(u)), -0.9, 1));
      O(() => K.burst("HIT!", 560, 790, 150, P(t, 2.7, .35), COL.r, "#fff", 80));
      const q = P(t, 3.4, .5);
      O(() => { if (q > 0) { K.icon("shield", 280, 1090, 230 * back(q), COL.b, -.08); K.big("$83B", 280, 1110, 70, "#fff", q, 0); } });
      O(() => K.bubble("...", 470, 980, 140, 90, P(t, 6.1, .3), 360, 1030, 50));
    }
    if (V === "C") {
      K.skyline(540, 1230, t, { hit: 1.3 });
      const u = P(t, 0.1, 1.2); if (u < 1) K.arc([60, 650], [540, 905], u, COL.r);
      K.boom(540, 905, P(t, 1.3, .9));
      O(() => K.footage(seq(t, 1.6), 820, 860, 270, P(t, 1.6, .4) * out(t, 0, 2.8, .3) + 0, .06));
      const m = P(t, 2.8, .5);
      if (m > 0) { O(() => { K.flagX("IN", 300, 900, 200, m); K.icon("person", 760, 900, 220 * back(m), "#E9D9B0", .04); K.burst("WARNING!", 640, 1150, 130, P(t, 4.6, .35), COL.y, "#111", 44); }); }
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const cam = camAt(t, [[B(0), 720, 1230, 1.5, 1], [B(3.8), 720, 1230, 1.5, 1], [B(7.6), 740, 1150, 2.0, 1.2]]);
    const pj = K.map(cam, { "682": SAU, "887": YEM }, 1);
    const r = pj(pt("riyadh")), s = pj(pt("sanaa"));
    K.pin(s, "YEMEN · HOUTHIS", P(t, B(0.1), .4) * out(t, 0, B(6.4), .4), COL.r, -1);
    K.pin(r, "KINGDOM TOWER", P(t, B(1.6), .4), COL.y, -1);
    O(() => K.bubble("KHAALI KARO!", s[0] + 150, s[1] - 120, 300, 110, P(t, B(0.9), .35) * out(t, 0, B(4.4)), s[0] + 30, s[1] - 30, 40));
    O(() => K.stamp("9 DEC · 1:30 AM", 800, 690, P(t, B(3.9), .35), -.04));
    const u = P(t, B(4.6), 1.6); if (u > 0 && t < B(6.4)) K.arc(s, r, u, COL.r);
    K.boom(r[0], r[1], P(t, B(6.2), .9));
    O(() => K.footage(seq(t, B(6.5)), 720, 960, 300, P(t, B(6.5), .4), .05));
  }
  if (n === "b2") {
    O(() => { K.card(IMG.nie, 330, 930, 400, P(t, B(7.8), .4), -.06); K.card(IMG.bbc13, 750, 960, 380, P(t, B(8.3), .4), .05); });
    O(() => K.burst("13", 560, 1160, 95, P(t, B(7.9), .35), COL.r, "#fff", 80));
    O(() => { const p = P(t, B(8.9), .4); if (p > 0) K.flagX("IN", 150, 1110, 130, p); });
  }
  if (n === "b3") {
    O(() => K.card(IMG.pact, 540, 870, 640, P(t, B(10.2), .45), -.02));
    O(() => { const f = [["SA", 11.9], ["PK", 11.9], ["TR", 12.6]]; f.forEach(([k, z], i) => K.flagX(k, 270 + i * 270, 1160, 170, P(t, B(z) + i * .15, .4))); });
    O(() => K.burst("PACT?", 870, 700, 95, P(t, B(13.2), .35), COL.y, "#111", 46));
  }
  if (n === "b4") {
    const sw = P(t, B(19.6), .45);
    O(() => { K.card(IMG.gcc, 380, 920, 440, P(t, B(14.5), .45) * (1 - sw * .0), -.04); });
    O(() => { const k = eo(P(t, B(17.0), 1.4)); if (k > 0) K.big("$" + (83.2 * k).toFixed(1) + "B", 780, 700, 110, COL.g, P(t, B(17.0), .3), .05); });
    O(() => K.card(IMG.budget8, 740, 1010, 380, sw, .06));
    O(() => K.burst("#8", 900, 1190, 85, P(t, B(19.9), .35), COL.y, "#111", 76));
  }
  if (n === "b5") {
    const go = P(t, B(23.1), .4);
    O(() => { if (go < 1) { K.card(IMG.aljaz, 330 - go * 500, 930, 380, P(t, B(21.7), .4), -.05); K.card(IMG.hq9, 760 + go * 500, 960, 360, P(t, B(22.2), .4), .05); } });
    const sk = P(t, B(23.3), .5);
    if (sk > 0) K.skyline(540, 1230, t, { towers: 6, hits: [25.8, 26.3, 26.8, 27.35, 27.8, 28.3].map(z => B(z)), a: sk });
    O(() => { K.card(IMG.bbcaramco, 300, 830, 300, P(t, B(23.4), .4) * out(t, 0, B(25.6)), -.05); K.card(IMG.yahoo, 780, 830, 300, P(t, B(24.0), .4) * out(t, 0, B(25.6)), .05); });
    O(() => { const k = Math.min(6, Math.floor((t - B(25.8)) / .5) + 1); if (t > B(25.8)) K.big(k + (k >= 6 ? "+" : ""), 540, 820, 200, COL.r, P(t, B(25.8), .3), 0); });
  }
  if (n === "b6") {
    K.skyline(540, 1230, t, { fire: true, a: 1 });
    O(() => K.footage(seq(t, B(29.0)), 540, 900, 380, P(t, B(29.1), .45), -.03));
    O(() => K.burst("KAB TAK?", 800, 1140, 130, P(t, B(30.1), .35), COL.r, "#fff", 54));
    O(() => K.hourglass(250, 1100, 110, P(t, B(30.4), .4), t));
  }
  if (n === "b7") {
    const ch = P(t, B(34.8), .45);
    O(() => { const p = P(t, B(32.4), .4) * (1 - ch); if (p > 0) { K.footage(seq(t, B(32.4)), 540, 920, 340, p, -.03); strike(360, 930, 360, P(t, B(33.4), .3), COL.r, 14); } });
    O(() => { if (ch > 0) K.chart(540, 940, 860, 480, eo(P(t, B(35.0), 2.6)), ch, t); });
    O(() => K.burst("+3.5%\n1 DAY", 830, 760, 120, P(t, B(37.9), .35), COL.g, "#111", 48));
  }
  if (n === "b8") {
    const cam = camAt(t, [[B(39.7), 1150, 1080, .85, 1], [B(43.6), 1250, 1080, .85, 2.0]]);
    const pj = K.map(cam, { "356": IND, "682": SAU }, eo(P(t, B(39.7), .5)) * (1 - P(t, B(44.9), .4) * .7));
    const h = pj(pt("hormuz")), m = pj(pt("mumbai"));
    const u = P(t, B(40.6), 2.2); if (u > 0) K.route(h, m, u);
    O(() => { const k = eo(P(t, B(39.8), 1.4)); if (k > 0) K.big(Math.round(85 * k) + "%+", 300, 760, 150, COL.y, P(t, B(39.8), .3), -.05); });
    const C3 = [["PETROL", "pump", 44.95], ["RUPEE", "rupee", 45.7], ["PORTFOLIO", "chart", 46.6]];
    O(() => C3.forEach(([s, ic, z], i) => K.chip(s, ic, 220 + i * 320, 1120, P(t, B(z), .4), [COL.r, COL.y, COL.g][i])));
  }
  if (n === "b9") {
    O(() => K.follow(540, 820, P(t, B(48.2), .45), t));
    O(() => K.bubble("AGLA ASAR\nKIS SECTOR PE?", 560, 1040, 460, 170, P(t, B(51.75), .4), 420, 1130, 46));
    O(() => { if (t > B(53.0)) ["OMC", "AVIATION", "PAINTS"].forEach((s, i) => K.tag(s, 230 + i * 310, 1210, P(t, B(53.05) + i * .15, .35))); });
    O(() => { const p = P(t, B(54.25), .4); if (p > 0) { K.flagX("IN", 830, 700, 160, p); } });
  }
  K.compose(t, sec);
  for (const f of OV) f();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 9, hookLabel: "BREAKING" };
