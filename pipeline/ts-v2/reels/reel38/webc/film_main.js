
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
  if (CMB) { x.fillStyle = "rgba(0,0,0,.35)"; x.fill(rr(-w / 2 + 12, -h / 2 + 16, w, h, 22)); x.fillStyle = CMB.card; x.fill(rr(-w / 2, -h / 2, w, h, 22)); x.lineWidth = 8; x.strokeStyle = CMB.acc; x.stroke(rr(-w / 2, -h / 2, w, h, 22)); }
  else if (TH === "map") sticker(rr(-w / 2, -h / 2, w, h, 28), PAPER, { bb: [-w / 2, -h / 2, w, h], edge: 16 });
  else if (TH === "sci") { x.fillStyle = "rgba(14,6,46,.86)"; x.fill(rr(-w / 2, -h / 2, w, h, 26)); x.save(); x.clip(rr(-w / 2, -h / 2, w, h, 26)); x.globalAlpha = .5; x.fillStyle = SCAN; x.fillRect(-w / 2, -h / 2, w, h); x.restore();
    x.save(); x.shadowColor = CY; x.shadowBlur = 30; x.lineWidth = 7; x.strokeStyle = CY; x.stroke(rr(-w / 2, -h / 2, w, h, 26)); x.shadowColor = MG; x.lineWidth = 3; x.strokeStyle = MG; x.stroke(rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 18)); x.restore(); }
  else { x.fillStyle = "rgba(0,0,0,.45)"; x.fill(rr(-w / 2 + 10, -h / 2 + 14, w, h, 14)); x.fillStyle = RPG; x.fill(rr(-w / 2, -h / 2, w, h, 14)); x.lineWidth = 7; x.strokeStyle = GOLD; x.stroke(rr(-w / 2, -h / 2, w, h, 14));
    x.lineWidth = 3; x.stroke(rr(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 8)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { x.fillStyle = GOLD; x.fill(poly([[a * w / 2, b * h / 2 - 16], [a * w / 2 + 16, b * h / 2], [a * w / 2, b * h / 2 + 16], [a * w / 2 - 16, b * h / 2]])); } }
  const y0 = -h / 2 + 95 + lh * .5;
  L.forEach(([s, c], i) => { const col = CMB ? (c ? CMB.hi : CMB.cardInk) : TH === "map" ? (c ? RED : INK) : TH === "sci" ? (c ? CY : "#F4F1FF") : (c ? "#FFC857" : CREAM);
    const q = P(t, .25 + i * .18, .3); if (q <= 0) return; x.save(); x.globalAlpha *= q; x.translate(0, (1 - eo(q)) * 20); if (TH !== "map" && !CMB) { x.shadowColor = col; x.shadowBlur = TH === "sci" ? 18 : 10; } T(s, 0, y0 + i * lh, sz, col, { f: HD, al: "center" }); x.restore(); });
  if (SCR) T("Trade with Arshad", w / 2 - 40, h / 2 - 22, 50, CMB ? CMB.cardInk : EMC, { f: SCR, al: "right", a: P(t, .9, .4) });
  // tag pill on the top edge
  const tp = P(t, .2, .35); if (tp > 0) { if (CMB) label(HK.pill, -w / 2 + 230, -h / 2, 40, CMB.fg, CMB.bg, tp, { rot: -.04 }); else if (TH === "map") label(HK.pill, -w / 2 + 230, -h / 2, 40, YEL, INK, tp, { rot: -.04 });
    else { const pw = tw(HK.pill, 38, HD) + 60; x.save(); x.translate(-w / 2 + 40 + pw / 2, -h / 2); x.scale(back(tp), back(tp)); x.fillStyle = TH === "sci" ? "rgba(12,8,40,.95)" : RPG; x.fill(rr(-pw / 2, -32, pw, 64, TH === "sci" ? 32 : 8));
      x.lineWidth = 4; x.strokeStyle = TH === "sci" ? MG : GOLD; if (TH === "sci") { x.shadowColor = MG; x.shadowBlur = 18; } x.stroke(rr(-pw / 2, -32, pw, 64, TH === "sci" ? 32 : 8)); T(HK.pill, 0, 13, 38, TH === "sci" ? MG : "#FFC857", { f: HD, al: "center" }); x.restore(); } }
  x.restore();
}
function themeInit() {
  TH = TL.theme || "map"; OFF = TL.off || 0; HK = TL.hook || null;
  const PAL = { M: ["#2A2A2A", "#C0C0C0", "#E10600"], A: ["#050505", "#3B0A6B", "#00E5FF"], B: ["#87A96B", "#5A3E2B", "#D26F12"], C: ["#290A17", "#F0DDC3", "#CE593B"],
    D: ["#0E0E10", "#292F08", "#CD8117"], E: ["#002973", "#FAE6C8", "#CF100A"], F: ["#0F372B", "#EFE7DA", "#E8392B"] };
  CMB = null; const pl = PAL[TL.combo]; if (pl) { const lum = h => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; }, ink = h => lum(h) > .55 ? "#0A0A0A" : "#FFFFFF";
    const [b0, b1, ac] = pl, dark = lum(b0) <= lum(b1) ? b0 : b1, card = lum(b0) <= lum(b1) ? b1 : b0, ci = ink(card), dl = Math.abs(lum(ac) - lum(card));
    CMB = { bg: ac, fg: ink(ac), edge: dark, dark, darkInk: ink(dark), card, cardInk: ci, hi: dl > .22 ? ac : ci, acc: ac, accInk: ink(ac) }; }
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
  [-0.55, 0.05, 0, 1], [3.8, 4.25, 1300, 1], [6.6, 7.05, 2600, 1], [11.2, 11.65, 3900, 1], [16.0, 16.45, 5200, 1], [17.9, 18.35, 6500, 1], [21.0, 21.45, 7800, 1],
  [24.3, 24.75, 9100, 1], [28.2, 28.65, 10400, 1], [32.1, 32.55, 11700, 1], [36.2, 36.65, 13000, 1], [39.8, 40.25, 14300, 1], [48.9, 49.35, 15600, 1],
  [53.7, 54.15, 16900, 1], [60.4, 60.85, 18200, 1], [63.3, 63.75, 19500, 1], [71.7, 72.15, 20800, 1], [74.9, 75.35, 22100, 1], [78.5, 78.95, 23400, 1]];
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
// Reel 38 · Day 1 "Trading from zero" (body clock t)
const ST = [];
const at = (wx, fn) => ST.push([wx, fn]);
const TC = [ORG, BLU, "#8E5CE8", GRN];                        // market type 1..4 colours
const TYP = ["EQUITY", "F&O", "COMMODITY", "CRYPTO"];
const fitSz = (s, sz, mw, pad = 1.1, f = HD, ls = .02) => Math.min(sz, sz * mw / (tw(s, sz, f, ls) + sz * pad));
const fitT = (s, sz, mw, f = HD) => Math.min(sz, sz * mw / tw(s, sz, f));
function lab(s, cx, cy, sz, fill, txt, p, o = {}) { if (p <= 0) return; label(s, cx, cy, fitSz(s, sz, o.mw || 600, 1.1, o.f || HD), fill, txt, p, o); }
function chip(s, cx, cy, sz, col, p, rot = 0, mw = 600) { lab(s, cx, cy, sz, col, col === YEL || col === WHITE || col === PAPER ? INK : WHITE, p, { rot, mw }); }
function heading(s, cx, cy, sz, fill, txt, p, rot = -.03, mw = 620) { if (p <= 0) return; sz = fitSz(s, sz, mw, 1.6, HD, 0); card(cx, cy, tw(s, sz, HD) + sz * 1.6, sz * 2.1, fill, p, { rot, r: 22, edge: 14, draw: () => T(s, 0, sz * .36, sz, txt, { f: HD, al: "center" }) }); }
function stampF(s, cx, cy, sz, col, p, rot, mw = 560) { if (p <= 0) return; stamp(s, cx, cy, fitSz(s, sz, mw, .9, HD, .04), col, p, rot); }
function fadeDo(a, fn) { if (a <= 0) return; x.save(); x.globalAlpha *= cl(a); fn(); x.restore(); }
function pop(cx, cy, p, fn) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); fn(); x.restore(); }
function numBadge(cx, cy, n, r, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); sticker(circ(0, 0, r), TC[n - 1], { edge: 8 }); T(String(n), 0, r * .44, r * 1.25, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); x.restore(); }
function typeHead(n, t, a) { const s = TYP[n - 1], sz = fitSz(s, 48, 470, 1.6, HD, 0), w = tw(s, sz, HD) + sz * 1.6; numBadge(700 - w / 2 - 26, 690, n, 50, P(t, a, .35)); heading(s, 752, 690, sz, TC[n - 1], WHITE, P(t, a + .1, .4), -.02, 470); }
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
function tile(cx, cy, w, h, n, p, o = {}) { if (p <= 0) return; card(cx, cy, w, h, o.dim ? "#D9DEE6" : WHITE, p, { r: 20, edge: o.edge ?? 11, rot: o.rot || 0, draw: () => {
  const r = Math.min(w, h) * (o.name ? .25 : .3), yy = o.name ? -h * .12 : 0; x.fillStyle = o.dim ? "#AEB6C2" : TC[n - 1]; x.fill(circ(0, yy, r)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(circ(0, yy, r));
  T(String(n), 0, yy + r * .44, r * 1.25, WHITE, { f: HD, al: "center", stroke: INK, sw: 6 });
  if (o.name) { const sz = fitT(o.name, h * .13, w - 22); T(o.name, 0, h * .37, sz, o.dim ? "#6B7480" : INK, { f: HD, al: "center" }); }
  if (o.hi) { x.lineWidth = 8; x.strokeStyle = YEL; x.stroke(rr(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 13)); } } }); }
function coinR(cx, cy, r, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); sticker(circ(0, 0, r), "#F2B705", { edge: 10, bb: [-r, -r, 2 * r, 2 * r] });
  x.lineWidth = 4; x.strokeStyle = "rgba(0,0,0,.35)"; x.stroke(circ(0, 0, r * .78)); T("₹", 0, r * .38, r * 1.05, WHITE, { f: BD, al: "center", stroke: INK, sw: 5 }); x.restore(); }
