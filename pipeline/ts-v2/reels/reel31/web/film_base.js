// Reel 28 · Day 1 "Trading from zero" · Map Explainer (Comic) · @arshad_76__ main feed.
// Dark map board, paper-sticker cutouts, halftone, ink outlines, camera moves, flags on the map.
// Fonts: Archivo Black Wide (heads) + Inter (body). Logical 1080x1920, drawn at 2x and downsampled for sharpness.
const W = 1080, H = 1920, SS = 2; const HANDS = [[0, 0], [0, 0]];
let BADGE_CB = null; let x, TL, FR = 0, DP = null, HT = null, HTL = null, GRAIN = [];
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
    if (up) a = side * lerp(.18, 2.2, up); if (o.wave && side > 0) a = 2.6 + Math.sin(t * 14) * .35; if (o.arms) a = side * o.arms[side < 0 ? 0 : 1];
    const ex = sx + Math.sin(a) * 92, ey = sy + Math.cos(a) * 92; const A = new Path2D(); const nx = Math.cos(a) * 17, ny = -Math.sin(a) * 17;
    A.moveTo(sx - nx, sy - ny); A.lineTo(sx + nx, sy + ny); A.lineTo(ex + nx, ey + ny); A.lineTo(ex - nx, ey - ny); A.closePath(); add(A, BL); add(circ(ex, ey, 19), SK); HANDS[side < 0 ? 0 : 1] = [ex, ey]; };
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
      if (BADGE_CB) BADGE_CB(x.getTransform()); else { T("TRADE WITH", 0, -5, 12, INK, { f: BD, al: "center", ls: .04 }); T("ARSHAD", 0, 17, 17, RED, { f: HD, al: "center" }); } x.restore(); continue; }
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
  if (o.hands) o.hands.forEach((e, i) => { if (e) { const [hx0, hy0] = HANDS[i]; emoji(e, hx0 + (i ? 10 : -10), hy0 - 8, o.hs || 74); } });
  if (o.mid) emoji(o.mid, 0, by - 118, 92);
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

