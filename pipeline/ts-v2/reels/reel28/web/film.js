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
const HD = "ArchivoWide", BD = "InterBlack", BT = "InterBold", MD = "InterMed";
const INK = "#101114", PAPER = "#F5ECD7", WHITE = "#FFFDF7", YEL = "#FFD23F", RED = "#E63946", GRN = "#22B573", BLU = "#3A86FF", ORG = "#FF8C42", NAVY = "#1E2A47", MAPBG = "#121821";

// ---------- paths ----------
const circ = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, 0, Math.PI * 2); return p; };
const ell = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); return p; };
const rr = (X, Y, w, h, r) => { const p = new Path2D(); p.roundRect(X, Y, w, h, r); return p; };
const poly = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };

// ---------- text ----------
function setF(sz, f) { x.font = `${sz}px ${f}, 'Noto Color Emoji'`; }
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
  x.save(); x.globalAlpha *= a; x.lineJoin = "round"; x.lineCap = "round";
  if (sd) { x.save(); x.translate(7 * sd, 10 * sd); x.fillStyle = "rgba(0,0,0,.42)"; x.lineWidth = edge * 2; x.strokeStyle = "rgba(0,0,0,.42)"; x.stroke(p); x.fill(p); x.restore(); }
  if (edge) { x.lineWidth = edge * 2; x.strokeStyle = WHITE; x.stroke(p); }
  x.fillStyle = fill; x.fill(p, "evenodd");
  if (shade) { x.save(); x.clip(p, "evenodd"); const bb = o.bb; x.fillStyle = HT; x.globalAlpha *= .22;
    if (bb) { x.beginPath(); x.moveTo(bb[0] + bb[2] * .45, bb[1] + bb[3]); x.lineTo(bb[0] + bb[2], bb[1] + bb[3] * .35); x.lineTo(bb[0] + bb[2] + 400, bb[1] + bb[3] + 400); x.closePath(); x.fill(); }
    x.restore(); }
  if (ink) { x.lineWidth = ink; x.strokeStyle = INK; x.stroke(p); }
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

