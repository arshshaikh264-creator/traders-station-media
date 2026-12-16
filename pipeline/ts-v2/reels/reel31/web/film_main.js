// ---------- Reel 31 six-pack: "Trader group join" — themes map (A,B) / sci (C,D) / hd2d (E,F) ----------
let TH = "map", PAL = null, SCR = null, STARS = [], CITY = null, PX = null, PXC = null;
const THEMES = {
  map: { hd: "ArchivoWide", bt: "InterBold", scr: null, txt: WHITE, emY: YEL, emR: "#FF5A5F", sk: "rgba(8,10,14,.9)", big: 84, small: 50, barF: 17, topA: RED, topB: YEL,
    washA: "rgba(120,18,28,.42)", washB: null },
  sci: { hd: "UnboundedBlack", bt: "UnboundedSemi", scr: "Delafield", txt: "#F4F1FF", emY: "#2EE8FF", emR: "#FF3DCB", sk: "rgba(10,4,30,.92)", big: 70, small: 43, barF: 14, topA: "#FF3DCB", topB: "#2EE8FF",
    washA: "rgba(255,61,203,.10)", washB: "rgba(46,232,255,.05)" },
  hd2d: { hd: "Cormorant", bt: "Cormorant", scr: "Pinyon", txt: "#FFF3DA", emY: "#FFC857", emR: "#FF8A6A", sk: "rgba(18,10,28,.92)", big: 94, small: 60, barF: 22, topA: "#FFC857", topB: "#FFE7A8",
    washA: "rgba(255,140,60,.09)", washB: "rgba(50,70,160,.10)" },
};
const CY = "#2EE8FF", MG = "#FF3DCB", NEON_G = "#39FF9F", GOLD = "#E8C77A", CREAM = "#FFF3DA", RPG = "#121735";

function poseAt(t) { const PS = TL.pose; let i = 0; for (let k = 0; k < PS.length; k++) if (t >= PS[k][0]) i = k; const cur = PS[i], prev = PS[Math.max(0, i - 1)], k = eio(P(t, cur[0], .22));
  return { arms: [lerp(prev[1][0], cur[1][0], k), lerp(prev[1][1], cur[1][1], k)], hands: k > .6 ? cur[2] : prev[2], mid: k > .6 ? cur[3] : prev[3], extra: cur[4], since: t - cur[0] }; }
function talking(t) { for (const [a, b] of TL.words) if (t >= a && t < b) { const u = (t - a) / (b - a); return .35 + .65 * Math.abs(Math.sin(u * Math.PI * 2)); } return 0; }

// ---------- theme pills / marks ----------
function pill(s, cx, cy, sz, kind, p, rot = -.03) {
  if (p <= 0) return;
  if (TH === "map") { const c = { warn: [RED, WHITE], ok: [GRN, WHITE], info: [WHITE, INK], handle: [YEL, INK], mark: [YEL, INK] }[kind]; label(s, cx, cy, sz, c[0], c[1], p, { f: kind === "warn" || kind === "mark" ? HD : BD, rot }); return; }
  const f = TH === "sci" ? HD : HD, w = tw(s, sz, f, .02) + sz * 1.2, h = sz * 1.6, k = back(p);
  x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
  if (TH === "sci") { const col = { warn: MG, ok: NEON_G, info: CY, handle: "#FFE45C", mark: "#FFE45C" }[kind];
    x.fillStyle = "rgba(12,8,40,.82)"; x.fill(rr(-w / 2, -h / 2, w, h, h / 2)); x.shadowColor = col; x.shadowBlur = 26; x.lineWidth = 5; x.strokeStyle = col; x.stroke(rr(-w / 2, -h / 2, w, h, h / 2));
    x.shadowBlur = 18; T(s, 0, sz * .36, sz, col, { f, al: "center", ls: .02 }); }
  else { const col = { warn: "#FF8A6A", ok: "#9BE39B", info: CREAM, handle: "#FFC857", mark: "#FFC857" }[kind];
    x.fillStyle = "rgba(0,0,0,.45)"; x.fill(rr(-w / 2 + 6, -h / 2 + 9, w, h, 10)); x.fillStyle = RPG; x.fill(rr(-w / 2, -h / 2, w, h, 10));
    x.lineWidth = 5; x.strokeStyle = GOLD; x.stroke(rr(-w / 2, -h / 2, w, h, 10)); x.lineWidth = 2; x.stroke(rr(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 6));
    x.shadowColor = col; x.shadowBlur = 14; T(s, 0, sz * .34, sz * 1.08, col, { f, al: "center", ls: .02 }); }
  x.restore();
}

