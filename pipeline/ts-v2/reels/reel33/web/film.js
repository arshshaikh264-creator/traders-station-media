// Reel 28 · Day 1 "Trading from zero" · Map Explainer (Comic) · @arshad_76__ main feed.
// Dark map board, paper-sticker cutouts, halftone, ink outlines, camera moves, flags on the map.
// Fonts: Archivo Black Wide (heads) + Inter (body). Logical 1080x1920, drawn at 2x and downsampled for sharpness.
const W = 1080, H = 1920, SS = 2;
let x, TL, FR = 0, DP = null, HT = null, HTL = null, GRAIN = [];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const rngL = seed => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const P = (t, a, d = .4) => cl((t - a) / d);
const eo = p => (p = cl(p), p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
const eio = p => (p = cl(p), p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const back = p => { p = cl(p); const c = 2.0; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
let HD = "ArchivoWide", BD = "InterBlack", BT = "InterBold", MD = "InterMed";
const INK = "#101114", PAPER = "#F5ECD7", WHITE = "#FFFDF7", YEL = "#FFD23F", RED = "#E63946", GRN = "#22B573", BLU = "#3A86FF", ORG = "#FF8C42", NAVY = "#1E2A47", MAPBG = "#121821";

// ---------- paths ----------
const circ = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, 0, Math.PI * 2); return p; };
const ell = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); return p; };
const rr = (X, Y, w, h, r) => { const p = new Path2D(); p.roundRect(X, Y, w, h, r); return p; };
const poly = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };

// ---------- text ----------
let FSC = 1, STK = null, EMC = "#FFD23F", SCR = null, CMB = null; // CMB = colour combo {bg, fg, edge}: red+white, black+white, yellow #FFF800+black
function setF(sz, f) { if (f === HD) sz *= FSC; x.font = `${sz}px ${f}, 'Noto Color Emoji'`; }
function tw(s, sz, f, ls = 0) { x.save(); setF(sz, f); x.letterSpacing = (ls * sz).toFixed(1) + "px"; const m = x.measureText(s).width; x.restore(); return m; }
function T(s, X, Y, sz, col, o = {}) {
  const { f = BD, al = "left", a = 1, ls = 0, stroke = null, sw = 0, bl = "alphabetic" } = o;
  x.save(); x.globalAlpha *= a; setF(sz, f); x.letterSpacing = (ls * sz).toFixed(1) + "px"; x.textAlign = al; x.textBaseline = bl; x.lineJoin = "round";
  if (stroke) { x.lineWidth = sw; x.strokeStyle = stroke; x.strokeText(s, X, Y); }
  x.fillStyle = col; x.fillText(s, X, Y); x.restore();
}
function emoji(e, X, Y, sz) { x.save(); x.font = `${sz}px 'Noto Color Emoji'`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#000"; x.fillText(e, X, Y); x.restore(); }

// ---------- textures ----------
function mkDots(col, step, r) { const c = document.createElement("canvas"); c.width = c.height = step * 2; const g = c.getContext("2d"); g.fillStyle = col;
  for (const [a, b] of [[0, 0], [step, step], [step * 2, 0], [0, step * 2], [step * 2, step * 2]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } return x.createPattern(c, "repeat"); }

// paper sticker: shadow, white die-cut edge, fill, halftone shade, ink outline
function sticker(p, fill, o = {}) {
  const { edge = 14, sd = 1, shade = true, ink = 5, a = 1 } = o;
  if (STK) fill = STK.map[fill] || fill;
  x.save(); x.globalAlpha *= a; x.lineJoin = "round"; x.lineCap = "round";
  if (sd) { x.save(); x.translate(7 * sd, 10 * sd); x.fillStyle = "rgba(0,0,0,.42)"; x.lineWidth = edge * 2; x.strokeStyle = "rgba(0,0,0,.42)"; x.stroke(p); x.fill(p); x.restore(); }
  if (edge) { x.save(); if (STK && STK.glow) { x.shadowColor = STK.glow; x.shadowBlur = 18; } x.lineWidth = edge * 2; x.strokeStyle = STK ? STK.edge : WHITE; x.stroke(p); x.restore(); }
  x.fillStyle = fill; x.fill(p, "evenodd");
  if (shade) { x.save(); x.clip(p, "evenodd"); const bb = o.bb; x.fillStyle = (STK && STK.shade) || HT; x.globalAlpha *= .22;
    if (bb) { x.beginPath(); x.moveTo(bb[0] + bb[2] * .45, bb[1] + bb[3]); x.lineTo(bb[0] + bb[2], bb[1] + bb[3] * .35); x.lineTo(bb[0] + bb[2] + 400, bb[1] + bb[3] + 400); x.closePath(); x.fill(); }
    x.restore(); }
  if (ink) { x.lineWidth = ink; x.strokeStyle = STK ? STK.ink : INK; x.stroke(p); }
  x.restore();
}
// a labelled card sticker centred at (cx,cy)
function card(cx, cy, w, h, fill, p, o = {}) {
  if (p <= 0) return false; const k = back(p);
  x.save(); x.translate(cx, cy); x.rotate(o.rot || 0); x.scale(k, k);
  sticker(rr(-w / 2, -h / 2, w, h, o.r ?? 22), fill, { bb: [-w / 2, -h / 2, w, h], edge: o.edge ?? 12, shade: o.shade ?? true });
  if (o.draw) o.draw(w, h);
  x.restore(); return true;
}
function label(s, cx, cy, sz, fill, txt, p, o = {}) { // pill-shaped sticker with Archivo text
  if (p <= 0) return; const w = tw(s, sz, o.f || HD, .02) + sz * 1.1, h = sz * 1.55;
  card(cx, cy, w, h, fill, p, { rot: o.rot || 0, r: o.r ?? h / 2, edge: o.edge ?? 10, shade: false, draw: () => T(s, 0, sz * .36, sz, txt, { f: o.f || HD, al: "center", ls: .02 }) });
}
function stamp(s, cx, cy, sz, col, p, rot = -.12) { // ink stamp that slams in
  if (p <= 0) return; const k = 1 + 1.4 * (1 - eo(p)); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k); x.globalAlpha *= cl(p * 2.5);
  const w = tw(s, sz, HD, .04) + sz * .9, h = sz * 1.5;
  x.fillStyle = "rgba(255,253,247,.92)"; x.fill(rr(-w / 2, -h / 2, w, h, 10)); x.lineWidth = 7; x.strokeStyle = col; x.stroke(rr(-w / 2, -h / 2, w, h, 10));
  x.lineWidth = 2.5; x.stroke(rr(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 6)); T(s, 0, sz * .37, sz, col, { f: HD, al: "center", ls: .04 }); x.restore();
}
// map flag pinned into the board
function flag(cx, by, col, txt, p, o = {}) {
  if (p <= 0) return; const e = eo(p), hgt = (o.h || 190) * e, wave = Math.sin(FR / 30 * 5 + cx) * 6;
  x.save(); x.translate(cx, by);
  x.fillStyle = "rgba(0,0,0,.4)"; x.fill(ell(10, 6, 26, 9));
  x.lineCap = "round"; x.lineWidth = 16; x.strokeStyle = WHITE; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -hgt); x.stroke();
  x.lineWidth = 8; x.strokeStyle = INK; x.stroke();
  if (e > .5) { const fw = (o.w || 150) * eo((p - .5) * 2), fh = o.fh || 86, top = -hgt;
    const fp = new Path2D(); fp.moveTo(4, top); fp.bezierCurveTo(fw * .35, top - 14 + wave, fw * .7, top + 14 - wave, fw, top + wave * .5);
    fp.lineTo(fw, top + fh + wave * .5); fp.bezierCurveTo(fw * .7, top + fh + 14 - wave, fw * .35, top + fh - 14 + wave, 4, top + fh); fp.closePath();
    sticker(fp, col, { edge: 8, sd: .6, shade: false, ink: 4.5 });
    if (txt && fw > 60) T(txt, 4 + fw / 2, top + fh / 2 + (o.ts || 30) * .36, o.ts || 30, o.tc || INK, { f: HD, al: "center", a: cl((p - .7) * 4) }); }
  x.fillStyle = INK; x.fill(circ(0, -hgt - 4, 11)); x.fillStyle = o.knob || YEL; x.fill(circ(0, -hgt - 4, 6));
  x.restore();
}
function arrow(x1, y1, x2, y2, p, col, lw = 12) { if (p <= 0) return; const e = eo(p), X = lerp(x1, x2, e), Y = lerp(y1, y2, e), a = Math.atan2(y2 - y1, x2 - x1);
  for (const [c, w] of [[WHITE, lw + 12], [INK, lw + 6], [col, lw]]) { x.save(); x.strokeStyle = c; x.fillStyle = c; x.lineWidth = w; x.lineCap = "round"; x.lineJoin = "round";
    x.beginPath(); x.moveTo(x1, y1); x.lineTo(X - Math.cos(a) * lw, Y - Math.sin(a) * lw); x.stroke();
    const hs = lw * 2.3 + (w - lw) * .6; x.beginPath(); x.moveTo(X + Math.cos(a) * (w - lw) * .5, Y + Math.sin(a) * (w - lw) * .5); x.lineTo(X + Math.cos(a + 2.5) * hs, Y + Math.sin(a + 2.5) * hs); x.lineTo(X + Math.cos(a - 2.5) * hs, Y + Math.sin(a - 2.5) * hs); x.closePath(); x.fill(); if (c !== col) x.stroke(); x.restore(); } }
function redX(cx, cy, s, p) { if (p <= 0) return; const e = eo(p); for (const [c, w] of [[WHITE, 40], [INK, 30], [RED, 20]]) { x.save(); x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round";
  x.beginPath(); x.moveTo(cx - s, cy - s); x.lineTo(lerp(cx - s, cx + s, cl(e * 2)), lerp(cy - s, cy + s, cl(e * 2))); x.stroke();
  if (e > .5) { x.beginPath(); x.moveTo(cx + s, cy - s); x.lineTo(lerp(cx + s, cx - s, cl(e * 2 - 1)), lerp(cy - s, cy + s, cl(e * 2 - 1))); x.stroke(); } x.restore(); } }
function tick(cx, cy, s, p) { if (p <= 0) return; const e = eo(p); for (const [c, w] of [[WHITE, 38], [INK, 28], [GRN, 18]]) { x.save(); x.strokeStyle = c; x.lineWidth = w; x.lineCap = "round"; x.lineJoin = "round";
  x.beginPath(); x.moveTo(cx - s, cy); const k = cl(e * 2); x.lineTo(lerp(cx - s, cx - s * .3, k), lerp(cy, cy + s * .7, k)); if (e > .5) x.lineTo(lerp(cx - s * .3, cx + s, cl(e * 2 - 1)), lerp(cy + s * .7, cy - s * .8, cl(e * 2 - 1))); x.stroke(); x.restore(); } }

// ---------- small icon stickers ----------
function goldBar(cx, cy, s, p, txt) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s, k * s);
  const g = poly([[-70, 30], [70, 30], [50, -25], [-50, -25]]); sticker(g, "#F2B705", { edge: 9, bb: [-70, -25, 140, 55] });
  x.fillStyle = "rgba(255,255,255,.55)"; x.fill(poly([[-40, -18], [-10, -18], [-24, 22], [-54, 22]])); if (txt) T(txt, 18, 13, 22, "#7A4E00", { f: HD, al: "center" }); x.restore(); }
function tower(cx, by, w, h, p, o = {}) { if (p <= 0) return; const e = eo(p), hh = h * e; x.save();
  sticker(rr(cx - w / 2, by - hh, w, hh, 10), o.fill || "#8FB8DE", { bb: [cx - w / 2, by - hh, w, hh], edge: 12 });
  const cols = o.cols || 4, rows = o.rows || 6, gw = w / (cols + 1), gh = (h - 70) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const yy = by - 30 - (r + 1) * gh; if (yy < by - hh + 20) continue;
    x.fillStyle = (o.lit && o.lit(r, c)) || YEL; x.fill(rr(cx - w / 2 + gw * (c + .55), yy, gw * .7, gh * .62, 5)); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(rr(cx - w / 2 + gw * (c + .55), yy, gw * .7, gh * .62, 5)); }
  x.restore(); }
function candle(cx, top, bot, bt, bb, w, col, p) { if (p <= 0) return; const e = eo(p), mid = (bt + bb) / 2; x.save(); x.translate(cx, mid); x.scale(1, e); x.translate(-cx, -mid);
  sticker(rr(cx - 5, top, 10, bot - top, 5), INK, { edge: 7, sd: .5, shade: false, ink: 0 }); sticker(rr(cx - w / 2, bt, w, bb - bt, 8), col, { edge: 9, sd: .7, bb: [cx - w / 2, bt, w, bb - bt] }); x.restore(); }
