// Reel 25 (@arshad_76__) "the trader group is opening". Two looks of one choreography:
// A = doodle character on crumpled grid paper, B = bright cartoon mascot on colour-changing sunbursts.
const W = 1080, H = 1920, HANDLE = "@arshad_76__";
let x, V, TL, PAPER = null;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const P = (t, a, d = .35) => cl((t - a) / d);
const eo = p => (p = cl(p), p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
const e3 = p => (p = cl(p), 1 - Math.pow(1 - p, 3));
const back = p => { p = cl(p); const c = 2.2; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const EMO = /(\p{Extended_Pictographic}️?)/u;
const circ = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, 0, Math.PI * 2); return p; };
const ell = (cx, cy, rx, ry) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); return p; };
const rr = (X, Y, w, h, r) => { const p = new Path2D(); p.roundRect(X, Y, w, h, r); return p; };
const poly = pts => { const p = new Path2D(); pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b)); p.closePath(); return p; };
function burstP(cx, cy, r1, r2, n = 12, rot = 0) { const pts = []; for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, r = i % 2 ? r2 : r1; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return poly(pts); }
function heartP(cx, cy, s) { const p = new Path2D(); p.moveTo(cx, cy + s * .9); p.bezierCurveTo(cx - s * 1.5, cy - s * .05, cx - s * .75, cy - s * 1.05, cx, cy - s * .45);
  p.bezierCurveTo(cx + s * .75, cy - s * 1.05, cx + s * 1.5, cy - s * .05, cx, cy + s * .9); p.closePath(); return p; }

function T(s, X, Y, sz, col, o = {}) {
  x.save(); x.font = `${o.w || 400} ${sz}px ${o.f || "Inter"}, 'Noto Color Emoji'`; x.textAlign = o.al || "left"; x.textBaseline = "alphabetic";
  x.globalAlpha *= (o.a ?? 1); x.letterSpacing = ((o.ls || 0) * sz).toFixed(1) + "px";
  if (o.shadow) { x.save(); x.fillStyle = o.shadow; if (o.stroke) { x.lineJoin = "round"; x.lineWidth = o.sw; x.strokeStyle = o.shadow; x.strokeText(s, X + (o.sx ?? 0), Y + (o.sy ?? sz * .07)); } x.fillText(s, X + (o.sx ?? 0), Y + (o.sy ?? sz * .07)); x.restore(); }
  if (o.stroke) { x.lineJoin = "round"; x.lineWidth = o.sw; x.strokeStyle = o.stroke; x.strokeText(s, X, Y); }
  x.fillStyle = col; x.fillText(s, X, Y); x.restore();
}
function tw(s, sz, f = "Inter", w = 400, ls = 0) { x.save(); x.font = `${w} ${sz}px ${f}, 'Noto Color Emoji'`; x.letterSpacing = (ls * sz).toFixed(1) + "px"; const m = x.measureText(s).width; x.restore(); return m; }
function emoji(e, X, Y, sz) { x.save(); x.font = `${sz}px 'Noto Color Emoji'`; x.textBaseline = "alphabetic"; x.textAlign = "left"; x.fillText(e, X, Y); x.restore(); }
function pop(cx, cy, p, fn, rot = 0) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k); x.translate(-cx, -cy); fn(); x.restore(); }

// ---------------- look ----------------
const INK = () => V === "A" ? "#171717" : "#1D2150";
const LW = () => V === "A" ? 5 : 6;
function shape(p, fill, o = {}) { // fill + ink outline (+ B drop shadow)
  if (V === "B" && o.shadow !== false) { x.save(); x.translate(0, o.sd ?? 9); x.fillStyle = "rgba(20,10,60,.22)"; x.fill(p); x.restore(); }
  x.fillStyle = fill; x.fill(p); if (o.lw !== 0) { x.lineWidth = o.lw || LW(); x.lineJoin = "round"; x.strokeStyle = o.ink || INK(); x.stroke(p); }
}
const BGB = [["#F2542D", "#F7713F"], ["#6A3DE8", "#7D55F2"], ["#3D4A9A", "#4A58AE"], ["#E0338A", "#EC4F9E"], ["#1C8FE3", "#36A6F2"], ["#1FA866", "#2CBF7B"],
  ["#E23B3B", "#EF5555"], ["#7A3FE0", "#8E58EE"], ["#1A9BE0", "#36B0F2"], ["#F59E0B", "#F9B637"], ["#14A37F", "#24BA94"], ["#E8436A", "#F25E84"]];
function sunburst(ci, rot, a = 1, rad = 3000) {
  const [c1, c2] = BGB[ci % BGB.length]; x.save(); x.globalAlpha = a; x.beginPath(); x.arc(540, 930, rad, 0, Math.PI * 2); x.clip();
  x.fillStyle = c1; x.fillRect(0, 0, W, H); x.fillStyle = c2; const n = 18;
  for (let i = 0; i < n; i++) { const a0 = rot + i * 2 * Math.PI / n, a1 = a0 + Math.PI / n; x.beginPath(); x.moveTo(540, 930); x.arc(540, 930, 2400, a0, a1); x.closePath(); x.fill(); }
  const g = x.createRadialGradient(540, 930, 40, 540, 930, 900); g.addColorStop(0, "rgba(255,255,255,.35)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(ci * 31 + 7); x.fillStyle = "rgba(255,255,255,.22)"; for (let i = 0; i < 26; i++) { const px = r() * W, py = (r() * H - rot * 300 * (0.3 + r())) % H; x.beginPath(); x.arc(px, py < 0 ? py + H : py, 4 + r() * 9, 0, 7); x.fill(); }
  x.restore();
}
function makePaper() {
  const c = document.createElement("canvas"); c.width = W + 80; c.height = H + 80; const g = c.getContext("2d"), r = rng(25);
  g.fillStyle = "#ECE9E2"; g.fillRect(0, 0, c.width, c.height);
  const f = document.createElement("canvas"); f.width = c.width; f.height = c.height; const h = f.getContext("2d");
  for (let i = 0; i < 260; i++) { const cx = r() * c.width, cy = r() * c.height, s = 120 + r() * 380; const a = r() * 7;
    h.fillStyle = r() < .5 ? `rgba(70,60,50,${.035 + r() * .05})` : `rgba(255,255,255,${.12 + r() * .2})`;
    h.beginPath(); h.moveTo(cx, cy); h.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); h.lineTo(cx + Math.cos(a + .5 + r()) * s, cy + Math.sin(a + .5 + r()) * s); h.closePath(); h.fill(); }
  g.filter = "blur(3px)"; g.drawImage(f, 0, 0); g.filter = "none";
  for (let i = 0; i < 70; i++) { let px = r() * c.width, py = r() * c.height; const a = r() * 7; g.beginPath(); g.moveTo(px, py);
    for (let k = 0; k < 4; k++) { px += Math.cos(a + (r() - .5)) * 90; py += Math.sin(a + (r() - .5)) * 90; g.lineTo(px, py); }
    g.strokeStyle = "rgba(80,70,60,.10)"; g.lineWidth = 2; g.stroke(); g.save(); g.translate(2, 2); g.strokeStyle = "rgba(255,255,255,.45)"; g.stroke(); g.restore(); }
  g.strokeStyle = "rgba(95,95,115,.17)"; g.lineWidth = 1.6; for (let X = 0; X < c.width; X += 36) { g.beginPath(); g.moveTo(X, 0); g.lineTo(X, c.height); g.stroke(); }
  for (let Y = 0; Y < c.height; Y += 36) { g.beginPath(); g.moveTo(0, Y); g.lineTo(c.width, Y); g.stroke(); }
  const v = g.createRadialGradient(c.width / 2, c.height / 2, 500, c.width / 2, c.height / 2, 1300); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(60,45,30,.22)"); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height);
  return c;
}

