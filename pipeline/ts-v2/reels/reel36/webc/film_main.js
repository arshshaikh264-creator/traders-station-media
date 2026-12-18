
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
  [-0.55, 0.05, 0, 1], [8.3, 8.8, 1300, 1], [13.6, 14.1, 2600, 1], [18.1, 18.6, 3900, 1], [24.0, 24.4, 3900, 1.03], [30.8, 31.3, 5200, 1],
  [32.9, 33.4, 6400, 1], [39.4, 39.9, 7600, 1], [43.6, 44.1, 8800, 1], [49.5, 50.0, 10000, 1], [60.2, 60.7, 11200, 1], [64.3, 64.8, 12500, 1],
  [70.4, 70.9, 13800, 1], [80.0, 80.5, 14960, 1], [85.0, 85.5, 15560, 1], [88.1, 88.6, 16160, 1], [92.4, 92.9, 17600, 1], [95.9, 96.4, 18900, 1], [102.3, 102.8, 20200, 1]];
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
// Reel 36 · Day 3 "Pip kya hai?" (body clock t)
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
function ticker(cx, cy, w, pair, a, b, hi, p, sw, t) { // price display; digit index hi flips from a to b at time sw
  if (p <= 0) return; card(cx, cy, w, 260, "#101418", p, { r: 22, edge: 12, draw: () => {
    T(pair, 0, -72, 34, "#B6BDC8", { f: HD, al: "center" }); const s = t < sw ? a : b, n = s.length, cw = (w - 80) / n;
    for (let i = 0; i < n; i++) { const X = -((n - 1) / 2) * cw + i * cw, on = i === hi, fl = on ? P(t, sw, .25) : 0;
      if (s[i] !== ".") { x.fillStyle = on ? (t >= sw ? GRN : "#2A2F37") : "#2A2F37"; x.fill(rr(X - cw / 2 + 4, -40, cw - 8, 110, 10)); if (on) { x.lineWidth = 5; x.strokeStyle = YEL; x.stroke(rr(X - cw / 2 + 4, -40, cw - 8, 110, 10)); } }
      x.save(); x.translate(X, 15); x.scale(1, on && fl > 0 && fl < 1 ? Math.abs(Math.cos(fl * Math.PI)) : 1); T(s[i], 0, 32, 84, WHITE, { f: HD, al: "center" }); x.restore(); } } }); }
function ruler(cx, cy, w, n, p, lit) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  sticker(rr(-w / 2, -40, w, 80, 10), YEL, { bb: [-w / 2, -40, w, 80], edge: 8 }); x.lineWidth = 4; x.strokeStyle = INK;
  for (let i = 0; i <= n; i++) { const X = -w / 2 + 20 + i * (w - 40) / n; x.beginPath(); x.moveTo(X, -40); x.lineTo(X, i % 5 ? -16 : 4); x.stroke(); }
  if (lit > 0) { const X = -w / 2 + 20, d = (w - 40) / n; x.fillStyle = `rgba(230,57,70,${.55 * lit})`; x.fill(rr(X, -40, d, 80, 4)); } x.restore(); }