function coinB(cx, cy, r, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); sticker(circ(0, 0, r), "#F7931A", { edge: 10, bb: [-r, -r, 2 * r, 2 * r] });
  x.lineWidth = 4; x.strokeStyle = "rgba(0,0,0,.35)"; x.stroke(circ(0, 0, r * .78)); T("₿", 0, r * .36, r * 1.05, WHITE, { f: BD, al: "center", stroke: INK, sw: 5 }); x.restore(); }
function barrel(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s, k * s);
  sticker(rr(-34, -46, 68, 92, 12), "#2B2B2B", { edge: 9, bb: [-34, -46, 68, 92] }); x.fillStyle = RED; x.fill(rr(-34, -16, 68, 10, 2)); x.fill(rr(-34, 10, 68, 10, 2)); T("OIL", 0, 44 - 8, 14, WHITE, { f: HD, al: "center" }); x.restore(); }
function silverBar(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s, k * s);
  sticker(poly([[-60, 26], [60, 26], [44, -22], [-44, -22]]), "#C9D1D9", { edge: 9, bb: [-60, -22, 120, 48] }); x.fillStyle = "rgba(255,255,255,.7)"; x.fill(poly([[-34, -15], [-8, -15], [-20, 19], [-46, 19]])); x.restore(); }
function doc(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s, k * s);
  sticker(poly([[-46, -60], [26, -60], [46, -40], [46, 60], [-46, 60]]), WHITE, { edge: 9, bb: [-46, -60, 92, 120] });
  x.fillStyle = "#9AA5B1"; for (let i = 0; i < 4; i++) x.fill(rr(-30, -34 + i * 18, i === 3 ? 34 : 60, 7, 3)); x.strokeStyle = BLU; x.lineWidth = 4; x.beginPath(); x.moveTo(-28, 44); x.bezierCurveTo(-14, 28, -4, 54, 10, 38); x.lineTo(26, 46); x.stroke(); x.restore(); }
function book(cx, cy, s, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k * s, k * s);
  sticker(poly([[-80, -46], [0, -34], [80, -46], [80, 50], [0, 62], [-80, 50]]), WHITE, { edge: 10, bb: [-80, -46, 160, 108] }); x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -34); x.lineTo(0, 62); x.stroke();
  x.fillStyle = "#B7C0CA"; for (let i = 0; i < 4; i++) { x.fill(rr(-66, -22 + i * 16, 54, 6, 3)); x.fill(rr(12, -22 + i * 16, 54, 6, 3)); } x.restore(); }

function capLines(s, sz, maxw) { const toks = s.split(/(\*[^*]+\*|\s+)/).filter(v => v && !/^\s+$/.test(v)); const L = [[]]; let w = 0; const sp = tw(" ", sz, BD);
  for (const tk of toks) { const hi = tk.startsWith("*"), txt = hi ? tk.slice(1, -1) : tk; for (const piece of hi ? [txt] : [txt]) { const ww = tw(piece, sz, BD) + (hi ? sz * .5 : 0);
    if (w + ww > maxw && L[L.length - 1].length) { L.push([]); w = 0; } L[L.length - 1].push({ s: piece, hi, w: ww }); w += ww + sp; } } return L; }
function captions(t) {
  const c = TL.captions.find(c => t >= c.s && t < c.e); if (!c) return; const sz = 58, maxw = 920, L = capLines(c.t, sz, maxw), sp = tw(" ", sz, BD), lh = sz * 1.3;
  const n = L.reduce((a, l) => a + l.length, 0), k = cl((t - c.s) / Math.max(.25, c.se - c.s)); let idx = 0;
  const y0 = 395 - (L.length - 1) * lh / 2; const intro = eo(P(t, c.s, .18));
  L.forEach((line, li) => { const lw = line.reduce((a, w) => a + w.w, 0) + sp * (line.length - 1); let X = 540 - lw / 2; const Y = y0 + li * lh + (1 - intro) * 14;
    for (const w of line) { const on = idx / n <= k + .02; idx++;
      if (w.hi) { const p = on ? 1 : 0; x.save(); x.globalAlpha *= intro; x.fillStyle = on ? (CMB ? CMB.bg : EMC) : "rgba(255,255,255,.12)"; x.translate(X + w.w / 2, Y - sz * .34); x.rotate(-.015); x.fill(rr(-w.w / 2, -sz * .62, w.w, sz * 1.18, 10)); if (on) { x.lineWidth = 3.5; x.strokeStyle = CMB ? CMB.edge : INK; x.stroke(rr(-w.w / 2, -sz * .62, w.w, sz * 1.18, 10)); } x.restore();
        T(w.s, X + w.w / 2, Y, sz, on ? (CMB ? CMB.fg : INK) : "rgba(255,253,247,.45)", { f: BD, al: "center", a: intro }); }
      else T(w.s, X, Y, sz, on ? WHITE : "rgba(255,253,247,.38)", { f: BD, a: intro, stroke: on ? "rgba(0,0,0,.55)" : null, sw: 8 });
      X += w.w + sp; } });
}
function sectionTag(t) { const s = TL.sections.find(s => t >= s.a && t < s.b); if (!s) return; const p = eo(P(t, s.a, .35)); x.save(); x.globalAlpha *= p; x.translate(-30 * (1 - p), 0);
  x.fillStyle = CMB ? (CMB.bg === "#0A0A0A" ? "#FFFFFF" : CMB.bg) : EMC; x.fill(rr(60, 236, 12, 40, 3)); if (SCR) T(s.title.toLowerCase().replace(/(^|\s)\S/g, m => m.toUpperCase()), 86, 272, 44, "rgba(255,253,247,.95)", { f: SCR }); else T(s.title, 86, 266, 26, "rgba(255,253,247,.9)", { f: HD, ls: .06 }); x.restore(); }
function slot(cx, cy, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  sticker(rr(-150, -170, 300, 340, 26), "#7B2CBF", { bb: [-150, -170, 300, 340] }); sticker(rr(-120, -100, 240, 110, 12), WHITE, { edge: 6, sd: 0, shade: false });
  const spin = t0 => ["7", "₹", "7"]; ["7", "7", "7"].forEach((s, i) => T(s, -80 + i * 80, -22, 70, RED, { f: HD, al: "center" }));
  label("JALDI AMEER", 0, -205, 34, YEL, INK, 1); sticker(rr(160, -110, 18, 120, 8), "#999", { edge: 6, sd: .4, shade: false }); x.fillStyle = RED; x.fill(circ(169, -118, 20)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(169, -118, 20));
  x.fillStyle = "#4A1A73"; x.fill(rr(-90, 60, 180, 40, 10)); x.restore(); }