function notes(cx, cy, p, n = 3) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  for (let i = 0; i < n; i++) { x.save(); x.translate(i * 6 - 6, 14 - i * 14); x.rotate(-.06 + i * .05); sticker(rr(-62, -34, 124, 68, 8), "#7FD6A4", { edge: 6, sd: .4, bb: [-62, -34, 124, 68] }); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(circ(0, 0, 21)); T("₹", 0, 12, 32, INK, { f: BD, al: "center" }); x.restore(); }
  x.restore(); }
function stairs(x0, by, n, sw, sh, p, o = {}) { if (p <= 0) return; const k = back(p), cxm = x0 + n * sw / 2; x.save(); x.translate(cxm, by); x.scale(k, k); x.translate(-cxm, -by);
  const pts = [[x0, by]]; for (let i = 0; i < n; i++) pts.push([x0 + i * sw, by - (i + 1) * sh], [x0 + (i + 1) * sw, by - (i + 1) * sh]); pts.push([x0 + n * sw, by]);
  const pth = poly(pts); sticker(pth, WHITE, { edge: 10, bb: [x0, by - n * sh, n * sw, n * sh] });
  x.save(); x.clip(pth); for (let i = 0; i < n; i++) { const c = o.cols && o.cols[i]; if (c) { x.fillStyle = c; x.fillRect(x0 + i * sw, by - (i + 1) * sh, sw, (i + 1) * sh); } } x.restore();
  x.lineWidth = 4; x.strokeStyle = INK; for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(x0 + i * sw, by - i * sh); x.lineTo(x0 + i * sw, by); x.stroke(); } x.lineWidth = 5; x.stroke(pth);
  if (o.labels) o.labels.forEach((s, i) => { const sz = fitT(s, o.ls || 20, sw - 16, BD); T(s, x0 + (i + .5) * sw, by - (i + 1) * sh + sz + 14, sz, INK, { f: BD, al: "center" }); });
  x.restore(); }
