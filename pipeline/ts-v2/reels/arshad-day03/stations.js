// ---------- stations (local coords: local x 540 = station centre; host stands at screen x ~225) ----------
// Reel 45 · Day 3 "Share ka price upar-neeche kyun?" (body clock t)
const ST = [];
const at = (wx, fn) => ST.push([wx, fn]);
const TC = [ORG, BLU, "#8E5CE8", GRN];
const fitSz = (s, sz, mw, pad = 1.1, f = HD, ls = .02) => Math.min(sz, sz * mw / (tw(s, sz, f, ls) + sz * pad));
const fitT = (s, sz, mw, f = HD) => Math.min(sz, sz * mw / tw(s, sz, f));
function lab(s, cx, cy, sz, fill, txt, p, o = {}) { if (p <= 0) return; label(s, cx, cy, fitSz(s, sz, o.mw || 600, 1.1, o.f || HD), fill, txt, p, o); }
function chip(s, cx, cy, sz, col, p, rot = 0, mw = 600) { lab(s, cx, cy, sz, col, col === YEL || col === WHITE || col === PAPER ? INK : WHITE, p, { rot, mw }); }
function heading(s, cx, cy, sz, fill, txt, p, rot = -.03, mw = 620) { if (p <= 0) return; sz = fitSz(s, sz, mw, 1.6, HD, 0); card(cx, cy, tw(s, sz, HD) + sz * 1.6, sz * 2.1, fill, p, { rot, r: 22, edge: 14, draw: () => T(s, 0, sz * .36, sz, txt, { f: HD, al: "center" }) }); }
function stampF(s, cx, cy, sz, col, p, rot, mw = 560) { if (p <= 0) return; stamp(s, cx, cy, fitSz(s, sz, mw, .9, HD, .04), col, p, rot); }
function fadeDo(a, fn) { if (a <= 0) return; x.save(); x.globalAlpha *= cl(a); fn(); x.restore(); }
function pop(cx, cy, p, fn) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); fn(); x.restore(); }
// progressive polyline (k = 0..1 of its length); returns the tip
function trace(pts, k, col, lw, dash) { if (k <= 0) return null; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let rem = L * cl(k), tip = pts[0]; x.save(); x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = col; x.lineWidth = lw; if (dash) x.setLineDash(dash); x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && rem > 0; i++) { const u = Math.min(1, rem / seg[i - 1]); tip = [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; x.lineTo(tip[0], tip[1]); rem -= seg[i - 1]; }
  x.stroke(); x.restore(); return tip; }
function dot(cx, cy, r, col, p) { if (p <= 0) return; const k = back(p); x.fillStyle = WHITE; x.fill(circ(cx, cy, (r + 6) * k)); x.fillStyle = col; x.fill(circ(cx, cy, r * k)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(cx, cy, r * k)); }
// company building with a roof sign; o.hl = [row, col] window to light up (o.hlp 0..1)
const winXY = (w, h, cols, rows, r, c) => { const gw = (w - 36) / cols, gh = (h * .8 - 40) / rows; return [-w / 2 + 18 + gw * (c + .5), -h + 34 + gh * (r + .5), gw * .64, gh * .58]; };
function company(cx, by, w, h, p, o = {}) { if (p <= 0) return; const k = back(p), cols = o.cols || 4, rows = o.rows || 6; x.save(); x.translate(cx, by); x.scale(k, k);
  const sw = w * .64, sh = w * .19; sticker(rr(-sw / 2, -h - sh + 8, sw, sh, 8), BLU, { edge: 9, sd: .5, shade: false });
  sticker(rr(-w / 2, -h, w, h, 10), "#DCE6F7", { bb: [-w / 2, -h, w, h], edge: 12 });
  x.fillStyle = BLU; x.fill(rr(-sw / 2, -h - sh + 8, sw, sh, 8)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(rr(-sw / 2, -h - sh + 8, sw, sh, 8));
  const ts = fitT("COMPANY", sh * .5, sw - 26); T("COMPANY", 0, -h - sh / 2 + 8 + ts * .36, ts, WHITE, { f: HD, al: "center" });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const [wx, wy, ww, wh] = winXY(w, h, cols, rows, r, c), on = o.hl && o.hl[0] === r && o.hl[1] === c ? (o.hlp || 0) : 0;
    const wp = rr(wx - ww / 2, wy - wh / 2, ww, wh, 5); x.fillStyle = on > 0 ? YEL : WHITE; x.fill(wp); x.lineWidth = on > 0 ? 6 : 3.5; x.strokeStyle = INK; x.stroke(wp);
    if (on > 0) { const pu = .5 + .5 * Math.sin(FR / 30 * 6); x.lineWidth = 6; x.strokeStyle = RED; x.stroke(rr(wx - ww / 2 - 9 - pu * 5, wy - wh / 2 - 9 - pu * 5, ww + 18 + pu * 10, wh + 18 + pu * 10, 10)); } }
  const dw = w * .2, dh = h * .13; x.fillStyle = "#6B7A99"; x.fill(rr(-dw / 2, -dh, dw, dh, 5)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-dw / 2, -dh, dw, dh, 5));
  x.restore(); }
