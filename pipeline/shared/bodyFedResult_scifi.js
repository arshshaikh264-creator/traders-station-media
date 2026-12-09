  // 10 Dec 2026 reel: Fed hikes to 4.00-4.25% (12-0), 2 more hikes projected for 2027. Style: scifi-toon + microgame accent. No frames/borders.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const shake = (o, lt) => { o.rotation.z = 0.06 * Math.sin(lt * 16); };
  const GRN = 0x39e75f;
  const ttl = (s, size, color = C.wht, w = 1040, glow = null) => plane(cvs(w, Math.ceil(size * 1.5), (g, W, H) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; if (glow) { g.shadowColor = hex(glow); g.shadowBlur = 34; } g.fillStyle = hex(color); g.fillText(s, W / 2, H / 2 + size * 0.04); }), w, Math.ceil(size * 1.5));
  const tag = (label, col, size = 32, tc = 0x06101c) => { const w = Math.ceil(size * label.length * 0.62 + 80), h = Math.ceil(size * 2.0); return plane(cvs(w, h, (g, W, H) => { g.fillStyle = hex(col); rr(g, 3, 3, W - 6, H - 6, 14); g.fill(); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(label, W / 2, H / 2 + 2); }), w, h); };
  const counter = (w, h, size, color, pre = "", post = "") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(color); g.shadowBlur = 30; g.fillStyle = hex(color); g.fillText(pre + fmtIN(v) + post, W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  const bigArrow = (up, col, s = 220) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = hex(col); g.shadowColor = hex(col); g.shadowBlur = 24; g.beginPath(); if (up) { g.moveTo(w / 2, h * 0.1); g.lineTo(w * 0.88, h * 0.5); g.lineTo(w * 0.62, h * 0.5); g.lineTo(w * 0.62, h * 0.9); g.lineTo(w * 0.38, h * 0.9); g.lineTo(w * 0.38, h * 0.5); g.lineTo(w * 0.12, h * 0.5); } else { g.moveTo(w / 2, h * 0.9); g.lineTo(w * 0.88, h * 0.5); g.lineTo(w * 0.62, h * 0.5); g.lineTo(w * 0.62, h * 0.1); g.lineTo(w * 0.38, h * 0.1); g.lineTo(w * 0.38, h * 0.5); g.lineTo(w * 0.12, h * 0.5); } g.closePath(); g.fill(); }), s, s);
  const radar = (s) => plane(cvs(s, s, (g, w, h) => { g.strokeStyle = "rgba(46,230,192,.5)"; g.lineWidth = 3; for (let r = 1; r <= 4; r++) { g.beginPath(); g.arc(w / 2, h / 2, (w * 0.46 * r) / 4, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(w / 2, 10); g.lineTo(w / 2, h - 10); g.moveTo(10, h / 2); g.lineTo(w - 10, h / 2); g.stroke(); }), s, s);
  const sweep = (s) => plane(cvs(s, s, (g, w, h) => { const gr = g.createConicGradient(0, w / 2, h / 2); gr.addColorStop(0, "rgba(46,230,192,.55)"); gr.addColorStop(0.12, "rgba(46,230,192,0)"); gr.addColorStop(1, "rgba(46,230,192,0)"); g.fillStyle = gr; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, TAU); g.fill(); }), s, s);
  const moon = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.shadowColor = "#ffc933"; g.shadowBlur = 30; g.beginPath(); g.arc(w / 2, h / 2, w * 0.36, 0, TAU); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(w * 0.64, h * 0.4, w * 0.32, 0, TAU); g.fill(); }), s, s);
  const govt = (s) => plane(cvs(s, s * 0.8, (g, w, h) => { g.fillStyle = "#e8eefc"; g.beginPath(); g.moveTo(w * 0.08, h * 0.3); g.lineTo(w * 0.5, h * 0.05); g.lineTo(w * 0.92, h * 0.3); g.closePath(); g.fill(); g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.07); for (let i = 0; i < 6; i++) g.fillRect(w * (0.13 + i * 0.135), h * 0.42, w * 0.06, h * 0.38); g.fillRect(w * 0.05, h * 0.82, w * 0.9, h * 0.1); }), s, s * 0.8);
  const coinI = (s, sym = "₹") => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(sym, w / 2, h / 2 + 4); }), s, s);
  const sipChart = (s, up = true) => plane(cvs(s, s * 0.7, (g, w, h) => { g.fillStyle = "rgba(20,30,52,.9)"; rr(g, 4, 4, w - 8, h - 8, 18); g.fill(); g.strokeStyle = "#2ee6c0"; g.lineWidth = 8; g.lineJoin = "round"; g.beginPath(); const pts = up ? [0.1, 0.75, 0.3, 0.6, 0.45, 0.68, 0.6, 0.45, 0.75, 0.5, 0.9, 0.22] : [0.1, 0.3, 0.3, 0.45, 0.5, 0.4, 0.7, 0.62, 0.9, 0.75]; for (let i = 0; i < pts.length; i += 2) { const x = w * pts[i], y = h * pts[i + 1]; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }), s, s * 0.7);
  const btn = (label, col, tc = 0x06101c, w = 300, h = 120) => plane(cvs(w, h, (g, W, H) => { g.fillStyle = hex(col); g.shadowColor = hex(col); g.shadowBlur = 24; rr(g, 10, 10, W - 20, H - 20, 26); g.fill(); g.shadowBlur = 0; g.font = `400 ${H * 0.42}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(label, W / 2, H / 2 + 4); }), w, h);
  const bookmark = (s) => plane(cvs(s, s * 1.2, (g, w, h) => { g.fillStyle = "#ff4d6d"; g.shadowColor = "#ff4d6d"; g.shadowBlur = 20; g.beginPath(); g.moveTo(w * 0.2, h * 0.05); g.lineTo(w * 0.8, h * 0.05); g.lineTo(w * 0.8, h * 0.95); g.lineTo(w * 0.5, h * 0.72); g.lineTo(w * 0.2, h * 0.95); g.closePath(); g.fill(); }), s, s * 1.2);
  const flow = () => dyn(860, 360, (g, w, h, k) => { const boxes = [["INDIA", 120, h * 0.72, "#ff9a3c"], ["USA", w - 120, h * 0.28, "#5b8cff"]]; g.setLineDash([12, 12]); g.strokeStyle = "rgba(147,160,190,.5)"; g.lineWidth = 4; g.beginPath(); g.moveTo(120, h * 0.72); g.lineTo(w - 120, h * 0.28); g.stroke(); g.setLineDash([]); for (let i = 0; i < 7; i++) { const q = ((k / 30 + i / 7) % 1); const x = 120 + (w - 240) * q, y = h * 0.72 - (h * 0.44) * q; g.fillStyle = "#39e75f"; g.font = "700 34px Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", x, y); } boxes.forEach(([t, x, y, c]) => { g.fillStyle = c; rr(g, x - 100, y - 42, 200, 84, 18); g.fill(); g.font = "400 40px Anton, Poppins"; g.fillStyle = "#06101c"; g.fillText(t, x, y + 3); }); });
  const yieldChart = () => dyn(860, 420, (g, w, h, k) => { g.strokeStyle = "rgba(147,160,190,.35)"; g.lineWidth = 2; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(40, h * i / 4); g.lineTo(w - 20, h * i / 4); g.stroke(); } const pts = [[0.05, 0.62], [0.2, 0.55], [0.35, 0.5], [0.5, 0.42], [0.58, 0.4], [0.7, 0.52], [0.82, 0.6], [0.95, 0.66]]; const n = Math.max(2, Math.min(pts.length, Math.floor(k / 4) + 2)); g.strokeStyle = "#5b8cff"; g.lineWidth = 8; g.lineJoin = "round"; g.beginPath(); pts.slice(0, n).forEach(([x, y], i) => { i ? g.lineTo(w * x, h * y) : g.moveTo(w * x, h * y); }); g.stroke(); g.strokeStyle = "#ffc933"; g.lineWidth = 4; g.setLineDash([10, 10]); g.beginPath(); g.moveTo(w * 0.58, 20); g.lineTo(w * 0.58, h - 10); g.stroke(); g.setLineDash([]); g.fillStyle = "#ffc933"; g.font = "700 28px Poppins"; g.textAlign = "center"; g.fillText("HIKE", w * 0.58, 16 + 12); g.fillStyle = "#93a0be"; g.font = "500 24px Poppins"; g.textAlign = "left"; g.fillText("US 10Y yield (illustrative)", 44, h - 14); });
  const dotsVote = () => dyn(720, 120, (g, w, h, n) => { for (let i = 0; i < 12; i++) { g.fillStyle = i < n ? "#2ee6c0" : "#2a3550"; if (i < n) { g.shadowColor = "#2ee6c0"; g.shadowBlur = 12; } else g.shadowBlur = 0; g.beginPath(); g.arc(40 + i * 58, h / 2, 22, 0, TAU); g.fill(); } });
  const pathChart = () => dyn(860, 380, (g, w, h, k) => { const steps = [[0, 3.875], [1, 4.125], [2, 4.375], [3, 4.625]]; const yv = (r) => h - 40 - (r - 3.6) / 1.2 * (h - 80); g.strokeStyle = "rgba(147,160,190,.35)"; g.lineWidth = 2; g.beginPath(); g.moveTo(30, h - 40); g.lineTo(w - 20, h - 40); g.stroke(); const n = Math.min(4, Math.floor(k / 6) + 1); for (let i = 0; i < n; i++) { const [x, r] = steps[i]; const X = 60 + x * 230; g.fillStyle = i < 2 ? (i === 1 ? "#2ee6c0" : "#5b8cff") : "rgba(255,201,51,.85)"; g.shadowColor = g.fillStyle; g.shadowBlur = 14; rr(g, X, yv(r), 170, h - 40 - yv(r), 10); g.fill(); g.shadowBlur = 0; g.fillStyle = "#e8eefc"; g.font = "700 26px Poppins"; g.textAlign = "center"; g.fillText(["OCT", "DEC '26", "2027?", "2027?"][i], X + 85, h - 10); } });

  // ---------- style: scifi-toon (no frame) + microgame file tabs/timer ----------
  const styleFed = (S, L, cover) => { const A = S.add;
    A(plane(cvs(1080, 900, (g, w, h) => { const vx = w / 2; g.strokeStyle = "rgba(46,230,192,.28)"; g.lineWidth = 2; for (let i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(vx, 0); g.lineTo(vx + i * 160, h); g.stroke(); } for (let k = 1; k < 12; k++) { const y = h * Math.pow(k / 12, 2); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(7,13,24,1)"); gr.addColorStop(0.5, "rgba(7,13,24,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 1080, 900), 0, -330, -0.1, "fade", 0.01, { z: -20 });
    A(circle(430, C.blue, 0.18, 4), 0, 330, -0.1, "fade", 0.01, { z: -15, live: (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 1.5)) });
    A(plane(cvs(900, 900, (g, w, h) => { g.strokeStyle = "rgba(255,201,51,.3)"; g.lineWidth = 5; g.setLineDash([30, 40]); g.beginPath(); g.arc(w / 2, h / 2, 430, 0, TAU); g.stroke(); }), 900, 900), 0, 330, -0.1, "fade", 0.01, { z: -14, live: (o, lt) => { o.rotation.z = -lt * 0.25; } });
    if (!cover) {
      A(rect(1080, 5, C.teal, 0.22), 0, 0, -0.1, "fade", 0.01, { z: 4, live: (o, lt) => { o.position.y = 840 - ((lt * 220) % 1150); } });
      A(rect(900, 22, C.gry), 0, 705, -0.1, "fade", 0.01, { z: 4 });
      const fill = rect(1, 22, C.teal);
      A(fill, -450, 705, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const p = clamp((lt - L[i][0]) / Math.max(0.5, L[i][1] - L[i][0])); const len = Math.max(1, 900 * (1 - p)); o.scale.x = len; o.position.x = -450 + len / 2; o.material.color.setHex(p > 0.75 ? C.red : p > 0.5 ? C.org : C.teal); } });
      // file tabs (microgame levels): GOLD from line 8, MARKET from 12, NEXT from 15
      const tabs = dyn(900, 70, (g, w, h, st) => { const names = ["FILE 01 · GOLD", "FILE 02 · MARKET", "FILE 03 · NEXT"]; const cols = ["#ffc933", "#2ee6c0", "#ff4d6d"]; names.forEach((n, i) => { const on = st > i; const x = i * 300 + 6; g.fillStyle = on ? cols[i] : "rgba(42,53,80,.75)"; rr(g, x, 6, 288, h - 12, 12); g.fill(); g.font = "700 24px Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = on ? "#06101c" : "#93a0be"; g.fillText((on ? "" : "🔒 ").replace("🔒 ", "") + n, x + 144, h / 2 + 1); }); });
      A(tabs, 0, 645, -0.1, "fade", 0.01, { z: 5, live: (o, lt) => { const st = lt >= L[15][0] ? 3 : lt >= L[12][0] ? 2 : lt >= L[8][0] ? 1 : 0; o.userData.set(st, st); } });
      const cam = rect(1, 1, 0x000000, 0); A(cam, 0, -2000, -0.1, "fade", 0.01, { live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const p = clamp((lt - L[i][0]) / Math.max(0.5, L[i][1] - L[i][0])); S.camera.zoom = 1 + 0.03 * eo(p); S.camera.updateProjectionMatrix(); } });
      for (let i = 1; i < L.length; i++) { const wpe = plane(cvs(1080, 90, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(46,230,192,0)"); gr.addColorStop(0.5, "rgba(46,230,192,.7)"); gr.addColorStop(1, "rgba(91,140,255,0)"); g.fillStyle = gr; g.fillRect(0, 30, w, 30); }), 1080, 90); const t0 = L[i][0] - 0.1;
        A(wpe, 0, 0, t0, "fade", 0.01, { z: 8, live: (o, lt) => { const q = (lt - t0) / 0.35; o.visible = q >= 0 && q <= 1; o.position.y = 880 - 1250 * eo(q); } }); }
    }
  };

  SC.main = (s) => { const S = stage(C.blue); const A = (o, x, y, ...r) => S.add(o, x, y + 120, ...r); styleFed(S, L);
    // 0 STAKES: midnight decision
    let [s0, o0] = seg(0);
    A(ttl("10 DEC · RAAT 12:30", 92, C.wht), 0, 390, -0.25, "pop", 0.3, { out: o0 });
    A(moon(220), -240, 170, -0.15, "pop", 0.3, { out: o0 });
    A(ttl("FAISLA AA GAYA!", 110, C.ylw, 1040, C.ylw), 60, 10, 0.6, "pop", 0.35, { out: o0, live: pulse });
    A(tag("AMERICA · FED", C.red, 36, 0xffffff), 0, -200, 1.4, "pop", 0.3, { out: o0 });
    // 1 impact: gold, SIP, rupee (radar)
    let [s1, o1] = seg(1);
    A(radar(560), 0, 90, s1, "fade", 0.3, { out: o1 }); A(sweep(560), 0, 90, s1, "fade", 0.3, { out: o1, z: 1, live: (o, lt) => { o.rotation.z = -lt * 4; } });
    A(ttl("ASAR KISPE?", 90, C.wht), 0, 410, s1, "pop", 0.3, { out: o1 });
    [["GOLD", -280, 0.4], ["SIP", 0, 1.0], ["RUPAYA", 280, 1.6]].forEach(([t, x, d], k) => { A(k === 0 ? coinI(130, "Au") : k === 1 ? sipChart(170) : coinI(130), x, 120, s1 + d, "pop", 0.3, { out: o1, z: 2 }); A(tag(t, [C.ylw, C.teal, C.org][k], 30), x, -20, s1 + d + 0.2, "pop", 0.3, { out: o1, z: 2 }); });
    // 2 BIG QUESTION -> answer: hike
    let [s2, o2] = seg(2);
    A(ttl("RATE CUT?", 150, C.wht), 0, 330, s2, "pop", 0.3, { out: o2 });
    A(stamp("NAHI", C.red, 110, -0.1), 0, 140, s2 + 0.9, "pop", 0.3, { out: o2 });
    A(bigArrow(true, C.red, 200), -230, -140, s2 + 1.7, "pop", 0.3, { out: o2 });
    A(ttl("RATE HIKE!", 110, C.red, 700, C.red), 120, -140, s2 + 1.8, "pop", 0.35, { out: o2, live: shake });
    // 3 Fed = America's RBI
    let [s3, o3] = seg(3);
    A(ttl("US FEDERAL RESERVE", 90, C.wht), 0, 400, s3, "pop", 0.3, { out: o3 });
    A(govt(380), 0, 140, s3 + 0.3, "rise", 0.4, { out: o3 });
    A(tag("= AMERICA KA RBI", C.teal, 44), 0, -110, s3 + 1.2, "pop", 0.3, { out: o3, live: pulse });
    // 4 old -> new range
    let [s4, o4] = seg(4);
    A(tag("POLICY RATE", C.gry, 30, 0xffffff), 0, 420, s4, "pop", 0.3, { out: o4 });
    A(ttl("3.75 – 4.00%", 110, C.dim, 900), 0, 290, s4 + 0.2, "pop", 0.3, { out: o4 });
    A(rect(620, 12, C.red), 0, 290, s4 + 1.4, "grow", 0.2, { out: o4, z: 3, live: (o) => { o.rotation.z = -0.1; } });
    A(bigArrow(false, C.teal, 120), 0, 150, s4 + 1.7, "pop", 0.3, { out: o4, live: (o) => { o.rotation.z = Math.PI; } });
    A(ttl("4.00 – 4.25%", 150, C.ylw, 1000, C.ylw), 0, 0, s4 + 2.2, "pop", 0.35, { out: o4, live: pulse });
    A(tag("+0.25%", C.red, 44, 0xffffff), 0, -190, s4 + 2.9, "pop", 0.3, { out: o4 });
    // 5 second hike, 12-0
    let [s5, o5] = seg(5);
    A(ttl("2026 KA DOOSRA HIKE", 92, C.wht), 0, 400, s5, "pop", 0.3, { out: o5 });
    A(tag("SEPT ↑", C.blue, 40, 0xffffff), -170, 250, s5 + 0.4, "pop", 0.3, { out: o5 }); A(tag("DEC ↑", C.red, 40, 0xffffff), 170, 250, s5 + 0.8, "pop", 0.3, { out: o5 });
    A(ttl("VOTE 12 – 0", 120, C.teal, 900, C.teal), 0, 70, s5 + 1.5, "pop", 0.35, { out: o5 });
    A(dotsVote(), 0, -90, s5 + 1.7, "fade", 0.1, { out: o5, live: (o, lt) => { const n = Math.min(12, Math.floor((lt - s5 - 1.7) * 10)); o.userData.set(n, n); } });
    A(tag("SAB EK SAATH", C.teal, 32), 0, -220, s5 + 2.4, "pop", 0.3, { out: o5 });
    // 6 market expected ~95%
    let [s6, o6] = seg(6);
    A(ttl("MARKET KO PATA THA", 90, C.wht), 0, 400, s6, "pop", 0.3, { out: o6 });
    A(counter(700, 260, 220, C.teal, "~", "%"), 0, 200, s6 + 0.4, "pop", 0.3, { out: o6, live: count(s6 + 0.4, 1.6, 95) });
    A(rect(760, 50, C.gry), 0, 20, s6 + 0.4, "fade", 0.2, { out: o6 });
    const bf = rect(1, 50, C.teal); A(bf, -380, 20, s6 + 0.5, "fade", 0.1, { out: o6, z: 2, live: (o, lt) => { const len = Math.max(1, 760 * 0.95 * eo((lt - s6 - 0.5) / 1.6)); o.scale.x = len; o.position.x = -380 + len / 2; } });
    A(tag("HIKE KE CHANCES (pehle se)", C.gry, 28, 0xffffff), 0, -100, s6 + 1.8, "pop", 0.3, { out: o6 });
    // 7 RE-HOOK: 2 more hikes projected for 2027
    let [s7, o7] = seg(7);
    A(ttl("AB SIGNAL: 2027?", 100, C.ylw, 1040, C.ylw), 0, 400, s7, "pop", 0.3, { out: o7 });
    A(pathChart(), 0, 120, s7 + 0.3, "fade", 0.2, { out: o7, live: (o, lt) => { const v = Math.floor((lt - s7 - 0.3) * 10); o.userData.set(v, v); } });
    A(tag("+2 AUR HIKE? (FED PROJECTION)", C.ylw, 30), 0, -150, s7 + 1.6, "pop", 0.3, { out: o7, live: pulse });
    // 8 gold: dollar up, gold pressure
    let [s8, o8] = seg(8);
    A(ttl("GOLD PE ASAR?", 110, C.ylw, 1040, C.ylw), 0, 400, s8, "pop", 0.3, { out: o8 });
    A(bigcard(360, 320, [{ t: "$ DOLLAR", s: 40, f: "A", c: C.wht, y: 60 }], { edge: C.teal }), -210, 140, s8 + 0.5, "pop", 0.35, { out: o8 });
    A(bigArrow(true, C.teal, 150), -210, 110, s8 + 1.0, "pop", 0.3, { out: o8, z: 2 });
    A(bigcard(360, 320, [{ t: "GOLD", s: 40, f: "A", c: C.ylw, y: 60 }], { edge: C.red }), 210, 140, s8 + 2.0, "pop", 0.35, { out: o8 });
    A(bigArrow(false, C.red, 150), 210, 110, s8 + 2.4, "pop", 0.3, { out: o8, z: 2 });
    A(tag("AKSAR: DOLLAR ↑ = GOLD PE PRESSURE", C.gry, 26, 0xffffff), 0, -110, s8 + 3.2, "pop", 0.3, { out: o8 });
    // 9 India 24K gold ~1.3 lakh
    let [s9, o9] = seg(9);
    A(tag("24K GOLD · INDIA", C.ylw, 34), 0, 400, s9, "pop", 0.3, { out: o9 });
    A(ingot(320, 160), 0, 240, s9 + 0.3, "pop", 0.35, { out: o9 });
    A(ttl("≈ ₹1.3 LAKH", 140, C.ylw, 1000, C.ylw), 0, 40, s9 + 0.9, "pop", 0.35, { out: o9 });
    A(txa("per 10 gram · approx (7 Dec)", 32, C.dim, { w: 700 }), 0, -100, s9 + 1.4, "fade", 0.3, { out: o9 });
    // 10 twist: weak rupee cushions gold
    let [s10, o10] = seg(10);
    A(ttl("TWIST", 150, C.red, 700, C.red), 0, 380, s10, "pop", 0.3, { out: o10, live: (o, lt) => { o.position.x = (Math.floor(lt * 20) % 3 - 1) * 4; } });
    A(coinI(160), -230, 140, s10 + 0.6, "pop", 0.3, { out: o10 });
    A(tag("RUPAYA KAMZOR", C.org, 36), -230, -20, s10 + 0.9, "pop", 0.3, { out: o10 });
    A(ttl("=", 120, C.wht, 160), 0, 70, s10 + 1.4, "pop", 0.3, { out: o10 });
    A(tag("GOLD UTNA NAHI GIRTA", C.teal, 32), 230, 70, s10 + 1.9, "pop", 0.3, { out: o10 });
    // 11 save prompt
    let [s11, o11] = seg(11);
    A(ttl("SAVE KAR LO", 120, C.red, 900, C.red), 0, 360, s11, "pop", 0.3, { out: o11 });
    A(bookmark(200), 0, 120, s11 + 0.4, "pop", 0.35, { out: o11, live: pulse });
    A(tag("MARKET WALA PART AA RAHA HAI →", C.teal, 30), 0, -100, s11 + 1.0, "pop", 0.3, { out: o11 });
    // 12 share market: FII outflow risk
    let [s12, o12] = seg(12);
    A(ttl("SHARE MARKET?", 110, C.teal, 1040, C.teal), 0, 400, s12, "pop", 0.3, { out: o12 });
    A(flow(), 0, 140, s12 + 0.4, "fade", 0.2, { out: o12, live: (o, lt) => { const v = Math.floor(lt * 30); o.userData.set(v, v); } });
    A(tag("US MEIN ZYADA BYAAJ → FII SELLING RISK", C.red, 26, 0xffffff), 0, -110, s12 + 2.0, "pop", 0.3, { out: o12 });
    // 13 priced in
    let [s13, o13] = seg(13);
    A(ttl("JO SABKO PATA THA...", 90, C.wht), 0, 380, s13, "pop", 0.3, { out: o13 });
    A(stamp("PRICED IN", C.teal, 110, -0.08), 0, 120, s13 + 0.6, "pop", 0.35, { out: o13 });
    // 14 the real jolt: yields fell after the hike
    let [s14, o14] = seg(14);
    A(ttl("ASLI JHATKA?", 110, C.ylw, 1040, C.ylw), 0, 410, s14, "pop", 0.3, { out: o14 });
    A(yieldChart(), 0, 150, s14 + 0.4, "fade", 0.2, { out: o14, live: (o, lt) => { const v = Math.floor((lt - s14 - 0.4) * 12); o.userData.set(v, v); } });
    A(tag("HIKE KE BAAD BHI YIELDS ↓", C.blue, 34, 0xffffff), 0, -120, s14 + 1.8, "pop", 0.3, { out: o14, live: pulse });
    // 15 next: US CPI tonight 7 PM IST
    let [s15, o15] = seg(15);
    A(ttl("AAJ SHAAM...", 100, C.wht), 0, 410, s15, "pop", 0.3, { out: o15 });
    A(counter(800, 240, 200, C.wht, "", ":00"), 0, 230, s15 + 0.3, "pop", 0.3, { out: o15, live: (o) => o.userData.set(19, 19) });
    A(tag("10 DEC · 7:00 PM IST", C.teal, 34), 0, 70, s15 + 0.9, "pop", 0.3, { out: o15 });
    A(ttl("US MEHNGAI DATA: CPI", 80, C.red, 1040, C.red), 0, -80, s15 + 1.6, "pop", 0.35, { out: o15 });
    // 16 Fed + CPI = next week's mood
    let [s16, o16] = seg(16);
    A(ttl("FED + CPI", 140, C.ylw, 900, C.ylw), 0, 300, s16, "pop", 0.3, { out: o16 });
    A(ttl("=", 120, C.wht, 160), 0, 140, s16 + 0.6, "pop", 0.3, { out: o16 });
    A(tag("AGLE HAFTE KA MOOD", C.teal, 40), 0, -10, s16 + 1.0, "pop", 0.3, { out: o16, live: pulse });
    // 17 SIP: don't panic
    let [s17, o17] = seg(17);
    A(ttl("SIP CHAL RAHI HAI?", 100, C.wht), 0, 400, s17, "pop", 0.3, { out: o17 });
    A(sipChart(420), 0, 170, s17 + 0.3, "pop", 0.35, { out: o17 });
    A(ttl("PANIC MAT KARO", 110, C.teal, 1000, C.teal), 0, -60, s17 + 1.0, "pop", 0.35, { out: o17, live: pulse });
    A(tag("1 MEETING ≠ POORA SAFAR", C.gry, 30, 0xffffff), 0, -200, s17 + 1.6, "pop", 0.3, { out: o17 });
    // 18 CTA: HIKE or HOLD + follow
    let [s18] = seg(18);
    A(ttl("AUR HIKE HOGA?", 110, C.wht), 0, 400, s18, "pop", 0.3);
    A(btn("HIKE", C.red, 0xffffff), -170, 240, s18 + 0.6, "pop", 0.3); A(btn("HOLD", C.teal), 170, 240, s18 + 0.8, "pop", 0.3);
    A(tag("COMMENT KARO ↓", C.ylw, 36), 0, 100, s18 + 1.4, "pop", 0.3, { live: pulse });
    A(circle(110, GRN, 0.95), 0, -60, s18 + 2.4, "pop", 0.35, { live: pulse });
    A(txa("FOLLOW", 52, 0x06101c, { w: 260 }), 0, -60, s18 + 2.5, "pop", 0.3, { z: 2 });
    A(ttl("TRADERS STATION", 90, GRN, 1000, GRN), 0, -230, s18 + 3.0, "pop", 0.35);
    return S; };

  SC.cover = (s) => { const S = stage(C.blue); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleFed(S, L, true);
    A(tag("FED RESULT · 10 DEC", C.red, 40, 0xffffff), 0, 420, 0, "fade", 0.01);
    A(ttl("RATE CUT? NAHI!", 110, C.wht), 0, 290, 0, "fade", 0.01);
    A(ttl("4.00 – 4.25%", 150, C.ylw, 1040, C.ylw), 0, 120, 0, "fade", 0.01);
    A(bigArrow(true, C.red, 180), 0, -80, 0, "fade", 0.01);
    A(tag("GOLD · SIP · MARKET PE ASAR?", C.teal, 36), 0, -260, 0, "fade", 0.01);
    return S; };
  return SC;
}
