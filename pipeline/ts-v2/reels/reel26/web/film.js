// Reel 24 · "Trading from zero" · six looks of one choreography (A comic-history, B midcentury toon, C sci-fi toon,
// D rubber-hose, E 80s cel anime, F manga panels). 1080x1920, 30 fps. Safe zone x 35–1045, y 220–1470 (never drawn).
const W = 1080, H = 1920, HANDLE = "@arshad_76__";
let x, V, TL, ST, NZ = [], TONE = {}, HT = null, FR = 0;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const P = (t, a, d = .4) => cl((t - a) / d);
const eo = p => (p = cl(p), p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
const e3 = p => (p = cl(p), 1 - Math.pow(1 - p, 3));
const back = p => { p = cl(p); const c = 2.2; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const EMO = /(\p{Extended_Pictographic}️?)/u;

// ---------------- paths ----------------
const circ = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, 0, Math.PI * 2); return p; };
const ell = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); return p; };
const rr = (X, Y, w, h, r) => { const p = new Path2D(); p.roundRect(X, Y, w, h, r); return p; };
const poly = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };
function tube(pts, r) { // outline of a thick polyline with round ends
  const p = new Path2D(), L = [], R = [];
  for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
    L.push([pts[i][0] - dy * r, pts[i][1] + dx * r]); R.push([pts[i][0] + dy * r, pts[i][1] - dx * r]); }
  L.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b));
  const e = pts[pts.length - 1], e0 = pts[pts.length - 2], ae = Math.atan2(e[1] - e0[1], e[0] - e0[0]); p.arc(e[0], e[1], r, ae + Math.PI / 2, ae - Math.PI / 2, true);
  for (let i = R.length - 1; i >= 0; i--) p.lineTo(R[i][0], R[i][1]);
  const s = pts[0], s1 = pts[1], as = Math.atan2(s1[1] - s[1], s1[0] - s[0]); p.arc(s[0], s[1], r, as - Math.PI / 2, as + Math.PI / 2, true); p.closePath(); return p;
}
const quadPts = (a, c, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n; return [(1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * c[0] + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * c[1] + k * k * b[1]]; });
function heartP(cx, cy, s) { const p = new Path2D(); p.moveTo(cx, cy + s * .9); p.bezierCurveTo(cx - s * 1.5, cy - s * .05, cx - s * .75, cy - s * 1.05, cx, cy - s * .45);
  p.bezierCurveTo(cx + s * .75, cy - s * 1.05, cx + s * 1.5, cy - s * .05, cx, cy + s * .9); p.closePath(); return p; }
function burstP(cx, cy, r1, r2, n = 12, rot = 0) { const pts = []; for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, r = i % 2 ? r2 : r1; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return poly(pts); }
function bubbleP(X, Y, w, h, tail = -1) { const p = new Path2D(); p.roundRect(X, Y, w, h, h * .38); const tx = tail < 0 ? X + w * .22 : X + w * .78;
  p.moveTo(tx - 18, Y + h - 4); p.lineTo(tx + tail * 6 - (tail < 0 ? 30 : -30), Y + h + 34); p.lineTo(tx + 18, Y + h - 4); p.closePath(); return p; }
function trophyP(cx, cy, s) { const p = new Path2D(); p.moveTo(cx - s, cy - s); p.lineTo(cx + s, cy - s); p.quadraticCurveTo(cx + s, cy + s * .55, cx + s * .15, cy + s * .7);
  p.lineTo(cx + s * .15, cy + s * 1.05); p.lineTo(cx + s * .55, cy + s * 1.05); p.lineTo(cx + s * .55, cy + s * 1.3); p.lineTo(cx - s * .55, cy + s * 1.3); p.lineTo(cx - s * .55, cy + s * 1.05);
  p.lineTo(cx - s * .15, cy + s * 1.05); p.lineTo(cx - s * .15, cy + s * .7); p.quadraticCurveTo(cx - s, cy + s * .55, cx - s, cy - s); p.closePath();
  p.moveTo(cx - s, cy - s * .75); p.arc(cx - s, cy - s * .35, s * .4, -Math.PI / 2, Math.PI / 2, true); p.lineTo(cx - s, cy - s * .15); p.arc(cx - s, cy - s * .35, s * .2, Math.PI / 2, -Math.PI / 2, false); p.closePath();
  p.moveTo(cx + s, cy - s * .75); p.arc(cx + s, cy - s * .35, s * .4, -Math.PI / 2, Math.PI / 2, false); p.lineTo(cx + s, cy - s * .15); p.arc(cx + s, cy - s * .35, s * .2, Math.PI / 2, -Math.PI / 2, true); p.closePath(); return p; }
const shift = (p, dx, dy) => { const q = new Path2D(); q.addPath(p, new DOMMatrix().translate(dx, dy)); return q; };

// ---------------- text ----------------
function setF(sz, f, w = 400) { x.font = `${w} ${sz}px ${f}, 'Noto Color Emoji'`; }
function tw(s, sz, f, ls = 0) { x.save(); setF(sz, f); x.letterSpacing = (ls * sz).toFixed(1) + "px"; const m = x.measureText(s).width; x.restore(); return m; }
function T(s, X, Y, sz, col, o = {}) {
  const { f = ST.CAP, al = "left", a = 1, ls = 0, stroke = null, sw = 0, bl = "alphabetic", sh = null } = o;
  x.save(); x.globalAlpha *= a; setF(sz, f); x.letterSpacing = (ls * sz).toFixed(1) + "px"; x.textAlign = al; x.textBaseline = bl; x.lineJoin = "round";
  if (sh) { x.fillStyle = sh[2]; x.fillText(s, X + sh[0], Y + sh[1]); if (stroke) { x.lineWidth = sw; x.strokeStyle = stroke; x.strokeText(s, X + sh[0], Y + sh[1]); } }
  if (stroke) { x.lineWidth = sw; x.strokeStyle = stroke; x.strokeText(s, X, Y); }
  x.fillStyle = col; x.fillText(s, X, Y); x.restore();
}
function emoji(e, X, Y, sz) { x.save(); x.font = `${sz}px 'Noto Color Emoji'`; x.textBaseline = "alphabetic"; x.textAlign = "left"; x.fillStyle = "#000"; x.shadowBlur = 0; x.fillText(e, X, Y); x.restore(); }

