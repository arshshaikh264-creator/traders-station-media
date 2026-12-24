# custom elements for reels 75-78. usage: patch_x75.py reelDir   (run after patch_spark + patch_pic)
# ema  t0 t1 sym marks[[idx,label,col,t,±1]] level|None tLevel gap[[i,t]]     (spec.EMA = {sym:[[o,h,l,c,ema]..]})
# lvl  t0 t1 parent parentCol [[emoji,label,sub,t,col]..] hot|None tHot
# tree t0 t1 [t for 5 rows, top..bottom]
# bill t0 t1 cx cy scale comp [[field,t]..]   fields: gstin gst total top
# gst  t0 t1 {type,res,name,status,tt} {st,tt values}
# demat t0 t1 cx cy scale amount tFreeze|None tSplit|None ; tline t0 t1 y maxYr [[yr,label,col,t]..] ; cal t0 t1 cx cy s mon day ; xl t0 t1 x1 y x2 col
import sys,json,importlib.util
d=sys.argv[1]; p=d+'/web/scenes.js'; s=open(p).read()
sp=importlib.util.spec_from_file_location('spec',d+'/spec.py'); S=importlib.util.module_from_spec(sp); sp.loader.exec_module(S)
if 'function emac(' in s: print('already'); raise SystemExit
JS='const EM = '+json.dumps(getattr(S,'EMA',{}))+';\n'+r'''
const rr = (X, Y, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); };
const pill = (s, cx, cy, z, bg, ink = "#0A0A0A", k = 1) => { const w = tw(s, z, 400, "A", .02) + z * 1.2; x.save(); x.translate(cx, cy); x.scale(k, k); rr(-w / 2, -z * .85, w, z * 1.7, z * .85, bg); T(s, 0, z * .35, z, ink, { f: "A", w: 400, al: "center", ls: .02 }); x.restore(); return w; };
function emac(g, p, t, conv, t0) {
  const [sym, marks, level, tL, gaps] = g; const R = EM[sym], n = R.length, X0 = 60, W0 = 960, Y1 = 800, Y2 = 1215, cw = W0 / n;
  let hi = Math.max(...R.map(r => r[1]), level || 0), lo = Math.min(...R.map(r => Math.min(r[2], r[4]))); const pd = (hi - lo) * .09; hi += pd; lo -= pd;
  const py = v => Y2 - (Y2 - Y1) * (v - lo) / (hi - lo), px = i => X0 + cw * (i + .5);
  x.save(); x.globalAlpha *= eo(p);
  rr(X0, 712, 26, 26, 6, "#39FF14"); T("PRICE", X0 + 38, 736, 30, INK(), { f: "A", w: 400, ls: .03 });
  rr(X0 + 170, 721, 46, 8, 4, "#FFD400"); T("EMA", X0 + 228, 736, 30, "#FFD400", { f: "A", w: 400, ls: .03 });
  T("EXAMPLE CHART", X0 + W0, 735, 24, "#9AA", { f: "A", w: 400, al: "right", ls: .05 });
  x.strokeStyle = "rgba(255,255,255,.07)"; x.lineWidth = 2; for (let k = 0; k <= 3; k++) { const y = Y1 + (Y2 - Y1) * k / 3; x.beginPath(); x.moveTo(X0, y); x.lineTo(X0 + W0, y); x.stroke(); }
  const m = cl((t - t0) / 1.4) * n;
  if (level && t >= conv(tL)) { const q = e3(cl((t - conv(tL)) / .5)), y = py(level); x.setLineDash([18, 12]); x.strokeStyle = "#6EC1FF"; x.lineWidth = 5; x.beginPath(); x.moveTo(X0, y); x.lineTo(X0 + W0 * q, y); x.stroke(); x.setLineDash([]); if (q > .5) pill("LEVEL", X0 + 66, y - 32, 26, "#6EC1FF", "#0A0A0A"); }
  for (let i = 0; i < n; i++) { const q = cl(m - i); if (q <= 0) break; const [o, h, l, c] = R[i], cc = c >= o ? "#39FF14" : "#FF3B1F"; x.globalAlpha = eo(p) * q;
    x.strokeStyle = cc; x.lineWidth = 4; x.beginPath(); x.moveTo(px(i), py(h)); x.lineTo(px(i), py(l)); x.stroke(); const a = py(Math.max(o, c)), b = py(Math.min(o, c)); rr(px(i) - cw * .33, a, cw * .66, Math.max(b - a, 4), 3, cc); }
  x.globalAlpha = eo(p); x.strokeStyle = "#FFD400"; x.lineWidth = 9; x.lineJoin = "round"; x.lineCap = "round"; x.shadowColor = "rgba(255,212,0,.6)"; x.shadowBlur = 16; x.beginPath();
  for (let i = 0; i < n && i <= m; i++) x.lineTo(px(i), py(R[i][4])); x.stroke(); x.shadowBlur = 0;
  for (const [i, tg] of gaps || []) { const q = e3(cl((t - conv(tg)) / .5)); if (q <= 0) continue; const a = py(R[i][3]), b = py(R[i][4]); x.strokeStyle = "#fff"; x.lineWidth = 6; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(px(i), a); x.lineTo(px(i), a + (b - a) * q); x.stroke(); x.setLineDash([]); if (q > .8) { x.fillStyle = "#fff"; for (const [y, d] of [[a, 1], [b, -1]]) { x.beginPath(); x.moveTo(px(i), y); x.lineTo(px(i) - 13, y + 22 * d); x.lineTo(px(i) + 13, y + 22 * d); x.fill(); } } }
  for (const [i, lab, c, tm, pos] of marks || []) { if (t < conv(tm)) continue; const q = back(cl((t - conv(tm)) / .35)), cc = col(c), y = pos > 0 ? py(R[i][1]) : py(Math.min(R[i][2], R[i][4]));
    const w = tw(lab, 32, 400, "A", .02) + 40, bx = Math.max(X0 + w / 2, Math.min(X0 + W0 - w / 2, px(i))), by = Math.max(Y1 - 14, Math.min(Y2 + 22, y - pos * 52));
    x.strokeStyle = cc; x.lineWidth = 5; x.beginPath(); x.arc(px(i), y, 16 * q, 0, 7); x.stroke(); pill(lab, bx, by, 32, cc, "#0A0A0A", q); }
  x.restore();
}
function lvl(g, p, t, conv) {
  const [par, pc, kids, hot, tHot] = g, n = kids.length, big = n <= 2, cw = 462, ch = big ? 230 : 136, gy = big ? 260 : 156, y0 = big ? 985 : 880;
  const pos = i => (n % 2 && i === n - 1) ? [540, y0 + (i / 2 | 0) * gy] : [i % 2 ? 787 : 293, y0 + (i / 2 | 0) * gy];
  x.save(); x.globalAlpha *= eo(p); x.lineWidth = 6; x.lineCap = "round";
  const H0 = hot != null && t >= conv(tHot) ? e3(cl((t - conv(tHot)) / .5)) : 0;
  kids.forEach((k, i) => { const q = e3(cl((t - conv(k[3])) / .35)); if (q <= 0) return; const [cx, cy] = pos(i); x.strokeStyle = i === hot && H0 ? "#fff" : col(pc); x.globalAlpha = eo(p) * (H0 && i !== hot ? .2 : .75); x.beginPath(); x.moveTo(540, 768); x.lineTo(540, 768 + (cy - 768) * q); x.lineTo(540 + (cx - 540) * .2 * q, cy); x.stroke(); });
  x.globalAlpha = eo(p); pill(par, 540, 735, 44, col(pc), "#0A0A0A", back(p));
  kids.forEach(([em, lab, sub, tk, c], i) => { if (t < conv(tk)) { const [a, b] = pos(i); x.save(); x.globalAlpha = eo(p) * .5; x.strokeStyle = "#8A938E"; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.roundRect(a - cw / 2, b - ch / 2, cw, ch, 26); x.stroke(); T("?", a, b + 24, 64, "#8A938E", { f: "HD", w: 900, al: "center" }); x.restore(); return; } const q = cl((t - conv(tk)) / .35), [cx, cy] = pos(i), hh = i === hot ? H0 : 0, cc = col(c); x.save(); x.globalAlpha = eo(p) * eo(q) * (H0 && i !== hot ? 1 - .68 * H0 : 1); x.translate(cx, cy); const kk = back(q) * (1 + .05 * hh); x.scale(kk, kk);
    if (hh) { x.shadowColor = cc; x.shadowBlur = 44 * hh; } rr(-cw / 2, -ch / 2, cw, ch, 26, "#181A19"); x.shadowBlur = 0; x.save(); x.globalAlpha *= hh ? .34 : .16; rr(-cw / 2, -ch / 2, cw, ch, 26, cc); x.restore(); rr(-cw / 2, -ch / 2 + 22, 10, ch - 44, 5, cc);
    if (big) { T(em, 0, -30, 84, "#fff", { f: "A", w: 400, al: "center" }); T(lab, 0, 38, 48, cc, { f: "A", w: 400, al: "center", ls: .02 }); T(sub, 0, 88, 32, INK(), { f: "A", w: 400, al: "center", ls: .02 }); }
    else { T(em, -cw / 2 + 68, 20, 56, "#fff", { f: "A", w: 400, al: "center" }); let z = 38; while (tw(lab, z, 400, "A", .02) > cw - 142) z--; T(lab, -cw / 2 + 118, sub ? -4 : 14, z, cc, { f: "A", w: 400, ls: .02 }); if (sub) { let y = 27; while (tw(sub, y, 400, "A", .02) > cw - 142) y--; T(sub, -cw / 2 + 118, 40, y, INK(), { f: "A", w: 400, ls: .02 }); } }
    x.restore(); });
  x.restore();
}
const TR = [["🌍 FINANCE", "#FFD400", []], ["🏛️ FINANCIAL SYSTEM", "#6EC1FF", ["💰", "🏢", "🇮🇳", "📊", "🧠"]], ["🛒 MARKETS", "#2EC4B6", ["🏦", "📄", "💳", "⚖️"]], ["🏗️ CAPITAL MARKET", "#FF9F43", ["💵", "💱", "🎯", "🥇", "🪙"]], ["📈 STOCK MARKET", "#39FF14", ["🧾"]]];
function tree(g, p, t, conv) {
  const [ts] = g; x.save(); x.globalAlpha *= eo(p); const Y = i => 742 + i * 117, on = i => ts[i] == null ? 0 : e3(cl((t - conv(ts[i])) / .4));
  for (let i = 0; i < 4; i++) { const q = Math.min(on(i), on(i + 1)); x.lineWidth = 8; x.strokeStyle = "rgba(255,255,255,.16)"; x.beginPath(); x.moveTo(330, Y(i)); x.lineTo(330, Y(i + 1)); x.stroke(); if (q > 0) { x.strokeStyle = "#fff"; x.shadowColor = "#fff"; x.shadowBlur = 20; x.beginPath(); x.moveTo(330, Y(i)); x.lineTo(330, Y(i + 1)); x.stroke(); x.shadowBlur = 0; } }
  TR.forEach(([lab, c, sib], i) => { const q = on(i), y = Y(i); x.save(); x.translate(330, y); const k = 1 + .05 * q; x.scale(k, k); if (q) { x.shadowColor = c; x.shadowBlur = 34 * q; } rr(-260, -42, 520, 84, 42, "#1D201E"); x.shadowBlur = 0; x.globalAlpha *= .25 + .75 * q; rr(-260, -42, 520, 84, 42, c); x.restore();
    let z = 38; while (tw(lab, z, 400, "A", .02) > 452) z--; T(lab, 330, y + 14, z, q > .5 ? "#0A0A0A" : "#fff", { f: "A", w: 400, al: "center", ls: .02 });
    sib.forEach((e, j) => { const X = 652 + j * 82; x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 4; if (!j) { x.beginPath(); x.moveTo(604, y); x.lineTo(616, y); x.stroke(); } x.fillStyle = "#222624"; x.beginPath(); x.arc(X, y, 35, 0, 7); x.fill(); T(e, X, y + 13, 36, "#fff", { f: "A", w: 400, al: "center" }); }); });
  x.restore();
}
function bill(g, p, t, conv) {
  const [cx, cy, sc, comp, hl] = g, w = 520, h = 560, k = back(p) * sc, on = f0 => { const e = (hl || []).find(z => z[0] === f0); return e && t >= conv(e[1]) ? e3(cl((t - conv(e[1])) / .3)) : 0; };
  x.save(); x.translate(cx, cy); x.scale(k, k); x.rotate(-.015); x.globalAlpha *= eo(p); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 34; x.shadowOffsetY = 14; x.fillStyle = "#FBF8EF"; x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(w / 2, -h / 2); x.lineTo(w / 2, h / 2 - 14); for (let i = 0; i < 20; i++) x.lineTo(w / 2 - (i + .5) * w / 20, h / 2 + (i % 2 ? 0 : 0)), x.lineTo(w / 2 - (i + 1) * w / 20, h / 2 - 14); x.closePath(); x.fill(); x.shadowColor = "transparent";
  const L0 = -w / 2 + 34, R0 = w / 2 - 34, tx = (s, X, Y, z, al = "left", c = "#1A1A1A", ww = 600) => T(s, X, Y, z, c, { f: "UI", w: ww, al, ls: 0 }), box = (Y, hh, c, q) => { if (q > 0) { x.save(); x.globalAlpha *= q; rr(-w / 2 + 16, Y, (w - 32) * q, hh, 8, c); x.restore(); } }, ln = Y => { x.strokeStyle = "#B9B3A2"; x.lineWidth = 2; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(L0, Y); x.lineTo(R0, Y); x.stroke(); x.setLineDash([]); };
  let y = -h / 2; tx("CHATPATA DHABA", 0, y + 54, 36, "center", "#111", 800); tx("SAMPLE BILL", 0, y + 84, 20, "center", "#7A7465", 700);
  if (comp) { box(y + 96, 62, "#FFE45C", Math.max(.35, on("top"))); tx("COMPOSITION TAXABLE PERSON,", 0, y + 122, 20, "center", "#111", 800); tx("not eligible to collect tax on supplies", 0, y + 147, 20, "center"); }
  const gy = comp ? y + 166 : y + 102; box(gy, 42, "#FFE45C", on("gstin")); tx("GSTIN: 27ABCDE1234F1Z5", 0, gy + 30, 25, "center", "#111", 700);
  let Y = gy + 62; ln(Y); [["Paneer Masala", "280.00"], ["Butter Naan x2", "80.00"], ["Dal Tadka", "220.00"]].forEach((r, i) => { tx(r[0], L0, Y + 40 + i * 38, 26); tx(r[1], R0, Y + 40 + i * 38, 26, "right"); }); Y += 134; ln(Y);
  if (!comp) { box(Y + 48, 84, on("gst") ? "#FFB3A7" : "#fff", on("gst")); [["Sub Total", "580.00"], ["CGST 2.5%", "14.50"], ["SGST 2.5%", "14.50"]].forEach((r, i) => { tx(r[0], L0, Y + 38 + i * 40, 26); tx(r[1], R0, Y + 38 + i * 40, 26, "right"); }); Y += 136; } else { tx("GST", L0, Y + 40, 26); tx("NAHI LAGA", R0, Y + 40, 26, "right", "#0C8F2F", 800); Y += 58; }
  ln(Y); box(Y + 8, 60, "#FFE45C", on("total")); tx("TOTAL", L0, Y + 50, 36, "left", "#111", 800); tx(comp ? "₹580.00" : "₹609.00", R0, Y + 50, 36, "right", "#111", 800); x.restore();
}
function gsts(g, p, t, conv) {
  const [e, v] = g, X = 90, Y = 700, PW = 900, u = k => e[k] == null ? 0 : e3(cl((t - conv(e[k])) / .35)), tx = (s, X1, Y1, z, c, al = "left", w = 600) => T(s, X1, Y1, z, c, { f: "UI", w, al, ls: 0 });
  x.save(); x.globalAlpha *= eo(p); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 34; rr(X, Y, PW, 545, 26, "#F4F6FA"); x.shadowColor = "transparent"; x.save(); x.beginPath(); x.roundRect(X, Y, PW, 545, 26); x.clip(); rr(X, Y, PW, 84, 0, "#14315F"); x.restore();
  ["#FF5F57", "#FEBC2E", "#28C840"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(X + 36 + i * 32, Y + 42, 10, 0, 7); x.fill(); }); tx("Search Taxpayer", X + 146, Y + 54, 34, "#fff", "left", 800); tx("DEMO SCREEN", X + PW - 28, Y + 52, 22, "#B9C8E6", "right", 700);
  tx("GSTIN / UIN of the Taxpayer", X + 34, Y + 126, 24, "#4A5670"); const num = "27ABCDE1234F1Z5", n = e.type == null ? 15 : Math.floor(cl((t - conv(e.type)) / 1.3) * 15);
  rr(X + 32, Y + 140, 610, 74, 12, "#fff"); x.strokeStyle = n < 15 ? "#2F6BDE" : "#B9C3D6"; x.lineWidth = 4; x.beginPath(); x.roundRect(X + 32, Y + 140, 610, 74, 12); x.stroke(); tx(num.slice(0, n) + (n < 15 && (t * 3 | 0) % 2 ? "|" : ""), X + 54, Y + 191, 40, "#111", "left", 700);
  const pr = e.res == null ? 0 : cl((t - conv(e.res) + .35) / .3), kk = 1 - .08 * Math.sin(pr * Math.PI); x.save(); x.translate(X + 762, Y + 177); x.scale(kk, kk); rr(-100, -37, 200, 74, 12, "#2F6BDE"); tx("SEARCH", 0, 12, 34, "#fff", "center", 800); x.restore();
  [["name", "Business Name", "CHATPATA DHABA", "#111"], ["status", "GSTIN Status", v.st, v.st === "ACTIVE" ? "#0C8F2F" : "#D0211C"], ["tt", "Taxpayer Type", v.tt, v.tt === "COMPOSITION" ? "#D0211C" : "#0C8F2F"]].forEach(([k, a, b, c], i) => { const q = u(k); if (q <= 0) return; const yy = Y + 240 + i * 98; x.save(); x.globalAlpha *= q; x.translate((1 - q) * 40, 0); rr(X + 32, yy, PW - 64, 84, 14, k === "tt" ? "#FFF0A8" : "#fff"); tx(a, X + 58, yy + 53, 30, "#4A5670"); tx(b, X + PW - 58, yy + 55, 38, c, "right", 800);
    if (k === "tt" && e.mark != null && t >= conv(e.mark)) { const m = e3(cl((t - conv(e.mark)) / .5)), ww = tw(b, 38, 800, "UI", 0) / 2 + 40; x.strokeStyle = "#FF3B1F"; x.lineWidth = 8; x.lineCap = "round"; x.beginPath(); x.ellipse(X + PW - 58 - ww + 40, yy + 42, ww, 48, -.04, -2.2, -2.2 + 6.5 * m); x.stroke(); } x.restore(); });
  x.restore();
}
function flake(cx, cy, r, a = 1) { x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.strokeStyle = "#D8F1FF"; x.lineWidth = r * .1; x.lineCap = "round"; for (let i = 0; i < 6; i++) { x.rotate(Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.moveTo(0, -r * .6); x.lineTo(r * .26, -r * .84); x.moveTo(0, -r * .6); x.lineTo(-r * .26, -r * .84); x.stroke(); } x.restore(); }
function demat(g, p, t, conv) {
  const [cx, cy, sc, amt, tF, tS] = g, w = 720, h = 390, fz = tF == null ? 0 : e3(cl((t - conv(tF)) / .9)), sp = tS == null ? 0 : e3(cl((t - conv(tS)) / .5)), R = rng(11), ic = Array.from({ length: 90 }, () => [R(), R(), R()]);
  const face = () => { const gr = x.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gr.addColorStop(0, "#17324A"); gr.addColorStop(1, "#0C1A28"); x.fillStyle = gr; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 34); x.fill(); x.strokeStyle = fz > .5 ? "#BFE8FF" : "#39FF14"; x.lineWidth = 5; x.stroke();
    if (fz > 0) { x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 34); x.clip(); x.globalAlpha *= fz; x.fillStyle = "rgba(170,225,255,.20)"; x.fillRect(-w / 2, -h / 2, w, h); ic.forEach(([a, b, c], i) => { const e = i % 4, d = c * 74 * fz, X = e === 0 ? -w / 2 + d : e === 1 ? w / 2 - d : (a - .5) * w, Y = e === 2 ? -h / 2 + d : e === 3 ? h / 2 - d : (b - .5) * h; x.fillStyle = "rgba(225,245,255,.5)"; x.beginPath(); x.arc(X, Y, 16 + c * 30, 0, 7); x.fill(); }); x.restore(); flake(w / 2 - 95, -36, 66 * fz, fz); }
    T("DEMAT ACCOUNT", -w / 2 + 44, -h / 2 + 70, 36, "#fff", { f: "A", w: 400, ls: .05 }); T("EXAMPLE", w / 2 - 44, -h / 2 + 66, 24, "#8FA6B8", { f: "A", w: 400, al: "right", ls: .05 }); T("•••• •••• 4821", -w / 2 + 44, -h / 2 + 128, 36, "#C9D6E3", { f: "UI", w: 600, ls: .04 }); T("HOLDINGS", -w / 2 + 44, 42, 24, "#8FA6B8", { f: "A", w: 400, ls: .06 }); T(amt, -w / 2 + 42, 118, 84, amt === "₹0" ? "#FF9F43" : "#fff", { f: "HD", w: 900, ls: -.01 }); };
  x.save(); x.translate(cx, cy); const k = back(p) * sc; x.scale(k, k); x.globalAlpha *= eo(p); if (!sp) face(); else for (const q of [-1, 1]) { x.save(); x.translate(q * 34 * sp, 10 * sp); x.rotate(q * .06 * sp); x.beginPath(); if (q < 0) { x.moveTo(-w, -h); x.lineTo(30, -h); x.lineTo(-20, -40); x.lineTo(26, 40); x.lineTo(-20, h); x.lineTo(-w, h); } else { x.moveTo(w, -h); x.lineTo(30, -h); x.lineTo(-20, -40); x.lineTo(26, 40); x.lineTo(-20, h); x.lineTo(w, h); } x.closePath(); x.clip(); face(); x.restore(); } x.restore();
}
function tline(g, p, t, conv) {
  const [y, mx, ev] = g, X0 = 110, X1 = 970, px = v => X0 + (X1 - X0) * v / mx; let cur = 0; ev.forEach((e, i) => { const q = eio(cl((t - conv(e[3])) / .7)), a = i ? ev[i - 1][0] : 0; if (t >= conv(e[3])) cur = a + (e[0] - a) * q; });
  x.save(); x.globalAlpha *= eo(p); rr(X0, y - 9, X1 - X0, 18, 9, "rgba(255,255,255,.14)"); let a = 0; ev.forEach(e => { if (cur > a) { rr(px(a), y - 9, px(Math.min(cur, e[0])) - px(a), 18, 9, col(e[2])); } a = e[0]; });
  for (let i = 0; i <= mx; i++) { x.fillStyle = i <= cur + .01 ? "#fff" : "#4B524E"; x.beginPath(); x.arc(px(i), y, 13, 0, 7); x.fill(); T(i ? String(i) : "AAJ", px(i), y + 56, 32, i <= cur + .01 ? "#fff" : "#7C7C78", { f: "A", w: 400, al: "center" }); } T("SAAL", X1, y + 98, 26, "#9AA", { f: "A", w: 400, al: "right", ls: .05 });
  ev.forEach(e => { const q = cl((t - conv(e[3]) - .55) / .35); if (q <= 0) return; const w = tw(e[1], 34, 400, "A", .02) + 42, X = Math.max(60 + w / 2, Math.min(1020 - w / 2, px(e[0]))); pill(e[1], X, y - (e[0] === 7 ? 122 : 62), 34, col(e[2]), "#0A0A0A", back(q)); }); x.restore();
}
function cal(g, p) { const [cx, cy, sc, mo, dy] = g; x.save(); x.translate(cx, cy); const k = back(p) * sc; x.scale(k, k); x.globalAlpha *= eo(p); x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 30; rr(-150, -160, 300, 320, 30, "#fff"); x.shadowColor = "transparent"; x.fillStyle = "#FF3B1F"; x.beginPath(); x.roundRect(-150, -160, 300, 92, [30, 30, 0, 0]); x.fill(); T(mo, 0, -100, 40, "#fff", { f: "A", w: 400, al: "center", ls: .03 }); T(dy, 0, 108, 190, "#111", { f: "HD", w: 900, al: "center" }); x.restore(); }
function xl(g, p) { const [a, y, b, c] = g; x.save(); x.globalAlpha *= eo(p); x.strokeStyle = col(c || "r"); x.lineWidth = 14; x.lineCap = "round"; x.beginPath(); x.moveTo(a, y + 8); x.lineTo(a + (b - a) * e3(p), y - 8); x.stroke(); x.restore(); }
'''
s=s.replace('function el(e, t, conv, end) {',JS+'function el(e, t, conv, end) {',1)
a='  else if (k === "stamp")'; assert s.count(a)==1
s=s.replace(a,'''  else if (k === "ema") emac(g, p, t, conv, t0);
  else if (k === "lvl") lvl(g, p, t, conv);
  else if (k === "tree") tree(g, p, t, conv);
  else if (k === "bill") bill(g, p, t, conv);
  else if (k === "gst") gsts(g, p, t, conv);
  else if (k === "demat") demat(g, p, t, conv);
  else if (k === "tline") tline(g, p, t, conv);
  else if (k === "cal") cal(g, p);
  else if (k === "xl") xl(g, p);
'''+a)

# auto-fit: num/lab/stamp/burst text never leaves x 45-1035
F='const fitz = (s, cx, z, f, w, ls, ex) => { const room = 2 * Math.min(cx - 45, 1035 - cx) - ex, q = tw(s, z, w, f, ls); return q > room ? Math.floor(z * room / q) : z; };\n'
s=s.replace('function el(e, t, conv, end) {',F+'function el(e, t, conv, end) {',1)
for a,b in (('T(g[0], g[1], g[2], g[3], col(g[4] || "y")','T(g[0], g[1], g[2], fitz(g[0], g[1], g[3], "HD", 900, -.02, 0), col(g[4] || "y")'),
            ('T(g[0], g[1], g[2], g[3] || 40, col(g[4] || "w")','T(g[0], g[1], g[2], fitz(g[0], g[1], g[3] || 40, "A", 400, .03, 0), col(g[4] || "w")'),
            ('p, -.05, g[3] || 70,','p, -.05, fitz(g[0], g[1], g[3] || 70, "A", 400, .02, 58),')):
    assert s.count(a)==1,a; s=s.replace(a,b)
open(p,'w').write(s); print('x75 ok')
