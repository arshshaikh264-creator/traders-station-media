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
  [-0.55, 0.05, 0, 1], [6.9, 7.4, 1300, 1], [12.4, 12.9, 2600, 1], [18.6, 19.1, 3900, 1], [23.3, 23.7, 3900, 1.03], [27.3, 27.7, 3900, 1], [31.7, 32.1, 3900, 1.03],
  [36.0, 36.5, 5200, 1], [42.6, 43.2, 7600, 1], [51.3, 51.9, 8800, 1], [57.5, 58.1, 10000, 1], [63.5, 64.1, 11200, 1], [70.2, 70.8, 12500, 1],
  [74.0, 74.5, 13800, 1], [82.4, 82.9, 15000, 1], [87.2, 87.7, 15660, 1], [93.6, 94.1, 16260, 1], [96.7, 97.2, 16860, 1], [99.7, 100.2, 17460, 1],
  [102.6, 103.1, 18800, 1], [107.8, 108.3, 20100, 1], [112.4, 112.9, 21400, 1]];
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
// Reel 35 · Day 2 "Kaun sa trader?" (body clock t)
const ST = [];
const at = (wx, fn) => ST.push([wx, fn]);
const TC = [ORG, BLU, "#8E5CE8", GRN];                        // trader 1..4 colours
const TN = ["SCALPER", "INTRADAY", "SWING", "POSITIONAL"];
function numBadge(cx, cy, n, r, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); sticker(circ(0, 0, r), TC[n - 1], { edge: 8 }); T(String(n), 0, r * .44, r * 1.25, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); x.restore(); }
function arrowSign(cx, cy, w, h, col, txt, p, dir = 1) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  const pth = dir > 0 ? poly([[-w / 2, -h / 2], [w / 2 - 30, -h / 2], [w / 2, 0], [w / 2 - 30, h / 2], [-w / 2, h / 2]]) : poly([[w / 2, -h / 2], [-w / 2 + 30, -h / 2], [-w / 2, 0], [-w / 2 + 30, h / 2], [w / 2, h / 2]]);
  sticker(pth, col, { edge: 8, bb: [-w / 2, -h / 2, w, h] }); T(txt, -dir * 8, h * .3, h * .8, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); x.restore(); }
function clock(cx, cy, r, p, spd, t) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  sticker(rr(-14, -r - 26, 28, 22, 5), "#4A5568", { edge: 6, sd: .4, shade: false }); sticker(circ(0, 0, r), WHITE, { edge: 10, bb: [-r, -r, 2 * r, 2 * r] });
  x.lineWidth = 5; x.strokeStyle = INK; x.stroke(circ(0, 0, r)); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.beginPath(); x.moveTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); x.lineTo(Math.cos(a) * r * .9, Math.sin(a) * r * .9); x.stroke(); }
  const a = t * spd; x.lineCap = "round"; x.lineWidth = 8; x.strokeStyle = RED; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.sin(a) * r * .72, -Math.cos(a) * r * .72); x.stroke();
  x.lineWidth = 9; x.strokeStyle = INK; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.sin(a / 12) * r * .45, -Math.cos(a / 12) * r * .45); x.stroke(); x.fillStyle = INK; x.fill(circ(0, 0, 9)); x.restore(); }
function crate(cx, by, w, h, txt, sz, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  sticker(rr(-w / 2, -h, w, h, 10), "#C8935A", { bb: [-w / 2, -h, w, h] }); x.lineWidth = 5; x.strokeStyle = "#7A5230"; x.beginPath(); x.moveTo(-w / 2 + 12, -h + 12); x.lineTo(w / 2 - 12, -12); x.moveTo(w / 2 - 12, -h + 12); x.lineTo(-w / 2 + 12, -12); x.stroke();
  x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-w / 2, -h, w, h, 10)); card(0, -h / 2, tw(txt, sz, HD) + sz, sz * 1.5, WHITE, 1, { r: 10, edge: 6, shade: false, draw: () => T(txt, 0, sz * .36, sz, INK, { f: HD, al: "center" }) }); x.restore(); }
function scoreboard(cx, cy, n, p, sub, subP) { chalkboard(cx, cy, 600, 300, p, () => {
  numBadge(-232, -60, n, 46, 1); T(TN[n - 1], 45, -38, TN[n - 1].length > 8 ? 50 : 60, WHITE, { f: HD, al: "center" });
  if (subP > 0) { x.save(); x.globalAlpha *= subP; T(sub, 0, 80, 48, YEL, { f: HD, al: "center" }); x.restore(); } }); }
