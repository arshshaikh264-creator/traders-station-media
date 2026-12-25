// shared kit primitives; each kit passes a skin {ink, paper, outline(build, fill, lw), land, coast, sea}
import { W, H, COL, cl, lerp, P, eo, e3, eio, back, x, setCtx, T, tw, flag, icon, ipath, rng } from "./core.js";
export const SC = [540, 930];
let mc, mx; export function mapCanvas() { if (!mc) { mc = document.createElement("canvas"); mc.width = W; mc.height = H; mx = mc.getContext("2d"); } return [mc, mx]; }
const EX = {
  barrel: "M22 14 Q50 6 78 14 L78 86 Q50 94 22 86 Z M22 36 L78 36 M22 64 L78 64",
  pump: "M18 12 H58 V88 H18 Z M26 20 V44 H50 V20 Z M58 30 L74 40 V76 Q74 84 80 84 Q86 84 86 76 V46 L78 36",
  rupee: "M50 6 A44 44 0 1 1 49.9 6 Z M32 28 H68 M32 40 H68 M36 28 Q60 28 60 42 Q60 56 36 56 L64 78",
  chart: "M10 10 H90 V90 H10 Z M20 74 L40 54 L54 64 L80 30 M66 30 H80 V44",
  lock: "M28 44 V30 Q28 8 50 8 Q72 8 72 30 V44 H62 V30 Q62 18 50 18 Q38 18 38 30 V44 Z M18 44 H82 V92 H18 Z M46 60 H54 V78 H46 Z",
  ingot: "M22 30 H78 L94 78 H6 Z M30 38 H70",
  house: "M50 8 L94 46 L82 46 L82 92 L18 92 L18 46 L6 46 Z M40 62 H60 V92 H40 Z",
  box: "M8 40 H92 V88 H8 Z M8 40 L22 18 H78 L92 40 M24 58 A8 8 0 1 0 40 58 A8 8 0 1 0 24 58 Z M46 62 L56 50 L66 64 Z M70 58 A7 7 0 1 0 84 58 A7 7 0 1 0 70 58 Z",
  fire: "M50 4 Q66 30 74 40 Q90 58 84 76 Q76 96 50 96 Q24 96 16 76 Q10 58 28 40 Q32 56 42 58 Q34 30 50 4 Z",
  wallet: "M10 26 Q10 16 20 16 H78 V30 H86 Q92 30 92 36 V84 Q92 90 86 90 H18 Q10 90 10 82 Z M66 52 H92 V70 H66 Z",
  moon: "M60 8 A42 42 0 1 0 92 66 A34 34 0 1 1 60 8 Z",
  pick: "M10 34 Q50 4 90 34 Q50 22 10 34 Z M46 26 H56 L58 96 H44 Z",
  scale: "M47 10 H53 V84 H70 V92 H30 V84 H47 Z M14 24 H86 V30 H14 Z M20 30 L8 58 H32 Z M80 30 L68 58 H92 Z M4 58 Q20 74 36 58 Z M64 58 Q80 74 96 58 Z",
  gavel: "M30 10 L58 38 L48 48 L20 20 Z M52 32 L62 22 L72 32 L62 42 Z M44 46 L84 86 L76 94 L36 54 Z M10 84 H56 V94 H10 Z",
  doc: "M20 6 H64 L82 24 V94 H20 Z M64 6 V24 H82 M30 40 H72 M30 52 H72 M30 64 H60 M30 78 H50",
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
      S.drawLand(m, K.paths, hi, cam);
      if (hi.BAL) { const pk = K.paths.find(c => c.id === "586"); m.save(); m.clip(pk.p); const bp = K.balP || (K.balP = new Path2D(K.G.bal));
        if (S.drawBal) S.drawBal(m, bp, hi.BAL, cam, hi.balA == null ? 1 : hi.balA); else { m.globalAlpha = hi.balA == null ? 1 : hi.balA; m.fillStyle = hi.BAL; m.fill(bp); m.lineWidth = 6 / cam.z; m.strokeStyle = "#0A0A0A"; m.stroke(bp); } m.restore(); }
      m.restore();
      // soft edge fade, keeps everything inside the safe area without drawing any frame
      m.globalCompositeOperation = "destination-in";
      m.save(); m.translate(540, 930); m.scale(1, .68); const g = m.createRadialGradient(0, 0, 150, 0, 0, 500); g.addColorStop(0, "#000"); g.addColorStop(.55, "rgba(0,0,0,.85)"); g.addColorStop(1, "rgba(0,0,0,0)"); m.fillStyle = g; m.fillRect(-540, -1500, 1080, 3000); m.restore();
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
      const w = tw(text, sz, 400, "A", .02) + 44; K.st(() => { x.beginPath(); x.rect(-w / 2, -sz * .8, w, sz * 1.3); }, col, .8); const STINK = ["#FFD400", "#39FF14", "#6EC1FF", "#2EC4B6", "#FF9F43", "#F5C518"].includes(String(col).toUpperCase()) ? "#0A0A0A" : "#fff"; T(text, 0, sz * .34, sz, STINK, { f: "A", w: 400, al: "center", ls: .02 }); x.restore();
    },
    icon(n, cx, cy, s, fill, rot = 0, a = 1) {
      if (s <= 1) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s / 100, s / 100); x.translate(-50, -50);
      const p = EX[n] ? ep(n) : ipath(n); K.st(null, fill, 100 / s, p); x.restore();
    },
    flagX(kind, cx, cy, w, p) {
      if (p <= 0) return; const h = w * 2 / 3, k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); x.rotate(-.04);
      K.st(() => { x.beginPath(); x.rect(-w / 2, -h / 2, w, h); }, "#fff", .9);
      if (kind === "IN") flag("IN", -w / 2, -h / 2, w);
      else if (kind === "IR") { x.fillStyle = "#239F40"; x.fillRect(-w / 2, -h / 2, w, h / 3); x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 6, w, h / 3); x.fillStyle = "#DA0000"; x.fillRect(-w / 2, h / 6, w, h / 3); x.strokeStyle = "#DA0000"; x.lineWidth = h * .035; x.beginPath(); x.arc(0, 0, h * .11, 0, 7); x.stroke(); x.fillStyle = "#DA0000"; x.fillRect(-h * .015, -h * .14, h * .03, h * .28); }
      else if (kind === "IL") { x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#0038B8"; x.fillRect(-w / 2, -h * .38, w, h * .14); x.fillRect(-w / 2, h * .24, w, h * .14); x.strokeStyle = "#0038B8"; x.lineWidth = h * .045; const r = h * .17; for (const s of [1, -1]) { x.beginPath(); for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 * s + i * 2 * Math.PI / 3; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.stroke(); } }
      else if (kind === "SA") { x.fillStyle = "#006C35"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#fff"; x.fillRect(-w * .3, h * .14, w * .6, h * .05); x.lineWidth = h * .05; x.strokeStyle = "#fff"; x.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; x.lineTo(-w * .3 + u * w * .6, -h * .08 + Math.sin(u * 18) * h * .06); } x.stroke(); }
      else if (kind === "PK") { x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 2, w * .25, h); x.fillStyle = "#01411C"; x.fillRect(-w / 4, -h / 2, w * .75, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * .14, 0, h * .3, 0, 7); x.fill(); x.fillStyle = "#01411C"; x.beginPath(); x.arc(w * .2, -h * .06, h * .26, 0, 7); x.fill(); star5(w * .25, -h * .12, h * .08, "#fff"); }
      else if (kind === "TR") { x.fillStyle = "#E30A17"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(-w * .1, 0, h * .26, 0, 7); x.fill(); x.fillStyle = "#E30A17"; x.beginPath(); x.arc(-w * .04, 0, h * .21, 0, 7); x.fill(); star5(w * .12, 0, h * .1, "#fff"); }
      else if (kind === "AU") { x.fillStyle = "#012169"; x.fillRect(-w / 2, -h / 2, w, h); x.save(); x.beginPath(); x.rect(-w / 2, -h / 2, w / 2, h / 2); x.clip(); x.strokeStyle = "#fff"; x.lineWidth = h * .1; x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(0, 0); x.moveTo(0, -h / 2); x.lineTo(-w / 2, 0); x.stroke(); x.strokeStyle = "#C8102E"; x.lineWidth = h * .04; x.stroke(); x.fillStyle = "#fff"; x.fillRect(-w / 2, -h * .29, w / 2, h * .08); x.fillRect(-w * .29, -h / 2, h * .08 * 1, h / 2); x.fillStyle = "#C8102E"; x.fillRect(-w / 2, -h * .27, w / 2, h * .04); x.fillRect(-w * .27, -h / 2, h * .04, h / 2); x.restore(); star5(-w * .25, h * .25, h * .12, "#fff"); [[.25, -.3], [.12, -.02], [.38, .02], [.25, .32]].forEach(([a, b]) => star5(w * a, h * b, h * .07, "#fff")); }
      else if (kind === "ZA") { x.fillStyle = "#E03C31"; x.fillRect(-w / 2, -h / 2, w, h / 2); x.fillStyle = "#001489"; x.fillRect(-w / 2, 0, w, h / 2); const Y = () => { x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(-w * .08, 0); x.lineTo(-w / 2, h / 2); x.moveTo(-w * .08, 0); x.lineTo(w / 2, 0); };
        x.lineJoin = "miter"; x.strokeStyle = "#fff"; x.lineWidth = h * .34; Y(); x.stroke(); x.strokeStyle = "#007749"; x.lineWidth = h * .2; Y(); x.stroke(); x.fillStyle = "#FFB81C"; x.beginPath(); x.moveTo(-w / 2, -h * .3); x.lineTo(-w * .2, 0); x.lineTo(-w / 2, h * .3); x.fill(); x.fillStyle = "#000"; x.beginPath(); x.moveTo(-w / 2, -h * .22); x.lineTo(-w * .25, 0); x.lineTo(-w / 2, h * .22); x.fill(); }
      else if (kind === "TW") { x.fillStyle = "#FE0000"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#000095"; x.fillRect(-w / 2, -h / 2, w / 2, h / 2); x.fillStyle = "#fff"; x.beginPath(); x.arc(-w / 4, -h / 4, h * .11, 0, 7); x.fill(); for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; x.beginPath(); x.moveTo(-w / 4 + Math.cos(an) * h * .19, -h / 4 + Math.sin(an) * h * .19); x.lineTo(-w / 4 + Math.cos(an + .2) * h * .1, -h / 4 + Math.sin(an + .2) * h * .1); x.lineTo(-w / 4 + Math.cos(an - .2) * h * .1, -h / 4 + Math.sin(an - .2) * h * .1); x.fill(); } }
      else if (kind === "US") { for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#fff" : "#B22234"; x.fillRect(-w / 2, -h / 2 + i * h / 13, w, h / 13 + .5); } x.fillStyle = "#3C3B6E"; x.fillRect(-w / 2, -h / 2, w * .4, h * 7 / 13); x.fillStyle = "#fff"; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { x.beginPath(); x.arc(-w / 2 + w * .04 + c * w * .08, -h / 2 + h * .07 + r * h * .12, h * .025, 0, 7); x.fill(); } }
      else if (kind === "CA") { x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#D52B1E"; x.fillRect(-w / 2, -h / 2, w / 4, h); x.fillRect(w / 4, -h / 2, w / 4, h); x.beginPath(); const L0 = [[0, -.36], [.06, -.22], [.14, -.26], [.11, -.04], [.25, -.14], [.22, -.06], [.3, -.02], [.16, .1], [.18, .18], [.03, .15], [.03, .34], [-.03, .34], [-.03, .15], [-.18, .18], [-.16, .1], [-.3, -.02], [-.22, -.06], [-.25, -.14], [-.11, -.04], [-.14, -.26], [-.06, -.22]]; L0.forEach(([a, b], i) => i ? x.lineTo(a * h, b * h) : x.moveTo(a * h, b * h)); x.closePath(); x.fill(); }
      else if (kind === "BD") { x.fillStyle = "#006A4E"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#F42A41"; x.beginPath(); x.arc(-w * .05, 0, h * .3, 0, 7); x.fill(); }
      else if (kind === "ID") { x.fillStyle = "#CE1126"; x.fillRect(-w / 2, -h / 2, w, h / 2); x.fillStyle = "#fff"; x.fillRect(-w / 2, 0, w, h / 2); }
      else if (kind === "CN") { x.fillStyle = "#DE2910"; x.fillRect(-w / 2, -h / 2, w, h); star5(-w * .33, -h * .25, h * .15, "#FFDE00"); [[-.17, -.4], [-.1, -.3], [-.1, -.15], [-.17, -.05]].forEach(([a, b]) => star5(w * a, h * b, h * .05, "#FFDE00")); }
      else if (kind === "VN") { x.fillStyle = "#DA251D"; x.fillRect(-w / 2, -h / 2, w, h); star5(0, 0, h * .3, "#FFFF00"); }
      else if (kind === "EU") { x.fillStyle = "#003399"; x.fillRect(-w / 2, -h / 2, w, h); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; star5(Math.cos(a) * h * .33, Math.sin(a) * h * .33, h * .06, "#FFCC00"); } }
      else if (kind === "FI") { x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 2, w, h); x.fillStyle = "#003580"; x.fillRect(-w / 2, -h * .14, w, h * .28); x.fillRect(-w * .2, -h / 2, h * .28, h); }
      else if (kind === "DE") { x.fillStyle = "#000"; x.fillRect(-w / 2, -h / 2, w, h / 3); x.fillStyle = "#DD0000"; x.fillRect(-w / 2, -h / 6, w, h / 3); x.fillStyle = "#FFCE00"; x.fillRect(-w / 2, h / 6, w, h / 3); }
      else if (kind === "KR") { x.fillStyle = "#fff"; x.fillRect(-w / 2, -h / 2, w, h); const r = h * .25; x.fillStyle = "#CD2E3A"; x.beginPath(); x.arc(0, 0, r, Math.PI, 0); x.fill(); x.fillStyle = "#0047A0"; x.beginPath(); x.arc(0, 0, r, 0, Math.PI); x.fill(); x.fillStyle = "#CD2E3A"; x.beginPath(); x.arc(-r / 2, 0, r / 2, 0, 7); x.fill(); x.fillStyle = "#0047A0"; x.beginPath(); x.arc(r / 2, 0, r / 2, 0, 7); x.fill(); x.fillStyle = "#000"; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { x.save(); x.translate(a * w * .3, b * h * .3); x.rotate(a * b > 0 ? -.98 : .98); for (let k = -1; k <= 1; k++) x.fillRect(-h * .12, k * h * .05 - h * .018, h * .24, h * .036); x.restore(); }); }
      else if (kind === "AU") { x.fillStyle = "#012169"; x.fillRect(-w / 2, -h / 2, w, h); x.save(); x.beginPath(); x.rect(-w / 2, -h / 2, w / 2, h / 2); x.clip(); x.translate(-w / 4, -h / 4); x.strokeStyle = "#fff"; x.lineWidth = h * .1; x.beginPath(); x.moveTo(-w / 4, -h / 4); x.lineTo(w / 4, h / 4); x.moveTo(w / 4, -h / 4); x.lineTo(-w / 4, h / 4); x.stroke(); x.fillStyle = "#fff"; x.fillRect(-w / 4, -h * .085, w / 2, h * .17); x.fillRect(-h * .085, -h / 4, h * .17, h / 2); x.fillStyle = "#C8102E"; x.fillRect(-w / 4, -h * .05, w / 2, h * .1); x.fillRect(-h * .05, -h / 4, h * .1, h / 2); x.restore(); star5(-w / 4, h * .27, h * .12, "#fff"); [[.25, -.3], [.13, -.02], [.36, -.08], [.25, .32], [.3, .08]].forEach(([a, b]) => star5(w * a, h * b, h * .055, "#fff")); }
      else if (kind === "ZA") { x.fillStyle = "#E03C31"; x.fillRect(-w / 2, -h / 2, w, h / 2); x.fillStyle = "#001489"; x.fillRect(-w / 2, 0, w, h / 2); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(-w * .1, -h * .2); x.lineTo(w / 2, -h * .2); x.lineTo(w / 2, h * .2); x.lineTo(-w * .1, h * .2); x.lineTo(-w / 2, h / 2); x.closePath(); x.fill(); x.fillStyle = "#007749"; x.beginPath(); x.moveTo(-w / 2, -h * .38); x.lineTo(-w * .14, -h * .12); x.lineTo(w / 2, -h * .12); x.lineTo(w / 2, h * .12); x.lineTo(-w * .14, h * .12); x.lineTo(-w / 2, h * .38); x.closePath(); x.fill(); x.fillStyle = "#FFB81C"; x.beginPath(); x.moveTo(-w / 2, -h * .28); x.lineTo(-w * .2, 0); x.lineTo(-w / 2, h * .28); x.closePath(); x.fill(); x.fillStyle = "#000"; x.beginPath(); x.moveTo(-w / 2, -h * .2); x.lineTo(-w * .28, 0); x.lineTo(-w / 2, h * .2); x.closePath(); x.fill(); }
      else if (kind === "GB") { x.fillStyle = "#012169"; x.fillRect(-w / 2, -h / 2, w, h); x.save(); x.beginPath(); x.rect(-w / 2, -h / 2, w, h); x.clip(); x.strokeStyle = "#fff"; x.lineWidth = h * .2; x.beginPath(); x.moveTo(-w / 2, -h / 2); x.lineTo(w / 2, h / 2); x.moveTo(w / 2, -h / 2); x.lineTo(-w / 2, h / 2); x.stroke(); x.strokeStyle = "#C8102E"; x.lineWidth = h * .07; x.stroke(); x.restore();
        x.fillStyle = "#fff"; x.fillRect(-w / 2, -h * .17, w, h * .34); x.fillRect(-h * .17, -h / 2, h * .34, h); x.fillStyle = "#C8102E"; x.fillRect(-w / 2, -h * .1, w, h * .2); x.fillRect(-h * .1, -h / 2, h * .2, h); }
      x.restore();
    },
    wave(cx, cy, w, h, p, t, col = COL.r) { if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const n = 34, bw = w / n; for (let i = 0; i < n; i++) { const v = (Math.sin(i * 1.7 + t * 9) * .5 + .5) * (Math.sin(i * .5 + t * 3) * .4 + .6); const hh = Math.max(6, v * h * cl(p * 2 - i / n)); x.fillStyle = i % 5 === 0 ? "#fff" : col; x.fillRect(cx - w / 2 + i * bw + bw * .2, cy - hh / 2, bw * .6, hh); } x.restore(); },
    ingot(cx, cy, s, fill, label, p, sz = 40) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); K.icon("ingot", 0, 0, s, fill, 0); if (label) T(label, 0, s * .62, sz, S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02 }); x.restore(); },
    mine(cx, base, s, t, o = {}) { // mountain + headframe diorama
      const a = o.a == null ? 1 : o.a; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, base); x.scale(s, s);
      K.st(() => { x.beginPath(); x.moveTo(-460, 0); x.lineTo(-250, -300); x.lineTo(-150, -220); x.lineTo(20, -420); x.lineTo(220, -180); x.lineTo(300, -250); x.lineTo(470, 0); x.closePath(); }, S.mtn || "#6B4E3A", .8);
      K.st(() => { x.beginPath(); x.moveTo(-70, -130); x.lineTo(-40, -330); x.lineTo(40, -330); x.lineTo(70, -130); x.moveTo(-60, -200); x.lineTo(60, -200); x.moveTo(-50, -270); x.lineTo(50, -270); }, "rgba(0,0,0,0)", .6);
      x.beginPath(); x.arc(0, -340, 26, 0, 7); x.fillStyle = S.wheel || "#E9D9B0"; x.fill();
      K.st(() => { x.beginPath(); x.ellipse(-150, -40, 70, 50, 0, Math.PI, 0); x.closePath(); }, "#1A1410", .6);
      if (o.lit !== false) { x.fillStyle = COL.y; for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(150 + i * 40, -60 - Math.sin(i) * 20, 7, 0, 7); x.fill(); } }
      if (o.fire) { const r = rng(Math.floor(t * 12)); for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(-200 + r() * 400, -120 - r() * 120, (14 + r() * 22) * o.fire, 0, 7); x.fillStyle = i % 2 ? COL.y : "#FF6A1F"; x.fill(); } }
      if (o.lock) { K.icon("lock", 0, -200, 230 * back(o.lock), COL.y, -.06); }
      x.restore();
    },
    fall(cx, cy, w, h, k, p, label, chg) { // index chart that drops
      if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx - w / 2, cy - h / 2); S.chartBg && S.chartBg(w, h);
      const n = 60, r = rng(11), pts = []; let v = .7; for (let i = 0; i <= n; i++) { v += (r() - .5) * .04 - (i > 30 ? .02 : 0); pts.push(v); }
      x.lineWidth = 9; x.lineJoin = "round"; x.strokeStyle = COL.r; x.beginPath(); const m = Math.max(1, Math.floor(n * k));
      for (let i = 0; i <= m; i++) { const X = i / n * w, Y = h - 30 - pts[i] * (h - 60); i ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke();
      const X = m / n * w, Y = h - 30 - pts[m] * (h - 60); x.beginPath(); x.arc(X, Y, 12, 0, 7); x.fillStyle = COL.r; x.fill();
      T(label, 24, 54, 42, S.chartInk || "#fff", { f: "A", w: 400, ls: .02 }); if (k > .6) T(chg, w - 24, 54, 46, COL.r, { f: "IT", w: 900, al: "right", ls: -.02 }); x.restore();
    },
    timeline(cx, cy, w, p, t, n0, labels, fires) { // 1948 -> today, five flames
      if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); const X0 = cx - w / 2; x.fillStyle = S.lineCol || "#F3F3EF"; x.fillRect(X0, cy - 3, w * eo(p), 6);
      labels.forEach((s, i) => { const X = X0 + i * w / (labels.length - 1); T(s, X, cy + 64, 34, S.chipInk || "#fff", { f: "A", w: 400, al: "center", ls: .02 }); });
      fires.forEach((ft, i) => { const q = P(t, ft, .4); if (q > 0) { const X = X0 + (i + .5) * w / fires.length; const sc = (60 + i * 22) * back(q) * (1 + Math.sin(t * 9 + i) * .05); K.icon("fire", X, cy - sc * .55, sc, i === fires.length - 1 ? COL.r : "#FF8A1F", 0); } });
      x.restore();
    },
    quiz(cx, cy, p, t, sel, t0, opts) { // microgame-style multiple-choice panel
      if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
      const O = opts || [["A", "BARRICK"], ["B", "KSE-100"], ["C", "DONO?"]];
      O.forEach(([l, s], i) => { const y = -120 + i * 120, q = P(t, t0 + i * .18, .3); if (q <= 0) return; const on = sel === i;
        K.st(() => { x.beginPath(); x.roundRect(-330 + (1 - eo(q)) * 200, y - 48, 660, 96, 18); }, on ? COL.y : (S.quizFill || "#F3F3EF"), .8);
        T(l, -280 + (1 - eo(q)) * 200, y + 18, 52, "#111", { f: "A", w: 400, ls: .02 }); T(s, -200 + (1 - eo(q)) * 200, y + 18, 52, "#111", { f: "A", w: 400, ls: .02 }); });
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
      T(K.chartLabel || "BRENT CRUDE", 20, 50, 40, S.chartInk || "#fff", { f: "A", w: 400, ls: .02 }); x.restore();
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
    bars(cx, cy, w, h, p, t, items, title) { // loss bars hanging below a zero line
      if (p <= 0) return; x.save(); x.globalAlpha *= eo(p); x.translate(cx - w / 2, cy - h / 2); S.chartBg && S.chartBg(w, h);
      T(title, 24, 54, 40, S.chartInk || "#fff", { f: "A", w: 400, ls: .02 }); const y0 = 110; x.fillStyle = "rgba(255,255,255,.35)"; x.fillRect(20, y0, w - 40, 3);
      items.forEach(([lab, v, t0], i) => { const q = eo(P(t, t0, .6)); const bw = (w - 80) / items.length * .55, X = 40 + (i + .5) * (w - 80) / items.length - bw / 2, bh = (h - 250) * v / 60 * q;
        x.fillStyle = COL.r; x.fillRect(X, y0 + 4, bw, bh); if (q > .2) T("−₹" + Math.round(v * q) + " CR", X + bw / 2, y0 + bh + 50, 40, COL.r, { f: "IT", w: 900, al: "center", ls: -.02 });
        T(lab, X + bw / 2, h - 18, 30, S.chartInk || "#fff", { f: "A", w: 400, al: "center", ls: .02 }); });
      x.restore();
    },
    poll(cx, cy, p, t, t0, q, opts) { // YES / NO poll card
      if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
      K.st(() => { x.beginPath(); x.roundRect(-380, -150, 760, 300, 26); }, S.quizFill || "#F3F3EF", .8);
      T(q, 0, -60, 64, "#111", { f: "A", w: 400, al: "center", ls: .02 });
      (opts || [["YES", COL.g, -180], ["NO", COL.r, 180]]).forEach(([s, c, X], i) => { const qq = back(P(t, t0 + .2 + i * .2, .35)); if (qq <= 0) return; x.save(); x.translate(X, 60); x.scale(qq, qq); x.fillStyle = c; x.beginPath(); x.roundRect(-150, -50, 300, 100, 18); x.fill(); T(s, 0, 22, 60, "#111", { f: "A", w: 400, al: "center", ls: .04 }); x.restore(); });
      x.restore();
    },
    post() {},
  };
  return K;
}
function star5(cx, cy, r, col) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = col; x.fill(); }
