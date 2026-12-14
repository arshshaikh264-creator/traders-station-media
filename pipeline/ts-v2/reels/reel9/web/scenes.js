// ===== Reel 9 · Samba infiltration bid + 150 m cross-border tunnel · shared scenes (Swiss-motion grid) =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [];
const B = v => bs + v;
const O = f => OV.push(f);
const BEATS = [["b1", 0, 12.3, "SAMBA"], ["b2", 12.3, 20.0, "9 BAJE"], ["b3", 20.0, 29.7, "THE TUNNEL"], ["b4", 29.7, 37.8, "KISLIYE?"], ["b5", 37.8, 45.2, "SINDOOR"], ["b6", 45.2, 53.0, "UNDERGROUND"], ["b7", 53.0, 57.1, "NOT OVER"], ["b8", 57.1, 66.8, "SABAK"], ["b9", 66.8, 999, "VERDICT"]];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: tl.bs + a, b: i === BEATS.length - 1 ? tl.duration : tl.bs + b, idx: i + 1, label: lab }));
  return s;
}
const HEADS = {
  b1: [[0.0, null, "JAMMU", 44, "gr"], [1.0, null, "SAMBA SECTOR", 100, "w"], [9.0, null, "AGLI SUBAH...?", 64, "y"]],
  b2: [[12.3, null, "SHANIVAAR RAAT", 44, "gr"], [13.2, null, "9:00 PM", 120, "w"], [19.0, null, "DHAMAKE", 70, "r"]],
  b3: [[20.0, null, "SEARCH OPERATION", 44, "gr"], [22.7, null, "150 M TUNNEL", 100, "y"], [25.7, null, "CROSS-BORDER", 64, "r"]],
  b4: [[29.7, null, "TUNNEL KISLIYE?", 70, "w"], [33.3, null, "PEHLI BAAR NAHI", 56, "y"]],
  b5: [[37.8, null, "REWIND", 44, "gr"], [38.8, null, "MAY 2025", 110, "w"]],
  b6: [[45.2, null, "UPAR KA RAASTA BAND?", 60, "w"], [48.4, null, "ZAMEEN KE NEECHE", 70, "y"], [50.3, null, "1 HAFTE MEIN 2ND BID", 50, "r"]],
  b7: [[53.0, null, "NAVY CHIEF", 44, "gr"], [54.6, null, "ABHI KHATAM NAHI", 84, "r"]],
  b8: [[57.1, null, "INVESTOR KA", 44, "gr"], [57.6, null, "SABAK", 120, "y"]],
  b9: [[66.8, null, "AAP BATAO", 44, "gr"], [67.6, null, "BADA PLAN?", 100, "w"], [70.1, null, "FOLLOW", 110, "g"]],
};
const HOOKH = {
  A: [[-0.6, null, "PAKISTAN → BHARAT", 70, "w"], [1.6, null, "ZAMEEN KE NEECHE", 60, "gr"], [2.5, null, "150 M TUNNEL", 100, "y"]],
  B: [[-0.6, null, "BSF NE BHAGA DIYE", 70, "w"], [2.2, null, "PAR AGLI SUBAH...", 64, "y"], [4.7, null, "ZYADA KHATARNAAK", 70, "r"]],
  C: [[-0.6, null, "RAAT 9 BAJE", 100, "w"], [1.2, null, "SAMBA PAR DHAMAKE", 64, "r"], [4.1, null, "SECRET TUNNEL", 90, "y"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"], [1.2, null, "GHUSPAITH KA NAYA RAASTA?", 56, "w"]],
};
function init(o) { TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const IND = "#D9822B", PAK = "#2E7D4F", INK = () => K.S.chipInk || "#fff";
const HI = { "356": IND, "586": PAK };
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "IT", w: 900, al, ls: -.03, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col) => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al: "center", ls: .03, a: eo(p) }); };
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
function counter(v, cx, cy, t, t0, d, p, col = COL.y, sz = 220, suf = "") { if (p <= 0) return; const k = eo(P(t, t0, d)); num(Math.round(v * k) + suf, cx, cy, sz, col, p); }
// ground cross-section: border fence at centre, a tunnel digging left → right underneath
function ground(t, p, u, cy = 1000, o = {}) {
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  const g = x.createLinearGradient(0, cy, 0, cy + 300); g.addColorStop(0, "rgba(120,78,40,.95)"); g.addColorStop(1, "rgba(60,38,20,0)");
  const fade = x.createLinearGradient(80, 0, 1000, 0);
  x.fillStyle = g; x.beginPath(); x.moveTo(80, cy); for (let i = 0; i <= 20; i++) x.lineTo(80 + i * 46, cy + Math.sin(i * 1.3) * 6); x.lineTo(1000, cy + 300); x.lineTo(80, cy + 300); x.closePath(); x.fill();
  x.fillStyle = "#5BBF4A"; for (let i = 0; i < 40; i++) x.fillRect(90 + i * 23, cy - 10, 6, 12);
  // fence
  x.strokeStyle = "#cfd3d6"; x.lineWidth = 6; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(540 + k * 40, cy); x.lineTo(540 + k * 40, cy - 150); x.stroke(); }
  x.lineWidth = 3; for (let j = 0; j < 5; j++) { x.beginPath(); x.moveTo(490, cy - 30 - j * 28); x.lineTo(590, cy - 30 - j * 28); x.stroke(); }
  lab(o.l || "PAKISTAN", 290, cy - 40, 44, 1, "#fff"); lab(o.r || "BHARAT", 790, cy - 40, 44, 1, "#fff");
  if (u > 0) { const e = eio(u), X0 = 200, X1 = 880, Y = cy + 150; x.strokeStyle = "#111"; x.lineWidth = 46; x.lineCap = "round"; x.beginPath(); x.moveTo(X0, cy + 10); x.lineTo(X0, Y);
    const Xe = lerp(X0, X1, e); x.lineTo(Xe, Y); x.stroke(); x.strokeStyle = o.col || COL.y; x.lineWidth = 6; x.setLineDash([16, 12]); x.lineDashOffset = -t * 60; x.beginPath(); x.moveTo(X0, cy + 10); x.lineTo(X0, Y); x.lineTo(Xe, Y); x.stroke(); x.setLineDash([]);
    if (o.q) { const q = P(t, o.q, .3); if (q > 0) K.big("?", Xe + 20, Y + 30, 120, COL.y, q, .1); } }
  x.restore();
}
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const cam = camAt(t, [[-0.5, 760, 100, .55, 1], [2.4, 700, -30, 2.4, 2.0]]); const pj = K.map(cam, HI, eo(pp(t, -.6, .3)));
      const s = pj(pt("sialkot")), sa = pj(pt("samba")); K.pin(sa, "SAMBA", P(t, 4.6, .35), COL.r, 1);
      O(() => K.flagX("PK", 250, 1150, 130, P(t, .2, .35))); O(() => K.flagX("IN", 830, 1150, 130, P(t, 1.0, .35)));
      O(() => K.burst("150 M", 540, 1130, 130, P(t, 2.6, .3), COL.y, "#111", 58));
    }
    if (V === "B") {
      const s2 = P(t, 2.2, .4);
      O(() => K.card(IMG.soldiers, 540, 900, 460, pp(t, -.5) * (1 - s2), -.03));
      O(() => ground(t, s2, P(t, 3.3, 1.6), 980, { q: 4.6 }));
      O(() => K.stamp("KHATARNAAK", 540, 1230, P(t, 5.8, .3), -.04, 56));
    }
    if (V === "C") {
      const s2 = P(t, 3.1, .4);
      O(() => { const p = pp(t, -.5) * (1 - s2); if (p > 0) { K.big("9:00", 540, 880, 230, COL.w, p, -.03); lab("PM · SAMBA BORDER", 540, 1070, 44, p); } });
      O(() => K.burst("BOOM", 780, 1130, 120, P(t, 2.2, .25) * (1 - s2), COL.r, "#fff", 50));
      O(() => K.card(IMG.tunnel, 540, 920, 680, s2, .02));
      O(() => K.stamp("SECRET", 760, 1140, P(t, 4.4, .3), -.06, 64));
    }
    if (V === "D") {
      O(() => { const p = P(t, -.6, .3) * out(t, 3.3); if (p > 0) K.big("?", 540, 920, 260 * (1 + Math.sin(t * 6) * .06), COL.y, p, .08); });
      O(() => K.quiz(540, 1000, P(t, 3.0, .35), t, t > 5.4 && t < 6.3 ? 0 : t >= 6.3 && t < 7.0 ? 1 : t >= 7.0 ? 2 : -1, 3.0, [["A", "DRONE"], ["B", "NADI"], ["C", "TUNNEL"]]));
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const m = pp(t, B(-.2), .4) * out(t, B(8.9));
    if (m > 0) { const cam = camAt(t, [[B(0), 780, 120, .6, 1], [B(1.9), 705, -45, 3.0, 1.6]]); const pj = K.map(cam, HI, eo(m));
      K.pin(pj(pt("jammu")), "JAMMU", P(t, B(.6), .35) * m, COL.y, -1); K.pin(pj(pt("samba")), "SAMBA", P(t, B(1.2), .35) * m, COL.r, 1); K.pin(pj(pt("sialkot")), "SIALKOT", P(t, B(2.4), .35) * m, PAK, -1);
      O(() => K.flagX("IN", 860, 1160, 120, P(t, B(1.5), .35) * m)); O(() => K.flagX("PK", 220, 1160, 120, P(t, B(2.6), .35) * m));
      O(() => K.burst("BSF FIRE", 540, 1150, 120, P(t, B(4.8), .25) * out(t, B(5.5)), COL.r, "#fff", 40)); }
    O(() => K.card(IMG.soldiers, 540, 900, 440, P(t, B(5.4), .4) * out(t, B(8.9)), -.03));
    O(() => { const p = P(t, B(8.9), .4); if (p > 0) K.big("?", 540, 930, 300 * (1 + Math.sin(t * 5) * .05), COL.y, p, .06); });
  }
  if (n === "b2") {
    const s2 = P(t, B(16.3), .4);
    O(() => K.card(IMG.ndtv, 540, 900, 700, pp(t, B(12.4)) * (1 - s2), -.02));
    O(() => K.tag("GHAGWAL · SAMBA", 540, 1180, P(t, B(13.9), .35) * (1 - s2)));
    O(() => K.card(IMG.indiatoday, 540, 880, 720, s2, .02));
    O(() => K.burst("BOOM", 800, 1140, 130, P(t, B(19.3), .25), COL.r, "#fff", 52));
    O(() => K.tag("CHAK SADDA", 330, 1170, P(t, B(17.6), .35)));
  }
  if (n === "b3") {
    const s2 = P(t, B(25.6), .4);
    O(() => K.card(IMG.sog, 540, 880, 640, pp(t, B(20.1)) * out(t, B(22.6)), -.02));
    O(() => { const p = P(t, B(22.6), .35) * (1 - s2); counter(150, 540, 960, t, B(23.0), .9, p, COL.y, 260, " M"); lab("UNDERGROUND TUNNEL", 540, 1050, 48, P(t, B(24.4), .3) * (1 - s2)); });
    O(() => ground(t, s2, P(t, B(26.5), 2.2), 1000));
    O(() => K.flagX("PK", 250, 760, 110, P(t, B(26.8), .35))); O(() => K.flagX("IN", 830, 760, 110, P(t, B(28.0), .35)));
    if (V === "D") O(() => K.stamp("ANSWER: C · TUNNEL", 540, 1240, P(t, B(24.6), .35) * out(t, B(29.4)), -.03, 44, "#1FA34A"));
  }
  if (n === "b4") {
    const s3 = P(t, B(33.2), .4);
    O(() => K.card(IMG.tunnel, 540, 860, 600, pp(t, B(29.8)) * out(t, B(30.9)), -.02));
    O(() => K.card(IMG.arms, 330, 880, 420, P(t, B(31.0), .4) * (1 - s3), -.05));
    O(() => K.card(IMG.drugs, 770, 900, 300, P(t, B(31.7), .4) * (1 - s3), .05));
    O(() => K.tag("+ GHUSPAITH", 540, 1200, P(t, B(32.3), .35) * (1 - s3)));
    O(() => { if (s3 > 0) { K.card(IMG.fence, 540, 860, 620, s3, -.02); num("2022", 540, 1170, 140, COL.y, P(t, B(34.4), .35)); lab("SAMBA · ISI TARAH KI TUNNEL", 540, 1240, 38, P(t, B(36.1), .3)); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(39.9), .35), s3 = P(t, B(41.0), .4);
    O(() => { const p = pp(t, B(37.9), .3) * (1 - s2); if (p > 0) { x.save(); x.globalAlpha *= eo(p); x.fillStyle = COL.w; const X = 540, Y = 930; for (let k = 0; k < 2; k++) { x.beginPath(); x.moveTo(X + 40 - k * 110, Y - 70); x.lineTo(X - 60 - k * 110, Y); x.lineTo(X + 40 - k * 110, Y + 70); x.closePath(); x.fill(); } x.restore(); lab("REWIND", 540, 1080, 52, p); } });
    O(() => { const p = s2 * (1 - s3); if (p > 0) { K.big("OPERATION", 540, 860, 90, COL.w, p, 0); K.big("SINDOOR", 540, 990, 150, COL.r, p, -.02); } });
    O(() => K.card(IMG.map, 540, 860, 450, s3, -.02));
    O(() => K.burst("9", 800, 1060, 100, P(t, B(43.1), .3), COL.r, "#fff", 84));
  }
  if (n === "b6") {
    O(() => { const p = pp(t, B(45.3)) * out(t, B(48.3)); if (p > 0) { K.card(IMG.airbase, 540, 860, 560, p, -.03); mark(false, 800, 1170, 100, P(t, B(46.6), .3)); lab("UPAR KA RAASTA", 470, 1190, 48, P(t, B(46.0), .3)); } });
    O(() => ground(t, P(t, B(48.2), .4), P(t, B(48.6), 1.6), 960, { q: 49.9 + bs }));
    O(() => { const p = P(t, B(50.3), .35); if (p > 0) { K.burst("2ND", 810, 760, 100, p, COL.r, "#fff", 50); } });
    O(() => K.tag("1 HAFTA · SAMBA", 270, 760, P(t, B(51.0), .35)));
  }
  if (n === "b7") {
    O(() => K.card(IMG.navy, 540, 840, 520, pp(t, B(53.1)), -.02));
    O(() => K.stamp("OPERATION SINDOOR: ONGOING", 540, 1170, P(t, B(55.0), .3), -.03, 46));
  }
  if (n === "b8") {
    const s2 = P(t, B(62.9), .4);
    O(() => K.fall(540, 930, 800, 320, eo(P(t, B(58.6), 2.2)), pp(t, B(57.3), .4) * (1 - s2), "MARKET · HEADLINE DAY", "PANIC?"));
    O(() => K.stamp("PANIC SELLING", 540, 1200, P(t, B(60.6), .3) * (1 - s2), -.04, 54));
    O(() => mark(false, 860, 1200, 100, P(t, B(61.9), .3) * (1 - s2)));
    O(() => { if (s2 <= 0) return; [["FACTS KA INTEZAAR", B(63.0)], ["OFFICIAL STATEMENT", B(64.3)], ["PHIR FAISLA", B(65.6)]].forEach(([s, ts], i) => { const q = P(t, ts, .35) * s2; mark(true, 230, 830 + i * 150, 90, q); if (q > 0) T(s, 300, 860 + i * 150, 64, COL.w, { f: "A", w: 400, ls: .02, a: eo(q) }); }); });
  }
  if (n === "b9") {
    const f = P(t, B(70.1), .4);
    O(() => K.card(IMG.tunnel, 540, 820, 560, pp(t, B(66.9)) * (1 - f), -.03));
    O(() => K.bubble("BADA PLAN?\nCOMMENT KARO", 680, 1090, 460, 140, P(t, B(67.8), .35) * (1 - f), 600, 1000, 42));
    O(() => K.follow(540, 860, f, t));
    O(() => K.flagX("IN", 540, 1080, 190, P(t, B(71.6), .4)));
  }
  K.compose(t, sec);
  for (const f of OV) f();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 9, hookLabel: "BORDER ALERT" };
