// ===== Reel 3 · NEWSREEL × COMIC-HISTORY (Swiss type grid) =====
import { W, H, COL, L, R, cl, lerp, P, eo, e3, eio, back, x, T, MT, tw, rule, strike, circle, star, flag, icon, ipath, fmt, rng } from "./core.js";
let TL, bs, G, V, NZ = [], indiaP = [], SECS;
const B = v => bs + v;
const INK = "#0A0A0A", PAPER = "#EDE3C8", SEPIA = "#B08A55";
const BEATS = [[0, 3.1], [3.1, 8.4], [8.4, 13.8], [13.8, 21.8], [21.8, 30.3], [30.3, 38.4], [38.4, 42.6], [42.6, 50.4], [50.4, 56.9], [56.9, 62.3], [62.3, 68.1], [68.1, 73.9], [73.9, 87.0], [87.0, 92.7], [92.7, 99.7]];
const LAB = ["THE CASE", "THE VICTIM", "STEP 1 · GROUP", "STEP 2 · PROMISE", "STEP 3 · APP", "STEP 4 · MONEY", "20 DEC 2025", "31 DEC 2025", "THE TWIST", "THE TRUTH", "NOT ALONE", "POLICE", "RED FLAGS", "PROTECT", "SHARE"];
function sections(tl) {
  const s = [{ n: "hook", a: 0, b: tl.bs, idx: null }];
  BEATS.forEach((b, i) => s.push({ n: "b" + (i + 1), a: tl.bs + b[0], b: i === 14 ? tl.duration : tl.bs + b[1], idx: i + 1, label: LAB[i] }));
  return s;
}
const HEADS = {
  b1: [[0.1, null, "THE CASE OF THE", 50, "gr"], [0.4, null, "FAKE TRADING APP", 100, "w"]],
  b2: [[3.2, null, "THE VICTIM", 46, "gr"], [3.5, null, "54 · MYSURU", 120, "w"]],
  b3: [[8.5, null, "STEP 1", 46, "r"], [8.7, null, "THE GROUP", 120, "w"]],
  b4: [[13.9, null, "STEP 2", 46, "r"], [14.1, null, "THE PROMISE", 120, "w"]],
  b5: [[22.0, null, "STEP 3", 46, "r"], [22.2, null, "THE APP", 120, "w"]],
  b6: [[30.4, null, "STEP 4", 46, "r"], [30.6, null, "THE MONEY", 120, "w"]],
  b7: [[38.6, null, "20 DEC 2025", 120, "w"], [40.0, null, "TRANSFERRED SO FAR", 46, "gr"]],
  b8: [[42.7, null, "31 DEC 2025", 120, "w"], [45.3, null, "WHAT THE APP SHOWED", 46, "gr"]],
  b9: [[50.6, null, "THE TWIST", 120, "r"]],
  b10: [[57.1, null, "THE TRUTH", 120, "w"]],
  b11: [[62.4, null, "NOT ALONE", 120, "r"], [63.5, null, "SAME SCRIPT · MANY CITIES", 42, "gr"]],
  b12: [[68.2, null, "POLICE WARNING", 96, "w"], [68.6, null, "MYSURU CITY POLICE", 40, "gr"]],
  b13: [[74.0, null, "3 RED FLAGS", 120, "r"]],
  b14: [[87.0, null, "PROTECT", 110, "w"], [87.3, null, "YOURSELF", 110, "g"]],
  b15: [[92.8, null, "SEND THIS", 110, "w"], [93.1, null, "TO A FRIEND", 80, "g"]],
};
const HOOKH = {
  A: [[0.3, 3.5, "₹15.5 CR", 160, "g"], [0.6, 3.5, "ON HIS SCREEN", 50, "gr"], [3.9, null, "₹1.77 CR", 160, "r"], [5.1, null, "ACTUALLY GONE", 50, "w"]],
  B: [[0.0, null, "1 GROUP.", 110, "w"], [1.4, null, "1 APP.", 110, "w"], [5.1, null, "₹1.77 CR", 110, "r"]],
  C: [[0.2, null, "WITHDRAW?", 120, "w"], [2.7, null, "“PAY TAX FIRST.”", 76, "r"]],
};
function init(o) {
  TL = o.TL; bs = TL.bs; G = o.GEO; V = window.VER; HEADS.hook = HOOKH[V];
  indiaP = G.countries.map(c => ({ id: c.id, p: new Path2D(c.d) }));
  for (let k = 0; k < 4; k++) { const c = document.createElement("canvas"); c.width = 360; c.height = 640; const g = c.getContext("2d"), im = g.createImageData(360, 640), r = rng(k * 31 + 7);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = v; im.data[i + 1] = v * .92; im.data[i + 2] = v * .8; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); NZ.push(c); }
}
// ---------- comic helpers (sticker ink on newsreel paper) ----------
function stk(build, fill, s = 1) { x.lineJoin = "round"; x.lineCap = "round"; build(); x.lineWidth = 16 / s; x.strokeStyle = PAPER; x.stroke(); x.lineWidth = 7 / s; x.strokeStyle = INK; x.stroke(); x.fillStyle = fill; x.fill("evenodd"); }
function stIcon(n, cx, cy, s, fill, rot = 0, a = 1) { if (s <= 1) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s / 100, s / 100); x.translate(-50, -50); const p = ipath(n);
  x.lineJoin = "round"; x.lineWidth = 16 * 100 / s; x.strokeStyle = PAPER; x.stroke(p); x.lineWidth = 7 * 100 / s; x.strokeStyle = INK; x.stroke(p); x.fillStyle = fill; x.fill(p, "evenodd"); x.restore(); }