function slip(cx, cy, w, p, rot = 0, txt = "SHARE") { if (p <= 0) return; const h = w * .62; card(cx, cy, w, h, WHITE, p, { rot, r: 10, edge: 8, shade: false, draw: () => {
  x.save(); x.clip(rr(-w / 2, -h / 2, w, h, 10)); x.fillStyle = BLU; x.fillRect(-w / 2, -h / 2, w, h * .38); x.restore(); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-w / 2, -h / 2, w, h, 10));
  const ts = fitT(txt, h * .22, w - 30); T(txt, 0, -h / 2 + h * .19 + ts * .36, ts, WHITE, { f: HD, al: "center" }); x.fillStyle = "#9AA5B1"; x.fill(rr(-w * .36, h * .02, w * .72, h * .09, 3)); x.fill(rr(-w * .36, h * .21, w * .5, h * .09, 3)); } }); }
function coinR(cx, cy, r, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); sticker(circ(0, 0, r), "#F2B705", { edge: 10, bb: [-r, -r, 2 * r, 2 * r] });
  x.lineWidth = 4; x.strokeStyle = "rgba(0,0,0,.35)"; x.stroke(circ(0, 0, r * .78)); T("₹", 0, r * .38, r * 1.05, WHITE, { f: BD, al: "center", stroke: INK, sw: 5 }); x.restore(); }
function notes(cx, cy, p, n = 3) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  for (let i = 0; i < n; i++) { x.save(); x.translate(i * 6 - 6, 14 - i * 14); x.rotate(-.06 + i * .05); sticker(rr(-62, -34, 124, 68, 8), "#7FD6A4", { edge: 6, sd: .4, bb: [-62, -34, 124, 68] }); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(circ(0, 0, 21)); T("₹", 0, 12, 32, INK, { f: BD, al: "center" }); x.restore(); }
  x.restore(); }
function chartBg(w, h, title) { x.fillStyle = "#F7F9FC"; x.fillRect(-w / 2, -h / 2, w, h); x.strokeStyle = "#E3E8EF"; x.lineWidth = 2;
  for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 6); x.lineTo(w / 2, -h / 2 + i * h / 6); x.stroke(); } T(title, -w / 2 + 20, -h / 2 + 36, 22, "#8E97A5", { f: HD }); }

// ---- Day 2 props ----
const TAU = Math.PI * 2;
const arcPt = (a, b, k, lift) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) - Math.sin(Math.PI * k) * lift];
function stopwatch(cx, cy, r, p, k) { pop(cx, cy, p, () => {
  sticker(rr(-18, -r - 48, 36, 44, 8), "#4A5568", { edge: 8, sd: .5, shade: false });
  x.save(); x.rotate(.72); sticker(rr(-13, -r - 30, 26, 30, 6), "#4A5568", { edge: 7, sd: .4, shade: false }); x.restore();
  sticker(circ(0, 0, r), RED, { bb: [-r, -r, 2 * r, 2 * r], edge: 14 });
  const f = circ(0, 0, r * .82); x.fillStyle = WHITE; x.fill(f);
  if (k > 0) { x.fillStyle = YEL; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r * .82, -Math.PI / 2, -Math.PI / 2 + cl(k) * TAU); x.closePath(); x.fill(); }
  x.lineWidth = 5; x.strokeStyle = INK; x.stroke(f); x.lineCap = "round";
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r0 = r * (i % 3 ? .72 : .66); x.lineWidth = i % 3 ? 4 : 7; x.beginPath(); x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); x.lineTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); x.stroke(); }
  T("60", 0, r * .52, r * .4, INK, { f: HD, al: "center", stroke: WHITE, sw: 8 });
  x.save(); x.rotate(cl(k) * TAU); x.lineWidth = 16; x.strokeStyle = WHITE; x.beginPath(); x.moveTo(0, 12); x.lineTo(0, -r * .62); x.stroke(); x.lineWidth = 9; x.strokeStyle = INK; x.stroke(); x.restore();
  x.fillStyle = RED; x.fill(circ(0, 0, 13)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(0, 0, 13)); }); }
const wedge = (r, a0, a1) => { const p = new Path2D(); p.moveTo(0, 0); p.arc(0, 0, r, a0, a1); p.closePath(); return p; };
const PIEC = ["#3A86FF", "#5B9BFF"];
// pie of n slices; o.ex explodes all slices (0..1), o.out pulls one slice out (o.outK 0..1), o.skip(i) hides a slice
function pie(cx, cy, r, n, p, o = {}) { pop(cx, cy, p, () => { const sl = [];
  for (let i = 0; i < n; i++) { if (o.skip && o.skip(i)) continue; const a0 = -Math.PI / 2 + i / n * TAU, a1 = a0 + TAU / n, am = (a0 + a1) / 2, d = (o.ex || 0) * r * .13 + (o.out === i ? (o.outK || 0) * r * .46 : 0);
    sl.push([wedge(r, a0, a1), Math.cos(am) * d, Math.sin(am) * d, o.out === i && o.outK > 0 ? YEL : PIEC[i % 2]]); }
  for (const [w, dx, dy] of sl) { x.save(); x.translate(dx, dy); sticker(w, WHITE, { edge: 11, shade: false, ink: 0 }); x.restore(); }
  for (const [w, dx, dy, c] of sl) { x.save(); x.translate(dx, dy); sticker(w, c, { edge: 0, sd: 0, ink: 5, bb: [-r, -r, 2 * r, 2 * r] }); x.restore(); } }); }