// ---------- checklist card ----------
function checklist(c, t, a0, alpha) {
  if (!c) return; const p = P(t, a0 + .1, .35); if (p <= 0) return; const rh = TH === "hd2d" ? 68 : 64, w = TH === "sci" ? 500 : 470, h = 86 + c.rows.length * rh, X = 70, Y = 1110;
  x.save(); x.globalAlpha *= alpha; x.translate(X + w / 2, Y + h / 2); x.rotate(TH === "map" ? -.025 : 0); const k = back(p); x.scale(k, k); x.translate(-w / 2, -h / 2);
  let titleCol = RED, txtOn = INK, txtOff = "#5B6270", ringOff = WHITE, done_c = GRN, ink = INK, rowF = BT, rowSz = 32;
  if (TH === "map") { sticker(rr(0, 0, w, h, 22), PAPER, { bb: [0, 0, w, h], edge: 12 }); T(c.title, 28, 52, 30, RED, { f: HD, ls: .04 }); }
  else if (TH === "sci") {
    x.save(); x.fillStyle = "rgba(14,18,62,.74)"; x.fill(rr(0, 0, w, h, 18)); x.clip(rr(0, 0, w, h, 18)); x.fillStyle = "rgba(46,232,255,.07)"; for (let yy = (FR * 1.5) % 8; yy < h; yy += 8) x.fillRect(0, yy, w, 2);
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "rgba(46,232,255,.18)"); g.addColorStop(1, "rgba(255,61,203,.10)"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.restore();
    x.save(); x.shadowColor = CY; x.shadowBlur = 28; x.lineWidth = 4; x.strokeStyle = CY; x.stroke(rr(0, 0, w, h, 18)); x.restore();
    for (const [a, b] of [[0, 0], [w, 0], [0, h], [w, h]]) { x.save(); x.fillStyle = MG; x.shadowColor = MG; x.shadowBlur = 14; x.fillRect(a - 7, b - 7, 14, 14); x.restore(); }
    x.save(); x.shadowColor = MG; x.shadowBlur = 16; T(c.title, 28, 50, 24, MG, { f: HD, ls: .06 }); x.restore();
    txtOn = "#E8F6FF"; txtOff = "rgba(200,220,255,.55)"; ringOff = "rgba(10,10,40,.8)"; done_c = NEON_G; ink = CY; rowF = BT; rowSz = 24;
  } else {
    x.fillStyle = "rgba(0,0,0,.45)"; x.fill(rr(8, 12, w, h, 12)); x.fillStyle = "rgba(18,23,53,.94)"; x.fill(rr(0, 0, w, h, 12));
    x.lineWidth = 6; x.strokeStyle = GOLD; x.stroke(rr(0, 0, w, h, 12)); x.lineWidth = 2; x.stroke(rr(11, 11, w - 22, h - 22, 6));
    x.save(); x.shadowColor = "#FFC857"; x.shadowBlur = 12; T(c.title, 30, 56, 36, "#FFC857", { f: HD, ls: .06 }); x.restore();
    txtOn = CREAM; txtOff = "rgba(255,243,218,.5)"; ringOff = "#0C1030"; done_c = "#6FD08C"; ink = GOLD; rowF = BT; rowSz = 36;
  }
  c.rows.forEach(([s, tk, xt], i) => { const y = 92 + i * rh; const done = tk >= 0 && t >= tk || tk === 0, crossed = tk === -2 && t >= (xt || 0);
    x.lineWidth = 4; x.strokeStyle = ink; x.fillStyle = done ? done_c : crossed ? (TH === "sci" ? MG : RED) : ringOff; x.fill(circ(46, y + 12, 17)); x.stroke(circ(46, y + 12, 17));
    if (done) { x.save(); x.strokeStyle = WHITE; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(38, y + 12); x.lineTo(44, y + 19); x.lineTo(55, y + 4); x.stroke(); x.restore(); }
    if (crossed) { x.save(); x.strokeStyle = WHITE; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(39, y + 5); x.lineTo(53, y + 19); x.moveTo(53, y + 5); x.lineTo(39, y + 19); x.stroke(); x.restore(); }
    T(s, 80, y + 24, rowSz, done ? txtOn : txtOff, { f: rowF });
    if (done && tk > 0) { const u = eo(P(t, tk, .35)); x.save(); x.strokeStyle = done_c; if (TH === "sci") { x.shadowColor = done_c; x.shadowBlur = 10; } x.lineWidth = 5; x.beginPath(); x.moveTo(80, y + 40); x.lineTo(80 + (w - 120) * u, y + 40); x.stroke(); x.restore(); }
    if (crossed) { x.save(); x.strokeStyle = TH === "sci" ? MG : RED; x.lineWidth = 5; x.beginPath(); x.moveTo(78, y + 14); x.lineTo(78 + tw(s, rowSz, rowF) + 4, y + 14); x.stroke(); x.restore(); }
  });
  x.restore();
}

