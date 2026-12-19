# add the "spark" (Nifty line chart with event marker) element to generated scenes.js
p='/home/user/traders_station/reel37/web/scenes.js'; s=open(p).read()
fn = r'''
function candle(g, p, t, t0) {
  const [cx, o, c, hi, lo, cc, lab] = g; const Y0 = 1140, HH = 360, py = v => Y0 - HH * v; const col = cc === "g" ? "#39FF14" : "#FF3B1F";
  const q = e3(cl((t - t0) / .9)); const top = py(Math.max(o, c)), bot = py(Math.min(o, c)); const mid = (top + bot) / 2;
  x.save(); x.globalAlpha *= eo(p); x.lineCap = "round";
  x.strokeStyle = col; x.lineWidth = 8; x.beginPath(); x.moveTo(cx, mid - (mid - py(hi)) * q); x.lineTo(cx, mid + (py(lo) - mid) * q); x.stroke();
  const bh = (bot - top) * q; x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 24; x.beginPath(); x.roundRect(cx - 55, mid - bh / 2, 110, Math.max(bh, 4), 10); x.fill(); x.shadowBlur = 0;
  if (lab === "OHLC" && q > .9) { const L = [["HIGH", hi], ["OPEN", o], ["CLOSE", c], ["LOW", lo]]; x.font = "400 34px A"; x.fillStyle = "#fff";
    for (const [s, v] of L) { const y = py(v); x.textAlign = s === "OPEN" || s === "LOW" ? "right" : "left"; const xx = x.textAlign === "right" ? cx - 90 : cx + 90; x.fillText(s, xx, y + 12);
      x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; x.beginPath(); x.moveTo(x.textAlign === "right" ? cx - 80 : cx + 80, y); x.lineTo(cx, y); x.stroke(); } }
  else if (lab && q > .9) { x.font = "400 40px A"; x.textAlign = "center"; x.fillStyle = col; x.fillText(lab, cx, Y0 + 50); }
  x.restore();
}

function spark(g, p, t, t0) {
  const [cx, cy, w, hh, pts, ev, lab, c] = g; const n = pts.length, X0 = cx - w / 2, Y0 = cy + hh / 2;
  const px = i => X0 + w * i / (n - 1), py = v => Y0 - hh * v; const dp = cl((t - t0) / 1.6); const m = dp * (n - 1);
  x.save(); x.globalAlpha *= eo(p);
  x.strokeStyle = "rgba(255,255,255,.08)"; x.lineWidth = 2; for (let k = 0; k <= 3; k++) { x.beginPath(); x.moveTo(X0, Y0 - hh * k / 3); x.lineTo(X0 + w, Y0 - hh * k / 3); x.stroke(); }
  const ex = px(ev); if (m >= ev - .5) { x.setLineDash([14, 12]); x.strokeStyle = COL.y; x.lineWidth = 4; x.beginPath(); x.moveTo(ex, Y0 + 20); x.lineTo(ex, Y0 - hh - 20); x.stroke(); x.setLineDash([]); }
  const up = pts[n - 1] >= pts[0]; x.lineJoin = "round"; x.lineCap = "round";
  x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 12;
  for (let i = 0; i < Math.min(n - 1, Math.floor(m) + 1); i++) { const k = Math.min(1, m - i); if (k <= 0) break; const a = pts[i], b = pts[i + 1];
    x.strokeStyle = b >= a ? "#39FF14" : "#FF3B1F"; x.lineWidth = 9; x.beginPath(); x.moveTo(px(i), py(a)); x.lineTo(px(i) + (px(i + 1) - px(i)) * k, py(a + (b - a) * k)); x.stroke(); }
  x.shadowBlur = 0;
  if (m >= ev) { const q = cl((t - t0 - 1.6 * ev / (n - 1)) / .4), ey = py(pts[ev]); const cc = (CC[c] ? CC[c]() : c);
    x.fillStyle = cc; x.beginPath(); x.arc(ex, ey, 16 * back(q), 0, 7); x.fill(); x.strokeStyle = "#0A0A0A"; x.lineWidth = 5; x.stroke();
    const top = pts[ev] > .5; const ly = top ? ey - 58 : ey + 70; x.font = "400 40px A"; const tw2 = x.measureText(lab).width + 44;
    x.save(); x.translate(Math.max(X0 + tw2 / 2, Math.min(X0 + w - tw2 / 2, ex)), ly); x.scale(back(q), back(q)); x.fillStyle = cc; x.beginPath(); x.roundRect(-tw2 / 2, -32, tw2, 60, 30); x.fill();
    x.fillStyle = "#0A0A0A"; x.textAlign = "center"; x.fillText(lab, 0, 13); x.restore(); }
  x.restore();
}
'''
s=s.replace("function el(e, t, conv, end) {", fn+"function el(e, t, conv, end) {",1)
s=s.replace('else if (k === "follow")','else if (k === "spark") spark(g, p, t, t0);\n  else if (k === "candle") candle(g, p, t, t0);\n  else if (k === "follow")',1)
open(p,'w').write(s); print('spark patched')
