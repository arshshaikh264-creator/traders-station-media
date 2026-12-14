// ===== Reel 10 · Stanford "Economic Growth Under Transformative AI" — machines that build machines =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, tw, rule, strike, flag, rng, lockup } from "./core.js";
let TL, bs, G, V, K, IMG, OV = [], CUTS = [];
const f = t => t - CUTS.reduce((s, [a, b]) => s + (a < t ? Math.min(b, t) - a : 0), 0);
const B = v => bs + f(v);
const O = fn => OV.push(fn);
const BEATS = [["b1", 0, 15.7, "200 SAAL KA RULE"], ["b2", 15.7, 24.8, "STANFORD PAPER"], ["b3", 24.8, 35.0, "ROBOTS x2"], ["b4", 35.0, 45.2, "ZERO?"], ["b5", 45.2, 51.3, "BONUS"],
  ["b6", 51.3, 60.2, "SIRF THEORY"], ["b7", 60.2, 74.0, "ASAR ABHI SE"], ["b8", 74.0, 83.1, "US DATA"], ["b9", 83.1, 98.8, "KYA KAREIN"], ["b10", 98.8, 999, "AAP BATAO"]];
function sections(tl) {
  CUTS = tl.cuts || []; bs = tl.bs;
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach(([n, a, b, lab], i) => s.push({ n, a: B(a), b: i === BEATS.length - 1 ? tl.duration : B(b), idx: i + 1, label: lab }));
  return s;
}
// headline stacks use body-relative cue times AFTER cuts; build them through f()
const h = (a, b, s, sz, c) => [f(a), b == null ? null : f(b), s, sz, c];
const HEADS = {};
const mkHeads = () => ({
  b1: [h(0, null, "200 SAAL", 44, "gr"), h(1.4, null, "EK HI RULE", 110, "w"), h(9.4, null, "~2% / SAAL", 70, "y")],
  b2: [h(15.7, null, "STANFORD · DIGITAL ECONOMY LAB", 40, "gr"), h(17.9, null, "MACHINES → MACHINES", 76, "w"), h(22.8, null, "RULE TOOT SAKTA HAI", 56, "r")],
  b3: [h(24.8, null, "SOCHO", 44, "gr"), h(25.7, null, "ROBOTS x2", 120, "y")],
  b4: [h(35.0, null, "INSAANON KA HISSA", 64, "w"), h(37.6, null, "→ ZERO?", 110, "r")],
  b5: [h(45.2, null, "MATLAB", 44, "gr"), h(46.3, null, "OVERTIME: ROBOT", 76, "w"), h(48.4, null, "BONUS: MAALIK", 76, "y")],
  b6: [h(51.3, null, "RUKO", 120, "y"), h(52.1, null, "ABHI SIRF THEORY", 64, "w")],
  b7: [h(60.2, null, "ASAR ABHI SE", 90, "w"), h(62.7, null, "STANFORD · AI JOBS STUDY", 40, "gr"), h(71.9, null, "−19%", 120, "r")],
  b8: [h(74.0, null, "USA KA DATA", 90, "w"), h(80.2, null, "PEHLA ASAR: NAYE LOG", 58, "y")],
  b9: [h(83.1, null, "KARNA KYA HAI?", 96, "y")],
  b10: [h(98.8, null, "AAP BATAO", 44, "gr"), h(99.6, null, "DARR YA EXCITEMENT?", 70, "w"), h(101.9, null, "FOLLOW", 110, "g")],
});
const HOOKH = {
  A: [[-0.6, null, "AI vs TUMHARI KAMAAI", 72, "w"]],
  B: [[-0.6, null, "ROBOTS BANAYENGE ROBOTS", 64, "w"]],
  C: [[-0.6, null, "200 SAAL PURANA RULE", 70, "w"]],
  D: [[-0.6, null, "QUIZ TIME!", 116, "y"]],
};
function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER; K = o.KIT; IMG = o.IMG; Object.assign(HEADS, mkHeads()); HEADS.hook = HOOKH[V]; K.init({ G, IMG, TL }); }
const pt = n => G.pts[n];
function camAt(t, keys) { let k = keys[0]; for (let i = 1; i < keys.length; i++) { const [t1] = keys[i]; if (t >= t1 - keys[i][4]) { const d = keys[i][4]; const u = eio((t - (t1 - d)) / d); k = [t, lerp(keys[i - 1][1], keys[i][1], u), lerp(keys[i - 1][2], keys[i][2], u), lerp(keys[i - 1][3], keys[i][3], u)]; if (t < t1) return { x: k[1], y: k[2], z: k[3] }; k = keys[i]; } } return { x: k[1], y: k[2], z: k[3] }; }
const out = (t, b, d = .3) => cl((b - t) / d);
const pp = (t, a, d = .45) => P(t, a, d);
const INK = () => K.S.chipInk || "#fff";
const TEALC = "#2EC4B6", ORG = "#FF9F43", US = "#3D5AFE", IND = "#D9822B";
const num = (s, cx, cy, sz, col, p, al = "center") => { if (p > 0) T(s, cx, cy, sz, col, { f: "HD", w: 900, al, ls: -.02, a: eo(p) }); };
const lab = (s, cx, cy, sz, p, col, al = "center") => { if (p > 0) T(s, cx, cy, sz, col || INK(), { f: "A", w: 400, al, ls: .03, a: eo(p) }); };
function mark(ok, cx, cy, s, p) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.lineCap = "round"; x.lineWidth = s * .16;
  x.strokeStyle = ok ? COL.g : COL.r; x.beginPath();
  if (ok) { x.moveTo(-s * .4, 0); x.lineTo(-s * .1, s * .3); x.lineTo(s * .45, -s * .35); } else { x.moveTo(-s * .35, -s * .35); x.lineTo(s * .35, s * .35); x.moveTo(s * .35, -s * .35); x.lineTo(-s * .35, s * .35); }
  x.stroke(); x.restore();
}
// ---------- drawn props ----------
function paper(cx, cy, w, p, rot = -.03) { // research-paper card (own drawing, no third-party art)
  if (p <= 0) return; const hh = w * 1.18, k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot * (2 - p)); x.scale(k, k);
  K.st(() => { x.beginPath(); x.rect(-w / 2, -hh / 2, w, hh); }, "#F7F4EC", .8);
  x.fillStyle = "#8C1515"; x.fillRect(-w / 2, -hh / 2, w, hh * .13);
  T("STANFORD", -w / 2 + 28, -hh / 2 + hh * .09, w * .07, "#fff", { f: "UI", w: 800, ls: .08 });
  T("DIGITAL ECONOMY LAB · WORKING PAPER", -w / 2 + 28, -hh / 2 + hh * .2, w * .036, "#8C1515", { f: "UI", w: 700, ls: .04 });
  ["Economic Growth", "Under Transformative", "AI"].forEach((s, i) => T(s, -w / 2 + 28, -hh / 2 + hh * (.3 + i * .075), w * .068, "#111", { f: "UI", w: 800, ls: -.01 }));
  T("Trammell & Korinek", -w / 2 + 28, -hh / 2 + hh * .53, w * .04, "#555", { f: "UI", w: 600, ls: 0 });
  x.fillStyle = "#D5D0C4"; for (let i = 0; i < 6; i++) x.fillRect(-w / 2 + 28, -hh / 2 + hh * (.6 + i * .055), (w - 56) * (i === 5 ? .55 : 1), hh * .018);
  x.restore();
}
function robot(cx, cy, s, col, p = 1, t = 0, ph = 0) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy + Math.sin(t * 4 + ph) * s * .03); x.scale(k * s / 100, k * s / 100);
  x.strokeStyle = "#ddd"; x.lineWidth = 5; x.beginPath(); x.moveTo(0, -62); x.lineTo(0, -78); x.stroke(); x.fillStyle = COL.r; x.beginPath(); x.arc(0, -82, 7, 0, 7); x.fill();
  K.st(() => { x.beginPath(); x.roundRect(-34, -62, 68, 48, 12); }, col, .7);
  x.fillStyle = "#0A0A0A"; x.beginPath(); x.arc(-13, -38, 7, 0, 7); x.arc(13, -38, 7, 0, 7); x.fill();
  K.st(() => { x.beginPath(); x.roundRect(-40, -8, 80, 62, 14); }, col, .7);
  x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(-16, 6, 32, 22);
  x.restore();
}
function people(cx, cy, s, col, p) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); K.icon("person", cx, cy, s, col, 0); x.restore(); }
function shareBar(cx, cy, w, hum, p, o = {}) { // INSAAN (salary) vs MACHINE MAALIK share of income
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const hh = 96, X0 = cx - w / 2;
  K.st(() => { x.beginPath(); x.roundRect(X0, cy - hh / 2, w, hh, 18); }, ORG, .7);
  if (hum > .003) { x.save(); x.beginPath(); x.roundRect(X0, cy - hh / 2, w, hh, 18); x.clip(); x.fillStyle = TEALC; x.fillRect(X0, cy - hh / 2, w * hum, hh); x.restore(); }
  lab(o.l || "INSAAN", X0 + 20, cy - hh / 2 - 22, 38, 1, TEALC, "left"); lab(o.r || "MACHINE MAALIK", X0 + w - 20, cy - hh / 2 - 22, 38, 1, ORG, "right");
  num(Math.round(hum * 100) + "%", X0 + Math.max(90, w * hum / 2), cy + 22, 56, "#0A0A0A", 1);
  x.restore();
}
function growth(cx, cy, w, hh, k, p, rocket = 0, t = 0) { // 200 years of ~steady 2% growth, then a rocket
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx - w / 2, cy - hh / 2); K.S.chartBg && K.S.chartBg(w, hh);
  const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push([u * w * .72, hh - 40 - (Math.exp(u * 1.8) - 1) / (Math.exp(1.8) - 1) * (hh * .45)]); }
  const m = Math.max(1, Math.floor(60 * k)); x.lineWidth = 9; x.lineJoin = "round"; x.strokeStyle = COL.g; x.beginPath(); for (let i = 0; i <= m; i++) i ? x.lineTo(...pts[i]) : x.moveTo(...pts[i]); x.stroke();
  if (rocket > 0) { const [ax, ay] = pts[60], e = eio(rocket); x.strokeStyle = COL.y; x.beginPath(); x.moveTo(ax, ay); x.quadraticCurveTo(ax + w * .15, ay - 10, ax + w * .24 * e, ay - (hh * .52) * e * e); x.stroke(); if (rocket < 1.2) K.rocket(ax + w * .24 * e, ay - (hh * .52) * e * e, -1.1, .9); }
  ["1825", "1925", "2025"].forEach((s, i) => T(s, 20 + i * w * .34, hh - 10, 30, K.S.chartInk || "#fff", { f: "UI", w: 700, ls: 0, a: .7 }));
  x.restore();
}
function jobsChart(cx, cy, w, hh, k, p, gap = 0) { // AI-exposed jobs: 22-25 vs baaki (index, illustrative of the reported gap)
  if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx - w / 2, cy - hh / 2); K.S.chartBg && K.S.chartBg(w, hh);
  T("AI-EXPOSED JOBS · EMPLOYMENT", 24, 50, 34, K.S.chartInk || "#fff", { f: "UI", w: 800, ls: .02 });
  const line = (fn, col, lw) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); const m = Math.max(1, Math.floor(50 * k)); for (let i = 0; i <= m; i++) { const u = i / 50, X = 30 + u * (w - 60), Y = fn(u); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); };
  const y0 = hh * .45; line(u => y0 - u * hh * .1, "rgba(255,255,255,.75)", 7); line(u => y0 + Math.max(0, u - .15) * hh * .35, COL.r, 9);
  if (k > .9) { T("BAAKI", w - 30, y0 - hh * .1 - 18, 32, "#fff", { f: "UI", w: 800, al: "right", ls: 0 }); T("22–25 SAAL", w - 30, y0 + hh * .3 + 46, 32, COL.r, { f: "UI", w: 800, al: "right", ls: 0 }); }
  if (gap > 0) { const X = w - 70; x.strokeStyle = COL.y; x.lineWidth = 5; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(X, y0 - hh * .085); x.lineTo(X, y0 - hh * .085 + (hh * .38) * eo(gap)); x.stroke(); x.setLineDash([]); }
  T("Source: Stanford Digital Economy Lab (rev. Aug 2026) · US payroll data", 24, hh - 18, 22, "rgba(255,255,255,.55)", { f: "UI", w: 600, ls: 0 });
  x.restore();
}
function safe(cx, cy, s, p, coins = 0) { // tijori
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.roundRect(-s / 2, -s / 2, s, s * .9, 16); }, "#5C6670", .9);
  x.strokeStyle = "#2A2F35"; x.lineWidth = 8; x.beginPath(); x.arc(0, -s * .05, s * .2, 0, 7); x.stroke(); x.fillStyle = COL.y; x.beginPath(); x.arc(0, -s * .05, s * .06, 0, 7); x.fill();
  for (let i = 0; i < Math.floor(coins * 6); i++) { x.fillStyle = COL.y; x.beginPath(); x.ellipse(-s * .3 + (i % 3) * s * .3, -s * .62 - Math.floor(i / 3) * 22, 34, 12, 0, 0, 7); x.fill(); x.strokeStyle = "#B8860B"; x.lineWidth = 3; x.stroke(); }
  x.restore();
}
function piggy(cx, cy, s, p, t) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  K.st(() => { x.beginPath(); x.ellipse(0, 0, s * .55, s * .42, 0, 0, 7); }, "#F58FB0", .8); x.fillStyle = "#0A0A0A"; x.beginPath(); x.arc(s * .22, -s * .1, 7, 0, 7); x.fill(); x.fillStyle = "#333"; x.fillRect(-s * .12, -s * .44, s * .24, 8);
  const c = (t * 1.2) % 1; x.fillStyle = COL.y; x.beginPath(); x.ellipse(0, -s * .44 - (1 - c) * 90, 26, 10, 0, 0, 7); x.fill(); x.restore(); }