// ---------- the host: chibi Arshad (original character; drawn from the user's own DP look) ----------
function host(X, Y, s, t, o = {}) {
  // o.walk (0..1), o.talk (0..1 mouth), o.point (0..1 right arm up/out), o.wave, o.cheer
  const parts = []; const add = (p, f, ink = 4.5) => parts.push([p, f, ink]);
  const ph = t * 9.5, walk = o.walk || 0, bob = Math.abs(Math.sin(ph)) * 7 * walk + Math.sin(t * 2.2) * 2 * (1 - walk);
  const legA = Math.sin(ph) * .42 * walk;
  const SK = "#D69C74", SKD = "#B97E58", HAIR = "#17110D", BL = "#1D2945", BLD = "#141D33";
  // legs + shoes
  const leg = (dx, ang) => { const L = new Path2D(), hx = dx, hy = -112; const fx = hx + Math.sin(ang) * 100, fy = hy + Math.cos(ang) * 100;
    L.moveTo(hx - 17, hy); L.lineTo(hx + 17, hy); L.lineTo(fx + 15, fy - 6); L.lineTo(fx - 15, fy - 6); L.closePath(); add(L, "#23293A");
    add(ell(fx + 9, fy - 4, 28, 13), "#111"); };
  leg(-24, legA); leg(24, -legA);
  // torso: navy blazer + white shirt V + pocket square
  const by = -112 - bob;
  const torso = new Path2D(); torso.moveTo(-64, by); torso.lineTo(64, by); torso.lineTo(58, by - 130); torso.quadraticCurveTo(0, by - 150, -58, by - 130); torso.closePath(); add(torso, BL);
  add(poly([[-24, by - 140], [24, by - 140], [0, by - 70]]), WHITE, 3.5);
  add(poly([[-24, by - 140], [-6, by - 96], [-30, by - 110]]), BLD, 3); add(poly([[24, by - 140], [6, by - 96], [30, by - 110]]), BLD, 3);
  add(poly([[34, by - 92], [52, by - 92], [44, by - 80]]), WHITE, 2.5);
  // arms
  const arm = (side, up) => { const sx = side * 58, sy = by - 118; let a = side * (.18 + .12 * Math.sin(ph) * walk);
    if (up) a = side * lerp(.18, 2.2, up); if (o.wave && side > 0) a = 2.6 + Math.sin(t * 14) * .35;
    const ex = sx + Math.sin(a) * 92, ey = sy + Math.cos(a) * 92; const A = new Path2D(); const nx = Math.cos(a) * 17, ny = -Math.sin(a) * 17;
    A.moveTo(sx - nx, sy - ny); A.lineTo(sx + nx, sy + ny); A.lineTo(ex + nx, ey + ny); A.lineTo(ex - nx, ey - ny); A.closePath(); add(A, BL); add(circ(ex, ey, 19), SK); };
  arm(-1, o.cheer || 0); arm(1, Math.max(o.point || 0, o.cheer || 0));
  // badge sticker on chest
  parts.push(["BADGE", by]);
  // head
  const hy = by - 205;
  add(ell(-3, hy + 6, 92, 34), HAIR, 4.5);                                     // long hair at the nape
  add(rr(-14, by - 160, 28, 28, 8), SKD, 3);                                    // neck
  add(ell(-84, hy + 20, 15, 22), SK); add(ell(84, hy + 20, 15, 22), SK);        // ears
  add(rr(-80, hy - 74, 160, 162, 70), SK, 5);                                   // face
  const beard = new Path2D(); beard.moveTo(-78, hy + 10); beard.quadraticCurveTo(-74, hy + 92, 0, hy + 98); beard.quadraticCurveTo(74, hy + 92, 78, hy + 10);
  beard.quadraticCurveTo(66, hy + 52, 34, hy + 50); beard.quadraticCurveTo(0, hy + 40, -34, hy + 50); beard.quadraticCurveTo(-66, hy + 52, -78, hy + 10); beard.closePath(); add(beard, HAIR, 4);
  const hair = new Path2D(); hair.moveTo(-86, hy + 14); hair.quadraticCurveTo(-98, hy - 76, -24, hy - 98); hair.quadraticCurveTo(46, hy - 116, 88, hy - 58);
  hair.quadraticCurveTo(98, hy - 18, 86, hy + 12); hair.quadraticCurveTo(76, hy - 36, 40, hy - 52); hair.quadraticCurveTo(-10, hy - 60, -60, hy - 38); hair.quadraticCurveTo(-78, hy - 20, -86, hy + 14); hair.closePath(); add(hair, HAIR, 5);
  parts.push(["FACE", hy]);
  // render: white die-cut halo pass, then fills + ink
  x.save(); x.translate(X, Y); x.scale(s, s); x.lineJoin = "round"; x.lineCap = "round";
  x.save(); x.translate(8, 10); x.fillStyle = "rgba(0,0,0,.38)"; for (const q of parts) if (q[0] instanceof Path2D) { x.lineWidth = 26; x.strokeStyle = "rgba(0,0,0,.38)"; x.stroke(q[0]); x.fill(q[0]); } x.restore();
  for (const q of parts) if (q[0] instanceof Path2D) { x.lineWidth = 24; x.strokeStyle = WHITE; x.stroke(q[0]); }
  for (const q of parts) {
    if (q[0] === "BADGE") { const yb = q[1] - 50; x.save(); x.translate(0, yb); x.rotate(-.04);
      x.fillStyle = WHITE; x.fill(rr(-60, -23, 120, 48, 8)); x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(rr(-60, -23, 120, 48, 8));
      T("TRADE WITH", 0, -5, 12, INK, { f: BD, al: "center", ls: .04 }); T("ARSHAD", 0, 17, 17, RED, { f: HD, al: "center" }); x.restore(); continue; }
    if (q[0] === "FACE") { const yh = q[1];
      // sunglasses
      const gl = (cx) => rr(cx - 34, yh - 22, 68, 40, 12); x.fillStyle = "#0B0B0D"; x.fill(gl(-36)); x.fill(gl(36)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(gl(-36)); x.stroke(gl(36));
      x.beginPath(); x.moveTo(-3, yh - 12); x.quadraticCurveTo(0, yh - 18, 3, yh - 12); x.stroke(); x.beginPath(); x.moveTo(-70, yh - 10); x.lineTo(-82, yh - 4); x.moveTo(70, yh - 10); x.lineTo(82, yh - 4); x.stroke();
      x.fillStyle = "rgba(255,255,255,.75)"; x.fill(poly([[-58, yh - 16], [-46, yh - 16], [-58, yh + 6]])); x.fill(poly([[14, yh - 16], [26, yh - 16], [14, yh + 6]]));
      // brows peeking above frames
      x.lineWidth = 7; x.strokeStyle = HAIR; x.beginPath(); x.moveTo(-64, yh - 32 - (o.brow || 0)); x.lineTo(-14, yh - 36 - (o.brow || 0)); x.moveTo(14, yh - 36 - (o.brow || 0)); x.lineTo(64, yh - 32 - (o.brow || 0)); x.stroke();
      // nose
      x.lineWidth = 4; x.strokeStyle = "#9C6644"; x.beginPath(); x.moveTo(0, yh + 14); x.quadraticCurveTo(8, yh + 28, -2, yh + 32); x.stroke();
      // moustache + mouth
      const m = o.talk || 0; x.fillStyle = "#5A1E1E"; x.fill(ell(0, yh + 62, 16 + 4 * m, 4 + 12 * m)); x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(ell(0, yh + 62, 16 + 4 * m, 4 + 12 * m));
      if (m < .3) { x.fillStyle = WHITE; x.fill(rr(-10, yh + 58, 20, 5, 2)); }
      const mus = new Path2D(); mus.moveTo(-34, yh + 52); mus.quadraticCurveTo(0, yh + 34, 34, yh + 52); mus.quadraticCurveTo(0, yh + 44, -34, yh + 52); mus.closePath(); x.fillStyle = HAIR; x.fill(mus);
      continue; }
    x.fillStyle = q[1]; x.fill(q[0]); if (q[2]) { x.lineWidth = q[2]; x.strokeStyle = INK; x.stroke(q[0]); }
  }
  x.restore();
}
// sidekick: a little green candle buddy
function buddy(X, Y, s, t, o = {}) { const b = Math.abs(Math.sin(t * 9.5)) * 8 * (o.walk || 0) + Math.sin(t * 3 + 1) * 3; x.save(); x.translate(X, Y - b); x.scale(s, s);
  sticker(rr(-4, -128, 8, 128, 4), INK, { edge: 8, sd: .6, shade: false, ink: 0 }); sticker(rr(-30, -104, 60, 84, 12), GRN, { edge: 10, sd: .8, bb: [-30, -104, 60, 84] });
  const look = o.look || 0; x.fillStyle = WHITE; x.fill(ell(-12, -72, 10, 12)); x.fill(ell(12, -72, 10, 12)); x.fillStyle = INK; x.fill(circ(-12 + look * 4, -70, 5)); x.fill(circ(12 + look * 4, -70, 5));
  x.lineWidth = 4; x.strokeStyle = INK; x.beginPath(); x.arc(0, -52, 9, .2, Math.PI - .2); x.stroke(); x.restore(); }

// ---------- map world ----------
// stops along a winding route; camera pans between them
const STOP = [[0, 0], [1250, -190], [2500, 120], [3750, -150], [5000, 140], [6250, -120], [7500, 120], [8750, -100], [10000, 100]];
const CAMK = [ // [t0, t1, from, to]  pans between stops
  [6.75, 7.45, 0, 1], [18.65, 19.35, 1, 2], [26.0, 26.7, 2, 3], [38.25, 38.95, 3, 4], [50.25, 50.95, 4, 5], [58.75, 59.45, 5, 6], [77.6, 78.3, 7, 8]];
function camAt(t) { // world centre of camera (stop index fractional)
  let s = 0; for (const [a, b, f, to] of CAMK) { if (t >= b) s = to; else if (t > a) { s = lerp(f, to, eio((t - a) / (b - a))); break; } else break; }
  if (t >= 73.9) s = Math.max(s, 7); return s; }
function stopPos(s) { const i = Math.min(STOP.length - 2, Math.floor(s)), k = s - i; return [lerp(STOP[i][0], STOP[i + 1][0], k), lerp(STOP[i][1], STOP[i + 1][1], k)]; }
function moving(t) { for (const [a, b] of CAMK) if (t > a - .05 && t < b + .1) return Math.sin(Math.PI * cl((t - a) / (b - a))); return 0; }

function mapBG(cx, cy, z) { // dark board: grid, contour lines, halftone, scattered map marks (parallax with camera)
  x.fillStyle = MAPBG; x.fillRect(0, 0, W, H);
  x.save(); const g = 150 * z, ox = ((-cx * z) % g + g) % g, oy = ((-cy * z) % g + g) % g;
  x.strokeStyle = "rgba(160,190,230,.07)"; x.lineWidth = 2; for (let X = ox - g; X < W + g; X += g) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, H); x.stroke(); }
  for (let Y = oy - g; Y < H + g; Y += g) { x.beginPath(); x.moveTo(0, Y); x.lineTo(W, Y); x.stroke(); }
  x.strokeStyle = "rgba(160,190,230,.035)"; x.lineWidth = 1.5; for (let X = ox - g + g / 2; X < W + g; X += g) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, H); x.stroke(); }
  // contour blobs (world-anchored)
  x.translate(540 - cx * z, 960 - cy * z); x.scale(z, z);
  for (let i = -3; i < 18; i++) { const r0 = rngL(i + 40), bx = i * 760 + r0() * 300, byy = (r0() - .5) * 1700, n = 16, pts = [];
    for (let k = 0; k < n; k++) { const a = k / n * 7, rr0 = (260 + r0() * 260) * (.75 + r0() * .5); pts.push([bx + Math.cos(a) * rr0 * 1.3, byy + Math.sin(a) * rr0]); }
    const lp = new Path2D(); pts.forEach(([a, b], k) => { const nx = pts[(k + 1) % n]; k ? lp.quadraticCurveTo(a, b, (a + nx[0]) / 2, (b + nx[1]) / 2) : lp.moveTo((a + nx[0]) / 2, (b + nx[1]) / 2); }); lp.closePath();
    x.fillStyle = "#18202C"; x.fill(lp); x.save(); x.clip(lp); x.fillStyle = HTL; x.globalAlpha = .9; x.fillRect(bx - 900, byy - 900, 1800, 1800); x.restore();
    x.save(); x.setLineDash([14, 14]); x.lineWidth = 3; x.strokeStyle = "rgba(160,190,230,.16)"; x.stroke(lp); x.restore(); }
  x.strokeStyle = "rgba(255,210,63,.07)"; x.lineWidth = 3 / z * z;
  for (let i = -2; i < 16; i++) { const bx = i * 820 + 200, byy = (i % 3 - 1) * 700; for (let r = 1; r < 6; r++) { x.beginPath(); x.ellipse(bx, byy, 90 * r, 60 * r, i * .7, 0, 7); x.stroke(); } }
  x.restore();
  x.save(); x.globalAlpha = .55; x.fillStyle = HTL; x.fillRect(0, 0, W, 520); x.globalAlpha = .4; x.fillRect(0, H - 520, W, 520); x.restore();
}
function route(z, cx, cy, upto) { // dashed route through all stops, drawn in world space
  x.save(); x.translate(540 - cx * z, 960 - cy * z); x.scale(z, z);
  const pts = STOP.map(([a, b]) => [a, b + 330]);
  x.lineCap = "round"; x.setLineDash([2, 34]); x.lineWidth = 16; x.strokeStyle = "rgba(255,253,247,.55)"; x.beginPath(); pts.forEach(([a, b], i) => i ? x.bezierCurveTo(pts[i - 1][0] + 420, pts[i - 1][1], a - 420, b, a, b) : x.moveTo(a, b)); x.stroke();
  x.setLineDash([]); x.restore();
}

