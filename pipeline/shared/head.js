// Traders Station theme scenes. Orthographic 1080x1920 world, y up. Deterministic: only seeded rand().
export const C = { bg: 0x070d18, teal: 0x2ee6c0, ylw: 0xffc933, org: 0xff9a3c, red: 0xff4d6d, blue: 0x5b8cff, wht: 0xffffff, gry: 0x2a3550, dim: 0x93a0be };
const hex = (n) => "#" + n.toString(16).padStart(6, "0");
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);
const back = (x) => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, k) => a + (b - a) * k;

export function make(THREE, T) {
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const cvs = (w, h, fn) => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const plane = (tex, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); return m; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  // text sprite: font 'Anton' | 'Poppins'
  const txt = (s, size, color = C.wht, font = "Anton", o = {}) => {
    const w = o.w || Math.ceil(size * s.length * 0.62 + 60), h = Math.ceil(size * 1.5);
    const t = cvs(w, h, (g) => { g.font = `${font === "Anton" ? 400 : 700} ${size}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; if (o.stroke) { g.lineWidth = o.stroke; g.strokeStyle = "#000"; g.strokeText(s, w / 2, h / 2); } if (o.glow) { g.shadowColor = hex(o.glow); g.shadowBlur = 28; } g.fillStyle = hex(color); g.fillText(s, w / 2, h / 2 + size * 0.04); });
    return plane(t, w, h);
  };
  const card = (w, h, label, o = {}) => plane(cvs(w, h, (g) => { g.fillStyle = o.fill || "rgba(20,30,52,.92)"; rr(g, 4, 4, w - 8, h - 8, o.r || 26); g.fill(); g.lineWidth = o.lw || 4; g.strokeStyle = hex(o.edge || C.gry); g.stroke(); if (label) { g.font = `${o.weight || 700} ${o.size || 34}px ${o.font || "Poppins"}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(o.color || C.wht); g.fillText(label, w / 2, h / 2 + (o.dy || 0)); } if (o.draw) o.draw(g, w, h); }), w, h);
  const pill = (label, color, size = 36, tc = 0x06101c) => { const w = Math.ceil(size * label.length * 0.66 + 70), h = size * 2; return plane(cvs(w, h, (g) => { g.fillStyle = hex(color); rr(g, 2, 2, w - 4, h - 4, h / 2); g.fill(); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(label, w / 2, h / 2 + 2); }), w, h); };
  const dot = (r, color, glow = true) => plane(cvs(r * 4, r * 4, (g, w, h) => { if (glow) { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, hex(color) + "ff"); gr.addColorStop(0.35, hex(color) + "cc"); gr.addColorStop(1, hex(color) + "00"); g.fillStyle = gr; g.fillRect(0, 0, w, h); } else { g.fillStyle = hex(color); g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.fill(); } }), r * 4, r * 4);
  const line = (pts, color, lw = 8, dash = null, w = 1080, h = 1100) => plane(cvs(w, h, (g) => { g.strokeStyle = hex(color); g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round"; if (dash) g.setLineDash(dash); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x + w / 2, h / 2 - y) : g.moveTo(x + w / 2, h / 2 - y))); g.stroke(); }), w, h);
  const rect = (w, h, color, op = 1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false })); return m; };
  const circle = (r, color, op = 1, ring = 0) => new THREE.Mesh(ring ? new THREE.RingGeometry(r - ring, r, 64) : new THREE.CircleGeometry(r, 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide }));

  // scene runner: items appear at t0 with a kind; update(lt) animates
  function stage(bgGlow = C.teal) {
    const scene = new THREE.Scene(); scene.background = new THREE.Color(C.bg);
    const camera = new THREE.OrthographicCamera(-540, 540, 960, -960, -1000, 1000); camera.position.z = 10; camera.position.y = 170;
    const glow = dot(520, bgGlow); glow.position.set(0, 240, -50); glow.material.opacity = 0.16; scene.add(glow);
    const star = []; for (let i = 0; i < 26; i++) { const d = dot(3, C.wht, false); d.position.set(rnd() * 1080 - 540, rnd() * 1500 - 600, -40); d.material.opacity = 0.35; d.userData = { sp: 0.3 + rnd() * 0.7, ph: rnd() * 6 }; scene.add(d); star.push(d); }
    const items = [];
    const add = (o, x, y, t0, kind = "pop", dur = 0.45, extra = {}) => { o.position.set(x, y, extra.z || 0); o.visible = false; scene.add(o); items.push({ o, x, y, t0, kind, dur, ...extra }); return o; };
    const upd = (t, lt, k) => {
      star.forEach((d) => { d.position.y += 0.15 * d.userData.sp; if (d.position.y > 900) d.position.y = -650; d.material.opacity = 0.18 + 0.2 * Math.sin(t * 2 + d.userData.ph); });
      for (const it of items) {
        const p = (lt - it.t0) / it.dur, o = it.o; if (p < 0) { o.visible = false; continue; } o.visible = true;
        if (it.out != null && lt > it.out) { const q = clamp((lt - it.out) / 0.25); o.visible = q < 1; setOp(o, 1 - q); }
        else if (it.kind === "pop") { const s = back(p); o.scale.setScalar(Math.max(0.001, s)); setOp(o, clamp(p * 3)); }
        else if (it.kind === "fade") setOp(o, eo(p));
        else if (it.kind === "rise") { o.position.y = it.y - 60 * (1 - eo(p)); setOp(o, eo(p)); }
        else if (it.kind === "slide") { o.position.x = it.x + (it.fromX ?? -400) * (1 - eo(p)); setOp(o, clamp(p * 2)); }
        else if (it.kind === "grow") { o.scale.set(1, Math.max(0.001, eo(p)), 1); o.position.y = it.y - (it.h || 0) * (1 - eo(p)) / 2; setOp(o, 1); }
        if (it.live) it.live(o, lt, p);
      }
    };
    return { scene, camera, add, upd, items };
  }
  const setOp = (o, v) => { if (o.material) { o.userData.op0 ??= o.material.opacity; o.material.opacity = o.userData.op0 * v; } o.children?.forEach((c) => setOp(c, v)); };
  const grp = () => new THREE.Group();
  const scaled = (o, k) => { const g = new THREE.Group(); o.scale.setScalar(k); g.add(o); return g; };

  const SC = {};
