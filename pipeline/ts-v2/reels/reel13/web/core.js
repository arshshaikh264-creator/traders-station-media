// ===== Traders Station · Swiss-motion core (shared by all three films) =====
export const W = 1080, H = 1920;
export const COL = { bg: "#0A0A0A", w: "#F3F3EF", g: "#39FF14", r: "#FF3B1F", b: "#3D5AFE", y: "#FFD400", gr: "#7C7C78", dk: "#171717", dk2: "#222222", sf: "#FF9933", ig: "#138808" };
// safe zone 1080x1920: x 35–1045, y 220–1470 (never drawn)
export const L = 70, R = 1010;
export const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const P = (t, a, d = .45) => cl((t - a) / d);
export const eo = p => (p = cl(p), p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
export const e3 = p => (p = cl(p), 1 - Math.pow(1 - p, 3));
export const eio = p => (p = cl(p), p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const back = p => { p = cl(p); const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
export function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export let x; export function setCtx(c) { x = c; }

export function font(sz, w = 900, f = "IT") { x.font = `${w} ${sz}px ${f}`; }
export function T(s, X, Y, sz, col = COL.w, o = {}) {
  const { w = 900, al = "left", a = 1, f = "IT", ls = -0.03, bl = "alphabetic" } = o;
  x.save(); x.globalAlpha *= a; font(sz, w, f); x.letterSpacing = (ls * sz).toFixed(1) + "px";
  x.textAlign = al; x.textBaseline = bl; x.fillStyle = col; x.fillText(s, X, Y); x.restore();
}
export function tw(s, sz, w = 900, f = "IT", ls = -0.03) { x.save(); font(sz, w, f); x.letterSpacing = (ls * sz).toFixed(1) + "px"; const m = x.measureText(s).width; x.restore(); return m; }
// Swiss mask reveal: text slides up from behind its own baseline line
export function MT(s, X, Y, sz, col, p, o = {}) {
  if (p <= 0) return; const k = eo(p);
  x.save(); x.beginPath(); x.rect(0, Y - sz * 1.02, W, sz * 1.3); x.clip();
  T(s, X, Y + (1 - k) * sz * 1.15, sz, col, o); x.restore();
}
// mask-out (slides up and away)
export function MTio(s, X, Y, sz, col, t, t0, t1, o = {}) {
  if (t < t0 || t > t1 + .5) return;
  const pin = eo(P(t, t0, .5)), pout = e3(P(t, t1, .35));
  x.save(); x.beginPath(); x.rect(0, Y - sz * 1.02, W, sz * 1.3); x.clip();
  T(s, X, Y + (1 - pin) * sz * 1.15 - pout * sz * 1.2, sz, col, o); x.restore();
}
export function rule(X, Y, len, p, col = COL.w, lw = 4) { if (p <= 0) return; x.save(); x.fillStyle = col; x.fillRect(X, Y - lw / 2, len * eo(p), lw); x.restore(); }
export function strike(X, Y, len, p, col = COL.r, lw = 10) { if (p <= 0) return; x.save(); x.fillStyle = col; x.fillRect(X - 6, Y - lw / 2, (len + 12) * eo(p), lw); x.restore(); }
export function circle(cx, cy, r, col) { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fillStyle = col; x.fill(); }
export function star(cx, cy, r1, r2, n = 5, rot = -Math.PI / 2) { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n, r = i % 2 ? r2 : r1; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); }
export const fmt = (v, d = 0) => v.toFixed(d);

// ---------- flags ----------
export function flag(kind, X, Y, w, a = 1) {
  const h = w * 2 / 3; x.save(); x.globalAlpha *= a; x.translate(X, Y);
  if (kind === "IN") {
    x.fillStyle = COL.sf; x.fillRect(0, 0, w, h / 3); x.fillStyle = "#fff"; x.fillRect(0, h / 3, w, h / 3); x.fillStyle = COL.ig; x.fillRect(0, 2 * h / 3, w, h / 3);
    const r = h / 6 * .85; x.strokeStyle = "#0A2A8A"; x.lineWidth = Math.max(1, w / 90); x.beginPath(); x.arc(w / 2, h / 2, r, 0, 7); x.stroke();
    for (let i = 0; i < 24; i++) { const an = i * Math.PI / 12; x.beginPath(); x.moveTo(w / 2, h / 2); x.lineTo(w / 2 + Math.cos(an) * r, h / 2 + Math.sin(an) * r); x.lineWidth = Math.max(.6, w / 220); x.stroke(); }
  } else if (kind === "CZ") {
    x.fillStyle = "#fff"; x.fillRect(0, 0, w, h / 2); x.fillStyle = "#D7141A"; x.fillRect(0, h / 2, w, h / 2);
    x.fillStyle = "#11457E"; x.beginPath(); x.moveTo(0, 0); x.lineTo(w / 2, h / 2); x.lineTo(0, h); x.closePath(); x.fill();
  } else if (kind === "EU") {
    x.fillStyle = "#003399"; x.fillRect(0, 0, w, h); x.fillStyle = "#FFCC00";
    for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6; star(w / 2 + Math.cos(an) * h / 3, h / 2 + Math.sin(an) * h / 3, h / 18, h / 45); x.fill(); }
  } else if (kind === "BE") {
    x.fillStyle = "#000"; x.fillRect(0, 0, w / 3, h); x.fillStyle = "#FDDA24"; x.fillRect(w / 3, 0, w / 3, h); x.fillStyle = "#EF3340"; x.fillRect(2 * w / 3, 0, w / 3, h);
  }
  x.restore();
}

// ---------- icons (100-unit SVG paths) ----------
const IP = {
  car: "M10 62 L20 42 Q24 34 34 34 L66 34 Q76 34 80 42 L90 62 L90 74 L10 74 Z M38 76 A10 10 0 1 0 18 76 A10 10 0 1 0 38 76 Z M82 76 A10 10 0 1 0 62 76 A10 10 0 1 0 82 76 Z",
  plane: "M50 6 Q57 6 57 20 L57 40 L94 60 L94 69 L57 58 L57 80 L70 90 L70 96 L50 91 L30 96 L30 90 L43 80 L43 58 L6 69 L6 60 L43 40 L43 20 Q43 6 50 6 Z",
  train: "M24 16 Q24 6 36 6 L64 6 Q76 6 76 16 L76 76 Q76 84 68 84 L32 84 Q24 84 24 76 Z M32 18 L68 18 L68 46 L32 46 Z M30 96 L38 84 L45 84 L37 96 Z M70 96 L62 84 L55 84 L63 96 Z",
  shield: "M50 6 L88 20 Q88 70 50 94 Q12 70 12 20 Z",
  shirt: "M31 10 L43 6 Q50 17 57 6 L69 10 L93 27 L82 44 L72 37 L72 94 L28 94 L28 37 L18 44 L7 27 Z",
  build: "M50 4 L95 28 L5 28 Z M9 32 L91 32 L91 39 L9 39 Z M14 43 L25 43 L25 80 L14 80 Z M34 43 L45 43 L45 80 L34 80 Z M55 43 L66 43 L66 80 L55 80 Z M75 43 L86 43 L86 80 L75 80 Z M5 84 L95 84 L95 95 L5 95 Z",
  bubble: "M12 18 Q12 8 22 8 L78 8 Q88 8 88 18 L88 60 Q88 70 78 70 L42 70 L22 90 L25 70 L22 70 Q12 70 12 60 Z",
  person: "M50 8 A18 18 0 1 0 50 44 A18 18 0 1 0 50 8 Z M14 94 Q14 52 50 52 Q86 52 86 94 Z",
  gear: (() => { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 34 : 46; d += (i ? "L" : "M") + (50 + Math.cos(a - .12) * r).toFixed(1) + " " + (50 + Math.sin(a - .12) * r).toFixed(1) + " L" + (50 + Math.cos(a + .12) * r).toFixed(1) + " " + (50 + Math.sin(a + .12) * r).toFixed(1) + " "; } return d + "Z M62 50 A12 12 0 1 0 38 50 A12 12 0 1 0 62 50 Z"; })(),
  bag: "M38 6 L62 6 L56 22 Q88 36 88 66 Q88 95 50 95 Q12 95 12 66 Q12 36 44 22 Z",
  ship: "M8 62 L92 62 L80 86 L20 86 Z M22 40 L42 40 L42 60 L22 60 Z M45 40 L65 40 L65 60 L45 60 Z M34 20 L54 20 L54 38 L34 38 Z",
};
const IPC = {}; export function ipath(n) { return IPC[n] || (IPC[n] = new Path2D(IP[n])); }
export function icon(n, cx, cy, s, fill, o = {}) {
  const { stroke = null, lw = 6, a = 1, rot = 0 } = o; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s / 100, s / 100); x.translate(-50, -50);
  if (stroke) { x.lineWidth = lw * 100 / s; x.lineJoin = "round"; x.strokeStyle = stroke; x.stroke(ipath(n)); }
  x.fillStyle = fill; x.fill(ipath(n), "evenodd"); x.restore();
}