function burst(cx, cy, r, p, fill, text, tc = INK, sz = 70, rot = -.08, n = 14) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
  stk(() => { x.beginPath(); const R0 = rng(n * 7 + r); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * .62 : r * (.92 + R0() * .16); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); } x.closePath(); }, fill);
  if (text) T(text, 0, sz * .36, sz, tc, { f: "A", w: 400, al: "center", ls: .01 }); x.restore();
}
function bubble(cx, cy, w, h, p, text, tx, ty, sz = 48) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  stk(() => { x.beginPath(); x.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); x.moveTo(-w * .12, h * .38); x.lineTo(tx - cx, ty - cy); x.lineTo(w * .1, h * .42); }, "#fff");
  x.beginPath(); x.ellipse(0, 0, w / 2 - 4, h / 2 - 4, 0, 0, 7); x.fillStyle = "#fff"; x.fill();
  const lines = text.split("\n"); lines.forEach((ln, i) => T(ln, 0, sz * .36 + (i - (lines.length - 1) / 2) * sz * 1.05, sz, INK, { f: "A", w: 400, al: "center", ls: .01 })); x.restore();
}
// red date stamp (like the reference's red tags) — slams in
function stamp(text, cx, cy, p, rot = -.05, sz = 56, col = COL.r) {
  if (p <= 0) return; const k = 1 + (1 - eo(p)) * .8; x.save(); x.globalAlpha *= cl(p * 3); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
  const w = tw(text, sz, 400, "A", .02) + 44; x.fillStyle = col; x.fillRect(-w / 2, -sz * .78, w, sz * 1.25); T(text, 0, sz * .32, sz, "#fff", { f: "A", w: 400, al: "center", ls: .02 }); x.restore();
}
// phone (object) with a screen drawn by fn in local coords (0..w, 0..h)
function phone(cx, cy, w, h, p, fn, rot = 0) {
  if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
  stk(() => { x.beginPath(); x.roundRect(-w / 2 - 18, -h / 2 - 30, w + 36, h + 60, 40); }, "#1B1B1B");
  x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 18); x.clip(); x.fillStyle = "#0F1410"; x.fillRect(-w / 2, -h / 2, w, h); x.translate(-w / 2, -h / 2); fn(w, h); x.restore();
  x.fillStyle = "#333"; x.fillRect(-30, -h / 2 - 18, 60, 8); x.restore();
}
function chart(w, h, k, col = COL.g, down = false) { x.strokeStyle = col; x.lineWidth = 6; x.beginPath(); const n = 24; for (let i = 0; i <= n * k; i++) { const u = i / n, v = down ? u * u : u * u * .9 + Math.sin(i * 1.7) * .04; x.lineTo(20 + u * (w - 40), h - 30 - v * (h - 80) * (down ? -0 : 1) - (down ? (1 - u) * (h - 80) : 0)); } x.stroke(); }
function chat(cx, cy, w, msgs, t) { // generic messenger-style chat (unbranded)
  msgs.forEach(([tt, me, s], i) => { const p = P(t, tt, .35); if (p <= 0) return; const y = cy + i * 92, bw = Math.min(w - 40, tw(s, 30, 700) + 40); const X = me ? cx + w - bw - 10 : cx + 10;
    x.save(); x.globalAlpha = eo(p); x.translate(0, (1 - eo(p)) * 30); x.fillStyle = me ? "#1F7A3A" : "#2A2A2A"; x.beginPath(); x.roundRect(X, y, bw, 66, 18); x.fill(); T(s, X + 20, y + 43, 30, "#fff", { w: 700, ls: 0 }); x.restore(); });
}
function money(cx, cy, s, a = 1) { x.save(); x.globalAlpha *= a; x.translate(cx, cy); stk(() => { x.beginPath(); x.rect(-s, -s * .5, s * 2, s); }, "#5FAE5A"); T("₹", 0, s * .3, s * .9, INK, { f: "A", w: 400, al: "center" }); x.restore(); }
function indiaMap(a, hi) { x.save(); x.globalAlpha *= a; for (const c of indiaP) { x.fillStyle = c.id === "356" ? "#2B2418" : "#17140F"; x.fill(c.p); x.lineWidth = 2.5; x.strokeStyle = c.id === "356" ? PAPER : "#3A3326"; x.stroke(c.p); } x.restore(); }
function pinAt(pt, p, label, side = 1, col = COL.r) { if (p <= 0) return; const [px, py] = pt; const k = back(p); x.save(); x.translate(px, py); x.scale(k, k);
  stk(() => { x.beginPath(); x.arc(0, -34, 20, Math.PI * .85, Math.PI * .15); x.lineTo(0, 0); x.closePath(); }, col); circle(0, -34, 7, "#fff"); x.restore();
  T(label, px + side * 34, py - 26, 40, PAPER, { f: "A", w: 400, al: side > 0 ? "left" : "right", a: eo(p) }); }