// ---------- karaoke caps text ----------
function textBlock(b, t, alpha) {
  const X0 = 70, maxw = 940, Y0 = 360; let X = X0, Y = Y0, lineH = 0; const items = [];
  for (const w of b.words) { const big = !!w.e, sz = big ? PAL.big : PAL.small, f = HD, ww = tw(w.w, sz, f, .01);
    if (X + ww > X0 + maxw) { Y += lineH + 10; X = X0; lineH = 0; } items.push({ w, sz, f, X, Y, ww }); X += ww + (TH === "sci" ? 16 : 18); lineH = Math.max(lineH, sz); }
  const lines = {}; items.forEach(it => { lines[it.Y] = Math.max(lines[it.Y] || 0, it.sz); });
  let acc = Y0, keys = Object.keys(lines).map(Number).sort((a, b) => a - b), base = {}; keys.forEach(k => { acc += lines[k] * (TH === "hd2d" ? .74 : .82); base[k] = acc; acc += TH === "hd2d" ? 12 : 16; });
  x.save(); x.globalAlpha *= alpha;
  for (const it of items) { const p = P(t, it.w.s - .04, .16); if (p <= 0) continue; const e = eo(p), yb = base[it.Y];
    const col = it.w.e === "y" ? PAL.emY : it.w.e === "r" ? PAL.emR : PAL.txt;
    x.save(); x.translate(it.X, yb + (1 - e) * 22); x.globalAlpha *= e; if (it.w.e) { const k = 1 + .18 * (1 - eo(P(t, it.w.s, .25))); x.scale(k, k); }
    T(it.w.w, 0, 0, it.sz, col, { f: it.f, ls: .01, stroke: PAL.sk, sw: it.sz * .16 });
    if (TH !== "map" && it.w.e) { x.save(); x.globalCompositeOperation = "lighter"; x.shadowColor = col; x.shadowBlur = TH === "sci" ? 30 : 20; x.globalAlpha *= .55; T(it.w.w, 0, 0, it.sz, col, { f: it.f, ls: .01 }); x.restore(); }
    x.restore(); }
  x.restore();
}
function topBar(t) { const segs = ["UPDATE", "FOLLOW", "JOIN", "APPROVE"], st = TL.topst, X0 = 70, w = 940, gap = 14, sw = (w - gap * 3) / 4;
  segs.forEach((s, i) => { const X = X0 + i * (sw + gap), fill = cl((t - st[i]) / (st[i + 1] - st[i])); x.fillStyle = "rgba(255,253,247,.18)"; x.fill(rr(X, 236, sw, 9, 5));
    x.save(); if (TH === "sci") { x.shadowColor = i === 0 ? PAL.topA : PAL.topB; x.shadowBlur = 12; } x.fillStyle = i === 0 ? PAL.topA : PAL.topB; x.fill(rr(X, 236, sw * fill, 9, 5)); x.restore();
    T(s, X, 228, PAL.barF, fill > 0 ? "rgba(255,253,247,.95)" : "rgba(255,253,247,.45)", { f: HD, ls: .08 }); }); }
