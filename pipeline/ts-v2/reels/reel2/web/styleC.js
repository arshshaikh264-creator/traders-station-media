// ===== Film C · COMIC-HISTORY × Swiss motion =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, MT, MTio, tw, rule, strike, circle, star, flag, icon, ipath, fmt, rng } from "./core.js";
let TL, bs, es, G, paths, HT;
const B = v => bs + v, E = v => es + v;
const INK = "#0A0A0A", PAPER = "#F4EFE2";
const HEADS = {
  hook: [[0.1, null, "ONE COUNTRY.", 120, "w"], [2.2, null, "HALF OF INDIA CAN'T FIND IT", 42, "gr"], [4.9, null, "→ YOUR TRADING SCREEN", 50, "g"]],
  end: [[0.1, null, "THE HIDDEN", 96, "gr"], [0.4, null, "DOOR.", 150, "w"], [4.9, null, "COMMENT ↓ YOUR SECTOR", 50, "g"], [7.3, null, "FOLLOW → 16.12 UPDATE", 50, "w"]],
};
const CHAP = { b1: "CH.1 · PRAGUE, 10–11 DEC", b2: "CH.2 · MEANWHILE…", b3: "CH.3 · THE LEDGER", b4: "CH.4 · THE DOOR", b5: "CH.5 · THE PACT", b6: "CH.6 · THE PROMISE", b7: "CH.7 · SNIP!", b8: "CH.8 · PLOT TWIST", b9: "CH.9 · THE MORAL", end: "EPILOGUE" };
function init(o) {
  TL = o.TL; bs = TL.bs; es = TL.es; G = o.GEO;
  paths = G.countries.filter(c => c.c[0] > 850 && c.c[0] < 1300 && c.c[1] > 480 && c.c[1] < 820).map(c => ({ ...c, p: new Path2D(c.d) }));
  // halftone texture, rendered once
  HT = document.createElement("canvas"); HT.width = W; HT.height = H; const h = HT.getContext("2d");
  for (let yy = 0; yy < H; yy += 22) for (let xx = (yy / 22 % 2) * 11; xx < W; xx += 22) { const r = 2.6 * (0.35 + 0.65 * (yy / H)); h.beginPath(); h.arc(xx, yy, r, 0, 7); h.fillStyle = "#1B1B1B"; h.fill(); }
}
// sticker outline: white halo + black ink + fill
function stk(build, fill, s = 1) { x.lineJoin = "round"; x.lineCap = "round"; build(); x.lineWidth = 16 / s; x.strokeStyle = PAPER; x.stroke(); x.lineWidth = 7 / s; x.strokeStyle = INK; x.stroke(); x.fillStyle = fill; x.fill("evenodd"); }
function stIcon(n, cx, cy, s, fill, rot = 0, a = 1) { if (s <= 1) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s / 100, s / 100); x.translate(-50, -50); const p = ipath(n);
  x.lineJoin = "round"; x.lineWidth = 16 * 100 / s; x.strokeStyle = PAPER; x.stroke(p); x.lineWidth = 7 * 100 / s; x.strokeStyle = INK; x.stroke(p); x.fillStyle = fill; x.fill(p, "evenodd"); x.restore(); }