// ---------- newsreel film finish ----------
function film(t, sec) {
  const f = Math.round(t * 30); const r = rng(f * 13 + 1);
  x.save(); x.globalAlpha = .12; x.globalCompositeOperation = "overlay"; x.drawImage(NZ[f % 4], 0, 0, W, H); x.restore();
  // scratches + dust
  x.save(); x.globalAlpha = .18; x.fillStyle = PAPER; if (r() < .35) { const sx = 60 + r() * 960; x.fillRect(sx, 0, 1.5, H); } for (let i = 0; i < 5; i++) { const dx = r() * W, dy = 330 + r() * 1100; x.beginPath(); x.arc(dx, dy, r() * 2.2 + .5, 0, 7); x.fill(); } x.restore();
  // flicker
  x.save(); x.globalAlpha = .035 + .035 * r(); x.fillStyle = "#000"; x.fillRect(0, 0, W, H); x.restore();
  // vignette (soft, no edge)
  const g = x.createRadialGradient(540, 900, 380, 540, 900, 1150); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.55)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // section change: projector flash
  const k = (t - sec.a) / .14; if (sec.n !== "hook" && k >= 0 && k < 1) { x.save(); x.globalAlpha = (1 - k) * .28; x.fillStyle = PAPER; x.fillRect(0, 0, W, H); x.restore(); }
}
function bg() { x.fillStyle = "#0D0B08"; x.fillRect(0, 0, W, H); }