// ---------------- character ----------------
const POSE = {
  idle: { R: [[.22, .55], [.3, 1.05]], L: [[.22, .55], [.3, 1.05]] },
  shrug: { R: [[.62, .42], [1.0, .12]], L: [[.62, .42], [1.0, .12]] },
  cheer: { R: [[.45, -.55], [.62, -1.18]], L: [[.45, -.55], [.62, -1.18]] },
  hold: { R: [[.66, -.42], [.46, -1.12]], L: [[.66, -.42], [.46, -1.12]] },
  point: { R: [[.62, .18], [1.08, -.18]], L: [[.22, .55], [.3, 1.05]], fin: "R" },
  pointL: { L: [[.62, .18], [1.08, -.18]], R: [[.22, .55], [.3, 1.05]], fin: "L" },
  cool: { R: [[.48, .58], [-.5, .42]], L: [[.48, .7], [-.56, .55]] },
  shh: { R: [[.5, .55], [-.4, -.52]], L: [[.22, .55], [.3, 1.05]], fin: "Rup" },
  up: { R: [[.55, -.15], [.6, -.82]], L: [[.22, .55], [.3, 1.05]], fin: "Rup" },
  send: { R: [[.6, -.2], [1.05, -.7]], L: [[.22, .55], [.3, 1.05]] },
  sad: { R: [[.12, .6], [.16, 1.1]], L: [[.12, .6], [.16, 1.1]] },
  type: { R: [[.42, .55], [.12, .62]], L: [[.42, .55], [.12, .62]] },
};
function poseAt(list, t) { // list: [[time, pose, face], ...] -> {from, to, k, face}
  let i = 0; while (i + 1 < list.length && t >= list[i + 1][0]) i++;
  const cur = list[i], prev = list[Math.max(0, i - 1)]; return { from: i ? prev[1] : cur[1], pose: cur[1], k: i ? e3((t - cur[0]) / .22) : 1, face: cur[2] || "smile" };
}
function guy(cx, gy, s, st, t, o = {}) {
  const ink = o.ink || INK(), ol = Math.max(4, s * (V === "A" ? .045 : .05)), bob = Math.sin(t * 5.2 + (o.ph || 0)) * .025 * s;
  const sq = st.k < 1 ? 1 + .07 * Math.sin(Math.PI * st.k) : 1;
  x.save(); x.translate(cx, gy); if (o.flip) x.scale(-1, 1); x.scale(1 / sq, sq);
  if (V === "A") { const r = rng(Math.floor(t * 12) + (o.ph || 0) * 99); x.translate((r() - .5) * 2.4, (r() - .5) * 2.4); }
  const body = V === "A" ? "#FFFFFF" : (o.hood || "#2A3270"), skin = V === "A" ? "#FFFFFF" : (o.skin || "#FFD6B0"), shade = "#D3E5F6";
  const S = (p, f) => { x.fillStyle = f; x.fill(p); x.lineWidth = ol; x.lineJoin = "round"; x.strokeStyle = ink; x.stroke(p); };
  const shadeIn = (p, dx, dy) => { if (V !== "A") return; x.save(); x.clip(p); const q = new Path2D(); q.rect(-3 * s, -4 * s, 6 * s, 5 * s); q.addPath(p, new DOMMatrix().translate(-dx, -dy)); x.fillStyle = shade; x.fill(q, "evenodd"); x.restore(); x.lineWidth = ol; x.strokeStyle = ink; x.stroke(p); };
  // ground shadow
  x.fillStyle = V === "A" ? "rgba(60,50,40,.14)" : "rgba(20,10,60,.22)"; x.beginPath(); x.ellipse(0, 0, .75 * s, .12 * s, 0, 0, 7); x.fill();
  // feet
  for (const sd of [-1, 1]) S(ell(sd * .28 * s, -.07 * s, .27 * s, .12 * s), V === "A" ? "#fff" : "#1B1F3B");
  // torso
  let tor;
  if (V === "A") { tor = ell(0, -.95 * s + bob * .5, .62 * s, .84 * s); S(tor, body); shadeIn(tor, .16 * s, .05 * s); }
  else { tor = rr(-.62 * s, -1.78 * s + bob * .5, 1.24 * s, 1.68 * s, .46 * s); S(tor, body);
    x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = ol * .6; x.lineCap = "round"; for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(sd * .14 * s, -1.62 * s + bob * .5); x.lineTo(sd * .17 * s, -1.3 * s + bob * .5); x.stroke(); }
    const cy0 = -.78 * s + bob * .5; [[-.18, .1, .24, "#22C55E"], [0, -.02, .3, "#EF4444"], [.18, -.12, .34, "#22C55E"]].forEach(([dx, dy, h, c]) => { x.fillStyle = c; x.fillRect(dx * s - .05 * s, cy0 + dy * s - h * s / 2, .1 * s, h * s); x.fillRect(dx * s - .012 * s, cy0 + dy * s - h * s / 2 - .06 * s, .024 * s, h * s + .12 * s); }); }
  // head
  const hy = -2.3 * s + bob * 1.2, r = (V === "A" ? .72 : .7) * s;
  if (V === "B") for (const sd of [-1, 1]) S(circ(sd * .97 * r, hy + .08 * r, .18 * r), skin);
  const hp = circ(0, hy, r); S(hp, skin); shadeIn(hp, .18 * s, .06 * s);
  face(st.face, hy, r, ol, ink, t, o);
  if (V === "B") cap(hy, r, ol, ink, o.cap || "#1FA35B");
  // arms
  const A = POSE[st.from] || POSE.idle, B = POSE[st.pose] || POSE.idle, k = st.k;
  for (const sd of [-1, 1]) {
    const key = sd > 0 ? "R" : "L", a = A[key], b = B[key]; const el = [lerp(a[0][0], b[0][0], k), lerp(a[0][1], b[0][1], k)], hd = [lerp(a[1][0], b[1][0], k), lerp(a[1][1], b[1][1], k)];
    const sx = sd * .46 * s, sy = -1.5 * s + bob * .6, ex = sx + sd * el[0] * s, ey = sy + el[1] * s, hx = sx + sd * hd[0] * s, hy2 = sy + hd[1] * s, aw = .24 * s;
    x.lineCap = "round"; x.lineJoin = "round"; x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(ex, ey, hx, hy2);
    x.strokeStyle = ink; x.lineWidth = aw + ol * 2; x.stroke(); x.strokeStyle = body; x.lineWidth = aw; x.stroke();
    const fin = B.fin && k > .5 ? B.fin : null;
    if (fin === key || fin === key + "up") { const up = fin.endsWith("up"); let dx = hx - ex, dy = hy2 - ey; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m; if (up) { dx = 0; dy = -1; }
      const fl = .3 * s; x.beginPath(); x.moveTo(hx, hy2); x.lineTo(hx + dx * fl, hy2 + dy * fl); x.strokeStyle = ink; x.lineWidth = .1 * s + ol * 2; x.stroke(); x.strokeStyle = skin; x.lineWidth = .1 * s; x.stroke(); }
    S(circ(hx, hy2, .16 * s), skin);
  }
  x.restore();
}
function cap(hy, r, ol, ink, col) {
  const p = new Path2D(); p.arc(0, hy, r * 1.04, Math.PI * 1.06, Math.PI * 1.94); p.quadraticCurveTo(0, hy - r * .12, -r * 1.0, hy - r * .2); p.closePath();
  x.fillStyle = col; x.fill(p); x.lineWidth = ol; x.strokeStyle = ink; x.stroke(p);
  const b = ell(0, hy - r * .26, r * .98, r * .17); x.fillStyle = "#15834A"; x.fill(b); x.stroke(b);
  const bd = circ(0, hy - r * .66, r * .2); x.fillStyle = "#fff"; x.fill(bd); x.lineWidth = ol * .7; x.stroke(bd);
  x.fillStyle = "#1FA35B"; x.fill(poly([[0, hy - r * .8], [r * .12, hy - r * .64], [r * .045, hy - r * .64], [r * .045, hy - r * .53], [-r * .045, hy - r * .53], [-r * .045, hy - r * .64], [-r * .12, hy - r * .64]]));
}
function face(kind, hy, r, ol, ink, t, o) {
  const blink = (t + (o.ph || 0)) % 2.9 < .12 && ["smile", "grin", "shock", "sad"].includes(kind);
  const ey = hy - .02 * r, ex = .32 * r, lk = (o.look || 0) * .08 * r;
  const eye = (sd, closed) => { const X = sd * ex + lk;
    if (closed) { x.beginPath(); x.moveTo(X - .13 * r, ey); x.quadraticCurveTo(X, ey - .12 * r, X + .13 * r, ey); x.strokeStyle = ink; x.lineWidth = ol; x.lineCap = "round"; x.stroke(); return; }
    if (V === "A") { x.fillStyle = ink; x.beginPath(); x.ellipse(X, ey, .085 * r, .1 * r, 0, 0, 7); x.fill(); }
    else { x.fillStyle = "#fff"; x.beginPath(); x.ellipse(X, ey, .17 * r, .22 * r, 0, 0, 7); x.fill(); x.lineWidth = ol * .7; x.strokeStyle = ink; x.stroke();
      x.fillStyle = ink; x.beginPath(); x.arc(X + lk * .6, ey + .03 * r, .1 * r, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(X + lk * .6 + .04 * r, ey - .02 * r, .035 * r, 0, 7); x.fill(); } };
  if (V === "B") { x.fillStyle = "rgba(255,105,120,.45)"; for (const sd of [-1, 1]) { x.beginPath(); x.ellipse(sd * .5 * r, hy + .3 * r, .14 * r, .08 * r, 0, 0, 7); x.fill(); } }
  const my = hy + .36 * r; x.lineCap = "round"; x.strokeStyle = ink; x.lineWidth = ol;
  const mouthIn = V === "A" ? ink : "#7A1F2B";
  if (kind === "cool") {
    for (const sd of [-1, 1]) { x.fillStyle = "#111"; x.beginPath(); x.roundRect(sd * .34 * r - .27 * r, ey - .17 * r, .54 * r, .32 * r, .1 * r); x.fill(); x.fillStyle = "rgba(255,255,255,.75)"; x.fillRect(sd * .34 * r - .16 * r, ey - .1 * r, .1 * r, .05 * r); }
    x.beginPath(); x.moveTo(-.1 * r, ey - .06 * r); x.lineTo(.1 * r, ey - .06 * r); x.stroke(); x.beginPath(); x.moveTo(-.6 * r, ey - .1 * r); x.lineTo(-.85 * r, ey - .2 * r); x.moveTo(.6 * r, ey - .1 * r); x.lineTo(.85 * r, ey - .2 * r); x.stroke();
    x.beginPath(); x.moveTo(-.15 * r, my + .02 * r); x.quadraticCurveTo(.12 * r, my + .12 * r, .32 * r, my - .06 * r); x.stroke(); return; }
  if (kind === "wink") { eye(-1, true); eye(1, false); x.beginPath(); x.moveTo(.18 * r, ey - .24 * r); x.lineTo(.46 * r, ey - .3 * r); x.stroke();
    x.beginPath(); x.moveTo(-.25 * r, my); x.quadraticCurveTo(.1 * r, my + .2 * r, .38 * r, my - .06 * r); x.stroke(); return; }
  eye(-1, blink); eye(1, blink);
  if (kind === "sad") { for (const sd of [-1, 1]) { x.beginPath(); x.moveTo(sd * .14 * r, ey - .3 * r); x.lineTo(sd * .46 * r, ey - .2 * r); x.stroke(); } x.beginPath(); x.arc(0, my + .2 * r, .2 * r, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
    x.fillStyle = "#7CC4F5"; x.beginPath(); x.moveTo(.72 * r, hy - .35 * r); x.quadraticCurveTo(.86 * r, hy - .12 * r, .72 * r, hy - .06 * r); x.quadraticCurveTo(.6 * r, hy - .12 * r, .72 * r, hy - .35 * r); x.fill(); return; }
  if (kind === "shock") { x.fillStyle = mouthIn; x.beginPath(); x.ellipse(0, my + .05 * r, .13 * r, .17 * r, 0, 0, 7); x.fill(); x.stroke(); return; }
  if (kind === "shh") { x.beginPath(); x.ellipse(-.05 * r, my, .07 * r, .06 * r, 0, 0, 7); x.stroke(); return; }
  if (kind === "grin") { const p = new Path2D(); p.moveTo(-.46 * r, my - .1 * r); p.quadraticCurveTo(0, my + .62 * r, .46 * r, my - .1 * r); p.closePath();
    x.fillStyle = mouthIn; x.fill(p); x.save(); x.clip(p); x.fillStyle = "#fff"; x.fillRect(-.5 * r, my - .14 * r, r, .14 * r); if (V === "B") { x.fillStyle = "#F37C8C"; x.beginPath(); x.ellipse(0, my + .3 * r, .2 * r, .12 * r, 0, 0, 7); x.fill(); } x.restore(); x.stroke(p); return; }
  x.beginPath(); x.arc(0, my - .12 * r, .34 * r, Math.PI * .18, Math.PI * .82); x.stroke(); // smile
}
// small avatar heads (seats, traders)
const SKIN = ["#FFD6B0", "#E8B48A", "#C98B5E", "#F5C9A0", "#A86F48"], HAIR = ["#2B1B12", "#4A2E1A", "#111", "#6B3B1F", "#222"], BGC = ["#FDE68A", "#BFDBFE", "#C7F9CC", "#FBCFE8", "#DDD6FE"];
function mini(cx, cy, r, i, kind = "smile") {
  const ink = INK(), ol = Math.max(3, r * .09);
  if (V === "A") { shape(circ(cx, cy, r), "#fff", { lw: ol }); x.fillStyle = ink; for (const sd of [-1, 1]) { x.beginPath(); x.arc(cx + sd * .3 * r, cy - .05 * r, .09 * r, 0, 7); x.fill(); }
    x.beginPath(); x.lineWidth = ol; x.strokeStyle = ink; x.lineCap = "round"; if (kind === "q") { T("?", cx, cy + .35 * r, r * 1.1, ink, { f: "Luckiest", al: "center" }); return; } x.arc(cx, cy + .05 * r, .4 * r, Math.PI * .2, Math.PI * .8); x.stroke(); return; }
  shape(circ(cx, cy, r), kind === "q" ? "#CBD5E1" : BGC[i % 5], { lw: ol, sd: 5 }); if (kind === "q") { T("?", cx, cy + .38 * r, r * 1.1, "#64748B", { f: "Luckiest", al: "center" }); return; }
  x.save(); x.clip(circ(cx, cy, r)); x.fillStyle = SKIN[i % 5]; x.beginPath(); x.arc(cx, cy + .15 * r, .55 * r, 0, 7); x.fill(); x.fillStyle = HAIR[i % 5]; x.beginPath(); x.ellipse(cx, cy - .3 * r, .6 * r, .32 * r, 0, Math.PI, 0); x.fill();
  x.fillStyle = "#2A3270"; x.beginPath(); x.ellipse(cx, cy + 1.05 * r, .75 * r, .45 * r, 0, 0, 7); x.fill(); x.restore();
  x.fillStyle = INK(); for (const sd of [-1, 1]) { x.beginPath(); x.arc(cx + sd * .2 * r, cy + .1 * r, .07 * r, 0, 7); x.fill(); }
  x.lineWidth = ol * .7; x.strokeStyle = INK(); x.beginPath(); x.arc(cx, cy + .2 * r, .2 * r, Math.PI * .2, Math.PI * .8); x.stroke();
  x.lineWidth = ol; x.stroke(circ(cx, cy, r));
}
function badge(cx, cy, r, ok, p) { pop(cx, cy, p, () => { shape(circ(cx, cy, r), ok ? "#22C55E" : "#EF4444", { lw: Math.max(3, r * .14), sd: 4 }); x.strokeStyle = "#fff"; x.lineWidth = r * .28; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath();
  if (ok) { x.moveTo(cx - .45 * r, cy + .02 * r); x.lineTo(cx - .1 * r, cy + .36 * r); x.lineTo(cx + .48 * r, cy - .32 * r); } else { x.moveTo(cx - .38 * r, cy - .38 * r); x.lineTo(cx + .38 * r, cy + .38 * r); x.moveTo(cx + .38 * r, cy - .38 * r); x.lineTo(cx - .38 * r, cy + .38 * r); } x.stroke(); }); }
function bigX(cx, cy, s, p) { if (p <= 0) return; const k = eo(p); x.save(); x.lineCap = "round"; const draw = (w, c) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(cx - s, cy - s); x.lineTo(cx - s + 2 * s * cl(k * 2), cy - s + 2 * s * cl(k * 2)); x.stroke();
  if (k > .5) { x.beginPath(); x.moveTo(cx + s, cy - s); x.lineTo(cx + s - 2 * s * cl(k * 2 - 1), cy - s + 2 * s * cl(k * 2 - 1)); x.stroke(); } }; draw(s * .34, INK()); draw(s * .22, "#E5322D"); x.restore(); }
function card(X, Y, w, h, o = {}) {
  const p = rr(X, Y, w, h, o.r ?? 30); shape(p, o.fill || "#fff", { sd: 12 });
  if (o.head) { const hh = o.hh || 74; x.save(); x.clip(p); x.fillStyle = o.headCol || (V === "A" ? "#F3F1EC" : "#7C4DFF"); x.fillRect(X, Y, w, hh); x.restore();
    x.lineWidth = LW(); x.strokeStyle = INK(); x.beginPath(); x.moveTo(X, Y + hh); x.lineTo(X + w, Y + hh); x.stroke(); x.stroke(p);
    T(o.head, X + w / 2, Y + hh * .68, o.hsz || 38, V === "A" ? INK() : "#fff", { f: V === "A" ? "Inter" : "Luckiest", w: 700, al: "center" }); }
}
function phone(X, Y, w, h) { shape(rr(X, Y, w, h, 46), "#17171B", { sd: 12 }); x.fillStyle = "#fff"; x.fill(rr(X + 16, Y + 16, w - 32, h - 32, 34)); x.fillStyle = "#17171B"; x.fill(rr(X + w / 2 - 60, Y + 24, 120, 24, 12)); }
function pill(s, cx, cy, sz, p, o = {}) { pop(cx, cy, p, () => { const w = tw(s, sz, o.f || "Luckiest") + sz * 1.2, h = sz * 1.65; shape(rr(cx - w / 2, cy - h / 2, w, h, h / 2), o.fill || "#FFD60A", { sd: 7 });
  T(s, cx, cy + sz * .36, sz, o.ink || INK(), { f: o.f || "Luckiest", al: "center" }); }, o.rot || 0); }
function bubble(s, X, Y, sz, p, o = {}) { pop(X + 30, Y + sz, p, () => { const w = tw(s, sz, "Inter", 700) + sz * 1.3, h = sz * 2; const q = rr(X, Y, w, h, h * .4);
  if (o.right) q.moveTo(X + w - 60, Y + h - 2), q.lineTo(X + w - 22, Y + h + 26), q.lineTo(X + w - 30, Y + h - 2); else q.moveTo(X + 30, Y + h - 2), q.lineTo(X + 22, Y + h + 26), q.lineTo(X + 62, Y + h - 2);
  shape(q, o.fill || "#fff", { sd: 6, lw: 4 }); T(s, X + sz * .65, Y + h * .66, sz, "#111", { f: "Inter", w: 700 }); }); }
function stamp(s, cx, cy, sz, p, rot = -.16) { if (p <= 0) return; const k = p < 1 ? lerp(2.2, 1, eo(p)) : 1; x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k); x.globalAlpha = cl(p * 3);
  const w = tw(s, sz, "Luckiest") + sz * .9, h = sz * 1.5; x.lineWidth = sz * .12; x.strokeStyle = "#E11D2E"; x.fillStyle = "rgba(255,255,255,.85)"; x.fill(rr(-w / 2, -h / 2, w, h, sz * .2)); x.stroke(rr(-w / 2, -h / 2, w, h, sz * .2));
  x.lineWidth = sz * .05; x.stroke(rr(-w / 2 + sz * .14, -h / 2 + sz * .14, w - sz * .28, h - sz * .28, sz * .14)); T(s, 0, sz * .37, sz, "#E11D2E", { f: "Luckiest", al: "center" }); x.restore(); }
