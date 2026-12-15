// ===== Reel 24 · India-US deal: 17% vs rivals, the gap, the red lines =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 10.9, "50 → 17"], ["b2", 10.9, 16.0, "22 MAHINE"], ["b3", 16.0, 32.5, "ASLI GAME"], ["b4", 32.5, 50.3, "THE GAP"], ["b5", 50.3, 63.1, "BAHAR"],
  ["b6", 63.1, 72.9, "PROPOSED"], ["b7", 72.9, 999, "NEXT"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0.0, null, "INDIA PE TARIFF", 40, "gr"), h(0.1, null, "50% SE 17%", 104, "y")],
  b2: [h(10.9, null, "YE HUA KAISE?", 40, "gr"), h(11.0, null, "22 MAHINE", 110, "w")],
  b3: [h(16.0, null, "PROPOSED RATES", 40, "gr"), h(16.1, null, "ASLI GAME", 110, "y")],
  b4: [h(32.5, null, "US IMPORT MARKET", 40, "gr"), h(32.6, null, "THE GAP", 116, "w")],
  b5: [h(50.3, null, "INDIA NE MANA KIYA", 40, "gr"), h(50.4, null, "DEAL SE BAHAR", 96, "y")],
  b6: [h(63.1, null, "EK BAAT AUR", 40, "gr"), h(63.2, null, "1,850+ PRODUCTS", 92, "w")],
  b7: [h(72.9, null, "DEAL SEASON", 40, "gr"), h(73.0, null, "UK · EU · US", 100, "y")],
});
const HOOKH = {
  A: [[-0.6, null, "50% → 17%", 110, "w"]],
  B: [[-0.6, null, "SABSE KAM?", 110, "w"]],
  C: [[-0.6, null, "RED LINES", 110, "w"]],
};
function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; Object.assign(HEADS, mkHeads()); HEADS.hook = HOOKH[V] || HOOKH.A; K.init({ G, IMG, TL }); }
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
const RED = "#FF3B1F", GRN = "#39FF14", US = "#3C6FD9";
function doc(cx, cy, s, p, t, sig, title) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s / 100, k * s / 100); x.rotate(.03);
  K.st(() => { x.beginPath(); x.roundRect(-130, -170, 260, 340, 14); }, "#F3F3EF", .8);
  T(title || "TRADE AGREEMENT", 0, -122, 22, "#333", { f: "A", w: 400, al: "center", ls: .06 });
  for (let i = 0; i < 7; i++) { x.fillStyle = "#C9C9C2"; x.fillRect(-100, -86 + i * 26, i === 6 ? 120 : 200, 8); }
  if (sig > 0) { x.strokeStyle = "#1D3FA8"; x.lineWidth = 4; x.lineCap = "round"; x.beginPath(); const n = Math.floor(40 * eo(sig)); for (let i = 0; i <= n; i++) { const u = i / 40; const X = -90 + u * 180, Y = 120 + Math.sin(u * 19) * 14 * (1 - u * .4) - u * 10; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
  x.fillStyle = "#999"; x.fillRect(-100, 140, 200, 2); x.restore(); }
function box(cx, cy, s, ok, p, label) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p);
  K.st(() => { x.beginPath(); x.roundRect(cx - 40, cy - 40, 80, 80, 12); }, "#F3F3EF", .6);
  if (ok != null) mark(ok, cx, cy, 70, ok === "q" ? 0 : 1); T(label, cx + 70, cy + 16, 44, INK(), { f: "A", w: 400, ls: .02 }); x.restore(); }
function capsule(cx, cy, s, fill) { x.save(); x.translate(cx, cy); x.rotate(-.6); K.st(() => { x.beginPath(); x.roundRect(-s * .5, -s * .2, s, s * .4, s * .2); }, fill, .8); x.fillStyle = "#fff"; x.fillRect(0, -s * .2, s * .5 - s * .2, s * .4); x.restore(); }
function laptop(cx, cy, s, fill) { x.save(); x.translate(cx, cy); K.st(() => { x.beginPath(); x.roundRect(-s * .4, -s * .32, s * .8, s * .5, 8); }, fill, .8); x.fillStyle = "#0B1E2D"; x.fillRect(-s * .33, -s * .26, s * .66, s * .38);
  K.st(() => { x.beginPath(); x.roundRect(-s * .5, s * .2, s, s * .1, 6); }, fill, .8); x.restore(); }