// ===================== Reel 32 · Day 1 (v2) · "ride down the market street" =====================
// Map Explainer (Comic): dark map board, paper-sticker street + stalls, halftone, flags. Host rides a red scooter
// from stall to stall; the camera tracks, pans and zooms between stations (one idea per station).
const RD = "#E23B3B";
// ===================== Reel 33 themes: map (A,B) · sci (C,D) · hd2d (E,F) + hook card =====================
let TH = "map", OFF = 0, HK = null, STARS = [], CITY = null, LW = null, LWC = null, SCAN = null;
const CY = "#2EE8FF", MG = "#FF3DCB", GOLD = "#E8C77A", CREAM = "#FFF3DA", RPG = "#121735";
function sciSky(cx, z, t) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#06021A"); g.addColorStop(.55, "#140838"); g.addColorStop(1, "#240B4C"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (const [px, py, r, c] of [[860, 620, 620, "rgba(255,61,203,.20)"], [160, 1050, 560, "rgba(46,232,255,.13)"], [600, 160, 520, "rgba(120,60,255,.16)"]]) {
    const X0 = px - ((cx * .03) % 400), rg = x.createRadialGradient(X0, py, 0, X0, py, r); rg.addColorStop(0, c); rg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = rg; x.fillRect(0, 0, W, H); }
  for (const s of STARS) { const sx = ((s.x - cx * .05 * s.z) % W + W) % W, a = .35 + .65 * Math.abs(Math.sin(t * 1.7 + s.ph)); x.globalAlpha = a; x.fillStyle = s.c; x.fillRect(sx, s.y, s.r, s.r);
    if (s.r > 3.2) { x.fillRect(sx - 6, s.y + s.r / 2 - 1, s.r + 12, 2); x.fillRect(sx + s.r / 2 - 1, s.y - 6, 2, s.r + 12); } }
  x.globalAlpha = 1;
  x.save(); x.translate(900, 720 + Math.sin(t * .6) * 8); x.rotate(-.35); x.scale(.8, .8);
  x.lineWidth = 8; x.strokeStyle = "rgba(46,232,255,.75)"; x.shadowColor = CY; x.shadowBlur = 20; x.beginPath(); x.ellipse(0, 0, 170, 42, 0, Math.PI, Math.PI * 2); x.stroke();
  x.shadowBlur = 30; x.shadowColor = MG; const pg = x.createLinearGradient(-90, -90, 90, 90); pg.addColorStop(0, "#FF7AE0"); pg.addColorStop(1, "#5B1FA8"); x.fillStyle = pg; x.fill(circ(0, 0, 92));
  x.shadowBlur = 0; x.lineWidth = 7; x.strokeStyle = "#12052B"; x.stroke(circ(0, 0, 92)); x.fillStyle = "rgba(255,255,255,.25)"; x.fill(ell(-30, -38, 30, 16, -.5));
  x.lineWidth = 8; x.strokeStyle = "rgba(46,232,255,.85)"; x.shadowColor = CY; x.shadowBlur = 20; x.beginPath(); x.ellipse(0, 0, 170, 42, 0, 0, Math.PI); x.stroke(); x.restore();
}
function buildingsSci(cx) {
  x.save(); x.translate(cx * .42, 0); const left = cx * .58 - 1400, right = cx * .58 + 1400;
  for (let i = Math.floor(left / 300); i < right / 300; i++) { const r = rngL(i * 7 + 999); r(); const bw = 230 + r() * 80, bh = 330 + r() * 420, bx = i * 300 + r() * 40, base = 1405, col = i % 2 ? CY : MG;
    x.fillStyle = "#170A3A"; x.fillRect(bx, base - bh, bw, bh);
    const rows = Math.floor((bh - 90) / 90); for (let rr0 = 0; rr0 < rows; rr0++) for (let c = 0; c < 3; c++) { const lit = r() < .3; x.fillStyle = lit ? (r() < .5 ? "rgba(46,232,255,.45)" : "rgba(255,61,203,.45)") : "rgba(120,80,200,.16)";
      x.fillRect(bx + 26 + c * (bw - 52) / 3, base - bh + 34 + rr0 * 90, (bw - 52) / 3 - 22, 50); }
    x.save(); x.shadowColor = col; x.shadowBlur = 16; x.lineWidth = 5; x.strokeStyle = col; x.globalAlpha = .75; x.strokeRect(bx, base - bh, bw, bh); x.restore(); }
  x.restore();
}
function streetSci(cx, z) {
  const L = cx - 540 / z - 200, R = cx + 540 / z + 200;
  x.fillStyle = "#1B0C40"; x.fillRect(L, 1400, R - L, 80); x.fillStyle = "#2A0F55"; x.fillRect(L, 1480, R - L, 35); x.fillStyle = "#12052B"; x.fillRect(L, 1515, R - L, 1300);
  x.save(); x.beginPath(); x.rect(L, 1515, R - L, 1300); x.clip(); x.strokeStyle = "rgba(170,90,255,.7)"; x.lineWidth = 3; x.shadowColor = "#B05BFF"; x.shadowBlur = 10;
  for (let X = Math.floor(L / 160) * 160 - 1600; X < R + 1600; X += 160) { x.beginPath(); x.moveTo(X, 1515); x.lineTo(X + (X - cx) * 1.1, 2800); x.stroke(); }
  for (let k = 1; k < 12; k++) { const y = 1515 + 1300 * Math.pow(k / 12, 2); x.globalAlpha = .25 + .06 * k; x.beginPath(); x.moveTo(L, y); x.lineTo(R, y); x.stroke(); }
  x.restore();
  x.save(); for (const [y, c] of [[1400, CY], [1480, MG], [1514, MG]]) { x.shadowColor = c; x.shadowBlur = 18; x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); x.moveTo(L, y); x.lineTo(R, y); x.stroke(); }
  x.fillStyle = CY; x.shadowColor = CY; x.shadowBlur = 16; for (let X = Math.floor(L / 260) * 260; X < R; X += 260) x.fill(rr(X, 1760, 150, 12, 6)); x.restore();
}
const PXS = 4, HPX = 5; // logical px per art pixel (city / host sprite)
function mkLayer(wpx, hpx, fn) { const c = document.createElement("canvas"); c.width = wpx; c.height = hpx; const g = c.getContext("2d"); g.imageSmoothingEnabled = false; fn(g, rngL(wpx + hpx)); return c; }
function buildCity() {
  const WW = Math.ceil(W / PXS) * 2, HH = Math.ceil(H / PXS);
  const glow = mkLayer(WW, HH, () => {}); const gg = glow.getContext("2d");
  const far = mkLayer(WW, HH, (g, r) => { let X = 0; while (X < WW) { const bw = 10 + Math.floor(r() * 22), bh = 50 + Math.floor(r() * 120), base = 335;
      g.fillStyle = r() < .5 ? "#3A2C5E" : "#33285A"; g.fillRect(X, base - bh, bw, bh); if (r() < .3) { g.fillRect(X + bw / 2 - 1, base - bh - 10, 2, 10); }
      for (let yy = base - bh + 4; yy < base - 4; yy += 5) for (let xx = X + 2; xx < X + bw - 2; xx += 4) if (r() < .18) { g.fillStyle = "#C98E6A"; g.fillRect(xx, yy, 1, 2); }
      X += bw + Math.floor(r() * 3); } });
  const mid = mkLayer(WW, HH, (g, r) => { let X = 0; const cols = [["#5B4A7E", "#8A76B2", "#43375F"], ["#6E4F6E", "#A57E9E", "#4E3750"], ["#4C5878", "#7D8CB0", "#363F5A"], ["#7A5A4E", "#B08A70", "#55403A"]];
    while (X < WW) { const bw = 26 + Math.floor(r() * 34), bh = 70 + Math.floor(r() * 150), base = 372, c = cols[Math.floor(r() * cols.length)];
      g.fillStyle = c[0]; g.fillRect(X, base - bh, bw, bh); g.fillStyle = c[1]; g.fillRect(X, base - bh, 2, bh); g.fillStyle = c[2]; g.fillRect(X + bw - 3, base - bh, 3, bh);
      g.fillStyle = c[2]; g.fillRect(X - 1, base - bh - 3, bw + 2, 3); if (r() < .5) { g.fillStyle = c[1]; g.fillRect(X + 4, base - bh - 8, bw - 8, 5); }
      for (let yy = base - bh + 7; yy < base - 10; yy += 8) for (let xx = X + 5; xx < X + bw - 6; xx += 7) { const lit = r() < .42; g.fillStyle = lit ? "#FFD27A" : "#2A2347"; g.fillRect(xx, yy, 4, 5);
          if (lit) { gg.fillStyle = "#FFB54A"; gg.fillRect(xx, yy, 4, 5); } }
      if (r() < .35) { const sc = ["#FF5A8A", "#5AE0FF", "#FFE45C"][Math.floor(r() * 3)]; g.fillStyle = sc; g.fillRect(X + 4, base - 24, bw - 8, 6); gg.fillStyle = sc; gg.fillRect(X + 4, base - 24, bw - 8, 6); }
      g.fillStyle = "#2B2238"; g.fillRect(X + bw / 2 - 4, base - 12, 8, 12); X += bw + 2 + Math.floor(r() * 6); } });
  const street = mkLayer(WW, HH, (g, r) => { g.fillStyle = "#4A3B52"; g.fillRect(0, 372, WW, 14); g.fillStyle = "#6A5872"; g.fillRect(0, 372, WW, 2);
    g.fillStyle = "#2C2436"; g.fillRect(0, 386, WW, HH - 386); g.fillStyle = "#3A3046"; for (let yy = 392; yy < HH; yy += 9) for (let xx = (yy * 7) % 11; xx < WW; xx += 11) g.fillRect(xx, yy, 6, 1);
    g.fillStyle = "#E8D9A8"; for (let xx = 0; xx < WW; xx += 24) g.fillRect(xx, 418, 12, 2);
    for (let xx = 30; xx < WW; xx += 90) { g.fillStyle = "#1E1828"; g.fillRect(xx, 330, 2, 46); g.fillRect(xx - 3, 330, 8, 2); g.fillStyle = "#FFE3A0"; g.fillRect(xx - 2, 332, 6, 3); gg.fillStyle = "#FFD27A"; gg.fillRect(xx - 6, 330, 14, 9); }
    for (let xx = 70; xx < WW; xx += 90) { g.fillStyle = "#2F5A3E"; g.fillRect(xx - 6, 352, 12, 12); g.fillStyle = "#3F7A50"; g.fillRect(xx - 4, 350, 6, 6); g.fillStyle = "#3A2A20"; g.fillRect(xx - 1, 364, 2, 10); } });
  const fg = mkLayer(WW, HH, (g, r) => { for (let i = 0; i < 40; i++) { const xx = r() < .5 ? r() * 60 : WW / 2 - 60 + r() * 60, yy = 420 + r() * 70, s = 6 + r() * 14; g.fillStyle = r() < .5 ? "#1C3324" : "#25432F"; g.fillRect(xx, yy, s, s); } });
  return { far, mid, street, fg, glow, WW, HH };
}
function hdSky(cx, z, t) {
  const g = x.createLinearGradient(0, 0, 0, 1460); g.addColorStop(0, "#151233"); g.addColorStop(.45, "#3A2559"); g.addColorStop(.78, "#A2507A"); g.addColorStop(1, "#F08E5A"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const sx = 780, sy = 1180; let rg = x.createRadialGradient(sx, sy, 0, sx, sy, 520); rg.addColorStop(0, "rgba(255,220,150,.75)"); rg.addColorStop(.25, "rgba(255,170,100,.35)"); rg.addColorStop(1, "rgba(255,120,80,0)");
  x.fillStyle = rg; x.fillRect(0, 0, W, H); x.fillStyle = "#FFE6B0"; x.fill(circ(sx, sy, 70));
  x.save(); x.fillStyle = "rgba(255,200,190,.20)"; for (let i = 0; i < 6; i++) { const ccx = ((i * 260 + t * 8 * (1 + i % 3) - cx * .04) % 1500 + 1500) % 1500 - 200, cy = 820 + (i % 3) * 70; for (let k = 0; k < 5; k++) x.fillRect(ccx + k * 24, cy - (k % 2) * 8, 64, 16); } x.restore();
  const C = CITY, span = C.WW * PXS / 2, draw = (cv, sp, blur, a = 1) => { const off = ((cx * sp) % span + span) % span; x.save(); x.imageSmoothingEnabled = false; x.globalAlpha = a; if (blur) x.filter = `blur(${blur}px)`; x.drawImage(cv, -off, -90, C.WW * PXS, C.HH * PXS); x.restore(); };
  draw(C.far, .12, 5, .95);
  const hz = x.createLinearGradient(0, 850, 0, 1350); hz.addColorStop(0, "rgba(240,142,90,0)"); hz.addColorStop(1, "rgba(240,142,90,.28)"); x.fillStyle = hz; x.fillRect(0, 850, W, 500);
  draw(C.mid, .3, 0);
  x.save(); x.globalCompositeOperation = "lighter"; const off = ((cx * .3) % span + span) % span; x.filter = "blur(16px)"; x.globalAlpha = .9; x.drawImage(C.glow, -off, -90, C.WW * PXS, C.HH * PXS);
  x.filter = "blur(5px)"; x.globalAlpha = .6; x.drawImage(C.glow, -off, -90, C.WW * PXS, C.HH * PXS); x.restore();
}
function streetHD(cx, z) {
  const L = cx - 540 / z - 200, R = cx + 540 / z + 200;
  x.fillStyle = "#6A5872"; x.fillRect(L, 1400, R - L, 80); x.fillStyle = "#4A3B52"; for (let X = Math.floor(L / 90) * 90; X < R; X += 90) x.fillRect(X, 1400, 6, 80); x.fillRect(L, 1438, R - L, 5);
  x.fillStyle = "#8A7692"; x.fillRect(L, 1396, R - L, 8);
  for (let X = Math.floor(L / 120) * 120; X < R; X += 120) { x.fillStyle = (X / 120) % 2 === 0 ? GOLD : "#2B2238"; x.fillRect(X, 1480, 120, 34); }
  x.fillStyle = "#2C2436"; x.fillRect(L, 1514, R - L, 1300); x.fillStyle = "#3A3046"; for (let y = 1540; y < 2000; y += 36) for (let X = Math.floor(L / 44) * 44 + (y % 88 ? 22 : 0); X < R; X += 44) x.fillRect(X, y, 24, 6);
  x.fillStyle = "#E8D9A8"; for (let X = Math.floor(L / 260) * 260; X < R; X += 260) x.fillRect(X, 1760, 150, 14);
  for (let X = Math.floor(L / 700) * 700 + 350; X < R; X += 700) { x.fillStyle = "#1E1828"; x.fillRect(X, 1150, 12, 250); x.fillRect(X - 30, 1150, 72, 12); x.fillStyle = "#FFE3A0"; x.fillRect(X - 26, 1162, 30, 14); }
}
function hdPost(cx, t) {
  x.save(); x.globalCompositeOperation = "screen"; x.filter = "blur(12px)"; x.globalAlpha = .28; x.imageSmoothingEnabled = true; x.drawImage(LW, 0, 0, W, H); x.restore();
  x.save(); x.globalCompositeOperation = "screen"; for (let i = 0; i < 4; i++) { const a = .07 + .04 * Math.sin(t * .8 + i * 1.7), x0 = 520 + i * 170;
    const lg = x.createLinearGradient(x0, 0, x0 - 520, 1500); lg.addColorStop(0, `rgba(255,226,170,${a * 2})`); lg.addColorStop(1, "rgba(255,226,170,0)"); x.fillStyle = lg;
    x.beginPath(); x.moveTo(x0, -40); x.lineTo(x0 + 70 + i * 10, -40); x.lineTo(x0 - 380, 1500); x.lineTo(x0 - 560, 1500); x.closePath(); x.fill(); } x.restore();
  const C = CITY, span = C.WW * PXS / 2, off = ((cx * 1.25) % span + span) % span; x.save(); x.imageSmoothingEnabled = false; x.filter = "blur(12px)"; x.globalAlpha = .95; x.drawImage(C.fg, -off, 120, C.WW * PXS, C.HH * PXS); x.restore();
  for (let i = 0; i < 26; i++) { const r = rngL(i * 13 + 5), px = ((r() * W + t * 14 * (r() + .3) - cx * .2) % W + W) % W, py = 600 + r() * 900 + Math.sin(t + i) * 20; x.fillStyle = `rgba(255,230,180,${.25 + .35 * Math.abs(Math.sin(t * 1.3 + i))})`; x.fillRect(px, py, 5, 5); }
  const vg = x.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, "rgba(10,8,26,.55)"); vg.addColorStop(1, "rgba(10,8,26,0)"); x.fillStyle = vg; x.fillRect(0, 0, W, 640);
}
// hook card (screen space) shown before the body starts
function hookCard(t) {
  if (!HK || t > OFF + .6) return; const p = P(t, .1, .45), out = eio(P(t, OFF - .15, .5)); if (p <= 0) return;
  const L = HK.head, sz0 = TH === "sci" ? 66 : TH === "hd2d" ? 92 : 76, mw0 = Math.max(...L.map(([s]) => tw(s, sz0, HD))), sz = sz0 * Math.min(1, 760 / mw0), lh = sz * 1.32;
  const w = Math.max(...L.map(([s]) => tw(s, sz, HD))) + 140, h = L.length * lh + 170, k = back(p);
  x.save(); x.translate(540 - out * 1300, 880); x.rotate(-.025); x.scale(k, k);
  if (CMB) { x.fillStyle = "rgba(0,0,0,.35)"; x.fill(rr(-w / 2 + 12, -h / 2 + 16, w, h, 22)); x.fillStyle = CMB.bg; x.fill(rr(-w / 2, -h / 2, w, h, 22)); x.lineWidth = 6; x.strokeStyle = CMB.edge; x.stroke(rr(-w / 2, -h / 2, w, h, 22)); }
  else if (TH === "map") sticker(rr(-w / 2, -h / 2, w, h, 28), PAPER, { bb: [-w / 2, -h / 2, w, h], edge: 16 });
  else if (TH === "sci") { x.fillStyle = "rgba(14,6,46,.86)"; x.fill(rr(-w / 2, -h / 2, w, h, 26)); x.save(); x.clip(rr(-w / 2, -h / 2, w, h, 26)); x.globalAlpha = .5; x.fillStyle = SCAN; x.fillRect(-w / 2, -h / 2, w, h); x.restore();
    x.save(); x.shadowColor = CY; x.shadowBlur = 30; x.lineWidth = 7; x.strokeStyle = CY; x.stroke(rr(-w / 2, -h / 2, w, h, 26)); x.shadowColor = MG; x.lineWidth = 3; x.strokeStyle = MG; x.stroke(rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 18)); x.restore(); }
  else { x.fillStyle = "rgba(0,0,0,.45)"; x.fill(rr(-w / 2 + 10, -h / 2 + 14, w, h, 14)); x.fillStyle = RPG; x.fill(rr(-w / 2, -h / 2, w, h, 14)); x.lineWidth = 7; x.strokeStyle = GOLD; x.stroke(rr(-w / 2, -h / 2, w, h, 14));
    x.lineWidth = 3; x.stroke(rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 8)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { x.fillStyle = GOLD; x.fill(poly([[a * w / 2, b * h / 2 - 16], [a * w / 2 + 16, b * h / 2], [a * w / 2, b * h / 2 + 16], [a * w / 2 - 16, b * h / 2]])); } }
  const y0 = -h / 2 + 95 + lh * .5;
  L.forEach(([s, c], i) => { const col = CMB ? CMB.fg : TH === "map" ? (c ? RED : INK) : TH === "sci" ? (c ? CY : "#F4F1FF") : (c ? "#FFC857" : CREAM);
    const q = P(t, .25 + i * .18, .3); if (q <= 0) return; x.save(); x.globalAlpha *= q; x.translate(0, (1 - eo(q)) * 20); if (TH !== "map" && !CMB) { x.shadowColor = col; x.shadowBlur = TH === "sci" ? 18 : 10; } T(s, 0, y0 + i * lh, sz, col, { f: HD, al: "center" }); x.restore(); });
  if (SCR) T("Trade with Arshad", w / 2 - 40, h / 2 - 22, 50, CMB ? CMB.fg : EMC, { f: SCR, al: "right", a: P(t, .9, .4) });
  // tag pill on the top edge
  const tp = P(t, .2, .35); if (tp > 0) { if (CMB) label(HK.pill, -w / 2 + 230, -h / 2, 40, CMB.fg, CMB.bg, tp, { rot: -.04 }); else if (TH === "map") label(HK.pill, -w / 2 + 230, -h / 2, 40, YEL, INK, tp, { rot: -.04 });
    else { const pw = tw(HK.pill, 38, HD) + 60; x.save(); x.translate(-w / 2 + 40 + pw / 2, -h / 2); x.scale(back(tp), back(tp)); x.fillStyle = TH === "sci" ? "rgba(12,8,40,.95)" : RPG; x.fill(rr(-pw / 2, -32, pw, 64, TH === "sci" ? 32 : 8));
      x.lineWidth = 4; x.strokeStyle = TH === "sci" ? MG : GOLD; if (TH === "sci") { x.shadowColor = MG; x.shadowBlur = 18; } x.stroke(rr(-pw / 2, -32, pw, 64, TH === "sci" ? 32 : 8)); T(HK.pill, 0, 13, 38, TH === "sci" ? MG : "#FFC857", { f: HD, al: "center" }); x.restore(); } }
  x.restore();
}
function themeInit() {
  TH = TL.theme || "map"; OFF = TL.off || 0; HK = TL.hook || null;
  const CB = { red: { bg: "#E10600", fg: "#FFFFFF", edge: "#FFFFFF" }, black: { bg: "#0A0A0A", fg: "#FFFFFF", edge: "#FFFFFF" }, yellow: { bg: "#FFF800", fg: "#0A0A0A", edge: "#0A0A0A" } }; CMB = CB[TL.combo] || null;
  if (TH === "sci") { HD = "UnboundedBlack"; FSC = .84; EMC = CY; SCR = "Delafield";
    const c = document.createElement("canvas"); c.width = 6; c.height = 8; const g = c.getContext("2d"); g.fillStyle = "rgba(46,232,255,1)"; g.fillRect(0, 0, 6, 2); SCAN = x.createPattern(c, "repeat");
    STK = { map: { "#FFFDF7": "#E6F8FF", "#F5ECD7": "#E6F8FF", "#C8935A": "#3B2A7E", "#7A5230": "#6A4BC4", "#2C3547": "#160A38", "#8B5A2B": "#5B3FA0", "#4A5568": "#3B2A7E", "#EFE6D2": "#24135C",
      "#24402F": "#2A1466", "#6B4226": "#5B3FA0", "#2B3140": "#24135C", "#9CC7EE": "#7FE8FF" }, edge: "#E9FDFF", glow: CY, ink: "#0B0420", shade: SCAN };
    const r = rngL(77); for (let i = 0; i < 240; i++) STARS.push({ x: r() * W, y: r() * 1300, z: .2 + r(), r: r() < .08 ? 4 : 1.5 + r() * 2, ph: r() * 7, c: r() < .2 ? "#9FF4FF" : r() < .35 ? "#FFB8F0" : "#FFFFFF" }); }
  if (TH === "hd2d") { HD = "Cormorant"; FSC = 1.16; EMC = "#FFC857"; SCR = "Pinyon";
    STK = { map: { "#FFFDF7": "#FFF3DA", "#F5ECD7": "#F6E2B8", "#2C3547": "#2B2238", "#4A5568": "#4A3B52", "#24402F": "#2F5A3E", "#EFE6D2": "#E9D3A8", "#2B3140": "#3A2C4E" }, edge: CREAM, glow: null, ink: "#1A1020", shade: null };
    CITY = buildCity(); LW = document.createElement("canvas"); LW.width = W / 3; LW.height = H / 3; LWC = LW.getContext("2d", { willReadFrequently: true }); }
}