function plane(cx, cy, s, rot) { x.save(); x.translate(cx, cy); x.rotate(rot); const p = poly([[-s, -s * .1], [s, -s * .55], [-s * .1, s * .6], [-s * .3, s * .05]]); shape(p, "#fff", { lw: 4, sd: 5 });
  x.beginPath(); x.moveTo(-s * .3, s * .05); x.lineTo(s, -s * .55); x.lineWidth = 3; x.strokeStyle = INK(); x.stroke(); x.restore(); }
function confetti(t, t0, cx, cy, n = 40, spread = 520) { const k = t - t0; if (k < 0 || k > 2.2) return; const r = rng(Math.round(t0 * 100)); const cols = ["#FFD60A", "#22C55E", "#EF4444", "#3B82F6", "#EC4899", "#fff"];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - .5) * 2.4, v = spread * (.5 + r() * .8); const px = cx + Math.cos(a) * v * eo(k / .8), py = cy + Math.sin(a) * v * eo(k / .8) + 260 * k * k; x.save(); x.translate(px, py); x.rotate(k * 8 * (r() - .5)); x.globalAlpha = cl(2.2 - k);
    x.fillStyle = cols[i % 6]; if (V === "A") { x.strokeStyle = INK(); x.lineWidth = 3; x.beginPath(); x.rect(-9, -5, 18, 10); x.fill(); x.stroke(); } else x.fillRect(-10, -6, 20, 12); x.restore(); } }