// ---------- scenes (local coords, stop centre = (540, 900)) ----------
const SC = [];
// 0 · DAY 1
SC[0] = (t) => {
  flag(320, 1150, YEL, "DAY 1", P(t, .9, .5), { h: 330, w: 250, fh: 120, ts: 46 });
  card(700, 590, 520, 150, PAPER, P(t, 1.5, .4), { rot: .03, draw: () => { T("TRADING", 0, -8, 56, INK, { f: HD, al: "center" }); T("FROM ZERO", 0, 46, 38, RED, { f: HD, al: "center" }); } });
  const z = P(t, 3.5, .4); if (z > 0) { x.save(); x.translate(830, 1060); x.rotate(-.08); x.scale(back(z), back(z)); sticker(circ(0, 0, 100), WHITE, { bb: [-100, -100, 200, 200] }); T("0", 0, 52, 150, INK, { f: HD, al: "center" }); x.restore(); }
  const q = P(t, 5.5, .35); if (q > 0) { x.save(); x.translate(680, 830); x.scale(back(q), back(q)); const bp = new Path2D(); bp.roundRect(-210, -60, 420, 120, 50); bp.moveTo(-40, 58); bp.lineTo(-90, 110); bp.lineTo(10, 58);
    sticker(bp, YEL, { edge: 10, shade: false }); T("TRADING = ?", 0, 20, 52, INK, { f: HD, al: "center" }); x.restore(); }
};
// 1 · FORMULA: buy cheap, sell dear
function stall(cx, by, col, txt, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  sticker(rr(-120, -150, 240, 150, 8), "#C8935A", { bb: [-120, -150, 240, 150] }); x.fillStyle = "rgba(0,0,0,.18)"; for (let i = 0; i < 3; i++) x.fill(rr(-112, -140 + i * 46, 224, 6, 3));
  sticker(rr(-104, -300, 14, 150, 4), "#7A5230", { edge: 6, sd: .4, shade: false }); sticker(rr(90, -300, 14, 150, 4), "#7A5230", { edge: 6, sd: .4, shade: false });
  const aw = new Path2D(); aw.moveTo(-140, -300); aw.lineTo(140, -300); aw.lineTo(150, -250); for (let i = 5; i >= 0; i--) aw.arc(-150 + i * 60 + 30, -250, 30, 0, Math.PI); aw.closePath(); sticker(aw, col, { edge: 9, bb: [-150, -300, 300, 80] });
  x.save(); x.clip(aw); x.fillStyle = WHITE; for (let i = 0; i < 5; i += 2) x.fillRect(-150 + i * 60 + 60, -300, 60, 80); x.restore(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(aw);
  label(txt, 0, -345, 40, col, WHITE, 1); x.restore(); }
SC[1] = (t) => {
  card(540, 470, 600, 120, "#173B2E", P(t, 6.9, .4), { rot: -.02, draw: () => { T("BUY  +  SELL", 0, 20, 52, WHITE, { f: HD, al: "center" }); } });
  stall(300, 1070, GRN, "BUY", P(t, 8.7, .4)); stall(780, 1070, RED, "SELL", P(t, 9.8, .4));
  // gold bar travels from buy stall to sell stall
  const mv = eio(P(t, 14.0, .9)); const gx = lerp(300, 780, mv), gy = 860 - Math.sin(mv * Math.PI) * 140;
  goldBar(gx, gy, 1.15, P(t, 11.6, .4), "999");
  label("₹100", 300, 720, 44, WHITE, GRN, P(t, 12.0, .35), { f: HD, rot: -.06 });
  label("₹110", 780, 720, 44, WHITE, RED, P(t, 14.3, .35), { f: HD, rot: .06 });
  stamp("SASTA", 300, 990, 34, GRN, P(t, 12.9, .3), -.1); stamp("MEHNGA", 780, 990, 34, RED, P(t, 15.1, .3), .08);
  const pr = P(t, 16.6, .4); if (pr > 0) { arrow(380, 640, 700, 640, P(t, 16.3, .5), YEL, 12); }
  label("+₹10 PROFIT", 540, 575, 50, YEL, INK, P(t, 17.9, .35), { rot: -.04 });
};
// 2 · SHARE = a piece of the company
SC[2] = (t) => {
  label("SHARE MARKET", 540, 440, 46, YEL, INK, P(t, 19.2, .35));
  const split = eio(P(t, 21.2, 1.0)), out = eo(P(t, 23.6, .5));
  const cols = 4, rows = 6, tw0 = 300, th0 = 520, bx = 470, by = 1100;
  if (split <= 0) tower(bx, by, tw0, th0, P(t, 19.5, .6), { cols, rows, fill: "#8FB8DE" });
  else { // the building as separate blocks pulling apart
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (r === 2 && c === 3 && out > 0) continue; const gap = 16 * split, bw = tw0 / cols, bh = th0 / rows;
      const X = bx - tw0 / 2 + c * bw + (c - 1.5) * gap, Y = by - th0 + r * bh + (r - 2.5) * gap;
      sticker(rr(X, Y, bw - 2, bh - 2, 6), "#8FB8DE", { edge: 5 * split + 1, sd: .5 * split, shade: false, ink: 3.5 }); x.fillStyle = YEL; x.fill(rr(X + bw * .3, Y + bh * .25, bw * .4, bh * .45, 4)); } }
  if (out > 0) { const X = lerp(bx + 75 + 24, 820, out), Y = lerp(by - 520 + 2 * 87 + 50, 760, out), s = lerp(1, 2.1, out);
    x.save(); x.translate(X, Y); x.scale(s, s); sticker(rr(-37, -43, 74, 86, 8), "#8FB8DE", { edge: 7, bb: [-37, -43, 74, 86] }); x.fillStyle = YEL; x.fill(rr(-14, -20, 28, 38, 4)); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(rr(-14, -20, 28, 38, 4)); x.restore(); }
  label("1 SHARE", 820, 600, 40, WHITE, INK, P(t, 23.9, .35), { rot: .04 });
  label("= 1 HISSA", 820, 940, 44, YEL, INK, P(t, 25.6, .35), { rot: -.05 });
  label("COMPANY", 470, 1145, 34, WHITE, INK, P(t, 19.8, .35));
};
// 3 · four markets = four territories on the map, each gets a flag
function territory(cx, cy, w, h, col, name, p, hi, draw, seed) { if (p <= 0) return; const k = back(p);
  x.save(); x.translate(cx, cy); x.scale(k * (1 + .05 * hi), k * (1 + .05 * hi));
  const r = (() => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })(); const pts = []; const n = 14;
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, jr = .9 + r() * .14; pts.push([Math.cos(a) * w / 2 * jr, Math.sin(a) * h / 2 * jr]); }
  const pth = new Path2D(); pts.forEach(([a, b], i) => { const nx = pts[(i + 1) % n]; const mx = (a + nx[0]) / 2, my = (b + nx[1]) / 2; i ? pth.quadraticCurveTo(a, b, mx, my) : pth.moveTo(mx, my); }); pth.quadraticCurveTo(pts[0][0], pts[0][1], (pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2); pth.closePath();
  sticker(pth, hi > 0 ? col : "#3A4352", { bb: [-w / 2, -h / 2, w, h], edge: 12 }); x.save(); x.globalAlpha *= .25 + .75 * Math.max(hi, .0); x.restore();
  if (draw) { x.save(); x.globalAlpha *= .45 + .55 * hi; draw(); x.restore(); }
  T(name, 0, h / 2 - 34, 34, hi > 0 ? INK : "#C9D2DE", { f: HD, al: "center" });
  x.restore(); }