function sector(i, n, lab, cx, cy, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-140, -120, 280, 240, 26); }, "rgba(255,255,255,.07)", .6);
  if (n === "pharma") capsule(0, -20, 120, "#FF6B6B"); else if (n === "it") laptop(0, -20, 130, "#C9D6E3"); else K.icon(n, 0, -24, 120, n === "shirt" ? "#6EC1FF" : "#FFB347");
  T(lab, 0, 92, 34, INK(), { f: "A", w: 400, al: "center", ls: .06 }); x.restore(); }
function arcLine(a, b, p, col) { if (p <= 0) return; x.save(); x.strokeStyle = col; x.lineWidth = 6; x.setLineDash([16, 12]); x.lineCap = "round"; const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - 260;
  x.beginPath(); const n = 50, m = Math.floor(n * eo(p)); for (let i = 0; i <= m; i++) { const u = i / n; const X = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], Y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * my + u * u * b[1]; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.restore(); }

function worldMap(t, m, keys, hi) { const cam = camAt(t, keys); return K.map(cam, hi, eo(m)); }
const CNC = "#E0475B", BDC = "#2BA36B", IDC = "#C94F4F", VNC = "#F0B429";
function bigPct(v, cx, cy, sz, col, p, strike_) { if (p <= 0) return; num(v + "%", cx, cy, sz, col, p); if (strike_ > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = sz * .07; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - sz * .75, cy - sz * .2); x.lineTo(cx - sz * .75 + sz * 1.5 * eo(strike_), cy - sz * .2 - sz * .5 * eo(strike_)); x.stroke(); x.restore(); } }
function hbar(lab_, fl, v, i, p, hi) { if (p <= 0) return; const y = 760 + i * 92, w = 540 * (v / 20) * eo(p);
  K.flagX(fl, 170, y, 90, p); x.save(); x.globalAlpha *= eo(p); x.fillStyle = hi ? GRN : "rgba(255,255,255,.28)"; x.beginPath(); x.roundRect(240, y - 28, w, 56, 12); x.fill(); x.restore();
  T(v + "%", 250 + w + 20, y + 18, 50, hi ? GRN : INK(), { f: "HD", w: 900, a: eo(p) }); T(lab_, 250, y + 14, 30, hi ? "#0A0A0A" : INK(), { f: "A", w: 400, ls: .04, a: eo(p) * (w > 200 ? 1 : 0) }); }
function pie(cx, cy, r, frac, p, colA, colB, big, small) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  x.fillStyle = colA; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); const q = P(p, .4, .6);
  x.fillStyle = colB; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r * 1.06, -Math.PI / 2, -Math.PI / 2 + 6.283 * frac * Math.max(q, p >= 1 ? 1 : q)); x.closePath(); x.fill(); x.restore(); }