function sparkle(cx, cy, s, p) { if (p <= 0) return; x.save(); x.translate(cx, cy); x.scale(back(p), back(p)); x.fillStyle = V === "A" ? "#fff" : "#FFF7AE"; x.strokeStyle = INK(); x.lineWidth = 4;
  x.beginPath(); x.moveTo(0, -s); x.quadraticCurveTo(0, 0, s * .3, 0); x.quadraticCurveTo(0, 0, 0, s); x.quadraticCurveTo(0, 0, -s * .3, 0); x.quadraticCurveTo(0, 0, 0, -s); x.fill(); x.stroke(); x.restore(); }
const CAND = [[50, 46, 52, 44], [46, 42, 48, 40], [42, 38, 44, 36], [38, 35, 40, 33], [35, 37, 38, 33], [37, 41, 42, 36], [41, 40, 43, 38], [40, 45, 46, 39], [45, 49, 50, 44], [49, 47, 51, 46], [47, 53, 54, 46], [53, 58, 59, 52]];
function chart(X, Y, w, h, p, lp) { const lo = 30, hi = 62, yv = v => Y + h - (v - lo) / (hi - lo) * h, cw = w / (CAND.length + 3);
  CAND.forEach(([o, c, hi2, lo2], i) => { const q = P(p * CAND.length, i, 1); if (q <= 0) return; const cx = X + cw * (i + .8), up = c >= o, col = up ? "#16A34A" : "#DC2626";
    x.strokeStyle = V === "A" ? INK() : col; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, yv(hi2)); x.lineTo(cx, yv(lo2)); x.stroke();
    const y0 = yv(Math.max(o, c)), hh = Math.max(4, Math.abs(yv(o) - yv(c))) * eo(q); x.fillStyle = col; x.fillRect(cx - cw * .32, y0, cw * .64, hh); if (V === "A") { x.lineWidth = 3; x.strokeRect(cx - cw * .32, y0, cw * .64, hh); } });
  [["ENTRY", 41, "#2563EB"], ["SL", 34.5, "#DC2626"], ["TARGET", 57.5, "#16A34A"]].forEach(([lab, v, col], i) => { const q = P(lp, i * .25, .4); if (q <= 0) return; const yy = yv(v);
    x.save(); x.setLineDash([14, 10]); x.strokeStyle = col; x.lineWidth = 4; x.beginPath(); x.moveTo(X, yy); x.lineTo(X + w * eo(q), yy); x.stroke(); x.restore();
    const bw = tw(lab, 26, "Inter", 700) + 22; x.fillStyle = col; x.globalAlpha = eo(q); x.fill(rr(X + w - bw, yy - 18, bw, 36, 10)); x.globalAlpha = 1; T(lab, X + w - bw / 2, yy + 9, 26, "#fff", { f: "Inter", w: 700, al: "center", a: eo(q) }); }); }

// ---------------- scenes ----------------
const GY = 1205;
function bulb(cx, cy, s, p) { pop(cx, cy, p, () => { x.save(); x.strokeStyle = "#F59E0B"; x.lineWidth = s * .09; x.lineCap = "round"; for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * .38; x.beginPath(); x.moveTo(cx + Math.cos(a) * s * 1.25, cy + Math.sin(a) * s * 1.25); x.lineTo(cx + Math.cos(a) * s * 1.6, cy + Math.sin(a) * s * 1.6); x.stroke(); } x.restore();
  shape(circ(cx, cy, s), "#FDE047", { lw: 4, sd: 5 }); shape(rr(cx - s * .45, cy + s * .82, s * .9, s * .5, s * .12), "#94A3B8", { lw: 4, sd: 0 }); }); }