SC[3] = (t) => {
  label("4 TYPE", 540, 430, 48, YEL, INK, P(t, 27.0, .35));
  const H4 = [[28.3, 31.0], [31.0, 34.2], [34.2, 36.9], [36.9, 50]], hi = i => { const [a, b] = H4[i]; return t >= a ? (t < b ? eo(P(t, a, .3)) : .55) : 0; };
  territory(330, 690, 380, 280, "#8FB8DE", "EQUITY", P(t, 27.1, .4), hi(0), () => { tower(-30, 60, 110, 170, 1, { cols: 3, rows: 4 }); tower(60, 60, 80, 120, 1, { cols: 2, rows: 3, fill: "#B9D3EA" }); }, 3);
  territory(770, 690, 380, 280, "#C3A6F0", "F&O", P(t, 27.3, .4), hi(1), () => { doc(0, -20, 1.0, 1); }, 7);
  territory(330, 990, 380, 280, "#F7C873", "COMMODITY", P(t, 27.5, .4), hi(2), () => { goldBar(-80, -10, .8, P(t, 35.4, .3) || .99); silverBar(15, -10, .8, P(t, 35.9, .3) || .99); barrel(105, -30, .8, P(t, 36.4, .3) || .99); }, 11);
  territory(770, 990, 380, 280, "#F9A66C", "CRYPTO", P(t, 27.7, .4), hi(3), () => { coinB(0, -30, 62, 1); }, 17);
  flag(440, 630, BLU, "", P(t, 28.3, .4), { h: 150, w: 90, fh: 56 }); flag(880, 630, "#8E5CE8", "", P(t, 31.0, .4), { h: 150, w: 90, fh: 56 });
  flag(470, 930, ORG, "", P(t, 34.2, .4), { h: 150, w: 90, fh: 56 }); flag(880, 930, "#F7931A", "", P(t, 37.2, .4), { h: 150, w: 90, fh: 56 });
  if (t > 31.6 && t < 34.2) { label("SHARES ✗", 770, 640, 30, WHITE, RED, P(t, 32.0, .3), { rot: -.06, f: BD }); label("CONTRACTS ✓", 770, 715, 30, WHITE, GRN, P(t, 32.6, .3), { rot: .05, f: BD }); }
};
// 4 · chart + candles
SC[4] = (t) => {
  const bp = P(t, 38.7, .45), single = eio(P(t, 42.6, .6));
  if (single < 1) { x.save(); x.globalAlpha *= 1 - single; card(540, 790, 820, 560, WHITE, bp, { r: 18, draw: (w, h) => {
      x.strokeStyle = "#DCE2EA"; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2 + 30, -h / 2 + i * h / 6); x.lineTo(w / 2 - 30, -h / 2 + i * h / 6); x.stroke(); }
      T("PRICE CHART", -w / 2 + 34, -h / 2 + 50, 30, INK, { f: HD });
      const lp = P(t, 39.8, 1.2); const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([-w / 2 + 50 + u * (w - 100), 150 - u * 260 + Math.sin(u * 17) * 40 + Math.sin(u * 5) * 30]); }
      const lineA = 1 - P(t, 41.8, .4); if (lp > 0 && lineA > 0) { x.save(); x.globalAlpha *= lineA; x.lineWidth = 8; x.lineJoin = "round"; x.strokeStyle = BLU; x.beginPath(); pts.slice(0, Math.max(2, Math.round(lp * 41))).forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke(); x.restore(); }
      for (let i = 0; i < 12; i++) { const u = (i + .5) / 12, cx = -w / 2 + 50 + u * (w - 100), base = 150 - u * 260 + Math.sin(u * 17) * 40 + Math.sin(u * 5) * 30, up = i % 3 !== 1;
        const o0 = base + (up ? 26 : -26), c0 = base - (up ? 26 : -26); candle(cx, Math.min(o0, c0) - 30, Math.max(o0, c0) + 30, Math.min(o0, c0), Math.max(o0, c0), 34, up ? GRN : RED, P(t, 41.8 + i * .06, .3)); }
    } }); x.restore(); }
  if (single > 0) { x.save(); x.globalAlpha *= single;
    const green = t < 49.2, cx = green ? 480 : 480; const col = green ? (t >= 47.3 ? GRN : WHITE) : RED;
    if (t < 49.2) { candle(cx, 520, 1120, 640, 1000, 150, col, 1);
      const lf = 1 - .8 * P(t, 47.2, .3); const L = (s, y, side, a) => { x.save(); x.globalAlpha *= lf; label(s, cx + side * 210, y, 32, WHITE, INK, P(t, a, .3), { f: HD }); x.restore(); if (P(t, a, .3) > 0) { x.save(); x.strokeStyle = WHITE; x.lineWidth = 5; x.setLineDash([8, 10]); x.beginPath(); x.moveTo(cx + side * 90, y); x.lineTo(cx + side * 120, y); x.stroke(); x.restore(); } };
      L("OPEN", 1000, -1, 44.7); L("HIGH", 520, 1, 45.4); L("LOW", 1120, 1, 46.0); L("CLOSE", 640, -1, 46.6);
      if (t >= 47.3) { arrow(800, 1000, 800, 640, P(t, 48.5, .5), GRN, 16); label("PRICE ↑", 800, 580, 40, GRN, WHITE, P(t, 48.7, .3)); }
    } else { candle(cx - 170, 520, 1120, 640, 1000, 130, GRN, 1); candle(cx + 130, 520, 1120, 640, 1000, 130, RED, P(t, 49.2, .35));
      arrow(830, 640, 830, 1000, P(t, 49.8, .5), RED, 16); label("PRICE ↓", 830, 1080, 40, RED, WHITE, P(t, 50.0, .3)); }
    x.restore(); }
};
// 5 · the truth: get-rich-quick is the danger; trading is a skill
function slot(cx, cy, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  sticker(rr(-150, -170, 300, 340, 26), "#7B2CBF", { bb: [-150, -170, 300, 340] }); sticker(rr(-120, -100, 240, 110, 12), WHITE, { edge: 6, sd: 0, shade: false });
  const spin = t0 => ["7", "₹", "7"]; ["7", "7", "7"].forEach((s, i) => T(s, -80 + i * 80, -22, 70, RED, { f: HD, al: "center" }));
  label("JALDI AMEER", 0, -205, 34, YEL, INK, 1); sticker(rr(160, -110, 18, 120, 8), "#999", { edge: 6, sd: .4, shade: false }); x.fillStyle = RED; x.fill(circ(169, -118, 20)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(169, -118, 20));
  x.fillStyle = "#4A1A73"; x.fill(rr(-90, 60, 180, 40, 10)); x.restore(); }