// ---------- chrome: logo, handle, 5-candle progress, Swiss index, footer ----------
export function chrome(t, D, logo, idx, label, total = 10) {
  x.drawImage(logo, L, 240, 72, 72);
  T("TRADERS STATION", L + 90, 274, 30, COL.w, { w: 800, ls: .02, f: "UI" });
  T("@traders_station____", L + 90, 306, 24, COL.gr, { w: 600, ls: 0, f: "UI" });
  // progress: 5 candles fill as the film plays
  const pr = t / D;
  for (let i = 0; i < 5; i++) {
    const cx = 862 + i * 32, h = [34, 46, 40, 58, 70][i], k = cl(pr * 5 - i);
    x.fillStyle = COL.dk2; x.fillRect(cx - 1, 300 - h - 8, 2, h + 16); x.fillRect(cx - 9, 300 - h, 18, h);
    if (k > 0) { x.fillStyle = COL.g; x.fillRect(cx - 1, 300 - h - 8, 2, (h + 16)); x.fillRect(cx - 9, 300 - h * k, 18, h * k); }
  }
  // Swiss index + section label
  if (idx != null) {
    T(String(idx).padStart(2, "0"), L, 392, 30, COL.g, { w: 800, ls: 0, f: "UI" });
    T("/ " + total, L + 44, 392, 30, COL.gr, { w: 600, ls: 0, f: "UI" });
    T(label, R, 392, 26, COL.gr, { w: 700, al: "right", ls: .12, f: "UI" });
  }
  T("Education only · Not financial advice", W / 2, 1448, 26, "#6A6A66", { w: 600, al: "center", ls: 0, f: "UI" });
}