function chalk(lines, X, Y, w, h) { shape(rr(X - 16, Y - 16, w + 32, h + 32, 18), "#8B5A2B", { sd: 10 }); x.fillStyle = "#24533D"; x.fill(rr(X, Y, w, h, 8)); lines.forEach(([str, yy, a, col]) => T(str, X + w / 2, Y + yy, 50, col || "rgba(255,255,255,.92)", { f: "Inter", w: 700, al: "center", a })); }
// hook bank #2-#7 opening scenes (t runs 0 .. g)
const HOOK = {
  2: (t) => { const akele = t >= 2.2, idea = t >= 3.0;
    pop(540, 760, P(t, 0), () => { card(200, 630, 680, 260); T("MERA P&L 📉", 235, 685, 32, INK(), { f: "Inter", w: 700 }); for (let i = 0; i < 9; i++) { const q = P(t, .2 + i * .12, .2); if (q <= 0) continue; const y0 = 715 + i * 15, hh = 30 + (i % 3) * 8; x.fillStyle = "#DC2626"; x.fillRect(250 + i * 66, y0, 34, hh * eo(q)); x.fillRect(265 + i * 66, y0 - 10, 4, hh + 20); } });
    if (akele && !idea) { x.save(); x.fillStyle = "rgba(10,10,20,.45)"; x.beginPath(); x.rect(0, 0, W, H); x.ellipse(540, 1010, 240, 330, 0, 0, Math.PI * 2, true); x.fill("evenodd"); x.restore(); }
    if (idea) bulb(700, 930, 46, P(t, 3.0));
    guy(540, GY, 100, poseAt([[0, "sad", "sad"], [3.0, "up", "smile"]], t), t); },
  3: (t) => { const w2 = t >= 2.5;
    pop(540, 780, P(t, 0), () => chalk([["TRADING =", 90, 1], [w2 ? "" : "SOLO GAME", 175, eo(P(t, .4, .5))], [w2 ? "TEAM GAME ✅" : "", 175, eo(P(t, 4.4, .5)), "#FDE68A"]], 230, 640, 620, 240));
    if (w2) { x.save(); x.strokeStyle = "rgba(255,255,255,.9)"; x.lineWidth = 8; x.lineCap = "round"; const k = eo(P(t, 2.5, .4)); if (t < 4.4) { x.beginPath(); x.moveTo(370, 800); x.lineTo(370 + 340 * k, 800); x.stroke(); T("SOLO GAME", 540, 815, 50, "rgba(255,255,255,.5)", { f: "Inter", w: 700, al: "center" }); } x.restore(); }
    guy(540, GY, 100, poseAt([[0, "shrug", "smile"], [2.5, "point", "wink"], [4.4, "up", "grin"]], t), t); },
  4: (t) => { const PG = ["Loss 📉", "Seekha 📚", "Phir loss 📉", "Phir seekha 📚"];
    if (t < 2.0) pop(540, 790, P(t, 0), () => { card(330, 640, 420, 300, { head: "SAAL…", hsz: 40, headCol: "#EF4444" }); const k = Math.floor(t * 2.4) % 4; T(PG[k], 540, 840, 56, INK(), { f: "Inter", w: 700, al: "center" });
      const fl = (t * 2.4) % 1; if (fl < .5) { x.save(); x.globalAlpha = 1 - fl * 2; x.fillStyle = "#fff"; x.fill(rr(330, 714 + 220 * fl * 2, 420, 220 * (1 - fl * 2), 20)); x.restore(); } });
    else if (t < 4.1) pop(540, 780, P(t, 2.0), () => { shape(circ(540, 790, 135), "#fff", { sd: 10 }); shape(rr(510, 625, 60, 34, 10), "#94A3B8"); x.strokeStyle = "#EF4444"; x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.arc(540, 790, 105, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * eo(P(t, 2.1, 1.6))); x.stroke(); T("1 LINE", 540, 808, 52, INK(), { f: "Luckiest", al: "center" }); });
    else stamp("AKELE TRADE MAT KARO", 540, 780, 60, P(t, 4.1, .25), -.08);
    guy(540, GY, 100, poseAt([[0, "shrug", "sad"], [2.0, "up", "wink"], [4.1, "point", "grin"]], t), t); },
  5: (t) => { const idea = t >= 1.8;
    if (!idea) { const st = { from: "sad", pose: "sad", k: 1, face: "sad" }; const hx = 540 + .62 * 100, hy = GY - .4 * 100; x.save(); x.strokeStyle = "#8B5A2B"; x.lineWidth = 10; x.beginPath(); x.moveTo(hx, hy + 30); x.lineTo(hx, hy - 190); x.stroke();
      const wv = Math.sin(t * 6) * 8; const f = new Path2D(); f.moveTo(hx, hy - 190); f.quadraticCurveTo(hx + 60, hy - 200 + wv, hx + 130, hy - 185); f.lineTo(hx + 130, hy - 105); f.quadraticCurveTo(hx + 60, hy - 120 + wv, hx, hy - 110); f.closePath(); shape(f, "#fff", { lw: 4, sd: 4 }); x.restore();
      T("I GIVE UP 🏳️", 540, 720, 60, V === "A" ? "#6B7280" : "#fff", { f: "Luckiest", al: "center", a: eo(P(t, .2, .4)), stroke: V === "A" ? null : INK(), sw: 10 }); guy(540, GY, 100, st, t); return; }
    bulb(540, 720, 62, P(t, 1.8)); if (t >= 3.4) bubble("Akele kyun ladna? 🤔", 610, 860, 36, P(t, 3.4), { fill: "#FFF7AE" });
    guy(540, GY, 100, poseAt([[1.8, "up", "shock"], [3.4, "point", "smile"]], t), t); },
  6: (t) => { const fp = P(t, 4.6, .4), back2 = fp >= .5, sx = Math.abs(Math.cos(Math.PI * fp));
    x.save(); x.translate(540, 0); x.scale(Math.max(.02, sx), 1); x.translate(-540, 0);
    pop(540, 780, P(t, 0), () => { if (!back2) { card(240, 630, 600, 300, { head: "SABNE SIKHAYA", hsz: 34, headCol: V === "A" ? "#FEE2E2" : "#EF4444" }); T("COMPETITION 🥊", 540, 800, 58, INK(), { f: "Luckiest", al: "center" }); mini(420, 865, 34, 0); mini(660, 865, 34, 2); T("⚡", 520, 880, 44, INK()); }
      else { card(240, 630, 600, 300, { head: "ASLI GAME", hsz: 34, headCol: V === "A" ? "#DCFCE7" : "#16A34A" }); T("COMMUNITY 🤝", 540, 800, 58, INK(), { f: "Luckiest", al: "center" }); for (let i = 0; i < 4; i++) mini(390 + i * 100, 870, 34, i); } });
    x.restore(); if (!back2) bigX(540, 780, 120, P(t, 3.4, .35)); else badge(800, 660, 34, true, P(t, 5.0));
    guy(540, GY, 92, poseAt([[0, "shrug", "smile"], [2.2, "shrug", "shock"], [3.4, "cool", "cool"], [5.0, "cheer", "grin"]], t), t); },
  7: (t) => { const fin = t >= 3.8; const items = ["📋 Rules", "📊 Setup format", "🤝 Trader group"];
    pop(540, 760, P(t, 0), () => { card(290, 630, 500, 260, { head: "TO-DO", hsz: 38, headCol: V === "A" ? "#FEF3C7" : "#F59E0B" }); items.forEach((it, i) => { const q = P(t, .4 + i * .7, .3); if (q <= 0) return; T(it, 330, 760 + i * 52, 36, INK(), { f: "Inter", w: 700, a: eo(q) }); badge(745, 748 + i * 52, 18, true, P(t, .7 + i * .7)); }); });
    if (fin) confetti(t, 3.85, 540, 900, 40, 500);
    guy(540, GY, 92, fin ? poseAt([[3.8, "cheer", "grin"]], t) : poseAt([[0, "type", "sad"]], t), t);
    if (!fin) { for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i * .5) % 1; x.save(); x.globalAlpha = 1 - k; x.fillStyle = "#7CC4F5"; x.beginPath(); x.ellipse(600 + i * 40, 945 + k * 60, 9, 14, 0, 0, 7); x.fill(); x.restore(); }
      shape(rr(360, 1135, 360, 30, 10), "#8B5A2B", { sd: 6 }); shape(poly([[455, 1135], [625, 1135], [605, 1068], [475, 1068]]), "#CBD5E1", { lw: 4, sd: 0 }); T("A", 540, 1116, 34, INK(), { f: "Luckiest", al: "center" }); } },
};
const SC = [
  (t) => { if (TL.hook > 1) return HOOK[TL.hook](t); // 0 hook: "Main ye abhi batana nahi chahta tha, par…"
    const st = poseAt([[0, "shh", "shh"], [1.45, "shrug", "grin"]], t);
    if (V === "B") { for (const sd of [-1, 1]) { const on = Math.floor(t * 6) % 2 === (sd > 0 ? 1 : 0); pop(540 + sd * 400, 700, P(t, .1), () => { shape(rr(540 + sd * 400 - 42, 690, 84, 50, 10), "#334155"); shape(ell(540 + sd * 400, 690, 40, 46), on ? (sd > 0 ? "#EF4444" : "#3B82F6") : "#94A3B8"); }); }
      pop(540, 790, P(t, .05, .4), () => { shape(burstP(540, 790, 210, 165, 14, t * .4), "#FFD60A", { sd: 10 }); const big = t >= 1.45; T(big ? "BADI" : "SHHH…", 540, big ? 780 : 812, big ? 92 : 84, "#E11D2E", { f: "Luckiest", al: "center", stroke: "#fff", sw: 10 }); if (big) T("KHABAR!", 540, 868, 80, "#E11D2E", { f: "Luckiest", al: "center", stroke: "#fff", sw: 10 }); }, Math.sin(t * 3) * .04);
      guy(540, GY, 112, st, t); }
    else { pop(800, 760, P(t, .2), () => emoji("🤫", 730, 800, 120)); pop(300, 760, P(t, 1.5), () => { sparkle(270, 730, 40, 1); sparkle(330, 800, 26, 1); });
      guy(540, GY, 125, st, t); }
  },
  (t, lt) => { // 1 "traders ka GROUP ban raha hai!"
    const st = poseAt([[0, V === "A" ? "point" : "hold", "grin"]], lt);
    const seats = (X, Y, cols, rows, gap, r0) => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const n = j * cols + i, cx = X + i * gap, cy = Y + j * gap; pop(cx, cy, P(lt, .25 + n * .08, .3), () => {
        shape(circ(cx, cy, r0), V === "A" ? "#fff" : "#EEF2FF", { lw: 4, sd: 4 }); x.strokeStyle = V === "A" ? "#9CA3AF" : "#6366F1"; x.lineWidth = 6; x.lineCap = "round"; x.beginPath(); x.moveTo(cx - r0 * .4, cy); x.lineTo(cx + r0 * .4, cy); x.moveTo(cx, cy - r0 * .4); x.lineTo(cx, cy + r0 * .4); x.stroke(); }); } };
    if (V === "A") { pop(650, 900, P(lt, 0, .4), () => { phone(470, 640, 360, 560); T("Trader Community 🔒", 650, 730, 30, INK(), { f: "Inter", w: 700, al: "center" }); x.fillStyle = "#E5E7EB"; x.fillRect(500, 752, 300, 3);
        seats(545, 830, 3, 3, 105, 40); const prog = e3(P(lt, .5, 1.2)); x.fillStyle = "#E5E7EB"; x.fill(rr(510, 1120, 280, 22, 11)); x.fillStyle = "#22C55E"; x.fill(rr(510, 1120, 280 * prog * .7, 22, 11)); T("ban raha hai…", 650, 1105, 24, "#6B7280", { f: "Inter", w: 700, al: "center" }); });
      guy(250, GY, 100, st, lt); }
    else { pop(540, 760, P(lt, 0, .4), () => { card(270, 630, 540, 290, { head: "TRADER GROUP", hsz: 40 }); seats(345, 765, 5, 2, 98, 38); pill("NEW", 790, 640, 30, P(lt, .9), { fill: "#EF4444", ink: "#fff", rot: .15 }); });
      guy(540, GY, 92, st, lt); }
  },
  (t, lt) => { // 2 "Pichli video mein maine bola tha, chhote traders milkar ek COMMUNITY banayenge."
    const st = poseAt([[0, "point", "wink"], [1.5, "point", "smile"], [2.9, "cheer", "grin"]], lt); const TX = 545, TY = 630, TWd = 330, THt = 500;
    pop(TX + TWd / 2, TY + THt / 2, P(lt, 0, .4), () => { if (V === "A") shape(rr(TX, TY, TWd, THt, 26), "#ECE9E2", { lw: 6 }); else { sunburst(9, lt * .3, 1, 0); x.save(); x.clip(rr(TX, TY, TWd, THt, 26)); sunburst(3, lt * .3); x.restore(); x.lineWidth = 6; x.strokeStyle = INK(); x.stroke(rr(TX, TY, TWd, THt, 26)); }
      T("REEL", TX + 24, TY + 48, 26, V === "A" ? "#6B7280" : "#fff", { f: "Inter", w: 700 }); T("▶", TX + TWd - 30, TY + 48, 28, V === "A" ? "#6B7280" : "#fff", { f: "Inter", w: 700, al: "right" });
      ["LET'S BUILD", "THIS TRADER", "COMMUNITY", "TOGETHER!"].forEach((s, i) => T(s, TX + TWd / 2, TY + 150 + i * 56, 46, i === 2 ? "#F59E0B" : V === "A" ? INK() : "#fff", { f: "Luckiest", al: "center", stroke: V === "A" ? null : INK(), sw: 8 }));
      mini(TX + 110, TY + 400, 34, 0); mini(TX + 165, TY + 410, 34, 1); mini(TX + 220, TY + 400, 34, 2);
      T("comment 'IN' 👇", TX + TWd / 2, TY + 475, 28, V === "A" ? "#B91C1C" : "#FFD60A", { f: "Inter", w: 700, al: "center", stroke: V === "A" ? null : INK(), sw: 6 }); });
    bubble("Last reel 🎬", 120, 655, 34, P(lt, .3), { fill: "#FFF7AE" });
    for (let i = 0; i < 3; i++) { const cx = 200 + i * 105; pop(cx, 820, P(lt, 1.5 + i * .15), () => mini(cx, 820, 44, i + 1)); }
    pop(360, 920, P(lt, 2.0), () => { for (let i = 0; i < 3; i++) { x.save(); x.translate(250 + i * 70, 905 - (lt - 2) * 30 % 60); x.scale(.6, .6); shape(heartP(0, 0, 30), "#EF4444", { lw: 4, sd: 3 }); x.restore(); } });
    pill("COMMUNITY", 710, 1175, 40, P(lt, 2.95), { fill: "#FFD60A" });
    guy(230, GY, 92, st, lt);
  },
  (t, lt) => { // 3 "Toh ab ye ho raha hai!"
    confetti(lt, .05, 540, 900, 46, 560); sparkle(240, 760, 44, P(lt, .15)); sparkle(840, 720, 56, P(lt, .25)); sparkle(870, 980, 32, P(lt, .35)); sparkle(210, 1010, 30, P(lt, .3));
    if (V === "B") pop(540, 700, P(lt, .05), () => { shape(burstP(540, 700, 150, 120, 12, lt), "#FFD60A"); T("YES!", 540, 728, 84, "#E11D2E", { f: "Luckiest", al: "center", stroke: "#fff", sw: 10 }); });
    guy(540, GY, 125, poseAt([[0, "cheer", "grin"]], lt), lt);
  },
  (t, lt) => { // 4 "Is baar rules simple hain."
    const y = lerp(-500, 0, eo(P(lt, 0, .45)));
    x.save(); x.translate(0, y); card(300, 630, 480, 300, { head: "📋 RULES", hsz: 40, headCol: V === "A" ? "#FEF3C7" : "#F59E0B" });
    for (let i = 0; i < 3; i++) { const p = P(lt, .35 + i * .12, .3); x.fillStyle = V === "A" ? "#D1D5DB" : "#E5E7EB"; x.fill(rr(380, 745 + i * 60, 340 * eo(p), 20, 10)); x.fillStyle = "#9CA3AF"; x.beginPath(); x.arc(350, 755 + i * 60, 9 * eo(p), 0, 7); x.fill(); } x.restore();
    guy(540, GY, 100, poseAt([[0, "cool", "cool"]], lt), lt);
  },
  (t, lt) => { // 5 "Sirf genuine traders."
    card(220, 630, 640, 290, { head: "✅ ONLY GENUINE TRADERS", hsz: 34, headCol: V === "A" ? "#DCFCE7" : "#16A34A" });
    for (let i = 0; i < 3; i++) { const cx = 360 + i * 180; pop(cx, 815, P(lt, .05 + i * .14), () => { mini(cx, 815, 62, i); }); badge(cx + 46, 860, 26, true, P(lt, .3 + i * .18)); }
    guy(540, GY, 92, poseAt([[0, "up", "smile"], [.7, "idle", "grin"]], lt), lt);
  },
  (t, lt) => { // 6 "No random accounts. No tips bechne wale."
    pop(540, 715, P(lt, 0), () => { card(170, 640, 740, 150, { r: 28 }); mini(250, 715, 48, 0, "q"); T("random_acc_9921", 320, 705, 38, INK(), { f: "Inter", w: 700 }); T("0 posts · 0 followers", 320, 750, 28, "#6B7280", { f: "Inter", w: 700 }); });
    bigX(800, 715, 52, P(lt, .3, .3));
    pop(540, 905, P(lt, .95), () => { card(170, 830, 740, 150, { r: 28, fill: V === "A" ? "#fff" : "#FFF7ED" }); T("💰", 205, 930, 70, INK()); T("100% SURE SHOT TIPS!!", 305, 898, 38, "#B91C1C", { f: "Inter", w: 700 }); T("Paid group · DM for VIP", 305, 945, 28, "#6B7280", { f: "Inter", w: 700 }); });
    bigX(800, 905, 52, P(lt, 1.35, .3));
    guy(540, GY, 80, poseAt([[0, "cool", "cool"]], lt), lt);
  },
  (t, lt) => { // 7 "Aur seats limited hain."
    for (let j = 0; j < 2; j++) for (let i = 0; i < 5; i++) { const cx = 300 + i * 120, cy = 700 + j * 135; pop(cx, cy, P(lt, i * .04 + j * .1, .25), () => {
      if (V === "A") { shape(rr(cx - 42, cy - 46, 84, 70, 14), "#fff", { lw: 4 }); shape(rr(cx - 46, cy + 18, 92, 22, 8), "#fff", { lw: 4 }); }
      else { shape(rr(cx - 42, cy - 46, 84, 70, 14), ["#F87171", "#60A5FA", "#34D399", "#FBBF24", "#A78BFA"][(i + j) % 5], { lw: 4, sd: 5 }); shape(rr(cx - 46, cy + 18, 92, 22, 8), "#334155", { lw: 4, sd: 5 }); } }); }
    stamp("LIMITED SEATS", 540, 770, 74, P(lt, .4, .25));
    guy(540, GY, 92, poseAt([[0, "shrug", "shock"]], lt), lt);
  },
  (t, lt) => { // 8 "Yahan hum setups share karenge, ek dusre ko feedback denge, aur saath mein grow karenge."
    const g = lt >= 3.25; // grow beat at 18.7
    if (!g) { pop(540, 790, P(lt, 0), () => { card(160, 630, 760, 340); T("NIFTY · 15m SETUP", 195, 685, 32, INK(), { f: "Inter", w: 700 }); chart(195, 705, 690, 240, P(lt, .1, .9), cl((lt - .7) / .9)); });
      bubble("Clean setup 🔥", 330, 985, 34, P(lt, 1.9), { fill: "#fff" }); bubble("SL thoda tight? 🤔", 520, 1075, 34, P(lt, 2.3), { fill: V === "A" ? "#FFF7AE" : "#DBEAFE", right: true });
      x.save(); x.globalAlpha = 1; pop(880, 640, P(lt, .6), () => { shape(rr(810, 612, 150, 56, 28), "#7C4DFF", { lw: 4, sd: 5 }); T("SHARE ↗", 885, 651, 26, "#fff", { f: "Inter", w: 700, al: "center" }); }); x.restore();
      guy(200, GY, 78, poseAt([[0, "point", "grin"], [1.9, "up", "smile"]], lt), lt); }
    else { const k = lt - 3.25; pop(540, 900, P(k, 0, .4), () => { const p = new Path2D(); p.moveTo(170, 1100); p.lineTo(780, 760); p.lineTo(740, 730); p.lineTo(900, 690); p.lineTo(850, 850); p.lineTo(815, 815); p.lineTo(210, 1150); p.closePath(); shape(p, "#22C55E", { sd: 10 }); });
      confetti(k, .1, 540, 820, 30, 420); const pose = { from: "cheer", pose: "cheer", k: 1, face: "grin" };
      guy(310, GY, 82, pose, lt, { ph: 1, hood: "#7C3AED", cap: "#F59E0B" }); guy(770, GY, 82, pose, lt, { ph: 2, hood: "#DB2777", cap: "#3B82F6" }); guy(540, GY, 100, pose, lt); }
  },
  (t, lt) => { // 9 "Join karna hai? Follow karo, aur comment karo IN."
    const fol = lt >= 1.25; // click at 21.55
    pop(540, 735, P(lt, 0), () => { shape(rr(300, 680, 480, 110, 55), fol ? "#fff" : "#3B82F6", { sd: 8 }); T(fol ? "✓ Following" : "Follow", 540, 755, 52, fol ? INK() : "#fff", { f: "Inter", w: 700, al: "center" }); });
    pop(540, 900, P(lt, .9), () => { shape(rr(130, 845, 820, 110, 30), "#fff", { sd: 8 }); const typed = lt < 2.6 ? "" : lt < 2.9 ? "I" : "IN"; const sent = lt >= 3.15;
      T(typed || "Add a comment…", 175, 917, 44, typed ? "#111" : "#9CA3AF", { f: "Inter", w: 700 }); if (typed && !sent && Math.floor(lt * 4) % 2) x.fillRect(178 + tw(typed, 44, "Inter", 700), 875, 4, 52);
      shape(circ(880, 900, 36), sent ? "#22C55E" : "#3B82F6", { lw: 4, sd: 4 }); T("➤", 880, 917, 40, "#fff", { f: "Inter", w: 700, al: "center" }); });
    const cur = lt < 1.25 ? [lerp(900, 560, e3(P(lt, .45, .7))), lerp(1080, 760, e3(P(lt, .45, .7)))] : lt < 2.4 ? [lerp(560, 300, e3(P(lt, 1.6, .6))), lerp(760, 915, e3(P(lt, 1.6, .6)))] : [lerp(300, 880, e3(P(lt, 2.95, .2))), lerp(915, 905, e3(P(lt, 2.95, .2)))];
    const press = [1.2, 3.1].some(a => lt > a && lt < a + .15); x.save(); x.translate(cur[0], cur[1]); x.scale(press ? .85 : 1, press ? .85 : 1); emoji("👆", -34, 70, 72); x.restore();
    if (fol) badge(790, 690, 26, true, P(lt, 1.25));
    guy(540, GY, 82, poseAt([[0, "up", "smile"], [1.25, "point", "grin"]], lt), lt);
  },
  (t, lt) => { // 10 "Link seedha aapke DM mein."
    pop(540, 770, P(lt, 0), () => { card(240, 630, 600, 290, { head: "DM", hsz: 40, headCol: V === "A" ? "#EDE9FE" : "#7C4DFF" }); mini(305, 760, 34, 3);
      pop(560, 800, P(lt, .25), () => { shape(rr(360, 730, 420, 130, 34), "#EFF6FF", { lw: 4, sd: 4 }); T("🔗 Trader Group link", 390, 785, 34, "#1D4ED8", { f: "Inter", w: 700 }); shape(rr(395, 805, 140, 42, 21), "#22C55E", { lw: 3, sd: 3 }); T("JOIN", 465, 836, 28, "#fff", { f: "Inter", w: 700, al: "center" }); }); });
    pop(820, 640, P(lt, .5), () => { shape(circ(820, 640, 30), "#EF4444", { lw: 4, sd: 4 }); T("1", 820, 653, 36, "#fff", { f: "Inter", w: 700, al: "center" }); });
    guy(540, GY, 92, poseAt([[0, "cheer", "grin"]], lt), lt);
  },
  (t, lt) => { // 11 share moment: "Aur ye video us trader dost ko bhejo, jo abhi bhi akele trade kar raha hai."
    const fly = P(lt, .55, .9), got = lt > 1.5;
    guy(780, GY, 92, { from: got ? "sad" : "sad", pose: got ? "cheer" : "sad", k: got ? e3((lt - 1.5) / .22) : 1, face: got ? "grin" : "sad" }, lt, { ph: 3, flip: true, hood: "#475569", cap: "#64748B" });
    if (!got) { x.save(); x.globalAlpha = .9; T("akela trader 😔", 780, 905, 34, V === "A" ? "#374151" : "#fff", { f: "Inter", w: 700, al: "center", stroke: V === "A" ? null : INK(), sw: 6 }); x.restore(); }
    if (fly > 0 && fly < 1) { const px = lerp(400, 720, fly), py = lerp(880, 870, fly) - Math.sin(Math.PI * fly) * 220; plane(px, py, 46, -.35 + fly * .6); x.save(); x.setLineDash([12, 12]); x.strokeStyle = V === "A" ? "#6B7280" : "rgba(255,255,255,.8)"; x.lineWidth = 5; x.beginPath();
      for (let k = 0; k <= fly; k += .05) { const qx = lerp(400, 720, k), qy = lerp(880, 870, k) - Math.sin(Math.PI * k) * 220; k ? x.lineTo(qx, qy) : x.moveTo(qx, qy); } x.stroke(); x.restore(); }
    if (got) { pop(890, 930, P(lt, 1.55), () => { x.save(); x.translate(890, 930 - (lt - 1.55) * 15); shape(heartP(0, 0, 40), "#EF4444", { lw: 4, sd: 4 }); x.restore(); }); }
    guy(290, GY, 100, poseAt([[0, "idle", "smile"], [.45, "send", "grin"], [1.6, "point", "wink"]], lt), lt);
    // end card (screenshot moment)
    pill("COMMENT 'IN' 👇", 540, 680, 62, P(lt, 3.2), { fill: "#FFD60A" }); pill("Trader dost ko SEND karo 📤", 540, 800, 46, P(lt, 3.45), { fill: "#fff" });
  },
];