function sliceAt(cx, cy, r, n, col, s, rot) { x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s); x.translate(0, r * .6); sticker(wedge(r, -Math.PI / 2 - Math.PI / n, -Math.PI / 2 + Math.PI / n), col, { edge: 9, sd: .5, shade: false, ink: 5 }); x.restore(); }
function priceTag(cx, cy, col, top, price, p, rot = 0) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot + Math.sin(FR / 30 * 2.2 + cx) * .025); x.scale(k, k);
  sticker(poly([[-150, 0], [-92, -95], [140, -95], [140, 95], [-92, 95]]), col, { bb: [-150, -95, 290, 190], edge: 12 });
  x.fillStyle = WHITE; x.fill(circ(-104, 0, 15)); x.lineWidth = 4.5; x.strokeStyle = INK; x.stroke(circ(-104, 0, 15));
  const ts = fitT(top, 27, 205); T(top, 30, -38, ts, WHITE, { f: HD, al: "center" }); T(price, 30, 52, fitT(price, 78, 205), WHITE, { f: HD, al: "center", stroke: INK, sw: 9 }); x.restore(); }
function moneyBag(cx, cy, s, p) { pop(cx, cy, p, () => { x.scale(s, s); const b = new Path2D(); b.moveTo(-30, -70); b.bezierCurveTo(-135, -10, -125, 110, 0, 110); b.bezierCurveTo(125, 110, 135, -10, 30, -70); b.closePath();
  sticker(poly([[-46, -116], [-14, -100], [0, -118], [14, -100], [46, -116], [28, -68], [-28, -68]]), "#C8935A", { edge: 9, sd: .5, shade: false });
  sticker(b, "#C8935A", { bb: [-110, -70, 220, 180], edge: 11 });
  x.fillStyle = "#7A5230"; x.fill(rr(-36, -82, 72, 20, 8)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-36, -82, 72, 20, 8));
  T("₹", 0, 72, 112, WHITE, { f: BD, al: "center", stroke: INK, sw: 8 }); }); }
function crown(cx, cy, s, p) { pop(cx, cy, p, () => { x.scale(s, s); sticker(poly([[-52, 0], [-62, -58], [-28, -26], [0, -74], [28, -26], [62, -58], [52, 0]]), YEL, { edge: 8, sd: .5, bb: [-62, -74, 124, 74] });
  for (const [a, b, c] of [[-62, -58, RED], [0, -74, BLU], [62, -58, RED]]) { x.fillStyle = c; x.fill(circ(a, b, 9)); x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(circ(a, b, 9)); } }); }
// stock-exchange building: pediment + columns (or o.win = window grid for a tower)
function exch(cx, by, w, h, col, name, p, o = {}) { pop(cx, by, p, () => { const ph = w * .3;
  sticker(poly([[-w / 2 - 16, -h + 4], [0, -h - ph], [w / 2 + 16, -h + 4]]), col, { edge: 11, sd: .6, bb: [-w / 2, -h - ph, w, ph] });
  sticker(rr(-w / 2, -h, w, h, 6), "#F5ECD7", { bb: [-w / 2, -h, w, h], edge: 12 });
  x.fillStyle = col; x.fill(rr(-w / 2, -h, w, 74, 6)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(rr(-w / 2, -h, w, 74, 6));
  T(name, 0, -h + 37 + 50 * .36, fitT(name, 50, w - 40), WHITE, { f: HD, al: "center", stroke: INK, sw: 7 });
  if (o.win) { const cols = 3, rows = o.rows || 4, gw = (w - 30) / cols, gh = (h - 74 - 70) / rows; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wp = rr(-w / 2 + 15 + gw * (c + .18), -h + 92 + gh * r, gw * .64, gh * .62, 5); x.fillStyle = WHITE; x.fill(wp); x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(wp); } }
  else { const n = o.cols || 4, cw = w / (n * 2 + 1); for (let i = 0; i < n; i++) { const cp = rr(-w / 2 + cw * (2 * i + 1), -h + 92, cw, h - 92 - 34, 6); x.fillStyle = WHITE; x.fill(cp); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(cp); } }
  sticker(rr(-w / 2 - 14, -30, w + 28, 30, 6), col, { edge: 8, sd: .4, shade: false });
  x.fillStyle = INK; x.fill(circ(0, -h - ph * .42, ph * .17)); x.fillStyle = WHITE; x.fill(circ(0, -h - ph * .42, ph * .1)); }); }