SC[5] = (t) => {
  label("SACH BAAT", 540, 440, 50, YEL, INK, P(t, 50.8, .35), { rot: -.03 });
  const m = P(t, 51.8, .4); if (m > 0) { x.save(); x.globalAlpha *= 1 - P(t, 53.4, .4) * .65 - P(t, 56.9, .3) * .35; tower(280, 900, 220, 300, m, { cols: 3, rows: 4 }); label("MARKET", 280, 950, 32, WHITE, INK, m); tick(400, 600, 50, P(t, 52.9, .4)); x.restore(); }
  slot(720, 780, P(t, 53.6, .4)); stamp("KHATARNAK", 720, 960, 40, RED, P(t, 55.8, .3), -.12);
  const j = P(t, 57.3, .35); if (j > 0) { x.save(); x.translate(300, 1100); x.rotate(.2 + Math.sin(t * 6) * .05 * (1 - P(t, 57.9, .2))); x.scale(back(j), back(j)); sticker(rr(-50, -50, 100, 100, 18), WHITE, { edge: 9, bb: [-50, -50, 100, 100] });
    x.fillStyle = INK; for (const [a, b] of [[-24, -24], [24, 24], [0, 0], [24, -24], [-24, 24]]) x.fill(circ(a, b, 9)); x.restore(); label("JUAA", 300, 1000, 30, WHITE, INK, j); }
  redX(300, 1080, 70, P(t, 57.8, .35));
  const s = P(t, 58.6, .35); if (s > 0) label("SKILL 💪", 700, 1140, 56, GRN, WHITE, s, { rot: -.04 });
};
// 6 · how to start: three numbered signposts
function post(cx, by, n, title, col, p, inner) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  sticker(rr(-9, -300, 18, 300, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
  sticker(rr(-130, -470, 260, 190, 16), WHITE, { bb: [-130, -470, 260, 190] }); if (inner) inner();
  x.fillStyle = col; x.fill(circ(-118, -470, 34)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(circ(-118, -470, 34)); T(String(n), -118, -456, 40, INK, { f: HD, al: "center" });
  label(title, 0, -248, 32, col, INK, 1); x.restore(); }
SC[6] = (t) => {
  label("SHURUAAT", 540, 440, 50, YEL, INK, P(t, 59.2, .35));
  post(220, 1160, 1, "SEEKHO", YEL, P(t, 60.4, .4), () => { book(-40, -380, .55, 1); x.save(); x.translate(60, -380); x.lineWidth = 4; x.strokeStyle = BLU; x.beginPath(); x.moveTo(-40, 30); x.lineTo(-10, -10); x.lineTo(10, 10); x.lineTo(40, -30); x.stroke();
    const mk = P(t, 62.4, .4); if (mk > 0) { x.strokeStyle = RED; x.lineWidth = 5; x.beginPath(); x.ellipse(-10, -8, 22 * eo(mk), 22 * eo(mk), 0, 0, 7); x.stroke(); } x.restore(); });
  post(540, 1100, 2, "PRACTICE", "#7FD1FF", P(t, 63.3, .4), () => { T("₹0", 0, -345, 84, GRN, { f: HD, al: "center" }); stamp("PAPER TRADE", 0, -310, 18, BLU, P(t, 64.0, .3), -.08); });
  post(860, 1160, 3, "REAL PAISA", ORG, P(t, 64.9, .4), () => { // balance: small risk vs sleep
    x.save(); x.translate(-20, -370); x.scale(1.3, 1.3); x.lineWidth = 5; x.strokeStyle = INK; x.beginPath(); x.moveTo(-70, -20); x.lineTo(70, -20); x.moveTo(0, -20); x.lineTo(0, 50); x.stroke();
    x.fillStyle = YEL; x.fill(rr(-90, -10, 40, 18, 4)); x.stroke(rr(-90, -10, 40, 18, 4)); T("₹", -70, 6, 18, INK, { f: HD, al: "center" }); x.restore(); emoji("😴", 75, -395, 70 * back(P(t, 67.7, .4))); });
  const sl = P(t, 67.8, .35); if (sl > 0) label("CHAIN KI NEEND", 860, 560, 30, "#9BD0FF", INK, sl, { rot: .05 });
};
// 8 · Day 2 teaser
SC[8] = (t) => {
  flag(300, 1080, "#7FD1FF", "DAY 2", P(t, 74.4, .5), { h: 320, w: 240, fh: 116, ts: 44 });
  label("KAL", 300, 470, 40, YEL, INK, P(t, 74.2, .3), { rot: -.05 });
  card(740, 640, 460, 130, PAPER, P(t, 75.3, .4), { rot: .03, draw: () => { T("TRADER KITNE", 0, -8, 40, INK, { f: HD, al: "center" }); T("TYPE KE?", 0, 40, 40, RED, { f: HD, al: "center" }); } });
  [[620, ORG], [740, BLU], [860, GRN]].forEach(([cx, col], i) => { const p = P(t, 75.9 + i * .15, .35); if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, 1020); x.scale(k, k);
    sticker(rr(-46, -60, 92, 140, 30), col, { edge: 9, bb: [-46, -60, 92, 140] }); sticker(circ(0, -100, 40), "#2A3140", { edge: 9 }); T("?", 0, -84, 50, WHITE, { f: HD, al: "center" }); x.restore(); });
  const u = P(t, 77.3, .35); if (u > 0) label("AAP?", 740, 860, 40, YEL, INK, u, { rot: -.08 });
};
// 9 · end card: profile + follow
SC[9] = (t) => {
  const p = P(t, 78.0, .45); if (p <= 0) return; const k = back(p);
  x.save(); x.translate(540, 760); x.scale(k, k);
  sticker(rr(-400, -250, 800, 500, 34), "#F8F3E6", { bb: [-400, -250, 800, 500], edge: 14 });
  // DP
  x.save(); x.translate(-245, -60); const r = 112;
  x.fillStyle = WHITE; x.fill(circ(0, 0, r + 16)); const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
  x.lineWidth = 10; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 10, 0, 7); x.stroke();
  x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore();
  x.lineWidth = 5; x.strokeStyle = INK; x.beginPath(); x.arc(0, 0, r + 16, 0, 7); x.stroke(); x.restore();
  T("Arshad Shaikh", -100, -110, 46, INK, { f: BD });
  T("@arshad_76__", -100, -58, 36, "#4B5563", { f: BT });
  T("Day 1 → Day 30", -100, 0, 32, INK, { f: BT });
  T("Trading series, zero se", -100, 40, 28, "#6B7280", { f: MD });
  // follow button (gets pressed)
  const pr = P(t, 78.3, .25), done = t > 78.75; const bs = 1 - .08 * Math.sin(Math.PI * cl((t - 78.5) / .25));
  x.save(); x.translate(0, 160); x.scale(bs, bs); x.fillStyle = done ? "#E5E7EB" : "#0095F6"; x.fill(rr(-340, -48, 680, 96, 22)); x.lineWidth = 4.5; x.strokeStyle = INK; x.stroke(rr(-340, -48, 680, 96, 22));
  T(done ? "Following ✓" : "Follow", 0, 15, 44, done ? INK : WHITE, { f: BD, al: "center" }); x.restore();
  x.restore();
  label("TRADE WITH ARSHAD", 540, 440, 46, YEL, INK, P(t, 78.8, .35), { rot: -.025 });
  label("KAL MILTE HAIN 👋", 650, 1160, 44, WHITE, INK, P(t, 80.0, .35), { rot: .04 });
  const d = P(t, 80.6, .5); if (d > 0) { T("Educational content only. Not investment advice.", 540, 1062, 26, "rgba(255,253,247,.85)", { f: BT, al: "center", a: d }); }
};

