# reel 37: website-mockup panel + colour swatch cards (UI ref De37Qbfodht). A=theme 1, B=theme 2, C=theme 3. Run after patch37.py.
import re
p='web/scenes.js'; s=open(p).read()
if 'function uiPanel' in s: print('already'); raise SystemExit
JS=r'''
const UI = { A: { sw: [["CHARCOAL","BLACK","#161616"],["FOREST","GREEN","#123524"],["CRIMSON","RED","#B3121E"]], body: ["#111312","#0F2A1D"], nav: "#0B0C0B", ink: "#E9EFEA", acc: "#B3121E" },
 B: { sw: [["LEMON","","#FFF200"],["CHARCOAL","BLACK","#161616"],["ELECTRIC","LAVENDER","#8B5CF6"]], body: ["#151515","#271A47"], nav: "#FFF200", ink: "#111111", acc: "#8B5CF6" },
 C: { sw: [["MOCHA","BROWN","#4A3326"],["CHAMPAGNE","GOLD","#F1D7A1"],["BURNT","AMBER","#C8651B"]], body: ["#3A2619","#5C3C25"], nav: "#2A1B12", ink: "#F1D7A1", acc: "#C8651B" } };
const MENU = ["DAY 1", "TRADING", "MARKETS", "CANDLE", "SKILL"];
const MIDX = { hook: 0, b1: 0, b2: 1, b3: 1, b4: 2, b5: 2, b6: 3, b7: 4, b8: 4, b9: 4, b10: 0 };
const PX0 = 40, PY0 = 668, PW = 1000, PH = 590, NAV = 54;
const hexLum = h => { const n = parseInt(h.slice(1), 16); return (.299 * (n >> 16) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255; };
function uiPanel(t, sec) {
  const u = UI[V] || UI.A, lt = t - sec.a, w = e3(P(t, 0, .55));
  if (w <= 0) return;
  x.save(); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 40; x.shadowOffsetY = 16; x.fillStyle = u.body[0];
  x.beginPath(); x.roundRect(PX0, PY0, Math.max(52, PW * w), PH, 26); x.fill(); x.restore();
  x.save(); x.beginPath(); x.roundRect(PX0, PY0, Math.max(52, PW * w), PH, 26); x.clip();
  const gr = x.createLinearGradient(PX0, PY0, PX0 + PW, PY0 + PH); gr.addColorStop(0, u.body[0]); gr.addColorStop(1, u.body[1]); x.fillStyle = gr; x.fillRect(PX0, PY0, PW, PH);
  x.fillStyle = u.nav; x.fillRect(PX0, PY0, PW, NAV);
  const LG = IMG && IMG.r37_logo; if (LG) { x.save(); x.beginPath(); x.roundRect(PX0 + 16, PY0 + 9, 52, 36, 8); x.clip(); x.drawImage(LG, PX0 + 16, PY0 + 9, 52, 36); x.restore(); }
  T("TRADERS STATION", PX0 + 80, PY0 + 35, 21, u.ink, { f: "A", w: 600, ls: .06 });
  const act = MIDX[sec.n] || 0; let mx = PX0 + 398;
  let ms = 17; const msum = z => MENU.reduce((q, m) => q + tw(m, z, 500, "A", .08) + 26, -26); while (ms > 11 && msum(ms) > PX0 + PW - 130 - mx) ms--;
  MENU.forEach((m, i) => { const ww = tw(m, ms, 500, "A", .08); T(m, mx, PY0 + 34, ms, u.ink, { f: "A", w: 500, ls: .08, a: i === act ? 1 : .55 });
    if (i === act) { x.fillStyle = u.acc === u.nav ? u.ink : u.acc; x.fillRect(mx, PY0 + 42, ww * eo(P(lt, .05, .35)), 4); } mx += ww + 26; });
  x.save(); x.strokeStyle = u.ink; x.globalAlpha *= .8; x.lineWidth = 3; x.beginPath(); x.arc(PX0 + PW - 96, PY0 + 25, 9, 0, 7); x.moveTo(PX0 + PW - 89, PY0 + 32); x.lineTo(PX0 + PW - 82, PY0 + 39); x.stroke();
  x.beginPath(); x.roundRect(PX0 + PW - 60, PY0 + 18, 20, 20, 4); x.stroke(); x.restore();
  if (lt < .55 && sec.n !== "hook") { const k = e3(P(lt, 0, .55)); x.globalAlpha = .55 * (1 - k); x.fillStyle = u.acc; x.fillRect(PX0 + (PW + 240) * k - 240, PY0 + NAV, 240, PH - NAV); x.globalAlpha = 1; }
  x.restore();
}
function pic(g, p) { const [nm, cx, cy, hh] = g; const im = IMG && IMG[nm]; if (!im) return; const ww = hh * im.width / im.height, k = back(p);
  x.save(); x.translate(cx, cy); x.scale(k, k); x.globalAlpha *= eo(p); x.shadowColor = "rgba(0,0,0,.5)"; x.shadowBlur = 30; x.shadowOffsetY = 12;
  x.fillStyle = "#000"; x.beginPath(); x.roundRect(-ww / 2, -hh / 2, ww, hh, 18); x.fill(); x.shadowColor = "transparent";
  x.beginPath(); x.roundRect(-ww / 2, -hh / 2, ww, hh, 18); x.clip(); x.drawImage(im, -ww / 2, -hh / 2, ww, hh); x.restore(); }
function uiSwatch(t, sec) {
  const u = UI[V] || UI.A, lt = t - sec.a, act = (sec.idx || 0) % 3;
  u.sw.forEach(([a, b, hx], i) => { const p = eo(P(t, .35 + i * .45, .4)); if (p <= 0) return;
    const X = 60 + i * 150, Y0 = 1470 + (1 - p) * 60, ww = 132, hh = 150, lift = i === act ? 16 * eo(P(lt, 0, .3)) : 0, Y = Y0 - lift;
    x.save(); x.globalAlpha *= p; x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 18; x.shadowOffsetY = 8; x.fillStyle = hx; x.beginPath(); x.roundRect(X, Y, ww, hh, 14); x.fill(); x.restore();
    if (hexLum(hx) < .12) { x.save(); x.globalAlpha *= p * .5; x.strokeStyle = "rgba(255,255,255,.25)"; x.lineWidth = 2; x.beginPath(); x.roundRect(X, Y, ww, hh, 14); x.stroke(); x.restore(); }
    const ik = hexLum(hx) > .5 ? "#141414" : "#F3F1EA"; const o = { f: "A", w: 600, ls: .06, a: p };
    T(a, X + 12, Y + hh - (b ? 72 : 48), 19, ik, o); if (b) T(b, X + 12, Y + hh - 48, 19, ik, o);
    x.save(); x.globalAlpha *= p * .7; x.fillStyle = ik; x.fillRect(X + 12, Y + hh - 36, 46, 2); x.restore();
    T(hx, X + 12, Y + hh - 13, 15, ik, { f: "A", w: 500, ls: .08, a: p * .85 }); });
}
'''
s=s.replace('function draw(t, sec) {', JS+'function draw(t, sec) {',1)
s=s.replace('  K.compose(t, sec);\n','  K.compose(t, sec);\n  uiPanel(t, sec);\n',1)
s=s.replace('  else if (k === "candle") candle(g, p, t, t0);','  else if (k === "candle") candle(g, p, t, t0);\n  else if (k === "pic") pic(g, p);',1)
assert s.count('  uiPanel(t, sec);')==1 and s.count('pic(g, p);')==1
open(p,'w').write(s); print('ui ok')