function draw(t, sec) {
  bg(); const n = sec.n; const jit = (t - sec.a) < .12 && n !== "hook" ? 10 : 0; x.save(); x.translate(0, jit);
  // ======= HOOKS =======
  if (n === "hook") {
    if (V === "A") {
      const lost = P(t, 3.8, .4);
      phone(540, 990, 420, 470, P(t, 0, .5), (w, h) => {
        T("PORTFOLIO VALUE", 26, 56, 28, "#8FA38F", { w: 700, ls: .04 });
        const v = lost > 0 ? 15.5 : 15.5 * eo(P(t, .2, 1.4)); T("₹" + v.toFixed(2) + " Cr", 26, 140, 74, lost > 0 ? "#777" : COL.g, { w: 900 });
        chart(w, h, eo(P(t, .2, 1.4))); if (lost > 0) { x.fillStyle = `rgba(255,59,31,${.25 * lost})`; x.fillRect(0, 0, w, h); }
      }, -.03);
      if (lost > 0) { strike(350, 872, 300, P(t, 3.9, .3), COL.r, 12); stamp("FAKE", 760, 860, P(t, 4.2, .35), .14, 80); }
      burst(830, 1150, 105, P(t, 5.1, .4), COL.r, "₹1.77 CR", "#fff", 42, -.1);
    }
    if (V === "B") {
      stIcon("bubble", 250, 880, 170 * back(P(t, 0, .45)), "#2FA84F", -.08);
      phone(560, 1000, 280, 340, P(t, 1.4, .5), (w, h) => { T("TRADE", 24, 70, 46, "#fff", { w: 900 }); chart(w, h, eo(P(t, 1.6, 1))); }, .06);
      stIcon("person", 860, 1110, 190 * back(P(t, 2.9, .45)), PAPER, .05);
      const g = P(t, 8.0, .4); if (g <= 0) for (let i = 0; i < 6; i++) money(380 + i * 70, 1180 - (i % 2) * 30, 34, eo(P(t, 5.1 + i * .1, .3)));
      else { for (let i = 0; i < 6; i++) money(380 + i * 70 + i * 40 * g, 1180 - 300 * g - (i % 2) * 30, 34, 1 - g); burst(560, 1060, 140, g, COL.r, "GAYAB!", "#fff", 60); }
    }
    if (V === "C") {
      const pr = P(t, 1.0, .25);
      phone(540, 990, 420, 470, P(t, 0, .45), (w, h) => {
        T("PROFIT", 26, 60, 30, "#8FA38F", { w: 700 }); T("₹15.50 Cr", 26, 136, 70, COL.g, { w: 900 }); chart(w, h * .8, 1);
        x.fillStyle = pr > 0 ? "#0B5" : COL.g; x.beginPath(); x.roundRect(40, h - 110, w - 80, 76, 38); x.fill(); T("WITHDRAW", w / 2, h - 58, 38, INK, { w: 900, al: "center" });
        const pp = P(t, 2.6, .35); if (pp > 0) { x.save(); x.globalAlpha = eo(pp); x.fillStyle = "rgba(0,0,0,.6)"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.beginPath(); x.roundRect(28, h / 2 - 110, w - 56, 220, 22); x.fill();
          T("⚠ PAY TAX FIRST", w / 2, h / 2 - 30, 40, COL.r, { w: 900, al: "center" }); T("to continue withdrawal", w / 2, h / 2 + 20, 26, "#333", { w: 700, al: "center" }); x.restore(); }
      });
      if (pr > 0 && pr < 1) { circle(540, 1180, 30 + pr * 40, `rgba(255,255,255,${.4 * (1 - pr)})`); }
      burst(840, 760, 110, P(t, 4.5, .4), COL.y, "PALAT!", INK, 50, .12);
    }
  }
  // ======= BODY =======
  if (n === "b1") { indiaMap(eo(P(t, B(0), .6)), 1); pinAt(G.pts.mysuru, P(t, B(.5), .5), "MYSURU", 1); stamp("CASE FILE", 760, 820, P(t, B(1.2), .35), .1, 60); }
  if (n === "b2") {
    stIcon("person", 330, 960, 300 * back(P(t, B(3.2), .5)), PAPER, -.04); burst(470, 800, 70, P(t, B(3.4), .4), COL.y, "54", INK, 64);
    stIcon("bag", 700, 1060, 180 * back(P(t, B(5.5), .45)), "#C9A227", .06); if (P(t, B(5.9)) > 0) T("SAVINGS", 700, 1185, 36, PAPER, { f: "A", w: 400, al: "center" });
    const pc = P(t, B(6.6), .5); if (pc > 0) for (let i = 0; i < 5; i++) { const k = eo(P(t, B(6.6) + i * .1, .4)); const hh = (30 + i * 22) * k; x.fillStyle = COL.g; x.fillRect(640 + i * 50 - 2, 900 - hh - 12 - i * 16, 4, hh + 24); x.fillRect(640 + i * 50 - 13, 900 - hh - i * 16, 26, hh); }
  }
  if (n === "b3") {
    phone(540, 960, 440, 540, P(t, B(8.5), .5), (w, h) => {
      x.fillStyle = "#1E2A22"; x.fillRect(0, 0, w, 86); T("VIP TRADING CLASS", 24, 54, 32, "#fff", { w: 800, ls: 0 }); T("(illustration)", w - 20, 54, 20, "#8FA38F", { w: 600, al: "right", ls: 0 });
      x.save(); x.translate(-540 + w / 2, -960 + h / 2); x.restore();
      chat(0, 110, w, [[B(10.1), 0, "You were added"], [B(11.1), 0, "Admin: Welcome!"], [B(12.5), 0, "Hum trading sikhayenge"], [B(13.0), 1, "Great, sir 🙏".replace("🙏", "")]], t);
    }, -.02);
    stamp("2025", 830, 720, P(t, B(8.7), .35), .1, 60);
  }
  if (n === "b4") {
    burst(540, 860, 190, P(t, B(15.2), .45), COL.y, "QIB!", INK, 120, -.06, 16);
    const pf = P(t, B(19.4), .45); flag("IN", 170, 1060, 190, eo(pf)); flag("US" === "US" ? "EU" : "EU", -999, -999, 1, 0);
    if (pf > 0) { x.save(); x.globalAlpha = eo(P(t, B(20.0), .4)); // US flag drawn simply
      const X = 720, Y = 1060, w = 190, h = 126; for (let i = 0; i < 7; i++) { x.fillStyle = i % 2 ? "#fff" : "#B22234"; x.fillRect(X, Y + i * h / 7, w, h / 7 + 1); } x.fillStyle = "#3C3B6E"; x.fillRect(X, Y, w * .42, h * .54); x.restore(); }
    T("+", 540, 1150, 90, PAPER, { f: "A", w: 400, al: "center", a: P(t, B(19.8)) });
    stamp("QUALIFIED INSTITUTIONAL BUYER", 540, 1250 - 40, P(t, B(16.6), .35), -.03, 40, "#7A1C10");
  }
  if (n === "b5") {
    stIcon("person", 270, 930, 260 * back(P(t, B(22.0), .5)), "#E8A0B0", -.05); stamp("“MEERA” · COMPANY REP", 280, 1120, P(t, B(23.8), .35), -.06, 38);
    bubble(330, 700, 300, 120, P(t, B(25.3), .35), "DOWNLOAD KARO!", 300, 800, 40);
    phone(760, 960, 260, 380, P(t, B(25.5), .5), (w, h) => { x.fillStyle = "#123"; x.fillRect(0, 0, w, h); x.fillStyle = "#2F5DFF"; x.beginPath(); x.roundRect(w / 2 - 60, 80, 120, 120, 28); x.fill();
      T("₹", w / 2, 165, 80, "#fff", { f: "A", w: 400, al: "center" }); x.fillStyle = "#555"; x.fillRect(30, 240, w - 60, 34); T("████ CAPITAL", w / 2, 266, 26, "#fff", { w: 800, al: "center", ls: 0 }); }, .05);
    burst(800, 720, 85, P(t, B(28.9), .4), COL.r, "NAAM CHORI", "#fff", 30, .08);
  }
  if (n === "b6") {
    stIcon("person", 180, 960, 200, PAPER, 0, eo(P(t, B(30.3), .4)));
    for (let i = 0; i < 4; i++) { const p = P(t, B(31.8) + i * .25, .5); stIcon("build", 860, 720 + i * 150, 110 * back(p), "#9A8A6A"); }
    for (let i = 0; i < 10; i++) { const u = cl((t - B(30.6) - i * .35) / 1.4); if (u <= 0 || u >= 1) continue; const j = i % 4; money(lerp(260, 800, eio(u)), lerp(960, 720 + j * 150, eio(u)) - Math.sin(u * Math.PI) * 120, 30); }
    phone(520, 1120, 280, 170, P(t, B(33.6), .45), (w, h) => { T("TOP-UP CAPITAL", 18, 48, 26, "#8FA38F", { w: 800, ls: .02 }); chart(w, h + 20, eo(P(t, B(35.8), 1.5))); }, -.02);
    burst(560, 760, 100, P(t, B(36.8), .4), COL.g, "PROFIT ↑", INK, 40);
  }
  if (n === "b7") {
    for (let i = 0; i < 12; i++) { const k = eo(P(t, B(38.8) + i * .12, .35)); if (k > 0) money(300 + (i % 4) * 140, 1180 - Math.floor(i / 4) * 80 - (1 - k) * 200, 52, k); }
    const v = 1.77 * eo(P(t, B(40.0), 1.2)); if (v > 0) T("₹" + v.toFixed(2) + " CR", 540, 860, 150, COL.r, { f: "A", w: 400, al: "center" });
    stamp("SENT VIA RTGS", 540, 720, P(t, B(41.2), .35), .04, 44, "#7A1C10");
  }
  if (n === "b8") {
    phone(540, 980, 440, 480, P(t, B(42.8), .5), (w, h) => { T("PORTFOLIO VALUE", 24, 56, 28, "#8FA38F", { w: 700, ls: .04 }); const v = 15.5 * eo(P(t, B(46.3), 1.6)); T("₹" + v.toFixed(2) + " Cr", 24, 140, 76, COL.g, { w: 900 }); chart(w, h, eo(P(t, B(45.3), 2))); });
    burst(860, 760, 120, P(t, B(48.9), .4), COL.y, "9×!", INK, 96, .1);
    for (let i = 0; i < 18; i++) { const p = P(t, B(47.4), 1.4); if (p <= 0 || p >= 1) continue; const r0 = rng(i + 3); const a = r0() * 6.28, d = eo(p) * (200 + r0() * 200); x.save(); x.globalAlpha = 1 - p; x.translate(540 + Math.cos(a) * d, 900 + Math.sin(a) * d); x.rotate(p * 6); x.fillStyle = [COL.g, COL.y, PAPER][i % 3]; x.fillRect(-8, -4, 16, 8); x.restore(); }
  }
  if (n === "b9") {
    phone(540, 980, 420, 470, 1, (w, h) => { T("₹15.50 Cr", 24, 120, 70, COL.g, { w: 900 });
      const pr = P(t, B(50.9), .25); x.fillStyle = pr > 0 ? "#0B5" : COL.g; x.beginPath(); x.roundRect(40, h - 110, w - 80, 76, 38); x.fill(); T("WITHDRAW", w / 2, h - 58, 38, INK, { w: 900, al: "center" });
      const pp = P(t, B(51.8), .35); if (pp > 0) { x.save(); x.globalAlpha = eo(pp); x.fillStyle = "rgba(0,0,0,.65)"; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.beginPath(); x.roundRect(24, 120, w - 48, 250, 22); x.fill();
        T("PAY CAPITAL", w / 2, 180, 40, COL.r, { w: 900, al: "center" }); T("GAINS TAX FIRST", w / 2, 226, 40, COL.r, { w: 900, al: "center" }); x.fillStyle = "#ddd"; x.fillRect(48, 262, w - 96, 70);
        T("PRIVATE A/C: XXXX", w / 2, 308, 28, "#333", { w: 800, al: "center", a: P(t, B(54.3)) }); x.restore(); } });
    burst(840, 760, 110, P(t, B(53.0), .4), COL.r, "TAX?!", "#fff", 56, .1);
  }
  if (n === "b10") {
    const sh = eo(P(t, B(58.0), .8));
    phone(540, 980, 420, 470, 1, (w, h) => { if (sh < 1) T("₹15.50 Cr", 24, 120 + sh * 400, 70, COL.g, { w: 900, a: 1 - sh }); T("₹0", w / 2, h / 2 + 50, 150, COL.r, { f: "A", w: 400, al: "center", a: sh });
      x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 3; if (sh > 0) { const r0 = rng(5); for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(w * .6, h * .3); let px = w * .6, py = h * .3; const a = r0() * 6.28; for (let j = 0; j < 4; j++) { px += Math.cos(a + r0() - .5) * 70 * sh; py += Math.sin(a + r0() - .5) * 70 * sh; x.lineTo(px, py); } x.stroke(); } } });
    stamp("SIRF NUMBERS", 540, 1250 - 30, P(t, B(60.7), .35), -.04, 52);
  }
  if (n === "b11") {
    indiaMap(eo(P(t, B(62.3), .5)), 1);
    pinAt(G.pts.mysuru, P(t, B(62.6), .4), "MYSURU", 1); pinAt(G.pts.mumbai, P(t, B(63.6), .4), "MUMBAI", -1); pinAt(G.pts.hyderabad, P(t, B(64.1), .4), "HYDERABAD", 1); pinAt(G.pts.chandigarh, P(t, B(64.8), .4), "CHANDIGARH", 1);
    stamp("SAME SCRIPT", 760, 1180, P(t, B(65.6), .35), .08, 52);
  }
  if (n === "b12") {
    stIcon("shield", 300, 960, 280 * back(P(t, B(68.2), .5)), "#2B4C9B", -.04); if (P(t, B(68.4)) > 0) star(300, 945, 60, 26), x.fillStyle = COL.y, x.fill();
    bubble(700, 830, 420, 200, P(t, B(69.9), .4), "FAKE ADS USE\nBIG BRAND NAMES!", 560, 930, 44);
    stamp("VERIFY BEFORE YOU INVEST", 600, 1130, P(t, B(71.8), .35), -.04, 40, "#7A1C10");
  }
  if (n === "b13") {
    const F = [[76.6, "TIPS ON PERSONAL WHATSAPP"], [79.0, "APP NOT FROM A SEBI-REG. BROKER"], [82.0, "“TAX / FEE” BEFORE WITHDRAWAL"]];
    F.forEach(([tt, s], i) => { const p = P(t, B(tt), .45); if (p <= 0) return; const y = 720 + i * 170;
      x.save(); x.translate(130, y); x.rotate(-.08); x.scale(back(p), back(p)); x.fillStyle = PAPER; x.fillRect(-36, -70, 10, 140); stk(() => { x.beginPath(); x.moveTo(-26, -70); x.quadraticCurveTo(20, -90, 70, -66); x.lineTo(70, -6); x.quadraticCurveTo(20, -30, -26, -10); x.closePath(); }, COL.r); T(String(i + 1), 22, -24, 46, "#fff", { f: "A", w: 400, al: "center" }); x.restore();
      T(s, 230, y - 10, 44, PAPER, { f: "A", w: 400, a: eo(p) }); });
    burst(850, 1120, 100, P(t, B(85.4), .4), COL.r, "STOP!", "#fff", 64, -.06);
  }
  if (n === "b14") {
    const p1 = P(t, B(87.6), .45); if (p1 > 0) { stIcon("shield", 290, 940, 260 * back(p1), COL.g, -.04); x.save(); x.strokeStyle = INK; x.lineWidth = 18; x.lineCap = "round"; x.beginPath(); x.moveTo(240, 940); x.lineTo(280, 985); x.lineTo(350, 890); x.stroke(); x.restore(); T("SEBI REG. CHECK", 290, 1130, 40, PAPER, { f: "A", w: 400, al: "center", a: p1 }); }
    phone(760, 960, 260, 380, P(t, B(89.4), .45), (w, h) => { T("CYBER HELPLINE", w / 2, 70, 24, "#8FA38F", { w: 800, al: "center", ls: .04 }); T("1930", w / 2, 200, 110, "#fff", { f: "A", w: 400, al: "center" }); x.fillStyle = COL.g; x.beginPath(); x.arc(w / 2, h - 80, 44, 0, 7); x.fill(); T("CALL", w / 2, h - 68, 26, INK, { w: 900, al: "center", ls: 0 }); }, .05);
  }
  if (n === "b15") {
    stIcon("person", 240, 990, 220 * back(P(t, B(92.8), .45)), PAPER, -.04);
    const u = eo(P(t, B(93.4), 1.0)); if (u > 0 && u < 1) { x.save(); x.translate(lerp(330, 760, u), 900 - Math.sin(u * Math.PI) * 160); x.rotate(-.4); stk(() => { x.beginPath(); x.moveTo(-40, -30); x.lineTo(50, 0); x.lineTo(-40, 30); x.lineTo(-20, 0); x.closePath(); }, COL.y); x.restore(); }
    stIcon("person", 840, 990, 220 * back(P(t, B(94.4), .45)), "#9FD6A8", .04);
    burst(540, 1110, 110, P(t, B(96.5), .4), COL.g, "FOLLOW", INK, 50);
  }
  x.restore();
}
function post(t, sec) { film(t, sec); }
export default { init, draw, post, HEADS, sections, total: 15, hookLabel: "NEWSREEL", accent: COL.y };
