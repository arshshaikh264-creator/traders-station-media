// shared kit primitives; each kit passes a skin {ink, paper, outline(build, fill, lw), land, coast, sea}
import { W, H, COL, cl, lerp, P, eo, e3, eio, back, x, setCtx, T, tw, flag, icon, ipath, rng } from "./core.js";
export const SC = [540, 930];
let mc, mx; export function mapCanvas() { if (!mc) { mc = document.createElement("canvas"); mc.width = W; mc.height = H; mx = mc.getContext("2d"); } return [mc, mx]; }
const EX = {
  barrel: "M22 14 Q50 6 78 14 L78 86 Q50 94 22 86 Z M22 36 L78 36 M22 64 L78 64",
  pump: "M18 12 H58 V88 H18 Z M26 20 V44 H50 V20 Z M58 30 L74 40 V76 Q74 84 80 84 Q86 84 86 76 V46 L78 36",
  rupee: "M50 6 A44 44 0 1 1 49.9 6 Z M32 28 H68 M32 40 H68 M36 28 Q60 28 60 42 Q60 56 36 56 L64 78",
  chart: "M10 10 H90 V90 H10 Z M20 74 L40 54 L54 64 L80 30 M66 30 H80 V44",
};
const EXP = {}; const ep = n => EXP[n] || (EXP[n] = new Path2D(EX[n]));
export function makeKit(S) {
  const K = {
    accent: COL.g, S,
    init(o) { K.G = o.G; K.IMG = o.IMG; K.TL = o.TL; K.paths = K.G.countries.map(c => ({ id: c.id, p: new Path2D(c.d), c: c.c, n: c.n })); S.init && S.init(K); },
    st(build, fill, lw = 1, path) { S.outline(build, fill, lw, path); },
    map(cam, hi = {}, a = 1) {
      const pj = p => [SC[0] + (p[0] - cam.x) * cam.z, SC[1] + (p[1] - cam.y) * cam.z];
      if (a <= 0) return pj;
      const [c, m] = mapCanvas(); m.setTransform(1, 0, 0, 1, 0, 0); m.clearRect(0, 0, W, H);
      m.save(); m.translate(SC[0], SC[1]); m.scale(cam.z, cam.z); m.translate(-cam.x, -cam.y);
      S.drawLand(m, K.paths, hi, cam); m.restore();
      // soft edge fade, keeps everything inside the safe area without drawing any frame
      m.globalCompositeOperation = "destination-in";
      let g = m.createLinearGradient(35, 0, 1045, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.14, "#000"); g.addColorStop(.86, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = g; m.fillRect(0, 0, W, H);
      g = m.createLinearGradient(0, 600, 0, 1260); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(.16, "#000"); g.addColorStop(.86, "#000"); g.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = g; m.fillRect(0, 0, W, H);
      m.globalCompositeOperation = "source-over";
      x.save(); x.globalAlpha *= a; x.drawImage(c, 0, 0); x.restore(); return pj;
    },
    pin(p, label, pr, col = COL.r, side = 1) {
      if (pr <= 0) return; const [px, py] = p, k = back(pr);
      x.save(); x.translate(px, py); x.scale(k, k);
      K.st(() => { x.beginPath(); x.arc(0, -34, 20, Math.PI * .85, Math.PI * .15); x.lineTo(0, 0); x.closePath(); }, col); x.beginPath(); x.arc(0, -34, 7, 0, 7); x.fillStyle = "#fff"; x.fill(); x.restore();
      S.label(label, px + side * 34, py - 26, side, eo(pr));
    },
    arc(a, b, u, col = COL.r) {
      const mxp = (a[0] + b[0]) / 2, myp = Math.min(a[1], b[1]) - 220; const q = (s) => [lerp(lerp(a[0], mxp, s), lerp(mxp, b[0], s), s), lerp(lerp(a[1], myp, s), lerp(myp, b[1], s), s)];
      const e = eio(u); x.save(); x.setLineDash(S.dash || [18, 14]); x.lineWidth = 7; x.strokeStyle = col; x.lineCap = "round"; x.beginPath();
      for (let i = 0; i <= 40; i++) { const s = e * i / 40; const [px, py] = q(s); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); x.restore();
      if (u < 1) { const [hx, hy] = q(e), [px, py] = q(Math.max(0, e - .02)); K.rocket(hx, hy, Math.atan2(hy - py, hx - px), .8); }
    },
    rocket(cx, cy, ang, s = 1) {
      x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(s, s);
      const fl = 30 + Math.random() * 0; x.fillStyle = COL.y; x.beginPath(); x.moveTo(-40, 0); x.lineTo(-40 - fl, -9); x.lineTo(-40 - fl * 1.5, 0); x.lineTo(-40 - fl, 9); x.closePath(); x.fill();
      K.st(() => { x.beginPath(); x.moveTo(36, 0); x.quadraticCurveTo(20, -14, -40, -12); x.lineTo(-40, 12); x.quadraticCurveTo(20, 14, 36, 0); x.closePath(); }, "#E8E8E2", .8); x.restore();
    },
    boom(cx, cy, p) {
      if (p <= 0 || p >= 1) return; const r = rng(9);
      x.save(); x.globalAlpha *= 1 - p;
      for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = eo(p) * (60 + r() * 120); x.beginPath(); x.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (1 - p) * (18 + r() * 22), 0, 7); x.fillStyle = [COL.y, "#FF8A1F", COL.r][i % 3]; x.fill(); }
      x.beginPath(); x.arc(cx, cy, 30 + eo(p) * 90, 0, 7); x.fillStyle = "rgba(255,220,120,.5)"; x.fill(); x.restore();
    },
    tower(cx, base, h, fill, fire = 0, t = 0) { // Kingdom Centre silhouette (generic)
      const w = h * .28; x.save();
      const b = () => { x.beginPath(); x.moveTo(cx - w / 2, base); x.lineTo(cx - w * .36, base - h); x.lineTo(cx + w * .36, base - h); x.lineTo(cx + w / 2, base); x.closePath();
        x.moveTo(cx - w * .27, base - h - 1); x.quadraticCurveTo(cx, base - h * .5, cx + w * .27, base - h - 1); x.closePath(); };
      K.st(b, fill, .8);
      if (fire > 0) { const r = rng(Math.floor(t * 12)); for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(cx + w * .3 + r() * 16, base - h * .9 - r() * 30, (8 + r() * 12) * fire, 0, 7); x.fillStyle = i % 2 ? COL.y : "#FF6A1F"; x.fill(); } }
      x.restore();
    },
    skyline(cx, base, t, o = {}) {
      const a = o.a == null ? 1 : o.a; if (a <= 0) return; x.save(); x.globalAlpha *= a;
      const n = o.towers || 5, hs = [260, 380, 520, 330, 420, 300, 360], xs = Array.from({ length: n }, (_, i) => cx + (i - (n - 1) / 2) * (n > 5 ? 150 : 170));
      xs.forEach((X, i) => {
        const h = hs[i % hs.length] * (n > 5 ? .8 : 1); const hit = o.hits ? o.hits[i] : null; const hp = hit ? P(t, hit, .5) : 0;
        if (i === Math.floor(n / 2) && !o.hits) K.tower(X, base, 560, S.bld2 || "#2B2B30", o.fire ? 1 : (o.hit && t > o.hit ? 1 : 0), t);
        else { K.st(() => { x.beginPath(); x.rect(X - 46, base - h, 92, h); }, hp > 0 ? "#3A2A26" : (S.bld || "#24242A"), .8);
          x.fillStyle = S.win || "rgba(255,210,120,.55)"; for (let r = 0; r < h / 40 - 1; r++) for (let c = 0; c < 3; c++) if ((r * 7 + c * 3 + i) % 4) x.fillRect(X - 32 + c * 24, base - h + 20 + r * 40, 12, 14);
          if (hit) K.boom(X, base - h + 30, P(t, hit, .8)); if (hp >= 1) K.tower && (() => { const r = rng(Math.floor(t * 12) + i); for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(X - 20 + r() * 40, base - h + 10 - r() * 20, 8 + r() * 8, 0, 7); x.fillStyle = k % 2 ? COL.y : "#FF6A1F"; x.fill(); } })(); }
      });
      x.restore();
    },
    compose() {},
    card(img, cx, cy, w, p, rot = 0) { if (p <= 0) return; const h = w * img.height / img.width, k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot * (2 - p)); x.scale(k, k); S.frame(-w / 2, -h / 2, w, h); x.drawImage(img, -w / 2, -h / 2, w, h); S.frameTop && S.frameTop(-w / 2, -h / 2, w, h); x.restore(); },
    footage(img, cx, cy, w, p, rot = 0) { K.card(img, cx, cy, w, p, rot); S.live && p > 0 && S.live(cx, cy, w, w * img.height / img.width, rot, p); },
    burst(text, cx, cy, r, p, fill, tc = "#111", sz = 60, rot = -.08, n = 14) {
      if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
      K.st(() => { x.beginPath(); const R0 = rng(n * 7 + r); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, rr = i % 2 ? r * .66 : r * (.92 + R0() * .16); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8); } x.closePath(); }, fill);
      const ls = text.split("\n"); ls.forEach((s, i) => T(s, 0, sz * .36 + (i - (ls.length - 1) / 2) * sz * 1.02, sz, tc, { f: "A", w: 400, al: "center", ls: .01 })); x.restore();
    },
    big(text, cx, cy, sz, col, p, rot = 0) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(k, k); S.bigText(text, sz, col); x.restore(); },
    bubble(text, cx, cy, w, h, p, tx, ty, sz = 44) {
      if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
      K.st(() => { x.beginPath(); x.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); x.moveTo(-w * .12, h * .36); x.lineTo((tx - cx), (ty - cy)); x.lineTo(w * .08, h * .42); }, S.bubbleFill || "#fff");
      x.beginPath(); x.ellipse(0, 0, w / 2 - 4, h / 2 - 4, 0, 0, 7); x.fillStyle = S.bubbleFill || "#fff"; x.fill();
      const ls = text.split("\n"); ls.forEach((s, i) => T(s, 0, sz * .36 + (i - (ls.length - 1) / 2) * sz * 1.05, sz, S.bubbleInk || "#111", { f: "A", w: 400, al: "center", ls: .01 })); x.restore();
    },
    stamp(text, cx, cy, p, rot = -.05, sz = 52, col = COL.r) {
      if (p <= 0) return; const k = 1 + (1 - eo(p)) * .8; x.save(); x.globalAlpha *= cl(p * 3); x.translate(cx, cy); x.rotate(rot); x.scale(k, k);
      const w = tw(text, sz, 400, "A", .02) + 44; K.st(() => { x.beginPath(); x.rect(-w / 2, -sz * .8, w, sz * 1.3); }, col, .8); T(text, 0, sz * .34, sz, "#fff", { f: "A", w: 400, al: "center", ls: .02 }); x.restore();
    },
    icon(n, cx, cy, s, fill, rot = 0, a = 1) {
      if (s <= 1) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s / 100, s / 100); x.translate(-50, -50);
      const p = EX[n] ? ep(n) : ipath(n); K.st(null, fill, 100 / s, p); x.restore();
    },
    flagX(kind, cx, cy, w, p) {
      if (p <= 0) return; const h = w * 2 / 3, k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.rotate(-.04);
      K.st(() => { x.beginPath(); x.rect(-w / 2, -h / 2, w, h); }, "#fff", .9);
      if (kind === "IN") flag("IN", -w / 2, -h / 2, w);
      else if (kind === "SA") { x.fillStyle = "#006C35"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#fff"; x.fillRect(-w * .3, h * .14, w * .6, h * .05); x.lineWidth = h * .05; x.strokeStyle = "#fff"; x.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; x.lineTo(-w * .3 + u * w * .6, -h * .08 + Math.sin(u * 18) * h * .06); } x.stroke(); }
      else if (kind === "PK") { x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 2, w * .25, h); x.fillStyle = "#01411C"; x.fillRect(-w / 4, -h / 2, w * .75, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * .14, 0, h * .3, 0, 7); x.fill(); x.fillStyle = "#01411C"; x.beginPath(); x.arc(w * .2, -h * .06, h * .26, 0, 7); x.fill(); star5(w * .25, -h * .12, h * .08, "#fff"); }
      else if (kind === "TR") { x.fillStyle = "#E30A17"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(-w * .1, 0, h * .26, 0, 7); x.fill(); x.fillStyle = "#E30A17"; x.beginPath(); x.arc(-w * .04, 0, h * .21, 0, 7); x.fill(); star5(w * .12, 0, h * .1, "#fff"); }
      x.restore();
    },
    target(cx, cy, r, p, t) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx, cy); x.rotate(t * .8); x.strokeStyle = COL.r; x.lineWidth = 8; x.beginPath(); x.arc(0, 0, r * (2 - eo(p)) * .6, 0, 7); x.stroke(); for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); x.beginPath(); x.moveTo(r * .3, 0); x.lineTo(r * .9, 0); x.stroke(); } x.restore(); },
    hourglass(cx, cy, s, p, t) {
      if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.rotate(Math.sin(t * 2) * .06);
      K.st(() => { x.beginPath(); x.moveTo(-s * .5, -s); x.lineTo(s * .5, -s); x.lineTo(s * .06, 0); x.lineTo(s * .5, s); x.lineTo(-s * .5, s); x.lineTo(-s * .06, 0); x.closePath(); }, "#F2E6C8");
      const f = (t * .3) % 1; x.fillStyle = COL.y; x.beginPath(); x.moveTo(-s * .4 * (1 - f), -s * .2 * (1 - f) - s * .1); x.lineTo(s * .4 * (1 - f), -s * .2 * (1 - f) - s * .1); x.lineTo(0, -s * .04); x.closePath(); x.fill(); x.beginPath(); x.moveTo(0, s * (1 - f * .6) - 4); x.lineTo(s * .4, s - 8); x.lineTo(-s * .4, s - 8); x.closePath(); x.fill(); x.restore();
    },
    chart(cx, cy, w, h, k, p, t) {
      if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx - w / 2, cy - h / 2);
      S.chartBg && S.chartBg(w, h);
      const n = 60, r = rng(4), pts = []; let v = .25; for (let i = 0; i <= n; i++) { v += (r() - .45) * .05 + (i > 40 ? .022 : 0); pts.push(v); }
      x.lineWidth = 9; x.lineJoin = "round"; x.strokeStyle = COL.g; x.beginPath(); const m = Math.max(1, Math.floor(n * k));
      for (let i = 0; i <= m; i++) { const X = i / n * w, Y = h - 30 - pts[i] * (h - 60) / 1.4; i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke();
      const X = m / n * w, Y = h - 30 - pts[m] * (h - 60) / 1.4; x.beginPath(); x.arc(X, Y, 12, 0, 7); x.fillStyle = COL.g; x.fill();
      T("BRENT CRUDE", 20, 50, 40, S.chartInk || "#fff", { f: "A", w: 400, ls: .02 }); x.restore();
    },
    route(a, b, u) {
      const e = eio(u), c = [(a[0] + b[0]) / 2 + 40, Math.max(a[1], b[1]) + 120]; const q = s => [lerp(lerp(a[0], c[0], s), lerp(c[0], b[0], s), s), lerp(lerp(a[1], c[1], s), lerp(c[1], b[1], s), s)];
      x.save(); x.setLineDash([16, 12]); x.lineWidth = 7; x.strokeStyle = COL.y; x.beginPath(); for (let i = 0; i <= 40; i++) { const [px, py] = q(e * i / 40); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); x.restore();
      const [hx, hy] = q(e); K.icon("ship", hx, hy - 30, 90, "#3a3a3a", 0); K.icon("barrel", hx + 4, hy - 66, 42, "#1d1d1d", 0);
    },
    chip(s, ic, cx, cy, p, col) {
      if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
      K.icon(ic, 0, -70, 130, col, 0); T(s, 0, 60, 44, S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02 }); x.restore();
    },
    tag(s, cx, cy, p) { if (p <= 0) return; const k = back(p), w = tw(s, 40, 400, "A", .02) + 50; x.save(); x.translate(cx, cy); x.scale(k, k); K.st(() => { x.beginPath(); x.roundRect(-w / 2, -36, w, 72, 36); }, S.tagFill || COL.y); T(s, 0, 15, 40, "#111", { f: "A", w: 400, al: "center", ls: .02 }); x.restore(); },
    follow(cx, cy, p, t) {
      if (p <= 0) return; const k = back(p), w = 520; x.save(); x.translate(cx, cy); x.scale(k, k);
      K.st(() => { x.beginPath(); x.roundRect(-w / 2, -60, w, 120, 60); }, COL.g); T("+ FOLLOW", 0, 24, 66, "#0A0A0A", { f: "A", w: 400, al: "center", ls: .03 });
      const tp = ((t - 0.0) % 2) / 2; if (p >= 1) { x.globalAlpha = 1 - tp; x.strokeStyle = COL.g; x.lineWidth = 6; x.beginPath(); x.roundRect(-w / 2 - tp * 40, -60 - tp * 40, w + tp * 80, 120 + tp * 80, 60 + tp * 40); x.stroke(); }
      x.restore();
    },
    post() {},
  };
  return K;
}
function star5(cx, cy, r, col) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = col; x.fill(); }