// ---------- camera ----------
const MOVES = [ // [t0, t1, camX, zoom]  (body clock; the hook plays at camX -1300 before 0)
  [-0.55, 0.05, 0, 1], [6.3, 6.9, 1300, 1], [9.7, 10.2, 2500, 1], [12.5, 13.0, 3300, 1], [14.4, 14.9, 4100, 1], [17.1, 17.7, 5300, 1],
  [24.2, 24.9, 7440, .55], [25.9, 26.5, 6460, 1], [28.8, 29.3, 7020, 1], [31.9, 32.4, 7580, 1], [35.1, 35.6, 8140, 1], [37.0, 37.9, 7440, .55],
  [40.2, 40.8, 9600, 1], [43.9, 44.5, 10900, 1], [48.0, 48.6, 12100, 1.04], [53.8, 54.2, 12300, 1.04], [55.1, 55.6, 13400, 1], [58.2, 58.8, 14200, 1],
  [64.8, 65.4, 15260, 1], [67.6, 68.1, 15860, 1], [70.2, 70.7, 16460, 1], [72.1, 72.6, 17060, 1],
  [76.2, 76.8, 18500, 1], [79.6, 80.2, 19800, 1], [84.8, 85.4, 21100, 1]];
function cam(t) {
  let X = -1300, Z = 1, lastEnd = -9, nxt = null;
  for (const m of MOVES) { const [a, b, mx, mz] = m;
    if (t >= b) { X = mx; Z = mz; lastEnd = b; continue; }
    if (t > a) { const e = eio((t - a) / (b - a)); const kb0 = 1 + .045 * eio(cl((a - lastEnd) / 3.5)); X = lerp(X, mx, e); Z = lerp(Z * kb0, mz, e); return { X, Z, mv: Math.sin(Math.PI * (t - a) / (b - a)) }; }
    nxt = m; break; }
  const kb = 1 + .045 * eio(cl((t - lastEnd) / 3.5)); return { X, Z: Z * kb, mv: 0 };
}
const camV = t => Math.abs(cam(t + .03).X - cam(t - .03).X) / .06;

// ---------- background: dark map board + a row of dim paper buildings (parallax) ----------
function board(cx, z) {
  x.fillStyle = MAPBG; x.fillRect(0, 0, W, H);
  x.save(); const g = 150 * z, ox = ((-cx * .3 * z) % g + g) % g;
  x.strokeStyle = "rgba(160,190,230,.07)"; x.lineWidth = 2; for (let X = ox - g; X < W + g; X += g) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, H); x.stroke(); }
  for (let Y = 0; Y < H + g; Y += g) { x.beginPath(); x.moveTo(0, Y); x.lineTo(W, Y); x.stroke(); }
  x.translate(540 - cx * .3 * z, 700); x.scale(z, z);
  for (let i = -4; i < 40; i++) { const r0 = rngL(i + 40), bx = i * 760 + r0() * 300, byy = -400 + (r0() - .5) * 900, n = 16, pts = [];
    for (let k = 0; k < n; k++) { const a = k / n * 7, rr0 = (240 + r0() * 240) * (.75 + r0() * .5); pts.push([bx + Math.cos(a) * rr0 * 1.3, byy + Math.sin(a) * rr0]); }
    const lp = new Path2D(); pts.forEach(([a, b], k) => { const nx = pts[(k + 1) % n]; k ? lp.quadraticCurveTo(a, b, (a + nx[0]) / 2, (b + nx[1]) / 2) : lp.moveTo((a + nx[0]) / 2, (b + nx[1]) / 2); }); lp.closePath();
    x.fillStyle = "#18202C"; x.fill(lp); x.save(); x.clip(lp); x.fillStyle = HTL; x.fillRect(bx - 900, byy - 900, 1800, 1800); x.restore();
    x.save(); x.setLineDash([14, 14]); x.lineWidth = 3; x.strokeStyle = "rgba(160,190,230,.16)"; x.stroke(lp); x.restore(); }
  x.restore();
  x.save(); x.globalAlpha = .5; x.fillStyle = HTL; x.fillRect(0, 0, W, 600); x.restore();
}
function buildings(cx) { // in world space, drawn with parallax offset
  x.save(); x.translate(cx * .42, 0);
  const left = cx * .58 - 1400, right = cx * .58 + 1400;
  for (let i = Math.floor(left / 300); i < right / 300; i++) { const r = rngL(i * 7 + 999); r(); const bw = 230 + r() * 80, bh = 330 + r() * 420, bx = i * 300 + r() * 40, base = 1405;
    const col = ["#1C2638", "#212B3F", "#1A2434", "#232F44"][Math.floor(r() * 4)];
    x.fillStyle = "rgba(0,0,0,.35)"; x.fillRect(bx + 10, base - bh + 10, bw, bh);
    x.fillStyle = col; x.fillRect(bx, base - bh, bw, bh); x.lineWidth = 4; x.strokeStyle = "rgba(255,253,247,.10)"; x.strokeRect(bx, base - bh, bw, bh);
    x.save(); x.beginPath(); x.rect(bx, base - bh, bw, bh); x.clip(); x.globalAlpha = .5; x.fillStyle = HTL; x.fillRect(bx, base - bh, bw, bh); x.restore();
    const cols = 3, rows = Math.floor((bh - 90) / 90);
    for (let rr0 = 0; rr0 < rows; rr0++) for (let c = 0; c < cols; c++) { const lit = r() < .22; x.fillStyle = lit ? "rgba(255,210,63,.55)" : "rgba(150,175,210,.10)";
      x.fillRect(bx + 26 + c * (bw - 52) / cols, base - bh + 34 + rr0 * 90, (bw - 52) / cols - 22, 50); }
    x.fillStyle = "rgba(0,0,0,.25)"; x.fillRect(bx - 6, base - bh - 14, bw + 12, 18); }
  x.restore();
}
function street(cx, z) { // sidewalk, kerb, road, lane dashes in world space
  const L = cx - 540 / z - 200, R = cx + 540 / z + 200;
  x.fillStyle = "#3A4150"; x.fillRect(L, 1400, R - L, 80);                               // sidewalk
  x.save(); x.beginPath(); x.rect(L, 1400, R - L, 80); x.clip(); x.strokeStyle = "rgba(0,0,0,.25)"; x.lineWidth = 4; for (let X = Math.floor(L / 140) * 140; X < R; X += 140) { x.beginPath(); x.moveTo(X, 1400); x.lineTo(X - 30, 1480); x.stroke(); } x.restore();
  x.fillStyle = "rgba(255,253,247,.9)"; x.fillRect(L, 1394, R - L, 8);
  for (let X = Math.floor(L / 120) * 120; X < R; X += 120) { x.fillStyle = (X / 120) % 2 === 0 ? YEL : INK; x.fillRect(X, 1480, 120, 34); }   // kerb stripes
  x.fillStyle = INK; x.fillRect(L, 1476, R - L, 5); x.fillRect(L, 1512, R - L, 5);
  x.fillStyle = "#262B35"; x.fillRect(L, 1515, R - L, 1200);                             // road
  x.save(); x.globalAlpha = .45; x.fillStyle = HTL; x.fillRect(L, 1515, R - L, 1200); x.restore();
  x.fillStyle = "rgba(255,253,247,.75)"; for (let X = Math.floor(L / 260) * 260; X < R; X += 260) x.fill(rr(X, 1760, 150, 16, 8));
}

// ---------- props ----------
function milestone(cx, by, big, small, p, o = {}) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  const w = o.w || 280, h = o.h || 380; const pth = new Path2D(); pth.moveTo(-w / 2, 0); pth.lineTo(-w / 2, -h + w / 2); pth.arc(0, -h + w / 2, w / 2, Math.PI, 0); pth.lineTo(w / 2, 0); pth.closePath();
  sticker(pth, WHITE, { bb: [-w / 2, -h, w, h], edge: 12 });
  x.save(); x.clip(pth); x.fillStyle = o.cap || YEL; x.fillRect(-w / 2, -h, w, w * .55); x.lineWidth = 5; x.strokeStyle = INK; x.beginPath(); x.moveTo(-w / 2, -h + w * .55); x.lineTo(w / 2, -h + w * .55); x.stroke(); x.restore();
  x.lineWidth = 5; x.strokeStyle = INK; x.stroke(pth);
  T(o.top || "DAY", 0, -h + w * .38, w * .2, INK, { f: HD, al: "center" });
  T(big, 0, -h + w * .55 + w * .62, w * .62, INK, { f: HD, al: "center" });
  if (small) T(small, 0, -36, w * .16, o.sc || RED, { f: HD, al: "center" });
  x.restore(); }