function chartBg(w, h, title) { x.fillStyle = "#F7F9FC"; x.fillRect(-w / 2, -h / 2, w, h); x.strokeStyle = "#E3E8EF"; x.lineWidth = 2;
  for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 6); x.lineTo(w / 2, -h / 2 + i * h / 6); x.stroke(); } T(title, -w / 2 + 20, -h / 2 + 36, 22, "#8E97A5", { f: HD }); }

// 1 · Day 1 milestone + chalkboard: trading, zero se
at(0, t => {
  chalkboard(690, 880, 600, 360, P(t, .9, .45), () => {
    const a = P(t, 1.2, .3); fadeDo(a, () => T("TRADING", 0, -70, fitT("TRADING", 66, 480), WHITE, { f: HD, al: "center" }));
    const z = P(t, 3.1, .3); if (z > 0) T("ZERO SE", 0, 10, fitT("ZERO SE", 62, 440) * back(z), YEL, { f: HD, al: "center" });
    const pts = [[-240, 145], [-170, 110], [-110, 130], [-30, 85], [30, 105], [120, 60], [225, 35]], tip = trace(pts, eio(P(t, 1.7, 1.1)), "rgba(255,253,247,.9)", 7);
    if (tip) { x.fillStyle = WHITE; x.fill(circ(tip[0], tip[1], 10)); } });
  milestone(895, 1430, "1", "", P(t, .1, .45), { w: 220, h: 320 });
  chip("30 DIN KI SERIES", 600, 1255, 28, WHITE, P(t, 1.9, .35), -.04, 330);
});
// 2 · the biggest question: trading kya hai?
at(1300, t => {
  lab("SABSE BADA SAWAAL", 700, 665, 34, YEL, INK, P(t, 4.3, .35), { rot: -.03, mw: 600 });
  const q = P(t, 4.8, .45); if (q > 0) { const k = back(q); x.save(); x.translate(700, 970); x.rotate(Math.sin(t * 3) * .05); x.scale(k, k);
    sticker(circ(0, 0, 190), BLU, { bb: [-190, -190, 380, 380], edge: 16 }); T("?", 0, 108, 300, WHITE, { f: HD, al: "center", stroke: INK, sw: 14 }); x.restore(); }
  heading("TRADING KYA HAI?", 730, 1290, 42, PAPER, INK, P(t, 5.6, .4), -.03, 570);
});
// 3 · buy cheap, sell high, the gap is your profit
at(2600, t => {
  const A = [[-270, -40], [-200, 40], [-120, 150]], B = [[-120, 150], [-50, 60], [10, 90], [90, -60], [215, -165]];
  billboard(685, 1430, 620, 520, P(t, 6.6, .45), (w, h) => {
    chartBg(w, h, "PRICE");
    trace(A, P(t, 6.85, .3), INK, 8); trace(B, eio(P(t, 7.45, .55)), INK, 8);
    const g = P(t, 8.9, .6); if (g > 0) { const e = eo(g); x.save(); x.strokeStyle = GRN; x.lineWidth = 4; x.setLineDash([12, 9]);
      x.beginPath(); x.moveTo(-120, 150); x.lineTo(lerp(-120, 285, e), 150); x.moveTo(215, -165); x.lineTo(lerp(215, 285, e), -165); x.stroke(); x.setLineDash([]);
      x.lineWidth = 7; x.lineCap = "round"; const yt = lerp(-8, -146, e), yb = lerp(-8, 131, e); x.beginPath(); x.moveTo(285, yt); x.lineTo(285, yb); x.stroke();
      x.fillStyle = GRN; x.fill(poly([[285, yt - 18], [270, yt + 6], [300, yt + 6]])); x.fill(poly([[285, yb + 18], [270, yb - 6], [300, yb - 6]])); x.restore(); }
    dot(-120, 150, 13, GRN, P(t, 7.1, .3)); dot(215, -165, 13, RED, P(t, 7.9, .3));
    lab("SASTA BUY · ₹100", -105, 212, 24, GRN, WHITE, P(t, 7.15, .35), { mw: 400 });
    lab("MEHENGA SELL · ₹150", 95, -218, 24, RED, WHITE, P(t, 7.95, .35), { mw: 420 });
    const m = P(t, 10.4, .35); if (m > 0) T("+₹50", 180, 64, 58 * back(m), GRN, { f: HD, al: "center", stroke: INK, sw: 4 });
  });
  stampF("GAP = PROFIT", 720, 1295, 46, GRN, P(t, 10.6, .3), -.05, 540);
});
// 4 · share market: a share = a tiny piece of a company
at(3900, t => {
  heading("SHARE MARKET", 700, 665, 44, BLU, WHITE, P(t, 11.7, .4), -.03, 600);
  const hl = P(t, 15.2, .4), W0 = 310, H0 = 590;
  company(580, 1430, W0, H0, P(t, 11.9, .45), { cols: 4, rows: 6, hl: [2, 2], hlp: hl });
  slip(900, 940, 210, P(t, 13.8, .4), .04, "1 SHARE");
  if (hl > 0) { const [wx, wy] = winXY(W0, H0, 4, 6, 2, 2); arrow(580 + wx + 40, 1430 + wy - 8, 800, 1005, hl, RED, 9); }
  chip("COMPANY KA", 890, 1105, 26, WHITE, P(t, 14.3, .35), -.03, 280);
  chip("CHHOTA HISSA", 890, 1175, 28, YEL, P(t, 15.3, .35), .03, 290);
});
// 5 · markets come in 4 types
at(5200, t => {
  heading("MARKET KE 4 TYPES", 700, 670, 40, PAPER, INK, P(t, 16.4, .4), -.03, 620);
  [0, 1, 2, 3].forEach(i => tile(565 + (i % 2) * 280, 920 + Math.floor(i / 2) * 260, 240, 220, i + 1, P(t, 16.6 + i * .18, .35), { rot: (i % 2 ? .03 : -.03) }));
});
// 6 · type 1: equity, shares of companies
at(6500, t => {
  typeHead(1, t, 18.4);
  company(555, 1430, 270, 500, P(t, 18.6, .45), { cols: 3, rows: 5 });
  [[830, 890, -.06], [890, 1030, .05], [830, 1170, -.03]].forEach(([a, b, r], i) => slip(a, b, 180, P(t, 19.7 + i * .25, .4), r));
  chip("COMPANIES KE SHARES", 835, 1318, 26, WHITE, P(t, 20.4, .35), -.03, 330);
});
// 7 · type 2: F&O, big contracts
at(7800, t => {
  typeHead(2, t, 21.5);
  card(700, 1030, 420, 500, WHITE, P(t, 21.7, .45), { rot: -.03, r: 12, edge: 12, draw: (w, h) => {
    T("CONTRACT", 0, -h / 2 + 76, fitT("CONTRACT", 44, w - 80), INK, { f: HD, al: "center" }); T("FUTURES & OPTIONS", 0, -h / 2 + 116, 22, BLU, { f: BD, al: "center", ls: .06 });
    x.fillStyle = "#B7C0CA"; for (let i = 0; i < 5; i++) x.fill(rr(-150, -h / 2 + 160 + i * 34, i === 4 ? 190 : 300, 9, 4));
    x.strokeStyle = BLU; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(40, 190); x.bezierCurveTo(70, 150, 90, 220, 120, 180); x.lineTo(160, 196); x.stroke(); x.fillStyle = "#B7C0CA"; x.fill(rr(30, 210, 140, 5, 2)); } });
  stampF("BADE CONTRACTS", 715, 1160, 42, RED, P(t, 22.9, .3), -.1, 500);
});
// 8 · type 3: commodity: gold, silver, oil
at(9100, t => {
  typeHead(3, t, 24.8);
  const tp = P(t, 25.0, .45); if (tp > 0) pop(700, 1430, tp, () => { for (const s of [-1, 1]) sticker(rr(s * 250 - 13, -250, 26, 250, 6), "#7A5230", { edge: 7, sd: .5, shade: false }); sticker(rr(-290, -290, 580, 46, 10), "#C8935A", { bb: [-290, -290, 580, 46] }); });
  goldBar(520, 1092, 1.5, P(t, 26.2, .4), "999"); lab("GOLD", 520, 965, 30, YEL, INK, P(t, 26.3, .3), { rot: -.04 });
  silverBar(710, 1099, 1.5, P(t, 26.8, .4)); lab("SILVER", 710, 985, 30, WHITE, INK, P(t, 26.9, .3), { rot: .03 });
  barrel(895, 1070, 1.5, P(t, 27.4, .4)); lab("OIL", 895, 940, 30, RED, WHITE, P(t, 27.5, .3), { rot: -.03 });
});
// 9 · type 4: crypto: Bitcoin-like digital coins
at(10400, t => {
  typeHead(4, t, 28.7);
  const cp = P(t, 29.8, .45), cy = 1010 + Math.sin(t * 2.4) * 8;
  if (cp > 0) { x.save(); x.globalAlpha *= cl(cp); x.strokeStyle = "#7FD1FF"; x.lineWidth = 6; x.lineCap = "round"; x.lineJoin = "round";
    for (const [dx, dy, ex] of [[-1, -90, 150], [-1, 0, 190], [-1, 90, 150], [1, -90, 150], [1, 0, 190], [1, 90, 150]]) { const e = eo(cp), X1 = 700 + dx * 150, X2 = 700 + dx * (150 + ex * .45 * e), X3 = 700 + dx * (150 + ex * e), Y1 = 1010 + dy * .6, Y3 = 1010 + dy * 1.5;
      x.beginPath(); x.moveTo(X1, Y1); x.lineTo(X2, Y1); x.lineTo(X3, Y3); x.stroke(); x.fillStyle = "#7FD1FF"; x.fill(circ(X3, Y3, 11)); x.lineWidth = 3; x.strokeStyle = INK; x.stroke(circ(X3, Y3, 11)); x.strokeStyle = "#7FD1FF"; x.lineWidth = 6; }
    x.restore(); }
  coinB(700, cy, 165, cp);
  chip("BITCOIN", 700, 1250, 36, ORG, P(t, 30.2, .35), -.03, 400);
  chip("DIGITAL COINS", 710, 1335, 30, WHITE, P(t, 30.9, .35), .02, 480);
});
// 10 · beginners always start with equity
at(11700, t => {
  heading("ALWAYS EQUITY", 700, 670, 44, YEL, INK, P(t, 32.6, .4), -.03, 620);
  [2, 3, 4].forEach((n, i) => card(860, 880 + i * 105, 300, 84, "#D9DEE6", P(t, 32.5 + i * .1, .35), { r: 18, edge: 8, shade: false, draw: () => {
    x.fillStyle = "#AEB6C2"; x.fill(circ(-112, 0, 27)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(-112, 0, 27)); T(String(n), -112, 12, 32, WHITE, { f: HD, al: "center", stroke: INK, sw: 5 });
    const sz = fitT(TYP[n - 1], 26, 200); T(TYP[n - 1], -72, sz * .36, sz, "#6B7480", { f: HD }); } }));
  tile(545, 985, 250, 300, 1, P(t, 32.8, .45), { name: "EQUITY", hi: true, rot: -.03 });
  tick(650, 845, 34, P(t, 33.5, .4));
  chip("HUM BHI YAHIN SE", 700, 1265, 34, GRN, P(t, 34.5, .35), -.03, 560);
});
// 11 · the chart: green and red boxes = candles
const CND = [[150, 110], [110, 60], [60, 95], [95, 30], [30, -20], [-20, 20], [20, -70], [-70, -40], [-40, -120], [-120, -160]];
at(13000, t => {
  billboard(685, 1430, 620, 470, P(t, 36.2, .45), (w, h) => {
    chartBg(w, h, "PRICE CHART");
    CND.forEach(([o, c], i) => { const up = c < o, top = Math.min(o, c), bot = Math.max(o, c); candle(-252 + i * 56, top - 20, bot + 18, top, bot, 34, up ? GRN : RED, P(t, 36.6 + i * .07, .3)); }); });
  chip("GREEN & RED DABBE", 700, 640, 32, WHITE, P(t, 37.5, .35), -.03, 600);
  const rp = P(t, 38.9, .4); if (rp > 0) { x.save(); x.translate(769, 910); x.scale(back(rp), back(rp)); x.setLineDash([16, 10]); x.lineDashOffset = -t * 30; x.lineWidth = 12; x.strokeStyle = INK; x.stroke(ell(0, 0, 46, 92)); x.lineWidth = 7; x.strokeStyle = YEL; x.stroke(ell(0, 0, 46, 92)); x.restore(); }
  stampF("= CANDLE", 720, 1295, 50, GRN, P(t, 39.1, .3), -.05, 480);
});
// 12 · one candle = 4 prices (open, high, low, close); green = up, red = down
at(14300, t => {
  const ph = 1 - P(t, 46.1, .3);
  heading("1 CANDLE = 4 PRICES", 700, 655, 34, PAPER, INK, P(t, 40.3, .4) * ph, -.03, 620);
  candle(520, 760, 1300, 880, 1180, 120, GRN, P(t, 40.4, .5));
  [["OPEN", 1180, 41.9, WHITE, INK], ["HIGH", 760, 43.0, GRN, WHITE], ["LOW", 1300, 44.0, RED, WHITE], ["CLOSE", 880, 45.0, YEL, INK]].forEach(([s, y, a, c, tc]) => { const p = P(t, a, .35) * ph; if (p <= 0) return;
    fadeDo(p, () => { const e = eo(p), x0 = s === "HIGH" || s === "LOW" ? 540 : 596; x.lineCap = "round"; for (const [cc, lw] of [[INK, 12], [WHITE, 6]]) { x.strokeStyle = cc; x.lineWidth = lw; x.beginPath(); x.moveTo(x0, y); x.lineTo(lerp(x0, 720, e), y); x.stroke(); } dot(x0, y, 9, c, 1); });
    lab(s, 830, y, 38, c, tc, p, { mw: 260 }); });
  chip("GREEN = UP", 545, 650, 32, GRN, P(t, 46.4, .35), -.03, 300);
  arrow(650, 1180, 650, 880, P(t, 46.6, .5), GRN, 14);
  candle(830, 760, 1300, 880, 1180, 120, RED, P(t, 47.8, .5));
  arrow(960, 880, 960, 1180, P(t, 48.1, .5), RED, 14);
  chip("RED = DOWN", 860, 700, 32, RED, P(t, 47.9, .35), .03, 300);
});
// 13 · a hard truth: most people lose, and not because the market is bad
at(15600, t => {
  signpost(470, 1430, "", INK, P(t, 49.4, .4), { h: 520, w: 300, sz: 36, lines: ["AB EK", "SACH BAAT"], rot: -.04 });
  [0, 1, 2, 3, 4].forEach(i => pop(590 + i * 92, 1430, P(t, 50.9 + i * .1, .35), () => figure(0, 0, .8, t > 51.9 + i * .08 ? "#F08A92" : "#8FB8DE")));
  chip("ZYAADATAR LOG", 775, 1185, 30, WHITE, P(t, 51.0, .35), -.02, 400);
  chip("PAISA HAARTE HAIN", 775, 1105, 28, RED, P(t, 51.9, .35), .02, 430);
  heading("MARKET KHARAAB?", 765, 745, 34, PAPER, INK, P(t, 53.0, .4), .02, 400);
  redX(990, 728, 30, P(t, 53.5, .35));
});
// 14 · they lose because they want the shortcut: rich quick without learning. I made the same mistake.
at(16900, t => {
  heading("ISLIYE HAARTE HAIN", 700, 660, 36, PAPER, INK, P(t, 54.2, .4) * (1 - P(t, 58.4, .25)), -.03, 620);
  stairs(570, 1430, 4, 108, 85, P(t, 54.4, .5), { labels: ["SEEKHO", "PRACTICE", "SKILL", "PROFIT"], cols: ["#CFE7FF", "#BFE9D2", "#FFE9A6", "#FFD0A6"], ls: 19 });
  flag(915, 1090, YEL, "AMEER", P(t, 54.9, .5), { h: 125, w: 108, fh: 58, ts: 19 });
  pop(505, 1430, P(t, 54.7, .35), () => figure(0, 0, .5, "#8FB8DE"));
  const ak = P(t, 56.3, .8); if (ak > 0) { const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30, v = 1 - u; pts.push([v * v * 505 + 2 * u * v * 620 + u * u * 910, v * v * 1300 + 2 * u * v * 640 + u * u * 1040]); }
    trace(pts, eio(ak), WHITE, 17, [24, 18]); const tip = trace(pts, eio(ak), RED, 9, [24, 18]); if (tip) dot(tip[0], tip[1], 11, RED, 1); }
  chip("JALDI AMEER?", 810, 835, 30, YEL, P(t, 56.9, .35), .03, 380);
  chip("BINA SEEKHE", 735, 1090, 26, RED, P(t, 56.4, .35), -.03, 280);
  redX(712, 900, 32, P(t, 57.6, .4));
  bubble(650, 668, 600, 200, "MAIN BHI YAHI MISTAKE", P(t, 58.6, .4), { ts: fitT("MAIN BHI YAHI MISTAKE", 30, 440), tail: [[-255, 140, 18], [-305, 185, 11]] });
});
// 15 · trading is not gambling, it is a skill
at(18200, t => {
  chip("GAMBLING", 670, 690, 44, RED, P(t, 60.9, .35), -.03, 460); redX(945, 690, 30, P(t, 61.5, .35));
  pop(590, 960, P(t, 61.0, .4), () => die(0, 0, 185, -.25, 5)); pop(805, 1060, P(t, 61.15, .4), () => die(0, 0, 160, .3, 3));
  strike(470, 1150, 920, 870, P(t, 61.6, .4));
  heading("SKILL", 680, 1285, 56, GRN, WHITE, P(t, 62.3, .4), -.03, 400); tick(925, 1280, 38, P(t, 62.6, .35));
});
// 16 · the right order: learn, demat account, practise with ₹0, then real money: only what lets you sleep
const ORDER = [["PEHLE SEEKHO", 63.8, 64.3], ["DEMAT ACCOUNT KHOLO", 64.6, 65.4], ["₹0 SE PRACTICE", 66.0, 67.2], ["REAL PAISA = UTNA HI", 68.0, 0]];
at(19500, t => {
  heading("SAHI ORDER", 700, 650, 40, YEL, INK, P(t, 63.5, .4), -.03, 520);
  card(695, 965, 600, 480, WHITE, P(t, 63.55, .45), { r: 22, edge: 12, draw: (w, h) => {
    ORDER.forEach(([s, a, tk], i) => { const y = -h / 2 + 60 + i * 120, p = P(t, a, .3);
      if (i < 3) { x.strokeStyle = "#D5DAE2"; x.lineWidth = 3; x.beginPath(); x.moveTo(-w / 2 + 24, y + 60); x.lineTo(w / 2 - 24, y + 60); x.stroke(); }
      if (p <= 0) { x.fillStyle = "#E3E8EF"; x.fill(circ(-242, y, 30)); x.fill(rr(-192, y - 9, 260, 18, 9)); return; }
      if (i === 3) fadeDo(p, () => { x.fillStyle = YEL; x.fill(rr(-w / 2 + 12, y - 48, w - 24, 96, 14)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-w / 2 + 12, y - 48, w - 24, 96, 14)); });
      const r = 30 * back(p); x.fillStyle = i === 3 ? RED : BLU; x.fill(circ(-242, y, r)); x.lineWidth = 4; x.strokeStyle = INK; x.stroke(circ(-242, y, r)); T(String(i + 1), -242, y + 13, 36, WHITE, { f: HD, al: "center" });
      const fs = fitT(s, 34, i === 3 ? 460 : 395, BD); fadeDo(p, () => T(s, -192, y + fs * .36, fs, INK, { f: BD }));
      if (tk) { x.save(); x.translate(250, y); x.scale(.6, .6); tick(0, 0, 30, P(t, tk, .3)); x.restore(); } }); } });
  notes(520, 1322, P(t, 69.5, .4));
  chip("NEEND NA UDE 😴", 815, 1322, 32, GRN, P(t, 71.2, .35), .03, 410);
});
// 17 · money later, learning first
at(20800, t => {
  chip("ISLIYE MAIN BOLTA HOON", 700, 670, 32, WHITE, P(t, 72.2, .35), -.03, 600);
  const cp = P(t, 73.3, .45), bp = P(t, 74.2, .45);
  card(880, 1010, 250, 250, PAPER, cp, { r: 24, rot: .03, draw: () => coinR(0, 0, 82, 1) });
  chip("2 · BAAD MEIN", 880, 845, 26, WHITE, P(t, 73.5, .35), .03, 290); chip("PAISA", 880, 1185, 32, YEL, P(t, 73.4, .35), .02, 260);
  card(540, 1010, 250, 250, PAPER, bp, { r: 24, rot: -.03, draw: () => book(0, -6, 1.15, 1) });
  chip("1 · PEHLE", 540, 845, 28, GRN, P(t, 74.4, .35), -.03, 270); chip("SEEKHNA", 540, 1185, 32, BLU, P(t, 74.3, .35), -.02, 260);
  tick(640, 900, 30, P(t, 74.6, .4));
  arrow(676, 1010, 746, 1010, P(t, 74.7, .4), INK, 12);
});
// 18 · follow along: Day 1 done, tomorrow Day 2: stock kya hai?
at(22100, t => {
  heading("KAL · DAY 2", 700, 650, 40, BLU, WHITE, P(t, 75.4, .4), -.03, 520);
  const row = (cy, day, s, fill, ink, p, done) => card(700, cy, 600, 110, fill, p, { r: 18, edge: 10, shade: false, draw: () => {
    const dz = 26, dw = tw(day, dz, HD) + 34; x.fillStyle = done ? GRN : INK; x.fill(rr(-280, -28, dw, 56, 12)); T(day, -280 + dw / 2, dz * .36, dz, WHITE, { f: HD, al: "center" });
    const x0 = -280 + dw + 18, sz = fitT(s, 30, (done ? 215 : 280) - x0); T(s, x0, sz * .36, sz, ink, { f: HD });
    if (done) { x.save(); x.translate(252, 0); x.scale(.55, .55); tick(0, 0, 30, P(t, 76.2, .3)); x.restore(); } } });
  row(800, "DAY 1", "TRADING KYA HAI?", "#101418", WHITE, P(t, 75.6, .4), true);
  row(935, "DAY 2", "STOCK KYA HAI?", YEL, INK, P(t, 77.2, .4), false);
  stairs(500, 1430, 5, 100, 60, P(t, 75.9, .5), { labels: ["DAY 1", "DAY 2", "DAY 3", "DAY 4", "..."], cols: ["#BFE9D2", t > 77.2 ? YEL : WHITE], ls: 18 });
  flag(925, 1130, RED, "DAY 30", P(t, 76.4, .5), { h: 95, w: 100, fh: 52, ts: 17, tc: WHITE });
  const pp = P(t, 77.3, .35); if (pp > 0) pop(650, 1268 - Math.abs(Math.sin(t * 5)) * 12, pp, () => { sticker(poly([[-22, -34], [22, -34], [0, 4]]), RED, { edge: 6, sd: .4, shade: false }); });
});
// 19 · end: profile on the wall, follow
at(23400, t => {
  const wp = P(t, 78.8, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore(); }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 79.1, .35), { rot: -.02 });
  const p = P(t, 79.3, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 80.35, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 80.1) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  label("NEXT: DAY 2", 560, 1150, 34, WHITE, INK, P(t, 80.4, .3), { rot: -.05 });
  label("KAL MILTE HAIN 👋", 720, 1265, 38, GRN, WHITE, P(t, 81.1, .35), { rot: .04 });
  const d = P(t, 81.3, .4); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});