// overview: the whole 30-day map (used for the opening zoom and the "30 din" moment)
const OV = (() => { const pts = []; for (let i = 0; i < 30; i++) { const u = i / 29; pts.push([160 + 690 * (.5 - .5 * Math.sin(u * Math.PI * 2.6 - 1.6)) , 1400 - u * 640 ]); } return pts; })();
function overview(t, lit, focus) {
  // route
  x.save(); x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = 22; x.strokeStyle = "rgba(255,253,247,.12)"; x.beginPath(); OV.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();
  x.setLineDash([2, 26]); x.lineWidth = 12; x.strokeStyle = "rgba(255,253,247,.7)"; x.stroke(); x.setLineDash([]); x.restore();
  // landmarks as small stickers along the way
  const lm = [[3, "🏪"], [7, "🏢"], [11, "🗺️"], [15, "🕯️"], [19, "🎰"], [23, "📚"], [27, "⛰️"]];
  for (const [i, e] of lm) { const [a, b] = OV[i]; sticker(circ(a + 60, b - 30, 34), "#2A3446", { edge: 7, sd: .6, shade: false, ink: 3.5 }); emoji(e, a + 60, b - 28, 36); }
  OV.forEach(([a, b], i) => { const on = i < lit; x.fillStyle = on ? YEL : "#3A4352"; x.fill(circ(a, b, i === 0 || i === 29 ? 20 : 13)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(a, b, i === 0 || i === 29 ? 20 : 13)); });
  flag(OV[0][0], OV[0][1], YEL, "DAY 1", 1, { h: 150, w: 130, fh: 58, ts: 24 });
  flag(OV[29][0], OV[29][1], "#F2B705", "DAY 30", 1, { h: 170, w: 150, fh: 62, ts: 26, knob: RED });
  if (focus === 2) flag(OV[1][0], OV[1][1], "#7FD1FF", "DAY 2", 1, { h: 120, w: 120, fh: 50, ts: 22 });
}