function bars(cx, cy, w, hh, p, t, t0) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); for (let i = 0; i < 4; i++) { const q = eo(P(t, t0 + i * .25, .5)), bh = (30 + i * 40) * q; x.fillStyle = i === 3 ? COL.g : "rgba(57,255,20,.55)"; x.fillRect(cx - w / 2 + i * (w / 4) + 14, cy + hh / 2 - bh, w / 4 - 28, bh); } x.restore(); }
function robotGrid(t, cx, cy, n, p, col) { // each icon = 25 robots
  if (p <= 0) return; const per = n <= 8 ? 4 : 8, s = n <= 8 ? 120 : n <= 16 ? 92 : 70, gx = n <= 8 ? 150 : n <= 16 ? 110 : 96, gy = n <= 8 ? 170 : 120;
  const rows = Math.ceil(n / per);
  for (let i = 0; i < n; i++) { const r = Math.floor(i / per), c = i % per, X = cx + (c - (per - 1) / 2) * gx, Y = cy + (r - (rows - 1) / 2) * gy; robot(X, Y + 40, s, col, cl(p * 2 - i / n), t, i); }
}
function draw(t, sec) {
  OV = []; const n = sec.n;
  K.bg(t, sec);
  // ================= HOOKS =================
  if (n === "hook") {
    if (V === "A") {
      const s2 = P(t, 3.4, .4), s3 = P(t, 6.2, .4);
      O(() => { paper(540, 900, 420, pp(t, -.4) * (1 - s2)); });
      O(() => { const p = s2 * (1 - s3); if (p > 0) { robot(380, 930, 190, "#9FB4C7", p, t); robot(700, 930, 190 * eo(P(t, 4.9, .4)), "#9FB4C7", P(t, 4.9, .4), t, 1); K.big("→", 540, 900, 130, COL.y, P(t, 4.6, .3), 0); } });
      O(() => { if (s3 > 0) { lockup("KAMAAI", "zero?", 540, 900, 170, s3, { q: P(t, 7.8, .5) }); shareBar(540, 1120, 760, lerp(.6, .03, eio(P(t, 7.0, 1.6))), P(t, 6.6, .4)); } });
    }
    if (V === "B") {
      const s2 = P(t, 3.2, .4), s3 = P(t, 5.2, .35);
      O(() => { const p = pp(t, -.3) * (1 - s2); if (p > 0) { robot(330, 960, 210, "#9AF3FF", p, t); robot(560, 960, 210, "#FF9BEA", P(t, 1.6, .35) * (1 - s2), t, 2); robot(780, 960, 150, "#9AF3FF", P(t, 2.3, .35) * (1 - s2), t, 3); } });
      O(() => { const p = s2 * (1 - s3); if (p > 0) growth(540, 930, 820, 440, 1, p, P(t, 3.6, 1.2), t); });
      O(() => { if (s3 > 0) lockup("SALARY", "kya hoga?", 540, 940, 170, s3, { q: P(t, 5.6, .5) }); });
      O(() => K.stamp("STANFORD", 540, 1160, P(t, 6.6, .3), -.04, 56));
    }
    if (V === "C") {
      const s2 = P(t, 3.0, .4);
      O(() => { const p = pp(t, -.4) * (1 - s2); if (p > 0) { lockup("200 SAAL", "purana rule", 540, 900, 190, p, { q: P(t, .9, .5) }); } });
      O(() => { const p = P(t, 2.0, .25) * (1 - s2); if (p > 0) { x.save(); x.strokeStyle = COL.r; x.lineWidth = 12; x.beginPath(); x.moveTo(240, 910); x.lineTo(lerp(240, 840, eo(p)), lerp(910, 850, eo(p))); x.stroke(); x.restore(); } });
      O(() => { if (s2 > 0) { shareBar(540, 1000, 760, lerp(.6, .05, eio(P(t, 4.9, 1.3))), s2); lab("TUMHARI KAMAAI", 540, 860, 60, s2, COL.y); } });
    }
    if (V === "D") {
      O(() => { const p = P(t, 1.4, .35) * out(t, 7.6); if (p > 0) { robot(400, 930, 180, "#F2E6CF", p, t); robot(680, 930, 180, "#F2E6CF", P(t, 2.9, .35) * out(t, 7.6), t, 1); K.big("→", 540, 900, 110, COL.y, P(t, 2.6, .3) * out(t, 7.6), 0); } });
      O(() => K.quiz(540, 1000, P(t, 7.6, .35), t, t > 8.2 && t < 9.2 ? 0 : t >= 9.2 && t < 9.9 ? 1 : t >= 9.9 ? 2 : -1, 7.6, [["A", "DOUBLE"], ["B", "SAME"], ["C", "ZERO"]]));
    }
  }
  // ================= BODY =================
  if (n === "b1") {
    const s2 = P(t, B(7.2), .4), s3 = P(t, B(11.5), .4);
    O(() => { const p = pp(t, B(0)) * (1 - s2); if (p > 0) { K.icon("gear", 360, 920, 220 * eo(p), "#8A939E", t * .8); people(720, 930, 200, TEALC, P(t, B(4.9), .4) * (1 - s2)); lab("MACHINE", 360, 1100, 44, p); lab("+ INSAAN", 720, 1100, 44, P(t, B(5.4), .4) * (1 - s2), TEALC); } });
    O(() => { const p = s2 * (1 - s3); growth(540, 930, 820, 420, eo(P(t, B(7.4), 3)), p, 0, t); num("~2%", 820, 820, 110, COL.y, P(t, B(10.1), .35) * (1 - s3)); });
    O(() => { if (s3 > 0) { shareBar(540, 960, 800, .6, s3); lab("PAKKA HISSA → SALARY", 540, 1130, 46, P(t, B(13.7), .35), COL.y); } });
  }
  if (n === "b2") {
    const s2 = P(t, B(17.8), .4);
    O(() => paper(540, 900, 440, pp(t, B(15.8)) * (1 - s2)));
    O(() => { if (s2 > 0) { robot(330, 930, 200, "#9FB4C7", s2, t); robot(750, 930, 200 * eo(P(t, B(20.6), .4)), "#C9D6E3", P(t, B(20.6), .4), t, 1); K.big("→", 540, 900, 130, COL.y, P(t, B(20.4), .3), 0); mark(false, 540, 1070, 80, P(t, B(19.9), .3)); lab("ZERO INSAAN", 540, 1150, 40, P(t, B(20.1), .3), COL.r); } });
    O(() => K.stamp("RULE BREAK", 540, 760, P(t, B(23.6), .3), -.05, 54));
  }
  if (n === "b3") {
    const cnt = t < B(26.7) ? 4 : t < B(28.2) ? 8 : t < B(29.1) ? 16 : 32; const k = t < B(26.7) ? P(t, B(25.6), .5) : t < B(28.2) ? P(t, B(27.5), .5) : t < B(29.1) ? P(t, B(28.4), .5) : P(t, B(29.6), .5);
    const s2 = P(t, B(30.4), .35), s3 = P(t, B(32.8), .4);
    O(() => { const p = pp(t, B(25.4)) * (1 - s3); if (p > 0) { robotGrid(t, 540, 930, cnt, Math.max(.5, k) * p, V === "B" ? "#9AF3FF" : V === "D" ? "#F2E6CF" : "#9FB4C7"); num(String(cnt * 25), 860, 760, 120, COL.y, p * (1 - s2)); } });
    O(() => { if (s2 > 0 && s3 < 1) { [["SALARY", B(30.8)], ["CHHUTTI", B(31.3)], ["APPRAISAL", B(32.1)]].forEach(([s, ts], i) => { const q = P(t, ts, .3) * (1 - s3); if (q > 0) K.stamp("NO " + s, 540 + (i - 1) * 120, 830 + i * 120, q, -.06 + i * .05, 46); }); } });
    O(() => { if (s3 > 0) growth(540, 930, 820, 440, 1, s3, P(t, B(33.0), 1.6), t); });
  }
  if (n === "b4") {
    const s2 = P(t, B(40.7), .4);
    O(() => { const p = pp(t, B(35.1)) * (1 - s2); if (p > 0) { shareBar(540, 960, 820, lerp(.6, .02, eio(P(t, B(37.0), 3.0))), p); K.burst("ZERO?", 790, 760, 120, P(t, B(38.7), .3) * (1 - s2), COL.r, "#fff", 52); } });
    O(() => { if (s2 > 0) { safe(540, 960, 300, s2, cl((t - B(42.3)) / 1.6)); lab("MAALIKON KI TIJORI", 540, 1180, 50, P(t, B(43.0), .35), COL.y); } });
  }
  if (n === "b5") {
    const s2 = P(t, B(48.1), .35);
    O(() => { robot(330, 950, 230, V === "B" ? "#9AF3FF" : "#9FB4C7", pp(t, B(45.3)), t); lab("OVERTIME", 330, 1150, 48, P(t, B(46.4), .3)); K.icon("moon", 330, 720, 90 * eo(P(t, B(46.8), .3)), COL.y, 0); });
    O(() => { if (s2 > 0) { people(760, 920, 230, ORG, s2); K.burst("BONUS", 790, 690, 110, P(t, B(48.5), .3), COL.y, "#111", 46); lab("MAALIK", 760, 1150, 48, P(t, B(49.5), .3), ORG); } });
  }
  if (n === "b6") {
    O(() => { const p = pp(t, B(51.3), .3); if (p > 0) { K.icon("shield", 540, 900, 360 * back(p), COL.y, 0); lab("RUKO", 540, 900, 56, p, "#111"); } });
    O(() => K.stamp("THEORY · NOT PREDICTION", 540, 1150, P(t, B(53.6), .3), -.04, 44));
  }
  if (n === "b7") {
    const s2 = P(t, B(64.8), .4);
    O(() => paper(540, 880, 400, pp(t, B(62.6)) * (1 - s2), .03));
    O(() => { if (s2 > 0) { jobsChart(540, 900, 860, 480, eo(P(t, B(65.2), 2.4)), s2, P(t, B(71.9), .8)); K.tag("22–25 SAAL", 300, 1070, P(t, B(67.9), .35)); } });
    O(() => { const p = P(t, B(60.2), .3) * out(t, B(62.6)); if (p > 0) { K.icon("chart", 540, 930, 240 * back(p), COL.r, 0); } });
  }
  if (n === "b8") {
    const s2 = P(t, B(80.1), .4);
    { const m = pp(t, B(74.0), .4) * (1 - s2); if (m > 0) { const cam = camAt(t, [[B(74), 900, 920, .42, 1], [B(76.5), 420, 880, 1.1, 2.0]]); const pj = K.map(cam, { "840": US, "356": IND }, eo(m));
      K.pin(pj(pt("stanford")), "STANFORD", P(t, B(75.4), .35) * m, COL.r, 1);
      O(() => K.flagX("US", 280, 1150, 140, P(t, B(74.4), .35) * m)); O(() => K.flagX("IN", 800, 1150, 140, P(t, B(76.0), .35) * m));
      O(() => K.stamp("EARLY SIGNAL", 540, 760, P(t, B(77.3), .3) * m, -.04, 46)); } }
    O(() => { if (s2 > 0) { for (let i = 0; i < 5; i++) people(260 + i * 140, 900, 120, i < 2 ? COL.r : "#7C7C78", P(t, B(80.3) + i * .08, .3)); lab("NAYE LOG", 330, 1090, 48, P(t, B(81.5), .3), COL.r); } });
  }
  if (n === "b9") {
    const s2 = P(t, B(89.1), .4), s3 = P(t, B(94.3), .4);
    O(() => { const p = pp(t, B(84.3)) * (1 - s2); if (p > 0) { people(380, 930, 200, TEALC, p); robot(700, 950, 200, "#9FB4C7", P(t, B(85.6), .35) * (1 - s2), t); K.tag("AI KE SAATH ✓", 540, 1150, P(t, B(86.4), .35) * (1 - s2)); mark(false, 540, 760, 100, P(t, B(87.9), .3) * (1 - s2)); } });
    O(() => { const p = s2 * (1 - s3); if (p > 0) { [["EK SALARY NAHI", B(89.3)], ["SAVING", B(92.3)], ["INVESTING", B(93.0)]].forEach(([s, ts], i) => { const q = P(t, ts, .35) * (1 - s3); mark(true, 200, 820 + i * 150, 90, q); if (q > 0) T(s, 270, 850 + i * 150, 56, COL.w, { f: "A", w: 400, ls: .02, a: eo(q) }); }); } });
    O(() => { if (s3 > 0) { lockup("MAALIK", "machine ka share", 540, 880, 200, s3, { q: P(t, B(96.6), .5) }); bars(540, 1060, 520, 180, P(t, B(95.0), .4), t, B(95.2)); } });
  }
  if (n === "b10") {
    const f2 = P(t, B(101.8), .4);
    O(() => { const p = pp(t, B(98.9)) * (1 - f2); if (p > 0) { lockup("AI", "darr ya excitement?", 540, 880, 260, p, { q: P(t, B(99.8), .5) }); K.bubble("COMMENT\nKARO", 760, 1120, 340, 140, P(t, B(99.2), .35) * (1 - f2), 660, 1040, 42); } });
    O(() => K.follow(540, 880, f2, t));
    O(() => { if (f2 > 0) lockup("TRADERS", "station", 540, 1120, 110, f2, { q: P(t, B(102.4), .5) }); });
  }
  K.compose(t, sec);
  for (const fn of OV) fn();
}
function post(t, sec) { K.post(t, sec); }
export default { init, draw, post, HEADS, sections, total: 10, hookLabel: "AI vs KAMAAI" };
