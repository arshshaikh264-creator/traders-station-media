// ===== Reel 6 · TVS family dispute · shared scenes (Swiss-motion grid) — look comes from kitA/B/C/D =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [];
const B = v => bs + v;
const O = f => OV.push(f);
const BEATS = [["b1", 0, 7.2, "THE FIGHT"], ["b2", 7.2, 14.4, "4 KIRDAAR"], ["b3", 14.4, 25.36, "ODYSSEUS CONTRACT"], ["b4", 25.36, 38.27, "THE LOAN"], ["b5", 38.27, 44.69, "SKIN IN THE GAME"], ["b6", 44.69, 51.85, "THE MOU"], ["b7", 51.85, 62.59, "THE NOTICE"], ["b8", 62.59, 75.27, "TWO SIDES"], ["b9", 75.27, 87.13, "THE NUMBERS"], ["b10", 87.13, 97.11, "INVESTOR ANGLE"], ["b11", 97.11, 106.65, "ARISTOTLE"], ["b12", 106.65, 999, "YOUR VERDICT"]];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: tl.bs + a, b: i === BEATS.length - 1 ? tl.duration : tl.bs + b, idx: i + 1, label: lab }));
  return s;
}
const HEADS = {
  b1: [[0.0, null, "INDIA KA BADA GHARANA", 44, "gr"], [0.2, null, "TVS FAMILY", 120, "w"], [3.5, null, "SAB COURT MEIN", 70, "r"]],
  b2: [[7.3, null, "4 KIRDAAR", 110, "w"]],
  b3: [[14.5, null, "VENU KI SIDE", 44, "gr"], [15.7, 19.6, "2014 → 2024", 100, "w"], [19.8, null, "ODYSSEUS CONTRACT", 74, "y"]],
  b4: [[25.4, null, "ASLI KAHANI", 44, "gr"], [25.6, null, "PAISA", 130, "y"]],
  b5: [[38.3, null, "NASSIM TALEB", 44, "gr"], [39.4, null, "SKIN IN THE GAME", 82, "w"]],
  b6: [[44.75, null, "MARCH 2024", 44, "gr"], [45.4, null, "MOU SIGNED", 100, "w"]],
  b7: [[51.9, null, "16 NOVEMBER", 44, "r"], [53.25, null, "LEGAL NOTICE", 100, "w"]],
  b8: [[62.6, 70.2, "LAKSHMI KI SIDE", 44, "r"], [63.66, 70.2, "SIRF BRAND + ROLES", 68, "w"], [70.38, null, "DOOSRA SAWAAL", 44, "gr"], [71.55, null, "TOH SIGN KYUN?", 96, "y"]],
  b9: [[75.3, null, "AUR AAJ?", 44, "gr"], [76.27, 81.2, "TVS MOTOR", 100, "g"], [81.37, null, "SUNDARAM-CLAYTON", 72, "r"]],
  b10: [[87.2, null, "\"BAS FAMILY DRAMA\"", 66, "gr", 89.5], [89.73, null, "GOVERNANCE", 100, "y"], [89.9, null, "RISK", 130, "r"]],
  b11: [[97.2, 101.0, "ARISTOTLE", 44, "gr"], [98.53, 101.0, "TREAT EQUALS EQUALLY", 62, "w"], [101.22, null, "UNEQUAL RISK", 80, "r"], [102.3, null, "EQUAL SHARE?", 80, "y"]],
  b12: [[106.7, null, "AAP KISKE SAATH?", 76, "w"], [108.54, null, "FOLLOW", 110, "g"]],
};
const HOOKH = {
  A: [[-0.6, null, "INDIA KA TOP", 44, "gr"], [-0.5, null, "2-WHEELER GHARANA", 76, "w"], [3.3, null, "PITA vs BETI", 100, "r"]],
  B: [[-0.6, null, "EK BETA", 100, "w"], [1.1, null, "EK BETI", 100, "r"], [2.0, null, "HAZAARON CRORE", 72, "y"]],
  C: [[-0.6, null, "ODYSSEUS", 116, "w"], [1.4, null, "MAST SE BAANDHO", 64, "gr"], [4.9, null, "TVS FAMILY BHI?", 72, "y"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"], [1.4, null, "2024 · MOU", 64, "w"], [4.0, null, "2026 · NOTICE", 64, "r"]],
};
function init(o) { TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const IND = "#D9822B", SON = "#4F8EDB", DAU = COL.r;
// portrait card with name tag on its lower edge
function face(img, cx, cy, w, p, name, rot = 0, dim = 0) {
  if (p <= 0) return; K.card(img, cx, cy, w, p, rot); const h = w * img.height / img.width;
  if (dim > 0) { x.save(); x.globalAlpha *= dim * .6 * eo(p); x.fillStyle = "#000"; x.translate(cx, cy); x.rotate(rot * (2 - p)); x.fillRect(-w / 2, -h / 2, w, h); x.restore(); }
  if (name) K.tag(name, cx, cy + h / 2 + 4, P(p, .5, .5) || 0);
}
const pp = (t, a, d = .45) => P(t, a, d);
function docRow(t, y, years, t0s) { // agreement docs on a line
  const X0 = 170, X1 = 910; x.save(); x.fillStyle = K.S.lineCol || "#F3F3EF"; const e = eo(P(t, t0s[0] - .2, 1.2)); x.fillRect(X0, y + 110, (X1 - X0) * e, 6); x.restore();
  years.forEach((s, i) => { const X = lerp(X0, X1, i / (years.length - 1)), q = P(t, t0s[i], .35); if (q <= 0) return; K.icon("doc", X, y, 120 * back(q), "#F2E6C8", (i % 2 ? .06 : -.06)); T(s, X, y + 170, 40, K.S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02, a: eo(q) }); });
}
function rupee(n, cx, cy, sz, col, p) { if (p <= 0) return; T(n, cx, cy, sz, col, { f: "IT", w: 900, al: "center", ls: -.03, a: eo(p) }); }

function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const cam = camAt(t, [[0, 1060, 980, .52, 1], [2.4, 1080, 1420, 1.05, 2.2]]);
      const pj = K.map(cam, { "356": IND }, eo(P(t, -.6, .5)) * out(t, 3.4, .4));
      K.pin(pj(pt("chennai")), "TVS · CHENNAI", P(t, 1.0, .4) * out(t, 3.4), COL.y, -1);
      O(() => K.flagX("IN", 830, 760, 150, P(t, -.4, .4) * out(t, 3.4)));
      O(() => { face(IMG.venu, 290, 900, 330, pp(t, 3.4), "PITA", -.04); face(IMG.lakshmi, 790, 900, 330, pp(t, 4.3), "BETI", .04); });
      O(() => K.burst("VS", 540, 880, 110, P(t, 4.6, .3), COL.y, "#111", 70));
      O(() => K.stamp("COURT", 540, 1150, P(t, 5.4, .35), -.05, 64));
    }
    if (V === "B") {
      O(() => { face(IMG.sudarshan, 300, 900, 360, pp(t, -.5), "BETA", -.04); face(IMG.lakshmi, 780, 900, 360, pp(t, 1.1), "BETI", .04); });
      O(() => { const p = P(t, 2.0, .3); if (p > 0) { const k = eo(P(t, 2.0, 1.6)); K.burst("", 540, 1150, 150, p, COL.y, "#111", 10); rupee("₹₹₹", 540, 1180, 96, "#111", p); } });
      O(() => K.stamp("DEAL IS A DEAL?", 540, 760, P(t, 4.1, .35), -.04, 60));
    }
    if (V === "C") {
      const sw = P(t, 3.0, .35), lk = P(t, 4.9, .35);
      O(() => K.card(IMG.mast, 540 - sw * 160, 960, 460, pp(t, -.5) * out(t, 5.0), -.03));
      O(() => K.card(IMG.scream, 680, 980, 420, sw * out(t, 5.0), .05));
      O(() => K.burst("MAT\nKHOLNA!", 300, 1120, 130, P(t, 3.2, .3) * out(t, 4.9), COL.r, "#fff", 44));
      O(() => { if (lk > 0) { K.card(IMG.tvs, 540, 900, 640, lk, -.02); K.icon("lock", 540, 1100, 200 * back(lk), COL.y, -.06); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.4, .35) * out(t, 5.4); if (p > 0) { K.icon("doc", 300, 900, 190 * back(p), "#F2E6C8", -.06); T("MOU", 300, 1060, 52, K.S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02, a: eo(p) }); } });
      O(() => { const p = P(t, 4.0, .35) * out(t, 5.4); if (p > 0) { K.icon("gavel", 780, 900, 190 * back(p), COL.y, .06); T("NOTICE", 780, 1060, 52, K.S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02, a: eo(p) }); } });
      O(() => { const p = P(t, 2.6, .5) * out(t, 5.4); if (p > 0) K.big("→", 540, 920, 120, COL.w, p, 0); });
      O(() => { const p = P(t, -.6, .3) * out(t, 1.4); if (p > 0) K.big("?", 540, 900, 260 * (1 + Math.sin(t * 6) * .06), COL.y, p, .08); });
      O(() => K.quiz(540, 1010, P(t, 5.5, .35), t, t > 6.6 ? Math.floor(t * 6) % 3 : -1, 5.5, [["A", "HAAN, PAKKI"], ["B", "NAHI, TOOTI"], ["C", "COURT BATAAYEGA"]]));
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const cam = camAt(t, [[B(0), 1080, 1250, .8, 1], [B(3.5), 1090, 1450, 1.3, 1.6]]);
    const pj = K.map(cam, { "356": IND }, eo(P(t, B(-.3), .5)) * out(t, B(3.6), .5));
    K.pin(pj(pt("chennai")), "CHENNAI", P(t, B(.6), .4) * out(t, B(3.6)), COL.y, -1);
    O(() => { const ns = [["venu", 3.6], ["mallika", 4.1], ["sudarshan", 4.6], ["lakshmi", 5.1]]; ns.forEach(([k, z], i) => face(IMG[k], 180 + i * 240, 820, 210, pp(t, B(z)), "", (i % 2 ? .05 : -.05))); });
    O(() => { const p = P(t, B(5.6), .4); if (p > 0) { K.card(IMG.court, 540, 1080, 300, p, -.02); K.icon("gavel", 790, 1110, 150 * back(p), COL.y, .1); } });
  }
  if (n === "b2") {
    const cs = [["venu", 8.12, "PITA · VENU"], ["mallika", 9.75, "MAA · MALLIKA"], ["sudarshan", 11.55, "BETA · SUDARSHAN"], ["lakshmi", 13.25, "BETI · LAKSHMI"]];
    O(() => cs.forEach(([k, z, s], i) => face(IMG[k], i % 2 ? 780 : 300, i < 2 ? 730 : 1040, 240, pp(t, B(z - .1)), s, i % 2 ? .03 : -.03)));
  }
  if (n === "b3") {
    const sw = P(t, B(19.6), .4);
    O(() => { if (sw < 1) { x.save(); x.globalAlpha *= 1 - sw; docRow(t, 880, ["2014", "2017", "2020", "2022", "2024"], [15.7, 16.4, 17.0, 17.6, 18.2].map(B)); x.restore(); } });
    O(() => K.stamp("SAB BANT CHUKA", 540, 1180, P(t, B(18.6), .35) * out(t, B(19.6)), -.04, 50));
    O(() => K.card(IMG.mast, 540, 900, 440, sw, -.03));
    O(() => { const p = P(t, B(22.07), .35); if (p > 0) { K.icon("lock", 780, 1050, 190 * back(p), COL.y, -.08); K.stamp("LOCK TODAY", 380, 1140, P(t, B(22.4), .35), -.05, 50); } });
    O(() => K.bubble("KAL PALAT\nNAHI SAKTE", 760, 760, 330, 150, P(t, B(23.6), .35), 640, 860, 40));
  }
  if (n === "b4") {
    const ln = P(t, B(31.76), .4);
    O(() => K.card(IMG.factory, 540, 850, 520, pp(t, B(27.8)) * (1 - ln * .0), -.02));
    O(() => K.stamp("2020 · RESTRUCTURING", 540, 1080, P(t, B(28.3), .35) * out(t, B(31.6)), -.04, 46));
    O(() => { if (ln > 0) { const k = eo(P(t, B(31.76), 1.4)); K.burst("", 540, 1100, 230, ln, COL.y, "#111", 10); rupee("₹" + (Math.round(16 * k) * 100).toLocaleString("en-IN") + " CR", 540, 1100, 62, "#111", ln); T("LOAN", 540, 1160, 46, "#111", { f: "A", w: 400, al: "center", ls: .04, a: eo(ln) }); } });
    O(() => K.bubble("KISI NE\nSAATH NAHI DIYA", 760, 690, 360, 150, P(t, B(34.6), .35), 640, 790, 38));
    O(() => K.tag("VENU SIDE KA DAAVA", 300, 700, P(t, B(34.26), .35)));
  }
  if (n === "b5") {
    O(() => K.card(IMG.taleb, 540, 860, 440, pp(t, B(38.4)), .02));
    O(() => { const a = P(t, B(42.19), .35), b = P(t, B(43.0), .35); K.stamp("RISK", 290, 1140, a, -.05, 70, COL.r); if (a > 0) K.big("→", 540, 1150, 90, COL.w, P(t, B(42.6), .3), 0); K.stamp("GAIN", 790, 1140, b, .04, 70, "#1FA34A"); });
  }
  if (n === "b6") {
    const sp = P(t, B(47.9), .45);
    O(() => K.card(IMG.mou, 540, lerp(840, 700, eo(sp)), lerp(760, 520, eo(sp)), pp(t, B(45.39)), -.01));
    O(() => { face(IMG.sudarshan, 300, 960, 250, pp(t, B(48.04)), "", -.04); face(IMG.lakshmi, 780, 960, 250, pp(t, B(49.84)), "", .04);
      K.tag("TVS MOTOR", 300, 1150, P(t, B(48.4), .35)); K.tag("SUNDARAM-CLAYTON", 780, 1150, P(t, B(50.2), .35)); });
  }
  if (n === "b7") {
    const mj = P(t, B(59.6), .4);
    O(() => K.card(IMG.news, 540, 820, 820, pp(t, B(53.1)) * (1 - mj), -.02));
    O(() => { const p = P(t, B(55.85), .35) * (1 - mj); if (p > 0) { K.icon("gavel", 220, 1060, 170 * back(p), COL.y, -.1); K.stamp("HINDU SUCCESSION ACT", 610, 1040, p, -.03, 44); } });
    O(() => K.tag("BARABAR HISSA", 610, 1160, P(t, B(57.7), .35) * (1 - mj)));
    O(() => { if (mj > 0) { face(IMG.mallika, 330, 900, 280, mj, "MAA", -.04); face(IMG.lakshmi, 690, 900, 280, P(t, B(59.9), .4), "BETI", .04); K.burst("SAATH", 540, 1130, 130, P(t, B(60.6), .3), COL.r, "#fff", 50); } });
  }
  if (n === "b8") {
    const sw = P(t, B(70.3), .4);
    O(() => { const it = [["BRAND", 1, 63.9], ["ROLES", 1, 64.6], ["PAISA", 0, 65.76]]; if (sw >= 1) return; x.save(); x.globalAlpha *= 1 - sw;
      it.forEach(([s, ok, z], i) => { const q = P(t, B(z), .35); if (q <= 0) return; const y = 760 + i * 130; K.tag(ok ? "✓" : "✕", 300, y, q); T(s, 380, y + 22, 64, ok ? COL.w : COL.r, { f: "A", w: 400, ls: .02, a: eo(q) }); });
      const p = P(t, B(66.69), .4); if (p > 0) { K.icon("scale", 540, 1130, 170 * back(p), "#F2E6C8", .22 * eo(p)); T("ZYAADA → BETA", 800, 1140, 40, K.S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02, a: eo(p) }); }
      x.restore(); });
    O(() => K.burst("UNFAIR?", 800, 800, 140, P(t, B(68.59), .3) * (1 - sw), COL.y, "#111", 50));
    O(() => { if (sw > 0) { K.card(IMG.mou, 540, 860, 700, sw, -.02); const p = P(t, B(72.8), .35); K.icon("doc", 300, 1110, 130 * back(p), "#F2E6C8", -.08); K.big("?", 760, 1100, 160, COL.y, P(t, B(73.0), .35), .1); } });
  }
  if (n === "b9") {
    const sw = P(t, B(81.2), .4);
    K.chartLabel = "TVS MOTOR · SHARE PRICE";
    O(() => { if (sw < 1) { x.save(); x.globalAlpha *= 1 - sw; K.chart(540, 900, 840, 440, eo(P(t, B(76.27), 2.0)), P(t, B(76.27), .4), t); x.restore(); } });
    O(() => { const p = P(t, B(77.77), .35) * (1 - sw); if (p > 0) { K.tag("ALL-TIME HIGH · AUG", 540, 1170, p); rupee("₹4,398", 760, 790, 84, COL.g, p); } });
    O(() => K.bars(540, 900, 760, 500, sw, t, [["Q1 FY27", 59, B(82.77)], ["Q2 FY27", 50.8, B(84.87)]], "NET LOSS · APPROX"));
  }
  if (n === "b10") {
    const sw = P(t, B(89.6), .4);
    O(() => { if (sw < 1) { x.save(); x.globalAlpha *= 1 - sw; ["venu", "mallika", "sudarshan", "lakshmi"].forEach((k, i) => face(IMG[k], 180 + i * 240, 880, 200, pp(t, B(87.3 + i * .15)), "", i % 2 ? .06 : -.06)); x.restore(); } });
    O(() => { if (sw > 0) { K.card(IMG.court, 330, 920, 330, sw, -.03); K.icon("chart", 770, 880, 220 * back(P(t, B(90.3), .4)), COL.g, 0); } });
    O(() => K.stamp("ANISHCHITTA", 770, 1060, P(t, B(94.2), .35), -.05, 52));
    O(() => K.tag("PROMOTER FAMILY → COURT", 540, 1180, P(t, B(92.6), .35)));
  }
  if (n === "b11") {
    const sw = P(t, B(101.0), .4);
    O(() => K.card(IMG.aristotle, 540, 870, 380, pp(t, B(97.2)) * (1 - sw), .02));
    O(() => { if (sw > 0) { const tilt = eo(P(t, B(102.4), .8)) * .2 * Math.cos(t * 3) ; K.icon("scale", 540, 790, 260 * back(sw), "#F2E6C8", tilt); } });
    O(() => K.poll(540, 1050, P(t, B(104.85), .4), t, B(104.85), "DEAL IS A DEAL?"));
  }
  if (n === "b12") {
    const f = P(t, B(108.54), .4);
    O(() => K.poll(540, lerp(960, 800, eo(f)), 1, t, B(100), "DEAL IS A DEAL?"));
    O(() => K.bubble("COMMENT\nKARO!", 790, 1185, 300, 120, P(t, B(106.8), .4) * (1 - f), 660, 1050, 44));
    O(() => K.follow(540, 1100, f, t));
    if (V === "D") O(() => K.stamp("ANSWER: C · COURT BATAAYEGA", 540, 1210, P(t, B(107.2), .35) * (1 - f), -.03, 38, COL.g));
  }
  K.compose(t, sec);
  for (const f of OV) f();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 12, hookLabel: "BREAKING" };