// A · Day 3 milestone, "aaj itne pips kamaaye" chatter, first question: pip kya hai?
at(0, t => {
  milestone(820, 1430, "3", "", P(t, .15, .45), { w: 280, h: 400 });
  arrowSign(520, 1060, 260, 80, RED, "ZERO SE", P(t, .6, .35), 1);
  bubble(720, 760, 620, 210, "AAJ ITNE PIPS KAMAAYE!", P(t, 4.5, .4) * (1 - P(t, 6.6, .25)), { ts: 34, tail: [[620, 880, 18], [590, 920, 11]] });
  label("SAWAAL #1", 820, 1010, 36, YEL, INK, P(t, 6.4, .35), { rot: .08 });
  heading("PIP HOTA KYA HAI?", 700, 690, 46, PAPER, INK, P(t, 7.4, .4));
});
// B · the pip formula: price ka sabse chhota standard move
at(1300, t => {
  chalkboard(700, 860, 660, 440, P(t, 8.7, .45), () => {
    T("Pip formula", 0, -120, 60, WHITE, { f: HD, al: "center" });
    x.save(); x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = "rgba(255,253,247,.7)"; x.beginPath(); x.moveTo(-220, -90); x.lineTo(220 * (2 * eo(P(t, 9.2, .6)) - 1), -90); x.stroke(); x.restore();
    const a = P(t, 10.1, .3); if (a > 0) card(-215, -10, 150, 86, YEL, a, { r: 16, edge: 9, draw: () => T("PIP =", 0, 16, 40, INK, { f: HD, al: "center" }) });
    const b = P(t, 10.9, .3); if (b > 0) { x.save(); x.globalAlpha *= b; T("price ka", 110, 4, 40, WHITE, { f: HD, al: "center" }); x.restore(); }
    const c = P(t, 11.4, .3); if (c > 0) { x.save(); x.globalAlpha *= c; T("SABSE CHHOTA", 0, 90, 52, YEL, { f: HD, al: "center" }); x.restore(); }
    const d = P(t, 12.3, .3); if (d > 0) { x.save(); x.globalAlpha *= d; T("standard move", 0, 155, 44, WHITE, { f: HD, al: "center" }); x.restore(); }
  });
  label("SIMPLE ✓", 940, 630, 40, GRN, WHITE, P(t, 9.0, .35), { rot: .07 });
  ruler(700, 1260, 560, 20, P(t, 12.3, .4), P(t, 12.8, .3)); label("1 STEP = 1 PIP", 700, 1360, 32, WHITE, INK, P(t, 12.9, .3), { rot: -.03 });
});
// C · road distance in km, market move in pips
at(2600, t => {
  heading("ROAD 🛣️ = KM", 700, 650, 44, YEL, INK, P(t, 14.3, .4) * (1 - P(t, 16.4, .25)));
  heading("MARKET 📈 = PIPS", 700, 650, 44, GRN, WHITE, P(t, 16.6, .4));
  [0, 1, 2].forEach(i => { const p = P(t, 15.0 + i * .25, .4), cx = 470 + i * 200; milestone(cx, 1430, String(i + 1), "", p, { w: 150, h: 220, top: "KM" });
    label(t < 16.9 ? "KM" : `${(i + 1) * 10} PIPS`, cx, 1130, 28, t < 16.9 ? WHITE : GRN, t < 16.9 ? INK : WHITE, p, { rot: (i - 1) * .05 }); });
  stamp("KM = PIPS ✓", 700, 900, 50, GRN, P(t, 17.5, .3), -.06);
});
// D · gold 3,700 -> 3,701: only $1, but 10 pips (10 cent = 1 pip on most brokers)
at(3900, t => {
  billboard(700, 1430, 640, 470, P(t, 18.6, .5), (w, h) => {
    x.fillStyle = "#F7F9FC"; x.fillRect(-w / 2, -h / 2, w, h);
    x.strokeStyle = "#E3E8EF"; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 6); x.lineTo(w / 2, -h / 2 + i * h / 6); x.stroke(); }
    T("XAUUSD · GOLD", -w / 2 + 20, -h / 2 + 34, 24, INK, { f: HD });
    const y0 = 130, y1 = -110, mp = P(t, 20.8, 1.2);
    x.strokeStyle = BLU; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(-w / 2 + 20, y0); x.lineTo(w / 2 - 20, y0); x.stroke(); x.setLineDash([]);
    label("3,700", -w / 2 + 70, y0 + 30, 22, BLU, WHITE, P(t, 19.4, .3));
    if (mp > 0) { x.strokeStyle = GRN; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(-w / 2 + 20, y1); x.lineTo(w / 2 - 20, y1); x.stroke(); x.setLineDash([]); label("3,701", w / 2 - 70, y1 - 26, 22, GRN, WHITE, mp); }
    for (let i = 0; i < 10; i++) { const q = P(mp, i / 10, .1); if (q <= 0) continue; const cx = -200 + i * 44, top = y0 - (y0 - y1) * (i + 1) / 10, bot = y0 - (y0 - y1) * i / 10;
      candle(cx, top - 10, bot + 10, top, bot, 24, GRN, q); const lp = P(t, 24.3 + i * .08, .2); if (lp > 0) T(String(i + 1), cx, bot + 40, 20 * lp, INK, { f: HD, al: "center" }); }
  });
  label("SIRF $1 MOVE", 470, 700, 34, WHITE, INK, P(t, 22.7, .35), { rot: -.04 });
  stamp("= 10 PIPS", 900, 720, 44, GRN, P(t, 25.5, .3), .06);
  label("ZYAADATAR BROKERS", 520, 1255, 26, WHITE, INK, P(t, 27.4, .3), { rot: -.03 });
  chip("10¢ = 1 PIP", 890, 1300, 34, YEL, P(t, 29.0, .35), .05);
});
// E · four simple rules
at(5200, t => {
  signpost(560, 1430, "", INK, P(t, 31.2, .4), { h: 470, w: 340, sz: 40, lines: ["PIPS KE", "4 RULES"], rot: -.03 });
  [0, 1, 2, 3].forEach(i => numBadge(560 + (i - 1.5) * 90, 730, i + 1, 38, P(t, 31.8 + i * .15, .3)));
  stamp("SIMPLE", 880, 1120, 48, GRN, P(t, 32.2, .3), .08);
});
// F · rule 1: forex pairs, 4th digit after the decimal
at(6400, t => {
  numBadge(430, 680, 1, 50, P(t, 33.2, .35)); heading("FOREX", 700, 680, 46, BLU, WHITE, P(t, 33.5, .4));
  ticker(700, 950, 600, "EUR/USD", "1.0850", "1.0851", 5, P(t, 34.6, .45), 38.6, t);
  label("DECIMAL KE BAAD", 700, 1150, 32, WHITE, INK, P(t, 36.7, .3), { rot: -.03 }); chip("4TH DIGIT", 700, 1235, 38, YEL, P(t, 37.7, .3), .04);
  stamp("= 1 PIP", 720, 1350, 50, GRN, P(t, 39.1, .3), -.05);
});
// G · rule 2: yen pairs, 2nd digit
at(7600, t => {
  numBadge(430, 680, 2, 50, P(t, 39.8, .35)); heading("YEN ¥ PAIRS", 720, 680, 44, RED, WHITE, P(t, 40.7, .4));
  ticker(700, 950, 600, "USD/JPY", "150.25", "150.26", 5, P(t, 41.0, .45), 42.9, t);
  label("DECIMAL KE BAAD", 700, 1150, 32, WHITE, INK, P(t, 42.0, .3), { rot: -.03 }); chip("2ND DIGIT", 700, 1235, 38, YEL, P(t, 42.8, .3), .04);
});
// H · rule 3: gold, 10 cent = 1 pip, so $1 = 10 pips
at(8800, t => {
  numBadge(430, 680, 3, 50, P(t, 44.0, .35)); heading("GOLD 🥇", 700, 680, 46, YEL, INK, P(t, 44.9, .4));
  goldBar(560, 960, 1.6, P(t, 45.0, .4), "999");
  chip("10¢ = 1 PIP", 860, 900, 38, GRN, P(t, 45.6, .35), .04);
  ruler(700, 1200, 600, 10, P(t, 47.2, .4), 0); const rp = P(t, 47.7, 1.2); if (rp > 0) { x.fillStyle = "rgba(34,181,115,.45)"; x.fill(rr(420, 1160, 560 * eo(rp), 80, 6)); }
  label("$1", 420, 1300, 34, WHITE, INK, P(t, 47.7, .3)); stamp("= 10 PIPS", 840, 1320, 48, GRN, P(t, 49.1, .3), -.05);
});
// I · rule 4: pip value depends on lot size. Gold: 1 lot = $10/pip, 0.01 lot = $0.10/pip
at(10000, t => {
  numBadge(430, 680, 4, 50, P(t, 50.0, .35)); heading("1 PIP KI VALUE?", 720, 680, 42, PAPER, INK, P(t, 51.1, .4));
  label("= LOT SIZE", 700, 800, 40, YEL, INK, P(t, 52.6, .35), { rot: .03 });
  crate(520, 1430, 260, 260, "1 LOT", 34, P(t, 54.3, .45)); chip("1 PIP = $10", 520, 1080, 36, GRN, P(t, 56.6, .35), -.04);
  crate(880, 1430, 120, 110, "0.01", 24, P(t, 58.1, .45)); chip("1 PIP = $0.10", 880, 1230, 32, ORG, P(t, 60.0, .35), .05);
});
// J · save: calculator
at(11200, t => {
  flag(330, 1420, RED, "SAVE", P(t, 60.6, .5), { h: 300, w: 220, fh: 100, ts: 46, tc: WHITE });
  const cp = P(t, 61.3, .45); if (cp > 0) { const k = back(cp); x.save(); x.translate(780, 1100); x.scale(k, k);
    sticker(rr(-170, -240, 340, 480, 30), "#2A2F37", { bb: [-170, -240, 340, 480], edge: 10 }); x.fillStyle = "#CFE7C9"; x.fill(rr(-135, -205, 270, 100, 12));
    T("1 PIP = $?", 0, -140, 40, INK, { f: HD, al: "center" });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const on = (r * 3 + c) === Math.floor(t * 4) % 12; x.fillStyle = on ? YEL : "#C9CDD4"; x.fill(rr(-130 + c * 92, -75 + r * 74, 76, 60, 10)); }
    x.restore(); }
  heading("HAR TRADE MEIN KAAM", 660, 690, 34, YEL, INK, P(t, 62.4, .4));
});
// K · the truth: pips are not money. "500 pips kamaaye" -> kitne lot pe?
at(12500, t => {
  signpost(430, 1430, "", INK, P(t, 64.7, .4), { h: 470, w: 320, sz: 38, lines: ["AB EK", "SACH BAAT"], rot: -.04 });
  stamp("PIPS ≠ PAISA", 800, 1250, 50, RED, P(t, 65.8, .3), -.06);
  bubble(740, 760, 600, 210, "500 PIPS KAMAAYE! 😎", P(t, 67.6, .4) * (1 - P(t, 69.4, .25)), { ts: 34, tail: [[700, 880, 18], [690, 920, 11]] });
  const q = P(t, 69.6, .4); if (q > 0) heading("KITNE LOT PE? 🤔", 760, 760, 42, YEL, INK, q, .03);
});
// L · same claim, different money: 0.01 lot 500 pips = $50 vs 1 lot 50 pips = $500
at(13800, t => {
  const box = (cy, lot, pips, money, col, a, b, c) => { const p = P(t, a, .45); if (p <= 0) return;
    card(700, cy, 640, 260, WHITE, p, { r: 20, edge: 10, draw: () => {
      x.fillStyle = col; x.fill(rr(-320, -130, 640, 64, 18)); T(lot, -290, -86, 32, WHITE, { f: HD });
      const pp = P(t, b, .9); x.strokeStyle = GRN; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(-280, 90); x.lineTo(-280 + 300 * eo(pp), 90 - (lot.startsWith("1 ") ? 50 : 120) * eo(pp)); x.stroke();
      if (pp > 0) T(pips, -130, 20, 40, INK, { f: HD, al: "center", a: pp });
      const m = P(t, c, .3); if (m > 0) T(money, 180, 50, 76 * back(m), col === ORG ? ORG : GRN, { f: HD, al: "center", stroke: INK, sw: 4 }); } }); };
  box(800, "0.01 LOT", "500 PIPS", "$50", ORG, 70.8, 72.3, 73.8);
  box(1110, "1 LOT", "50 PIPS", "$500", GRN, 74.8, 75.9, 77.0);
  const z = P(t, 77.6, .35); if (z > 0) { chip("PIPS ✗", 520, 1320, 38, RED, z, -.05); chip("LOT SIZE ✓", 860, 1320, 38, GRN, P(t, 79.0, .35), .05); }
});
// M · how to start: three numbered posts (broker check, stop loss in pips, lot size inside your limit)
const STP3 = [["BROKER CHECK", YEL, 81.8], ["SL PIPS MEIN", "#7FD1FF", 85.3], ["LOT SIZE", GRN, 88.4]];
at(16000, t => { // post i world = 15240 + i*600
  heading("SHURUAAT AISE KARO", -380, 640, 34, YEL, INK, P(t, 80.4, .4) * (1 - P(t, 81.7, .3)));
  STP3.forEach(([name, col, a], i) => { const cx = -220 + i * 600, p = P(t, a, .4); if (p <= 0) return; const k = back(p);
    x.save(); x.translate(cx, 1430); x.scale(k, k);
    sticker(rr(-12, -360, 24, 360, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
    sticker(rr(-200, -770, 400, 410, 22), WHITE, { bb: [-200, -770, 400, 410] });
    x.fillStyle = col; x.fill(circ(-180, -770, 46)); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(circ(-180, -770, 46)); T(String(i + 1), -180, -748, 58, INK, { f: HD, al: "center" });
    label(name, 0, -330, 38, col, col === GRN ? WHITE : INK, 1);
    if (i === 0) { sticker(rr(-70, -720, 140, 250, 20), "#101418", { edge: 8 }); x.fillStyle = "#1C2433"; x.fillRect(-58, -700, 116, 200); T("GOLD", 0, -650, 26, YEL, { f: HD, al: "center" });
      T("1 PIP", 0, -600, 26, WHITE, { f: HD, al: "center" }); T(t > 84.2 ? "= $?" : "...", 0, -545, 30, GRN, { f: HD, al: "center" }); }
    if (i === 1) { ruler(0, -620, 320, 10, 1, 0); const r = P(t, 86.7, 1.0); x.fillStyle = "rgba(230,57,70,.5)"; x.fill(rr(-140, -660, 280 * eo(r), 80, 6));
      chip("STOP LOSS", 0, -500, 28, RED, P(t, 86.8, .3)); chip("= ? PIPS", 0, -440, 26, WHITE, P(t, 87.6, .3), .03); }
    if (i === 2) { const m = P(t, 90.2, .9); x.fillStyle = "#E3E8EF"; x.fill(rr(-150, -650, 300, 46, 23)); x.fillStyle = m > .99 ? GRN : ORG; x.fill(rr(-150, -650, 300 * .72 * eo(m), 46, 23));
      x.lineWidth = 5; x.strokeStyle = INK; x.stroke(rr(-150, -650, 300, 46, 23)); x.strokeStyle = RED; x.beginPath(); x.moveTo(80, -670); x.lineTo(80, -584); x.stroke();
      T("LIMIT", 80, -690, 22, RED, { f: HD, al: "center" }); chip("LOSS ≤ LIMIT ✓", 0, -500, 26, GRN, P(t, 91.0, .3)); }
    x.restore(); });
});
// N · remember: pips measure the move, lot makes the money
at(17600, t => {
  heading("YAAD RAKHO", 700, 650, 48, YEL, INK, P(t, 92.7, .4));
  ruler(560, 900, 300, 10, P(t, 93.9, .4), 0); label("PIPS = MOVE 📏", 560, 1010, 34, WHITE, INK, P(t, 94.2, .3), { rot: -.04 });
  crate(860, 1430, 220, 220, "LOT", 34, P(t, 95.2, .45)); label("LOT = PAISA 💰", 860, 1120, 34, GRN, WHITE, P(t, 95.5, .3), { rot: .04 });
});
// O · comment quiz + tomorrow: Day 4, candles
at(18900, t => {
  const cb = P(t, 96.2, .4) * (1 - P(t, 100.1, .3)); bubble(720, 780, 560, 240, "💬 GOLD $2 = __ PIPS?", cb, { ts: 40, tail: [[480, 930, 20], [430, 970, 12]] });
  milestone(500, 1430, "4", "KAL", P(t, 100.3, .45), { w: 200, h: 300, cap: "#7FD1FF", sc: RED });
  const cp = P(t, 101.2, .45); if (cp > 0) { candle(850, 1000, 1400, 1080, 1320, 150, GRN, cp); const k = back(cp); x.save(); x.translate(850, 1190); x.scale(k, k);
    x.fillStyle = INK; x.fill(circ(-26, -10, 9)); x.fill(circ(26, -10, 9)); x.lineWidth = 6; x.strokeStyle = INK; x.beginPath(); x.arc(0, 8, 26, .2, Math.PI - .2); x.stroke(); x.restore(); }
  bubble(820, 760, 440, 200, "CANDLE KI BHASHA", P(t, 101.8, .4), { ts: 30, tail: [[840, 900, 18], [850, 950, 10]] });
});
// P · end: profile on the wall, follow
at(20200, t => {
  const wp = P(t, 102.8, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore(); }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 103.2, .35), { rot: -.02 });
  const p = P(t, 103.4, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 104.15, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 103.9) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  label("NEXT: DAY 4", 560, 1150, 34, WHITE, INK, P(t, 104.2, .3), { rot: -.05 });
  label("KAL MILTE HAIN 👋", 720, 1265, 38, GRN, WHITE, P(t, 104.8, .35), { rot: .04 });
  const d = P(t, 105.5, .5); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});


