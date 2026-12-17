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