function tag(s, t, a0) { const p = eo(P(t, a0, .3)); if (p <= 0) return; x.save(); x.globalAlpha *= p; const sz = TH === "hd2d" ? 28 : TH === "sci" ? 19 : 22, w = tw(s, sz, HD, .08) + 36;
  if (TH === "map") { x.fillStyle = RED; x.fill(rr(70, 280, w, 40, 20)); x.lineWidth = 3; x.strokeStyle = WHITE; x.stroke(rr(70, 280, w, 40, 20)); T(s, 88, 308, sz, WHITE, { f: HD, ls: .08 }); }
  else if (TH === "sci") { x.fillStyle = "rgba(255,61,203,.18)"; x.fill(rr(70, 280, w, 40, 20)); x.shadowColor = MG; x.shadowBlur = 16; x.lineWidth = 3; x.strokeStyle = MG; x.stroke(rr(70, 280, w, 40, 20)); T(s, 88, 308, sz, "#FFD6F5", { f: HD, ls: .08 }); }
  else { x.fillStyle = RPG; x.fill(rr(70, 276, w, 46, 6)); x.lineWidth = 3; x.strokeStyle = GOLD; x.stroke(rr(70, 276, w, 46, 6)); T(s, 88, 308, sz, "#FFC857", { f: HD, ls: .08 }); }
  x.restore(); }
function bgWord(s, t, a0, alpha, alt) { const u = t - a0; x.save(); x.globalAlpha *= alpha * .9; x.textBaseline = "alphabetic";
  if (TH === "map") { setF(400, HD); x.letterSpacing = "-8px"; x.fillStyle = alt ? "rgba(255,90,95,.16)" : "rgba(255,210,63,.11)"; x.fillText(s.toUpperCase(), 60 - u * 38, 1090); }
  else if (TH === "sci") { setF(340, SCR); x.fillStyle = alt ? "rgba(255,61,203,.30)" : "rgba(46,232,255,.24)"; x.shadowColor = alt ? MG : CY; x.shadowBlur = 40; x.fillText(s, 40 - u * 30, 1080); }
  else { setF(300, SCR); x.fillStyle = "rgba(255,200,87,.22)"; x.shadowColor = "#FFB347"; x.shadowBlur = 30; x.fillText(s, 40 - u * 26, 1060); }
  x.restore(); }

// ---------- Sci-Fi Toon background: neon space, starfield, nebula, ringed planet, purple perspective grid ----------
function sciBG(t) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#06021A"); g.addColorStop(.6, "#140838"); g.addColorStop(1, "#240B4C"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (const [cx, cy, r, c] of [[860 + Math.sin(t * .2) * 40, 620, 620, "rgba(255,61,203,.20)"], [160, 1050 + Math.cos(t * .17) * 40, 560, "rgba(46,232,255,.13)"], [600, 160, 520, "rgba(120,60,255,.16)"]]) {
    const rg = x.createRadialGradient(cx, cy, 0, cx, cy, r); rg.addColorStop(0, c); rg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = rg; x.fillRect(0, 0, W, H); }
  for (const s of STARS) { const y = (s.y + t * 10 * s.z) % 1300, a = .35 + .65 * Math.abs(Math.sin(t * 1.7 + s.ph)); x.globalAlpha = a; x.fillStyle = s.c; x.fillRect(s.x, y, s.r, s.r);
    if (s.r > 3.2) { x.fillRect(s.x - 6, y + s.r / 2 - 1, s.r + 12, 2); x.fillRect(s.x + s.r / 2 - 1, y - 6, 2, s.r + 12); } }
  x.globalAlpha = 1;
  // ringed planet (cartoon outline + glow)
  x.save(); x.translate(930, 760 + Math.sin(t * .6) * 8); x.rotate(-.35);
  x.lineWidth = 8; x.strokeStyle = "rgba(46,232,255,.75)"; x.shadowColor = CY; x.shadowBlur = 20; x.beginPath(); x.ellipse(0, 0, 170, 42, 0, Math.PI, Math.PI * 2); x.stroke();
  x.shadowBlur = 30; x.shadowColor = MG; const pg = x.createLinearGradient(-90, -90, 90, 90); pg.addColorStop(0, "#FF7AE0"); pg.addColorStop(1, "#5B1FA8"); x.fillStyle = pg; x.fill(circ(0, 0, 92));
  x.shadowBlur = 0; x.lineWidth = 7; x.strokeStyle = "#12052B"; x.stroke(circ(0, 0, 92)); x.fillStyle = "rgba(255,255,255,.25)"; x.fill(ell(-30, -38, 30, 16, -.5));
  x.lineWidth = 8; x.strokeStyle = "rgba(46,232,255,.85)"; x.shadowColor = CY; x.shadowBlur = 20; x.beginPath(); x.ellipse(0, 0, 170, 42, 0, 0, Math.PI); x.stroke(); x.restore();
  // perspective grid
  const y0 = 1300; x.fillStyle = "#12052B"; x.fillRect(0, y0, W, H - y0);
  const hg = x.createLinearGradient(0, y0 - 90, 0, y0 + 40); hg.addColorStop(0, "rgba(255,61,203,0)"); hg.addColorStop(.7, "rgba(255,61,203,.55)"); hg.addColorStop(1, "rgba(255,61,203,0)"); x.fillStyle = hg; x.fillRect(0, y0 - 90, W, 130);
  x.save(); x.beginPath(); x.rect(0, y0, W, H - y0); x.clip(); x.strokeStyle = "rgba(170,90,255,.75)"; x.lineWidth = 3; x.shadowColor = "#B05BFF"; x.shadowBlur = 12;
  for (let i = -14; i <= 14; i++) { x.beginPath(); x.moveTo(540 + i * 40, y0); x.lineTo(540 + i * 260, H); x.stroke(); }
  const n = 12, fr = (t * .8) % 1; for (let k = 0; k < n; k++) { const u = (k + fr) / n, y = y0 + (H - y0) * u * u; x.globalAlpha = .3 + .7 * u; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
  x.restore(); x.lineWidth = 4; x.strokeStyle = "rgba(255,120,230,.9)"; x.save(); x.shadowColor = MG; x.shadowBlur = 20; x.beginPath(); x.moveTo(0, y0); x.lineTo(W, y0); x.stroke(); x.restore();
}