// ---------- frame ----------
function talking(t) { for (const [a, b] of TL.words) if (t >= a && t < b) { const u = (t - a) / (b - a); return .35 + .65 * Math.abs(Math.sin(u * Math.PI * 2)); } return 0; }
const POINT = [1.8, 4.5, 6.4, 7.4, 9.0, 10.9, 12.3, 15.0, 16.6, 19.4, 22.7, 25.5, 27.4, 29.0, 31.2, 34.6, 36.7, 37.7, 40.7, 42.0, 42.8, 45.6, 47.7, 49.1, 52.6, 54.3, 56.6, 58.1, 60.0, 61.3, 65.8, 67.6, 69.6, 72.3, 73.8, 75.9, 77.0, 79.0, 81.8, 83.4, 86.7, 88.4, 90.2, 93.9, 95.2, 97.2, 100.3, 101.2, 104.2];
function pointAmt(t) { let m = 0; for (const a of POINT) if (t >= a - .1 && t < a + 1.1) m = Math.max(m, Math.sin(Math.PI * cl((t - a + .1) / 1.2))); return m; }
let COVER = false; let DIST = []; // cumulative ride distance per frame (for wheel spin)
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
    rider(hx, 1605, .98, t, { ride, dist: DIST[Math.min(f, DIST.length - 1)], talk: talking(t), point: pointAmt(tb) * .9 * (1 - ride), wave: tb > 104.8 && tb < 106.3, brow: pointAmt(tb) * 6 });
    x.restore(); };
  if (TH === "hd2d") { const save = x; x = LWC; x.setTransform(1 / 3, 0, 0, 1 / 3, 0, 0); x.clearRect(0, 0, W, H); world(); x = save;
    const id = LWC.getImageData(0, 0, LW.width, LW.height), d = id.data; for (let i = 3; i < d.length; i += 4) { if (d[i] < 120) d[i] = 0; else if (d[i] < 255) { const k = 255 / d[i]; d[i - 3] = Math.min(255, d[i - 3] * k); d[i - 2] = Math.min(255, d[i - 2] * k); d[i - 1] = Math.min(255, d[i - 1] * k); d[i] = 255; } } LWC.putImageData(id, 0, 0);
    x.save(); x.imageSmoothingEnabled = false; x.drawImage(LW, 0, 0, W, H); x.restore(); hdPost(cx, t); }
  else world();
  if (!COVER) hookCard(t);
  x.save(); const g = x.createLinearGradient(0, 200, 0, 560); g.addColorStop(0, "rgba(14,12,28,0)"); g.addColorStop(.25, "rgba(14,12,28,.8)"); g.addColorStop(.8, "rgba(14,12,28,.8)"); g.addColorStop(1, "rgba(14,12,28,0)"); x.fillStyle = g; x.fillRect(0, 200, W, 360); x.restore();
  if (!COVER) { sectionTag(t); captions(t); }
  const v = x.createRadialGradient(540, 1000, 600, 540, 1000, 1300); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.35)"); x.fillStyle = v; x.fillRect(0, 0, W, H);
  if (t < .2) { x.fillStyle = `rgba(0,0,0,${1 - t / .2})`; x.fillRect(0, 0, W, H); }
}