function bubble(cx, cy, w, h, txt, p, o = {}) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  const pth = new Path2D(); const n = 9; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pth.moveTo(Math.cos(a) * w * .38 + w * .14, Math.sin(a) * h * .34); pth.ellipse(Math.cos(a) * w * .38, Math.sin(a) * h * .34, w * .17, h * .24, 0, 0, Math.PI * 2); }
  pth.ellipse(0, 0, w * .42, h * .38, 0, 0, Math.PI * 2);
  x.save(); x.translate(7, 9); x.fillStyle = "rgba(0,0,0,.4)"; x.fill(pth, "nonzero"); x.restore();
  x.lineWidth = 22; x.strokeStyle = WHITE; x.stroke(pth); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(pth); x.fillStyle = WHITE; x.fill(pth, "nonzero");
  if (o.tail) for (const [a, b, r] of o.tail) { sticker(circ(a, b, r), WHITE, { edge: 6, sd: .5, shade: false, ink: 4 }); }
  T(txt, 0, (o.ts || 52) * .36, o.ts || 52, o.tc || INK, { f: HD, al: "center" }); x.restore(); }
function chalkboard(cx, cy, w, h, p, draw) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  for (const s of [-1, 1]) sticker(poly([[s * w * .3, h * .3], [s * w * .3 + s * 18, h * .3], [s * w * .38 + s * 18, h * .5 + 230], [s * w * .38, h * .5 + 230]]), "#8B5A2B", { edge: 7, sd: .5, shade: false });
  sticker(rr(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, 16), "#8B5A2B", { bb: [-w / 2, -h / 2, w, h] });
  x.fillStyle = "#1E3B2C"; x.fill(rr(-w / 2, -h / 2, w, h, 6)); x.save(); x.clip(rr(-w / 2, -h / 2, w, h, 6)); x.globalAlpha = .3; x.fillStyle = HTL; x.fillRect(-w / 2, -h / 2, w, h); x.restore();
  x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-w / 2, -h / 2, w, h, 6)); if (draw) draw(); x.restore(); }
function shop(cx, by, w, col, title, p, o = {}) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  const ch = o.ch || 190, ph = o.ph || 250, top = -ch - ph;
  sticker(rr(-w / 2 + 14, top + 30, w - 28, ph, 4), "#2C3547", { edge: 0, sd: 0, shade: false, ink: 4 });                       // back wall
  x.save(); x.globalAlpha = .6; x.fillStyle = HTL; x.fillRect(-w / 2 + 14, top + 30, w - 28, ph); x.restore();
  sticker(rr(-w / 2 + 8, top, 18, ph + 10, 5), "#7A5230", { edge: 6, sd: .4, shade: false }); sticker(rr(w / 2 - 26, top, 18, ph + 10, 5), "#7A5230", { edge: 6, sd: .4, shade: false });
  if (o.inner) o.inner(w, ch, ph);
  sticker(rr(-w / 2, -ch, w, ch, 8), o.counter || "#C8935A", { bb: [-w / 2, -ch, w, ch] });                                       // counter
  x.fillStyle = "rgba(0,0,0,.16)"; for (let i = 0; i < 3; i++) x.fill(rr(-w / 2 + 10, -ch + 30 + i * 52, w - 20, 7, 3));
  const aw = new Path2D(), n = Math.round(w / 70), sw = (w + 40) / n; aw.moveTo(-w / 2 - 30, top - 80); aw.lineTo(w / 2 + 30, top - 80); aw.lineTo(w / 2 + 20, top - 10);
  for (let i = n - 1; i >= 0; i--) aw.arc(-w / 2 - 20 + i * sw + sw / 2, top - 10, sw / 2, 0, Math.PI); aw.closePath();
  sticker(aw, col, { edge: 10, bb: [-w / 2 - 30, top - 80, w + 60, 90] });
  x.save(); x.clip(aw); x.fillStyle = WHITE; for (let i = 0; i < n; i += 2) x.fillRect(-w / 2 - 20 + i * sw, top - 90, sw, 110); x.restore(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(aw);
  if (title) { const sz = o.ts || 64, tw0 = tw(title, sz, HD) + 70; card(0, top - 150, Math.max(tw0, w * .72), sz * 1.6, WHITE, 1, { r: 14, edge: 10, shade: false, draw: () => T(title, 0, sz * .36, sz, col === YEL ? INK : col, { f: HD, al: "center" }) }); }
  if (o.num) { const np = o.np ?? 1; if (np > 0) { const kk = back(np); x.save(); x.translate(0, top - 290); x.scale(kk, kk); sticker(circ(0, 0, 50), col, { edge: 9 }); T(String(o.num), 0, 24, 66, WHITE, { f: HD, al: "center", stroke: INK, sw: 8 }); x.restore(); } }
  x.restore(); }
function billboard(cx, by, w, h, p, draw) { if (p <= 0) return; const e = eo(p), k = back(p); x.save(); x.translate(cx, by);
  for (const s of [-1, 1]) sticker(rr(s * w * .3 - 12, -260 * e, 24, 260 * e, 6), "#4A5568", { edge: 7, sd: .5, shade: false });
  x.translate(0, -260 - h / 2); x.scale(k, k); sticker(rr(-w / 2 - 16, -h / 2 - 16, w + 32, h + 32, 12), "#2B3140", { bb: [-w / 2, -h / 2, w, h] });
  x.fillStyle = WHITE; x.fill(rr(-w / 2, -h / 2, w, h, 6)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-w / 2, -h / 2, w, h, 6));
  if (draw) { x.save(); x.beginPath(); x.rect(-w / 2, -h / 2, w, h); x.clip(); draw(w, h); x.restore(); } x.restore(); }
function cube(cx, cy, s, col = "#9CC7EE") { const p = rr(cx - s / 2, cy - s / 2, s, s, 6); x.fillStyle = col; x.fill(p); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(p);
  x.fillStyle = "rgba(255,255,255,.55)"; x.fill(rr(cx - s / 2 + 6, cy - s / 2 + 6, s * .35, s * .18, 3)); }
function cubes(cx, by, cols, rows, s, p) { if (p <= 0) return; for (let r = 0; r < rows; r++) for (let c = 0; c < cols - (r % 2 ? 1 : 0); c++) { const q = P(p, (r * cols + c) * .04, .3); if (q <= 0) continue;
  cube(cx - (cols - 1) * s / 2 + c * s + (r % 2 ? s / 2 : 0), by - s / 2 - r * s + (1 - eo(q)) * -60, s - 4); } }