// ---------- captions (top), section tag ----------
function capLines(s, sz, maxw) { const toks = s.split(/(\*[^*]+\*|\s+)/).filter(v => v && !/^\s+$/.test(v)); const L = [[]]; let w = 0; const sp = tw(" ", sz, BD);
  for (const tk of toks) { const hi = tk.startsWith("*"), txt = hi ? tk.slice(1, -1) : tk; for (const piece of hi ? [txt] : [txt]) { const ww = tw(piece, sz, BD) + (hi ? sz * .5 : 0);
    if (w + ww > maxw && L[L.length - 1].length) { L.push([]); w = 0; } L[L.length - 1].push({ s: piece, hi, w: ww }); w += ww + sp; } } return L; }
function captions(t) {
  const c = TL.captions.find(c => t >= c.s && t < c.e); if (!c) return; const sz = 58, maxw = 920, L = capLines(c.t, sz, maxw), sp = tw(" ", sz, BD), lh = sz * 1.3;
  const n = L.reduce((a, l) => a + l.length, 0), k = cl((t - c.s) / Math.max(.25, c.se - c.s)); let idx = 0;
  const y0 = 395 - (L.length - 1) * lh / 2; const intro = eo(P(t, c.s, .18));
  L.forEach((line, li) => { const lw = line.reduce((a, w) => a + w.w, 0) + sp * (line.length - 1); let X = 540 - lw / 2; const Y = y0 + li * lh + (1 - intro) * 14;
    for (const w of line) { const on = idx / n <= k + .02; idx++;
      if (w.hi) { const p = on ? 1 : 0; x.save(); x.globalAlpha *= intro; x.fillStyle = on ? YEL : "rgba(255,210,63,.18)"; x.translate(X + w.w / 2, Y - sz * .34); x.rotate(-.015); x.fill(rr(-w.w / 2, -sz * .62, w.w, sz * 1.18, 10)); if (on) { x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(rr(-w.w / 2, -sz * .62, w.w, sz * 1.18, 10)); } x.restore();
        T(w.s, X + w.w / 2, Y, sz, on ? INK : "rgba(255,253,247,.45)", { f: BD, al: "center", a: intro }); }
      else T(w.s, X, Y, sz, on ? WHITE : "rgba(255,253,247,.38)", { f: BD, a: intro, stroke: on ? "rgba(0,0,0,.55)" : null, sw: 8 });
      X += w.w + sp; } });
}
function sectionTag(t) { const s = TL.sections.find(s => t >= s.a && t < s.b); if (!s) return; const p = eo(P(t, s.a, .35)); x.save(); x.globalAlpha *= p; x.translate(-30 * (1 - p), 0);
  const w = tw(s.title, 26, HD, .06) + 40; x.fillStyle = YEL; x.fill(rr(60, 236, 12, 40, 3)); T(s.title, 86, 266, 26, "rgba(255,253,247,.9)", { f: HD, ls: .06 }); x.restore(); }

// ---------- frame ----------
function talking(t) { for (const [a, b] of TL.words) if (t >= a && t < b) { const u = (t - a) / (b - a); return .35 + .65 * Math.abs(Math.sin(u * Math.PI * 2)); } return 0; }
const POINT = [1.5, 3.5, 5.5, 8.7, 9.8, 12.0, 14.3, 17.9, 19.5, 23.7, 25.6, 28.3, 31.0, 34.2, 37.2, 39.8, 41.8, 44.7, 47.4, 49.3, 51.8, 53.6, 55.8, 58.6, 60.4, 63.3, 64.9, 69.5, 73.1, 75.3];
function pointAmt(t) { let m = 0; for (const a of POINT) { if (t >= a - .1 && t < a + 1.1) m = Math.max(m, Math.sin(Math.PI * cl((t - a + .1) / 1.2))); } return m; }