const CV = { M: ["red", "PIP HOTA", "KYA HAI?"], A: ["red", "500 PIPS KA MATLAB", "KUCH NAHI HOTA"], B: ["yellow", "GOLD $1 MOVE =", "KITNE PIPS?"],
  C: ["black", "SCHOOL NE NAHI SIKHAYA:", "PIP KYA HAI?"], D: ["red", "PIPS", "PAISA NAHI HAIN"], E: ["yellow", "PROFIT PIPS SE NAHI,", "LOT SIZE SE"], F: ["black", "PAISA PIPS SE NAHI,", "LOT SE BANTA HAI"] };
const CC = { red: ["#E10600", "#FFFFFF"], black: ["#0A0A0A", "#FFFFFF"], yellow: ["#FFF800", "#0A0A0A"] };
export function cover() {
  COVER = true; frame(Math.round((OFF + 0.9) * TL.fps)); COVER = false; x.setTransform(SS, 0, 0, SS, 0, 0);
  x.fillStyle = "rgba(10,10,10,.30)"; x.fillRect(0, 0, W, 1150);
  const [cm, l1, l2] = CV[TL.ver] || CV.M, [bg, fg] = CC[cm], [sb, sf] = cm === "yellow" ? CC.black : CC.yellow;
  label("TRADING SERIES · DAY 3 OF 30", 540, 300, 36, "#0A0A0A", "#FFFFFF", 1, { rot: -.02 });
  card(540, 500, 760, 270, bg, 1, { rot: -.035, r: 30, edge: 16, draw: () => { T("DAY 3", 0, 50, 170 * (TH === "map" ? 1 : .9), fg, { f: HD, al: "center" }); } });
  x.save(); setF(100, HD); const mw = Math.max(x.measureText(l1).width, x.measureText(l2).width); x.restore(); const ts = Math.min(66, 100 * 780 / mw);
  card(540, 790, 900, 210, sb, 1, { rot: .025, edge: 14, draw: () => { T(l1, 0, -10, ts, sf, { f: HD, al: "center" }); T(l2, 0, ts + 6, ts, sf, { f: HD, al: "center" }); } });
  T("@arshad_76__", 540, 1830, 34, "rgba(255,253,247,.92)", { f: BT, al: "center" });
}