function signpost(cx, by, txt, col, p, o = {}) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  sticker(rr(-10, -(o.h || 330), 20, o.h || 330, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
  const sz = o.sz || 50, w = o.w || tw(txt, sz, HD) + 80, hh = sz * (o.lines ? 2.6 : 1.7);
  card(0, -(o.h || 330), w, hh, o.fill || WHITE, 1, { rot: o.rot || 0, r: 12, draw: () => { if (o.lines) { T(o.lines[0], 0, -sz * .2, sz * .62, INK, { f: BT, al: "center" }); T(o.lines[1], 0, sz * .78, sz, col, { f: HD, al: "center" }); } else T(txt, 0, sz * .36, sz, col, { f: HD, al: "center" }); } });
  if (o.num) { x.fillStyle = col; x.fill(circ(-w / 2 + 4, -(o.h || 330) - hh / 2, 36)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(circ(-w / 2 + 4, -(o.h || 330) - hh / 2, 36)); T(String(o.num), -w / 2 + 4, -(o.h || 330) - hh / 2 + 16, 44, INK, { f: HD, al: "center" }); }
  x.restore(); }
function strike(x1, y1, x2, y2, p, col = RED) { if (p <= 0) return; const e = eo(p); x.save(); x.lineCap = "round"; for (const [c, w] of [[WHITE, 22], [INK, 15], [col, 9]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(x1, y1); x.lineTo(lerp(x1, x2, e), lerp(y1, y2, e)); x.stroke(); } x.restore(); }
function die(cx, cy, s, rot, n) { x.save(); x.translate(cx, cy); x.rotate(rot); sticker(rr(-s / 2, -s / 2, s, s, s * .18), WHITE, { edge: 7, sd: .6, bb: [-s / 2, -s / 2, s, s] });
  const d = s * .26, P5 = { 1: [[0, 0]], 3: [[-d, -d], [0, 0], [d, d]], 5: [[-d, -d], [d, d], [0, 0], [d, -d], [-d, d]], 6: [[-d, -d], [-d, 0], [-d, d], [d, -d], [d, 0], [d, d]] }[n];
  x.fillStyle = INK; for (const [a, b] of P5) x.fill(circ(a, b, s * .085)); x.restore(); }
function figure(cx, by, s, col, o = {}) { x.save(); x.translate(cx, by); x.scale(s, s);
  const body = new Path2D(); body.roundRect(-34, -150, 68, 110, 26); body.moveTo(-26, -40); body.roundRect(-28, -44, 22, 44, 8); body.roundRect(6, -44, 22, 44, 8); body.moveTo(28, -200); body.arc(0, -195, 34, 0, 7);
  if (o.dashed) { x.setLineDash([12, 10]); x.lineWidth = 6; x.strokeStyle = RED; x.stroke(body); x.setLineDash([]); }
  else sticker(body, col, { edge: 7, sd: .5, bb: [-34, -230, 68, 230] });
  x.restore(); }
function spot(cx, topY, botY, w, a) { if (a <= 0) return; x.save(); x.globalCompositeOperation = "lighter"; const g = x.createLinearGradient(0, topY, 0, botY); g.addColorStop(0, `rgba(255,226,140,${.45 * a})`); g.addColorStop(1, `rgba(255,226,140,${.12 * a})`);
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - 40, topY); x.lineTo(cx + 40, topY); x.lineTo(cx + w / 2, botY); x.lineTo(cx - w / 2, botY); x.closePath(); x.fill();
  x.fillStyle = `rgba(255,226,140,${.25 * a})`; x.beginPath(); x.ellipse(cx, botY, w / 2, 40, 0, 0, 7); x.fill(); x.restore(); }

// ---------- host: chibi Arshad in a "TRADE WITH ARSHAD" hoodie on a red kick-scooter ----------
function rider(X, Y, s, t, o = {}) {
  const ride = o.ride || 0, parts = []; const add = (p, f, ink = 4.5) => parts.push([p, f, ink]);
  const SK = "#D69C74", SKD = "#B97E58", HAIR = "#17110D", HD0 = "#F3EFE6", HDS = "#DCD5C7", PNT = "#2B3140";
  const bob = Math.sin(t * 2.2) * 2 * (1 - ride) + Math.sin(t * 18) * 2.5 * ride;
  // scooter (drawn first, behind the rider's legs)
  const dist = (o.dist || 0), wr = 34, spin = dist / wr;
  const wheel = (wx) => { add(circ(wx, 30, wr), "#15171C", 5); add(circ(wx, 30, 13), WHITE, 3.5); parts.push(["SPOKE", wx, spin]); };
  add(rr(140, -262, 22, 290, 8), RD, 4.5);                                  // stem
  add(rr(112, -278, 84, 22, 10), "#22252C", 4);                             // handlebar
  wheel(-110); wheel(168);
  add(rr(-150, -6, 330, 26, 12), RD, 4.5);                                  // deck
  add(rr(-120, -12, 260, 8, 4), "#1C1F26", 0);                              // grip tape
  // legs: front leg planted, back leg kicks while riding
  const kick = ride * Math.max(0, Math.sin(t * 7.5)) * .7;
  const leg = (dx, ang) => { const L = new Path2D(), hx = dx, hy = -112 - bob; const fx = hx - Math.sin(ang) * 100, fy = hy + Math.cos(ang) * 100;
    L.moveTo(hx - 18, hy); L.lineTo(hx + 18, hy); L.lineTo(fx + 16, fy - 6); L.lineTo(fx - 16, fy - 6); L.closePath(); add(L, PNT);
    add(ell(fx + 10, fy - 6, 30, 14), WHITE, 4); };
  leg(-26, kick); leg(26, 0);
  const by = -112 - bob;
  add(ell(0, by - 146, 74, 30), HDS, 4);                                     // hood behind the neck
  const torso = new Path2D(); torso.moveTo(-66, by + 4); torso.lineTo(66, by + 4); torso.lineTo(60, by - 130); torso.quadraticCurveTo(0, by - 152, -60, by - 130); torso.closePath(); add(torso, HD0);
  add(rr(-66, by - 12, 132, 18, 7), HDS, 3.5);                               // waistband
  add(rr(-44, by - 58, 88, 40, 12), HDS, 3);                                 // kangaroo pocket
  // arms (white sleeves); right hand holds the bar unless pointing / waving
  const arm = (side, a) => { const sx = side * 60, sy = by - 118; const ex = sx + Math.sin(a) * 94, ey = sy + Math.cos(a) * 94; const A = new Path2D(); const nx = Math.cos(a) * 19, ny = -Math.sin(a) * 19;
    A.moveTo(sx - nx, sy - ny); A.lineTo(sx + nx, sy + ny); A.lineTo(ex + nx, ey + ny); A.lineTo(ex - nx, ey - ny); A.closePath(); add(A, HD0); add(circ(ex, ey, 19), SK); };
  const pt = o.point || 0; let ra = lerp(1.32, 2.35, pt); if (o.wave) ra = 2.7 + Math.sin(t * 14) * .3;
  arm(-1, -(.2 + .05 * Math.sin(t * 2)) - (o.cheer || 0) * 2.2); arm(1, ra);
  parts.push(["PRINT", by]);
  // head (same DP look: hair, beard, sunglasses)
  const hy = by - 205;
  add(rr(-14, by - 160, 28, 28, 8), SKD, 3);
  add(ell(-84, hy + 20, 15, 22), SK); add(ell(84, hy + 20, 15, 22), SK);
  add(rr(-80, hy - 74, 160, 162, 70), SK, 5);
  const beard = new Path2D(); beard.moveTo(-78, hy + 10); beard.quadraticCurveTo(-74, hy + 92, 0, hy + 98); beard.quadraticCurveTo(74, hy + 92, 78, hy + 10);
  beard.quadraticCurveTo(66, hy + 52, 34, hy + 50); beard.quadraticCurveTo(0, hy + 40, -34, hy + 50); beard.quadraticCurveTo(-66, hy + 52, -78, hy + 10); beard.closePath(); add(beard, HAIR, 4);
  const hair = new Path2D(); hair.moveTo(-86, hy + 14); hair.quadraticCurveTo(-98, hy - 76, -24, hy - 98); hair.quadraticCurveTo(46, hy - 116, 88, hy - 58);
  hair.quadraticCurveTo(98, hy - 18, 86, hy + 12); hair.quadraticCurveTo(76, hy - 36, 40, hy - 52); hair.quadraticCurveTo(-10, hy - 60, -60, hy - 38); hair.quadraticCurveTo(-78, hy - 20, -86, hy + 14); hair.closePath(); add(hair, HAIR, 5);
  parts.push(["FACE", hy]);
  x.save(); x.translate(X, Y); x.scale(s, s); x.rotate(-.05 * ride); x.lineJoin = "round"; x.lineCap = "round";
  // speed lines + dust while riding
  if (ride > .05) { x.save(); x.globalAlpha = ride * .8; x.lineWidth = 9; x.strokeStyle = "rgba(255,253,247,.75)";
    for (let i = 0; i < 5; i++) { const yy = -360 + i * 80, off = ((t * 900 + i * 137) % 240); x.beginPath(); x.moveTo(-200 - off, yy); x.lineTo(-200 - off - 120 - i * 18, yy); x.stroke(); }
    for (let i = 0; i < 4; i++) { const u = ((t * 2.2 + i * .25) % 1); x.fillStyle = `rgba(200,205,215,${(1 - u) * .5})`; x.fill(circ(-170 - u * 160, 40 - u * 40, 14 + u * 22)); } x.restore(); }
  x.save(); x.translate(8, 10); for (const q of parts) if (q[0] instanceof Path2D) { x.lineWidth = 26; x.strokeStyle = "rgba(0,0,0,.38)"; x.stroke(q[0]); x.fillStyle = "rgba(0,0,0,.38)"; x.fill(q[0]); } x.restore();
  for (const q of parts) if (q[0] instanceof Path2D) { x.lineWidth = 24; x.strokeStyle = WHITE; x.stroke(q[0]); }
  for (const q of parts) {
    if (q[0] === "SPOKE") { x.save(); x.translate(q[1], 30); x.rotate(q[2]); x.strokeStyle = "#9AA3B2"; x.lineWidth = 4; for (let i = 0; i < 3; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.stroke(); } x.fillStyle = INK; x.fill(circ(0, 0, 6)); x.restore(); continue; }
    if (q[0] === "PRINT") { const yb = q[1] - 92; T("TRADE WITH", 0, yb, 13, INK, { f: BD, al: "center", ls: .03 }); T("ARSHAD", 0, yb + 25, 21, RD, { f: HD, al: "center" });
      x.strokeStyle = HDS; x.lineWidth = 4; x.beginPath(); x.moveTo(-16, q[1] - 136); x.lineTo(-20, q[1] - 108); x.moveTo(16, q[1] - 136); x.lineTo(20, q[1] - 108); x.stroke(); continue; }
    if (q[0] === "FACE") { const yh = q[1];
      const gl = (cx) => rr(cx - 34, yh - 22, 68, 40, 12); x.fillStyle = "#0B0B0D"; x.fill(gl(-36)); x.fill(gl(36)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(gl(-36)); x.stroke(gl(36));
      x.beginPath(); x.moveTo(-3, yh - 12); x.quadraticCurveTo(0, yh - 18, 3, yh - 12); x.stroke(); x.beginPath(); x.moveTo(-70, yh - 10); x.lineTo(-82, yh - 4); x.moveTo(70, yh - 10); x.lineTo(82, yh - 4); x.stroke();
      x.fillStyle = "rgba(255,255,255,.75)"; x.fill(poly([[-58, yh - 16], [-46, yh - 16], [-58, yh + 6]])); x.fill(poly([[14, yh - 16], [26, yh - 16], [14, yh + 6]]));
      x.lineWidth = 7; x.strokeStyle = HAIR; const br = o.brow || 0; x.beginPath(); x.moveTo(-64, yh - 32 - br); x.lineTo(-14, yh - 36 - br); x.moveTo(14, yh - 36 - br); x.lineTo(64, yh - 32 - br); x.stroke();
      x.lineWidth = 4; x.strokeStyle = "#9C6644"; x.beginPath(); x.moveTo(0, yh + 14); x.quadraticCurveTo(8, yh + 28, -2, yh + 32); x.stroke();
      const m = o.talk || 0; x.fillStyle = "#5A1E1E"; x.fill(ell(0, yh + 62, 16 + 4 * m, 4 + 12 * m)); x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(ell(0, yh + 62, 16 + 4 * m, 4 + 12 * m));
      if (m < .3) { x.fillStyle = WHITE; x.fill(rr(-10, yh + 58, 20, 5, 2)); }
      const mus = new Path2D(); mus.moveTo(-34, yh + 52); mus.quadraticCurveTo(0, yh + 34, 34, yh + 52); mus.quadraticCurveTo(0, yh + 44, -34, yh + 52); mus.closePath(); x.fillStyle = HAIR; x.fill(mus);
      continue; }
    x.fillStyle = q[1]; x.fill(q[0]); if (q[2]) { x.lineWidth = q[2]; x.strokeStyle = INK; x.stroke(q[0]); }
  }
  x.restore();
}

// ---------- stations (local coords: local x 540 = station centre; host stands at screen x ~225) ----------
const ST = [];
const at = (wx, fn) => ST.push([wx, fn]);
// A · Day 1 milestone, "seekhna shuru", the first question
at(0, t => {
  card(760, 700, 560, 130, PAPER, P(t, 1.1, .4), { rot: -.04, draw: () => { T("TRADING SEEKHNA", 0, -6, 38, INK, { f: HD, al: "center" }); T("SHURU", 0, 42, 40, RED, { f: HD, al: "center" }); } });
  milestone(740, 1430, "1", t < 2.6 ? "— KM" : "0 KM", P(t, .15, .45), { w: 300, h: 430 });
  if (t >= 2.6) { const q = P(t, 2.6, .3); if (q < 1) { x.save(); x.globalAlpha = 1 - q; x.strokeStyle = YEL; x.lineWidth = 8; x.beginPath(); x.arc(740, 1394, 60 + q * 90, 0, 7); x.stroke(); x.restore(); } }
  label("SAWAAL #1", 890, 960, 36, YEL, INK, P(t, 3.75, .35), { rot: .08 });
  bubble(480, 900, 470, 210, "TRADING = ?", P(t, 5.0, .4), { ts: 50, tail: [[320, 1040, 22], [270, 1090, 13]] });
});
// B · the formula on a chalkboard
at(1300, t => {
  chalkboard(700, 860, 600, 400, P(t, 6.55, .45), () => {
    T("Trading", 0, -90, 62, WHITE, { f: HD, al: "center" }); T("formula", 0, -20, 62, YEL, { f: HD, al: "center" });
    x.save(); x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = "rgba(255,253,247,.7)"; x.beginPath(); x.moveTo(-200, 10); x.lineTo(200 * (2 * eo(P(t, 7.2, .6)) - 1), 10); x.stroke(); x.restore();
    const b = P(t, 8.5, .3); if (b > 0) card(-160, 110, 200, 104, GRN, b, { r: 16, edge: 9, draw: () => T("BUY", 0, 20, 52, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }) });
    const pl = P(t, 9.05, .25); if (pl > 0) T("+", 0, 132, 80 * back(pl), WHITE, { f: HD, al: "center" });
    const s = P(t, 9.35, .3); if (s > 0) card(160, 110, 200, 104, RED, s, { r: 16, edge: 9, draw: () => T("SELL", 0, 20, 52, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }) });
  });
  label("SIMPLE ✓", 900, 640, 40, GRN, WHITE, P(t, 7.6, .35), { rot: .07 });
});
// C · BUY stall: gold at $3,700 = sasta
at(2500, t => {
  shop(700, 1430, 460, GRN, "BUY", P(t, 9.4, .45), { inner: () => {} });
  goldBar(700, 1180, 1.5, P(t, 10.25, .4), "999");
  label("$3,700", 590, 1060, 52, WHITE, INK, P(t, 10.75, .35), { rot: -.06, f: HD });
  stamp("SASTA", 830, 1000, 46, GRN, P(t, 12.0, .3), .1);
});
// D · SELL stall: $3,800 = mehnga
at(3300, t => {
  shop(700, 1430, 460, RED, "SELL", P(t, 12.2, .45));
  goldBar(700, 1180, 1.5, P(t, 12.95, .4), "999");
  label("$3,800", 590, 1060, 52, WHITE, INK, P(t, 13.05, .35), { rot: -.06, f: HD });
  stamp("MEHNGA", 830, 1000, 46, RED, P(t, 13.9, .3), -.1);
});
// E · chart billboard: buy low, sell high = profit
at(4100, t => {
  billboard(700, 1430, 620, 440, P(t, 14.3, .5), (w, h) => {
    x.strokeStyle = "#E3E8EF"; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 5); x.lineTo(w / 2, -h / 2 + i * h / 5); x.stroke(); }
    T("GOLD", -w / 2 + 24, -h / 2 + 44, 30, INK, { f: HD });
    const pts = []; for (let i = 0; i <= 50; i++) { const u = i / 50; pts.push([-w / 2 + 30 + u * (w - 60), 120 - Math.pow(u, 1.4) * 250 + Math.sin(u * 23) * 16]); }
    const bu = pts[12], se = pts[46];
    const band = P(t, 15.6, .5); if (band > 0) { x.fillStyle = `rgba(34,181,115,${.22 * band})`; x.fillRect(bu[0], se[1], se[0] - bu[0], bu[1] - se[1]); }
    const lp = P(t, 14.9, 1.1); x.lineWidth = 7; x.lineJoin = "round"; x.strokeStyle = BLU; x.beginPath(); pts.slice(0, Math.max(2, Math.round(lp * 51))).forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();
    const d1 = P(t, 15.2, .25), d2 = P(t, 15.9, .25);
    if (d1 > 0) { x.fillStyle = GRN; x.fill(circ(bu[0], bu[1], 14 * back(d1))); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(bu[0], bu[1], 14 * back(d1))); T("BUY $3,700", bu[0], bu[1] + 50, 24, GRN, { f: HD, al: "center", a: d1 }); }
    if (d2 > 0) { x.fillStyle = RED; x.fill(circ(se[0], se[1], 14 * back(d2))); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(se[0], se[1], 14 * back(d2))); T("SELL $3,800", se[0] - 20, se[1] - 26, 24, RED, { f: HD, al: "right", a: d2 }); }
  });
  arrow(600, 1050, 600, 820, P(t, 15.8, .5), GRN, 12);
  label("+$100", 470, 940, 46, YEL, INK, P(t, 16.1, .3), { rot: -.06 });
  const pr = P(t, 17.1, .35); if (pr > 0) card(720, 1170, 420, 130, GRN, pr, { rot: -.05, r: 20, draw: () => T("PROFIT", 0, 30, 80, WHITE, { f: HD, al: "center", stroke: INK, sw: 9 }) });
});
// F · share market: the company tower splits into shares
at(5300, t => {
  label("SHARE MARKET", 560, 650, 46, YEL, INK, P(t, 17.3, .35) * (1 - P(t, 22.8, .25)), { rot: -.03 });
  const cols = 4, rows = 6, tw0 = 340, th0 = 540, bx = 690, by = 1430;
  label("COMPANY", bx, 805, 36, WHITE, INK, P(t, 18.8, .3));
  const split = eio(P(t, 19.4, 1.0)), out = eo(P(t, 21.4, .6)), grow = P(t, 17.4, .6);
  if (grow > 0) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (r === 3 && c === 3 && out > 0) continue; const gap = 18 * split, bw = tw0 / cols, bh = th0 / rows;
    const X = bx - tw0 / 2 + c * bw + (c - 1.5) * gap, Y = by - th0 * eo(grow) + r * bh * eo(grow) + (r - 2.5) * gap - 10;
    sticker(rr(X, Y, bw - 2, bh * eo(grow) - 2, 6), "#9CC7EE", { edge: 4 + 4 * split, sd: .3 + .4 * split, shade: false, ink: 3.5 }); x.fillStyle = YEL; x.fill(rr(X + bw * .3, Y + bh * .25 * eo(grow), bw * .4, bh * .45 * eo(grow), 4)); }
  if (out > 0) { const X = lerp(bx + 3 * 85 - 170 + 42 + 27, 930, out), Y = lerp(by - 540 + 3 * 90 + 45, 1150, out), s = lerp(1, 2.0, out);
    x.save(); x.translate(X, Y); x.scale(s, s); sticker(rr(-41, -44, 82, 88, 8), "#9CC7EE", { edge: 7, bb: [-41, -44, 82, 88] }); x.fillStyle = YEL; x.fill(rr(-16, -20, 32, 40, 4)); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(rr(-16, -20, 32, 40, 4)); x.restore();
    const ring = P(t, 21.6, .5); if (ring > 0) { x.save(); x.lineWidth = 8; x.strokeStyle = YEL; x.globalAlpha = 1 - P(t, 22.6, .4); x.beginPath(); x.arc(930, 1150, 120 * eo(ring), 0, 7); x.stroke(); x.restore(); } }
  label("1 SHARE", 930, 1310, 40, WHITE, INK, P(t, 21.8, .3), { rot: .04 });
  const hs = P(t, 23.0, .35); if (hs > 0) card(700, 680, tw("1 SHARE = 1 HISSA", 50, HD) + 90, 120, YEL, hs, { rot: -.03, r: 18, draw: () => T("1 SHARE = 1 HISSA", 0, 18, 50, INK, { f: HD, al: "center" }) });
});
// G · four market stalls, numbered; then the focus on gold
const MK = [["EQUITY", BLU], ["F&O", "#8E5CE8"], ["COMMODITY", "#F2A007"], ["CRYPTO", ORG]];
at(7300, t => { // stall i world x = 6600 + i*560  ->  local = -160 + i*560
  const wide = t < 26.2 || t > 37.2, foc = P(t, 38.3, .5);
  MK.forEach(([name, col], i) => { const cx = -160 + i * 560;
    const np = t < 25.0 ? 0 : P(t, 25.0 + i * .3, .35);
    shop(cx, 1430, 470, col, name, 1, { num: i + 1, np, ts: name.length > 6 ? 50 : 62, inner: (w, ch) => {
      const top = -ch;
      if (i === 0) { cubes(-30, top - 4, 4, 3, 62, P(t, 26.5, .8)); label("COMPANY KE SHARES", 0, top - 250, 28, WHITE, INK, P(t, 27.4, .3)); label("BUY", -150, top - 70, 26, GRN, WHITE, P(t, 28.3, .25), { rot: -.08 }); label("SELL", 150, top - 70, 26, RED, WHITE, P(t, 28.5, .25), { rot: .08 }); }
      if (i === 1) { cubes(-70, top - 4, 2, 2, 62, 1); redX(-70, top - 70, 60, P(t, 30.4, .35)); doc(110, top - 80, 1.15, P(t, 30.8, .35)); label("CONTRACT", 110, top - 190, 26, YEL, INK, P(t, 31.0, .3), { rot: .06 }); }
      if (i === 2) { goldBar(-120, top - 40, .9, P(t, 33.5, .3), ""); silverBar(10, top - 36, .9, P(t, 34.1, .3)); barrel(135, top - 56, 1.1, P(t, 34.8, .3)); }
      if (i === 3) coinB(0, top - 90, 78, P(t, 36.5, .4));
    } });
  });
  // spotlight + focus tag on commodity in the wide shot
  if (foc > 0) { const cx = -160 + 2 * 560; if (TH !== "hd2d") { x.save(); x.globalAlpha = .55 * foc; x.fillStyle = MAPBG; x.fillRect(-900, 0, 3400, 1430); x.restore(); } spot(cx, 300, 1430, 620, foc);
    shop(cx, 1430, 470, MK[2][1], "COMMODITY", 1, { num: 3, ts: 50, inner: (w, ch) => { goldBar(-120, -ch - 40, .9, 1, ""); silverBar(10, -ch - 36, .9, 1); barrel(135, -ch - 56, 1.1, 1); } });
    const g = P(t, 39.7, .35); if (g > 0) card(cx, 430, tw("FOCUS: GOLD", 96, HD) + 110, 190, YEL, g, { rot: -.04, r: 26, edge: 16, draw: () => T("FOCUS: GOLD", 0, 32, 96, INK, { f: HD, al: "center" }) });
    goldBar(cx - 120, 980, 2.0 * eo(P(t, 39.9, .4)), P(t, 39.9, .4), "999"); }
  const ft = P(t, 24.9, .35) * (1 - P(t, 26.0, .25)); if (ft > 0) card(1000 - 160, 420, tw("MARKET: 4 TYPE", 92, HD) + 110, 190, YEL, ft, { rot: -.03, r: 26, edge: 16, draw: () => T("MARKET: 4 TYPE", 0, 32, 92, INK, { f: HD, al: "center" }) });
});
// H · save: the 30-day climb starts here
at(9600, t => {
  const hp = P(t, 40.0, .6); if (hp > 0) { const k = eo(hp); x.save(); x.translate(760, 1430); x.scale(1, k);
    const hill = new Path2D(); hill.moveTo(-480, 0); hill.bezierCurveTo(-300, -200, -160, -620, 60, -640); hill.bezierCurveTo(260, -650, 380, -240, 520, 0); hill.closePath();
    sticker(hill, "#24402F", { bb: [-480, -640, 1000, 640], edge: 12 }); x.restore(); }
  const path = [[520, 1400], [700, 1330], [560, 1220], [820, 1130], [660, 1010], [880, 930], [800, 820]];
  const lp = P(t, 41.8, 1.6); if (lp > 0) { x.save(); x.lineCap = "round"; x.setLineDash([4, 30]); x.lineWidth = 16; x.strokeStyle = WHITE; x.beginPath();
    const n = Math.max(2, Math.round(lp * 60)); for (let i = 0; i < n; i++) { const u = i / 59 * (path.length - 1), j = Math.min(path.length - 2, Math.floor(u)), k = u - j;
      const X = lerp(path[j][0], path[j + 1][0], eio(k)), Y = lerp(path[j][1], path[j + 1][1], k); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); x.restore(); }
  flag(470, 1420, RED, "SAVE", P(t, 41.0, .5), { h: 300, w: 220, fh: 100, ts: 46, tc: WHITE });
  flag(800, 830, "#F2B705", "30 DIN", P(t, 42.2, .5), { h: 220, w: 210, fh: 86, ts: 36 });
  const ys = P(t, 43.0, .35); if (ys > 0) { label("YAHAN SE", 760, 1250, 40, YEL, INK, ys, { rot: .05 }); arrow(700, 1290, 560, 1380, P(t, 43.2, .4), YEL, 10); }
  label("🔖 SAVE KARO", 450, 650, 46, WHITE, INK, P(t, 41.2, .35), { rot: -.04 });
});
// I · chart -> candles
at(10900, t => {
  label("CHART", 470, 640, 44, YEL, INK, P(t, 45.6, .3), { rot: -.05 });
  billboard(700, 1430, 640, 470, P(t, 44.0, .5), (w, h) => {
    x.strokeStyle = "#E3E8EF"; x.lineWidth = 2; for (let i = 1; i < 5; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 5); x.lineTo(w / 2, -h / 2 + i * h / 5); x.stroke(); }
    const f = u => 120 - u * 200 + Math.sin(u * 15) * 50 + Math.sin(u * 37) * 14;
    const lp = P(t, 45.3, 1.0), la = 1 - P(t, 47.2, .4); if (la > 0) { x.save(); x.globalAlpha = la; x.lineWidth = 7; x.lineJoin = "round"; x.strokeStyle = BLU; x.beginPath(); const n = Math.max(2, Math.round(lp * 60)); for (let i = 0; i < n; i++) { const u = i / 59; const X = -w / 2 + 30 + u * (w - 60); i ? x.lineTo(X, f(u)) : x.moveTo(X, f(u)); } x.stroke(); x.restore(); }
    for (let i = 0; i < 14; i++) { const u = (i + .5) / 14, cx = -w / 2 + 30 + u * (w - 60), a = f(u - .5 / 14), b = f(u + .5 / 14), up = b < a;
      candle(cx, Math.min(a, b) - 26, Math.max(a, b) + 26, Math.min(a, b), Math.max(a, b) + 4, 26, up ? GRN : RED, P(t, 47.2 + i * .05, .3)); }
  });
  label("= CANDLES", 900, 640, 40, GRN, WHITE, P(t, 47.5, .3), { rot: .05 });
});
// J · one candle: open, high, low, close; green up, red down
at(12100, t => {
  const st = P(t, 48.2, .4); if (st > 0) sticker(rr(560, 1430 - 120 * eo(st), 300, 120 * eo(st), 10), "#4A5568", { bb: [560, 1310, 300, 120] });
  const cx = 710, col = t >= 52.4 ? GRN : WHITE, cp = P(t, 48.6, .4);
  candle(cx, 640, 1260, 790, 1120, 190, col, cp);
  const lf = 1 - P(t, 53.8, .3);
  const L = (s, y, side, a) => { const p = P(t, a, .3); if (p <= 0) return; x.save(); x.globalAlpha *= lf; x.strokeStyle = WHITE; x.lineWidth = 5; x.setLineDash([8, 10]); x.beginPath(); x.moveTo(cx + side * (s === "HIGH" || s === "LOW" ? 14 : 100), y); x.lineTo(cx + side * 160, y); x.stroke(); x.setLineDash([]);
    x.fillStyle = YEL; x.fill(circ(cx + side * (s === "HIGH" || s === "LOW" ? 0 : 95), y, 10)); label(s, cx + side * 255, y, 40, WHITE, INK, p, { f: HD }); x.restore(); };
  L("OPEN", 1120, -1, 49.8); L("HIGH", 640, 1, 50.4); L("LOW", 1260, 1, 51.0); L("CLOSE", 790, -1, 51.7);
  if (t >= 52.4) { const g = P(t, 52.4, .3); if (g < 1) { x.save(); x.globalAlpha = 1 - g; x.strokeStyle = GRN; x.lineWidth = 10; x.strokeRect(cx - 95 - 40 * g, 790 - 40 * g, 190 + 80 * g, 330 + 80 * g); x.restore(); } }
  arrow(cx + 210, 1100, cx + 210, 760, P(t, 53.0, .45), GRN, 16); label("PRICE ↑", cx + 220, 690, 40, GRN, WHITE, P(t, 53.3, .3));
  candle(1000, 700, 1260, 800, 1150, 160, RED, P(t, 54.0, .35));
  arrow(1125, 820, 1125, 1160, P(t, 54.5, .45), RED, 16); label("PRICE ↓", 1000, 1360, 40, RED, WHITE, P(t, 54.8, .3));
});
// K · the truth: market isn't dangerous; get-rich-quick thinking is
at(13400, t => {
  signpost(455, 1430, "", INK, P(t, 55.3, .4), { h: 480, w: 330, sz: 38, lines: ["AB EK", "SACH BAAT"], rot: -.04 });
  shop(830, 1430, 420, BLU, "MARKET", P(t, 55.6, .4), { ts: 56 });
  const kp = P(t, 57.3, .3); if (kp > 0) { label("KHATARNAK?", 830, 1150, 38, WHITE, RED, kp, { rot: -.04 }); strike(690, 1160, 970, 1140, P(t, 58.0, .3)); }
  label("✓ NAHI", 890, 1260, 40, GRN, WHITE, P(t, 58.1, .3), { rot: .06 });
});
at(14200, t => {
  const sp = P(t, 58.9, .45); if (sp > 0) { x.save(); x.translate(770, 1120); x.scale(1.3, 1.3); slot(0, 0, sp); x.restore(); }
  bubble(860, 660, 320, 170, "₹₹₹ KAL TAK!", P(t, 59.6, .4) * (1 - P(t, 62.2, .3)), { ts: 32, tc: GRN, tail: [[790, 780, 16], [760, 820, 10]] });
  stamp("KHATARNAK", 790, 1400, 50, RED, P(t, 60.6, .3), -.1);
  const dp = P(t, 62.2, .5); if (dp > 0) { const e = eo(dp); die(450, lerp(1100, 1400, e), 70, (1 - e) * 6 + .3, 5); die(530, lerp(1060, 1420, e), 64, (1 - e) * -7 - .2, 3); label("GAMBLING", 490, 1250, 32, WHITE, INK, P(t, 62.6, .3), { rot: -.06 }); }
  redX(490, 1390, 66, P(t, 63.0, .35));
  const sk = P(t, 63.7, .35); if (sk > 0) card(600, 660, tw("TRADING = SKILL ✓", 56, HD) + 90, 140, GRN, sk, { rot: -.03, r: 22, edge: 14, draw: () => T("TRADING = SKILL ✓", 0, 21, 56, WHITE, { f: HD, al: "center", stroke: INK, sw: 9 }) });
});
// L · how to start: four numbered posts along the road
const STEPS = [["SEEKHO", YEL, 67.0], ["MARK", "#7FD1FF", 68.1], ["PRACTICE", "#7FE0A8", 70.6], ["REAL ₹", ORG, 72.5]];
at(16300, t => { // post i world = 15400 + i*600 -> local -360 + i*600 (+140 so it sits right of the host)
  label("SHURUAAT", -360 + 140, 620, 50, YEL, INK, P(t, 65.5, .35) * (1 - P(t, 66.8, .3)), { rot: -.03 });
  STEPS.forEach(([name, col, a], i) => { const cx = -360 + i * 600 + 140, p = P(t, a, .4); if (p <= 0) return; const k = back(p);
    x.save(); x.translate(cx, 1430); x.scale(k, k);
    sticker(rr(-12, -360, 24, 360, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
    sticker(rr(-190, -760, 380, 400, 22), WHITE, { bb: [-190, -760, 380, 400] });
    x.fillStyle = col; x.fill(circ(-170, -760, 46)); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(circ(-170, -760, 46)); T(String(i + 1), -170, -738, 58, INK, { f: HD, al: "center" });
    label(name, 0, -330, 46, col, INK, 1);
    if (i === 0) { book(0, -570, 1.5, 1); }
    if (i === 1) { x.save(); x.translate(0, -580); sticker(rr(-140, -110, 280, 220, 10), "#11151C", { edge: 6, sd: .4, shade: false }); x.lineWidth = 6; x.strokeStyle = GRN; x.beginPath(); x.moveTo(-110, 70); x.lineTo(-50, 10); x.lineTo(0, 40); x.lineTo(60, -40); x.lineTo(110, -60); x.stroke();
      const mk = P(t, 69.6, .5); if (mk > 0) { x.strokeStyle = RED; x.lineWidth = 8; x.beginPath(); x.ellipse(0, 40, 50, 40, 0, 0, Math.PI * 2 * eo(mk)); x.stroke(); }
      x.restore(); label("CONCEPTS", 0, -440, 28, WHITE, INK, P(t, 68.9, .3)); }
    if (i === 2) { T("₹0", 0, -540, 150, GRN, { f: HD, al: "center", stroke: INK, sw: 10 }); stamp("BINA PAISE", 0, -450, 30, BLU, P(t, 71.0, .3), -.06); }
    if (i === 3) { x.save(); x.translate(0, -600); x.lineWidth = 8; x.strokeStyle = INK; x.beginPath(); x.moveTo(-130, -20); x.lineTo(130, -20); x.moveTo(0, -20); x.lineTo(0, 110); x.moveTo(-60, 110); x.lineTo(60, 110); x.stroke();
      const tilt = .12 * eo(P(t, 74.6, .5)); x.rotate(-tilt); x.fillStyle = YEL; x.fill(rr(-150, -14, 80, 30, 6)); x.lineWidth = 4; x.stroke(rr(-150, -14, 80, 30, 6)); T("₹", -110, 10, 26, INK, { f: HD, al: "center" }); x.restore();
      label("LOSS: CHHOTA", 0, -470, 30, WHITE, RED, P(t, 74.8, .3), { rot: .04 }); emoji("😴", 100, -660, 90 * back(P(t, 75.3, .35))); label("NEEND ✓", -60, -805, 30, GRN, WHITE, P(t, 75.4, .3), { rot: -.06 }); }
    x.restore(); });
});
// M · remember: money later, learning first (the two boards swap)
at(18500, t => {
  const sw = eio(P(t, 79.0, .7)), A = [545, 875];
  const pos = i => { const from = A[i], to = A[1 - i]; return [lerp(from, to, sw), -Math.sin(Math.PI * sw) * (i ? 120 : -60)]; };
  const pp = P(t, 76.7, .4);
  for (const [i, txt, col] of [[0, "PAISA", YEL], [1, "SEEKHNA", GRN]]) { const [X, dy] = pos(i);
    signpost(X, 1430, txt, INK, pp, { h: 360 + dy, sz: 42, fill: col, w: 290 }); }
  for (const [n, X] of [[1, 545], [2, 875]]) { const p = P(t, 76.9, .3); if (p <= 0) continue; x.save(); x.translate(X, 940); x.scale(back(p), back(p)); sticker(circ(0, 0, 40), WHITE, { edge: 8 }); T(String(n), 0, 20, 52, INK, { f: HD, al: "center" }); x.restore(); }
  label("BAAD MEIN", lerp(545, 875, sw), 1235, 36, WHITE, INK, P(t, 78.4, .3), { rot: .05 });
  label("PEHLE ✓", lerp(875, 545, sw), 1235, 36, GRN, WHITE, P(t, 79.7, .3), { rot: -.05 });
  label("YAAD RAKHO", 700, 650, 50, YEL, INK, P(t, 76.7, .35), { rot: -.03 });
});
// N · tomorrow: Day 2 — how many types of traders?
at(19800, t => {
  milestone(455, 1430, "2", "KAL", P(t, 80.1, .45), { w: 190, h: 290, cap: "#7FD1FF", sc: RED });
  const cp = P(t, 81.4, .45); if (cp > 0) { const k = back(cp); x.save(); x.translate(800, 1430); x.scale(k, k);
    sticker(rr(-225, -460, 450, 460, 10), "#6B4226", { bb: [-250, -460, 500, 460] }); x.fillStyle = "#1A2130"; x.fillRect(-197, -430, 394, 360); x.fillStyle = "rgba(160,200,255,.10)"; x.fillRect(-197, -430, 394, 360);
    x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 6; x.beginPath(); x.moveTo(-180, -400); x.lineTo(-120, -330); x.stroke(); x.lineWidth = 4; x.strokeStyle = INK; x.strokeRect(-197, -430, 394, 360);
    const tum = P(t, 83.7, .35);
    [-135, -45, 45].forEach((fx, i) => { figure(fx, -80, .85, "#A0A8B5"); const q = P(t, 82.0 + i * .15, .3); if (q > 0) T("?", fx, -330, 60 * back(q), [YEL, RED, YEL][i], { f: HD, al: "center", stroke: INK, sw: 8 }); });
    if (tum > 0) { x.globalAlpha = tum; figure(135, -80, .85, null, { dashed: true }); label("TUM?", 135, -350, 30, RED, WHITE, tum, { rot: .06 }); x.globalAlpha = 1; }
    x.restore();
    const sg = t < 83.5 ? "KITNE TYPE?" : "KAUN SA TRADER?"; card(800, 905, tw(sg, 40, HD) + 60, 84, WHITE, P(t, 81.6, .35), { r: 14, draw: () => T(sg, 0, 15, 40, INK, { f: HD, al: "center" }) }); }
});
// O · end: profile on the shop wall, follow
at(21100, t => {
  const wp = P(t, 84.6, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore();
     }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 85.0, .35), { rot: -.02 });
  const p = P(t, 85.2, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 85.95, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 85.7) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  label("NEXT: DAY 2", 560, 1150, 34, WHITE, INK, P(t, 86.0, .3), { rot: -.05 });
  label("KAL MILTE HAIN 👋", 720, 1265, 38, GRN, WHITE, P(t, 86.6, .35), { rot: .04 });
  const d = P(t, 87.3, .5); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});