// ---------- HD-2D background: pixel-art city diorama (pixel layers, tilt-shift DOF, bloom, light shafts) ----------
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
function hdBG(t) {
  const g = x.createLinearGradient(0, 0, 0, 1460); g.addColorStop(0, "#151233"); g.addColorStop(.45, "#3A2559"); g.addColorStop(.78, "#A2507A"); g.addColorStop(1, "#F08E5A"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // sun + bloom
  const sx = 760, sy = 1230; let rg = x.createRadialGradient(sx, sy, 0, sx, sy, 520); rg.addColorStop(0, "rgba(255,220,150,.75)"); rg.addColorStop(.25, "rgba(255,170,100,.35)"); rg.addColorStop(1, "rgba(255,120,80,0)");
  x.fillStyle = rg; x.fillRect(0, 0, W, H); x.fillStyle = "#FFE6B0"; x.fill(circ(sx, sy, 70));
  // pixel clouds
  x.save(); x.imageSmoothingEnabled = false; x.fillStyle = "rgba(255,200,190,.20)"; for (let i = 0; i < 6; i++) { const cx = ((i * 260 + t * 8 * (1 + i % 3)) % 1500) - 200, cy = 820 + (i % 3) * 70; for (let k = 0; k < 5; k++) x.fillRect(cx + k * 24, cy - (k % 2) * 8, 64, 16); } x.restore();
  const C = CITY, draw = (cv, sp, blur, a = 1) => { const off = ((t * sp) % (C.WW * PXS / 2)); x.save(); x.imageSmoothingEnabled = false; x.globalAlpha = a; if (blur) x.filter = `blur(${blur}px)`; x.drawImage(cv, -off, 0, C.WW * PXS, C.HH * PXS); x.restore(); };
  draw(C.far, 3, 5, .95);
  // haze between layers (depth)
  const hz = x.createLinearGradient(0, 900, 0, 1400); hz.addColorStop(0, "rgba(240,142,90,0)"); hz.addColorStop(1, "rgba(240,142,90,.28)"); x.fillStyle = hz; x.fillRect(0, 900, W, 500);
  draw(C.mid, 6, 0); draw(C.street, 9, 0);
  // bloom: blurred additive glow layer
  x.save(); x.globalCompositeOperation = "lighter"; const off = ((t * 6) % (C.WW * PXS / 2)); x.filter = "blur(16px)"; x.globalAlpha = .9; x.drawImage(C.glow, -off, 0, C.WW * PXS, C.HH * PXS);
  x.filter = "blur(5px)"; x.globalAlpha = .6; x.drawImage(C.glow, -off, 0, C.WW * PXS, C.HH * PXS); x.restore();
  // light shafts
  x.save(); x.globalCompositeOperation = "screen"; for (let i = 0; i < 4; i++) { const a = .07 + .04 * Math.sin(t * .8 + i * 1.7), x0 = 520 + i * 170;
    const lg = x.createLinearGradient(x0, 0, x0 - 520, 1500); lg.addColorStop(0, `rgba(255,226,170,${a * 2})`); lg.addColorStop(1, "rgba(255,226,170,0)"); x.fillStyle = lg;
    x.beginPath(); x.moveTo(x0, -40); x.lineTo(x0 + 70 + i * 10, -40); x.lineTo(x0 - 380, 1500); x.lineTo(x0 - 560, 1500); x.closePath(); x.fill(); } x.restore();
  // tilt-shift foreground blur (depth of field)
  draw(C.fg, 14, 12, .95);
  const vg = x.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, "rgba(10,8,26,.55)"); vg.addColorStop(1, "rgba(10,8,26,0)"); x.fillStyle = vg; x.fillRect(0, 0, W, 640);
  // dust motes
  for (let i = 0; i < 26; i++) { const r = rngL(i * 13 + 5), px = (r() * W + t * 14 * (r() + .3)) % W, py = 600 + r() * 900 + Math.sin(t + i) * 20; x.fillStyle = `rgba(255,230,180,${.25 + .35 * Math.abs(Math.sin(t * 1.3 + i))})`; x.fillRect(px, py, 4, 4); }
}