// ---------- frame ----------
function talking(t) { for (const [a, b] of TL.words) if (t >= a && t < b) { const u = (t - a) / (b - a); return .35 + .65 * Math.abs(Math.sin(u * Math.PI * 2)); } return 0; }
const POINT = [1.3, 3.1, 4.5, 5.7, 7.2, 8.0, 9.0, 10.5, 11.9, 13.9, 15.3, 16.7, 18.5, 19.8, 21.6, 23.0, 24.9, 26.3, 28.8, 29.9, 32.7, 34.6, 36.8, 37.6, 39.0, 40.5, 42.0, 43.1, 44.1, 45.1, 46.5, 48.0, 49.5, 51.0, 53.3, 54.4, 56.4, 58.7, 61.0, 62.4, 63.9, 64.7, 66.1, 68.1, 69.6, 71.3, 73.4, 74.3, 75.6, 77.3, 79.3, 80.4];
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
    rider(hx, 1605, .98, t, { ride, dist: DIST[Math.min(f, DIST.length - 1)], talk: talking(t), point: pointAmt(tb) * .9 * (1 - ride), wave: tb > 80.9 && tb < 82.1, brow: pointAmt(tb) * 6 });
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

const CV = { M: ["TRADING", "HOTI KYA HAI?"], A: ["LOG MARKET SE", "NAHI HAARTE"], B: ["TRADING SEEKHO", "ZERO SE · DAY 1"],
  C: ["SCHOOL NE NAHI SIKHAYA:", "TRADING KYA HAI?"], D: ["TRADING GAMBLING NAHI,", "SKILL HAI"], E: ["PAISA BAAD MEIN,", "SEEKHNA PEHLE"], F: ["GAMBLING NAHI,", "SKILL HAI"] };