function item(lab_, i, p, crossT) { if (p <= 0) return; const col = i % 2, row = Math.floor(i / 2), cx = 330 + col * 420, cy = 780 + row * 150;
  x.save(); x.globalAlpha *= eo(p); K.st(() => { x.beginPath(); x.roundRect(cx - 180, cy - 55, 360, 110, 22); }, "rgba(255,255,255,.08)", .6); x.restore();
  T(lab_, cx - 20, cy + 16, 44, INK(), { f: "A", w: 400, al: "center", ls: .04, a: eo(p) }); mark(false, cx + 140, cy, 60, crossT); }
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.2, .35);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { bigPct(50, 540, 940, 240, RED, p, P(t, 1.2, .4)); bigPct(17, 540, 1160, 170, GRN, P(t, 1.7, .35) * (1 - s2)); } });
      O(() => { if (s2 > 0) { K.flagX("IN", 360, 900, 220, s2); K.flagX("US", 720, 900, 220, P(t, 3.4, .4)); K.burst("?", 540, 1110, 90, P(t, 4.6, .3), COL.y, "#111", 90); } });
    }
    if (V === "B") {
      const s3 = P(t, 4.6, .35);
      O(() => { const m = 1 - s3; if (m > 0) { hbar("CHINA", "CN", 20, 0, pp(t, 0.0) * m); hbar("BANGLADESH", "BD", 18, 1, pp(t, 1.2) * m); hbar("INDIA", "IN", 17, 2, pp(t, 2.8) * m, 1); } });
      O(() => { if (s3 > 0) K.stamp("MATLAB?", 540, 960, s3, -.05, 110, COL.y); });
    }
    if (V === "C") {
      O(() => { const m = out(t, 2.3); ["DAIRY", "POULTRY", "MAKKA"].forEach((l, i) => item(l, i === 2 ? 2 : i, P(t, .1 + i * .6, .3) * m, 0)); });
      O(() => { const p = P(t, 2.4, .35); if (p > 0) { K.flagX("IN", 540, 830, 240, p); K.stamp("DEAL SE BAHAR", 540, 1040, P(t, 3.6, .3), -.05, 84, RED); } });
    }
  }
  if (n === "b1") {
    const s2 = P(t, B(8.3), .4);
    O(() => { const p = pp(t, B(0.0)) * (1 - s2); if (p > 0) { K.flagX("US", 360, 820, 170, p); K.flagX("IN", 720, 820, 170, P(t, B(0.6), .4) * (1 - s2));
      bigPct(50, 540, 1080, 230, RED, P(t, B(1.4), .35) * (1 - s2), P(t, B(3.7), .4)); K.stamp("DEAL SIGNED", 540, 1190, P(t, B(6.2), .3) * (1 - s2), -.05, 64, GRN); } });
    O(() => { if (s2 > 0) { lab("NAYA PROPOSED RATE", 540, 820, 44, s2, COL.y); bigPct(17, 540, 1080, 300, GRN, P(t, B(9.8), .3)); } });
  }
  if (n === "b2") {
    O(() => { const p = pp(t, B(11.0)); if (p > 0) { const n2 = Math.round(22 * eo(P(t, B(12.2), 1.2)));
      for (let i = 0; i < 22; i++) { const q = i < n2 ? 1 : 0; const cx = 190 + (i % 11) * 70, cy = 790 + Math.floor(i / 11) * 90; x.save(); x.globalAlpha *= eo(p) * (q ? 1 : .25); x.fillStyle = q ? COL.y : "#fff"; x.beginPath(); x.roundRect(cx - 26, cy - 30, 52, 60, 8); x.fill(); x.restore(); }
      lab(n2 + " MONTHS", 540, 1010, 48, P(t, B(12.2), .3)); K.icon("shield", 540, 1120, 90 * eo(P(t, B(13.9), .35)), IND); K.tag("APNI SHARTEN", 760, 1130, P(t, B(14.4), .3)); } });
  }
  if (n === "b3") {
    const s2 = P(t, B(25.8), .4);
    { const m = pp(t, B(16.1)) * (1 - s2); if (m > 0) { const pj = worldMap(t, m, [[0, 1500, 960, 1.7, 1], [B(21.0), 1530, 990, 2.0, 1.2]], { "356": IND, "050": BDC, "360": IDC, "704": VNC, "156": CNC });
      const P_ = (k, l, a, c, d) => K.pin(pj(pt(k)), l, P(t, B(a), .35) * (1 - s2), c, d);
      P_("bangladesh", "BD 18%", 18.4, COL.y, 1); P_("indonesia", "ID 18%", 19.1, COL.y, 1); P_("vietnam", "VN 20%", 21.6, COL.y, 1); P_("china", "CN 20%", 22.6, COL.y, -1); P_("india", "INDIA 17%", 24.6, GRN, -1); } }
    O(() => { if (s2 > 0) { const s3 = P(t, B(30.0), .4);
      K.icon("shirt", 330, 880, 170 * eo(s2), "#6EC1FF"); K.flagX("CN", 250, 1050, 90, P(t, B(27.6), .3)); K.flagX("BD", 400, 1050, 90, P(t, B(27.9), .3));
      K.icon("shirt", 760, 880, 170 * eo(P(t, B(30.0), .35)), IND); K.flagX("IN", 760, 1050, 110, s3); K.stamp("SASTA", 760, 1170, P(t, B(30.4), .3), -.05, 80, GRN);
      lab("vs", 545, 900, 60, P(t, B(29.6), .3), COL.y); } });
  }
  if (n === "b4") {
    const s2 = P(t, B(41.6), .4);
    O(() => { const p = pp(t, B(33.5)) * (1 - s2); if (p > 0) { pie(540, 900, 150, 10 / 111, P(t, B(33.6), .5) * (1 - s2) + (P(t, B(38.7), 1) > 0 ? 0 : 0), "rgba(110,193,255,.45)", GRN);
      if (t < B(38.7)) { x.save(); x.globalAlpha = 1; x.restore(); }
      num("$111 BN", 540, 1210, 84, INK(), P(t, B(34.6), .3) * (1 - s2)); K.tag("US TEXTILE IMPORT / SAAL", 540, 700, P(t, B(36.0), .3) * (1 - s2));
      K.stamp("INDIA: $10 BN", 540, 1100, P(t, B(38.7), .3) * (1 - s2), -.05, 60, GRN); } });
    O(() => { if (s2 > 0) { const s3 = P(t, B(47.2), .4);
      K.icon("box", 540, 860, 170 * eo(s2) * (1 - s3 * .3), "#FFB347"); num("$18 BN", 540, 1060, 120, INK(), P(t, B(42.3), .3)); lab("US TOYS MARKET", 540, 1120, 40, P(t, B(42.3), .3));
      K.stamp("INDIA: BAHUT CHHOTA", 540, 1190, P(t, B(44.8), .3) * (1 - s3), -.05, 56, ORG); K.stamp("GAP = MAUKA", 540, 1190, s3, -.05, 70, GRN); } });
  }
  if (n === "b5") {
    O(() => { const p = pp(t, B(50.4)); if (p > 0) { const L5 = [["DAIRY", 53.6], ["POULTRY", 54.3], ["MEAT", 55.0], ["CEREALS", 55.7], ["MAKKA", 56.6], ["GM CROPS", 57.3]];
      const m = out(t, B(59.6)); L5.forEach(([l, a], i) => item(l, i, P(t, B(a), .3) * m, P(t, B(58.3) + i * .08, .3)));
      if (t > B(59.6)) { const q = P(t, B(59.8), .4); K.icon("person", 540, 900, 220 * eo(q), IND); lab("KISAAN", 540, 1050, 48, q, COL.y); K.stamp("SENSITIVE", 540, 1160, P(t, B(60.8), .3), -.05, 80, RED); }
      lab("INDIA KI RED LINE", 540, 740, 38, p * (t < B(53.4) ? 1 : 0), COL.y); } });
  }
  if (n === "b6") {
    const s2 = P(t, B(68.0), .4);
    O(() => { const p = pp(t, B(63.2)) * (1 - s2); if (p > 0) { for (let i = 0; i < 12; i++) K.icon("box", 230 + (i % 6) * 124, 780 + Math.floor(i / 6) * 115, 90 * eo(P(t, B(63.7) + i * .06, .3) * (1 - s2)), i % 2 ? "#FFB347" : "#D9A86C");
      num("1,850+", 540, 1070, 120, COL.y, P(t, B(64.2), .3) * (1 - s2)); K.stamp("NO EXTRA TARIFF", 540, 1180, P(t, B(65.5), .3) * (1 - s2), -.05, 64, GRN); } });
    O(() => { if (s2 > 0) { doc(540, 880, 110, s2, t, 0, "FINAL TEXT?"); K.stamp("PROPOSED", 540, 880, P(t, B(68.2), .3), -.08, 80, ORG); K.stamp("HEADLINE ≠ TRADE", 540, 1170, P(t, B(71.3), .3), -.05, 64, RED); } });
  }
  if (n === "b7") {
    const f2 = P(t, B(83.4), .4);
    { const m = pp(t, B(73.0)) * (1 - f2); if (m > 0) { const pj = worldMap(t, m, [[0, 880, 880, .72, 1]], { "840": US, "356": IND, "826": "#3C6FD9", "276": "#2EC4B6", "250": "#2EC4B6" });
      const uk = pj(pt("uk")), eu = pj(pt("eu")), us = pj(pt("usa")), ind = pj(pt("india"));
      O(() => { arcLine(ind, us, P(t, B(73.2), 1.0) * (1 - f2), COL.y); arcLine(ind, uk, P(t, B(75.0), .8) * (1 - f2), GRN); arcLine(ind, eu, P(t, B(78.5), .8) * (1 - f2), "#2EC4B6"); });
      K.pin(uk, "", P(t, B(75.2), .35) * (1 - f2), GRN, -1); K.pin(eu, "", P(t, B(77.4), .35) * (1 - f2), COL.y, 1);
      O(() => { K.flagX("GB", 230, 1080, 110, P(t, B(75.3), .35) * (1 - f2)); K.flagX("EU", 540, 1080, 110, P(t, B(78.6), .35) * (1 - f2)); K.flagX("US", 850, 1080, 110, P(t, B(73.3), .35) * (1 - f2));
        lab("UK ✓", 230, 1170, 34, P(t, B(75.5), .3) * (1 - f2), GRN); lab("EU · 16 DEC", 540, 1170, 34, P(t, B(77.4), .3) * (1 - f2), COL.y); lab("US · 17%", 850, 1170, 34, P(t, B(73.5), .3) * (1 - f2));
        K.tag("NEXT REEL", 540, 720, P(t, B(81.4), .3) * (1 - f2)); }); } }
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(84.4), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 7, hookLabel: "INDIA-US DEAL" };