function nameCard(cx, cy, l1, l2, col, p, rot = 0) { card(cx, cy, 266, 108, WHITE, p, { r: 14, edge: 9, rot, shade: false, draw: () => { const s1 = fitT(l1, 31, 230); T(l1, 0, -8, s1, col, { f: HD, al: "center" }); T(l2, 0, 32, fitT(l2, 23, 232, BD), INK, { f: BD, al: "center" }); } }); }
function triFlag(cx, by, p) { if (p <= 0) return; const e = eo(p), hgt = 600 * e, wave = Math.sin(FR / 30 * 4) * 9; x.save(); x.translate(cx, by);
  x.fillStyle = "rgba(0,0,0,.4)"; x.fill(ell(10, 6, 34, 11));
  x.lineCap = "round"; x.lineWidth = 22; x.strokeStyle = WHITE; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -hgt); x.stroke(); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = "#9AA3B2"; x.stroke();
  if (e > .5) { const fw = 290 * eo((p - .5) * 2), fh = 192, top = -hgt + 6; const fp = new Path2D(); fp.moveTo(6, top); fp.bezierCurveTo(fw * .35, top - 16 + wave, fw * .7, top + 16 - wave, fw, top + wave * .5);
    fp.lineTo(fw, top + fh + wave * .5); fp.bezierCurveTo(fw * .7, top + fh + 16 - wave, fw * .35, top + fh - 16 + wave, 6, top + fh); fp.closePath();
    sticker(fp, "#FFFFFF", { edge: 10, sd: .7, shade: false, ink: 0 });
    x.save(); x.clip(fp); x.fillStyle = "#FFFFFF"; x.fillRect(0, top - 40, fw + 10, fh + 80);
    const band = (c, k0) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, top + fh * k0 - 30 * (k0 === 0)); for (let i = 0; i <= 20; i++) { const u = i / 20; x.lineTo(u * fw, top + fh * k0 - (k0 === 0 ? 40 : 0) + (k0 ? Math.sin(u * 3.1) * (wave * .5) * (u) : 0)); }
      for (let i = 20; i >= 0; i--) { const u = i / 20; x.lineTo(u * fw, top + fh * (k0 + 1 / 3) + (k0 > .5 ? 40 : Math.sin(u * 3.1) * (wave * .5) * u)); } x.closePath(); x.fill(); };
    band("#FF9933", 0); band("#138808", 2 / 3);
    if (fw > 150) { const ccx = fw * .5, ccy = top + fh / 2 + wave * .2, cr = fh * .125; x.strokeStyle = "#0A3A9A"; x.lineWidth = 4; x.stroke(circ(ccx, ccy, cr)); x.lineWidth = 1.6; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI; x.beginPath(); x.moveTo(ccx - Math.cos(a) * cr, ccy - Math.sin(a) * cr); x.lineTo(ccx + Math.cos(a) * cr, ccy + Math.sin(a) * cr); x.stroke(); } }
    x.restore(); x.lineWidth = 5; x.lineJoin = "round"; x.strokeStyle = INK; x.stroke(fp); }
  x.fillStyle = INK; x.fill(circ(0, -hgt - 6, 15)); x.fillStyle = YEL; x.fill(circ(0, -hgt - 6, 9)); x.restore(); }
function burst(cx, cy, r, col, txt, p, rot = 0) { pop(cx, cy, p, () => { x.rotate(rot); const pts = [], n = 14; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU, r0 = i % 2 ? r * .8 : r; pts.push([Math.cos(a) * r0, Math.sin(a) * r0]); }
  sticker(poly(pts), col, { edge: 12, bb: [-r, -r, 2 * r, 2 * r] }); x.rotate(-rot - .08); T(txt, 0, r * .2, fitT(txt, r * .62, r * 1.3), WHITE, { f: HD, al: "center", stroke: INK, sw: 9 }); }); }
const mktInner = () => { lab("BUY", -112, -362, 24, GRN, WHITE, 1); lab("SELL", 112, -362, 24, RED, WHITE, 1); slip(-112, -268, 124, 1, -.05); coinR(112, -264, 42, 1); };