// ---------- frame ----------
function talking(t) { for (const [a, b] of TL.words) if (t >= a && t < b) { const u = (t - a) / (b - a); return .35 + .65 * Math.abs(Math.sin(u * Math.PI * 2)); } return 0; }
const POINT = [1.1, 3.75, 7.6, 8.5, 10.75, 12.0, 13.05, 13.9, 15.9, 17.1, 18.8, 21.6, 23.0, 26.5, 27.4, 30.4, 30.8, 33.5, 34.8, 36.5, 39.7, 41.2, 43.0, 45.6, 47.4,
  49.8, 50.4, 51.0, 51.7, 53.0, 54.5, 57.3, 58.1, 59.6, 60.6, 62.6, 63.7, 67.0, 69.6, 71.0, 74.8, 75.3, 78.4, 79.7, 81.6, 83.7, 86.0];
function pointAmt(t) { let m = 0; for (const a of POINT) if (t >= a - .1 && t < a + 1.1) m = Math.max(m, Math.sin(Math.PI * cl((t - a + .1) / 1.2))); return m; }
let DIST = []; // cumulative ride distance per frame (for wheel spin)
export function init(ctx, tl, dp) { x = ctx; TL = tl; DP = dp; HT = mkDots("rgba(0,0,0,1)", 7, 2.2); HTL = mkDots("rgba(255,255,255,.07)", 11, 3); themeInit();
  let d = 0; const n = Math.ceil(TL.duration * TL.fps) + 2; for (let f = 0; f < n; f++) { const t = f / TL.fps; d += camV(t - OFF) / TL.fps; DIST.push(d); } }
