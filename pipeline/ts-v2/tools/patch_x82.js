// ---- reel 82 elements: wall months coins jar ticket count emo pill ----
const MS = [496, 1274, 2325, 3165, 4216, 4995, 6107, 7068, 7755, 8959, 9585, 10850], MR = [5413, 5164, 5736, 5126, 5121, 5041, 5751, 5862, 6289, 5504, 6268, 5520], ML = "JFMAMJJASOND";
const PERM = (() => { const r = rng(82), a = Array.from({ length: 365 }, (_, i) => i); for (let i = 364; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const o = []; a.forEach((v, i) => o[v] = i); return o; })();
const inr = n => Math.round(n).toLocaleString("en-IN");
const hue = n => 128 - 122 * Math.pow((n - 1) / 364, .9);
function wallX(g, p, t, conv) {
  const [y0, ops] = g, cw = 38, ch = 34, X0 = 65; let dim = 1; x.save(); x.globalAlpha *= eo(p);
  const O2 = ops.map(o => [o[0], conv(o[1]), ...o.slice(2)]);
  for (const o of O2) if (o[0] === "dim") dim = Math.min(dim, 1 - .82 * e3(P(t, o[1], .3)));
  for (let i = 0; i < 365; i++) { const n = i + 1, cx = X0 + (i % 25) * cw, cy = y0 + Math.floor(i / 25) * ch, H1 = hue(n); let on = 1, cut = 0, hot = 0, fade = 1;
    for (const o of O2) { const [k, a, b, c] = o, u = (t - a) / (b || 1);
      if (k === "write") on = Math.min(on, cl(u * 365 - i)); else if (k === "line") cut = Math.max(cut, cl((u * c - i) / 3)); else if (k === "rand") cut = Math.max(cut, cl((cl(u) * c - PERM[i]) / 2));
      else if (k === "sweep") cut = Math.max(cut, cl((cl(u) * 40 - (i % 25) - Math.floor(i / 25)) / 2)); else if (k === "small") { cut = Math.max(cut, i < c ? cl(cl(u) * c - i) : 0); if (i >= c) hot = Math.max(hot, e3(P(t, a + b, .4))); }
      else if (k === "dec") { const q = e3(P(t, a, .4)); if (n >= 335) hot = Math.max(hot, q); else fade = 1 - .72 * q; } }
    if (on <= 0) continue; x.globalAlpha = eo(p) * on * fade * dim; const s = hot ? 1 + .05 * Math.sin(t * 7 + i * .4) * hot : 1; x.save(); x.translate(cx + cw / 2, cy + ch / 2); x.scale(s, s);
    if (hot) { x.shadowColor = "#FF3B1F"; x.shadowBlur = 14 * hot; }
    x.fillStyle = hot > .5 ? "#E8301A" : cut > .5 ? `hsl(${H1},88%,46%)` : `hsl(${H1},45%,14%)`; x.beginPath(); x.roundRect(-cw / 2 + 2, -ch / 2 + 2, cw - 4, ch - 4, 7); x.fill(); x.shadowBlur = 0;
    x.font = "700 15px UI"; x.textAlign = "center"; x.fillStyle = hot > .5 ? "#fff" : cut > .5 ? "rgba(0,0,0,.62)" : `hsl(${H1},92%,66%)`; x.fillText(n, 0, 5.5);
    if (cut > .05 && hot < .5) { x.strokeStyle = "#0A0A0A"; x.lineWidth = 3; x.lineCap = "round"; x.beginPath(); x.moveTo(-13, 9); x.lineTo(-13 + 26 * cut, 9 - 18 * cut); x.stroke(); } x.restore(); }
  x.restore();
}
function monthsX(g, p, t, conv, t0) {
  const [mode, tH, vH] = g, base = 1190, mh = 410, X0 = 70, bw = 78.5, D = mode === "mix" ? MR : MS, q0 = tH == null ? 0 : e3(P(t, conv(tH), .4)); x.save(); x.globalAlpha *= eo(p); rr(60, base + 3, 960, 6, 3, "rgba(255,255,255,.2)");
  D.forEach((v, i) => { const q = e3(cl((t - t0 - i * .07) / .5)), h = mh * v / 10850 * q, cx = X0 + bw * (i + .5), hi = mode === "jan" ? i === 0 : mode === "dec" ? i === 11 : false; const H1 = mode === "mix" ? 160 : 128 - 122 * v / 10850; x.save(); x.globalAlpha *= hi || !q0 || mode === "mix" ? 1 : 1 - .65 * q0;
    if (hi && q0) { x.shadowColor = `hsl(${H1},95%,55%)`; x.shadowBlur = 40 * q0; } const gr = x.createLinearGradient(0, base - h, 0, base); gr.addColorStop(0, `hsl(${H1},92%,56%)`); gr.addColorStop(1, `hsl(${H1},80%,28%)`); x.fillStyle = gr; x.beginPath(); x.roundRect(cx - bw * .38, base - h, bw * .76, Math.max(h, 4), [12, 12, 0, 0]); x.fill(); x.restore();
    T(ML[i], cx, base + 44, 30, hi && q0 ? "#fff" : "#9AA39E", { f: "A", w: 400, al: "center" }); });
  if (mode !== "mix" && q0) { const i = mode === "jan" ? 0 : 11, cx = X0 + bw * (i + .5), y = base - mh * D[i] / 10850 - 54, z = 50, w = tw(vH, z, 400, "A", .02) + z * 1.2; pill(vH, Math.max(60 + w / 2, Math.min(1025 - w / 2, cx)), y, z, mode === "jan" ? "#39FF14" : "#FF3B1F", mode === "jan" ? "#0A0A0A" : "#fff", back(P(t, conv(tH), .35))); }
  if (mode === "mix" && q0) { const y = base - mh * 5566 / 10850; x.setLineDash([20, 12]); x.strokeStyle = "#FFD400"; x.lineWidth = 7; x.beginPath(); x.moveTo(X0, y); x.lineTo(X0 + 942 * q0, y); x.stroke(); x.setLineDash([]); pill(vH, 540, y - 74, 50, "#FFD400", "#0A0A0A", back(P(t, conv(tH), .35))); }
  if (mode === "mix") T("EXAMPLE", 1012, 716, 24, "#9AA", { f: "A", w: 400, al: "right", ls: .05 });
  x.restore();
}
function coinE(cx, cy, w, h, d) { x.fillStyle = "#8A5A00"; x.beginPath(); x.ellipse(cx, cy + d, w, h, 0, 0, 7); x.fill(); x.fillRect(cx - w, cy, w * 2, d); x.fillStyle = "#C98A0A"; x.fillRect(cx - w, cy, w * 2, d * .55); const g = x.createLinearGradient(cx - w, 0, cx + w, 0); g.addColorStop(0, "#FFF0A0"); g.addColorStop(.5, "#FFC61A"); g.addColorStop(1, "#E09400"); x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, w, h, 0, 0, 7); x.fill(); x.strokeStyle = "rgba(140,85,0,.7)"; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, w * .74, h * .74, 0, 0, 7); x.stroke(); }
function coinF(cx, cy, r, a = 0) { x.save(); x.translate(cx, cy); x.rotate(a); x.fillStyle = "#8A5200"; x.beginPath(); x.arc(0, r * .12, r, 0, 7); x.fill(); const g = x.createLinearGradient(0, -r, 0, r); g.addColorStop(0, "#FFF0A0"); g.addColorStop(.5, "#FFC61A"); g.addColorStop(1, "#D98A00"); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.strokeStyle = "#A96A00"; x.lineWidth = r * .08; x.beginPath(); x.arc(0, 0, r * .78, 0, 7); x.stroke(); T("₹", 0, r * .4, r * 1.1, "#7A4A00", { f: "UI", w: 900, al: "center", ls: 0 }); x.restore(); }
function coinsX(g, p, t, conv) {
  const [L0] = g, base = 1110; x.save(); x.globalAlpha *= eo(p); rr(60, base + 34, 960, 6, 3, "rgba(255,255,255,.18)");
  L0.forEach(([lab, amt, n, cx, tk]) => { const a = t - conv(tk); if (a < 0) return; const step = n > 5 ? .05 : .13; let k = 0; for (let i = 0; i < n; i++) { const q = cl((a - i * step) / .22); if (q <= 0) break; k = i + 1; const y = base - i * 21; x.save(); x.globalAlpha *= cl(q * 3); coinE(cx, y - (1 - e3(q)) * 160, 88, 25, 19); x.restore(); }
    const q = back(P(a, .1, .35)); x.save(); x.translate(cx, base - k * 21 - 40); x.scale(q, q); T(amt, 0, 0, 62, "#FFD400", { f: "HD", w: 900, al: "center", ls: -.02 }); x.restore(); T(lab, cx, base + 92, 36, "#fff", { f: "A", w: 400, al: "center", ls: .02, a: eo(P(a, 0, .3)) }); });
  x.restore();
}
function jarX(g, p, t, conv, t0) {
  const [cx, cy, sc, f0, f1, tf, dur, label, c] = g, cc = col(c || "t"), k = back(p) * sc, lv = lerp(f0, f1, eio(cl((t - conv(tf)) / dur))); x.save(); x.translate(cx, cy); x.scale(k, k); x.globalAlpha *= eo(p);
  const path = () => { x.beginPath(); x.moveTo(-130, -205); x.bezierCurveTo(-130, -165, -190, -165, -190, -100); x.lineTo(-190, 180); x.quadraticCurveTo(-190, 225, -145, 225); x.lineTo(145, 225); x.quadraticCurveTo(190, 225, 190, 180); x.lineTo(190, -100); x.bezierCurveTo(190, -165, 130, -165, 130, -205); x.closePath(); };
  x.save(); x.shadowColor = cc; x.shadowBlur = 46; x.fillStyle = "rgba(20,40,38,.92)"; path(); x.fill(); x.restore(); x.save(); path(); x.clip(); const R = rng(5), top = 225 - 385 * lv; for (let r = 0; r < 13; r++) { const y = 200 - r * 33; if (y < top - 20) break; for (let i = 0; i < 9; i++) { const X = -184 + i * 46 + (r % 2) * 22 + (R() - .5) * 10, a = (R() - .5) * 1.2, yy = y + (R() - .5) * 8; const q = cl((y - top + 30) / 40); if (q > 0) coinF(X, yy - (1 - q) * 80, 29, a); } }
  if (t > conv(tf) && t < conv(tf) + dur) for (let i = 0; i < 5; i++) { const u = (t * 1.6 + i * .2) % 1; coinF(-90 + i * 45, -260 + u * (top + 260), 29, u * 5 + i); } x.restore();
  x.strokeStyle = cc; x.lineWidth = 7; path(); x.stroke(); x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(-160, -80); x.lineTo(-160, 130); x.stroke(); rr(-150, -252, 300, 54, 16, "#D9A21B"); rr(-150, -252, 300, 20, 10, "#FFE07A");
  if (label) { rr(-165, -25, 330, 92, 18, "#0A0F10"); let z = 50; while (tw(label, z, 400, "A", .02) > 300) z--; T(label, 0, 21 + z * .36, z, "#fff", { f: "A", w: 400, al: "center", ls: .02 }); } x.restore();
}
function ticketX(g, p, t, conv) {
  const [num, cx, cy, sc, c, tS, lab, sub] = g, cc = col(c), k = back(p) * sc, q = tS == null ? 0 : e3(P(t, conv(tS), .3)); x.save(); x.translate(cx, cy); x.scale(k, k); x.rotate(-.03); x.globalAlpha *= eo(p);
  x.save(); x.shadowColor = cc; x.shadowBlur = 50; rr(-190, -150, 380, 300, 30, "#FBF8EF"); x.restore(); rr(-190, -150, 380, 62, 30, cc); x.fillStyle = cc; x.fillRect(-190, -118, 380, 30); T(lab || "NUMBER", 0, -106, 32, "#0A0A0A", { f: "A", w: 400, al: "center", ls: .03 });
  let z = 170; while (tw(String(num), z, 900, "HD", -.02) > 330) z--; T(String(num), 0, 36 + z * .36, z, "#15233B", { f: "HD", w: 900, al: "center", ls: -.02 });
  if (q > 0) { x.strokeStyle = "#FF2A1A"; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.moveTo(-160, 105); x.lineTo(-160 + 320 * q, 105 - 150 * q); x.stroke(); } x.restore();
  if (sub) pill(sub, cx, cy + 215 * sc, 38, cc, "#0A0A0A", back(P(p, .4, .6)));
}
function countX(g, p, t, conv) { const [cx, cy, sz, c, a, b, t0, d] = g, q = e3(cl((t - conv(t0)) / d)), fin = "₹" + inr(b), z = fitz(fin, cx, sz, "HD", 900, -.02, 0), s = "₹" + inr(lerp(a, b, q)); const k = q >= 1 ? 1 + .06 * Math.exp(-(t - conv(t0) - d) * 6) : 1; x.save(); x.translate(cx, cy); x.scale(k, k); x.shadowColor = col(c); x.shadowBlur = 30; T(s, 0, 0, z, col(c), { f: "HD", w: 900, al: "center", ls: -.02, a: eo(p) }); x.restore(); }
function emoX(g, p, t) { const [e, cx, cy, z, sh] = g, k = back(p); x.save(); x.translate(cx + (sh ? Math.sin(t * 22) * 5 : 0), cy + Math.sin(t * 2.2) * 5); x.scale(k, k); x.globalAlpha *= eo(p); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 24; T(e, 0, z * .36, z, "#fff", { f: "UI", w: 600, al: "center", ls: 0 }); x.restore(); }
function pillX(g, p) { const [s, cx, cy, z, c, ink] = g; let zz = z; const room = 2 * Math.min(cx - 40, 1040 - cx); while (tw(s, zz, 400, "A", .02) + zz * 1.2 > room) zz--; x.save(); x.globalAlpha *= eo(p); pill(s, cx, cy, zz, col(c), ink || (c === "r" ? "#fff" : "#0A0A0A"), back(p)); x.restore(); }
