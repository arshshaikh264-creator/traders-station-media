  // 9 Dec 2026 reel: OYO parent PRISM IPO (opens 11 Dec). Style: Midcentury Toon (main) + Microgame accent (timer bar + level). Safe zone.
  // Local y: 0 = world 180 (screen 950). Content kept inside local y 410..-420.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const wob = (o, lt) => { o.rotation.z = 0.06 * Math.sin(lt * 5); };
  const GRN = 0x39e75f, CREAM = 0xfff3d6, TEALD = 0x147a73;

  // ---------- midcentury toon assets ----------
  const burst = (r, col, pts = 14, label = "", ts = 0.32, tc = "#06101c") => plane(cvs(r * 2 + 20, r * 2 + 20, (g, w, h) => { const cx = w / 2, cy = h / 2; g.fillStyle = hex(col); g.beginPath(); for (let i = 0; i < pts * 2; i++) { const a = (i / (pts * 2)) * TAU - Math.PI / 2, rr2 = i % 2 ? r * 0.74 : r; g.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.stroke();
    if (label) { const parts = label.split("\n"); g.fillStyle = tc; g.textAlign = "center"; g.textBaseline = "middle"; parts.forEach((p, k) => { g.font = `400 ${r * ts}px Anton, Poppins`; g.fillText(p, cx, cy + (k - (parts.length - 1) / 2) * r * ts * 1.05); }); } }), r * 2 + 20, r * 2 + 20);
  const twinkle = (s, col) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.moveTo(w / 2, 0); g.quadraticCurveTo(w / 2, h / 2, w, h / 2); g.quadraticCurveTo(w / 2, h / 2, w / 2, h); g.quadraticCurveTo(w / 2, h / 2, 0, h / 2); g.quadraticCurveTo(w / 2, h / 2, w / 2, 0); g.fill(); }), s, s);
  const boomer = (s, col) => plane(cvs(s, s * 0.6, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.moveTo(w * 0.05, h * 0.75); g.quadraticCurveTo(w * 0.5, -h * 0.25, w * 0.95, h * 0.75); g.quadraticCurveTo(w * 0.5, h * 0.25, w * 0.05, h * 0.75); g.fill(); }), s, s * 0.6);
  // retro motel neon sign: arrow board with bulbs (bulbs drawn on a separate dyn layer for blinking)
  const signBoard = (w, h, text, col = C.red) => plane(cvs(w, h, (g, W, H) => { g.fillStyle = "#06101c"; g.strokeStyle = hex(col); g.lineWidth = 10; g.beginPath(); g.moveTo(20, 20); g.lineTo(W - 140, 20); g.lineTo(W - 20, H / 2); g.lineTo(W - 140, H - 20); g.lineTo(20, H - 20); g.closePath(); g.fill(); g.stroke(); g.font = `400 ${H * 0.52}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(col); g.shadowBlur = 30; g.fillStyle = hex(CREAM); g.fillText(text, (W - 120) / 2 + 10, H / 2 + 6); }), w, h);
  const bulbs = (w, h) => dyn(w, h, (g, W, H, ph) => { const pts = []; for (let x = 50; x < W - 150; x += 46) { pts.push([x, 20]); pts.push([x, H - 20]); } pts.forEach(([x, y], i) => { const on = (i + ph) % 3 !== 0; g.fillStyle = on ? "#ffc933" : "rgba(255,201,51,.25)"; if (on) { g.shadowColor = "#ffc933"; g.shadowBlur = 14; } else g.shadowBlur = 0; g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }); });
  const blink = (o, lt) => o.userData.set(Math.floor(lt * 6) % 3, Math.floor(lt * 6) % 3);
  const calendar = (s, top = "DEC", big = "11", col = "#ff4d6d", foot = "") => plane(cvs(s, s * 1.18, (g, w, h) => { g.fillStyle = "#fff3d6"; rr(g, 10, 30, w - 20, h - 40, 24); g.fill(); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.stroke(); g.fillStyle = col; rr(g, 10, 30, w - 20, h * 0.22, 24); g.fill(); g.fillRect(10, 30 + h * 0.11, w - 20, h * 0.11); g.fillStyle = "#fff"; g.font = `700 ${h * 0.11}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(top, w / 2, 30 + h * 0.11); g.fillStyle = "#0b1426"; g.font = `400 ${h * 0.4}px Anton, Poppins`; g.fillText(big, w / 2, h * 0.58); if (foot) { g.font = `700 ${h * 0.1}px Poppins`; g.fillStyle = "#3a4560"; g.fillText(foot, w / 2, h * 0.86); } g.fillStyle = "#93a0be"; g.fillRect(w * 0.22, 4, 14, 44); g.fillRect(w * 0.78 - 14, 4, 14, 44); }), s, s * 1.18);
  const coinI = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#06101c"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h / 2 + 4); }), s, s);
  // retro motel building (original drawing)
  const motel = (s) => plane(cvs(s, s * 0.8, (g, w, h) => { g.fillStyle = "#ff9a3c"; g.beginPath(); g.moveTo(w * 0.05, h * 0.35); g.lineTo(w * 0.5, h * 0.12); g.lineTo(w * 0.95, h * 0.35); g.closePath(); g.fill(); g.strokeStyle = "#06101c"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#fff3d6"; g.fillRect(w * 0.1, h * 0.35, w * 0.8, h * 0.55); g.strokeRect(w * 0.1, h * 0.35, w * 0.8, h * 0.55); g.fillStyle = "#2ee6c0"; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { g.fillRect(w * (0.16 + c * 0.19), h * (0.42 + r * 0.22), w * 0.12, h * 0.14); g.strokeRect(w * (0.16 + c * 0.19), h * (0.42 + r * 0.22), w * 0.12, h * 0.14); } g.fillStyle = "#06101c"; g.fillRect(0, h * 0.9, w, h * 0.05); }), s, s * 0.8);
  // original toon investor ("tum"): round head, dot eyes, quiff, holding a note
  const investor = (s, mood = "smile") => plane(cvs(s, s * 1.5, (g, w, h) => { const cx = w / 2; g.lineWidth = 6; g.strokeStyle = "#06101c";
    g.fillStyle = "#2ee6c0"; rr(g, cx - w * 0.3, h * 0.5, w * 0.6, h * 0.45, 40); g.fill(); g.stroke(); // shirt
    g.fillStyle = "#ffc933"; g.beginPath(); g.moveTo(cx, h * 0.52); g.lineTo(cx - w * 0.05, h * 0.62); g.lineTo(cx, h * 0.8); g.lineTo(cx + w * 0.05, h * 0.62); g.closePath(); g.fill(); // tie
    g.fillStyle = "#e7a77a"; g.beginPath(); g.arc(cx, h * 0.32, w * 0.24, 0, TAU); g.fill(); g.stroke(); // head
    g.fillStyle = "#1b2440"; g.beginPath(); g.arc(cx, h * 0.25, w * 0.24, Math.PI * 1.05, Math.PI * 1.95); g.fill(); g.beginPath(); g.ellipse(cx + w * 0.06, h * 0.12, w * 0.12, h * 0.04, -0.4, 0, TAU); g.fill();
    g.fillStyle = "#06101c"; g.beginPath(); g.arc(cx - w * 0.08, h * 0.33, w * 0.025, 0, TAU); g.arc(cx + w * 0.08, h * 0.33, w * 0.025, 0, TAU); g.fill();
    g.beginPath(); if (mood === "smile") g.arc(cx, h * 0.37, w * 0.08, 0.15 * Math.PI, 0.85 * Math.PI); else { g.arc(cx, h * 0.39, w * 0.05, 0, TAU); } g.stroke();
    g.fillStyle = "#e7a77a"; g.beginPath(); g.arc(cx + w * 0.3, h * 0.62, w * 0.07, 0, TAU); g.fill(); g.stroke(); }), s, s * 1.5);
  const prismI = (s) => plane(cvs(s, s, (g, w, h) => { const cols = ["#ff4d6d", "#ff9a3c", "#ffc933", "#2ee6c0", "#5b8cff"]; cols.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.moveTo(w * 0.55, h * 0.55); g.lineTo(w, h * (0.42 + i * 0.07)); g.lineTo(w, h * (0.49 + i * 0.07)); g.closePath(); g.fill(); }); g.fillStyle = "rgba(255,243,214,.9)"; g.fillRect(0, h * 0.5, w * 0.4, h * 0.05); g.fillStyle = "#fff3d6"; g.beginPath(); g.moveTo(w * 0.5, h * 0.12); g.lineTo(w * 0.82, h * 0.82); g.lineTo(w * 0.18, h * 0.82); g.closePath(); g.globalAlpha = 0.95; g.fill(); g.globalAlpha = 1; g.lineWidth = 8; g.strokeStyle = "#06101c"; g.stroke(); }), s, s);
  const bag = (s, label = "₹") => plane(cvs(s, s, (g, w, h) => { g.lineWidth = 6; g.strokeStyle = "#06101c"; g.fillStyle = "#ffc933"; g.beginPath(); g.moveTo(w * 0.35, h * 0.28); g.quadraticCurveTo(w * 0.05, h * 0.55, w * 0.15, h * 0.85); g.quadraticCurveTo(w * 0.5, h * 0.98, w * 0.85, h * 0.85); g.quadraticCurveTo(w * 0.95, h * 0.55, w * 0.65, h * 0.28); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#ff9a3c"; g.fillRect(w * 0.33, h * 0.18, w * 0.34, h * 0.1); g.strokeRect(w * 0.33, h * 0.18, w * 0.34, h * 0.1); g.fillStyle = "#06101c"; g.font = `700 ${h * (label.length > 2 ? 0.2 : 0.32)}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(label, w / 2, h * 0.62); }), s, s);
  const papers = (s) => plane(cvs(s, s, (g, w, h) => { for (let i = 4; i >= 0; i--) { const o = i * 14; g.fillStyle = i ? "#e8dcc0" : "#fff3d6"; g.save(); g.translate(w * 0.5 + o * 0.6, h * 0.5 - o); g.rotate(-0.06 + i * 0.03); rr(g, -w * 0.32, -h * 0.36, w * 0.64, h * 0.72, 12); g.fill(); g.lineWidth = 5; g.strokeStyle = "#06101c"; g.stroke(); if (!i) { g.fillStyle = "#5b8cff"; g.fillRect(-w * 0.24, -h * 0.28, w * 0.48, h * 0.08); g.fillStyle = "#93a0be"; for (let k = 0; k < 4; k++) g.fillRect(-w * 0.24, -h * 0.1 + k * h * 0.1, k % 2 ? w * 0.3 : w * 0.48, h * 0.04); g.fillStyle = "#ff4d6d"; g.beginPath(); g.arc(w * 0.16, h * 0.24, w * 0.07, 0, TAU); g.fill(); } g.restore(); } }), s, s);
  const qcard = (s, ch, col) => card(s, s * 1.3, ch, { fill: "#fff3d6", edge: 0x06101c, lw: 7, r: 22, font: "Anton, Poppins", weight: 400, size: s * 0.7, color: col, dy: 6 });
  const counter = (w, h, size, color, pre = "₹", post = "") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 10; g.strokeStyle = "#06101c"; g.strokeText(pre + fmtIN(v) + post, W / 2, H / 2); g.fillStyle = hex(color); g.fillText(pre + fmtIN(v) + post, W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  const pie = (s) => dyn(s, s, (g, w, h, k) => { const parts = [[0.75, "#5b8cff"], [0.15, "#ff9a3c"], [0.10, "#ffc933"]]; let a0 = -Math.PI / 2; const tot = k / 100; parts.forEach(([f, c], i) => { const a1 = a0 + f * TAU * tot; g.fillStyle = c; g.beginPath(); g.moveTo(w / 2, h / 2); const off = i === 2 ? 22 : 0; const mid = (a0 + a1) / 2; g.arc(w / 2 + Math.cos(mid) * off, h / 2 + Math.sin(mid) * off, w * 0.42, a0, a1); g.lineTo(w / 2 + Math.cos(mid) * off, h / 2 + Math.sin(mid) * off); g.fill(); g.lineWidth = 5; g.strokeStyle = "#06101c"; g.stroke(); a0 = a1; }); });
  const meter = (s) => dyn(s, s * 0.62, (g, w, h, a) => { g.lineWidth = 34; const cx = w / 2, cy = h * 0.92, r = w * 0.4; [["#ff4d6d", Math.PI, Math.PI * 1.33], ["#ffc933", Math.PI * 1.33, Math.PI * 1.67], ["#2ee6c0", Math.PI * 1.67, Math.PI * 2]].forEach(([c, x, y]) => { g.strokeStyle = c; g.beginPath(); g.arc(cx, cy, r, x, y); g.stroke(); }); const ang = Math.PI * 1.5 + a / 100; g.strokeStyle = "#fff3d6"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(ang) * r * 0.85, cy + Math.sin(ang) * r * 0.85); g.stroke(); g.fillStyle = "#fff3d6"; g.beginPath(); g.arc(cx, cy, 22, 0, TAU); g.fill(); });
  const btn = (label, col, tc = 0x06101c, w = 380, h = 130) => plane(cvs(w, h + 14, (g, W, H) => { g.fillStyle = "#06101c"; rr(g, 6, 16, W - 12, H - 20, 30); g.fill(); g.fillStyle = hex(col); rr(g, 6, 4, W - 12, H - 22, 30); g.fill(); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.stroke(); g.font = `400 ${h * 0.42}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(label, W / 2, (H - 18) / 2 + 6); }), w, h + 14);
  // title in Anton with dark outline (toon look)
  const ttl = (s, size, color = CREAM, w = 1040) => plane(cvs(w, Math.ceil(size * 1.5), (g, W, H) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = size * 0.14; g.strokeStyle = "#06101c"; g.strokeText(s, W / 2, H / 2 + size * 0.04); g.fillStyle = hex(color); g.fillText(s, W / 2, H / 2 + size * 0.04); }), w, Math.ceil(size * 1.5));
  const tag = (label, col, size = 34, tc = 0x06101c) => { const w = Math.ceil(size * label.length * 0.62 + 80), h = Math.ceil(size * 2.1); return plane(cvs(w, h, (g, W, H) => { g.fillStyle = hex(col); rr(g, 4, 4, W - 8, H - 8, H / 2); g.fill(); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.stroke(); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(label, W / 2, H / 2 + 2); }), w, h); };

  // ---------- style layer: midcentury toon backdrop + microgame timer/level ----------
  const styleMid = (S, L, cover) => { const A = S.add;
    // big slow starburst halo behind content
    const halo = burst(560, 0x10233a, 18); A(halo, 0, 290, -0.1, "fade", 0.01, { z: -30, live: (o, lt) => { o.rotation.z = lt * 0.05; } });
    // boomerangs + twinkles drifting
    const bl = [[-380, 760, C.org, 170, 0.4], [360, -180, C.teal, 200, -0.5], [-400, -330, C.ylw, 150, 0.9], [420, 640, C.red, 140, -0.2]];
    bl.forEach(([x, y, c, s, r], i) => { const b = boomer(s, c); b.material.opacity = 0.22; A(b, x, y, -0.1, "fade", 0.01, { z: -25, live: (o, lt) => { o.rotation.z = r + 0.15 * Math.sin(lt * 0.6 + i); o.position.y = y + 12 * Math.sin(lt * 0.8 + i * 2); } }); });
    for (let i = 0; i < 9; i++) { const tw = twinkle(30 + rnd() * 30, [C.ylw, CREAM, C.teal][i % 3]); const x = rnd() * 960 - 480, y = rnd() * 1250 - 380, ph = rnd() * 6; A(tw, x, y, -0.1, "fade", 0.01, { z: -24, live: (o, lt) => { const k = 0.5 + 0.5 * Math.sin(lt * 2.2 + ph); o.scale.setScalar(0.4 + 0.8 * k); o.material.opacity = 0.25 + 0.6 * k; } }); }
    // dotted atomic grid bottom
    A(plane(cvs(1080, 400, (g, w, h) => { g.fillStyle = "rgba(255,243,214,.07)"; for (let y = 10; y < h; y += 36) for (let x = 10 + (y / 36 % 2) * 18; x < w; x += 36) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } }), 1080, 400), 0, -560, -0.1, "fade", 0.01, { z: -26 });
    if (!cover) {
      A(rect(900, 26, C.gry), 0, 700, -0.1, "fade", 0.01, { z: 4 });
      const fill = rect(1, 26, C.teal);
      A(fill, -450, 700, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const d = Math.max(0.5, L[i][1] - L[i][0]); const p = clamp((lt - L[i][0]) / d); const len = Math.max(1, 900 * (1 - p)); o.scale.x = len; o.position.x = -450 + len / 2; o.material.color.setHex(p > 0.75 ? C.red : p > 0.5 ? C.org : C.teal); } });
      const lv = dyn(420, 80, (g, w, h, n) => { g.font = "700 38px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#ffc933"; g.fillText("LEVEL " + n + "/" + L.length, 6, h / 2); });
      A(lv, -240, 650, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; o.userData.set(i, i + 1); } });
      // gentle push-in per line (camera zoom)
      const cam = rect(1, 1, 0x000000, 0); A(cam, 0, -2000, -0.1, "fade", 0.01, { live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const p = clamp((lt - L[i][0]) / Math.max(0.5, L[i][1] - L[i][0])); S.camera.zoom = 1 + 0.035 * eo(p); S.camera.updateProjectionMatrix(); } });
      // boomerang wipe on every line change (whoosh SFX is tied to this)
      for (let i = 1; i < L.length; i++) { const wpe = plane(cvs(1100, 120, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(255,154,60,0)"); gr.addColorStop(0.5, "rgba(255,201,51,.85)"); gr.addColorStop(1, "rgba(46,230,192,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, h * 0.7); g.quadraticCurveTo(w / 2, -h * 0.4, w, h * 0.7); g.quadraticCurveTo(w / 2, h * 0.2, 0, h * 0.7); g.fill(); }), 1100, 120); const t0 = L[i][0] - 0.12;
        A(wpe, 0, 180, t0, "fade", 0.01, { z: 8, live: (o, lt) => { const q = (lt - t0) / 0.42; o.visible = q >= 0 && q <= 1; o.position.x = -1100 + 2200 * eo(q); o.position.y = 180 + 120 * Math.sin(q * Math.PI); o.rotation.z = -0.25; } }); }
    }
  };

  SC.main = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMid(S, L);
    // 0 HOOK / STAKES: OYO IPO opens 11 Dec
    let [s0, o0] = seg(0);
    A(ttl("OYO KA", 120, CREAM), 0, 400, -0.25, "pop", 0.35, { out: o0 });
    A(signBoard(760, 260, "IPO!", C.red), 30, 200, -0.2, "pop", 0.4, { out: o0, live: wob });
    A(bulbs(760, 260), 30, 200, -0.1, "fade", 0.1, { out: o0, z: 2, live: (o, lt) => { blink(o, lt); o.rotation.z = 0.06 * Math.sin(lt * 5); } });
    A(motel(330), -250, -150, 1.0, "rise", 0.45, { out: o0 });
    A(calendar(240, "DEC", "11", "#ff4d6d", "OPEN"), 230, -130, 1.7, "pop", 0.45, { out: o0 });
    A(tag("KHULEGA!", C.ylw, 40), 230, -330, 2.3, "pop", 0.35, { out: o0 });
    // 1 BIG QUESTION + open loop
    let [s1, o1] = seg(1);
    A(ttl("APPLY SE PEHLE", 100, CREAM), 0, 400, s1, "pop", 0.35, { out: o1 });
    A(investor(260), -300, 60, s1 + 0.3, "slide", 0.45, { out: o1, fromX: -500 });
    A(ttl("YE NUMBERS", 90, C.ylw, 700), 140, 230, s1 + 0.7, "pop", 0.35, { out: o1 });
    [[-10, C.teal], [150, C.ylw], [310, C.org]].forEach(([x, c], k) => A(qcard(140, "?", c), x, 40, s1 + 1.1 + k * 0.25, "pop", 0.35, { out: o1 }));
    A(qcard(170, "!", C.red), 150, -160, s1 + 2.6, "pop", 0.45, { out: o1, live: (o, lt) => { o.rotation.z = 0.09 * Math.sin(lt * 14); } });
    A(tag("EK NUMBER SHOCKING HAI", C.red, 34, 0xffffff), 0, -340, s1 + 3.0, "pop", 0.35, { out: o1 });
    // 2 stakes: third attempt (microgame "level 3")
    let [s2, o2] = seg(2);
    A(ttl("IPO ATTEMPT", 100, CREAM), 0, 400, s2, "pop", 0.35, { out: o2 });
    A(burst(230, C.ylw, 16, "#3", 0.62), 0, 170, s2 + 0.3, "pop", 0.45, { out: o2, live: (o, lt) => { o.rotation.z = 0.08 * Math.sin(lt * 3); } });
    A(qcard(150, "#1", C.dim), -300, -170, s2 + 1.4, "pop", 0.35, { out: o2 });
    A(crossI(C.red, 110), -250, -240, s2 + 1.7, "pop", 0.3, { out: o2, z: 2 });
    A(qcard(150, "#2", C.dim), 300, -170, s2 + 2.0, "pop", 0.35, { out: o2 });
    A(crossI(C.red, 110), 350, -240, s2 + 2.3, "pop", 0.3, { out: o2, z: 2 });
    A(tag("DO BAAR PLAN WAPAS", C.gry, 32, 0xffffff), 0, -370, s2 + 2.6, "pop", 0.35, { out: o2 });
    // 3 new name PRISM
    let [s3, o3] = seg(3);
    A(ttl("IS BAAR NAAM", 90, CREAM), 0, 400, s3, "pop", 0.35, { out: o3 });
    A(prismI(300), 0, 180, s3 + 0.2, "pop", 0.45, { out: o3 });
    A(ttl("PRISM", 200, C.ylw), 0, -60, s3 + 0.55, "pop", 0.4, { out: o3, live: pulse });
    A(tag("OYO KI PARENT COMPANY", C.teal, 34), 0, -260, s3 + 1.1, "pop", 0.35, { out: o3 });
    A(txa("(Oravel Stays Ltd)", 34, C.dim, { w: 600 }), 0, -370, s3 + 1.4, "fade", 0.3, { out: o3 });
    // 4 issue size
    let [s4, o4] = seg(4);
    A(ttl("ISSUE SIZE", 100, CREAM), 0, 400, s4, "pop", 0.35, { out: o4 });
    A(counter(1000, 260, 190, C.ylw, "₹"), 0, 200, s4 + 0.6, "pop", 0.35, { out: o4, live: count(s4 + 0.7, 1.6, 3350) });
    A(ttl("CRORE", 110, C.org, 600), 0, 30, s4 + 1.2, "pop", 0.35, { out: o4 });
    [[-330, -230], [-160, -290], [330, -230], [160, -290]].forEach(([x, y], k) => A(coinI(110), x, y, s4 + 1.4 + k * 0.15, "rise", 0.35, { out: o4, live: (o, lt) => { o.rotation.z = 0.3 * Math.sin(lt * 4 + k); } }));
    A(tag("100% FRESH ISSUE", C.teal, 40), 0, -200, s4 + 2.6, "pop", 0.35, { out: o4 });
    // 5 head fake: biggest part goes to old debt
    let [s5, o5] = seg(5);
    A(ttl("SABSE BADA HISSA?", 90, CREAM), 0, 400, s5, "pop", 0.35, { out: o5 });
    A(bag(260, "₹"), -270, 150, s5 + 0.3, "pop", 0.4, { out: o5 });
    A(arrow(200, C.ylw, 18), 20, 150, s5 + 0.8, "slide", 0.35, { out: o5, fromX: -150 });
    A(bag(220, "KARZ"), 290, 150, s5 + 1.2, "pop", 0.4, { out: o5, live: wob });
    A(burst(190, C.red, 14, "KARZ\nCHUKANA", 0.3, "#ffffff"), 0, -180, s5 + 1.8, "pop", 0.4, { out: o5, live: pulse });
    // 6 price band
    let [s6, o6] = seg(6);
    A(ttl("PRICE BAND", 100, CREAM), 0, 400, s6, "pop", 0.35, { out: o6 });
    A(ttl("₹12 – ₹13", 210, C.ylw), 0, 200, s6 + 0.4, "pop", 0.4, { out: o6 });
    A(tag("PER SHARE", C.gry, 34, 0xffffff), 0, 40, s6 + 1.0, "pop", 0.35, { out: o6 });
    A(burst(200, C.teal, 16, "10 SAAL KA\nSABSE SASTA", 0.24), -170, -230, s6 + 1.7, "pop", 0.45, { out: o6, live: (o, lt) => { o.rotation.z = -0.1 + 0.05 * Math.sin(lt * 3); } });
    A(tag("MAINBOARD IPO", C.org, 32), 230, -250, s6 + 2.5, "pop", 0.35, { out: o6 });
    // 7 minimum one lot = 1,153 shares
    let [s7, o7] = seg(7);
    A(ttl("MINIMUM 1 LOT", 100, CREAM), 0, 400, s7, "pop", 0.35, { out: o7 });
    A(papers(320), -250, 100, s7 + 0.3, "pop", 0.45, { out: o7 });
    A(counter(560, 220, 150, C.ylw, ""), 200, 160, s7 + 0.7, "pop", 0.35, { out: o7, live: count(s7 + 0.8, 1.2, 1153) });
    A(ttl("SHARES", 90, C.teal, 500), 200, 20, s7 + 1.3, "pop", 0.35, { out: o7 });
    A(tag("1 LOT = 1,153 SHARES", C.ylw, 36), 0, -230, s7 + 1.9, "pop", 0.35, { out: o7 });
    // 8 ≈ 15,000 → exact 14,989
    let [s8, o8] = seg(8);
    A(ttl("KITNA PAISA?", 100, CREAM), 0, 400, s8, "pop", 0.35, { out: o8 });
    A(ttl("≈ ₹15,000", 150, C.dim, 900), 0, 210, s8 + 0.3, "pop", 0.4, { out: o8 });
    A(rect(620, 14, C.red), 0, 210, s8 + 2.0, "grow", 0.2, { out: o8, z: 3, live: (o) => { o.rotation.z = -0.12; } });
    A(ttl("₹14,989", 190, C.ylw), 0, -10, s8 + 2.2, "pop", 0.4, { out: o8, live: pulse });
    A(tag("EXACT · UPPER BAND PAR", C.teal, 34), 0, -200, s8 + 2.7, "pop", 0.35, { out: o8 });
    // 9 retail quota only 10%
    let [s9, o9] = seg(9);
    A(ttl("LEKIN DHYAAN DO", 96, CREAM), 0, 400, s9, "pop", 0.35, { out: o9 });
    A(pie(400), -200, 110, s9 + 0.3, "pop", 0.4, { out: o9, live: count(s9 + 0.4, 1.0, 100) });
    A(tag("QIB 75%", C.blue, 30, 0xffffff), 260, 230, s9 + 0.7, "slide", 0.35, { out: o9, fromX: 300 });
    A(tag("NII 15%", C.org, 30), 260, 130, s9 + 0.9, "slide", 0.35, { out: o9, fromX: 300 });
    A(tag("RETAIL 10%", C.ylw, 30), 260, 30, s9 + 1.1, "slide", 0.35, { out: o9, fromX: 300 });
    A(ttl("SIRF 10%", 160, C.red), 0, -230, s9 + 1.6, "pop", 0.4, { out: o9, live: pulse });
    // 10 dates: open / close
    let [s10, o10] = seg(10);
    A(ttl("DATES", 110, CREAM), 0, 400, s10, "pop", 0.35, { out: o10 });
    A(calendar(220, "DEC", "11", "#2ee6c0", "OPEN"), -150, 150, s10 + 0.3, "pop", 0.4, { out: o10 });
    A(calendar(220, "DEC", "15", "#5b8cff", "CLOSE"), 150, 150, s10 + 0.9, "pop", 0.4, { out: o10 });
    A(tag("APPLY WINDOW", C.teal, 36), 0, -110, s10 + 1.3, "pop", 0.35, { out: o10 });
    // 11 allotment / listing
    let [s11, o11] = seg(11);
    A(ttl("PHIR...", 110, CREAM), 0, 400, s11, "pop", 0.35, { out: o11 });
    A(calendar(220, "DEC", "16", "#ffc933", "ALLOTMENT"), -150, 150, s11 + 0.3, "pop", 0.4, { out: o11 });
    A(calendar(220, "DEC", "18", "#ff4d6d", "LISTING*"), 150, 150, s11 + 1.4, "pop", 0.4, { out: o11 });
    A(txa("*expected · NSE + BSE", 34, C.dim, { w: 700 }), 0, -110, s11 + 2.0, "fade", 0.3, { out: o11 });
    // 12 re-hook payoff: shocking number, 2019 = $10 bn
    let [s12, o12] = seg(12);
    A(ttl("AB WO SHOCKING NUMBER", 80, C.red), 0, 400, s12, "pop", 0.35, { out: o12 });
    A(rect(840, 6, C.dim), 0, -330, s12 + 0.2, "fade", 0.2, { out: o12 });
    A(rect(220, 560, CREAM), -200, -50, s12 + 1.4, "grow", 0.9, { out: o12, h: 560 });
    A(ttl("$10 BN", 90, C.ylw, 500), -200, 290, s12 + 2.1, "pop", 0.35, { out: o12 });
    A(ttl("2019", 60, C.dim, 300), -200, -380, s12 + 1.4, "fade", 0.3, { out: o12 });
    A(qcard(150, "?", C.red), 200, -180, s12 + 3.0, "pop", 0.35, { out: o12, live: pulse });
    // 13 today ~$2.5 bn, -75%
    let [s13, o13] = seg(13);
    A(ttl("AUR AAJ?", 100, CREAM), 0, 400, s13, "pop", 0.35, { out: o13 });
    A(rect(840, 6, C.dim), 0, -330, s13, "fade", 0.01, { out: o13 });
    A(rect(220, 560, CREAM, 0.35), -200, -50, s13, "fade", 0.01, { out: o13 });
    A(ttl("$10 BN", 70, C.dim, 500), -200, 260, s13, "fade", 0.01, { out: o13 });
    A(rect(220, 140, C.red), 200, -260, s13 + 0.5, "grow", 0.6, { out: o13, h: 140 });
    A(ttl("~$2.5 BN", 80, C.red, 500), 200, -110, s13 + 1.1, "pop", 0.35, { out: o13 });
    A(ttl("2026 IPO", 50, C.dim, 300), 200, -380, s13 + 0.5, "fade", 0.3, { out: o13 });
    A(burst(170, C.ylw, 16, "–75%", 0.42), 180, 170, s13 + 3.4, "pop", 0.45, { out: o13, live: (o, lt) => { o.rotation.z = 0.12 * Math.sin(lt * 4); } });
    // 14 grey market silent
    let [s14, o14] = seg(14);
    A(ttl("GREY MARKET?", 100, CREAM), 0, 400, s14, "pop", 0.35, { out: o14 });
    A(meter(520), 0, 150, s14 + 0.3, "pop", 0.4, { out: o14, live: (o, lt) => { const v = Math.round(25 * Math.sin(lt * 7) * Math.exp(-(lt - s14) * 0.4)); o.userData.set(v, v); } });
    A(tag("GMP METER", C.ylw, 30), 0, -10, s14 + 0.6, "pop", 0.3, { out: o14 });
    A(tag("KOI PAKKA SIGNAL NAHI", C.gry, 34, 0xffffff), 0, -120, s14 + 1.2, "pop", 0.35, { out: o14 });
    A(txa("GMP unofficial hota hai", 34, C.dim, { w: 700 }), 0, -230, s14 + 1.8, "fade", 0.3, { out: o14 });
    // 15 CTA: would you put in 15k?
    let [s15, o15] = seg(15);
    A(ttl("₹15,000 LAGAOGE?", 100, C.ylw), 0, 400, s15, "pop", 0.35, { out: o15 });
    A(investor(250, "think"), -330, 90, s15 + 0.2, "slide", 0.4, { out: o15, fromX: -400 });
    A(btn("APPLY", C.teal), 130, 170, s15 + 0.8, "pop", 0.35, { out: o15 });
    A(btn("SKIP", C.red, 0xffffff), 130, 0, s15 + 1.2, "pop", 0.35, { out: o15 });
    A(tag("COMMENT MEIN LIKHO ↓", C.ylw, 38), 0, -230, s15 + 1.9, "pop", 0.35, { out: o15, live: pulse });
    // 16 follow
    let [s16] = seg(16);
    A(ttl("AISE IPO UPDATES", 90, CREAM), 0, 400, s16, "pop", 0.35);
    A(burst(240, GRN, 18, "FOLLOW", 0.34), 0, 150, s16 + 0.5, "pop", 0.45, { live: (o, lt) => { o.rotation.z = lt * 0.4; } });
    A(ttl("TRADERS STATION", 110, GRN), 0, -150, s16 + 1.2, "pop", 0.4);
    A(tag("@traders_station____", C.ylw, 34), 0, -300, s16 + 1.7, "pop", 0.35);
    return S; };

  SC.cover = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMid(S, L, true);
    A(ttl("OYO IPO", 170, CREAM), 0, 380, 0, "fade", 0.01);
    A(signBoard(700, 230, "₹14,989", C.red), 30, 160, 0, "fade", 0.01);
    A(bulbs(700, 230), 30, 160, 0, "fade", 0.01, { z: 2, live: (o) => o.userData.set(1, 1) });
    A(ttl("APPLY KAROGE?", 110, C.ylw), 0, -50, 0, "fade", 0.01);
    A(burst(150, C.red, 14, "–75%\nVALUE", 0.3, "#ffffff"), -300, -260, 0, "fade", 0.01);
    A(tag("OPENS 11 DEC", C.teal, 40), 130, -250, 0, "fade", 0.01);
    return S; };
  return SC;
}