export function cover() {
  COVER = true; frame(Math.round((OFF + 0.9) * TL.fps)); COVER = false; x.setTransform(SS, 0, 0, SS, 0, 0);
  const C = CMB; x.save(); x.globalAlpha = .42; x.fillStyle = C.dark; x.fillRect(0, 0, W, 1150); x.restore();
  const [l1, l2] = CV[TL.ver] || CV.M;
  label("TRADING SERIES · DAY 1 OF 30", 540, 300, 36, C.dark, C.darkInk, 1, { rot: -.02 });
  card(540, 500, 760, 270, C.acc, 1, { rot: -.035, r: 30, edge: 16, draw: () => { T("DAY 1", 0, 50, 170 * (TH === "map" ? 1 : .9), C.accInk, { f: HD, al: "center" }); } });
  x.save(); setF(100, HD); const mw = Math.max(x.measureText(l1).width, x.measureText(l2).width); x.restore(); const ts = Math.min(66, 100 * 780 / mw);
  card(540, 790, 900, 210, C.card, 1, { rot: .025, edge: 14, draw: () => { T(l1, 0, -10, ts, C.cardInk, { f: HD, al: "center" }); T(l2, 0, ts + 6, ts, C.hi, { f: HD, al: "center" }); } });
  T("@arshad_76__", 540, 1830, 34, "rgba(255,253,247,.92)", { f: BT, al: "center" });
}