// ---------- captions: flush-left, mask-up per word, accent on *WORDS* ----------
export function captions(t, caps, accent = COL.g) {
  const c = caps.find(c => t >= c.s && t < c.e + .05); if (!c) return;
  const toks = []; c.t.split(/(\*[^*]+\*)/).filter(Boolean).forEach(seg => {
    const em = seg.startsWith("*"); seg.replace(/\*/g, "").split(" ").filter(Boolean).forEach(w => toks.push({ w, em }));
  });
  let sz = 64; const gap = () => sz * .26;
  const lines = () => { const out = [[]]; let lw = 0; for (const k of toks) { const ww = tw(k.w, sz, k.em ? 900 : 800); if (lw + ww > R - L && out[out.length - 1].length) { out.push([]); lw = 0; } out[out.length - 1].push(k); lw += ww + gap(); } return out; };
  let ls = lines(); while (ls.length > 2 && sz > 44) { sz -= 4; ls = lines(); }
  const dur = Math.max(.3, (c.e - c.s) * .6); let i = 0; const n = toks.length;
  const out = e3(P(t, c.e - .12, .17));
  ls.forEach((line, li) => {
    let X = L; const Y = 1338 - (ls.length - 1 - li) * sz * 1.12;
    x.save(); x.beginPath(); x.rect(0, Y - sz * 1.0, W, sz * 1.28); x.clip();
    for (const k of line) {
      const p = eo(P(t, c.s + dur * i / n, .28)); const ww = tw(k.w, sz, k.em ? 900 : 800);
      T(k.w, X, Y + (1 - p) * sz * 1.1 - out * sz * 1.1, sz, k.em ? accent : COL.w, { w: k.em ? 900 : 800 });
      X += ww + gap(); i++;
    }
    x.restore();
  });
}

// ---------- body beat schedule (body-relative seconds) ----------
export const BEATS = [[0, 6.4, "PRAGUE"], [6.4, 12.1, "THE REAL GAME"], [12.1, 20.3, "THE NUMBERS"], [20.3, 30.1, "THE DOOR"], [30.1, 38.8, "PRIORITY"], [38.8, 49.2, "THE PROMISE"], [49.2, 54.8, "ZERO DUTY"], [54.8, 63.6, "THE TWIST"], [63.6, 72, "THE LESSON"]];
export function sections(TL) {
  const s = [{ n: "hook", a: 0, b: TL.bs, idx: null }];
  BEATS.forEach((bt, i) => s.push({ n: "b" + (i + 1), a: TL.bs + bt[0], b: i === 8 ? TL.es : TL.bs + bt[1], idx: i + 1, label: bt[2] }));
  s.push({ n: "end", a: TL.es, b: TL.duration, idx: 10, label: "YOUR MOVE" });
  return s;
}