export function init(ctx, tl, dp) { x = ctx; TL = tl; DP = dp; TH = tl.theme; PAL = THEMES[TH]; HD = PAL.hd; BT = PAL.bt; SCR = PAL.scr;
  HT = mkDots("rgba(0,0,0,1)", 7, 2.2); HTL = mkDots("rgba(255,255,255,.07)", 11, 3);
  if (TH === "sci") { const r = rngL(77); for (let i = 0; i < 240; i++) STARS.push({ x: r() * W, y: r() * 1300, z: .2 + r(), r: r() < .08 ? 4 : 1.5 + r() * 2, ph: r() * 7, c: r() < .2 ? "#9FF4FF" : r() < .35 ? "#FFB8F0" : "#FFFFFF" }); }
  if (TH === "hd2d") { CITY = buildCity(); PX = document.createElement("canvas"); PX.width = W / HPX; PX.height = H / HPX; PXC = PX.getContext("2d", { willReadFrequently: true }); }
}
function drawHost(t, ps) {
  const hb = Math.sin(t * 2.4) * 4, hx = 790, hy = 1760;
  const o = { arms: ps.arms, hands: ps.hands, mid: ps.mid, talk: talking(t), brow: ps.extra === "?" ? 8 : ps.extra === "!" ? 12 : 0, hs: 80 };
  if (TH === "sci") { const rg = x.createRadialGradient(hx, hy - 330, 20, hx, hy - 330, 460); rg.addColorStop(0, "rgba(46,232,255,.30)"); rg.addColorStop(.6, "rgba(255,61,203,.12)"); rg.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = rg; x.fillRect(hx - 480, hy - 800, 960, 960);
    x.save(); x.shadowColor = CY; x.shadowBlur = 24; x.lineWidth = 6; x.strokeStyle = "rgba(46,232,255,.9)"; x.stroke(ell(hx, hy + 6, 190, 34)); x.restore(); }
  if (TH === "hd2d") { x.fillStyle = "rgba(10,6,20,.45)"; x.fill(ell(hx, hy + 8, 170, 26));
    let BM = null; BADGE_CB = m => { BM = m; }; const save = x; x = PXC; x.setTransform(1 / HPX, 0, 0, 1 / HPX, 0, 0); x.clearRect(0, 0, W, H); host(hx, hy + hb, 1.62, t, o); x = save; BADGE_CB = null;
    const id = PXC.getImageData(0, 0, PX.width, PX.height), d = id.data; for (let i = 3; i < d.length; i += 4) { if (d[i] < 120) { d[i] = 0; } else if (d[i] < 255) { const k = 255 / d[i]; d[i - 3] = Math.min(255, d[i - 3] * k); d[i - 2] = Math.min(255, d[i - 2] * k); d[i - 1] = Math.min(255, d[i - 1] * k); d[i] = 255; } } PXC.putImageData(id, 0, 0);
    x.save(); x.imageSmoothingEnabled = false; x.drawImage(PX, 0, 0, W, H); x.restore();
    if (BM) { x.save(); x.setTransform(new DOMMatrix().scale(SS * HPX).multiply(BM)); x.fillStyle = WHITE; x.fill(rr(-60, -23, 120, 48, 4)); x.lineWidth = 3.5; x.strokeStyle = INK; x.stroke(rr(-60, -23, 120, 48, 4));
      T("TRADE WITH", 0, -5, 12, INK, { f: BD, al: "center", ls: .04 }); T("ARSHAD", 0, 18, 21, RED, { f: HD, al: "center" }); x.restore(); }
    const rg = x.createRadialGradient(hx - 120, hy - 560, 10, hx - 120, hy - 560, 300); rg.addColorStop(0, "rgba(255,210,140,.18)"); rg.addColorStop(1, "rgba(0,0,0,0)"); x.save(); x.globalCompositeOperation = "screen"; x.fillStyle = rg; x.fillRect(hx - 500, hy - 900, 800, 800); x.restore();
    return; }
  host(hx, hy + hb, 1.62, t, o);
}
export function frame(f) {
  FR = f; const t = f / TL.fps; x.setTransform(SS, 0, 0, SS, 0, 0); x.clearRect(0, 0, W, H);
  const B = TL.blocks; let bi = 0; for (let i = 0; i < B.length; i++) if (t >= B[i].a) bi = i;
  const alt = i => TL.wash.includes(i) ? 1 : 0, rk = eio(P(t, B[bi].a, .35)), rw = lerp(alt(Math.max(0, bi - 1)), alt(bi), rk);
  if (TH === "map") { const drift = bi * 380 + (t - B[bi].a) * 30; mapBG(drift, -bi * 60, .9); x.fillStyle = `rgba(120,18,28,${.42 * rw})`; x.fillRect(0, 0, W, H); }
  else if (TH === "sci") { sciBG(t); x.fillStyle = PAL.washA; x.globalAlpha = rw; x.fillRect(0, 0, W, H); x.globalAlpha = 1 - rw; x.fillStyle = PAL.washB; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
  else { hdBG(t); x.fillStyle = PAL.washA; x.globalAlpha = rw; x.fillRect(0, 0, W, H); x.globalAlpha = 1 - rw; x.fillStyle = PAL.washB; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
  for (const [i, al] of [[bi - 1, 1 - rk], [bi, rk]]) if (i >= 0 && al > 0) bgWord(B[i].bg, t, B[i].a, al, alt(i));
  topBar(t);
  const out = bi > 0 ? 1 - eo(P(t, B[bi].a - .02, .12)) : 0; if (out > 0) textBlock(B[bi - 1], t, out); textBlock(B[bi], t, 1);
  tag(B[bi].tag, t, B[bi].a);
  const CD = TL.cards; if (bi > 0 && out > 0) checklist(CD[bi - 1], t, B[bi - 1].a, out); checklist(CD[bi], t, B[bi].a, 1);
  const ps = poseAt(t); drawHost(t, ps);
  const mk = eo(P(ps.since, .05, .3));
  if (ps.extra === "?" && mk > 0) pill("?", 960, 940, 60, "mark", mk, .15);
  if (ps.extra === "!" && mk > 0) pill("!", 610, 950, 64, "mark", mk, -.12);
  if (ps.extra === "hearts") for (let i = 0; i < 4; i++) { const u = (ps.since * .7 + i * .27) % 1; x.save(); x.globalAlpha *= (1 - u) * cl(ps.since * 3); emoji(TH === "sci" ? "💜" : TH === "hd2d" ? "✨" : "❤️", 640 + i * 90 + Math.sin(u * 6 + i) * 20, 980 - u * 260, 54); x.restore(); }
  for (const [s, kind, a, b] of TL.labels) { const p = P(t, a, .3) * (1 - P(t, b, .2)); if (p <= 0) continue;
    if (kind === "handle") pill(s, 300, 1520, 40, kind, p); else pill(s, 300, 1000, kind === "warn" ? 64 : 42, kind, p, kind === "warn" ? -.08 : -.03); }
  if (t < .2) { x.fillStyle = `rgba(0,0,0,${1 - t / .2})`; x.fillRect(0, 0, W, H); }
}