function burst(cx, cy, r, p, fill, text, tc = INK, sz = 70, rot = -.08, n = 14) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
  stk(() => { x.beginPath(); const R0 = rng(n * 7); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * .62 : r * (.92 + R0() * .16); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); } x.closePath(); }, fill);
  if (text) T(text, 0, sz * .36, sz, tc, { f: "A", w: 400, al: "center", ls: .01 }); x.restore();
}
function bubble(cx, cy, w, h, p, text, tx, ty, sz = 52) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  stk(() => { x.beginPath(); x.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); x.moveTo(-w * .12, h * .38); x.lineTo((tx - cx), (ty - cy)); x.lineTo(w * .1, h * .42); }, "#FFFFFF");
  x.beginPath(); x.ellipse(0, 0, w / 2 - 4, h / 2 - 4, 0, 0, 7); x.fillStyle = "#FFFFFF"; x.fill();
  T(text, 0, sz * .36, sz, INK, { f: "A", w: 400, al: "center", ls: .01 }); x.restore();
}
function speed(cx, cy, p, col = "#2A2A2A") { if (p <= 0) return; x.save(); x.globalAlpha = (1 - p) * .9; x.strokeStyle = col; x.lineWidth = 6; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r0 = 160 + p * 260, r1 = r0 + 140; x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); x.stroke(); } x.restore(); }
function rays(cx, cy, p, col = COL.y) { if (p <= 0) return; x.save(); x.globalAlpha = .22 * p; x.fillStyle = col; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + p * .3; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, 700, a, a + .12); x.closePath(); x.fill(); } x.restore(); }
function wave(kind, cx, cy, w, t, ph = 0) { // waving flag on a pole, comic outline
  const h = w * 2 / 3; x.save(); x.fillStyle = PAPER; x.fillRect(cx - 7, cy - 10, 10, h + 190); x.fillStyle = INK; x.fillRect(cx - 4, cy - 10, 4, h + 190);
  const sl = 24; for (let i = 0; i < sl; i++) { const u = i / sl, dy = Math.sin(t * 5 + u * 5 + ph) * 10 * u; x.save(); x.beginPath(); x.rect(cx + u * w, cy - 20, w / sl + 1, h + 40); x.clip(); x.translate(0, dy); flag(kind, cx, cy, w); x.restore(); }
  x.restore();
}
function cmap(cx, cy, z, t, hiCZ, euP) {
  x.save(); x.translate(cx, cy); x.scale(z, z); x.translate(-1070, -650);
  for (const c of paths) { x.fillStyle = c.id === "203" && hiCZ > 0 ? `rgba(255,59,31,${hiCZ})` : c.eu && euP > 0 ? `rgba(61,90,254,${euP * .9})` : "#262626"; x.fill(c.p);
    x.lineWidth = 2.2 / z; x.strokeStyle = PAPER; x.globalAlpha = .55; x.stroke(c.p); x.globalAlpha = 1; }
  x.restore();
}
function draw(t, sec) {
  const n = sec.n; x.drawImage(HT, 0, 0);
  const enter = P(t, sec.a, .5); speed(540, 930, enter);
  if (n === "hook") {
    cmap(540, 930, 3.2, t, 0, 0);
    // magnifier sweeps the map
    const k = P(t, .3, 3.6), mx = 540 + Math.sin(k * 5) * 230, my = 930 + Math.cos(k * 4) * 120;
    x.save(); x.translate(mx, my); stk(() => { x.beginPath(); x.arc(0, 0, 90, 0, 7); }, "rgba(255,255,255,.12)"); x.rotate(.8); stk(() => { x.beginPath(); x.rect(84, -16, 130, 32); }, COL.y); x.restore();
    burst(800, 760, 110, P(t, 2.6, .5) * (1 - P(t, 4.6, .3)), COL.y, "WHERE?!", INK, 52);
    if (t > 4.6) { const p = P(t, 4.9, .6); stIcon("bubble", 0, 0, 0, "#fff");
      x.save(); x.translate(540, 980); x.scale(back(p), back(p)); stk(() => { x.beginPath(); x.roundRect(-230, -150, 460, 300, 26); }, "#111"); for (let i = 0; i < 7; i++) { const up = [1, 1, 0, 1, 0, 1, 1][i], hh = 40 + ((i * 37) % 70); x.fillStyle = up ? COL.g : COL.r; x.fillRect(-190 + i * 56, 60 - hh - i * 14 + (up ? 0 : 20), 30, hh); x.fillRect(-176 + i * 56, 60 - hh - i * 14 - 14 + (up ? 0 : 20), 2, hh + 28); } x.restore();
      burst(820, 820, 95, P(t, 6.4, .4), COL.g, "ZAP!", INK, 56); }
  }
  if (n === "b1") {
    cmap(540, 930, 3.0, t, P(t, B(2.1), .6) * .9, 0);
    const pi = P(t, B(.4), .6), pc = P(t, B(1.3), .6);
    if (pi > 0) { x.save(); x.translate(0, (1 - back(pi)) * 300); wave("IN", 120, 760, 230, t); x.restore(); bubble(330, 690, 300, 130, P(t, B(.9), .4), "NAMASTE!", 250, 760, 50); }
    if (pc > 0) { x.save(); x.translate(0, (1 - back(pc)) * 300); wave("CZ", 720, 760, 230, t, 1.3); x.restore(); bubble(790, 650, 250, 120, P(t, B(1.8), .4), "AHOJ!", 790, 750, 54); }
    burst(540, 1080, 170, P(t, B(4.4), .5), COL.y, "PARTNERS!", INK, 62);
  }
  if (n === "b2") {
    const p = P(t, B(6.6), .6); x.save(); x.translate(380, 940); x.rotate(-.06); x.scale(back(p), back(p));
    stk(() => { x.beginPath(); x.roundRect(-190, -210, 380, 420, 18); }, PAPER); x.fillStyle = COL.r; x.fillRect(-186, -206, 372, 90);
    T("DEC", 0, -140, 64, "#fff", { f: "A", w: 400, al: "center" }); T("16", 0, 150, 250, INK, { f: "A", w: 400, al: "center" });
    const ring = eo(P(t, B(7.6), .8)); x.strokeStyle = COL.r; x.lineWidth = 12; x.beginPath(); for (let i = 0; i <= 80 * ring; i++) { const a = -1.2 + i / 80 * Math.PI * 2.15, r = 150 + Math.sin(i * .7) * 6; x.lineTo(Math.cos(a) * r * 1.05, 40 + Math.sin(a) * r * .9); } x.stroke(); x.restore();
    burst(800, 820, 120, P(t, B(8.6), .5), COL.b, "BRUSSELS", "#fff", 40, .08);
    burst(820, 1080, 110, P(t, B(10.1), .5), COL.r, "?", "#fff", 140);
    const q = P(t, B(11.1), .4); if (q > 0) { x.save(); x.translate(L, 1196); x.transform(1, 0, -.2, 1, 0, 0); T("TO BE CONTINUED…", 0, 0, 52, COL.y, { f: "A", w: 400, a: eo(q) }); x.restore(); }
  }
  if (n === "b3") {
    const p1 = P(t, B(15.8), .6), p2 = P(t, B(17.6), .7);
    stIcon("bag", 290, 1010, 300 * back(p1), "#C9A227"); if (p1 > .5) { T("$4B", 290, 1060, 84, INK, { f: "A", w: 400, al: "center" }); T("2025", 290, 1210, 40, COL.gr, { f: "A", w: 400, al: "center" }); }
    stIcon("bag", 740, 950, 430 * back(p2), COL.g); if (p2 > .5) { T("$8B", 740, 1020, 120, INK, { f: "A", w: 400, al: "center" }); T("2030 TARGET", 740, 1210, 40, COL.gr, { f: "A", w: 400, al: "center" }); }
    burst(560, 760, 100, P(t, B(19.3), .4), COL.y, "2×!", INK, 80, .12);
  }
  if (n === "b4") {
    if (t < B(24.9)) { const p = P(t, B(21.3), .5); stIcon("bag", 420, 1040, 150 * back(p), "#C9A227"); if (p > .5) T("$4B", 420, 1062, 44, INK, { f: "A", w: 400, al: "center" }); bubble(720, 880, 320, 140, P(t, B(22.3), .4), "CHHOTA?", 480, 980, 58); }
    else {
      const op = eio(P(t, B(25.3), .7)); rays(540, 920, P(t, B(25.3), .6));
      // EU ring of stars behind the door
      const ps = P(t, B(26.1), .8); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 - 1.57; const k = back(P(t, B(26.1) + i * .1, .4)); if (k <= 0) continue; x.save(); x.translate(540 + Math.cos(a) * 250, 920 + Math.sin(a) * 250); x.scale(k, k); stk(() => star(0, 0, 34, 15), COL.y); x.restore(); }
      x.save(); x.translate(540, 920); stk(() => { x.beginPath(); x.rect(-120, -200, 240, 400); }, INK);
      x.scale(1 - op * .85, 1); stk(() => { x.beginPath(); x.rect(-120, -200, 240, 400); }, COL.r); if (op < .5) { circle(80, 10, 14, COL.y); } x.restore();
      burst(820, 1120, 110, P(t, B(28.0), .45), COL.b, "27!", "#fff", 90);
      const cnt = Math.round(27 * cl(P(t, B(26.1), 2.2))); if (cnt > 0 && t < B(28)) T(String(cnt), R, 1215, 130, COL.w, { w: 900, al: "right" });
    }
  }
  if (n === "b5") {
    const S = [["car", 31.6, COL.w], ["plane", 32.4, COL.w], ["train", 33.3, COL.w], ["shield", 34.1, COL.r]];
    S.forEach(([ic, tt, c], i) => { const p = P(t, B(tt), .45); if (p <= 0) return; const cx = 175 + i * 243, cy = 820 + (i % 2) * 40; stIcon(ic, cx, cy, 160 * back(p), c, (i % 2 ? .08 : -.08)); burst(cx + 60, cy - 80, 40, p, COL.y, "", INK, 1); });
    const pb = P(t, B(35.5), .5); if (pb > 0) { MT("BUYER", L, 1110, 110, COL.gr, pb); strike(L, 1070, tw("BUYER", 110), P(t, B(36.9), .3)); }
    burst(720, 1060, 150, P(t, B(37.4), .45), COL.g, "PARTNER!", INK, 58);
  }
  if (n === "b6") {
    const p = P(t, B(39.2), .6); x.save(); x.translate(540, 960); x.rotate(-.05 + (1 - eo(p)) * 1.2); x.scale(eo(p), eo(p));
    stk(() => { x.beginPath(); x.rect(-330, -230, 660, 460); }, PAPER);
    T("THE TRADERS TIMES", 0, -170, 46, INK, { f: "A", w: 400, al: "center" }); x.fillStyle = INK; x.fillRect(-300, -150, 600, 4);
    T("INDIA–EU FTA", -300, -60, 92, INK, { f: "A", w: 400 }); T("SIGNING · 16 DEC · BRUSSELS", -300, -10, 34, "#555", { f: "A", w: 400 });
    x.fillStyle = "#BDB6A6"; for (let i = 0; i < 6; i++) { x.fillRect(-300, 30 + i * 30, 280, 12); x.fillRect(20, 30 + i * 30, 280 - (i === 5 ? 120 : 0), 12); }
    T("ILLUSTRATION", 300, 214, 20, "#8A8478", { w: 700, al: "right", ls: .1 }); x.restore();
    flag("IN", 60, 1150, 120, P(t, B(40.4))); flag("EU", 900, 1150, 120, P(t, B(41.8)));
    burst(800, 760, 140, P(t, B(47.6), .45), COL.g, "ZERO DUTY!", INK, 44, .1);
  }
  if (n === "b7") {
    const rows = [["shirt", "TEXTILES", 16, 49.2, 51.3, 790], ["bag", "LEATHER", 17, 52.1, 53.9, 1060]];
    for (const [ic, lb, v, t0, tz, y] of rows) { const p = P(t, B(t0), .5); if (p <= 0) continue;
      stIcon(ic, 160, y, 160 * back(p), COL.w, -.06); T(lb, 270, y - 20, 64, COL.w, { f: "A", w: 400, a: p });
      const snip = P(t, B(tz) - .3, .3); const zero = snip >= 1;
      x.save(); x.translate(800, y); x.rotate(zero ? .06 : -.06); x.scale(back(p), back(p)); stk(() => { x.beginPath(); x.moveTo(-150, -70); x.lineTo(110, -70); x.lineTo(160, 0); x.lineTo(110, 70); x.lineTo(-150, 70); x.closePath(); x.moveTo(110, -12); x.arc(100, 0, 12, 0, 7); }, zero ? COL.g : COL.r);
      T(zero ? "0%" : v + "%", -20, 36, 100, zero ? INK : "#fff", { f: "A", w: 400, al: "center" }); x.restore();
      if (snip > 0 && snip < 1) { x.save(); x.strokeStyle = COL.y; x.lineWidth = 8; x.setLineDash([16, 12]); x.beginPath(); x.moveTo(640, y - 90); x.lineTo(640 + snip * 330, y + 90); x.stroke(); x.restore(); }
      burst(620, y - 70, 70, P(t, B(tz) - .1, .35) * (1 - P(t, B(tz) + 1.2, .3)), COL.y, "SNIP!", INK, 36); }
  }
  if (n === "b8") {
    rays(540, 930, P(t, B(55), .5), COL.b);
    // big comic arrow EU → India
    const p = eo(P(t, B(56.6), 1.2)); x.save(); x.translate(540, 940); x.rotate(.35);
    stk(() => { const L2 = 560 * p; x.beginPath(); x.moveTo(-280, -40); x.lineTo(-280 + L2 - 80, -40); x.lineTo(-280 + L2 - 80, -90); x.lineTo(-280 + L2 + 20, 0); x.lineTo(-280 + L2 - 80, 90); x.lineTo(-280 + L2 - 80, 40); x.lineTo(-280, 40); x.closePath(); }, COL.b); x.restore();
    flag("EU", 150, 700, 150, P(t, B(55))); flag("IN", 780, 1060, 150, P(t, B(55.4)));
    burst(800, 760, 120, P(t, B(57.9), .45), COL.y, "93%", INK, 78);
    stIcon("gear", 330, 1060, 120 * back(P(t, B(60.8), .4)), "#9AA9FF", t * .8); stIcon("car", 520, 1080, 130 * back(P(t, B(61.6), .4)), COL.w);
  }
  if (n === "b9") {
    const p1 = P(t, B(65.2), .4), f = eio(P(t, B(65.7), .9));
    if (p1 > 0) { x.save(); x.translate(260 + f * 120, 900 + f * 420); x.rotate(f * 4); x.scale(back(p1) * (1 - f * .5), back(p1) * (1 - f * .5)); stk(() => { x.beginPath(); const R0 = rng(3); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = 90 + R0() * 30; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }, "#BDBDBD"); T("NEWS", 0, 14, 40, INK, { f: "A", w: 400, al: "center" }); x.restore(); }
    const p2 = P(t, B(66.1), .5); if (p2 > 0) { x.save(); x.translate(560, 930); x.scale(back(p2), back(p2)); stk(() => { x.beginPath(); x.arc(0, 0, 130, 0, 7); }, "rgba(57,255,20,.25)"); T("SECTOR", 0, 22, 64, COL.g, { f: "A", w: 400, al: "center" }); x.rotate(.8); stk(() => { x.beginPath(); x.rect(126, -22, 170, 44); }, COL.y); x.restore(); }
    const p3 = P(t, B(68.3), .5); if (p3 > 0) { stIcon("build", 860, 1080, 220 * back(p3), PAPER); x.save(); x.translate(860, 1110); x.rotate(-.2); T("PENDING", 0, 0, 56, COL.r, { f: "A", w: 400, al: "center", a: eo(P(t, B(68.8), .3)) }); x.restore(); }
  }
  if (n === "end") {
    const p = P(t, E(.1), .6); cmap(540, 940, 3.0, t, .95, .55 * p);
    const k = P(t, E(2.5), .6); rays(560, 900, k); if (k > 0) stIcon("build", 560, 900, 0, "#fff");
    burst(780, 790, 110, P(t, E(2.6), .45), COL.y, "OPEN!", INK, 54);
    const p2 = P(t, E(4.9), .45); stIcon("bubble", 230, 1120, 150 * back(p2), COL.g, -.08);
    const p3 = P(t, E(7.3), .45); stIcon("person", 850, 1120, 150 * back(p3), COL.w, .08);
  }
  fadeEdges();
}
function fadeEdges() { let g = x.createLinearGradient(0, 330, 0, 620); g.addColorStop(0, COL.bg); g.addColorStop(1, "rgba(10,10,10,0)"); x.fillStyle = g; x.fillRect(0, 0, W, 620);
  x.fillStyle = COL.bg; x.fillRect(0, 0, W, 330); g = x.createLinearGradient(0, 1240, 0, 1400); g.addColorStop(0, "rgba(10,10,10,0)"); g.addColorStop(1, COL.bg); x.fillStyle = g; x.fillRect(0, 1240, W, 680);

  { let g = x.createLinearGradient(0, 0, 110, 0); g.addColorStop(0, COL.bg); g.addColorStop(.32, COL.bg); g.addColorStop(1, "rgba(10,10,10,0)"); x.fillStyle = g; x.fillRect(0, 0, 110, H);
    g = x.createLinearGradient(W, 0, W - 110, 0); g.addColorStop(0, COL.bg); g.addColorStop(.32, COL.bg); g.addColorStop(1, "rgba(10,10,10,0)"); x.fillStyle = g; x.fillRect(W - 110, 0, 110, H); }
}
// diagonal panel-cut wipe between sections (a moving slash, never a frame)
function post(t, sec) {
  const k = (t - sec.a) / .32; if (sec.n === "hook" || k < 0 || k > 1) return;
  const X0 = lerp(-700, 1500, eio(k)); x.save(); x.fillStyle = COL.y; x.beginPath(); x.moveTo(X0, 0); x.lineTo(X0 + 260, 0); x.lineTo(X0 - 340, H); x.lineTo(X0 - 600, H); x.closePath(); x.fill();
  x.fillStyle = INK; x.beginPath(); x.moveTo(X0 + 260, 0); x.lineTo(X0 + 300, 0); x.lineTo(X0 - 300, H); x.lineTo(X0 - 340, H); x.closePath(); x.fill(); x.restore();
}
export default { init, draw, post, HEADS, hookLabel: "PROLOGUE", labels: CHAP, accent: COL.y };