function chip(s, cx, cy, sz, col, p, rot = 0) { label(s, cx, cy, sz, col, col === YEL || col === WHITE ? INK : WHITE, p, { rot }); }
function heading(s, cx, cy, sz, fill, txt, p, rot = -.03) { if (p <= 0) return; card(cx, cy, tw(s, sz, HD) + sz * 1.6, sz * 2.1, fill, p, { rot, r: 22, edge: 14, draw: () => T(s, 0, sz * .36, sz, txt, { f: HD, al: "center" }) }); }

// A · Day 2 milestone + a signpost of four "?" arrows: trader banna hai, lekin kaun sa?
at(0, t => {
  milestone(820, 1430, "2", "", P(t, .15, .45), { w: 280, h: 400 });
  sticker(rr(458, 760, 24, 670, 6), "#7A5230", { edge: 7, sd: .5, shade: false, bb: [458, 760, 24, 670] });
  TC.forEach((c, i) => arrowSign(470 + (i % 2 ? -10 : 70), 820 + i * 100, 220, 74, c, "?", P(t, 1.2 + i * .2, .35), i % 2 ? -1 : 1));
  bubble(780, 760, 420, 190, "KAUN SA?", P(t, 2.4, .4) * (1 - P(t, 4.7, .25)), { ts: 54, tail: [[640, 880, 18], [600, 920, 11]] });
  label("SAWAAL #1", 820, 1010, 36, YEL, INK, P(t, 3.8, .35), { rot: .08 });
  heading("TYPE KAISE DECIDE?", 720, 690, 46, PAPER, INK, P(t, 4.9, .4));
});
// B · the type formula on a chalkboard: TYPE = HOLD TIME
at(1300, t => {
  chalkboard(700, 880, 640, 420, P(t, 7.3, .45), () => {
    T("Type formula", 0, -110, 60, WHITE, { f: HD, al: "center" });
    x.save(); x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = "rgba(255,253,247,.7)"; x.beginPath(); x.moveTo(-220, -80); x.lineTo(220 * (2 * eo(P(t, 7.8, .6)) - 1), -80); x.stroke(); x.restore();
    const a = P(t, 8.6, .3); if (a > 0) card(-200, 40, 190, 100, YEL, a, { r: 16, edge: 9, draw: () => T("TYPE", 0, 18, 46, INK, { f: HD, al: "center" }) });
    const eq = P(t, 9.3, .25); if (eq > 0) T("=", -62, 62, 70 * back(eq), WHITE, { f: HD, al: "center" });
    const b = P(t, 10.2, .3); if (b > 0) card(110, 40, 300, 100, GRN, b, { r: 16, edge: 9, draw: () => T("HOLD TIME", 0, 16, 40, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }) });
  });
  label("SIMPLE ✓", 930, 650, 40, GRN, WHITE, P(t, 7.6, .35), { rot: .07 });
  clock(560, 1290, 90, P(t, 10.9, .4), 6, t); label("KITNI DER?", 820, 1300, 40, WHITE, INK, P(t, 11.3, .35), { rot: -.04 });
});
// C · four traders at the BUY counter, gold at $3,700, same $100 profit
at(2600, t => {
  const fp = P(t, 12.9, .5); if (fp > 0) TC.forEach((c, i) => { const q = P(t, 13.1 + i * .18, .4); if (q <= 0) return; const fx = 500 + i * 135;
    x.save(); x.translate(0, (1 - eo(q)) * 120); figure(fx, 1270, .95, c); x.restore(); numBadge(fx, 1215, i + 1, 26, q); });
  if (fp > 0) { x.save(); x.translate(700, 1430); x.scale(1, eo(fp)); sticker(rr(-330, -200, 660, 200, 10), "#C8935A", { bb: [-330, -200, 660, 200] });
    x.fillStyle = "rgba(0,0,0,.16)"; for (let i = 0; i < 3; i++) x.fill(rr(-320, -170 + i * 52, 640, 7, 3)); x.restore();
    label("BUY COUNTER", 700, 1340, 34, WHITE, INK, fp); }
  const g = P(t, 14.4, .4) * (1 - P(t, 16.5, .3)); if (g > 0) { goldBar(700, 880, 1.4, g, "999"); label("BUY $3,700", 700, 740, 48, YEL, INK, g, { rot: -.04 }); }
  heading("SAB KA PROFIT", 700, 760, 50, YEL, INK, P(t, 16.7, .4));
  TC.forEach((c, i) => label("+$100", 500 + i * 135, 950, 30, GRN, WHITE, P(t, 18.4 + i * .1, .3), { rot: (i % 2 ? .08 : -.08) }));
});
// D · one trading screen, four traders: same $100, different time and pips
const TRD = [[19.0, 20.0, 22.4, "2 MIN", "20 PIPS", 70, "1m"], [23.6, 24.4, 26.7, "SHAAM TAK", "200 PIPS", 130, "15m"], [27.6, 28.5, 31.0, "1 WEEK", "600 PIPS", 200, "4H"], [32.0, 33.0, 35.6, "2 MONTHS", "1000 PIPS", 260, "D"]];
at(3900, t => {
  const k = t < 23.6 ? 0 : t < 27.6 ? 1 : t < 32.0 ? 2 : 3, [s0, s1, s2, tag, pips, zh, tf] = TRD[k];
  billboard(700, 1430, 640, 470, P(t, 19.0, .5), (w, h) => {
    x.fillStyle = "#F7F9FC"; x.fillRect(-w / 2, -h / 2, w, h);
    x.strokeStyle = "#E3E8EF"; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 6); x.lineTo(w / 2, -h / 2 + i * h / 6); x.stroke(); }
    T("XAUUSD · " + tf, -w / 2 + 20, -h / 2 + 34, 24, INK, { f: HD });
    const ey = 150, ex = -w / 2 + 170, zp = P(t, s1, .6);
    x.fillStyle = "rgba(34,181,115,.22)"; x.fillRect(ex, ey - zh * eo(zp), w / 2 - 40 - ex, zh * eo(zp)); x.fillStyle = "rgba(230,57,70,.18)"; x.fillRect(ex, ey, w / 2 - 40 - ex, 50 * eo(zp));
    x.strokeStyle = BLU; x.lineWidth = 4; x.setLineDash([12, 8]); x.beginPath(); x.moveTo(-w / 2 + 20, ey); x.lineTo(w / 2 - 20, ey); x.stroke(); x.setLineDash([]);
    label("BUY 3,700", -w / 2 + 110, ey + 34, 20, BLU, WHITE, P(t, s0 + .2, .3));
    for (let i = 0; i < 5; i++) { const cx = -w / 2 + 40 + i * 28, b = ey + 10 + Math.sin(i * 2.1 + k) * 18; candle(cx, b - 34, b + 30, b - 16, b + 12, 16, i % 2 ? RED : GRN, 1); }
    const n = 7, cp = P(t, s1 + .1, 1.4); for (let i = 0; i < n; i++) { const q = P(cp, i / n, 1 / n); if (q <= 0) continue; const u = (i + 1) / n, cx = ex + 30 + i * 46, top = ey - zh * u - 6, bot = ey - zh * (u - 1 / n) + 8;
      candle(cx, top - 14, bot + 14, top, bot, 26, i === 2 ? RED : GRN, q); }
    const tp = P(t, s2, .3); if (tp > 0) { x.strokeStyle = GRN; x.lineWidth = 4; x.beginPath(); x.moveTo(ex, ey - zh); x.lineTo(w / 2 - 40, ey - zh); x.stroke(); label("TP +$100", w / 2 - 110, ey - zh - 30, 22, GRN, WHITE, tp); }
  });
  numBadge(420, 700, k + 1, 50, P(t, s0, .35)); label(tag, 900, 700, 40, YEL, INK, P(t, s0 + .3, .35), { rot: .04 });
  label(pips, 560, 1250, 40, WHITE, INK, P(t, s1 + .4, .35), { rot: -.05 }); stamp("+$100", 880, 1260, 48, GRN, P(t, s2, .3), .08);
  TC.forEach((c, i) => { const done = t > TRD[i][2], q = P(t, 19.2 + i * .08, .3); if (q <= 0) return; x.save(); x.globalAlpha *= i <= k ? 1 : .45; sticker(circ(560 + i * 95, 1370, 22), done ? c : "#4A5568", { edge: 6, shade: false }); x.restore(); });
});
// E · profit same; only time and lot size differ: small move = big lot, big move = small lot
at(5200, t => {
  heading("PROFIT SAME ✓", 700, 650, 48, GRN, WHITE, P(t, 36.4, .4));
  label("TIME ≠", 540, 800, 36, WHITE, INK, P(t, 37.4, .3), { rot: -.05 }); label("LOT SIZE ≠", 860, 800, 36, WHITE, INK, P(t, 38.1, .3), { rot: .05 });
  crate(530, 1430, 250, 250, "BADA LOT", 32, P(t, 39.5, .45)); arrow(530, 1130, 530, 1050, P(t, 39.1, .4), ORG, 12); label("CHHOTA MOVE", 530, 990, 30, ORG, WHITE, P(t, 39.2, .3));
  crate(880, 1430, 130, 110, "CHHOTA", 22, P(t, 41.8, .45)); arrow(880, 1290, 880, 960, P(t, 40.7, .5), GRN, 12); label("BADA MOVE", 880, 900, 30, GRN, WHITE, P(t, 40.8, .3));
});
// F-I · cricket: scalper T20, intraday ODI, swing Test, positional series
at(7600, t => {
  heading("🏏 CRICKET SE SAMJHO", 640, 650, 44, YEL, INK, P(t, 43.0, .4) * (1 - P(t, 44.6, .25)));
  scoreboard(700, 860, 1, P(t, 44.2, .45), "= T20", P(t, 45.9, .3));
  clock(560, 1250, 95, P(t, 47.4, .4), 22, t); label("SECONDS–MINUTES", 760, 1380, 30, WHITE, INK, P(t, 47.8, .3), { rot: -.03 });
  chip("1M CHART", 870, 1140, 32, ORG, P(t, 49.4, .3), .05); chip("5M CHART", 900, 1240, 32, ORG, P(t, 50.4, .3), -.05);
});
at(8800, t => {
  scoreboard(700, 860, 2, P(t, 51.8, .45), "= ODI · 1 DIN", P(t, 53.7, .3));
  const sp = P(t, 56.0, .4); if (sp > 0) { emoji("☀️", 520, 1190, 120 * back(sp)); label("SUBAH TRADE", 520, 1310, 30, YEL, INK, sp); }
  const mp = P(t, 56.9, .4); if (mp > 0) { emoji("🌙", 880, 1190, 120 * back(mp)); label("SHAAM BAND", 880, 1310, 30, NAVY, WHITE, mp); }
  arrow(600, 1150, 800, 1150, P(t, 56.4, .5), WHITE, 10);
});
at(10000, t => {
  scoreboard(700, 860, 3, P(t, 58.0, .45), "= TEST MATCH", P(t, 59.7, .3));
  const cp = P(t, 60.9, .4); if (cp > 0) card(560, 1230, 260, 230, WHITE, cp, { r: 16, draw: () => { x.fillStyle = RED; x.fill(rr(-130, -115, 260, 60, 14)); T("HOLD", 0, -72, 34, WHITE, { f: HD, al: "center" }); T("DIN →", 0, 0, 44, INK, { f: HD, al: "center" }); T("HAFTE", 0, 62, 50, "#8E5CE8", { f: HD, al: "center" }); } });
  chip("4H CHART", 880, 1150, 32, "#8E5CE8", P(t, 62.8, .3), .05); chip("DAILY CHART", 880, 1260, 32, "#8E5CE8", P(t, 63.4, .3), -.04);
});
at(11200, t => {
  scoreboard(700, 860, 4, P(t, 64.0, .45), "= POORI SERIES", P(t, 66.1, .3));
  const tp = P(t, 66.3, .4); if (tp > 0) emoji("🏆", 900, 1210, 130 * back(tp));
  label("HAFTE → MAHINE", 560, 1120, 34, WHITE, INK, P(t, 67.5, .3), { rot: -.04 });
  arrow(470, 1380, 760, 1210, P(t, 69.0, .6), GRN, 16); label("BADA TREND", 640, 1370, 30, GRN, WHITE, P(t, 69.4, .3), { rot: -.04 });
});
// J · save: four type cards on a bench, pick yours
at(12500, t => {
  flag(330, 1420, RED, "SAVE", P(t, 70.7, .5), { h: 300, w: 220, fh: 100, ts: 46, tc: WHITE });
  const bp = P(t, 71.0, .4); if (bp > 0) { x.save(); x.translate(800, 1430); x.scale(1, eo(bp)); sticker(rr(-260, -150, 520, 34, 8), "#8B5A2B", { bb: [-260, -150, 520, 34] }); for (const s of [-1, 1]) sticker(rr(s * 220 - 12, -120, 24, 120, 5), "#7A5230", { edge: 6, sd: .4, shade: false }); x.restore(); }
  TC.forEach((c, i) => { const q = P(t, 71.3 + i * .15, .35); if (q <= 0) return; const k = back(q), cx = 620 + i * 120; x.save(); x.translate(cx, 1200); x.rotate((i - 1.5) * .05); x.scale(k, k);
    sticker(rr(-52, -80, 104, 160, 12), WHITE, { bb: [-52, -80, 104, 160], edge: 8 }); numBadge(0, -30, i + 1, 30, 1); T(TN[i].slice(0, 5), 0, 50, 20, INK, { f: HD, al: "center" }); x.restore(); });
  heading("APNA TYPE CHUNO", 740, 680, 44, YEL, INK, P(t, 71.8, .4));
});
// K · the truth: beginners start with scalping because it looks like fast money -> fast loss
at(13800, t => {
  signpost(450, 1430, "", INK, P(t, 74.4, .4), { h: 470, w: 320, sz: 38, lines: ["AB EK", "SACH BAAT"], rot: -.04 });
  const gp = P(t, 75.5, .45); if (gp > 0) { const k = back(gp); x.save(); x.translate(830, 1130); x.scale(k, k);
    sticker(rr(-12, 0, 24, 300, 6), "#4A5568", { edge: 6, sd: .4, shade: false });
    const arc = new Path2D(); arc.arc(0, 0, 190, Math.PI, 0); arc.lineTo(0, 0); arc.closePath(); sticker(arc, WHITE, { bb: [-190, -190, 380, 190], edge: 10 });
    [[GRN, Math.PI, Math.PI * 1.4], [YEL, Math.PI * 1.4, Math.PI * 1.7], [RED, Math.PI * 1.7, Math.PI * 2]].forEach(([c, a, b]) => { x.lineWidth = 30; x.strokeStyle = c; x.beginPath(); x.arc(0, 0, 150, a, b); x.stroke(); });
    T("SPEED", 0, -60, 26, INK, { f: HD, al: "center" });
    const nd = Math.PI * (1.15 + .7 * eio(P(t, 77.8, .8))) + Math.sin(t * 30) * .02 * P(t, 78.6, .2); x.lineCap = "round"; x.lineWidth = 10; x.strokeStyle = INK; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(nd) * 140, Math.sin(nd) * 140); x.stroke(); x.fillStyle = INK; x.fill(circ(0, 0, 16));
    x.restore(); label("SCALPING", 830, 1200, 34, WHITE, INK, P(t, 75.9, .3)); }
  label("FAST PAISA 💸", 830, 830, 36, GRN, WHITE, P(t, 77.8, .35) * (1 - P(t, 80.8, .25)), { rot: -.04 });
  stamp("FAST LOSS", 830, 830, 56, RED, P(t, 81.0, .3), -.08);
});
// L · best type: not the fastest, the one that fits your life
at(15000, t => {
  heading("BEST TYPE?", 700, 650, 46, PAPER, INK, P(t, 82.8, .4));
  const f = P(t, 83.3, .35); if (f > 0) card(540, 930, 250, 140, ORG, f, { rot: -.05, r: 20, draw: () => T("FAST", 0, 22, 62, WHITE, { f: HD, al: "center", stroke: INK, sw: 8 }) });
  redX(540, 930, 70, P(t, 84.2, .35));
  const l = P(t, 84.8, .4); if (l > 0) card(790, 1130, 340, 200, GRN, l, { rot: .04, r: 22, draw: () => { T("TUMHARI LIFE", 0, -14, 36, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); T("MEIN FIT ✓", 0, 50, 48, YEL, { f: HD, al: "center", stroke: INK, sw: 8 }); } });
  tick(980, 1000, 60, P(t, 87.0, .35));
});
// M · how to choose: four numbered posts along the road (time, nature, one type, stop loss)
const STP = [["TIME", YEL, 89.4], ["NATURE", "#7FD1FF", 94.0], ["1 TYPE", "#C9A7FF", 97.1], ["STOP LOSS", RED, 100.1]];
at(16700, t => { // post i world = 15940 + i*600
  heading("TYPE KAISE CHUNO", -220, 640, 44, YEL, INK, P(t, 87.6, .4) * (1 - P(t, 89.2, .3)));
  STP.forEach(([name, col, a], i) => { const cx = -220 + i * 600, p = P(t, a, .4); if (p <= 0) return; const k = back(p);
    x.save(); x.translate(cx, 1430); x.scale(k, k);
    sticker(rr(-12, -360, 24, 360, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
    sticker(rr(-200, -770, 400, 410, 22), WHITE, { bb: [-200, -770, 400, 410] });
    x.fillStyle = col; x.fill(circ(-180, -770, 46)); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(circ(-180, -770, 46)); T(String(i + 1), -180, -748, 58, INK, { f: HD, al: "center" });
    label(name, 0, -330, 44, col, col === RED ? WHITE : INK, 1);
    if (i === 0) { clock(-95, -650, 62, 1, 3, t); const s = P(t, 91.1, .3), w2 = P(t, 92.3, .3);
      if (s > 0) { chip("JOB", 90, -700, 26, WHITE, s, -.04); chip("BUSINESS", 90, -630, 26, WHITE, s, .03); }
      if (w2 > 0) { arrow(-150, -545, -60, -545, w2, INK, 8); chip("SWING", 60, -545, 26, "#8E5CE8", w2, -.03); chip("POSITIONAL", 0, -455, 26, GRN, P(t, 92.7, .3), .03); } }
    if (i === 1) { const q = P(t, 95.3, .35), r = P(t, 95.9, .35); if (q > 0) { emoji("🐢", -95, -620, 110 * back(q)); chip("SABR", -95, -500, 28, GRN, q); }
      if (r > 0) { emoji("🐇", 95, -620, 110 * back(r)); chip("SPEED", 95, -500, 28, ORG, r); } T("ya", 0, -600, 34, INK, { f: HD, al: "center", a: q }); }
    if (i === 2) { TC.forEach((c, j) => { const on = j === 2 && t > 97.7; sticker(circ(-135 + j * 90, -640, on ? 40 : 32), on ? c : "#C9CDD4", { edge: 6, shade: false }); T(String(j + 1), -135 + j * 90, -626, on ? 40 : 30, WHITE, { f: HD, al: "center", stroke: INK, sw: 6 }); });
      if (t > 97.7) { const rg = P(t, 97.7, .4); x.lineWidth = 6; x.strokeStyle = INK; x.beginPath(); x.arc(45, -640, 52 + 10 * (1 - rg), 0, 7); x.stroke(); }
      chip("SIRF EK", 0, -540, 30, "#8E5CE8", P(t, 97.4, .3)); chip("PRACTICE ↻", 0, -455, 28, GRN, P(t, 98.6, .3), .03); }
    if (i === 3) { const sh = new Path2D(); sh.moveTo(0, -730); sh.lineTo(110, -690); sh.lineTo(100, -560); sh.quadraticCurveTo(60, -490, 0, -460); sh.quadraticCurveTo(-60, -490, -100, -560); sh.lineTo(-110, -690); sh.closePath();
      sticker(sh, RED, { bb: [-110, -730, 220, 270], edge: 8 }); T("SL", 0, -575, 80, WHITE, { f: HD, al: "center", stroke: INK, sw: 8 });
      chip("HAR TRADE ✓", 0, -455, 26, YEL, P(t, 101.6, .3), -.03); }
    x.restore(); });
  stamp("ZAROORI", -220 + 3 * 600 + 150, 760, 40, RED, P(t, 102.3, .3), .1);
});
// N · remember: choose by your life, not by someone else's screen
at(18800, t => {
  heading("YAAD RAKHO", 700, 650, 48, YEL, INK, P(t, 103.0, .4));
  const mp = P(t, 104.4, .45); if (mp > 0) { const k = back(mp); x.save(); x.translate(540, 1150); x.scale(k, k);
    sticker(rr(-10, 100, 20, 180, 5), "#7A5230", { edge: 6, sd: .4, shade: false }); sticker(ell(0, 0, 130, 175), "#E0B050", { bb: [-130, -175, 260, 350], edge: 10 });
    x.fillStyle = "#CFE7F5"; x.fill(ell(0, 0, 105, 150)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(ell(0, 0, 105, 150)); x.fillStyle = "rgba(255,255,255,.7)"; x.fill(poly([[-70, -90], [-40, -120], [10, -40], [-20, -10]]));
    T("TUMHARI", 0, 4, 34, INK, { f: HD, al: "center" }); T("LIFE", 0, 50, 46, GRN, { f: HD, al: "center" }); x.restore(); tick(640, 1000, 50, P(t, 105.0, .35)); }
  const sp = P(t, 106.3, .45); if (sp > 0) { const k = back(sp); x.save(); x.translate(880, 1160); x.rotate(.05); x.scale(k, k);
    sticker(rr(-110, -190, 220, 380, 26), "#101418", { bb: [-110, -190, 220, 380], edge: 10 }); x.fillStyle = "#1C2433"; x.fillRect(-90, -160, 180, 300);
    x.lineWidth = 6; x.strokeStyle = GRN; x.beginPath(); x.moveTo(-75, 90); x.lineTo(-30, 30); x.lineTo(5, 60); x.lineTo(70, -60); x.stroke(); T("+₹50,000", 0, -100, 30, GRN, { f: HD, al: "center" }); x.restore();
    label("DOOSRON KI SCREEN", 850, 1390, 22, WHITE, INK, sp); redX(880, 1150, 70, P(t, 107.0, .35)); }
});
// O · comment + tomorrow: Day 3, the language of candles
at(20100, t => {
  const cb = P(t, 108.2, .4) * (1 - P(t, 110.1, .3)); bubble(720, 760, 560, 220, "💬 TUM KAUN SE?", cb, { ts: 46, tail: [[480, 900, 20], [430, 940, 12]] });
  if (cb > 0) TC.forEach((c, i) => numBadge(570 + i * 100, 960, i + 1, 34, P(t, 109.0 + i * .12, .3) * cb));
  milestone(500, 1430, "3", "KAL", P(t, 110.3, .45), { w: 200, h: 300, cap: "#7FD1FF", sc: RED });
  const cp = P(t, 111.1, .45); if (cp > 0) { candle(850, 1000, 1400, 1080, 1320, 150, GRN, cp); const k = back(cp); x.save(); x.translate(850, 1190); x.scale(k, k);
    x.fillStyle = INK; x.fill(circ(-26, -10, 9)); x.fill(circ(26, -10, 9)); x.lineWidth = 6; x.strokeStyle = INK; x.beginPath(); x.arc(0, 8, 26, .2, Math.PI - .2); x.stroke(); x.restore(); }
  bubble(820, 760, 440, 200, "CANDLE KI BHASHA", P(t, 111.6, .4), { ts: 30, tail: [[840, 900, 18], [850, 950, 10]] });
});
// P · end: profile on the wall, follow
at(21400, t => {
  const wp = P(t, 112.8, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore(); }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 113.2, .35), { rot: -.02 });
  const p = P(t, 113.4, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 114.15, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 113.9) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  label("NEXT: DAY 3", 560, 1150, 34, WHITE, INK, P(t, 114.2, .3), { rot: -.05 });
  label("KAL MILTE HAIN 👋", 720, 1265, 38, GRN, WHITE, P(t, 114.8, .35), { rot: .04 });
  const d = P(t, 115.5, .5); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});

// ---------- frame ----------
function talking(t) { for (const [a, b] of TL.words) if (t >= a && t < b) { const u = (t - a) / (b - a); return .35 + .65 * Math.abs(Math.sin(u * Math.PI * 2)); } return 0; }
const POINT = [1.2, 2.4, 3.8, 4.9, 7.6, 8.6, 10.2, 11.3, 13.1, 14.4, 16.7, 18.4, 20.0, 22.4, 24.4, 26.7, 28.5, 31.0, 33.0, 35.6, 37.4, 39.1, 40.7,
  45.9, 47.4, 49.4, 53.7, 56.0, 59.7, 60.9, 62.8, 66.1, 67.5, 69.0, 71.8, 75.5, 77.8, 81.0, 83.3, 84.8, 89.4, 91.1, 92.3, 95.3, 97.4, 98.6, 101.0, 104.4, 106.3, 109.0, 110.3, 111.1, 114.2];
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
    rider(hx, 1605, .98, t, { ride, dist: DIST[Math.min(f, DIST.length - 1)], talk: talking(t), point: pointAmt(tb) * .9 * (1 - ride), wave: tb > 114.8 && tb < 116.3, brow: pointAmt(tb) * 6 });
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