// ---------- shared Swiss headline system per body beat (body-relative cue times) ----------
// each: [t_in, t_out|null, text, size, color, strikeAt]
export const HEAD = {
  b1: [[1.3, null, "PRAGUE", 160, "w"], [2.2, null, "CZECH REPUBLIC", 50, "gr"], [4.4, null, "→ STRATEGIC PARTNER", 50, "g"]],
  b2: [[7.5, null, "16.12", 160, "w"], [8.6, null, "BRUSSELS", 50, "gr"], [10.1, null, "WHICH SECTORS? → END", 50, "r"]],
  b3: [[12.3, null, "INDIA × CZECH", 96, "w"], [13.4, null, "TRADE · USD", 50, "gr"]],
  b4: [[21.3, 24.6, "$4B?", 160, "w"], [25.1, null, "ONE DOOR.", 120, "w"], [26.5, null, "27 COUNTRIES", 50, "b"]],
  b5: [[30.1, null, "PRIORITY", 120, "w"], [30.5, null, "SECTORS · JOINT STATEMENT", 40, "gr"]],
  b6: [[39.9, null, "16.12 · INDIA–EU FTA", 50, "gr"], [45.3, null, "90%+", 180, "g"], [47.7, null, "ZERO DUTY", 80, "w"]],
  b7: [[49.2, null, "TARIFF → 0", 120, "w"], [49.4, null, "EU DUTY ON INDIAN GOODS", 40, "gr"]],
  b8: [[55.8, null, "THE TWIST", 120, "r"], [57.9, null, "93% OF EU IMPORTS", 50, "w"], [59.2, null, "DUTY OFF · PHASED", 40, "gr"]],
  b9: [[65.2, null, "HEADLINE", 120, "gr", 65.7], [66.1, null, "SECTOR", 120, "g"], [68.3, null, "EU PARLIAMENT · APPROVAL PENDING", 38, "r"]],
};
export function headline(t, sec, TL, extra = {}, top = 412) {
  const H0 = extra[sec.n] || HEAD[sec.n]; if (!H0) return top; let Y = top;
  const base = sec.n === "hook" ? 0 : sec.n === "end" ? TL.es : TL.bs;
  for (const [ti, to, s, sz, c, sk] of H0) {
    const a = base + ti, b = to == null ? sec.b - .3 : base + to;
    const fz = Math.min(sz, sz * (R - L) / tw(s, sz, 900, "HD", -.02)); const yy = Y + fz * .74; MTio(s, L, yy, fz, COL[c], t, a, b, { f: "HD", ls: -.02 });
    if (sk != null) strike(L, yy - fz * .36, tw(s, fz, 900, "HD", -.02), P(t, base + sk, .3));
    if (to == null || t < b + .4) Y = yy + 24; void sz;
  }
  return Y;
}

// ---------- font-pair lockup: big display word + yellow accent word overlapping its lower edge, offset right ----------
export function lockup(big, acc, cx, cy, sz, p, o = {}) {
  if (p <= 0) return; const { col = COL.w, acol = "#F5C518", asz = sz * .82, q = p } = o;
  const fz = Math.min(sz, sz * 940 / tw(big, sz, 900, "HD", -.02));
  x.save(); x.beginPath(); x.rect(0, cy - fz * 1.05, W, fz * 1.3); x.clip(); T(big, cx, cy + (1 - eo(p)) * fz * 1.15, fz, col, { f: "HD", al: "center", ls: -.02 }); x.restore();
  const k = eo(cl(q * 1.4 - .4)); if (k <= 0) return; const az = Math.min(asz, asz * 860 / tw(acc, asz, 400, "SC", 0)); const bw = Math.min(940, tw(big, fz, 900, "HD", -.02));
  T(acc, cx + Math.min(bw * .12, (940 - tw(acc, az, 400, "SC", 0)) / 2) + (1 - k) * 60, cy + az * .55, az, acol, { f: "SC", w: 400, al: "center", ls: 0, a: k });
}