export function init(ctx, tl, dp) { x = ctx; TL = tl; DP = dp; HT = mkDots("rgba(0,0,0,1)", 7, 2.2); HTL = mkDots("rgba(255,255,255,.07)", 11, 3); }
export function frame(f) {
  FR = f; const t = f / TL.fps; x.setTransform(SS, 0, 0, SS, 0, 0); x.clearRect(0, 0, W, H);
  // camera: stop index s, world centre, gentle zoom breathing; overview segments
  const s = camAt(t), [wx, wy] = stopPos(s), mv = moving(t), z = (1 - .1 * mv) * (1 + .012 * Math.sin(t * .6));
  const ovIn = t < 1.5 ? 1 - eio(P(t, .85, .65)) : 0, ovMid = (t >= 68.6 && t < 74.6) ? Math.min(eio(P(t, 68.6, .75)), 1 - eio(P(t, 73.85, .7))) : 0, ov = Math.max(ovIn, ovMid);
  mapBG(wx, wy, z * lerp(1, .55, ov));
  if (ov < 1) { const zs = lerp(1, .35, ov); x.save(); x.globalAlpha = 1 - ov; x.translate(540, 900); x.scale(zs, zs); x.translate(-540, -900);
    route(z, wx, wy);
    for (let i = 0; i < STOP.length; i++) { if (!SC[i === 7 ? 8 : i === 8 ? 9 : i]) continue; const dx = STOP[i][0] - wx, dy = STOP[i][1] - wy; if (Math.abs(dx) * z > 1500) continue;
      x.save(); x.translate(540 + dx * z, 900 + dy * z); x.scale(z, z); x.translate(-540, -790); SC[i === 7 ? 8 : i === 8 ? 9 : i](t); x.restore(); }
    x.restore(); }
  if (ov > 0) { const fz = t < 10 ? 0 : (t > 73 ? 2 : 1); const foc = fz === 2 ? OV[1] : OV[0]; const zs = lerp(3.2, 1, ov); x.save(); x.globalAlpha = ov; x.translate(foc[0], foc[1]); x.scale(zs, zs); x.translate(-foc[0], -foc[1]);
    const lit = t < 10 ? 1 : Math.round(lerp(1, 30, eio(P(t, 69.5, 3.0)))); overview(t, lit, fz === 2 ? 2 : 0); x.restore();
    if (t > 68 && t < 75) { label("30 DIN", 720, 1500, 64, YEL, INK, P(t, 69.5, .35) * (1 - P(t, 72.9, .2)), { rot: -.04 }); label("🔖 SAVE KARO", 700, 1500, 50, WHITE, INK, P(t, 73.0, .3) * (1 - P(t, 73.75, .25)), { rot: .03 }); }
    if (t < 2) label("DAY 1 → DAY 30", 640, 1520, 56, YEL, INK, P(t, 0.05, .3) * (1 - P(t, 1.0, .3)), { rot: -.03 }); }
  // host + buddy (screen space, bottom-left); walks during camera moves
  const walk = Math.max(mv, 0), endShift = eio(P(t, 78.0, .6));
  const hx = 160, hy = 1615;
  buddy(hx + 140, hy, .95, t, { walk, look: pointAmt(t) > .3 ? 1 : 0 });
  host(hx, hy, .86, t, { walk, talk: talking(t), point: pointAmt(t) * .9, wave: t > 80.0 && t < 81.6, brow: pointAmt(t) * 6 });
  // captions + section tag on top of everything
  x.save(); const g = x.createLinearGradient(0, 200, 0, 560); g.addColorStop(0, "rgba(18,24,33,.0)"); g.addColorStop(.25, "rgba(18,24,33,.78)"); g.addColorStop(.8, "rgba(18,24,33,.78)"); g.addColorStop(1, "rgba(18,24,33,0)"); x.fillStyle = g; x.fillRect(0, 200, W, 360); x.restore();
  sectionTag(t); captions(t);
  // fades
  if (t < .25) { x.fillStyle = `rgba(0,0,0,${1 - t / .25})`; x.fillRect(0, 0, W, H); }
}

// ---------- cover (key info kept inside the centre 1080x1350 so the 4:5 / 3:4 grid crops keep it) ----------
export function cover() {
  FR = 0; x.setTransform(SS, 0, 0, SS, 0, 0); x.clearRect(0, 0, W, H);
  mapBG(0, 0, .8);
  // the 30-day route across the board, faint, with landmarks
  x.save(); x.globalAlpha = .2; x.translate(40, -20); overview(0, 1, 0); x.restore();
  x.fillStyle = "rgba(18,24,33,.55)"; x.fillRect(0, 0, W, H);
  // title block
  label("TRADING SERIES", 540, 380, 40, WHITE, INK, 1, { rot: -.02 });
  card(540, 590, 760, 300, YEL, 1, { rot: -.035, r: 30, edge: 16, draw: () => {
    T("DAY 1", 0, 40, 150, INK, { f: HD, al: "center" }); T("OF 30", 0, 112, 46, INK, { f: HD, al: "center", a: .85 }); } });
  card(540, 850, 820, 150, PAPER, 1, { rot: .025, edge: 14, draw: () => {
    T("TRADING,", 0, -6, 58, INK, { f: HD, al: "center" }); T("BILKUL ZERO SE", 0, 52, 46, RED, { f: HD, al: "center" }); } });
  // the formula teaser stickers
  label("₹100 → ₹110", 300, 1050, 40, WHITE, GRN, 1, { rot: -.06 });
  label("+₹10 PROFIT", 770, 1060, 40, GRN, WHITE, 1, { rot: .05 });
  candle(870, 1250, 1500, 1300, 1440, 70, GRN, 1); candle(975, 1280, 1520, 1340, 1470, 70, RED, 1);
  flag(150, 1560, YEL, "DAY 1", 1, { h: 260, w: 180, fh: 84, ts: 34 });
  host(560, 1720, 1.1, 1.3, { point: .9, talk: 0 });
  buddy(745, 1720, 1.1, 1.3, { look: -1 });
  T("@arshad_76__", 540, 1820, 34, "rgba(255,253,247,.9)", { f: BT, al: "center" });
}

// ---------- story-highlight cover: one simple icon centred, everything inside the circle crop ----------
export function highlight() {
  FR = 0; x.setTransform(SS, 0, 0, SS, 0, 0); x.clearRect(0, 0, W, H);
  mapBG(0, 0, .8); x.fillStyle = "rgba(18,24,33,.35)"; x.fillRect(0, 0, W, H);
  const cx = 540, cy = 960, R0 = 400;
  sticker(circ(cx, cy, R0), YEL, { edge: 22, bb: [cx - R0, cy - R0, 2 * R0, 2 * R0] });
  x.save(); x.lineCap = "round"; x.setLineDash([2, 40]); x.lineWidth = 22; x.strokeStyle = INK; x.beginPath(); x.moveTo(cx - 250, cy + 200); x.bezierCurveTo(cx - 120, cy + 270, cx - 170, cy + 120, cx - 60, cy + 175); x.stroke(); x.restore();
  x.fillStyle = INK; x.fill(circ(cx - 250, cy + 200, 26));
  flag(cx - 40, cy + 185, RED, "30", 1, { h: 400, w: 280, fh: 175, ts: 120, tc: WHITE, knob: WHITE });
  T("DIN", cx + 100, cy + 140, 64, INK, { f: HD, al: "center" });
}
