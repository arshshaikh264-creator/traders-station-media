//#core
export const HQ = { im: null, sec0: -9, tint: "57,255,20" };
const RGB = { "#39FF14": "57,255,20", "#FF3B1F": "255,59,31", "#FFD400": "255,212,0", "#3D5AFE": "80,120,255", "#F3F3EF": "255,255,255", "#C9D6CF": "201,214,207" };
const LT = { "#39FF14": ["#D9FFC9", "#39FF14", "#0FA800"], "#FF3B1F": ["#FFC2B5", "#FF4A2E", "#C21500"], "#FFD400": ["#FFF7C4", "#FFD400", "#E08A00"], "#3D5AFE": ["#D3DCFF", "#6C86FF", "#2B45E8"], "#F3F3EF": ["#FFFFFF", "#F6F8F6", "#B9C7C0"], "#C9D6CF": ["#EAF2EE", "#C9D6CF", "#9FB0A7"] };
// metal gradient text with depth, glow and a moving shine
export function HT2(s, X, Y, sz, c, o = {}) {
  const { al = "left", f = "HD", w = 900, ls = -.02, a = 1, t = 0, glow = 1, deep = 1 } = o; if (a <= 0) return;
  const G = LT[c] || ["#FFFFFF", c, c], rgb = RGB[c] || "255,255,255", ww = tw(s, sz, w, f, ls), X0 = al === "center" ? X - ww / 2 : X;
  x.save(); x.globalAlpha *= a; font(sz, w, f); x.letterSpacing = (ls * sz).toFixed(1) + "px"; x.textAlign = al; x.textBaseline = "alphabetic";
  if (deep) { x.fillStyle = `rgba(0,0,0,.5)`; x.shadowColor = "rgba(0,0,0,.8)"; x.shadowBlur = sz * .16; x.shadowOffsetY = sz * .08; x.fillText(s, X, Y + sz * .05); x.shadowColor = "transparent"; x.shadowOffsetY = 0;
    const d = Math.max(2, Math.round(sz * .045)); x.fillStyle = `rgb(${rgb.split(",").map(v => Math.round(v * .3)).join(",")})`; for (let i = d; i > 0; i -= 1) x.fillText(s, X, Y + i); }
  if (glow) { x.shadowColor = `rgba(${rgb},.55)`; x.shadowBlur = sz * .3 * glow; }
  const g = x.createLinearGradient(0, Y - sz * .78, 0, Y + sz * .04); g.addColorStop(0, G[0]); g.addColorStop(.42, G[1]); g.addColorStop(1, G[2]); x.fillStyle = g; x.fillText(s, X, Y); x.shadowColor = "transparent";
  const u = ((t * .42) % 1.6) - .3, sx = X0 + ww * u, h = x.createLinearGradient(sx - sz * .5, Y, sx + sz * .5, Y - sz * .35); h.addColorStop(0, "rgba(255,255,255,0)"); h.addColorStop(.5, "rgba(255,255,255,.65)"); h.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = h; x.fillText(s, X, Y); x.restore();
}
export function chrome(t, D, logo, idx, label, total = 10) {
  x.save(); x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 14;
  x.drawImage(logo, L, 236, 78, 78); T("TRADERS STATION", L + 96, 274, 32, "#FFFFFF", { w: 800, ls: .02, f: "UI" }); T("@traders_station____", L + 96, 307, 25, "#A9B8B0", { w: 600, ls: 0, f: "UI" });
  const pr = t / D; for (let i = 0; i < 5; i++) { const cx = 862 + i * 32, h = [34, 46, 40, 58, 70][i], k = cl(pr * 5 - i);
    x.fillStyle = "rgba(255,255,255,.14)"; x.fillRect(cx - 1, 300 - h - 8, 2, h + 16); x.beginPath(); x.roundRect(cx - 9, 300 - h, 18, h, 4); x.fill();
    if (k > 0) { x.shadowColor = "rgba(57,255,20,.8)"; x.shadowBlur = 16; const g = x.createLinearGradient(0, 300 - h, 0, 300); g.addColorStop(0, "#C8FFB8"); g.addColorStop(.5, "#39FF14"); g.addColorStop(1, "#12A800"); x.fillStyle = g; x.fillRect(cx - 1, 300 - h - 8, 2, h + 16); x.beginPath(); x.roundRect(cx - 9, 300 - h * k, 18, h * k, 4); x.fill(); x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 14; } }
  if (idx != null) { T(String(idx).padStart(2, "0"), L, 386, 31, COL.g, { w: 800, ls: 0, f: "UI" }); T("/ " + total, L + 46, 386, 31, "#A9B8B0", { w: 600, ls: 0, f: "UI" }); T(label, R, 386, 27, "#A9B8B0", { w: 700, al: "right", ls: .12, f: "UI" }); }
  T("Education only · Not financial advice", W / 2, 1548, 26, "#93A29A", { w: 600, al: "center", ls: 0, f: "UI" }); x.restore();
}
export function captions(t, caps, accent = COL.g) {
  const c = caps.find(c => t >= c.s && t < c.e + .05); if (!c) return; const toks = [];
  c.t.split(/(\*[^*]+\*)/).filter(Boolean).forEach(seg => { const em = seg.startsWith("*"); seg.replace(/\*/g, "").split(" ").filter(Boolean).forEach(w => toks.push({ w, em })); });
  let sz = 74; const gap = () => sz * .26, lines = () => { const out = [[]]; let lw = 0; for (const k of toks) { const ww = tw(k.w, sz, k.em ? 900 : 800); if (lw + ww > R - L && out[out.length - 1].length) { out.push([]); lw = 0; } out[out.length - 1].push(k); lw += ww + gap(); } return out; };
  let ls = lines(); while (ls.length > 1 && sz > 60) { sz -= 2; ls = lines(); } while (ls.length > 2 && sz > 44) { sz -= 4; ls = lines(); }
  const dur = Math.max(.3, (c.e - c.s) * .6), n = toks.length, out = e3(P(t, c.e - .1, .14)); let i = 0;
  ls.forEach((line, li) => { let X = L; const Y = 1482 - (ls.length - 1 - li) * sz * 1.1;
    for (const k of line) { const t0 = c.s + dur * i / n, p = eo(P(t, t0, .2)), ww = tw(k.w, sz, k.em ? 900 : 800); if (p > 0) { const z = k.em ? 1 + .14 * (1 - e3(P(t, t0, .28))) : 1; x.save(); x.translate(X + ww / 2, Y + (1 - p) * sz * .25 - out * sz * .12); x.scale(z, z); x.globalAlpha *= p * (1 - out);
        x.lineJoin = "round"; font(sz, k.em ? 900 : 800, "IT"); x.letterSpacing = (-.03 * sz).toFixed(1) + "px"; x.textAlign = "center"; x.shadowColor = "rgba(0,0,0,.9)"; x.shadowBlur = 18; x.lineWidth = sz * .12; x.strokeStyle = "rgba(0,0,0,.55)"; x.strokeText(k.w, 0, 0);
        x.shadowColor = k.em ? "rgba(57,255,20,.6)" : "rgba(0,0,0,.6)"; x.shadowBlur = k.em ? 26 : 8; x.fillStyle = k.em ? accent : "#FFFFFF"; x.fillText(k.w, 0, 0); x.restore(); } X += ww + gap(); i++; } });
}
export function headline(t, sec, TL, extra = {}, top = 406) {
  const H0 = extra[sec.n] || HEAD[sec.n]; if (!H0) return top; let Y = top; const base = sec.n === "hook" ? 0 : sec.n === "end" ? TL.es : TL.bs;
  for (const [ti, to, s, sz, c] of H0) { const a = base + ti, b = to == null ? sec.b - .3 : base + to, big = sz > 60, fz = Math.min(sz, sz * (R - L) / tw(s, sz, 900, "HD", -.02)), yy = Y + fz * .74;
    if (t >= a && t <= b + .5) { const pi = eo(P(t, a, .5)), po = e3(P(t, b, .3)); x.save(); x.beginPath(); x.rect(0, yy - fz * 1.1, W, fz * 1.42); x.clip(); HT2(s, L, yy + (1 - pi) * fz * 1.2 - po * fz * 1.25, fz, big ? COL[c] : "#C9D6CF", { t: t - a, glow: big ? 1 : 0, deep: big ? 1 : 0 }); x.restore(); }
    if (to == null || t < b + .4) Y = yy + 24; }
  return Y;
}
//#kit
const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const A1 = mk(54, 96), A2 = mk(54, 96), AG = A1.getContext("2d"), AH = A2.getContext("2d"); let lastT = -9; AG.fillStyle = "#04120A"; AG.fillRect(0, 0, 54, 96);
const DUST = (() => { const r = rng(28), o = []; for (let i = 0; i < 46; i++) o.push([r() * W, r() * H, 1.5 + r() * 4.5, .25 + r() * .75, r() * 7]); return o; })();
const dot = mk(64, 64); { const g = dot.getContext("2d"), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(200,255,190,1)"); q.addColorStop(.3, "rgba(120,255,110,.5)"); q.addColorStop(1, "rgba(57,255,20,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }
K.bg = (t) => {
  // living backdrop: soft light taken from the picture on screen, cross-fading as pictures change
  AH.globalAlpha = 1; AH.fillStyle = "#06150D"; AH.fillRect(0, 0, 54, 96);
  if (HQ.im) { const im = HQ.im, s = Math.max(54 / im.width, 96 / im.height) * 1.15; AH.filter = "blur(5px) saturate(1.5) brightness(.8)"; AH.drawImage(im, 27 - im.width * s / 2, 44 - im.height * s / 2, im.width * s, im.height * s); AH.filter = "none"; }
  AG.globalAlpha = Math.abs(t - lastT) > .1 ? 1 : .07; AG.drawImage(A2, 0, 0); lastT = t;
  x.save(); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high"; x.drawImage(A1, -40, -40, W + 80, H + 80);
  let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "rgba(2,8,5,.80)"); g.addColorStop(.3, "rgba(3,12,8,.50)"); g.addColorStop(.62, "rgba(3,12,8,.52)"); g.addColorStop(.8, "rgba(2,8,5,.80)"); g.addColorStop(1, "rgba(1,5,3,.92)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.globalAlpha = .55; x.drawImage(HT, 0, Math.sin(t * .3) * 6); x.globalAlpha = 1; x.globalCompositeOperation = "lighter";
  for (const [bx, an, c, w] of [[120, .34 + .06 * Math.sin(t * .35), "57,255,20", 300], [980, -.38 + .07 * Math.sin(t * .28 + 2), HQ.tint, 340]]) { x.save(); x.translate(bx, -80); x.rotate(-an); g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, `rgba(${c},.026)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; for (let q = 1; q <= 9; q++) { const v = w * q / 9 * 1.15; x.beginPath(); x.moveTo(-3 - q * 2, 0); x.lineTo(3 + q * 2, 0); x.lineTo(v, 1500); x.lineTo(-v, 1500); x.fill(); } x.restore(); }
  g = x.createRadialGradient(540, 940, 60, 540, 940, 760); g.addColorStop(0, `rgba(${HQ.tint},.13)`); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 180, W, 1520);
  // floor grid that runs towards the viewer
  const Y0 = 1300, HH = H - Y0; g = x.createLinearGradient(0, Y0, 0, H); g.addColorStop(0, "rgba(57,255,20,0)"); g.addColorStop(.45, "rgba(57,255,20,.20)"); g.addColorStop(1, "rgba(57,255,20,.34)"); x.strokeStyle = g; x.lineWidth = 2; x.beginPath();
  for (let i = -9; i <= 9; i++) { x.moveTo(540 + i * 58, Y0); x.lineTo(540 + i * 290, H); } for (let i = 0; i < 9; i++) { const u = ((i + (t * .45) % 1) / 9), y = Y0 + HH * u * u; x.moveTo(0, y); x.lineTo(W, y); } x.stroke();
  if (HQ.full && HQ.full.length) { x.globalCompositeOperation = "source-over"; x.imageSmoothingQuality = "high";
    for (const [im, al, z] of HQ.full) { x.globalAlpha = al; { const Y0 = 955 - 900 * z; if (Y0 > 0) { x.save(); x.translate(0, Y0); x.scale(1, -1); x.drawImage(im, 0, 0, im.width, 80 * im.height / H, 540 - 540 * z, -2, W * z, 80 * z); x.restore(); } x.drawImage(im, 540 - 540 * z, 955 - 900 * z, W * z, H * z); }; }
    x.globalAlpha = HQ.cov; let q = x.createLinearGradient(0, 0, 0, 640); q.addColorStop(0, "rgba(2,9,6,.90)"); q.addColorStop(.62, "rgba(2,9,6,.74)"); q.addColorStop(.86, "rgba(2,9,6,.34)"); q.addColorStop(1, "rgba(2,9,6,0)"); x.fillStyle = q; x.fillRect(0, 0, W, 640);
    q = x.createLinearGradient(0, 1300, 0, H); q.addColorStop(0, "rgba(2,9,6,0)"); q.addColorStop(.20, "rgba(2,9,6,.70)"); q.addColorStop(.45, "rgba(2,9,6,.86)"); q.addColorStop(1, "rgba(1,6,4,.96)"); x.fillStyle = q; x.fillRect(0, 1300, W, H - 1300);
    x.globalCompositeOperation = "lighter"; x.globalAlpha = HQ.cov; q = x.createRadialGradient(540, H + 120, 40, 540, H + 120, 760); q.addColorStop(0, `rgba(${HQ.tint},.30)`); q.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = q; x.fillRect(0, 1100, W, H - 1100); x.globalAlpha = 1; }
  for (const [X, Y, r, v, ph] of DUST) { const y = ((Y - t * 34 * v) % H + H) % H, q = r * 5; x.globalAlpha = (.18 + .22 * Math.sin(t * 1.3 + ph) ** 2) * v * (1 - .55 * (HQ.cov || 0)); x.drawImage(dot, X + 26 * Math.sin(t * .4 + ph) - q, y - q, q * 2, q * 2); }
  x.restore();
};
K.post = (t, sec) => {
  if (sec && sec.n !== "hook") { const u = (t - sec.a) / .5; if (u > 0 && u < 1) { const X = -500 + 2100 * u, g = x.createLinearGradient(X - 260, 0, X + 260, 180); x.save(); x.globalCompositeOperation = "lighter"; const a = .30 * Math.sin(Math.PI * u); g.addColorStop(0, "rgba(57,255,20,0)"); g.addColorStop(.5, `rgba(190,255,180,${a})`); g.addColorStop(1, "rgba(57,255,20,0)"); x.fillStyle = g; x.fillRect(0, 0, W, H); x.restore(); } }
  const f = Math.round(t * 30); x.save(); x.globalAlpha = .035; x.globalCompositeOperation = "soft-light"; x.drawImage(NZ[f % 3], 0, 0, W, H); x.restore();
  const g = x.createRadialGradient(540, 930, 700, 540, 930, 1250); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.38)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
};
//#scenes
const FR = {}; const frames = nm => { if (FR[nm] == null) { let n = 0; while (IMG[nm + '_' + String(n).padStart(3, '0')]) n++; FR[nm] = n; } return FR[nm]; };
function refIm(nm, t, vs) { const n = frames(nm); if (!n) { if (!IMG[nm]) throw new Error("no image " + nm); return IMG[nm]; } return IMG[nm + '_' + String(Math.max(0, Math.min(n - 1, Math.floor((t - vs) * 30 + .01)))).padStart(3, '0')]; }
const TINT = { g: "57,255,20", r: "255,59,31", y: "255,200,40", b: "80,120,255" };
// whole reference scenes, full screen (user, 28 Dec 2026: "capture the 100% reference image"): no box, no crop; soft cross-fade and slow push-in
const FULLS = () => { const o = [], hk = HOOKE[V] || [], b0 = B(0); hk.forEach((e, i) => { if (e[0] === "refp") o.push([e[1], e[2] == null ? b0 : e[2], e[3], e[8] == null ? 0 : e[8]]); }); BODYE.forEach(e => { if (e[0] === "refp") o.push([B(e[1]), e[2] == null ? 1e6 : B(e[2]), e[3], e[8] == null ? 0 : B(e[8])]); }); o.sort((p, q) => p[0] - q[0]); o.forEach((e, i) => { const n = o[i + 1]; e[4] = !!(n && n[0] - e[1] < .16); if (e[4]) e[1] = n[0]; }); return o; };
function ambient(t, sec) {
  const F = HQ.FF || (HQ.FF = FULLS()); HQ.im = null; HQ.full = []; let cov = 0;
  for (const [a, b, nm, vs, joined] of F) { if (t < a - .02) break; const end = b + .26; HQ.im = refIm(nm, Math.min(t, b), vs); if (t > end) continue; const i = a <= 0 ? 1 : cl((t - a + .02) / .2), out = joined ? 1 : 1 - cl((t - b) / .24); if (HQ.im.height < HQ.im.width * 1.5) continue; const al = i * out; if (al <= 0) continue; HQ.full.push([HQ.im, al, 1.0 + .009 * Math.min(4, Math.max(0, t - a)) + .07 * (1 - e3(cl((t - a) / .45)))]); cov = Math.max(cov * (1 - i), al); }
  HQ.cov = cov;
  const h = HEADS[sec.n] || []; const c = h.length ? h[h.length - 1][4] : "g"; HQ.tint = TINT[c] || TINT.g;
}
function refpX(g, p, t, conv) {
  const [nm, , , , , vs] = g, t0 = vs == null ? 0 : conv(vs), im = refIm(nm, t, t0); if (im.height > im.width * 1.5) return; const s = Math.min(1000 / im.width, 660 / im.height), ww = im.width * s, hh = im.height * s, k = e3(p), cy = 938 + 6 * Math.sin(t * 1.5);
  x.save(); x.globalAlpha *= eo(p); x.translate(540, cy + (1 - k) * 70); x.rotate((1 - k) * .035 + .006 * Math.sin(t * 1.1)); const z = (.9 + .1 * k); x.scale(z, z);
  x.save(); x.shadowColor = `rgba(${HQ.tint},.55)`; x.shadowBlur = 70; x.fillStyle = "#04100A"; x.beginPath(); x.roundRect(-ww / 2, -hh / 2, ww, hh, 34); x.fill(); x.shadowColor = "rgba(0,0,0,.85)"; x.shadowBlur = 50; x.shadowOffsetY = 30; x.fill(); x.restore();
  x.save(); x.beginPath(); x.roundRect(-ww / 2, -hh / 2, ww, hh, 34); x.clip(); const kb = 1.0 + .045 * cl((t - t0) / 5); x.imageSmoothingQuality = "high"; x.drawImage(im, -ww / 2 * kb, -hh / 2 * kb, ww * kb, hh * kb);
  const u = ((t - t0) % 3.4) / 1.1; if (u < 1 && u > 0) { const X = -ww / 2 - 200 + (ww + 400) * u, q = x.createLinearGradient(X - 120, 0, X + 120, 60); q.addColorStop(0, "rgba(255,255,255,0)"); q.addColorStop(.5, "rgba(255,255,255,.20)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(-ww / 2, -hh / 2, ww, hh); }
  const tp = x.createLinearGradient(0, -hh / 2, 0, -hh / 2 + 130); tp.addColorStop(0, "rgba(255,255,255,.13)"); tp.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = tp; x.fillRect(-ww / 2, -hh / 2, ww, 130); x.restore();
  const st = x.createLinearGradient(-ww / 2, -hh / 2, ww / 2, hh / 2); st.addColorStop(0, "rgba(255,255,255,.95)"); st.addColorStop(.35, `rgba(${HQ.tint},.9)`); st.addColorStop(.7, "rgba(255,255,255,.25)"); st.addColorStop(1, `rgba(${HQ.tint},1)`); x.strokeStyle = st; x.lineWidth = 4; x.beginPath(); x.roundRect(-ww / 2, -hh / 2, ww, hh, 34); x.stroke(); x.restore();
}
const QO = { "🔍": "mag", "⚖️": "scale", "1️⃣": "1", "2️⃣": "2", "3️⃣": "3", "🤔": "ask", "📄": "doc", "🔖": "save", "⚠️": "warn", "🏛️": "sebi", "📲": "share", "👥": "people", "🚀": "rush", "🔔": "bell", "🚆": "train", "✈️": "jet", "🏗️": "infra", "🚜": "rural", "💼": "case", "🧰": "all", "⏰": "march", "⏸️": "lock", "📰": "bell", "🎣": "scam", "🔐": "lock", "😴": "seven", "😊": "bell", "🗺️": "solar", "🧾": "bill", "📝": "form", "🧮": "money" };
function emoX(g, p, t) { const [e, cx, cy, z] = g, im = IMG["q_" + QO[e]]; if (!im) return emoX_old(g, p, t); const k = back(p), solo = z >= 285, low = z <= 210, hh = solo ? 800 : low ? z * 3 : 640, ww = hh * im.width / im.height, yy = solo ? 910 : low ? cy : 838;
  x.save(); x.translate(cx, yy + Math.sin(t * 1.7) * 7); x.rotate(.014 * Math.sin(t * 1.2)); x.scale(k, k); x.globalAlpha *= eo(p); x.imageSmoothingQuality = "high"; x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 40; x.shadowOffsetY = 24; x.drawImage(im, -ww / 2, -hh / 2, ww, hh); x.restore(); }
function numQ(g, p, t, t0) { const z = fitz(g[0], g[1], g[3], "HD", 900, -.02, 0), k = 1 + .28 * (1 - e3(cl((t - t0) / .3))); x.save(); x.translate(g[1], g[2] - z * .36); x.scale(k, k); HT2(g[0], 0, z * .36, z, col(g[4] || "y"), { al: "center", a: eo(p), t: t - t0 }); x.restore(); }
function labQ(g, p) { HT2(g[0], g[1], g[2], fitz(g[0], g[1], g[3] || 40, "A", 400, .03, 0), col(g[4] || "w"), { al: "center", f: "A", w: 400, ls: .03, a: eo(p), glow: 0 }); }
function stampQ(g, p) { const [s, cx, cy, z0, c] = g, z = fitz(s, cx, z0 || 70, "A", 400, .02, 58), C = col(c || "r"), k = 1 + .4 * (1 - e3(p)), w = tw(s, z, 400, "A", .02) + z * .9, h = z * 1.55, dk = c === "y" || c === "g"; x.save(); x.translate(cx, cy); x.rotate(-.045); x.scale(k, k); x.globalAlpha *= eo(p); x.shadowColor = C; x.shadowBlur = 44; const q = x.createLinearGradient(0, -h / 2, 0, h / 2); q.addColorStop(0, dk ? "#FFFFFF" : "#FF9A86"); q.addColorStop(.25, C); q.addColorStop(1, c === "y" ? "#E09000" : c === "g" ? "#12B000" : "#B01000"); x.fillStyle = q; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 20); x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = 3; x.beginPath(); x.roundRect(-w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 14); x.stroke(); T(s, 0, z * .36, z, dk ? "#0A0F0B" : "#FFFFFF", { f: "A", w: 400, al: "center", ls: .02 }); x.restore(); }
function rowsX(g, p, t, conv) { const [y0, L0, gap = 118] = g; x.save(); x.globalAlpha *= eo(p); L0.forEach(([em, a, b, c, tk], i) => { const q = cl((t - conv(tk)) / .4); if (q <= 0) return; const cc = col(c), rgb = TINT[c] || "255,255,255", Y = y0 + i * gap, h = gap - 22; x.save(); x.globalAlpha *= eo(q); x.translate(540 + (1 - eo(q)) * 120, Y);
  x.save(); x.shadowColor = `rgba(${rgb},.6)`; x.shadowBlur = 40; let G = x.createLinearGradient(0, -h / 2, 0, h / 2); G.addColorStop(0, "#12241B"); G.addColorStop(1, "#050C08"); x.fillStyle = G; x.beginPath(); x.roundRect(-490, -h / 2, 980, h, 30); x.fill(); x.restore();
  G = x.createLinearGradient(-490, 0, 490, 0); G.addColorStop(0, `rgba(${rgb},.30)`); G.addColorStop(.5, `rgba(${rgb},.04)`); G.addColorStop(1, `rgba(${rgb},.16)`); x.fillStyle = G; x.beginPath(); x.roundRect(-490, -h / 2, 980, h, 30); x.fill(); G = x.createLinearGradient(-490, -h / 2, 490, h / 2); G.addColorStop(0, "rgba(255,255,255,.9)"); G.addColorStop(.3, cc); G.addColorStop(1, `rgba(${rgb},.6)`); x.strokeStyle = G; x.lineWidth = 3.5; x.stroke();
  T(em, -418, 24, 68, "#fff", { f: "UI", w: 600, al: "center", ls: 0 }); let bz = 58; while (b && bz > 34 && tw(b, bz, 400, "A", .02) > 430) bz--; const bw = b ? tw(b, bz, 400, "A", .02) : 0; let az = 46; while (az > 26 && tw(a, az, 400, "A", .02) > 780 - bw) az--; T(a, -356, az * .36, az, "#FFFFFF", { f: "A", w: 400, ls: .02 }); if (b) HT2(b, 456 - bw, bz * .36, bz, cc, { f: "A", w: 400, ls: .02, t: t - conv(tk) }); x.restore(); }); x.restore(); }
function pillX(g, p) { const [s, cx, cy, z, c, ink] = g; let zz = z; const room = 2 * Math.min(cx - 40, 1040 - cx); while (tw(s, zz, 400, "A", .02) + zz * 1.4 > room) zz--; const C = col(c), rgb = TINT[c] || "255,255,255", k = back(p), w = tw(s, zz, 400, "A", .02) + zz * 1.4, h = zz * 1.62; x.save(); x.globalAlpha *= eo(p); x.translate(cx, cy); x.scale(k, k); x.shadowColor = `rgba(${rgb},.7)`; x.shadowBlur = 40; const q = x.createLinearGradient(0, -h / 2, 0, h / 2); q.addColorStop(0, "#FFFFFF"); q.addColorStop(.22, C); q.addColorStop(.75, C); q.addColorStop(1, `rgb(${rgb.split(",").map(v => Math.round(v * .55)).join(",")})`); x.fillStyle = q; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, h / 2); x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(255,255,255,.7)"; x.lineWidth = 3; x.stroke(); T(s, 0, zz * .36, zz, ink || (c === "r" || c === "b" ? "#fff" : "#0A0F0B"), { f: "A", w: 400, al: "center", ls: .02 }); x.restore(); }