// ---------------- styles ----------------
function mkTone(fg, bgc, step, r) { const c = document.createElement("canvas"); c.width = c.height = step * 2; const g = c.getContext("2d"); if (bgc) { g.fillStyle = bgc; g.fillRect(0, 0, c.width, c.height); }
  g.fillStyle = fg; for (const [a, b] of [[0, 0], [step, step], [step * 2, 0], [0, step * 2], [step * 2, step * 2]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } return x.createPattern(c, "repeat"); }
function mkHatch(col, step, lw) { const c = document.createElement("canvas"); c.width = c.height = step; const g = c.getContext("2d"); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(0, step); g.lineTo(step, 0); g.moveTo(-step / 2, step / 2); g.lineTo(step / 2, -step / 2); g.moveTo(step / 2, step * 1.5); g.lineTo(step * 1.5, step / 2); g.stroke(); return x.createPattern(c, "repeat"); }

function makeStyles() {
  const S = {};
  // A · COMIC-HISTORY: dark ink page, paper-sticker cutouts, halftone shading, ink outlines, vintage chapter tags
  S.A = { HD: "Bangers", CAP: "Oswald", SC: "SpecialElite", bpm: 100, trans: "slab",
    c: { bg: "#16120C", fg: "#EDE3C8", dim: "#9C927A", acc: "#E8B53A", acc2: "#C8372D", up: "#3F9A5C", dn: "#C8372D", card: "#EDE3C8", cardInk: "#16120C", heart: "#D7322A",
      skin: ["#E7B98F", "#C98E62", "#A8714A", "#E0A97E"], shirt: ["#C8372D", "#2F6E8E", "#E8B53A", "#3F9A5C", "#7A4E9A"], hair: "#1A120A", pants: "#2A2620", line: "#0A0A0A" },
    shape(p, fill, o) { const lw = o.lw || 1; x.lineJoin = "round"; if (o.halo !== false) { x.lineWidth = 16 * lw; x.strokeStyle = "#EDE3C8"; x.stroke(p); }
      x.fillStyle = fill; x.fill(p, "evenodd"); if (o.shade !== false) crescent(p, o.sd || 14, TONE.A); x.lineWidth = 6 * lw; x.strokeStyle = "#0A0A0A"; x.stroke(p); },
    word(s, X, Y, sz, col, k) { T(s, X, Y, sz, col, { f: "Bangers", stroke: "#0A0A0A", sw: sz * .14, sh: [sz * .07, sz * .07, "#C8372D"], ls: .02 }); },
    titleCol: i => i ? "#EDE3C8" : "#E8B53A",
    bg(t) { x.fillStyle = "#16120C"; x.fillRect(0, 0, W, H); x.save(); x.globalAlpha = .5; x.drawImage(HT, 0, 0); x.restore();
      // faint old-map grid + compass lines
      x.save(); x.strokeStyle = "rgba(237,227,200,.06)"; x.lineWidth = 2; for (let i = -2; i < 14; i++) { x.beginPath(); x.moveTo(i * 110 + (t * 6) % 110, 0); x.lineTo(i * 110 - 300 + (t * 6) % 110, H); x.stroke(); } x.restore(); },
    over(t) { x.save(); x.globalAlpha = .07; x.globalCompositeOperation = "overlay"; x.drawImage(NZ[Math.floor(FR / 3) % 3], 0, 0, W, H); x.restore(); vignette(.55); } };

  // B · MIDCENTURY TOON: navy, teal/mustard/coral flat shapes, misregistered print, atomic starbursts and boomerangs
  S.B = { HD: "BarlowXBI", CAP: "BarlowXBI", SC: "CrimsonPro", bpm: 112, trans: "atom",
    c: { bg: "#0E1B22", fg: "#F2E6CF", dim: "#8FA3A3", acc: "#E8B23A", acc2: "#E8553E", up: "#2BA39A", dn: "#E8553E", card: "#F2E6CF", cardInk: "#0E1B22", heart: "#E8553E",
      skin: ["#F0C9A0", "#D9A27A", "#B9825A", "#E8B890"], shirt: ["#2BA39A", "#E8B23A", "#E8553E", "#F2E6CF", "#5B8DB8"], hair: "#101418", pants: "#101418", line: "#101418" },
    shape(p, fill, o) { if (o.mis !== false) { x.save(); x.globalAlpha *= .75; x.fillStyle = fill === "#E8553E" ? "#2BA39A" : "#E8553E"; x.fill(shift(p, 6, 5), "evenodd"); x.restore(); }
      x.fillStyle = fill; x.fill(p, "evenodd"); if (o.shade !== false) crescent(p, o.sd || 12, "rgba(16,20,24,.18)"); if (o.line) { x.lineWidth = 3; x.strokeStyle = "#101418"; x.stroke(p); } },
    word(s, X, Y, sz, col, k) { T(s, X + 6, Y + 5, sz, "#E8553E", { f: "BarlowXBI", w: 800, a: .85, ls: -.01 }); T(s, X, Y, sz, col, { f: "BarlowXBI", w: 800, ls: -.01 }); },
    titleCol: i => i ? "#F2E6CF" : "#E8B23A",
    bg(t) { x.fillStyle = "#0E1B22"; x.fillRect(0, 0, W, H); const r = rng(7);
      for (let i = 0; i < 9; i++) { const X = r() * W, Y = 560 + r() * 900, sz = 18 + r() * 34, col = ["#2BA39A", "#E8B23A", "#E8553E"][i % 3], rot = t * (r() - .5) * 1.2;
        x.save(); x.globalAlpha = .22; x.fillStyle = col; if (i % 2) x.fill(burstP(X, Y + Math.sin(t + i) * 10, sz, sz * .2, 4, rot)); else { x.translate(X, Y); x.rotate(rot); x.beginPath(); x.moveTo(-sz, 0); x.quadraticCurveTo(-sz * .2, -sz * .9, sz, -sz * .3); x.quadraticCurveTo(0, -sz * .35, -sz * .55, sz * .35); x.closePath(); x.fill(); } x.restore(); } },
    over(t) { x.save(); x.globalAlpha = .08; x.globalCompositeOperation = "overlay"; x.drawImage(NZ[Math.floor(FR / 4) % 3], 0, 0, W, H); x.restore(); vignette(.4); } };

  // C · SCI-FI TOON: neon space, starfield, perspective grid, thick cartoon outlines, cyan/magenta glow, hologram cards
  S.C = { HD: "Unbounded", CAP: "Unbounded", SC: "MrsSaint", bpm: 120, trans: "glitch",
    c: { bg: "#07060F", fg: "#F2F6FF", dim: "#7E86A8", acc: "#22E6FF", acc2: "#FF3DD8", up: "#39FF14", dn: "#FF3D6E", card: "rgba(34,230,255,.12)", cardInk: "#E8FBFF", heart: "#FF3DD8",
      skin: ["#FFD2B0", "#E0A982", "#C08A64", "#F2BE98"], shirt: ["#3B2CFF", "#FF3DD8", "#22E6FF", "#7A3BFF", "#39FF14"], hair: "#1B1240", pants: "#151033", line: "#07060F" },
    shape(p, fill, o) { const lw = o.lw || 1; x.save(); x.shadowColor = o.glow || "#22E6FF"; x.shadowBlur = 22; x.lineJoin = "round"; x.lineWidth = 9 * lw; x.strokeStyle = "#07060F"; x.stroke(p); x.restore();
      x.fillStyle = fill; x.fill(p, "evenodd"); if (o.shade !== false) crescent(p, o.sd || 12, "rgba(7,6,15,.35)", true); x.lineWidth = 6 * lw; x.strokeStyle = "#07060F"; x.stroke(p);
      x.save(); x.lineWidth = 2; x.strokeStyle = o.glow || "rgba(34,230,255,.8)"; x.stroke(p); x.restore(); },
    word(s, X, Y, sz, col, k) { x.save(); x.shadowColor = "#22E6FF"; x.shadowBlur = 26; T(s, X - 4, Y, sz, "#FF3DD8", { f: "Unbounded", w: 800, ls: -.02, a: .9 }); x.restore();
      x.save(); x.shadowColor = "#22E6FF"; x.shadowBlur = 18; T(s, X, Y, sz, col, { f: "Unbounded", w: 800, ls: -.02 }); x.restore(); },
    titleCol: i => i ? "#F2F6FF" : "#22E6FF",
    bg(t) { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#07060F"); g.addColorStop(.6, "#120A2E"); g.addColorStop(1, "#07060F"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      const r = rng(3); for (let i = 0; i < 160; i++) { const X = r() * W, Y = (r() * H + t * (10 + r() * 40)) % H, s = r() * 2.6 + .5; x.fillStyle = `rgba(220,240,255,${.25 + .5 * Math.abs(Math.sin(t * 2 + i))})`; x.fillRect(X, Y, s, s); }
      x.save(); x.strokeStyle = "rgba(255,61,216,.28)"; x.lineWidth = 2; const hz = 1250; for (let i = -12; i <= 12; i++) { x.beginPath(); x.moveTo(W / 2 + i * 30, hz); x.lineTo(W / 2 + i * 260, H); x.stroke(); }
      for (let k = 0; k < 9; k++) { const z = ((k + (t * .8) % 1) / 9); const y = hz + Math.pow(z, 2.2) * (H - hz); x.globalAlpha = z; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); } x.restore();
      const rg = x.createRadialGradient(W / 2, 930, 20, W / 2, 930, 560); rg.addColorStop(0, "rgba(59,44,255,.22)"); rg.addColorStop(1, "rgba(59,44,255,0)"); x.fillStyle = rg; x.fillRect(0, 0, W, H); },
    over(t) { x.save(); x.fillStyle = "rgba(0,0,0,.14)"; for (let y = 0; y < H; y += 4) x.fillRect(0, y, W, 1); x.restore(); vignette(.5); } };

  // D · RUBBER-HOSE: 1930s cartoon, cream + black + one red, pie-cut eyes, hose limbs, white gloves, film grain, flicker, iris
  S.D = { HD: "Luckiest", CAP: "Luckiest", SC: "SpecialElite", bpm: 132, trans: "iris", hose: true,
    c: { bg: "#17120D", fg: "#F1E6C8", dim: "#A89A7C", acc: "#F1E6C8", acc2: "#D23C2C", up: "#F1E6C8", dn: "#D23C2C", card: "#F1E6C8", cardInk: "#0B0806", heart: "#D23C2C",
      skin: ["#F1E6C8", "#E6D7B0", "#F1E6C8", "#DCCB9E"], shirt: ["#0B0806", "#D23C2C", "#0B0806", "#6B5E4C", "#D23C2C"], hair: "#0B0806", pants: "#0B0806", line: "#0B0806", glove: "#FFFFFF" },
    shape(p, fill, o) { const lw = o.lw || 1; x.fillStyle = fill; x.fill(p, "evenodd"); x.lineJoin = "round"; x.lineWidth = 7 * lw; x.strokeStyle = fill === "#0B0806" ? "#F1E6C8" : "#0B0806"; if (fill === "#0B0806") x.lineWidth = 3 * lw; x.stroke(p); },
    word(s, X, Y, sz, col, k) { const w = Math.sin(FR * .9 + X * .01) * .025; x.save(); x.translate(X, Y); x.rotate(w); T(s, 0, 0, sz, col, { f: "Luckiest", stroke: "#0B0806", sw: sz * .16, sh: [0, sz * .08, "#0B0806"], ls: .02 }); x.restore(); },
    titleCol: i => i ? "#F1E6C8" : "#F1E6C8",
    bg(t) { x.fillStyle = "#17120D"; x.fillRect(0, 0, W, H); const g = x.createRadialGradient(W / 2, 930, 60, W / 2, 930, 900); g.addColorStop(0, "rgba(241,230,200,.13)"); g.addColorStop(1, "rgba(241,230,200,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      // sun-ray stage backdrop
      x.save(); x.translate(W / 2, 930); x.rotate(t * .15); x.fillStyle = "rgba(241,230,200,.05)"; for (let i = 0; i < 16; i++) { x.rotate(Math.PI / 8); x.beginPath(); x.moveTo(0, 0); x.lineTo(1400, -120); x.lineTo(1400, 120); x.closePath(); if (i % 2) x.fill(); } x.restore(); },
    over(t) { const r = rng(FR * 13 + 1); x.save(); x.globalAlpha = .16; x.globalCompositeOperation = "overlay"; x.drawImage(NZ[FR % 3], 0, 0, W, H); x.restore();
      x.save(); for (let i = 0; i < 3; i++) if (r() < .45) { x.fillStyle = `rgba(241,230,200,${.12 + r() * .2})`; x.fillRect(r() * W, 0, 1.5 + r() * 2, H); } for (let i = 0; i < 14; i++) { x.fillStyle = r() < .5 ? "rgba(0,0,0,.5)" : "rgba(241,230,200,.35)"; x.beginPath(); x.arc(r() * W, r() * H, r() * 3 + .5, 0, 7); x.fill(); } x.restore();
      x.fillStyle = `rgba(0,0,0,${.03 + r() * .07})`; x.fillRect(0, 0, W, H); x.save(); x.globalCompositeOperation = "multiply"; x.fillStyle = "rgba(200,170,120,.18)"; x.fillRect(0, 0, W, H); x.restore(); vignette(.85); } };

  // E · 80s CEL ANIME: sunset sky, chrome titles, hard cel shadows, sparkle glints, speed lines, VHS scanlines
  S.E = { HD: "Russo", CAP: "Russo", SC: "Yellowtail", bpm: 118, trans: "speed",
    c: { bg: "#1B0B3A", fg: "#FFF4FB", dim: "#B9A3D9", acc: "#FFD23F", acc2: "#FF4FA3", up: "#3DF2C3", dn: "#FF4F6D", card: "#241046", cardInk: "#FFF4FB", heart: "#FF4FA3",
      skin: ["#FFD9C2", "#F3BC98", "#D99E78", "#FFE3CF"], shirt: ["#FF4FA3", "#2B7BFF", "#FFD23F", "#3DF2C3", "#9B5CFF"], hair: "#2B1A5C", pants: "#2A1B4E", line: "#1A0B2E" },
    shape(p, fill, o) { const lw = o.lw || 1; x.fillStyle = fill; x.fill(p, "evenodd"); if (o.shade !== false) crescent(p, o.sd || 14, "rgba(40,10,80,.38)"); x.lineJoin = "round"; x.lineWidth = 5 * lw; x.strokeStyle = "#1A0B2E"; x.stroke(p); },
    word(s, X, Y, sz, col, k) { x.save(); setF(sz, "Russo"); const g = x.createLinearGradient(0, Y - sz * .8, 0, Y + 4);
      if (sz < 80) { g.addColorStop(0, "#FFFFFF"); g.addColorStop(1, col === "#FFD23F" ? "#FFD23F" : "#FFC2E6"); } else if (col === "#FFD23F") { g.addColorStop(0, "#FFF8D0"); g.addColorStop(.48, "#FFD23F"); g.addColorStop(.52, "#FF8A3D"); g.addColorStop(1, "#FF4FA3"); } else { g.addColorStop(0, "#FFFFFF"); g.addColorStop(.48, "#9FE7FF"); g.addColorStop(.52, "#3B2C8F"); g.addColorStop(.75, "#FF9AD5"); g.addColorStop(1, "#FFF4FB"); }
      x.restore(); x.save(); x.shadowColor = "#FF4FA3"; x.shadowBlur = 24; T(s, X, Y, sz, "#1A0B2E", { f: "Russo", stroke: "#1A0B2E", sw: sz * .16, ls: .01 }); x.restore(); T(s, X, Y, sz, g, { f: "Russo", ls: .01 }); },
    titleCol: i => i ? "#FFF4FB" : "#FFD23F",
    bg(t) { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#12062B"); g.addColorStop(.42, "#3A0F5E"); g.addColorStop(.62, "#B5176E"); g.addColorStop(.72, "#FF7A3D"); g.addColorStop(.74, "#2A0D4A"); g.addColorStop(1, "#12062B");
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.save(); const sy = 1330; x.beginPath(); x.arc(W / 2, sy, 300, Math.PI, 0); x.clip(); const sg = x.createLinearGradient(0, sy - 300, 0, sy); sg.addColorStop(0, "#FFE15A"); sg.addColorStop(1, "#FF3D8B"); x.fillStyle = sg; x.globalAlpha = .55; x.fillRect(0, sy - 300, W, 300);
      x.globalAlpha = 1; x.fillStyle = "#3A0F5E"; for (let i = 0; i < 6; i++) x.fillRect(0, sy - 120 + i * 22, W, 4 + i * 2); x.restore();
      x.fillStyle = "#1F0A3C"; x.beginPath(); x.moveTo(0, 1420); [[120, 1340], [260, 1390], [420, 1300], [560, 1380], [700, 1320], [860, 1395], [1000, 1330], [1080, 1370]].forEach(([a, b]) => x.lineTo(a, b)); x.lineTo(W, H); x.lineTo(0, H); x.fill();
      const r = rng(11); for (let i = 0; i < 70; i++) { const X = r() * W, Y = r() * 900, s = r() * 2 + .6; x.fillStyle = `rgba(255,240,255,${.3 + .5 * Math.abs(Math.sin(t * 1.5 + i))})`; x.fillRect(X, Y, s, s); } },
    over(t) { const r = rng(5); for (let i = 0; i < 6; i++) { const X = r() * W, Y = 520 + r() * 800, ph = (t * 1.3 + r()) % 1; if (ph < .35) glint(X, Y, 26 * Math.sin(ph / .35 * Math.PI), "#FFFFFF"); }
      x.save(); x.fillStyle = "rgba(0,0,0,.16)"; for (let y = 0; y < H; y += 4) x.fillRect(0, y, W, 2); x.restore();
      const band = (t * .37) % 1; x.save(); x.globalAlpha = .06; x.fillStyle = "#FFFFFF"; x.fillRect(0, band * H, W, 18); x.restore(); vignette(.5); } };

  // F · MANGA PANELS: black page, white panels, screentone, speed lines, onomatopoeia, narration boxes, one red accent
  S.F = { HD: "DelaGothic", CAP: "DelaGothic", SC: "Bangers", bpm: 124, trans: "panel", manga: true,
    c: { bg: "#000000", fg: "#FFFFFF", dim: "#9A9A9A", acc: "#E3262E", acc2: "#E3262E", up: "#111111", dn: "#FFFFFF", card: "#FFFFFF", cardInk: "#111111", heart: "#E3262E",
      skin: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFFFFF"], shirt: [], hair: "#111111", pants: "#111111", line: "#111111" },
    shape(p, fill, o) { const lw = o.lw || 1; x.fillStyle = fill; x.fill(p, "evenodd"); if (o.shade !== false) crescent(p, o.sd || 14, TONE.F); x.lineJoin = "round"; x.lineWidth = 5.5 * lw; x.strokeStyle = "#111111"; x.stroke(p); },
    word(s, X, Y, sz, col, k) { T(s, X, Y, sz, col === "#E3262E" ? "#E3262E" : "#111111", { f: "DelaGothic", ls: -.01 }); },
    titleCol: i => i ? "#111111" : "#E3262E",
    bg(t) { x.fillStyle = "#000"; x.fillRect(0, 0, W, H); },
    over(t) { vignette(.25); } };
  return S;
}
function crescent(p, d, fill, rim) { x.save(); x.clip(p, "evenodd"); const q = new Path2D(); q.rect(-50, -50, W + 100, H + 100); q.addPath(p, new DOMMatrix().translate(rim ? d : -d, rim ? d * .6 : -d * .7)); x.fillStyle = fill; x.fill(q, "evenodd"); x.restore(); }
function vignette(a) { const g = x.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .72); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${a})`); x.fillStyle = g; x.fillRect(0, 0, W, H); }
function glint(X, Y, s, col) { if (s <= 0) return; x.save(); x.fillStyle = col; x.beginPath(); x.moveTo(X, Y - s); x.quadraticCurveTo(X, Y, X + s * .28, Y); x.quadraticCurveTo(X, Y, X, Y + s); x.quadraticCurveTo(X, Y, X - s * .28, Y); x.quadraticCurveTo(X, Y, X, Y - s); x.fill();
  x.beginPath(); x.moveTo(X - s * .7, Y); x.quadraticCurveTo(X, Y, X, Y - s * .2); x.quadraticCurveTo(X, Y, X + s * .7, Y); x.quadraticCurveTo(X, Y, X, Y + s * .2); x.closePath(); x.fill(); x.restore(); }
const sh = (p, fill, o = {}) => ST.shape(p, fill, o);
const C = k => ST.c[k];

// ---------------- characters ----------------
function person(cx, gy, s, i, t, o = {}) {
  const ph = t * ST.bpm / 60 * Math.PI + i * 1.7, hose = ST.hose;
  const hop = o.still ? 0 : Math.abs(Math.sin(ph)) * s * (hose ? .22 : .08);
  const skin = C("skin")[i % 4], shirt = ST.manga ? [TONE.F2, "#FFFFFF", "#111111", TONE.F3][i % 4] : C("shirt")[i % C("shirt").length];
  x.save(); x.translate(cx, gy); if (o.sc) x.scale(o.sc, o.sc); if (hose) { const sq = 1 + .07 * Math.sin(ph * 2); x.scale(1 / sq, sq); } x.translate(0, -hop); if (o.flip) x.scale(-1, 1);
  const lw = Math.max(.55, s / 70);
  // legs
  const kick = hose ? Math.sin(ph) * .25 * s : 0;
  for (const sd of [-1, 1]) { const a = [sd * .24 * s, -.95 * s], b = [sd * .34 * s + (sd > 0 ? kick : 0), -.05 * s];
    const pts = hose ? quadPts(a, [sd * .55 * s, -.5 * s], b, 8) : [a, b]; sh(tube(pts, .15 * s), C("pants"), { lw, shade: false, mis: false, halo: false });
    sh(ell(b[0] + sd * .12 * s, -.02 * s, .3 * s, .14 * s), hose ? "#0B0806" : C("line") === "#07060F" ? "#22E6FF" : C("pants"), { lw, shade: false, mis: false, halo: false }); }
  // torso
  const torso = ST === STY.B ? poly([[-.42 * s, -2.05 * s], [.42 * s, -2.05 * s], [.62 * s, -.88 * s], [-.62 * s, -.88 * s]]) : hose ? ell(0, -1.45 * s, .62 * s, .7 * s) : rr(-.56 * s, -2.05 * s, 1.12 * s, 1.2 * s, .36 * s);
  sh(torso, shirt, { lw, sd: .2 * s });
  // arms (angles: 0 = down, PI = straight up; outward positive)
  const arms = o.arms || [.35 + Math.sin(ph) * .08, .35 - Math.sin(ph) * .08], hands = [];
  for (const [k, sd] of [[0, -1], [1, 1]]) { const a = arms[k], L = 1.05 * s, sx = sd * .5 * s, sy = -1.88 * s; const hx = sx + sd * Math.sin(a) * L, hy = sy + Math.cos(a) * L;
    const pts = hose ? quadPts([sx, sy], [(sx + hx) / 2 + sd * .35 * s * Math.cos(a), (sy + hy) / 2 - .2 * s], [hx, hy], 8) : [[sx, sy], [hx, hy]];
    sh(tube(pts, .14 * s), hose ? "#0B0806" : shirt, { lw, shade: false, mis: false, halo: false }); hands.push([hx, hy]);
    sh(circ(hx, hy, (hose ? .22 : .17) * s), hose ? C("glove") : skin, { lw, shade: false, mis: false, halo: false }); }
  if (o.phone) { const [hx, hy] = hands[1]; const ph2 = rr(hx - .18 * s, hy - .55 * s, .36 * s, .6 * s, .06 * s); sh(ph2, ST.manga ? "#111" : "#14141c", { lw: lw * .8, shade: false, mis: false });
    x.fillStyle = ST.manga ? "#fff" : C("acc"); x.globalAlpha = .9; x.fillRect(hx - .13 * s, hy - .49 * s, .26 * s, .44 * s); x.globalAlpha = 1; }
  // head
  const hy0 = -2.66 * s, hr = .62 * s;
  if (ST === STY.C) sh(circ(0, hy0, hr * 1.18), "rgba(34,230,255,.16)", { lw, shade: false });
  sh(ST === STY.B ? ell(0, hy0, hr * .9, hr * 1.05) : circ(0, hy0, hr), skin, { lw, sd: .16 * s });
  // hair
  if (ST === STY.E) sh(poly([[-hr * 1.05, hy0 - .05 * s], [-hr * .95, hy0 - hr * .9], [-hr * .4, hy0 - hr * 1.35], [-hr * .1, hy0 - hr * .95], [hr * .35, hy0 - hr * 1.4], [hr * .55, hy0 - hr * .9], [hr * 1.15, hy0 - hr * 1.0], [hr * 1.02, hy0 - hr * .1], [hr * .5, hy0 - hr * .55], [-hr * .3, hy0 - hr * .5], [-hr * .75, hy0 - hr * .2]]), C("hair"), { lw, shade: false });
  else if (hose) { sh(circ(-hr * .78, hy0 - hr * .85, hr * .42), "#0B0806", { lw, shade: false }); sh(circ(hr * .78, hy0 - hr * .85, hr * .42), "#0B0806", { lw, shade: false }); }
  else if (ST !== STY.C) { const hp = new Path2D(); hp.ellipse(0, hy0 - hr * .25, hr * 1.02, hr * .82, 0, Math.PI * 1.02, Math.PI * 1.98); hp.closePath(); sh(hp, ST.manga ? "#111" : C("hair"), { lw, shade: false, mis: false }); }
  // eyes
  const ex = .23 * s, ey = hy0 + .05 * s, look = o.look || 0, ink = ST.manga ? "#111" : hose ? "#0B0806" : "#141018";
  if (ST === STY.C) { sh(rr(-hr * .8, ey - .17 * s, hr * 1.6, .32 * s, .16 * s), "#0B0A20", { lw: lw * .7, shade: false, glow: "#22E6FF" }); for (const sd of [-1, 1]) { x.fillStyle = "#22E6FF"; x.fillRect(sd * ex - .06 * s + look * .05 * s, ey - .05 * s, .12 * s, .1 * s); } }
  else for (const sd of [-1, 1]) {
    const exx = sd * ex + look * .06 * s;
    if (hose) { x.fillStyle = ink; x.beginPath(); x.ellipse(exx, ey - .04 * s, .1 * s, .2 * s, 0, 0, 7); x.fill(); x.fillStyle = "#F1E6C8"; x.beginPath(); x.moveTo(exx + .02 * s, ey - .08 * s); x.arc(exx + .02 * s, ey - .08 * s, .08 * s, -.3, .5); x.closePath(); x.fill(); }
    else if (ST === STY.E || ST === STY.F) { x.fillStyle = ink; x.beginPath(); x.ellipse(exx, ey, .12 * s, .19 * s, 0, 0, 7); x.fill(); if (ST === STY.E) { x.fillStyle = "#4A7BFF"; x.beginPath(); x.ellipse(exx, ey + .05 * s, .09 * s, .11 * s, 0, 0, 7); x.fill(); }
      x.fillStyle = "#fff"; x.beginPath(); x.arc(exx - .04 * s, ey - .07 * s, .05 * s, 0, 7); x.fill(); x.beginPath(); x.arc(exx + .04 * s, ey + .07 * s, .025 * s, 0, 7); x.fill();
      x.strokeStyle = ink; x.lineWidth = .05 * s; x.beginPath(); x.moveTo(exx - .16 * s, ey - .2 * s); x.lineTo(exx + .15 * s, ey - .24 * s); x.stroke(); }
    else { x.fillStyle = ink; x.beginPath(); x.ellipse(exx, ey, .07 * s, .1 * s, 0, 0, 7); x.fill(); }
  }
  // mouth
  x.strokeStyle = ink; x.lineWidth = .06 * s; x.lineCap = "round"; x.beginPath();
  if (o.sad) x.arc(0, hy0 + .42 * s, .16 * s, Math.PI * 1.2, Math.PI * 1.8); else if (o.open) { x.fillStyle = hose ? "#D23C2C" : ST.manga ? "#111" : "#7A1F3D"; x.arc(0, hy0 + .22 * s, .17 * s, 0, Math.PI); x.closePath(); x.fill(); }
  else x.arc(0, hy0 + .18 * s, .2 * s, Math.PI * .15, Math.PI * .85); x.stroke();
  if (ST === STY.A || ST === STY.E) { x.fillStyle = ST === STY.E ? "rgba(255,90,140,.45)" : "rgba(200,55,45,.35)"; for (const sd of [-1, 1]) { x.beginPath(); x.ellipse(sd * .38 * s, hy0 + .2 * s, .1 * s, .06 * s, 0, 0, 7); x.fill(); } }
  x.restore(); return hands.map(([a, b]) => [cx + (o.flip ? -a : a) * (o.sc || 1), gy + (b - hop) * (o.sc || 1)]);
}

// ---------------- shared props ----------------
const CAND = [[50, 46, 52, 44], [46, 42, 48, 40], [42, 38, 44, 36], [38, 35, 40, 33], [35, 37, 38, 33], [37, 41, 42, 36], [41, 40, 43, 38], [40, 45, 46, 39], [45, 49, 50, 44], [49, 47, 51, 46], [47, 53, 54, 46], [53, 58, 59, 52], [58, 56, 60, 55], [56, 63, 64, 55]];
function chart(X, Y, w, h, p, lines = 0, small = false) {
  const lo = 30, hi = 68, py = v => Y + h - (v - lo) / (hi - lo) * h, n = CAND.length, cw = w / n;
  // grid
  x.save(); x.strokeStyle = ST.manga ? "rgba(0,0,0,.15)" : "rgba(128,128,128,.22)"; x.lineWidth = 1.5; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(X, Y + h * i / 4); x.lineTo(X + w, Y + h * i / 4); x.stroke(); } x.restore();
  const k = p * n;
  for (let i = 0; i < n; i++) { const q = cl(k - i); if (q <= 0) break; const [o, c, hh, l] = CAND[i], up = c >= o, cx = X + cw * (i + .5), col = up ? C("up") : C("dn");
    x.fillStyle = ST.manga || ST.hose ? "#111" : col; x.fillRect(cx - 1.5, py(hh), 3, (py(l) - py(hh)) * q);
    const top = py(Math.max(o, c)), bh = Math.max(4, Math.abs(py(o) - py(c))) * eo(q); const body = rr(cx - cw * .32, top, cw * .64, bh, 2);
    x.fillStyle = col; x.fill(body); x.lineWidth = ST.manga || ST.hose ? 3 : 0; if (x.lineWidth) { x.strokeStyle = "#111"; x.stroke(body); } }
  if (lines) { const L = [["TARGET", 64, C("up") === "#111111" || C("up") === "#F1E6C8" ? "#111" : C("up")], ["ENTRY", 46, C("acc") === "#F1E6C8" ? "#111" : C("acc")], ["SL", 36, C("dn") === "#FFFFFF" ? "#111" : C("dn")]];
    [1, 0, 2].forEach((j, n2) => { const q = cl(lines - n2); if (q <= 0) return; const [lab, v, col] = L[j]; const yy = py(v); x.save(); x.strokeStyle = col; x.lineWidth = small ? 3 : 5; x.setLineDash(j === 1 ? [] : [16, 10]);
      x.beginPath(); x.moveTo(X, yy); x.lineTo(X + w * eo(q), yy); x.stroke(); x.restore(); if (!small) { const bw = tw(lab, 30, ST.CAP) + 26; x.save(); x.globalAlpha = eo(q); x.fillStyle = col; x.fill(rr(X + w - bw, yy - 22, bw, 44, 10)); x.restore();
        T(lab, X + w - bw / 2, yy + 11, 30, col === "#111" || col === C("acc") && ST !== STY.C ? "#fff" : "#0B0806", { f: ST.CAP, al: "center", a: eo(q) }); if (ST === STY.D || ST === STY.F) T(lab, X + w - bw / 2, yy + 11, 30, "#fff", { f: ST.CAP, al: "center", a: eo(q) }); } }); }
}
function card(X, Y, w, h, o = {}) { sh(rr(X, Y, w, h, o.r ?? 28), o.fill || C("card"), { shade: false, lw: o.lw || 1, glow: o.glow }); }
function pill(cx, cy, s, sz, p, o = {}) { if (p <= 0) return; const k = back(p), w = tw(s, sz, ST.CAP) + sz * 1.3, h = sz * 1.7; x.save(); x.translate(cx, cy); x.scale(k, k);
  sh(rr(-w / 2, -h / 2, w, h, h / 2), o.fill || C("acc"), { shade: false }); const fg = o.ink || (ST === STY.C ? "#07060F" : ST === STY.D ? "#0B0806" : ST.manga ? "#fff" : "#16120C");
  T(s, 0, sz * .36, sz, fg, { f: ST.CAP, al: "center" }); x.restore(); }
function heart(cx, cy, s, p = 1, o = {}) { if (p <= 0) return; x.save(); x.translate(cx, cy); const k = back(p); x.scale(k, k); sh(heartP(0, 0, s), C("heart"), { sd: s * .25, lw: o.lw || 1 }); x.restore(); }
function cross(cx, cy, s, p) { if (p <= 0) return; const k = eo(p); x.save(); x.lineCap = "round"; x.strokeStyle = ST.manga ? "#E3262E" : C("dn") === "#F1E6C8" ? "#D23C2C" : C("dn"); x.lineWidth = s * .16;
  if (ST === STY.A) { x.save(); x.strokeStyle = "#0A0A0A"; x.lineWidth = s * .26; drawX(cx, cy, s, k); x.restore(); } if (ST === STY.D || ST === STY.F) { x.save(); x.strokeStyle = "#111"; x.lineWidth = s * .26; drawX(cx, cy, s, k); x.restore(); } drawX(cx, cy, s, k); x.restore(); }
function drawX(cx, cy, s, k) { x.beginPath(); x.moveTo(cx - s, cy - s); x.lineTo(cx - s + 2 * s * cl(k * 2), cy - s + 2 * s * cl(k * 2)); x.stroke(); if (k > .5) { x.beginPath(); x.moveTo(cx + s, cy - s); x.lineTo(cx + s - 2 * s * cl(k * 2 - 1), cy - s + 2 * s * cl(k * 2 - 1)); x.stroke(); } }
function sfxWord(s, cx, cy, sz, p, rot = -.12) { if (p <= 0 || !(ST.manga || ST === STY.A || ST === STY.D)) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
  if (ST === STY.A) sh(burstP(0, -sz * .35, sz * 1.35, sz * .95, 14), "#E8B53A", { shade: false });
  T(s, 0, 0, sz, ST.manga ? "#E3262E" : ST === STY.D ? "#F1E6C8" : "#C8372D", { f: "Bangers", al: "center", stroke: ST.manga ? "#fff" : "#0A0A0A", sw: sz * .2, ls: .04 }); if (ST.manga) T(s, 0, 0, sz, "#E3262E", { f: "Bangers", al: "center", stroke: "#111", sw: sz * .07, ls: .04 }); x.restore(); }
function speedLines(cx, cy, p, col, n = 48, r0 = 260) { if (p <= 0) return; const r = rng(9); x.save(); x.fillStyle = col; x.globalAlpha = .9 * p; for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, w = .012 + r() * .02, R0 = r0 + r() * 120;
  x.beginPath(); x.moveTo(cx + Math.cos(a) * R0, cy + Math.sin(a) * R0); x.lineTo(cx + Math.cos(a - w) * 1500, cy + Math.sin(a - w) * 1500); x.lineTo(cx + Math.cos(a + w) * 1500, cy + Math.sin(a + w) * 1500); x.fill(); } x.restore(); }

// ---------------- reel 26 scenes (local time lt = t - section start) ----------------
const GY = 1175; // stage ground
const INK = () => ST.manga ? "#111" : C("fg");
const CI = () => C("cardInk");
const UPC = () => ST.manga ? "#111" : C("up");
const DNC = () => ST.manga ? "#E3262E" : C("dn");
const ACC = () => ST.manga ? "#E3262E" : C("acc");
function lab(s, cx, cy, sz, col, a = 1) { T(s, cx, cy, sz, col, { f: ST.CAP, al: "center", a }); }
// a card that pops in (back ease) with an emoji and a word or two
function tcard(cx, cy, w, h, txt, sz, p, o = {}) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(o.rot || 0); x.scale(k * (o.sx ?? 1), k * (o.sy ?? 1));
  card(-w / 2, -h / 2, w, h, { fill: o.fill, glow: o.glow }); const ink = o.ink || CI();
  if (o.em) { emoji(o.em, -sz * .75, o.sub ? -h * .0 : -h * .04, sz * 1.5); T(txt, 0, h * (o.sub ? .2 : .3), sz, ink, { f: ST.CAP, al: "center" }); if (o.sub) T(o.sub, 0, h * .4, sz * .5, ink, { f: ST.CAP, al: "center", a: .75 }); }
  else { T(txt, 0, sz * .36, sz, ink, { f: ST.CAP, al: "center" }); if (o.sub) T(o.sub, 0, sz * .36 + sz * .8, sz * .5, ink, { f: ST.CAP, al: "center", a: .75 }); }
  x.restore(); }
function arrow(x1, y1, x2, y2, p, col, lw = 10) { if (p <= 0) return; const e = eo(p), X = lerp(x1, x2, e), Y = lerp(y1, y2, e), a = Math.atan2(y2 - y1, x2 - x1);
  x.save(); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = lw; x.lineCap = "round"; x.beginPath(); x.moveTo(x1, y1); x.lineTo(X, Y); x.stroke();
  x.beginPath(); x.moveTo(X + Math.cos(a) * lw * 1.8, Y + Math.sin(a) * lw * 1.8); x.lineTo(X + Math.cos(a + 2.4) * lw * 3, Y + Math.sin(a + 2.4) * lw * 3); x.lineTo(X + Math.cos(a - 2.4) * lw * 3, Y + Math.sin(a - 2.4) * lw * 3); x.closePath(); x.fill(); x.restore(); }
function candle(cx, top, bot, bt, bb, w, col, p) { // wick top..bot, body bt..bb
  if (p <= 0) return; const e = eo(p), mid = (bt + bb) / 2; x.save(); x.translate(cx, mid); x.scale(1, e); x.translate(-cx, -mid);
  const wick = rr(cx - 6, top, 12, bot - top, 6); sh(wick, ST.hose || ST.manga ? "#111" : col, { shade: false, mis: false, halo: false });
  sh(rr(cx - w / 2, bt, w, bb - bt, 10), col, { sd: 16 }); x.restore(); }
function coin(cx, cy, r, p) { if (p <= 0) return; x.save(); x.globalAlpha *= cl(p * 3); emoji("🪙", cx - r, cy + r * .7, r * 2); x.restore(); }

// ---- hook openings (one per hook-bank formula) ----
const HOOK = {
  // #1 "Main ye batana toh nahi chahta tha, par… trading ka poora basic sirf 1 minute ka hai"
  1: (t, lt) => {
    const open = P(lt, 1.9, .45);
    person(250, GY, 66, 0, t, { arms: lt < 1.9 ? [.35, 2.75] : [2.5, 2.5], open: lt > 1.9, look: 1 });
    if (lt < 1.9) emoji("🤫", 150, 860, 90);
    const cx = 680, cy = 900; x.save(); x.translate(cx, cy); x.rotate(-.04 + .03 * Math.sin(t * 3)); x.scale(back(P(lt, .1, .4)), back(P(lt, .1, .4)));
    if (P(lt, .1, .4) > 0) { card(-250, -170, 500, 340, { fill: ST.manga ? "#fff" : C("card") }); T("TOP SECRET", 0, -60 + 25, 64, DNC(), { f: ST.HD, al: "center" });
      x.save(); x.globalAlpha *= 1 - eo(open); x.strokeStyle = DNC(); x.lineWidth = 8; x.strokeRect(-200, -110, 400, 100); x.restore();
      if (open > 0) { x.save(); x.globalAlpha *= eo(open); T("TRADING BASICS", 0, 70, 44, CI(), { f: ST.CAP, al: "center" }); x.restore(); } }
    x.restore();
    pill(680, 1140, "SIRF 1 MINUTE ⏱️", 46, P(lt, 3.4, .35));
    sfxWord("PSST!", 860, 700, 60, P(lt, .2, .3), .12);
  },
  // #2 "Maine ye sab bahut dhakke kha ke seekha hai. Aapko nahi khane padenge."
  2: (t, lt) => {
    const pts = [[160, 700], [300, 790], [360, 760], [500, 900], [560, 870], [720, 1040], [800, 1010], [930, 1120]], k = P(lt, 0, 1.9) * (pts.length - 1);
    x.save(); x.strokeStyle = DNC(); x.lineWidth = 12; x.lineJoin = "round"; x.lineCap = "round"; x.beginPath(); x.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) { const q = cl(k - i + 1); if (q <= 0) break; x.lineTo(lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)); } x.stroke(); x.restore();
    [[.6, "🤕", 470, 830], [1.1, "😵", 690, 960], [1.6, "💸", 300, 700]].forEach(([a, e, X, Y]) => { const p = P(lt, a, .3); if (p > 0 && lt < 2.6) { x.save(); x.globalAlpha *= eo(p); emoji(e, X, Y, 80 * back(p)); x.restore(); } });
    const ok = lt > 2.4; if (!ok) person(840, GY, 64, 2, t, { sad: true, arms: [.2, .2], still: true });
    if (ok) { x.save(); x.globalAlpha *= eo(P(lt, 2.4, .3)); x.fillStyle = ST.manga ? "rgba(255,255,255,.85)" : C("bg"); x.globalAlpha *= .7; x.fillRect(60, 650, 960, 500); x.restore(); person(540, GY, 64, 2, t, { arms: [2.6, 2.6], open: true }); }
    pill(540, 820, "AAPKO NAHI ✋", 54, P(lt, 2.5, .35), { fill: UPC() === "#111" ? "#111" : UPC(), ink: ST.manga ? "#fff" : undefined });
    sfxWord("OUCH!", 300, 1000, 64, P(lt, .6, .3) * (lt < 2.4 ? 1 : 0), -.15);
  },
  // #3 "Ye baat shayad aapko school mein nahi sikhayi gayi hogi, par… market mein paisa banta kaise hai?"
  3: (t, lt) => {
    const bp = P(lt, 0, .45); if (bp > 0) { x.save(); x.globalAlpha *= eo(bp);
      sh(rr(150, 680, 780, 380, 18), ST.hose ? "#6B4A2A" : "#7A5230", { shade: false }); sh(rr(176, 704, 728, 332, 8), ST.manga ? "#222" : "#1E3A2E", { shade: false, mis: false, halo: false });
      const chalk = "rgba(240,240,230,.92)"; const w1 = "SCHOOL SYLLABUS"; T(w1, 540, 770, 40, chalk, { f: "SpecialElite", al: "center" });
      ["✓ History", "✓ Algebra", "✗ Paisa kaise banta hai"].forEach((s, i) => { const q = P(lt, .5 + i * .45, .3); if (q > 0) T(s, 230, 850 + i * 62, 44, i === 2 ? "#FF8A7A" : chalk, { f: "SpecialElite", a: q }); });
      x.restore(); }
    emoji("🏫", 830, 760, 70);
    person(860, GY + 10, 46, 1, t, { arms: [.3, 2.2], open: lt > 2.4, look: -1 });
    const q = P(lt, 2.5, .35); if (q > 0) { x.save(); x.translate(330, 1110); x.scale(back(q), back(q)); T("?", 0, 40, 170, ACC(), { f: ST.HD, al: "center", stroke: ST.manga ? "#111" : "rgba(0,0,0,.6)", sw: 10 }); x.restore(); }
    pill(560, 1140, "MARKET MEIN PAISA 💰", 40, P(lt, 3.5, .35));
  },
  // #4 "Mujhe ye samajhne mein saalon lag gaye, par main aapko ye 1 minute mein samjha dunga."
  4: (t, lt) => {
    const yrs = ["SAAL 1", "SAAL 2", "SAAL 3", "SAAL 4", "SAAL 5"], fl = cl(lt / 1.9) * (yrs.length - 1), idx = Math.min(yrs.length - 1, Math.floor(fl)), ph = fl - idx;
    const cp = P(lt, 0, .35); if (cp > 0 && lt < 2.3) { x.save(); x.translate(380, 900); x.scale(back(cp), back(cp));
      card(-190, -170, 380, 340, { fill: ST.manga ? "#fff" : C("card") }); sh(rr(-190, -170, 380, 80, 20), DNC(), { shade: false, halo: false });
      x.save(); x.translate(0, -10); x.scale(1, lt < 1.9 ? Math.abs(Math.cos(ph * Math.PI)) * .7 + .3 : 1); T(yrs[idx], 0, 50, 70, CI(), { f: ST.HD, al: "center" }); x.restore(); x.restore(); }
    const sp = P(lt, 2.1, .4); if (sp > 0) { x.save(); x.translate(540, 900); x.scale(back(sp), back(sp));
      sh(circ(0, 0, 190), ST.manga ? "#fff" : C("card"), { sd: 20 }); sh(rr(-30, -240, 60, 50, 10), ACC(), { shade: false });
      const a = -Math.PI / 2 + cl((lt - 2.3) / 1.5) * Math.PI * 2; x.strokeStyle = DNC(); x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 150, Math.sin(a) * 150); x.stroke();
      T("1 MIN", 0, 120, 52, CI(), { f: ST.HD, al: "center" }); x.restore(); }
    person(lt < 2.1 ? 820 : 880, GY, 58, 3, t, { arms: lt < 2.1 ? [.2, .2] : [.4, 2.3], sad: lt < 2.0, open: lt > 2.1, look: -1 });
    sfxWord("TICK!", 800, 720, 56, P(lt, 2.2, .3), .1);
  },
  // #5 "Main bas haar maanne wala tha, par tabhi maine trading zero se dobara seekhi."
  5: (t, lt) => {
    const up = lt > 1.8; const hands = person(540, GY, 72, 4, t, { sad: !up, arms: up ? [2.6, 2.6] : [.3, 1.7], open: up, still: !up });
    const fp = 1 - P(lt, 1.8, .5); if (fp > 0) { const [hx, hy] = hands[1]; x.save(); x.globalAlpha *= fp; x.translate(hx, hy + (1 - fp) * 200); x.rotate(.15);
      sh(rr(-6, -300, 12, 320, 6), "#8A6A40", { shade: false, mis: false }); const wv = Math.sin(t * 6) * 12; const fl = new Path2D(); fl.moveTo(6, -300); fl.quadraticCurveTo(80, -320 + wv, 170, -290); fl.lineTo(170, -190); fl.quadraticCurveTo(80, -215 - wv, 6, -200); fl.closePath(); sh(fl, "#FFFFFF", { sd: 10 }); x.restore(); }
    const bp = P(lt, 1.9, .4); if (bp > 0) { x.save(); x.translate(540, 700); x.scale(back(bp), back(bp)); if (!ST.manga) { x.globalAlpha *= .5; sh(burstP(0, 0, 120, 70, 12, t), ACC(), { shade: false }); x.globalAlpha /= .5; } emoji("💡", -55, 40, 110); x.restore(); }
    pill(540, 1140 - 0, "ZERO SE DOBARA", 46, P(lt, 3.0, .35));
    sfxWord("DING!", 820, 760, 60, P(lt, 1.95, .3), .1);
  },
  // #6 "Ye baat aapki seekhi hui har cheez ki bilkul ulti hai: trading jua nahi hai."
  6: (t, lt) => {
    const flip = e3(P(lt, 2.3, .8)), crossP = P(lt, 4.1, .35);
    const cp = P(lt, 0, .4); if (cp > 0) { x.save(); x.translate(540, 880); x.rotate(Math.PI * flip); x.scale(back(cp), back(cp)); card(-300, -150, 600, 300, { fill: ST.manga ? "#fff" : C("card") });
      emoji("🎲", -60, -10, 110); T("TRADING = JUA?", 0, 100, 52, CI(), { f: ST.CAP, al: "center" }); x.restore(); }
    cross(540, 880, 170, crossP);
    pill(540, 1120, "BILKUL ULTA 🔄", 46, P(lt, 2.6, .35));
    sfxWord("NAHI!", 830, 720, 64, P(lt, 4.1, .3), .1);
  },
};

const SC = [
  (t, lt) => HOOK[TL.hook || 1](t, lt),
  // 1 · BUY LOW SELL HIGH
  (t, lt) => {
    const X0 = 170, X1 = 930, Y0 = 700, Y1 = 1130; x.save(); x.strokeStyle = ST.manga ? "rgba(0,0,0,.25)" : "rgba(128,128,128,.35)"; x.lineWidth = 3; x.beginPath(); x.moveTo(X0, Y0); x.lineTo(X0, Y1); x.lineTo(X1, Y1); x.stroke(); x.restore();
    const pts = [[190, 960], [260, 1000], [330, 980], [400, 1060], [470, 1030], [540, 960], [610, 990], [690, 880], [760, 900], [840, 780], [900, 800]], k = P(lt, 0, 1.6) * (pts.length - 1);
    x.save(); x.strokeStyle = INK(); x.lineWidth = 9; x.lineJoin = "round"; x.lineCap = "round"; x.beginPath(); x.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) { const q = cl(k - i + 1); if (q <= 0) break; x.lineTo(lerp(pts[i - 1][0], pts[i][0], q), lerp(pts[i - 1][1], pts[i][1], q)); } x.stroke(); x.restore();
    const b = P(lt, 1.7, .35), s = P(lt, 2.6, .35), pr = P(lt, 3.6, .4);
    if (b > 0) { sh(circ(400, 1060, 22 * back(b)), UPC(), { shade: false }); pill(400, 1110 - 230, "BUY ₹100", 40, b, { fill: UPC(), ink: ST.manga ? "#fff" : "#0B0806" }); arrow(400, 920, 400, 1025, b, UPC(), 7); }
    if (s > 0) { sh(circ(840, 780, 22 * back(s)), DNC(), { shade: false }); pill(700, 740, "SELL ₹150", 40, s, { fill: DNC(), ink: "#fff" }); }
    if (pr > 0) { x.save(); x.globalAlpha *= eo(pr); x.strokeStyle = ACC(); x.lineWidth = 6; x.setLineDash([14, 10]); x.beginPath(); x.moveTo(400, 1060); x.lineTo(960, 1060); x.moveTo(840, 780); x.lineTo(960, 780); x.stroke(); x.setLineDash([]); x.restore();
      arrow(960, 1050, 960, 795, pr, ACC(), 8); pill(780, 960, "PROFIT ₹50", 48, pr, { fill: ACC() });
      for (let i = 0; i < 5; i++) coin(560 + i * 70, 1120 - (lt - 3.7 - i * .12) * 160, 26, P(lt, 3.7 + i * .12, .2) * (lt < 5.3 ? 1 : 0)); }
    sfxWord("PROFIT!", 300, 760, 60, P(lt, 3.7, .3), -.1);
  },
  // 2 · SHARE = A SMALL PIECE OF A COMPANY
  (t, lt) => {
    const bx = 220, by = 720, bw = 380, bh = 420, cols = 4, rows = 5, cw = bw / cols, chh = bh / rows, split = e3(P(lt, .5, .6));
    const bp = P(lt, 0, .35); if (bp > 0) { x.save(); x.globalAlpha *= eo(bp);
      sh(poly([[bx - 20, by], [bx + bw / 2, by - 90], [bx + bw + 20, by]]), DNC(), { shade: false });
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (r === 0 && c === 3 && lt > 1.1) continue; const ox = (c - 1.5) * split * 10, oy = (r - 2) * split * 8;
        sh(rr(bx + c * cw + ox + 3, by + r * chh + oy + 3, cw - 6, chh - 6, 6), ST.manga ? (r + c) % 2 ? "#fff" : TONE.F2 : C("card"), { shade: false, lw: .6 });
        x.fillStyle = ST === STY.C ? "#22E6FF" : "rgba(80,140,200,.55)"; if (!ST.manga) x.fillRect(bx + c * cw + ox + cw * .3, by + r * chh + oy + chh * .3, cw * .4, chh * .35); }
      lab("COMPANY", bx + bw / 2, by + bh + 50, 40, INK()); x.restore(); }
    const fl = P(lt, 1.1, .7); const hands = person(860, GY, 62, 1, t, { arms: [.4, fl > .9 ? 1.6 : .4], open: fl > .9 });
    if (lt > 1.1) { const e = e3(fl), sx0 = bx + 3 * cw + cw / 2, sy0 = by + chh / 2, [hx, hy] = hands[1]; const X = lerp(sx0, hx, e), Y = lerp(sy0, hy - 60, e) - Math.sin(e * Math.PI) * 140, s = lerp(1, 1.6, e);
      x.save(); x.translate(X, Y); x.scale(s, s); sh(rr(-cw / 2 + 3, -chh / 2 + 3, cw - 6, chh - 6, 6), ACC(), { shade: false, glow: ACC() }); x.restore(); }
    pill(800, 700, "1 SHARE = 1 HISSA", 32, P(lt, 1.6, .35));
  },
  // 3 · 4 TYPES OF MARKET
  (t, lt) => {
    const big = P(lt, .1, .4), gone = P(lt, 1.9, .3); if (big > 0 && gone < 1) { x.save(); x.globalAlpha *= 1 - gone; x.translate(540, 930); x.scale(back(big) * (1 + gone), back(big) * (1 + gone));
      sh(circ(0, 0, 200), ACC(), { sd: 24 }); T("4", 0, 95, 280, ST.manga ? "#fff" : "#0B0806", { f: ST.HD, al: "center" }); x.restore(); }
    const M = [["📈", "EQUITY", "Shares", 300, 800, 2.1], ["📜", "F&O", "Contracts", 780, 800, 2.8], ["🥇", "COMMODITY", "Gold · Silver · Oil", 300, 1060, 3.5], ["🪙", "CRYPTO", "Bitcoin", 780, 1060, 4.4]];
    for (const [em, n, sub, X, Y, a] of M) tcard(X, Y, 440, 230, n, 50, P(lt, a, .35), { em, sub, glow: ST === STY.C ? C("acc") : undefined });
  },
  // 4 · CHART = CANDLES
  (t, lt) => {
    const dim = 1 - .75 * eo(P(lt, 3.7, .4)); x.save(); x.globalAlpha *= dim; chart(150, 700, 780, 380, P(lt, 0, 1.8), 0, true); x.restore();
    if (lt < 3.7) pill(540, 1140, "PRICE CHART 📊", 42, P(lt, .3, .35));
    const zp = P(lt, 2.0, .4); if (zp > 0 && lt < 3.9) { x.save(); x.globalAlpha *= eo(zp); x.strokeStyle = ACC(); x.lineWidth = 7; x.strokeRect(640, 720, 120, 260); x.restore(); sfxWord("CANDLE!", 830, 700, 52, zp, .1); }
    const g = P(lt, 3.9, .4), r = P(lt, 5.7, .4);
    candle(360, 720, 1110, 790, 1010, 150, UPC(), g); if (g > 0) { arrow(500, 1000, 500, 780, g, UPC(), 10); pill(360, 1150, "UPAR ⬆️", 40, g, { fill: UPC(), ink: ST.manga ? "#fff" : "#0B0806" }); }
    candle(730, 720, 1110, 800, 1030, 150, DNC(), r); if (r > 0) { arrow(870, 790, 870, 1010, r, DNC(), 10); pill(730, 1150, "NEECHE ⬇️", 40, r, { fill: DNC(), ink: "#fff" }); }
  },
  // 5 · SKILL, NOT GAMBLING
  (t, lt) => {
    person(540, GY, 58, 0, t, { arms: lt < 1.4 ? [.4, 2.9] : [.35, .35], open: lt < 1.4 || lt > 2.7 });
    if (lt < 1.4) emoji("❗", 590, 800, 120 * back(P(lt, .05, .3)));
    tcard(290, 860, 380, 230, "GAMBLING", 46, P(lt, 1.3, .35), { em: "🎲" }); cross(290, 860, 120, P(lt, 1.8, .35));
    tcard(790, 860, 380, 230, "SKILL", 56, P(lt, 2.7, .35), { em: "📚", glow: ACC() });
    if (lt > 2.8) emoji("✅", 920, 770, 70 * back(P(lt, 2.9, .3)));
    sfxWord("SKILL!", 790, 1100, 60, P(lt, 2.8, .3), -.08);
  },
  // 6 · LEARN FIRST, THEN MONEY
  (t, lt) => {
    tcard(290, 880, 380, 260, "1 · SEEKHO", 48, P(lt, .05, .3), { em: "📚" });
    arrow(500, 880, 580, 880, P(lt, .5, .3), ACC(), 12);
    tcard(790, 880, 380, 260, "2 · PAISA", 48, P(lt, .8, .3), { em: "💰" });
    person(540, GY + 10, 44, 3, t, { arms: [2.5, 2.5], open: true });
  },
  // 7 · END: SAVE + SEND TO ONE FRIEND
  (t, lt) => {
    const sp = P(lt, .05, .35); if (sp > 0) { const pulse = lt < 1.0 ? 1 + .06 * Math.sin(t * 10) : 1, tap = lt > .6; x.save(); x.translate(540, 790); x.scale(back(sp) * pulse, back(sp) * pulse);
      sh(rr(-230, -70, 460, 140, 70), tap ? ACC() : (ST.manga ? "#fff" : C("card")), { shade: false }); emoji("🔖", -190, 30, 80); T(tap ? "SAVED" : "SAVE", 50, 28, 66, tap ? (ST.manga ? "#fff" : "#0B0806") : CI(), { f: ST.HD, al: "center" }); x.restore(); }
    const hs = person(210, GY, 54, 0, t, { arms: [.4, lt > 1.0 ? 2.0 : .4], open: lt > 1.0 }); const f = P(lt, 2.0, .6); person(870, GY, 54, 2, t, { arms: f > .8 ? [2.6, 2.6] : [.4, .4], open: f > .8, flip: true });
    const pl = P(lt, 1.1, .9); if (pl > 0 && pl < 1) { const e = e3(pl), [hx, hy] = hs[1]; const X = lerp(hx, 830, e), Y = lerp(hy, 980, e) - Math.sin(e * Math.PI) * 160; emoji("📤", X - 40, Y + 30, 80); }
    if (f > .8) { x.save(); x.globalAlpha *= eo(P(lt, 2.4, .3)); emoji("🤝", 810, 900, 80); x.restore(); }
    pill(540, 950, "SEND TO 1 FRIEND", 44, P(lt, 1.2, .35), { fill: C("heart"), ink: "#fff" });
    for (let i = 0; i < 6; i++) { const q = lt - 2.3 - i * .3; if (q > 0 && q < 2) { const X = 300 + (i * 137) % 480, Y = 1150 - q * 150; heart(X, Y, 20, 1); } }
    sfxWord("SHARE!", 560, 1110, 56, P(lt, 1.3, .3), -.06);
  },
];
const LABEL = ["THE HOOK", "BUY LOW · SELL HIGH", "WHAT IS A SHARE", "4 MARKETS", "CANDLES", "SKILL, NOT LUCK", "THE ORDER", "YOUR MOVE"];
const SFXW = [];


// ---------------- titles (the user's on-screen cards) ----------------
function layout(text, maxSz, f, maxW = 940, maxL = 3) { let sz = maxSz, lines; const words = text.split(" ");
  for (; sz > 30; sz -= 3) { lines = [[]]; let lw = 0; for (const w of words) { const ww = tw(w, sz, f); const sp = tw(" ", sz, f); if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww + sp; } if (lines.length <= maxL) break; }
  return { sz, lines }; }
function drawWords(text, top, maxSz, t, a, b, colIdx, maxL = 3) {
  const f = ST.HD, { sz, lines } = layout(text, maxSz, f, ST.manga ? 880 : 940, maxL); let Y = top + sz * .82, i = 0;
  const out = e3(P(t, b - .15, .15));
  for (const ln of lines) { const parts = ln.map(w => ({ w, ww: tw(w, sz, f) })); const sp = tw(" ", sz, f); const total = parts.reduce((s, p) => s + p.ww, 0) + sp * (parts.length - 1); let X = (W - total) / 2;
    for (const { w, ww } of parts) { const p = P(t, a + i * .07, .3); if (p > 0) { const k = back(p); x.save(); x.globalAlpha *= (1 - out); x.translate(X + ww / 2, Y - sz * .35); x.scale(k, k); x.translate(-(X + ww / 2), -(Y - sz * .35));
        if (EMO.test(w)) { const segs = w.split(EMO).filter(Boolean); let X2 = X; for (const s2 of segs) { if (EMO.test(s2)) { emoji(s2, X2, Y - sz * .05, sz * .8); X2 += sz * .95; } else { ST.word(s2, X2, Y, sz, ST.titleCol(colIdx)); X2 += tw(s2, sz, f); } } }
        else ST.word(w, X, Y, sz, ST.titleCol(colIdx)); x.restore(); }
      X += ww + sp; i++; }
    Y += sz * 1.08; }
  return Y - sz * .82;
}
function titles(t, sec) {
  const parts = sec.title.split("|"), top = 425, end = parts.length > 1, budget = end ? 300 : 190, maxW = ST.manga ? 880 : 940;
  const base = parts.map((s, j) => end ? (j ? 70 : 124) : s.length > 22 ? 96 : s.length > 14 ? 108 : 128);
  let k = 1, meas; for (; k > .4; k -= .04) { meas = parts.map((s, j) => layout(s, base[j] * k, ST.HD, maxW, 3)); const hh = meas.reduce((a, m) => a + m.lines.length * m.sz * 1.08, 0) + (parts.length - 1) * 14; if (hh <= budget) break; }
  if (ST.manga) { const hgt = meas.reduce((a, m) => a + m.lines.length * m.sz * 1.08, 0) + (parts.length - 1) * 14;
    const p = P(t, sec.a, .25); x.save(); x.globalAlpha = eo(p) * (1 - e3(P(t, sec.b - .15, .15))); x.rotate(-.012); x.fillStyle = "#fff"; x.fillRect(70, top - 24, 940, hgt + 30); x.lineWidth = 6; x.strokeStyle = "#111"; x.strokeRect(70, top - 24, 940, hgt + 30); x.restore(); }
  let Y = top; parts.forEach((s, j) => { Y = drawWords(s, Y, meas[j].sz, t, sec.a + .05 + j * .3, sec.b, j === 0 && sec.i !== 4 ? 0 : 1, 3) + 14; });
}
// ---------------- chrome + captions ----------------
function chrome(t, sec) {
  const fg = C("fg"), dim = C("dim"), acc = ST.manga ? "#E3262E" : C("acc"); const ax = 106, ay = 276;
  sh(circ(ax, ay, 36), acc, { shade: false, lw: .6, mis: false, halo: false }); T("A", ax, ay + 15, 40, ST === STY.C || ST === STY.D || ST === STY.B ? "#0B0806" : "#fff", { f: ST.HD, al: "center" });
  T(HANDLE, ax + 54, ay - 2, 34, fg, { f: "Inter", w: 700 }); T(ST === STY.A ? "CH. " + (sec.i + 1) + " · " + LABEL[sec.i] : "Trading from zero", ax + 54, ay + 32, 24, dim, { f: ST === STY.A ? "SpecialElite" : "Inter" });
  const pr = t / TL.duration; for (let i = 0; i < 5; i++) { const cx = 878 + i * 30, h = [30, 42, 36, 52, 64][i], k = cl(pr * 5 - i);
    x.fillStyle = "rgba(128,128,128,.35)"; x.fillRect(cx - 8, 300 - h, 16, h); if (k > 0) { x.fillStyle = ST.manga ? "#E3262E" : ST.hose ? "#F1E6C8" : C("up"); x.fillRect(cx - 8, 300 - h * k, 16, h * k); } }
}
function captions(t) {
  const c = TL.captions.find(c => t >= c.s && t < c.e); if (!c) return; const f = ST.CAP; const toks = [];
  c.t.split(/(\*[^*]+\*)/).filter(Boolean).forEach(seg => { const em = seg.startsWith("*"); seg.replace(/\*/g, "").split(" ").filter(Boolean).forEach(w => toks.push({ w, em })); });
  let sz = ST === STY.C ? 48 : ST === STY.A || ST === STY.B ? 62 : 54, lines; const lay = () => { lines = [[]]; let lw = 0; for (const k of toks) { const ww = tw(k.w, sz, f); if (lw + ww > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(k); lw += ww + sz * .28; } };
  lay(); while (lines.length > 2 && sz > 36) { sz -= 4; lay(); }
  const n = toks.length, dur = Math.max(.3, (c.e - c.s) * .55); let i = 0;
  const acc = ST.manga ? "#E3262E" : ST.hose ? "#D23C2C" : C("acc");
  lines.forEach((ln, li) => { const Y = 1330 - (lines.length - 1 - li) * sz * 1.18; const total = ln.reduce((s, k) => s + tw(k.w, sz, f), 0) + sz * .28 * (ln.length - 1); let X = (W - total) / 2;
    for (const k of ln) { const p = eo(P(t, c.s + dur * i / n, .2)); const segs = k.w.split(EMO).filter(Boolean); let X2 = X;
      for (const s of segs) { if (EMO.test(s)) { x.save(); x.globalAlpha = p; emoji(s, X2, Y + (1 - p) * 20, sz * .9); x.restore(); X2 += sz * 1.05; }
        else { T(s, X2, Y + (1 - p) * 20, sz, k.em ? acc : (ST.manga ? "#fff" : C("fg")), { f, a: p, stroke: ST.manga ? "#000" : "rgba(0,0,0,.85)", sw: sz * .22 }); X2 += tw(s, sz, f); } }
      X += tw(k.w, sz, f) + sz * .28; i++; } });
}

// ---------------- transitions ----------------
function trans(t) {
  for (const s of TL.sections.slice(1)) { const d = t - s.a; if (Math.abs(d) > .22) continue; const k = 1 - Math.abs(d) / .22;
    if (ST.trans === "iris") { const r = d < 0 ? lerp(1100, 0, eo(1 - Math.abs(d) / .22)) : lerp(0, 1100, eo(d / .22)); x.save(); x.fillStyle = "#000"; x.beginPath(); x.rect(0, 0, W, H); x.moveTo(540 + Math.max(0, r), 930); x.arc(540, 930, Math.max(0, r), 0, Math.PI * 2, true); x.fill("evenodd"); x.restore(); }
    else if (ST.trans === "slab") { x.save(); x.fillStyle = "#0A0A0A"; x.globalAlpha = .95; const w = W * 1.6 * k; x.beginPath(); x.moveTo(-200, H); x.lineTo(-200 + w, H); x.lineTo(-200 + w + 600, 0); x.lineTo(-200, 0); x.fill(); x.restore(); }
    else if (ST.trans === "atom") { x.save(); x.globalAlpha = k * .9; x.fillStyle = "#E8B23A"; x.fill(burstP(540, 930, 1400 * k, 500 * k, 8, d * 3)); x.restore(); }
    else if (ST.trans === "glitch") { const r = rng(Math.floor(t * 60)); x.save(); for (let i = 0; i < 10; i++) { const y = r() * H, h = 10 + r() * 60; x.globalAlpha = .5 * k; x.fillStyle = r() < .5 ? "#22E6FF" : "#FF3DD8"; x.fillRect(0, y, W, h); } x.restore(); }
    else if (ST.trans === "speed") { speedLines(540, 930, k, "#FFFFFF", 70, 120); x.save(); x.globalAlpha = k * .35; x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); x.restore(); }
    else if (ST.trans === "panel") { x.save(); x.fillStyle = "#000"; const w = W * eo(k); x.fillRect(d < 0 ? W - w : 0, 600, w, 660); x.restore(); } }
}

// ---------------- frame ----------------
let STY;
export function init(ctx, v, tl) {
  x = ctx; V = v; TL = tl; TL.sections.forEach((s, i) => s.i = i); STY = makeStyles(); ST = STY[V];
  TONE.A = mkTone("rgba(10,10,10,.55)", null, 9, 2.6); TONE.F = mkTone("#111", null, 8, 2.1); TONE.F2 = mkTone("#111", "#fff", 10, 2.4); TONE.F3 = mkHatch("#111", 12, 3);
  HT = document.createElement("canvas"); HT.width = W; HT.height = H; const g = HT.getContext("2d"); g.fillStyle = "rgba(237,227,200,.05)";
  for (let y = 0; y < H; y += 18) for (let X = (y / 18) % 2 ? 9 : 0; X < W; X += 18) { g.beginPath(); g.arc(X, y, 2.6, 0, 7); g.fill(); }
  for (let k = 0; k < 3; k++) { const c = document.createElement("canvas"); c.width = 360; c.height = 640; const gg = c.getContext("2d"), im = gg.createImageData(360, 640), r = rng(k * 17 + 3);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = v; im.data[i + 1] = v * .95; im.data[i + 2] = v * .85; im.data[i + 3] = 255; } gg.putImageData(im, 0, 0); NZ.push(c); }
}
export function frame(f) {
  FR = f; const t = f / TL.fps; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
  const sec = TL.sections.find(s => t >= s.a && t < s.b) || TL.sections[TL.sections.length - 1]; const lt = t - sec.a;
  if (ST.hose) { const r = rng(f * 7 + 3); x.translate((r() - .5) * 3, (r() - .5) * 4); }
  ST.bg(t);
  if (ST.manga) { // the stage is a white manga panel on the black page, with screentone + speed lines
    x.save(); const pr = new Path2D(); pr.rect(50, 640, 980, 625); x.fillStyle = "#fff"; x.fill(pr); x.clip(pr); speedLines(540, 930, lt < .6 ? 1 - lt / .6 : .18, "rgba(0,0,0,.6)", 60, 330);
    x.fillStyle = TONE.F; x.globalAlpha = .55; x.fillRect(50, 1150, 980, 115); x.globalAlpha = 1;
    x.restore(); x.save(); x.beginPath(); x.rect(50, 640, 980, 625); x.clip(); SC[sec.i](t, lt); x.restore(); x.lineWidth = 7; x.strokeStyle = "#fff"; x.strokeRect(50, 640, 980, 625);
    x.save(); x.lineWidth = 3; x.strokeStyle = "#111"; x.strokeRect(56, 646, 968, 613); x.restore();
  } else SC[sec.i](t, lt);
  titles(t, sec); chrome(t, sec); captions(t);
  T("Education only · Not financial advice", W / 2, 1448, 24, ST.manga ? "#8a8a8a" : C("dim"), { f: "Inter", al: "center", a: .8 });
  trans(t); ST.over(t);
  if (ST.hose) { // iris in at the start and iris out at the end
    const r = t < .5 ? eo(t / .5) * 1200 : t > TL.duration - .6 ? (1 - eo((t - TL.duration + .6) / .5)) * 1200 : 2000; if (r < 1500) { x.save(); x.fillStyle = "#000"; x.beginPath(); x.rect(-10, -10, W + 20, H + 20); x.moveTo(540 + Math.max(0, r), 930); x.arc(540, 930, Math.max(0, r), 0, Math.PI * 2, true); x.fill("evenodd"); x.restore(); } }
}