// ---- Day 3 props ----
const BUYC = "#3DBB6E", SELC = "#F0605A", PPL = ["#8FB8DE", "#F4B183", "#B79CED"];
const UP = [[-240, 80], [-165, 40], [-100, 62], [-25, -5], [40, 22], [120, -50], [170, -32], [240, -95]];
const DN = [[-240, -90], [-165, -55], [-100, -78], [-25, -10], [40, -35], [120, 40], [170, 20], [240, 90]];
// small price chart on a white card; k = how much of the line is drawn
function chartCard(cx, cy, w, h, p, pts, k, col, rot = 0, title = "SHARE PRICE") { card(cx, cy, w, h, WHITE, p, { rot, r: 14, edge: 11, shade: false, draw: () => { const cp = rr(-w / 2, -h / 2, w, h, 14);
  x.save(); x.clip(cp); chartBg(w, h, title); x.restore(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(cp);
  const s = Math.min((w - 70) / 480, (h - 90) / 190); x.save(); x.translate(0, 16); x.scale(s, s); const tip = trace(pts, k, col, 9 / s); if (tip) dot(tip[0], tip[1], 12 / s, col, 1); x.restore(); } }); }
// zig-zag line: green on the way up, red on the way down
function zig(Z, kk, lw = 9) { let tip = null; for (let i = 1; i < Z.length; i++) { const u = cl(kk - (i - 1)); if (u <= 0) break; tip = trace([Z[i - 1], Z[i]], u, Z[i][1] < Z[i - 1][1] ? GRN : RED, lw); } return tip; }
// people popping in one by one: list of [x, baseY]
function crowd(list, s, col, t, t0, dt) { list.forEach(([a, b], i) => pop(a, b, P(t, t0 + i * dt, .4), () => figure(0, 0, s, Array.isArray(col) ? col[i % col.length] : col))); }
// two-pan balance; tilt in radians (+ = right side down); L / R draw the loads (origin = top centre of each pan)
function balance(cx, by, hgt, tilt, p, L, R) { pop(cx, by, p, () => { const A = 185, drop = 150;
  sticker(poly([[-95, 0], [-60, -34], [60, -34], [95, 0]]), "#4A5568", { edge: 9, sd: .5, shade: false });
  sticker(rr(-13, -hgt, 26, hgt - 30, 8), "#4A5568", { edge: 9, sd: .5, shade: false });
  const ends = [-1, 1].map(s => [s * A * Math.cos(tilt), -hgt + s * A * Math.sin(tilt)]);
  x.save(); x.lineCap = "round"; for (const [c, w] of [[WHITE, 30], [INK, 20], ["#C8935A", 11]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(ends[0][0], ends[0][1]); x.lineTo(ends[1][0], ends[1][1]); x.stroke(); } x.restore();
  ends.forEach(([ex, ey], i) => { x.save(); x.lineCap = "round"; for (const [c, w] of [[WHITE, 11], [INK, 5]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(ex, ey); x.lineTo(ex - 88, ey + drop); x.moveTo(ex, ey); x.lineTo(ex + 88, ey + drop); x.stroke(); } x.restore();
    const pan = new Path2D(); pan.moveTo(ex - 104, ey + drop); pan.lineTo(ex + 104, ey + drop); pan.quadraticCurveTo(ex + 70, ey + drop + 44, ex, ey + drop + 44); pan.quadraticCurveTo(ex - 70, ey + drop + 44, ex - 104, ey + drop); pan.closePath();
    sticker(pan, i ? RED : GRN, { edge: 9, sd: .5, shade: false });
    x.save(); x.translate(ex, ey + drop); (i ? R : L)(); x.restore(); });
  sticker(circ(0, -hgt, 22), YEL, { edge: 8, sd: .4, shade: false }); }); }
function newspaper(cx, cy, p, t, rot = -.04) { const w = 500, h = 400; card(cx, cy, w, h, "#FBF7EA", p, { rot, r: 10, edge: 12, draw: () => {
  x.fillStyle = INK; x.fill(rr(-w / 2 + 22, -h / 2 + 22, w - 44, 96, 6)); T("NEWS", 0, -h / 2 + 22 + 48 + 74 * .36, 74, WHITE, { f: HD, al: "center", ls: .06 });
  x.fillStyle = RED; x.fill(rr(-w / 2 + 22, -h / 2 + 134, 196, 46, 8)); T("BREAKING", -w / 2 + 120, -h / 2 + 157 + 28 * .36, 28, WHITE, { f: BD, al: "center" });
  x.fillStyle = "#3B4350"; x.fill(rr(-w / 2 + 232, -h / 2 + 142, 224, 14, 4)); x.fill(rr(-w / 2 + 232, -h / 2 + 164, 160, 14, 4));
  const bx = -w / 2 + 22, byy = -h / 2 + 200, bw = 210, bh = 172; x.fillStyle = "#E7EEF8"; x.fill(rr(bx, byy, bw, bh, 8)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(bx, byy, bw, bh, 8));
  x.save(); x.translate(bx + bw / 2, byy + bh / 2); x.scale(.38, .62); zig([[-240, 70], [-150, -40], [-70, 30], [20, -70], [110, 40], [220, -60]], eio(P(t, 27.3, 1.6)) * 5, 14); x.restore();
  x.fillStyle = "#9AA5B1"; for (let i = 0; i < 6; i++) x.fill(rr(bx + bw + 22, byy + 6 + i * 29, i === 5 ? 130 : 204, 13, 4)); } }); }
function speech(cx, cy, w, l1, l2, p) { if (p <= 0) return; pop(cx, cy, p, () => { const h = 172; sticker(poly([[60, h / 2 - 12], [150, h / 2 - 12], [128, h / 2 + 58]]), WHITE, { edge: 10, sd: .5, shade: false });
  sticker(rr(-w / 2, -h / 2, w, h, 40), WHITE, { edge: 12, shade: false }); x.fillStyle = WHITE; x.fill(poly([[66, h / 2 - 16], [144, h / 2 - 16], [128, h / 2 + 50]]));
  const s1 = fitT(l1, 34, w - 70), s2 = fitT(l2, 36, w - 70); T(l1, 0, -22 + s1 * .36, s1, INK, { f: HD, al: "center" }); T(l2, 0, 38 + s2 * .36, s2, GRN, { f: HD, al: "center" }); }); }
// company result sheet: expectation bar vs actual profit bar (grows at tBar), then a tick / cross
function resultCard(cx, cy, p, good, t, tBar, tMark, rot) { const w = 600, h = 262, col = good ? GRN : RED; card(cx, cy, w, h, WHITE, p, { rot, r: 16, edge: 12, shade: false, draw: () => { const cp = rr(-w / 2, -h / 2, w, h, 16);
  x.save(); x.clip(cp); x.fillStyle = BLU; x.fillRect(-w / 2, -h / 2, w, 66); x.restore(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(cp); x.beginPath(); x.moveTo(-w / 2, -h / 2 + 66); x.lineTo(w / 2, -h / 2 + 66); x.stroke();
  T("COMPANY RESULT", 0, -h / 2 + 33 + 32 * .36, 32, WHITE, { f: HD, al: "center" });
  const row = (yy, name, bw, val, c, tc) => { T(name, -278, yy + 11, 30, INK, { f: BD }); if (bw <= 0) return; const b = rr(-40, yy - 23, bw, 46, 8); x.fillStyle = c; x.fill(b); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(b); T(val, -40 + bw + 12, yy + 11, 30, tc, { f: BD }); };
  row(-22, "EXPECTATION", 120, "₹100 Cr", "#B8C1CE", INK);
  const g = eio(P(t, tBar, .9)); row(62, "PROFIT", (good ? 180 : 72) * g, good ? "₹150 Cr" : "₹60 Cr", col, col);
  if (good) tick(262, -22, 20, P(t, tMark, .4)); else redX(262, -22, 17, P(t, tMark, .4)); } }); }
function folder(cx, cy, p, t, t0) { pop(cx, cy, p, () => {
  sticker(poly([[-215, -150], [-215, -196], [-60, -196], [-28, -150]]), "#D9992B", { edge: 11, sd: .6, shade: false });
  sticker(rr(-215, -150, 430, 310, 18), "#D9992B", { edge: 12, shade: false });
  [[-118, -.08], [8, .03], [128, .1]].forEach(([a, r], i) => { const k = eo(P(t, t0 + i * .25, .6)); if (k > 0) fadeDo(k * 3, () => slip(a, lerp(-300, -138, k), 150, 1, r)); });
  sticker(rr(-215, -84, 430, 244, 18), "#F5C04A", { edge: 0, sd: 0, bb: [-215, -84, 430, 244] });
  card(-20, 40, 330, 136, WHITE, 1, { r: 14, edge: 0, shade: false, draw: () => { x.lineWidth = 4.5; x.strokeStyle = INK; x.stroke(rr(-165, -68, 330, 136, 14)); T("DEMAT", 0, -4, 50, BLU, { f: HD, al: "center" }); T("ACCOUNT", 0, 44, 33, INK, { f: HD, al: "center" }); } });
  x.save(); x.translate(178, -6); x.lineWidth = 9; x.strokeStyle = INK; x.beginPath(); x.arc(0, -16, 17, Math.PI, 0); x.stroke(); sticker(rr(-26, -16, 52, 44, 8), "#4A5568", { edge: 0, sd: 0, shade: false }); x.fillStyle = YEL; x.fill(circ(0, 4, 7)); x.restore(); }); }

// 1 · Day 3 title: why does the share price move?
at(0, t => {
  milestone(880, 1430, "3", "", P(t, -.3, .45), { w: 230, h: 330 });
  heading("SHARE KA PRICE", 700, 668, 42, BLU, WHITE, P(t, -.1, .4), -.03, 600);
  chip("UPAR-NEECHE KYUN?", 700, 792, 34, YEL, P(t, .25, .35), .03, 540);
  arrow(560, 1020, 560, 880, P(t, .5, .45), GRN, 16); arrow(680, 880, 680, 1020, P(t, .75, .45), RED, 16);
});
// 2 · recap Day 2: the stock market is the place where shares are bought and sold
at(1300, t => {
  chip("KAL · DAY 2 MEIN", 700, 660, 32, WHITE, P(t, 1.95, .35), -.03, 520);
  shop(700, 1430, 470, BLU, "STOCK MARKET", P(t, 2.98, .45), { ts: 42, inner: mktInner });
  chip("SHARES KI BUY-SELL", 700, 762, 30, YEL, P(t, 4.62, .35), .02, 520);
});
// 3 · the question: why does the price go up and down every day?
at(2600, t => {
  heading("SHARE KA PRICE", 700, 668, 40, PAPER, INK, P(t, 6.85, .4), -.03, 600);
  const Z = [[-250, 70], [-175, -55], [-105, 35], [-30, -80], [45, 55], [120, -45], [185, 60]];
  card(700, 990, 600, 380, WHITE, P(t, 7.2, .45), { r: 16, edge: 11, shade: false, rot: -.015, draw: (w, h) => { const cp = rr(-w / 2, -h / 2, w, h, 16); x.save(); x.clip(cp); chartBg(w, h, "SHARE PRICE"); x.restore(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(cp);
    const kk = eio(P(t, 8.07, 1.25)) * (Z.length - 1); x.save(); x.translate(-20, 20); x.scale(1, 1.25); const tip = zig(Z, kk); if (tip) dot(tip[0], tip[1] + (kk >= Z.length - 1 ? Math.sin(t * 5) * 5 : 0), 12, YEL, 1); x.restore(); } });
  chip("UPAR", 900, 838, 30, GRN, P(t, 8.3, .35), .04, 200); chip("NEECHE", 520, 1150, 30, RED, P(t, 8.55, .35), -.04, 240);
  heading("ROZ AISA KYUN?", 760, 1315, 38, RED, WHITE, P(t, 8.65, .4), .02, 470);
});
// 4 · the answer: demand and supply
at(3900, t => {
  stampF("ANSWER", 700, 672, 50, BLU, P(t, 10.05, .3), -.05, 420);
  const rock = Math.sin(t * 1.5) * .06 * P(t, 12.2, .8) - .13 * eio(P(t, 11.05, .45)) * (1 - eio(P(t, 11.65, .5)));
  balance(700, 1430, 590, rock, P(t, 10.3, .5), () => {
    pop(0, 0, P(t, 10.99, .4), () => { sticker(rr(-92, -112, 184, 110, 14), BUYC, { edge: 8, sd: .5, bb: [-92, -112, 184, 110] }); T("DEMAND", 0, -57 + 30 * .36, fitT("DEMAND", 30, 160), WHITE, { f: HD, al: "center", stroke: INK, sw: 6 }); });
  }, () => {
    pop(0, 0, P(t, 11.6, .4), () => { sticker(rr(-92, -112, 184, 110, 14), SELC, { edge: 8, sd: .5, bb: [-92, -112, 184, 110] }); T("SUPPLY", 0, -57 + 30 * .36, fitT("SUPPLY", 30, 160), WHITE, { f: HD, al: "center", stroke: INK, sw: 6 }); });
  });
  chip("BUYERS", 515, 1105, 30, GRN, P(t, 11.25, .35), -.03, 230); chip("SELLERS", 885, 1105, 30, RED, P(t, 11.85, .35), .03, 240);
});
// 5 · more buyers than sellers → price goes up
at(5200, t => {
  chip("BUYERS", 535, 662, 32, GRN, P(t, 12.95, .35), -.03, 260);
  crowd([[430, 860], [500, 860], [570, 860], [640, 860], [430, 1010], [500, 1010], [570, 1010], [640, 1010]], .56, BUYC, t, 13.2, .2);
  stampF("ZYADA", 535, 1068, 38, GRN, P(t, 14.85, .3), -.06, 260);
  lab("VS", 745, 850, 30, WHITE, INK, P(t, 15.6, .3), { mw: 120 });
  chip("SELLERS", 890, 662, 32, RED, P(t, 15.85, .35), .03, 250);
  crowd([[830, 860], [895, 860], [960, 860]], .56, SELC, t, 16.1, .22);
  stampF("KAM", 895, 925, 38, RED, P(t, 16.8, .3), .06, 200);
  chartCard(820, 1255, 380, 280, P(t, 17.2, .45), UP, eio(P(t, 17.6, 1.3)), GRN, .02);
  stampF("PRICE UPAR", 850, 1082, 34, GRN, P(t, 18.0, .3), -.04, 320);
  arrow(675, 1390, 675, 1200, P(t, 17.7, .6), GRN, 15);
});
// 6 · more sellers than buyers → price comes down
at(6500, t => {
  chip("BUYERS", 500, 662, 32, GRN, P(t, 19.25, .35), -.03, 260);
  crowd([[435, 860], [500, 860], [565, 860]], .56, BUYC, t, 19.35, .15);
  lab("VS", 650, 850, 30, WHITE, INK, P(t, 19.6, .3), { mw: 120 });
  chip("SELLERS", 860, 662, 32, RED, P(t, 19.5, .35), .03, 250);
  crowd([[755, 860], [825, 860], [895, 860], [965, 860], [755, 1010], [825, 1010], [895, 1010], [965, 1010]], .56, SELC, t, 19.7, .2);
  stampF("ZYADA", 860, 1068, 38, RED, P(t, 20.9, .3), .06, 260);
  chartCard(820, 1265, 380, 270, P(t, 21.4, .45), DN, eio(P(t, 21.8, 1.3)), RED, -.02);
  stampF("PRICE NEECHE", 520, 1010, 32, RED, P(t, 22.2, .3), -.05, 330);
  arrow(675, 1200, 675, 1390, P(t, 21.9, .6), RED, 15);
});
// 7 · why do the numbers of buyers and sellers change? news
at(7800, t => {
  chip("BUYERS", 545, 665, 32, GRN, P(t, 23.5, .35), -.03, 260); chip("SELLERS", 860, 665, 32, RED, P(t, 24.2, .35), .03, 260);
  const away = eio(P(t, 26.5, .5)), wob = Math.sin(t * 2.2) * 14;
  fadeDo(1 - away, () => { arrow(495, 900 + wob, 495, 770 + wob, P(t, 23.8, .4), GRN, 13); arrow(595, 770 - wob, 595, 900 - wob, P(t, 23.95, .4), GRN, 13);
    arrow(810, 770 + wob, 810, 900 + wob, P(t, 24.5, .4), RED, 13); arrow(910, 900 - wob, 910, 770 - wob, P(t, 24.65, .4), RED, 13); });
  const q = P(t, 25.2, .45); if (q > 0) { const k = back(q) * lerp(1, .5, away); x.save(); x.translate(lerp(700, 925, away), lerp(1090, 800, away)); x.rotate(Math.sin(t * 2.5) * .05); x.scale(k, k);
    sticker(circ(0, 0, 130), ORG, { bb: [-130, -130, 260, 260], edge: 15 }); T("?", 0, 76, 208, WHITE, { f: HD, al: "center", stroke: INK, sw: 13 }); x.restore(); }
  heading("KAM-ZYADA KYUN?", 720, 1300, 34, PAPER, INK, P(t, 25.3, .4) * (1 - P(t, 26.45, .25)), .02, 520);
  newspaper(700, 1075, P(t, 26.75, .5), t);
  stampF("BECAUSE: NEWS", 740, 1345, 40, RED, P(t, 27.4, .3), -.04, 480);
});
// 8 · a company's result comes out: profit is above expectation
at(9100, t => {
  chip("COMPANY KA RESULT", 700, 662, 32, WHITE, P(t, 29.25, .35), -.03, 540);
  company(850, 1430, 230, 290, P(t, 29.3, .45), { cols: 3, rows: 4 });
  resultCard(700, 870, P(t, 29.9, .45), true, t, 31.2, 32.4, -.015);
  stampF("EXPECTATION SE ZYADA", 700, 1045, 30, GRN, P(t, 32.5, .3), -.03, 590);
});
// 9 · people say "this company is doing well" and start buying → price up
at(10400, t => {
  crowd([[680, 1430], [815, 1430], [950, 1430]], .82, PPL, t, 33.5, .18);
  speech(700, 760, 610, "“BHAI, YEH COMPANY", "ACHHA KAR RAHI HAI!”", P(t, 34.7, .45));
  [680, 815, 950].forEach((a, i) => chip("BUY", a, 1198, 30, GRN, P(t, 36.95 + i * .25, .35), [-.05, .03, -.02][i], 130));
  chartCard(700, 1030, 560, 230, P(t, 37.9, .45), UP, eio(P(t, 38.35, .95)), GRN, -.015);
  stampF("PRICE UPAR!", 565, 940, 34, GRN, P(t, 38.5, .3), -.06, 330);
});
// 10 · bad result → people sell → price down
at(11700, t => {
  resultCard(700, 838, P(t, 39.95, .45), false, t, 40.4, 41.0, .015);
  stampF("RESULT KHARAB", 700, 666, 36, RED, P(t, 39.85, .3), -.03, 460);
  crowd([[680, 1430], [815, 1430], [950, 1430]], .82, PPL, t, 41.4, .15);
  [680, 815, 950].forEach((a, i) => chip("SELL", a, 1200, 28, RED, P(t, 41.75 + i * .25, .35), [.05, -.03, .02][i], 128));
  chartCard(700, 1068, 560, 190, P(t, 42.5, .45), DN, eio(P(t, 42.9, .95)), RED, .01);
  stampF("PRICE NEECHE!", 835, 1010, 32, RED, P(t, 43.1, .3), -.04, 340);
});
// 11 · so: no single person decides the price; buyers and sellers decide it together
at(13000, t => {
  heading("MATLAB KYA?", 700, 668, 42, YEL, INK, P(t, 44.55, .4), -.03, 520);
  const sw = eio(P(t, 48.2, .5));   // the lone "boss" shrinks to the corner when the crowd arrives
  const ax = lerp(700, 455, sw), ab = lerp(1130, 930, sw), as = lerp(1.25, .55, sw);
  pop(ax, ab, P(t, 45.55, .4), () => { figure(0, 0, as, "#B79CED"); crown(0, -232 * as, as * .95, P(t, 45.9, .4)); });
  fadeDo(1 - sw, () => { chip("EK INSAAN", 700, 1195, 32, WHITE, P(t, 46.0, .35), -.02, 330); stampF("DECIDE NAHI KARTA", 730, 1300, 34, RED, P(t, 47.5, .3), -.04, 500); });
  redX(ax, ab - 120 * as, 62 * as + 14, P(t, 47.25, .4));
  chip("BUYERS", 655, 800, 30, GRN, P(t, 48.6, .35), -.03, 215); chip("SELLERS", 900, 800, 30, RED, P(t, 49.1, .35), .03, 225);
  crowd([[595, 990], [657, 990], [719, 990]], .55, BUYC, t, 48.7, .14); crowd([[838, 990], [900, 990], [962, 990]], .55, SELC, t, 49.2, .14);
  arrow(660, 1025, 730, 1120, P(t, 49.8, .4), GRN, 10); arrow(900, 1025, 850, 1120, P(t, 49.95, .4), RED, 10);
  priceTag(800, 1215, BLU, "SHARE KA", "PRICE", P(t, 49.9, .45), -.03);
  stampF("MILKAR DECIDE ✓", 800, 1372, 36, GRN, P(t, 50.3, .3), -.03, 400);
});
// 12 · tomorrow, Day 4: what is a demat account?
at(14300, t => {
  heading("KAL · DAY 4", 700, 660, 42, BLU, WHITE, P(t, 51.8, .4), -.03, 520);
  pop(735, 1075, 1, () => { x.scale(1.12, 1.12); folder(0, 0, P(t, 52.9, .5), t, 53.85); });
  pop(955, 790, P(t, 54.3, .4), () => { x.rotate(Math.sin(t * 3) * .07); sticker(circ(0, 0, 58), ORG, { edge: 10, sd: .5 }); T("?", 0, 34, 92, WHITE, { f: HD, al: "center", stroke: INK, sw: 8 }); });
  chip("KYA HOTA HAI?", 800, 1345, 34, YEL, P(t, 54.35, .35), .02, 400);
});
// 13 · end: save + follow, profile on the wall
at(15600, t => {
  const wp = P(t, 55.35, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore(); }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 55.45, .35), { rot: -.02 });
  const p = P(t, 55.8, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 57.85, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 57.6) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  lab("SAVE 🔖", 875, 1150, 32, YEL, INK, P(t, 56.25, .3), { rot: .05, mw: 230 });
  lab("NEXT: DAY 4", 570, 1150, 32, WHITE, INK, P(t, 58.1, .3), { rot: -.05, mw: 340 });
  label("KAL MILTE HAIN 👋", 700, 1262, 38, GRN, WHITE, P(t, 58.65, .35), { rot: .03 });
  const d = P(t, 59.1, .4); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});