export function frame(f) {
  FR = f; const t = f / TL.fps, tb = t - OFF; x.setTransform(SS, 0, 0, SS, 0, 0); x.clearRect(0, 0, W, H);
  const { X: cx, Z: z } = cam(tb), ride = cl(camV(tb) / 2600);
  if (TH === "sci") sciSky(cx, z, t); else if (TH === "hd2d") hdSky(cx, z, t); else board(cx, z);
  const world = () => {
    x.save(); x.translate(540, 1250); x.scale(z, z); x.translate(-cx, -1250);
    if (TH === "sci") { buildingsSci(cx); streetSci(cx, z); } else if (TH === "hd2d") streetHD(cx, z); else { buildings(cx); street(cx, z); }
    for (const [wx, fn] of ST) { if (Math.abs(wx - cx) * z > 2600) continue; x.save(); x.translate(wx - 540, 0); fn(tb); x.restore(); }
    const hx = cx + (225 - 540) / z;
    if (TH === "sci") { x.save(); x.shadowColor = CY; x.shadowBlur = 24; x.lineWidth = 6; x.strokeStyle = "rgba(46,232,255,.9)"; x.stroke(ell(hx + 30, 1645, 210, 30)); x.restore(); }
    rider(hx, 1605, .98, t, { ride, dist: DIST[Math.min(f, DIST.length - 1)], talk: talking(t), point: pointAmt(tb) * .9 * (1 - ride), wave: tb > 86.6 && tb < 88.0, brow: pointAmt(tb) * 6 });
    x.restore(); };
  if (TH === "hd2d") { const save = x; x = LWC; x.setTransform(1 / 3, 0, 0, 1 / 3, 0, 0); x.clearRect(0, 0, W, H); world(); x = save;
    const id = LWC.getImageData(0, 0, LW.width, LW.height), d = id.data; for (let i = 3; i < d.length; i += 4) { if (d[i] < 120) d[i] = 0; else if (d[i] < 255) { const k = 255 / d[i]; d[i - 3] = Math.min(255, d[i - 3] * k); d[i - 2] = Math.min(255, d[i - 2] * k); d[i - 1] = Math.min(255, d[i - 1] * k); d[i] = 255; } } LWC.putImageData(id, 0, 0);
    x.save(); x.imageSmoothingEnabled = false; x.drawImage(LW, 0, 0, W, H); x.restore(); hdPost(cx, t); }
  else world();
  hookCard(t);
  x.save(); const g = x.createLinearGradient(0, 200, 0, 560); g.addColorStop(0, "rgba(14,12,28,0)"); g.addColorStop(.25, "rgba(14,12,28,.8)"); g.addColorStop(.8, "rgba(14,12,28,.8)"); g.addColorStop(1, "rgba(14,12,28,0)"); x.fillStyle = g; x.fillRect(0, 200, W, 360); x.restore();
  sectionTag(t); captions(t);
  const v = x.createRadialGradient(540, 1000, 600, 540, 1000, 1300); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.35)"); x.fillStyle = v; x.fillRect(0, 0, W, H);
  if (t < .2) { x.fillStyle = `rgba(0,0,0,${1 - t / .2})`; x.fillRect(0, 0, W, H); }
}
