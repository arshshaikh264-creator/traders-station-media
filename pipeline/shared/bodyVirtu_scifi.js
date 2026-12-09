  // 9 Dec 2026 reel: Virtu Financial 1 loss day in 1,238 + market making + footprint. Style: scifi-toon (main) + microgame accent. Safe zone.
  // Local y: 0 = world 180 (screen 950). Content inside local y 410..-420.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const shake = (o, lt) => { o.rotation.z = 0.07 * Math.sin(lt * 16); };
  const GRN = 0x39e75f;
  const ttl = (s, size, color = C.wht, w = 1040, glow = null) => plane(cvs(w, Math.ceil(size * 1.5), (g, W, H) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; if (glow) { g.shadowColor = hex(glow); g.shadowBlur = 34; } g.fillStyle = hex(color); g.fillText(s, W / 2, H / 2 + size * 0.04); }), w, Math.ceil(size * 1.5));
  const tag = (label, col, size = 32, tc = 0x06101c) => { const w = Math.ceil(size * label.length * 0.62 + 80), h = Math.ceil(size * 2.0); return plane(cvs(w, h, (g, W, H) => { g.fillStyle = hex(col); rr(g, 3, 3, W - 6, H - 6, 14); g.fill(); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(label, W / 2, H / 2 + 2); }), w, h); };
  const otag = (label, col, size = 30) => { const w = Math.ceil(size * label.length * 0.62 + 80), h = Math.ceil(size * 2.0); return plane(cvs(w, h, (g, W, H) => { g.fillStyle = "rgba(7,13,24,.85)"; rr(g, 3, 3, W - 6, H - 6, 12); g.fill(); g.lineWidth = 4; g.strokeStyle = hex(col); g.stroke(); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(col); g.fillText(label, W / 2, H / 2 + 2); }), w, h); };
  const counter = (w, h, size, color, pre = "", post = "") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(color); g.shadowBlur = 30; g.fillStyle = hex(color); g.fillText(pre + fmtIN(v) + post, W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  // 1,238-day tile grid (microgame): fills over time, one red tile
  const days = (cols = 26, rows = 12) => dyn(940, 440, (g, w, h, k) => { const cw = w / cols, chh = h / rows; const tot = cols * rows; const n = Math.round(k * tot / 100); const red = Math.floor(tot * 0.41); for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols); g.fillStyle = i === red ? "#ff4d6d" : "#2ee6c0"; if (i === red) { g.shadowColor = "#ff4d6d"; g.shadowBlur = 16; } else g.shadowBlur = 0; rr(g, c * cw + 3, r * chh + 3, cw - 6, chh - 6, 4); g.fill(); } });
  const bigArrow = (up, col, s = 220) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = hex(col); g.shadowColor = hex(col); g.shadowBlur = 24; g.beginPath(); if (up) { g.moveTo(w / 2, h * 0.1); g.lineTo(w * 0.88, h * 0.5); g.lineTo(w * 0.62, h * 0.5); g.lineTo(w * 0.62, h * 0.9); g.lineTo(w * 0.38, h * 0.9); g.lineTo(w * 0.38, h * 0.5); g.lineTo(w * 0.12, h * 0.5); } else { g.moveTo(w / 2, h * 0.9); g.lineTo(w * 0.88, h * 0.5); g.lineTo(w * 0.62, h * 0.5); g.lineTo(w * 0.62, h * 0.1); g.lineTo(w * 0.38, h * 0.1); g.lineTo(w * 0.38, h * 0.5); g.lineTo(w * 0.12, h * 0.5); } g.closePath(); g.fill(); }), s, s);
  const radar = (s) => plane(cvs(s, s, (g, w, h) => { g.strokeStyle = "rgba(46,230,192,.5)"; g.lineWidth = 3; for (let r = 1; r <= 4; r++) { g.beginPath(); g.arc(w / 2, h / 2, (w * 0.46 * r) / 4, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(w / 2, 10); g.lineTo(w / 2, h - 10); g.moveTo(10, h / 2); g.lineTo(w - 10, h / 2); g.stroke(); }), s, s);
  const sweep = (s) => plane(cvs(s, s, (g, w, h) => { const gr = g.createConicGradient ? g.createConicGradient(0, w / 2, h / 2) : null; if (gr) { gr.addColorStop(0, "rgba(46,230,192,.55)"); gr.addColorStop(0.12, "rgba(46,230,192,0)"); gr.addColorStop(1, "rgba(46,230,192,0)"); g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, TAU); g.fill(); } }), s, s);
  const tower = (s) => plane(cvs(s, s * 1.3, (g, w, h) => { g.fillStyle = "#16233d"; g.fillRect(w * 0.2, h * 0.08, w * 0.6, h * 0.9); g.strokeStyle = "#5b8cff"; g.lineWidth = 4; g.strokeRect(w * 0.2, h * 0.08, w * 0.6, h * 0.9); for (let r = 0; r < 9; r++) for (let c = 0; c < 4; c++) { g.fillStyle = (r * 7 + c * 3) % 5 === 0 ? "#1e2c48" : "#ffc933"; g.fillRect(w * (0.27 + c * 0.13), h * (0.14 + r * 0.09), w * 0.08, h * 0.05); } }), s, s * 1.3);
  const govt = (s) => plane(cvs(s, s * 0.8, (g, w, h) => { g.fillStyle = "#e8eefc"; g.beginPath(); g.moveTo(w * 0.08, h * 0.3); g.lineTo(w * 0.5, h * 0.05); g.lineTo(w * 0.92, h * 0.3); g.closePath(); g.fill(); g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.07); for (let i = 0; i < 6; i++) g.fillRect(w * (0.13 + i * 0.135), h * 0.42, w * 0.06, h * 0.38); g.fillRect(w * 0.05, h * 0.82, w * 0.9, h * 0.1); }), s, s * 0.8);
  const doc = (s, head = "S-1") => plane(cvs(s, s * 1.25, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, w * 0.12, 8, w * 0.76, h - 16, 18); g.fill(); g.fillStyle = "#5b8cff"; g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.12); g.fillStyle = "#fff"; g.font = `700 ${h * 0.07}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(head, w / 2, h * 0.14); g.fillStyle = "#93a0be"; for (let i = 0; i < 6; i++) g.fillRect(w * 0.18, h * (0.28 + i * 0.1), i % 2 ? w * 0.4 : w * 0.64, h * 0.04); g.fillStyle = "#ff4d6d"; g.fillRect(w * 0.18, h * 0.78, w * 0.5, h * 0.05); }), s, s * 1.25);
  const booth = (s) => plane(cvs(s, s * 0.9, (g, w, h) => { const cols = ["#ffc933", "#06101c"]; for (let i = 0; i < 8; i++) { g.fillStyle = cols[i % 2]; g.beginPath(); g.moveTo(w * (0.05 + i * 0.1125), h * 0.1); g.lineTo(w * (0.05 + (i + 1) * 0.1125), h * 0.1); g.lineTo(w * (0.05 + (i + 1) * 0.1125), h * 0.26); g.arc(w * (0.05 + (i + 0.5) * 0.1125), h * 0.26, w * 0.056, 0, Math.PI); g.closePath(); g.fill(); } g.fillStyle = "#ffc933"; g.font = `700 ${h * 0.06}px Poppins`; g.textAlign = "center"; g.fillText("MARKET MAKER", w / 2, h * 0.08); g.strokeStyle = "#93a0be"; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.1, h * 0.3); g.lineTo(w * 0.1, h * 0.95); g.moveTo(w * 0.9, h * 0.3); g.lineTo(w * 0.9, h * 0.95); g.stroke(); g.fillStyle = "#e8eefc"; g.beginPath(); g.arc(w / 2, h * 0.47, w * 0.06, 0, TAU); g.fill(); rr(g, w * 0.42, h * 0.53, w * 0.16, h * 0.16, 14); g.fill(); g.fillStyle = "#1b2440"; rr(g, w * 0.08, h * 0.68, w * 0.84, h * 0.24, 10); g.fill(); g.fillStyle = "#93a0be"; g.font = `700 ${h * 0.055}px Poppins`; g.fillText("↑ BUY · SELL ↓", w / 2, h * 0.82); }), s, s * 0.9);
  const coinI = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h / 2 + 4); }), s, s);
  const jar = (s) => plane(cvs(s, s * 1.1, (g, w, h) => { g.fillStyle = "rgba(255,201,51,.18)"; rr(g, w * 0.15, h * 0.2, w * 0.7, h * 0.75, 30); g.fill(); g.strokeStyle = "#ffc933"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#ffc933"; g.fillRect(w * 0.25, h * 0.1, w * 0.5, h * 0.1); for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(w * (0.3 + (i % 3) * 0.2), h * (0.8 - Math.floor(i / 3) * 0.16), w * 0.08, 0, TAU); g.fill(); } }), s, s * 1.1);
  const candle = (w, h, col) => plane(cvs(w, h, (g, W, H) => { g.strokeStyle = hex(col); g.lineWidth = 8; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke(); g.fillStyle = hex(col); g.shadowColor = hex(col); g.shadowBlur = 20; rr(g, W * 0.15, H * 0.12, W * 0.7, H * 0.76, 8); g.fill(); }), w, h);
  // footprint ladder: rows [price, sell, buy]; n rows shown; hl: {row: color}
  const FP = [[6.248, 40, 125], [6.246, 160, 300], [6.244, 310, 120], [6.242, 118, 280], [6.240, 60, 40]];
  const FP2 = [[6.212, 80, 60], [6.210, 190, 150], [6.208, 240, 160], [6.206, 280, 140], [6.204, 486, 90], [6.202, 449, 410]];
  const ladder = (rows, hl = {}) => dyn(640, 90 + rows.length * 74, (g, w, h, n) => { g.font = "700 26px Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ff4d6d"; g.fillText("SELLERS", w * 0.5, 40); g.fillStyle = "#2ee6c0"; g.fillText("BUYERS", w * 0.78, 40); rows.slice(0, n).forEach(([p, s, b], i) => { const y = 90 + i * 74; g.fillStyle = "#93a0be"; g.font = "500 24px Poppins"; g.fillText(p.toFixed(3), w * 0.16, y + 30); g.fillStyle = `rgba(255,77,109,${0.25 + 0.6 * s / 500})`; rr(g, w * 0.36, y, w * 0.27, 60, 8); g.fill(); g.fillStyle = `rgba(46,230,192,${0.25 + 0.6 * b / 500})`; rr(g, w * 0.65, y, w * 0.27, 60, 8); g.fill(); g.fillStyle = "#fff"; g.font = "700 30px Poppins"; g.fillText(s, w * 0.495, y + 31); g.fillText(b, w * 0.785, y + 31); if (hl[i]) { g.strokeStyle = hl[i]; g.lineWidth = 6; rr(g, w * 0.34, y - 4, w * 0.6, 68, 10); g.stroke(); } }); });
  const showRows = (t0, step, max) => (o, lt) => { const n = Math.max(0, Math.min(max, Math.floor((lt - t0) / step) + 1)); o.userData.set(n, n); };
  const trades = () => dyn(760, 470, (g, w, h, n) => { g.font = "500 28px Poppins"; g.textBaseline = "middle"; const rows = [["#1131", "+0.02", 1], ["#1132", "-0.01", 0], ["#1133", "-0.01", 0], ["#1134", "+0.03", 1], ["#1135", "-0.02", 0], ["#1136", "+0.01", 1], ["#1137", "-0.01", 0], ["#1138", "+0.02", 1]]; rows.slice(0, n).forEach(([id, v, up], i) => { const y = 30 + i * 56; g.fillStyle = "rgba(20,30,52,.9)"; rr(g, 0, y - 24, w, 48, 8); g.fill(); g.fillStyle = "#93a0be"; g.textAlign = "left"; g.fillText("TRADE " + id, 24, y); g.textAlign = "right"; g.fillStyle = up ? "#2ee6c0" : "#ff4d6d"; g.fillText(v, w - 24, y); }); });
  const lane = (label, col, speed) => dyn(860, 120, (g, w, h, k) => { g.strokeStyle = "rgba(147,160,190,.5)"; g.lineWidth = 4; g.setLineDash([16, 14]); g.beginPath(); g.moveTo(170, h / 2); g.lineTo(w - 20, h / 2); g.stroke(); g.setLineDash([]); g.font = "700 30px Poppins"; g.fillStyle = hex(col); g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(label, 0, h / 2); const x = 170 + ((k * speed) % 100) / 100 * (w - 200); g.shadowColor = hex(col); g.shadowBlur = 20; g.beginPath(); g.arc(x, h / 2, 22, 0, TAU); g.fill(); });
  const lanePlay = (o, lt) => { const v = Math.floor(lt * 30); o.userData.set(v, v); };
  const orb = (s) => plane(cvs(s, s, (g, w, h) => { const gr = g.createRadialGradient(w * 0.4, h * 0.35, 10, w / 2, h / 2, w * 0.45); gr.addColorStop(0, "#d9b8ff"); gr.addColorStop(1, "#4b2a8a"); g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, TAU); g.fill(); g.strokeStyle = "#b892ff"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#fff"; g.font = `400 ${h * 0.4}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", w / 2, h / 2 + 6); }), s, s);
  const hand = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.shadowColor = "#ffc933"; g.shadowBlur = 20; rr(g, w * 0.25, h * 0.4, w * 0.5, h * 0.5, 40); g.fill(); for (let i = 0; i < 4; i++) rr(g, w * (0.26 + i * 0.12), h * 0.1 + (i === 0 || i === 3 ? 40 : 0), w * 0.1, h * 0.4, 20), g.fill(); rr(g, w * 0.1, h * 0.45, w * 0.22, h * 0.1, 20); g.fill(); }), s, s);

  // ---------- style layer: scifi-toon (safe) + microgame timer/level ----------
  const styleSciSafe = (S, L, cover) => { const A = S.add;
    A(plane(cvs(1080, 900, (g, w, h) => { const vx = w / 2, vy = 0; g.strokeStyle = "rgba(46,230,192,.30)"; g.lineWidth = 2; for (let i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(vx, vy); g.lineTo(vx + i * 160, h); g.stroke(); } for (let k = 1; k < 12; k++) { const y = h * Math.pow(k / 12, 2); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(7,13,24,1)"); gr.addColorStop(0.5, "rgba(7,13,24,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 1080, 900), 0, -330, -0.1, "fade", 0.01, { z: -20 });
    const r1 = circle(430, C.blue, 0.22, 4); A(r1, 0, 330, -0.1, "fade", 0.01, { z: -15, live: (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 1.5)) });
    const r2 = circle(340, C.teal, 0.15, 3); A(r2, 0, 330, -0.1, "fade", 0.01, { z: -15, live: (o, lt) => o.scale.setScalar(1 + 0.05 * Math.sin(lt * 2 + 1)) });
    const dash = plane(cvs(900, 900, (g, w, h) => { g.strokeStyle = "rgba(255,201,51,.35)"; g.lineWidth = 5; g.setLineDash([30, 40]); g.beginPath(); g.arc(w / 2, h / 2, 430, 0, TAU); g.stroke(); }), 900, 900);
    A(dash, 0, 330, -0.1, "fade", 0.01, { z: -14, live: (o, lt) => { o.rotation.z = -lt * 0.25; } });
    A(plane(cvs(1000, 1180, (g, w, h) => { g.strokeStyle = "#2ee6c0"; g.lineWidth = 7; g.lineCap = "round"; const L2 = 60, m = 12; [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].forEach(([x, y, a, b]) => { g.beginPath(); g.moveTo(x + a * L2, y); g.lineTo(x, y); g.lineTo(x, y + b * L2); g.stroke(); }); }), 1000, 1180), 0, 260, -0.1, "fade", 0.01, { z: 5 });
    if (!cover) {
      A(rect(1080, 5, C.teal, 0.25), 0, 0, -0.1, "fade", 0.01, { z: 4, live: (o, lt) => { o.position.y = 840 - ((lt * 220) % 1150); } });
      A(rect(900, 26, C.gry), 0, 700, -0.1, "fade", 0.01, { z: 4 });
      const fill = rect(1, 26, C.teal);
      A(fill, -450, 700, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const d = Math.max(0.5, L[i][1] - L[i][0]); const p = clamp((lt - L[i][0]) / d); const len = Math.max(1, 900 * (1 - p)); o.scale.x = len; o.position.x = -450 + len / 2; o.material.color.setHex(p > 0.75 ? C.red : p > 0.5 ? C.org : C.teal); } });
      const lv = dyn(420, 80, (g, w, h, n) => { g.font = "700 36px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#ffc933"; g.fillText("LEVEL " + n + "/" + L.length, 6, h / 2); });
      A(lv, -240, 650, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; o.userData.set(i, i + 1); } });
      const live = dyn(420, 70, (g, w, h, on) => { g.font = "700 28px Poppins"; g.textAlign = "right"; g.textBaseline = "middle"; g.fillStyle = on ? "#ff4d6d" : "rgba(255,77,109,.35)"; g.fillText("● ORDER FLOW", w - 6, h / 2); });
      A(live, 240, 650, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => o.userData.set(Math.floor(lt * 1.5) % 2, Math.floor(lt * 1.5) % 2) });
      const cam = rect(1, 1, 0x000000, 0); A(cam, 0, -2000, -0.1, "fade", 0.01, { live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const p = clamp((lt - L[i][0]) / Math.max(0.5, L[i][1] - L[i][0])); S.camera.zoom = 1 + 0.03 * eo(p); S.camera.updateProjectionMatrix(); } });
      // glitch scan wipe on every line change (whoosh SFX tied to this)
      for (let i = 1; i < L.length; i++) { const wpe = plane(cvs(1080, 90, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(46,230,192,0)"); gr.addColorStop(0.5, "rgba(46,230,192,.7)"); gr.addColorStop(1, "rgba(91,140,255,0)"); g.fillStyle = gr; g.fillRect(0, 30, w, 30); }), 1080, 90); const t0 = L[i][0] - 0.1;
        A(wpe, 0, 0, t0, "fade", 0.01, { z: 8, live: (o, lt) => { const q = (lt - t0) / 0.35; o.visible = q >= 0 && q <= 1; o.position.y = 880 - 1250 * eo(q); } }); }
    }
  };

  SC.main = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleSciSafe(S, L);
    // 0 STAKES: 1,238 days, 1 loss
    let [s0, o0] = seg(0);
    A(counter(800, 220, 190, C.teal), 0, 340, -0.2, "pop", 0.3, { out: o0, live: count(-0.2, 1.8, 1238) });
    A(ttl("TRADING DAYS", 50, C.dim, 600), 0, 210, -0.1, "fade", 0.2, { out: o0 });
    A(days(), 0, -40, 0.1, "fade", 0.1, { out: o0, live: count(0.1, 2.0, 100) });
    A(tag("LOSS DAYS: 1", C.red, 40, 0xffffff), 0, -330, 2.6, "pop", 0.35, { out: o0, live: pulse });
    // 1 never predicts
    let [s1, o1] = seg(1);
    A(ttl("UPAR YA NEECHE?", 100, C.wht), 0, 380, s1, "pop", 0.35, { out: o1 });
    A(bigArrow(true, C.teal), -280, 120, s1 + 0.4, "pop", 0.35, { out: o1 });
    A(bigArrow(false, C.red), 280, 120, s1 + 0.7, "pop", 0.35, { out: o1 });
    A(circle(110, C.gry, 0.9), 0, 120, s1 + 1.0, "pop", 0.35, { out: o1, live: pulse });
    A(ttl("?", 150, C.ylw, 200, C.ylw), 0, 120, s1 + 1.1, "pop", 0.35, { out: o1, z: 2 });
    A(stamp("GUESS NAHI KARTI", C.red, 60, -0.08), 0, -170, s1 + 2.4, "pop", 0.35, { out: o1 });
    // 2 no RSI, no S/R, no pattern
    let [s2, o2] = seg(2);
    A(ttl("NA YE, NA WO", 100, C.wht), 0, 380, s2, "pop", 0.35, { out: o2 });
    [["RSI", -300, 0.2], ["S / R", 0, 1.0], ["PATTERN", 300, 1.8]].forEach(([t, x, d]) => { A(otag(t, C.blue, 36), x, 130, s2 + d, "pop", 0.3, { out: o2 }); A(crossI(C.red, 90), x + 90, 60, s2 + d + 0.35, "pop", 0.3, { out: o2, z: 2 }); });
    A(candle(80, 260, C.red), -120, -170, s2 + 1.9, "rise", 0.4, { out: o2 }); A(candle(80, 200, C.teal), 0, -150, s2 + 2.0, "rise", 0.4, { out: o2 }); A(candle(80, 240, C.red), 120, -190, s2 + 2.1, "rise", 0.4, { out: o2 });
    // 3 BIG QUESTION
    let [s3, o3] = seg(3);
    A(radar(560), 0, 110, s3, "fade", 0.3, { out: o3 });
    A(sweep(560), 0, 110, s3, "fade", 0.3, { out: o3, z: 1, live: (o, lt) => { o.rotation.z = -lt * 4; } });
    A(ttl("TOH DEKHTI KYA HAI?", 92, C.ylw, 1040, C.ylw), 0, 400, s3 + 0.1, "pop", 0.35, { out: o3 });
    // 4 Virtu Financial
    let [s4, o4] = seg(4);
    A(otag("COMPANY", C.teal, 32), 0, 410, s4, "pop", 0.3, { out: o4 });
    A(ttl("VIRTU FINANCIAL", 110, C.teal, 1040, C.teal), 0, 300, s4 + 0.2, "pop", 0.35, { out: o4 });
    A(tower(280), 0, -80, s4 + 0.6, "rise", 0.45, { out: o4 });
    A(tag("USA · HIGH-SPEED TRADER", C.ylw, 30), 0, -330, s4 + 1.2, "pop", 0.3, { out: o4 });
    // 5 2014 IPO papers to SEC
    let [s5, o5] = seg(5);
    A(ttl("2014 · IPO PAPERS", 90, C.wht), 0, 390, s5, "pop", 0.35, { out: o5 });
    A(doc(240, "S-1 FILING"), -230, 110, s5 + 0.4, "pop", 0.4, { out: o5 });
    A(arrow(120, C.ylw, 16), 0, 110, s5 + 1.4, "slide", 0.35, { out: o5, fromX: -120 });
    A(govt(300), 240, 110, s5 + 2.0, "pop", 0.4, { out: o5 });
    A(tag("US REGULATOR · SEC", C.blue, 32, 0xffffff), 240, -110, s5 + 2.6, "pop", 0.3, { out: o5 });
    A(otag("KHUD LIKH KE DIYA", C.ylw, 32), 0, -300, s5 + 3.6, "pop", 0.3, { out: o5 });
    // 6 2009-2013, 1 loss day
    let [s6, o6] = seg(6);
    A(otag("POORE 5 SAAL · 1,238 DIN", C.ylw, 30), 0, 410, s6, "pop", 0.3, { out: o6 });
    ["2009", "2010", "2011", "2012", "2013"].forEach((y, k) => { const x = -360 + k * 180; A(rect(120, 300, C.teal), x, 130, s6 + 0.3 + k * 0.25, "grow", 0.4, { out: o6, h: 300 }); A(txa(y, 32, C.dim, { w: 160 }), x, -50, s6 + 0.3 + k * 0.25, "fade", 0.2, { out: o6 }); });
    A(ttl("SIRF 1 LOSS DAY", 110, C.red, 1040, C.red), 0, -230, s6 + 2.4, "pop", 0.4, { out: o6, live: pulse });
    // 7 secret = market maker
    let [s7, o7] = seg(7);
    A(ttl("RAAZ?", 110, C.ylw, 600, C.ylw), 0, 390, s7, "pop", 0.35, { out: o7 });
    A(booth(520), 0, 40, s7 + 0.6, "pop", 0.45, { out: o7 });
    A(ttl("MARKET MAKER", 90, C.teal, 900, C.teal), 0, -280, s7 + 1.2, "pop", 0.35, { out: o7 });
    // 8 buy and sell quotes
    let [s8, o8] = seg(8);
    A(booth(460), 0, 0, s8, "fade", 0.01, { out: o8 });
    A(bigcard(300, 170, [{ t: "KHAREEDTA", s: 26, c: C.dim, y: 45 }, { t: "₹99.95", s: 70, f: "A", c: C.teal, y: 115 }], { edge: C.teal }), -300, 300, s8 + 0.3, "pop", 0.4, { out: o8 });
    A(bigcard(300, 170, [{ t: "BECHTA", s: 26, c: C.dim, y: 45 }, { t: "₹100.05", s: 70, f: "A", c: C.red, y: 115 }], { edge: C.red }), 300, 300, s8 + 2.2, "pop", 0.4, { out: o8 });
    A(otag("DONO BHAAV · HAR WAQT", C.ylw, 30), 0, -290, s8 + 2.8, "pop", 0.3, { out: o8 });
    // 9 your market order meets him
    let [s9, o9] = seg(9);
    A(ttl("AAP: JALDI MEIN", 90, C.wht), 0, 390, s9, "pop", 0.35, { out: o9 });
    A(tag("MARKET BUY", C.teal, 44), -260, 200, s9 + 0.5, "pop", 0.35, { out: o9, live: pulse });
    A(arrow(200, C.ylw, 16), 40, 200, s9 + 1.2, "slide", 0.35, { out: o9, fromX: -200 });
    A(booth(300), 300, 160, s9 + 1.6, "pop", 0.4, { out: o9 });
    A(bigcard(560, 160, [{ t: "SAAMNE WAHI KHADA HAI", s: 30, c: C.dim, y: 50 }, { t: "₹100.05 PE BHARA", s: 52, f: "A", c: C.red, y: 112 }], { edge: C.red }), 0, -150, s9 + 2.4, "pop", 0.4, { out: o9 });
    // 10 spread into pocket
    let [s10, o10] = seg(10);
    A(txa("₹99.95", 70, C.teal, { w: 360 }), -260, 360, s10, "pop", 0.3, { out: o10 }); A(txa("₹100.05", 70, C.red, { w: 380 }), 260, 360, s10, "pop", 0.3, { out: o10 });
    A(line([[-200, 0], [200, 0]], C.ylw, 8, [14, 12], 500, 40), 0, 290, s10 + 0.5, "fade", 0.2, { out: o10 });
    A(ttl("SPREAD = ₹0.10", 100, C.ylw, 1000, C.ylw), 0, 180, s10 + 1.0, "pop", 0.35, { out: o10 });
    A(jar(240), 0, -170, s10 + 1.8, "pop", 0.4, { out: o10 });
    [-1, 1].forEach((d, k) => A(coinI(80), d * 160, 60, s10 + 2.2 + k * 0.3, "fade", 0.1, { out: o10, live: (o, lt) => { const q = clamp((lt - s10 - 2.2 - k * 0.3) / 0.8); o.position.x = d * 160 * (1 - q); o.position.y = 240 - 300 * eo(q); } }));
    A(otag("CHUPCHAAP JEB MEIN", C.teal, 30), 0, -380, s10 + 2.8, "pop", 0.3, { out: o10 });
    // 11 32 lakh trades/day
    let [s11, o11] = seg(11);
    A(counter(1000, 260, 190, C.ylw), 0, 280, s11, "pop", 0.3, { out: o11, live: count(s11, 1.5, 3200000) });
    A(ttl("TRADES / DIN", 70, C.dim, 700), 0, 130, s11 + 0.4, "fade", 0.2, { out: o11 });
    for (let k = 0; k < 6; k++) A(coinI(70), -250 + k * 100, -120, s11 + 0.6 + k * 0.12, "pop", 0.25, { out: o11, live: (o, lt) => { o.position.y = 180 - 120 + 20 * Math.sin(lt * 6 + k); } });
    A(txa("approx · 2014 filing", 30, C.dim, { w: 600 }), 0, -300, s11 + 1.0, "fade", 0.3, { out: o11 });
    // 12 TWIST: ~half trades lose
    let [s12, o12] = seg(12);
    A(ttl("TWIST", 140, C.red, 700, C.red), 0, 370, s12, "pop", 0.3, { out: o12, live: (o, lt) => { o.position.x = (Math.floor(lt * 20) % 3 - 1) * 4; } });
    A(trades(), 0, 20, s12 + 0.5, "fade", 0.2, { out: o12, live: showRows(s12 + 0.5, 0.3, 8) });
    A(tag("~50% TRADES LOSS MEIN", C.red, 34, 0xffffff), 0, -310, s12 + 2.8, "pop", 0.35, { out: o12 });
    // 13 still profit at day end
    let [s13, o13] = seg(13);
    A(ttl("PHIR BHI", 90, C.wht, 700), 0, 380, s13, "pop", 0.3, { out: o13 });
    A(ttl("DIN KE END MEIN PROFIT", 80, C.teal, 1040, C.teal), 0, 230, s13 + 0.3, "pop", 0.35, { out: o13 });
    A(tick(C.teal, 220), 0, -50, s13 + 0.9, "pop", 0.35, { out: o13 });
    // 14 colour vs inside
    let [s14, o14] = seg(14);
    A(candle(140, 520, C.red), -250, 80, s14, "rise", 0.4, { out: o14 });
    A(otag("RANG SE NAHI", C.red, 36), 150, 260, s14 + 0.9, "pop", 0.3, { out: o14 });
    A(crossI(C.red, 110), 150, 140, s14 + 1.2, "pop", 0.3, { out: o14 });
    A(otag("ANDAR SE", C.teal, 44), 150, -40, s14 + 2.2, "pop", 0.35, { out: o14, live: pulse });
    A(circle(120, C.ylw, 0.9, 10), -250, 60, s14 + 2.6, "pop", 0.35, { out: o14, z: 2 });
    // 15 footprint: every price shows who is in a hurry
    let [s15, o15] = seg(15);
    A(ttl("CANDLE KE ANDAR", 90, C.ylw, 1040, C.ylw), 0, 400, s15, "pop", 0.35, { out: o15 });
    A(ladder(FP), 60, 20, s15 + 0.4, "fade", 0.2, { out: o15, live: showRows(s15 + 0.4, 0.4, 5) });
    A(candle(70, 400, C.teal), -330, 20, s15 + 0.3, "fade", 0.3, { out: o15 });
    A(tag("JALDI MEIN: BUYER YA SELLER?", C.ylw, 28), 0, -330, s15 + 2.6, "pop", 0.3, { out: o15 });
    // 16 who quietly absorbs
    let [s16, o16] = seg(16);
    A(ttl("CHUPCHAAP KAUN LE RAHA?", 80, C.wht), 0, 400, s16, "pop", 0.35, { out: o16 });
    A(ladder(FP, { 2: "#ffc933" }), 60, 20, s16, "fade", 0.01, { out: o16, live: (o) => o.userData.set(5, 5) });
    A(candle(70, 400, C.teal), -330, 20, s16, "fade", 0.01, { out: o16 });
    A(arrow(120, C.ylw, 14), -230, -30, s16 + 0.8, "slide", 0.3, { out: o16, fromX: -100 });
    A(otag("ABSORPTION", C.ylw, 32), 0, -330, s16 + 1.4, "pop", 0.3, { out: o16 });
    // 17 example: crude at support, big red candle
    let [s17, o17] = seg(17);
    A(otag("EXAMPLE · CRUDE OIL", C.ylw, 30), 0, 410, s17, "pop", 0.3, { out: o17 });
    [[-360, 160, 120, C.teal], [-280, 180, 140, C.red], [-200, 150, 110, C.teal], [-120, 170, 130, C.red], [-40, 140, 100, C.teal]].forEach(([x, y, h, c], k) => A(candle(50, h, c), x, y, s17 + 0.3 + k * 0.1, "pop", 0.25, { out: o17 }));
    A(line([[-460, 0], [460, 0]], C.ylw, 6, [20, 14], 960, 30), 0, -120, s17 + 0.8, "fade", 0.3, { out: o17 });
    A(txa("SUPPORT", 32, C.ylw, { w: 300 }), -360, -160, s17 + 0.9, "fade", 0.3, { out: o17 });
    A(rect(70, 360, C.red), 120, 40, s17 + 2.2, "grow", 0.6, { out: o17, h: 360 });
    A(otag("BADI LAAL CANDLE", C.red, 30), 300, 260, s17 + 2.8, "pop", 0.3, { out: o17 });
    // 18 head fake: chart reader panics -> sell
    let [s18, o18] = seg(18);
    A(ttl("CHART WALA SOCHEGA:", 80, C.dim), 0, 400, s18, "pop", 0.35, { out: o18 });
    A(ttl("AB AUR GIREGA!", 110, C.red, 1040, C.red), 0, 220, s18 + 0.5, "pop", 0.35, { out: o18, live: shake });
    A(tag("SELL KARO!", C.red, 56, 0xffffff), 0, -20, s18 + 1.4, "pop", 0.35, { out: o18, live: shake });
    A(bigArrow(false, C.red, 200), 0, -260, s18 + 1.9, "pop", 0.3, { out: o18 });
    // 19 footprint reader: market sells hitting
    let [s19, o19] = seg(19);
    A(ttl("PAR FOOTPRINT MEIN", 90, C.teal, 1040, C.teal), 0, 410, s19, "pop", 0.35, { out: o19 });
    A(ladder(FP2, { 4: "#ff4d6d" }), 80, 0, s19 + 0.3, "fade", 0.2, { out: o19, live: showRows(s19 + 0.3, 0.3, 6) });
    for (let k = 0; k < 4; k++) A(bigArrow(false, C.red, 70), -330, 200 - k * 90, s19 + 1.2 + k * 0.2, "pop", 0.2, { out: o19 });
    A(otag("MARKET SELL · MARKET SELL", C.red, 26), 0, -350, s19 + 2.2, "pop", 0.3, { out: o19 });
    // 20 big buyer absorbs
    let [s20, o20] = seg(20);
    A(ladder(FP2, { 5: "#2ee6c0", 4: "#ff4d6d" }), 80, 0, s20, "fade", 0.01, { out: o20, live: (o) => o.userData.set(6, 6) });
    A(ttl("BADA BUYER", 100, C.teal, 800, C.teal), 0, 410, s20 + 0.2, "pop", 0.35, { out: o20 });
    A(stamp("SAB KHA RAHA HAI", C.teal, 52, -0.06), 40, -340, s20 + 1.0, "pop", 0.35, { out: o20 });
    A(line([[-300, 0], [300, 0]], C.teal, 6, [16, 12], 640, 30), 80, -230, s20 + 1.6, "fade", 0.3, { out: o20 });
    // 21 he waits
    let [s21, o21] = seg(21);
    A(tag("SELL", C.red, 60, 0xffffff), 0, 300, s21, "pop", 0.3, { out: o21 });
    A(crossI(C.wht, 170), 0, 300, s21 + 0.5, "pop", 0.3, { out: o21, z: 2 });
    A(hand(260), 0, 20, s21 + 1.2, "pop", 0.4, { out: o21 });
    A(ttl("WO RUKEGA", 120, C.ylw, 900, C.ylw), 0, -250, s21 + 1.6, "pop", 0.35, { out: o21, live: pulse });
    // 22 the difference: you guess
    let [s22, o22] = seg(22);
    A(ttl("FARAK BAS ITNA", 100, C.wht), 0, 400, s22, "pop", 0.35, { out: o22 });
    A(orb(240), -250, 130, s22 + 0.8, "pop", 0.4, { out: o22, live: pulse });
    A(otag("AAP: ANDAAZA", C.blue, 32), -250, -60, s22 + 1.2, "pop", 0.3, { out: o22 });
    A(txa("price kahaan jaayega?", 32, C.dim, { w: 440 }), -250, -150, s22 + 1.6, "fade", 0.3, { out: o22 });
    // 23 they read who is in a hurry
    let [s23, o23] = seg(23);
    A(ttl("FARAK BAS ITNA", 100, C.wht), 0, 400, s23, "fade", 0.01, { out: o23 });
    A(orb(240), -250, 130, s23, "fade", 0.01, { out: o23 }); A(otag("AAP: ANDAAZA", C.blue, 32), -250, -60, s23, "fade", 0.01, { out: o23 });
    A(ladder(FP.slice(0, 3)), 270, 140, s23 + 0.3, "fade", 0.2, { out: o23, live: showRows(s23 + 0.3, 0.2, 3) });
    A(otag("WO: KAUN JALDI MEIN", C.teal, 30), 250, -150, s23 + 0.9, "pop", 0.3, { out: o23 });
    // 24 machine speed
    let [s24, o24] = seg(24);
    A(ttl("SPEED", 130, C.ylw, 700, C.ylw), 0, 390, s24, "pop", 0.35, { out: o24 });
    A(lane("MACHINE", C.teal, 9), 0, 180, s24 + 0.4, "fade", 0.2, { out: o24, live: lanePlay });
    A(lane("AAP", C.blue, 0.8), 0, 0, s24 + 0.6, "fade", 0.2, { out: o24, live: lanePlay });
    A(txa("microseconds  vs  seconds", 34, C.dim, { w: 700 }), 0, -140, s24 + 1.2, "fade", 0.3, { out: o24 });
    // 25 but you can read it too
    let [s25, o25] = seg(25);
    A(ttl("PAR AAP BHI", 100, C.wht), 0, 400, s25, "pop", 0.35, { out: o25 });
    A(ttl("PADH SAKTE HO", 100, C.teal, 1040, C.teal), 0, 270, s25 + 0.4, "pop", 0.35, { out: o25 });
    A(ladder(FP.slice(0, 3), { 1: "#2ee6c0" }), 0, -40, s25 + 0.8, "fade", 0.2, { out: o25, live: showRows(s25 + 0.8, 0.2, 3) });
    // 26 CTA comment FOOTPRINT
    let [s26, o26] = seg(26);
    A(ttl("SEEKHNA HAI?", 100, C.wht), 0, 400, s26, "pop", 0.35, { out: o26 });
    A(otag("COMMENT MEIN LIKHO", C.ylw, 36), 0, 250, s26 + 0.6, "pop", 0.3, { out: o26 });
    A(ttl("FOOTPRINT", 170, C.ylw, 1040, C.ylw), 0, 60, s26 + 1.0, "pop", 0.4, { out: o26, live: pulse });
    A(txa("↓", 120, C.ylw, { w: 200 }), 0, -170, s26 + 1.6, "pop", 0.3, { out: o26, live: (o, lt) => { o.position.y = 180 - 170 + 18 * Math.sin(lt * 6); } });
    // 27 follow
    let [s27] = seg(27);
    A(ttl("AISE TRADING SECRETS", 84, C.wht), 0, 400, s27, "pop", 0.35);
    A(circle(200, GRN, 0.95), 0, 160, s27 + 0.4, "pop", 0.4, { live: pulse });
    A(ttl("FOLLOW", 100, 0x06101c, 400), 0, 160, s27 + 0.5, "pop", 0.4, { z: 2 });
    A(ttl("TRADERS STATION", 110, GRN, 1040, GRN), 0, -140, s27 + 1.0, "pop", 0.4);
    A(tag("@traders_station____", C.ylw, 34), 0, -290, s27 + 1.5, "pop", 0.35);
    return S; };

  SC.cover = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleSciSafe(S, L, true);
    A(ttl("1,238 DIN TRADE", 110, C.wht), 0, 410, 0, "fade", 0.01);
    A(ttl("SIRF 1 LOSS!", 150, C.red, 1040, C.red), 0, 250, 0, "fade", 0.01);
    A(days(), 0, -60, 0, "fade", 0.01, { live: (o) => o.userData.set(100, 100) });
    A(tag("RAAZ: CANDLE KE ANDAR", C.ylw, 40), 0, -340, 0, "fade", 0.01);
    return S; };
  return SC;
}
