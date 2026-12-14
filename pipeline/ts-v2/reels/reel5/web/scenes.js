// ===== Reel 5 · Reko Diq attack, Balochistan · shared scenes (Swiss-motion grid) — look comes from kitA/B/C/D =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [];
const B = v => bs + v;
const O = f => OV.push(f);
const BEATS = [["b1", 0, 6.1, "THE BLAME"], ["b2", 6.1, 15.2, "PROOF?"], ["b3", 15.2, 24.95, "REKO DIQ"], ["b4", 24.95, 35.6, "THE ATTACK"], ["b5", 35.6, 42.3, "THE 'PROOF'"], ["b6", 42.3, 47.2, "INDIA REPLIES"], ["b7", 47.2, 57.4, "THE PARADOX"], ["b8", 57.4, 62.95, "THE SILENCE"], ["b9", 62.95, 69.55, "THE PITCH"], ["b10", 69.55, 82.0, "THE MARKET"], ["b11", 82.0, 88.4, "5TH INSURGENCY"], ["b12", 88.4, 94.4, "THE LESSON"], ["b13", 94.4, 999, "FOLLOW"]];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: tl.bs + a, b: i === BEATS.length - 1 ? tl.duration : tl.bs + b, idx: i + 1, label: lab }));
  return s;
}
const HEADS = {
  b1: [[0.0, null, "BIG ATTACK IN", 46, "gr"], [0.2, null, "PAKISTAN", 120, "w"], [3.5, null, "BLAME → INDIA", 64, "r"]],
  b2: [[6.3, null, "INTERIOR MINISTER", 44, "gr"], [8.5, null, "\"WE HAVE PROOF\"", 84, "w"]],
  b3: [[15.3, null, "4 DEC · NIGHT", 46, "r"], [17.4, null, "REKO DIQ", 120, "w"]],
  b4: [[25.0, null, "BALOCHISTAN LIBERATION FRONT", 40, "gr"], [27.2, null, "CAMP ATTACKED", 96, "r"]],
  b5: [[35.9, null, "PAKISTAN'S PROOF:", 46, "gr"], [37.4, null, "INTERCEPTED CALLS", 80, "w"]],
  b6: [[42.5, null, "MEA · NEW DELHI", 46, "gr"], [43.6, null, "BASELESS", 120, "w"]],
  b7: [[47.3, null, "BALOCHISTAN", 46, "gr"], [48.7, null, "RICH LAND,", 92, "w"], [54.1, null, "POOR PEOPLE", 92, "r"]],
  b8: [[57.5, null, "SPEAK UP →", 46, "gr"], [58.7, null, "GONE.", 130, "r"]],
  b9: [[63.0, null, "FIELD MARSHAL ASIM MUNIR", 40, "gr"], [65.4, null, "WHITE HOUSE PITCH", 80, "w"]],
  b10: [[69.6, 72.4, "\"JUST POLITICS\"", 84, "gr", 72.1], [72.6, null, "THE MARKET", 46, "gr"], [72.8, null, "REPLIED", 120, "g"]],
  b11: [[82.2, null, "SINCE 1948", 46, "gr"], [84.6, null, "5TH INSURGENCY", 92, "r"]],
  b12: [[88.6, null, "LESSON FOR TRADERS", 46, "g"], [90.0, null, "GOLD BELOW", 92, "y"], [91.4, null, "FIRE ABOVE", 92, "r"]],
  b13: [[94.5, null, "NEXT GEOPOLITICAL RISK", 44, "gr"], [96.0, null, "YOUR PORTFOLIO?", 84, "w"], [97.9, null, "FOLLOW", 110, "g"]],
};
const HOOKH = {
  A: [[-0.6, null, "ONE OF THE WORLD'S LARGEST", 42, "gr"], [-0.5, null, "COPPER + GOLD", 110, "w"], [3.7, null, "LOCKED IN 1 NIGHT", 72, "r"]],
  B: [[-0.6, null, "15 MT COPPER", 100, "w"], [2.1, null, "26 MOZ GOLD", 100, "y"], [4.4, null, "STOPPED.", 120, "r"]],
  C: [[-0.6, null, "YOUR MONEY", 110, "w"], [0.9, null, "IN THIS MINE?", 72, "gr"], [2.5, null, "4 DEC · NIGHT", 72, "r"]],
  D: [[-0.6, null, "3-SECOND QUIZ", 96, "y"], [2.0, null, "MINE ATTACKED →", 46, "gr"], [3.8, null, "WHOSE STOCK FALLS?", 70, "w"]],
};
function init(o) { TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const seq = (t, t0) => IMG.seq[Math.floor(Math.max(0, t - t0) * 12) % IMG.seq.length];
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const PAK = "#3B5B8C", BAL = COL.r, IND = "#D9822B", COP = "#C8743A", GOLD = "#F2C14E";

function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const cam = camAt(t, [[0, 760, 1120, 1.0, 1], [2.6, 505, 1067, 1.9, 2.2]]);
      const pj = K.map(cam, { "586": PAK, BAL, balA: eo(P(t, .3, .6)) }, eo(P(t, -.4, .5)));
      const r = pj(pt("rekodiq"));
      K.pin(r, "REKO DIQ", P(t, 1.2, .4), COL.y);
      O(() => { K.ingot(300, 1130, 170, COP, "COPPER", P(t, 1.6, .4)); K.ingot(780, 1130, 170, GOLD, "GOLD", P(t, 2.0, .4)); });
      O(() => { const q = P(t, 4.6, .3); if (q > 0) { K.burst("", 540, 880, 170, q, COL.r, "#fff", 10); K.icon("lock", 540, 870, 210 * back(q), COL.y, -.06); } });
      O(() => K.stamp("LOCKED", 540, 1060, P(t, 4.9, .35), -.05));
    }
    if (V === "B") {
      O(() => { const q1 = P(t, -.5, .45), q2 = P(t, 2.1, .45); const k1 = eo(P(t, .1, 1.2)), k2 = eo(P(t, 2.1, 1.2));
        K.ingot(310, 930, 240, COP, Math.round(15 * k1) + " MT", q1, 54); K.ingot(770, 930, 240, GOLD, Math.round(26 * k2) + " MOZ", q2, 54); });
      O(() => { const p = P(t, 4.4, .35); if (p > 0) { K.footage(seq(t, 4.4), 540, 900, 520, p, -.03); } });
      O(() => K.stamp("STOPPED", 540, 1150, P(t, 5.5, .35), -.06));
    }
    if (V === "C") {
      K.mine(540, 1200, .95, t, { fire: P(t, 2.6, .8), a: 1 });
      O(() => { const p = P(t, -.5, .45); if (p > 0) { K.icon("wallet", lerp(1100, 820, eo(p)), 760, 170, COL.g, -.08); } });
      O(() => { const p = P(t, 2.5, .4); if (p > 0) K.icon("moon", 230, 760, 150 * back(p), "#FFF3D6", -.2); });
      O(() => K.burst("NEEND\nUDI!", 760, 980, 150, P(t, 4.0, .35), COL.y, "#111", 50));
    }
    if (V === "D") {
      O(() => { const c = Math.max(1, 3 - Math.floor(t / 1)); if (t < 3.2) { const q = 1 - (t % 1); K.big(String(c), 900, 520, 150 * (1 + q * .25), COL.y, 1, 0); } });
      O(() => K.quiz(540, 1000, P(t, 2.1, .35), t, t > 4.3 ? Math.floor(t * 6) % 3 : -1, 2.1));
      O(() => { const p = P(t, 4.6, .3); if (p > 0) K.big("?", 930, 860, 160, COL.r, p, .1); });
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const cam = camAt(t, [[B(0), 1000, 1050, .62, 1], [B(3.5), 1150, 1050, .5, 1.6]]);
    const pj = K.map(cam, { "586": PAK, "356": IND, BAL, balA: P(t, B(0.6), .5) * (.75 + .25 * Math.sin(t * 8)) }, eo(P(t, B(-.3), .5)));
    const b = pj(pt("balc")), i = pj(pt("islamabad")), d = pj(pt("delhi"));
    K.boom(b[0], b[1], P(t, B(0.9), .9));
    const u = P(t, B(3.8), 1.4); if (u > 0) K.arc(i, d, u, COL.y);
    O(() => K.bubble("INDIA NE\nKIYA!", i[0] + 40, i[1] - 150, 300, 150, P(t, B(4.4), .35), i[0], i[1] - 20, 44));
    O(() => { const p = P(t, B(4.9), .4); if (p > 0) { K.flagX("PK", 220, 1160, 150, p); K.flagX("IN", 860, 1160, 150, P(t, B(5.1), .4)); } });
  }
  if (n === "b2") {
    const go = P(t, B(13.8), .4);
    O(() => K.card(IMG.naqvi, 540 - go * 700, 920, 560, P(t, B(6.3), .45), -.03));
    O(() => K.bubble("SABOOT\nHAI!", 820, 730, 290, 150, P(t, B(8.6), .35) * out(t, B(10.2)), 700, 830, 46));
    O(() => { const p = P(t, B(10.3), .35) * (1 - go); if (p > 0) { K.icon("box", 820, 1060, 200 * back(p), "#8A5A33", .05); K.big("?", 820, 960, 150, COL.y, p, .1); } });
    O(() => K.stamp("PROOF: BAAD MEIN", 400, 1110, P(t, B(11.6), .35) * (1 - go), -.06, 44));
    O(() => K.stamp("PEHLE KAHANI →", 540, 940, P(t, B(13.9), .35), -.04, 56, COL.y));
  }
  if (n === "b3") {
    const cam = camAt(t, [[B(15.2), 820, 1050, .75, 1], [B(17.3), 560, 1080, 1.6, 2.0], [B(20.8), 560, 1080, 1.6, 1]]);
    const pj = K.map(cam, { "586": PAK, BAL, balA: P(t, B(15.6), .6) }, eo(P(t, B(15.2), .5)) * (1 - P(t, B(21.0), .5) * .75));
    const r = pj(pt("rekodiq"));
    K.pin(r, "REKO DIQ · CHAGAI", P(t, B(17.5), .4), COL.y, 1);
    O(() => K.stamp("4 DEC · NIGHT", 790, 720, P(t, B(15.3), .35) * out(t, B(19.2)), -.05, 46));
    O(() => K.card(IMG.miners, 700, 1150, 440, P(t, B(19.4), .4) * out(t, B(21.3)), .04));
    O(() => { const k1 = eo(P(t, B(21.4), 1.2)), k2 = eo(P(t, B(23.3), 1.2)); K.ingot(300, 960, 230, COP, Math.round(15 * k1) + " MT COPPER", P(t, B(21.4), .4), 44); K.ingot(780, 960, 230, GOLD, Math.round(26 * k2) + " MOZ GOLD", P(t, B(23.3), .4), 44); });
  }
  if (n === "b4") {
    const sw = P(t, B(28.1), .4), k8 = P(t, B(30.8), .4);
    O(() => K.card(IMG.gunmen, 540, 920, 580, P(t, B(25.0), .45) * (1 - sw), -.03));
    O(() => K.footage(seq(t, B(28.1)), 540, 920, 600, sw * out(t, B(30.7)), .02));
    O(() => K.stamp("HOSTAGES?", 760, 1120, P(t, B(29.0), .35) * out(t, B(30.7)), -.06));
    O(() => { if (k8 > 0) { K.big("8", 540, 760, 240, COL.r, k8, 0); K.big("KILLED", 540, 935, 84, "#fff", P(t, B(31.2), .35), 0); } });
    O(() => { const f = [["AU", 33.2, 260], ["ZA", 34.4, 600], ["ZA", 34.6, 820]]; f.forEach(([k, z, X]) => K.flagX(k, X, 1065, 150, P(t, B(z), .4))); });
    O(() => { if (t > B(33.3)) { T("1 AUSTRALIAN", 260, 1175, 36, COL.w, { f: "A", w: 400, al: "center", a: P(t, B(33.3), .3) }); T("2 SOUTH AFRICANS", 710, 1175, 36, COL.w, { f: "A", w: 400, al: "center", a: P(t, B(34.5), .3) }); } });
  }
  if (n === "b5") {
    O(() => K.card(IMG.naqvi, 540, 880, 520, P(t, B(35.7), .45), .03));
    O(() => K.wave(540, 1110, 760, 130, P(t, B(37.4), .4), t, COL.r));
    O(() => K.stamp("→ RAW ?", 300, 1110, P(t, B(39.6), .35) * out(t, B(40.7)), -.05, 50));
    O(() => K.burst("KUCH\nBHI!", 790, 1060, 160, P(t, B(40.8), .35), COL.y, "#111", 60));
  }
  if (n === "b6") {
    O(() => K.card(IMG.mea, 540, 880, 580, P(t, B(42.5), .45), -.02));
    O(() => K.flagX("IN", 200, 1150, 160, P(t, B(42.7), .4)));
    O(() => K.stamp("BASELESS", 690, 1130, P(t, B(43.6), .35) * out(t, B(44.9)), -.06, 56));
    O(() => { const p = P(t, B(45.0), .4); if (p > 0) { K.icon("house", 760, 1120, 190 * back(p), COL.y, .04); K.bubble("APNA GHAR\nDEKHO", 470, 1140, 320, 140, P(t, B(45.3), .35), 650, 1130, 42); } });
  }
  if (n === "b7") {
    const cam = { x: 900, y: 1040, z: .82 };
    const dim = P(t, B(54.1), .5);
    const pj = K.map(cam, { "586": PAK, BAL, balA: P(t, B(48.7), .5) }, eo(P(t, B(47.2), .5)) * (1 - dim * .8));
    const b = pj(pt("balc"));
    O(() => { const k = eo(P(t, B(50.7), 1.2)); if (k > 0) K.big(Math.round(44 * k) + "%", b[0], b[1] + 30, 140, COL.w, P(t, B(50.7), .3) * (1 - dim), -.05); });
    O(() => { const ic = [["ingot", GOLD, 52.2], ["ingot", COP, 52.6], ["fire", "#4FC3F7", 53.0]]; ic.forEach(([k, c, z], i) => K.icon(k, 760 + i * 100, 820 + (i % 2) * 40, 110 * back(P(t, B(z), .35)) * (1 - dim), c, 0)); });
    O(() => K.card(IMG.village, 360, 1080, 440, P(t, B(54.3), .45), -.04));
    O(() => { const k = eo(P(t, B(54.6), 1.2)); if (k > 0) { K.big(Math.round(71 * k) + "%", 800, 960, 150, COL.r, P(t, B(54.6), .3), .04); T("IN POVERTY", 800, 1080, 40, COL.w, { f: "A", w: 400, al: "center", a: P(t, B(55.6), .3) }); } });
  }
  if (n === "b8") {
    O(() => { K.card(IMG.protest, 320, 820, 420, P(t, B(57.5), .45), -.05); K.card(IMG.mother, 770, 850, 400, P(t, B(58.2), .45), .05); });
    O(() => K.stamp("GAAYAB", 540, 990, P(t, B(58.7), .35) * out(t, B(59.6)), -.05, 60));
    O(() => K.card(IMG.hrcp, 540, 1085, 620, P(t, B(59.4), .45), -.01));
  }
  if (n === "b9") {
    O(() => K.card(IMG.munir, 540, 860, 580, P(t, B(63.2), .45), .02));
    O(() => { K.flagX("PK", 190, 1110, 150, P(t, B(65.0), .4)); K.flagX("US", 890, 1110, 150, P(t, B(65.6), .4)); });
    O(() => { const p = P(t, B(67.3), .4); if (p > 0) { K.icon("box", 540, 1120, 130 * back(p), "#8A5A33", 0); K.stamp("BALOCHISTAN KE MINERALS", 540, 1035, P(t, B(67.8), .35), -.03, 38, COL.y); } });
  }
  if (n === "b10") {
    const pol = P(t, B(69.6), .4) * out(t, B(72.6));
    O(() => { if (pol > 0) { K.icon("build", 540, 930, 260 * back(pol), "#BFB9A8", 0); strike(360, 930, 360, P(t, B(72.1), .3), COL.r, 16); } });
    O(() => { const p = P(t, B(74.4), .45) * out(t, B(80.6)); if (p > 0) { K.card(IMG.barrick, 560, 770, 640, p, -.02); K.flagX("CA", 150, 690, 110, p); } });
    O(() => K.stamp("OPERATIONS SUSPENDED", 540, 900, P(t, B(75.6), .35) * out(t, B(76.6)), -.04, 46));
    O(() => K.fall(540, 1010, 820, 300, eo(P(t, B(76.7), 2.4)), P(t, B(76.7), .4), "KSE-100 · 7 DEC", "−1.12%"));
    O(() => { if (t > B(79.9)) ["OGDC ↓", "PPL ↓"].forEach((s, i) => K.tag(s, 360 + i * 360, 1215, P(t, B(80.0) + i * .2, .35))); });
    if (V === "D") O(() => K.stamp("ANSWER: C · DONO!", 540, 760, P(t, B(80.8), .35), -.04, 46, COL.g));
  }
  if (n === "b11") {
    O(() => K.card(IMG.archive, 540, 820, 500, P(t, B(82.1), .45) * out(t, B(84.4)), -.03));
    O(() => K.timeline(540, 1130, 860, P(t, B(82.3), .5), t, 0, ["1948", "1958", "1973", "2004", "TODAY"], [82.8, 83.5, 84.2, 84.8, 85.6].map(B)));
    O(() => K.burst("HAR BAAR\nBADI!", 800, 800, 150, P(t, B(86.0), .35), COL.r, "#fff", 46));
  }
  if (n === "b12") {
    O(() => { const p = P(t, B(88.5), .5); if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); K.st(() => { x.beginPath(); x.rect(80, 1110, 920, 75); }, "#3A2A1E", .6); x.restore(); });
    K.mine(540, 1110, .72, t, { fire: P(t, B(91.4), .8), a: eo(P(t, B(88.5), .5)), lit: false });
    O(() => [0, 1, 2].forEach(i => K.ingot(360 + i * 180, 1150, 70, GOLD, "", P(t, B(90.0) + i * .15, .35))));
    O(() => K.stamp("STOCK = NO TRUST", 540, 740, P(t, B(93.3), .35), -.05, 50));
  }
  if (n === "b13") {
    const f = P(t, B(97.8), .4);
    O(() => { const p = P(t, B(94.6), .4) * (1 - f); if (p > 0) { K.icon("chart", 540, 930, 240 * back(p), COL.g, 0); K.big("?", 700, 820, 140, COL.y, p, .1); } });
    O(() => K.follow(540, 900, f, t));
    O(() => K.bubble("COMMENT\nKARO!", 760, 1110, 330, 150, P(t, B(98.0), .4), 640, 990, 44));
    O(() => { const p = P(t, B(99.4), .4); if (p > 0) K.flagX("IN", 250, 1110, 160, p); });
  }
  K.compose(t, sec);
  for (const f of OV) f();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 13, hookLabel: "BREAKING" };