// ---------------- titles, captions, chrome ----------------
const ASTYLE = ["serif", "yellow", "serif", "yellow", "pink", "outline", "pink", "script", "yellow", "script", "pink", "yellow"];
function titleWord(w, X, Y, sz, i) {
  if (V === "B") return T(w, X, Y, sz, "#FFD60A", { f: "Luckiest", stroke: "#2B1400", sw: sz * .16, shadow: "rgba(43,20,0,.55)", sy: sz * .08 });
  const k = ASTYLE[i];
  if (k === "serif") return T(w, X, Y, sz, "#A12C26", { f: "CrimsonPro", w: 600, stroke: "#3A0D0B", sw: sz * .05, shadow: "rgba(0,0,0,.4)", sx: 4, sy: 5 });
  if (k === "yellow") return T(w, X, Y, sz, "#F2C230", { f: "Luckiest", stroke: "#4A2F08", sw: sz * .13, shadow: "rgba(0,0,0,.25)", sy: 5 });
  if (k === "pink") return T(w, X, Y, sz, "#F9B8CB", { f: "Luckiest", stroke: "#4A1424", sw: sz * .13, shadow: "rgba(0,0,0,.25)", sy: 5 });
  if (k === "outline") return T(w, X, Y, sz, "#F6F6F6", { f: "Inter", w: 700, stroke: "#4B4B4B", sw: sz * .1, shadow: "rgba(0,0,0,.2)", sy: 4 });
  return T(w, X, Y, sz, "#B3261E", { f: "Yellowtail", stroke: "#fff", sw: sz * .12, shadow: "rgba(0,0,0,.25)", sy: 4 });
}
function titleFont(i) { if (V === "B") return ["Luckiest", 400]; const k = ASTYLE[i]; return k === "serif" ? ["CrimsonPro", 600] : k === "outline" ? ["Inter", 700] : k === "script" ? ["Yellowtail", 400] : ["Luckiest", 400]; }
function titles(t, sec) {
  const [f, fw] = titleFont(sec.i), words = sec.title.split(" "), top = 430, budget = 180;
  let sz = V === "A" && ASTYLE[sec.i] === "script" ? 124 : 104, lines;
  const lay = () => { lines = [[]]; let lw = 0; for (const w of words) { const ww = EMO.test(w) && w.length <= 3 ? sz * .95 : tw(w, sz, f, fw); const sp = sz * .28; if (lw + ww > 920 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ w, ww }); lw += ww + sp; } };
  for (; sz > 40; sz -= 4) { lay(); if (lines.length * sz * 1.08 <= budget) break; }
  let Y = top + sz * .85, i = 0; const out = e3(P(t, sec.b - .12, .12));
  for (const ln of lines) { const sp = sz * .28, total = ln.reduce((s, k) => s + k.ww, 0) + sp * (ln.length - 1); let X = (W - total) / 2;
    for (const { w, ww } of ln) { const p = P(t, sec.a + .04 + i * .06, .28); if (p > 0) { const k = back(p); x.save(); x.globalAlpha *= (1 - out); x.translate(X + ww / 2, Y - sz * .35); x.scale(k, k); x.rotate((V === "A" ? -.02 : 0) * (i % 2 ? 1 : -1)); x.translate(-(X + ww / 2), -(Y - sz * .35));
        if (EMO.test(w) && w.length <= 3) emoji(w, X, Y - sz * .02, sz * .85); else titleWord(w, X, Y, sz, sec.i); x.restore(); }
      X += ww + sp; i++; }
    Y += sz * 1.08; }
}
function captions(t) {
  const c = TL.captions.find(c => t >= c.s && t < c.e); if (!c) return;
  const toks = []; c.t.split(/(\*[^*]+\*)/).filter(Boolean).forEach(seg => { const em = seg.startsWith("*"); seg.replace(/\*/g, "").split(" ").filter(Boolean).forEach(w => { if (/^[.,!?…]+$/.test(w) && toks.length) toks[toks.length - 1].w += w; else toks.push({ w, em }); }); });
  const L = toks.reduce((s, k) => s + k.w.length + 2, 0); let acc = 0; toks.forEach(k => { k.a = c.s + (c.spoken - c.s) * acc / L; acc += k.w.length + 2; k.b = c.s + (c.spoken - c.s) * acc / L; });
  const f = "Inter", fw = 700; let sz = 56, lines; const lay = () => { lines = [[]]; let lw = 0; for (const k of toks) { const ww = tw(k.w, sz, f, fw); if (lw + ww > 880 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(k); lw += ww + sz * .3; } };
  lay(); while (lines.length > 2 && sz > 36) { sz -= 4; lay(); }
  const base = 1335, lh = sz * 1.22, y0 = base - (lines.length - 1) * lh;
  if (V === "B") { const wmax = Math.max(...lines.map(ln => ln.reduce((s, k) => s + tw(k.w, sz, f, fw), 0) + sz * .3 * (ln.length - 1))); x.fillStyle = "rgba(25,12,60,.62)"; x.fill(rr((W - wmax) / 2 - 34, y0 - sz * 1.05, wmax + 68, lines.length * lh + sz * .45, 26)); }
  lines.forEach((ln, li) => { const Y = y0 + li * lh, total = ln.reduce((s, k) => s + tw(k.w, sz, f, fw), 0) + sz * .3 * (ln.length - 1); let X = (W - total) / 2;
    for (const k of ln) { const on = t >= k.a && t < k.b + .05, said = t >= k.a; const col = k.em ? (V === "A" ? "#F5B800" : "#FFD60A") : on && V === "B" ? "#FFD60A" : "#FFFFFF";
      const p = eo(P(t, c.s, .18)), sc = on ? 1.07 : 1, ww = tw(k.w, sz, f, fw);
      x.save(); x.translate(X + ww / 2, Y); x.scale(sc, sc); x.translate(-(X + ww / 2), -Y);
      T(k.w, X, Y + (1 - p) * 16, sz, col, { f, w: fw, a: p * (said || V === "A" ? 1 : .72), stroke: V === "A" ? "#141414" : "rgba(10,5,30,.9)", sw: sz * (V === "A" ? .2 : .14) }); x.restore(); X += ww + sz * .3; } });
}
function chrome(t) {
  const ax = 106, ay = 276; shape(circ(ax, ay, 36), V === "A" ? "#fff" : "#1FA35B", { lw: 4, sd: 3 }); T("A", ax, ay + 14, 40, V === "A" ? INK() : "#fff", { f: "Luckiest", al: "center" });
  T(HANDLE, ax + 54, ay + 4, 34, V === "A" ? "#1F1F1F" : "#fff", { f: "Inter", w: 700, stroke: V === "A" ? null : "rgba(0,0,0,.35)", sw: 6 });
  T("Education only · Not financial advice", W / 2, 1452, 24, V === "A" ? "rgba(40,40,40,.55)" : "rgba(255,255,255,.75)", { f: "Inter", w: 700, al: "center" });
}

// ---------------- frame ----------------
export function init(ctx, v, tl) { x = ctx; V = v; TL = tl; TL.sections.forEach((s, i) => s.i = i); if (V === "A") PAPER = makePaper(); }
export function frame(f) {
  const t = f / TL.fps; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1;
  const si = Math.max(0, TL.sections.findIndex(s => t >= s.a && t < s.b)), sec = TL.sections[si < 0 ? TL.sections.length - 1 : si], lt = t - sec.a;
  if (V === "A") { x.drawImage(PAPER, -40 + Math.sin(t * .4) * 12, -40 + Math.cos(t * .33) * 10); }
  else { const w = P(lt, 0, .3); if (sec.i > 0 && w < 1) sunburst(sec.i - 1, t * .12); sunburst(sec.i, t * .12, 1, sec.i > 0 ? 40 + 2200 * e3(w) : 3000); }
  const z = 1 + .035 * (1 - e3(P(lt, 0, .35))); x.save(); x.translate(540, 930); x.scale(z, z); x.translate(-540, -930);
  SC[sec.i](t, lt); x.restore();
  titles(t, sec); chrome(t); captions(t);
  if (V === "A" && lt < .1 && sec.i > 0) { x.fillStyle = `rgba(255,255,255,${.5 * (1 - lt / .1)})`; x.fillRect(0, 0, W, H); }
  const fin = P(t, TL.duration - .35, .35); if (fin > 0) { x.fillStyle = `rgba(0,0,0,${fin * .0})`; }
}
