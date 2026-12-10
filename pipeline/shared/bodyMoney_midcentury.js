  const shake = (o, lt) => { o.rotation.z = 0.06 * Math.sin(lt * 16); };
  const pin = (label, col = 0xff4d6d) => plane(cvs(Math.ceil(110 + label.length * 21), 150, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.arc(40, 50, 26, Math.PI, 0); g.lineTo(40, 100); g.closePath(); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(40, 50, 10, 0, TAU); g.fill(); g.font = "700 32px Poppins"; g.textBaseline = "middle"; g.lineWidth = 6; g.strokeStyle = "#06101c"; g.strokeText(label, 80, 52); g.fillStyle = "#fff3d6"; g.fillText(label, 80, 52); }), Math.ceil(110 + label.length * 21), 150);
  // ---- money reel assets (midcentury toon, borderless) ----
  const INK = "#06101c";
  const noteI = (w, col = "#7bd88f") => plane(cvs(w, w * 0.5, (g, W, H) => { g.fillStyle = col; rr(g, 0, 0, W, H, 8); g.fill(); g.fillStyle = "rgba(6,16,28,.35)"; g.beginPath(); g.arc(W / 2, H / 2, H * 0.28, 0, TAU); g.fill(); g.fillStyle = INK; g.font = `700 ${H * 0.34}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", W / 2, H / 2 + 2); }), w, w * 0.5);
  const cashGrid = () => dyn(900, 560, (g, w, h, k) => { const cols = 10, rows = 10, cw = w / cols, ch = h / rows; const n = Math.round(k); for (let i = 0; i < Math.min(n, 100); i++) { const c = i % cols, r = Math.floor(i / cols); const real = i >= 92; if (real) { g.fillStyle = "#7bd88f"; g.shadowColor = "#7bd88f"; g.shadowBlur = 14; rr(g, c * cw + 6, r * ch + 8, cw - 12, ch - 16, 6); g.fill(); g.shadowBlur = 0; g.fillStyle = INK; g.font = `700 ${ch * 0.42}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", c * cw + cw / 2, r * ch + ch / 2 + 2); } else { g.fillStyle = "rgba(46,230,192,.55)"; g.font = `700 ${ch * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(((i * 7) % 2) ? "1" : "0", c * cw + cw / 2, r * ch + ch / 2 + 2); } } });
  const monitor = (s) => dyn(s, s * 0.78, (g, w, h, v) => { g.fillStyle = "#1b2440"; rr(g, w * 0.04, 0, w * 0.92, h * 0.74, 20); g.fill(); g.fillStyle = "#0b1426"; rr(g, w * 0.08, h * 0.05, w * 0.84, h * 0.62, 12); g.fill(); g.fillStyle = "#1b2440"; g.fillRect(w * 0.44, h * 0.74, w * 0.12, h * 0.12); rr(g, w * 0.3, h * 0.86, w * 0.4, h * 0.08, 10); g.fill(); g.fillStyle = "#93a0be"; g.font = `700 ${h * 0.06}px Poppins`; g.textAlign = "left"; g.fillText("MY BANK · SAVINGS A/C", w * 0.13, h * 0.16); g.fillStyle = "#2ee6c0"; g.font = `400 ${h * 0.2}px Anton, Poppins`; g.fillText("₹" + fmtIN(v), w * 0.13, h * 0.44); g.fillStyle = "#ffc933"; g.font = `700 ${h * 0.05}px Poppins`; g.fillText("+ SALARY CREDITED (example)", w * 0.13, h * 0.58); });
  const truck = (s) => plane(cvs(s, s * 0.5, (g, w, h) => { g.lineWidth = 6; g.strokeStyle = INK; g.fillStyle = "#fff3d6"; rr(g, w * 0.04, h * 0.12, w * 0.6, h * 0.6, 10); g.fill(); g.stroke(); g.fillStyle = "#7bd88f"; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) g.fillRect(w * (0.08 + c * 0.14), h * (0.2 + r * 0.16), w * 0.11, h * 0.11); g.fillStyle = "#ff4d6d"; g.beginPath(); g.moveTo(w * 0.66, h * 0.3); g.lineTo(w * 0.86, h * 0.3); g.lineTo(w * 0.96, h * 0.5); g.lineTo(w * 0.96, h * 0.72); g.lineTo(w * 0.66, h * 0.72); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#93d7ff"; g.fillRect(w * 0.7, h * 0.36, w * 0.13, h * 0.14); g.fillStyle = INK; [0.18, 0.5, 0.82].forEach((x) => { g.beginPath(); g.arc(w * x, h * 0.8, h * 0.1, 0, TAU); g.fill(); }); }), s, s * 0.5);
  const ledger = (s) => dyn(s, s * 0.7, (g, w, h, n) => { g.fillStyle = "#6b3b1f"; rr(g, 0, 0, w, h, 18); g.fill(); g.fillStyle = "#fff3d6"; rr(g, w * 0.04, h * 0.05, w * 0.44, h * 0.9, 8); g.fill(); rr(g, w * 0.52, h * 0.05, w * 0.44, h * 0.9, 8); g.fill(); g.fillStyle = INK; g.font = `700 ${h * 0.08}px Poppins`; g.textAlign = "center"; g.fillText("KAUN", w * 0.26, h * 0.17); g.fillText("KITNA", w * 0.74, h * 0.17); const rows = [["Riya", "₹12,400"], ["Aman", "₹8,950"], ["Family A", "1 patthar"], ["Bank", "₹ 9,99,000"]]; g.font = `500 ${h * 0.07}px Poppins`; rows.slice(0, n).forEach(([a, b], i) => { g.fillStyle = "#3a4560"; g.fillText(a, w * 0.26, h * (0.34 + i * 0.15)); g.fillStyle = "#147a73"; g.fillText(b, w * 0.74, h * (0.34 + i * 0.15)); }); });
  const showRows = (t0, step, max) => (o, lt) => { const n = Math.max(0, Math.min(max, Math.floor((lt - t0) / step) + 1)); o.userData.set(n, n); };
  const ocean = (w, h) => plane(cvs(w, h, (g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.6); gr.addColorStop(0, "rgba(91,140,255,.55)"); gr.addColorStop(1, "rgba(91,140,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.strokeStyle = "rgba(255,243,214,.35)"; g.lineWidth = 4; for (let y = 60; y < H; y += 70) { g.beginPath(); for (let x = 0; x <= W; x += 10) g.lineTo(x, y + Math.sin(x / 40) * 8); g.stroke(); } g.fillStyle = "rgba(255,243,214,.35)"; g.font = "400 46px Anton, Poppins"; g.textAlign = "center"; g.fillText("PACIFIC OCEAN", W / 2, H - 90); g.globalCompositeOperation = "destination-in"; const m = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.55); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = m; g.fillRect(0, 0, W, H); }), w, h);
  const islandI = (s) => plane(cvs(s, s * 0.6, (g, w, h) => { g.fillStyle = "#e8c77a"; g.beginPath(); g.ellipse(w / 2, h * 0.75, w * 0.42, h * 0.18, 0, 0, TAU); g.fill(); g.strokeStyle = "#5a3a1a"; g.lineWidth = 10; g.beginPath(); g.moveTo(w * 0.55, h * 0.75); g.quadraticCurveTo(w * 0.52, h * 0.4, w * 0.6, h * 0.12); g.stroke(); g.fillStyle = "#39b56a"; [[-0.6, 0], [0.4, 0], [-0.1, -0.5], [1.2, 0.3], [-1.4, 0.4]].forEach(([a]) => { g.save(); g.translate(w * 0.6, h * 0.12); g.rotate(a); g.beginPath(); g.ellipse(w * 0.12, 0, w * 0.14, h * 0.05, 0, 0, TAU); g.fill(); g.restore(); }); }), s, s * 0.6);
  const flagFSM = (w) => plane(cvs(w, w * 0.53, (g, W, H) => { g.fillStyle = "#75b2dd"; g.fillRect(0, 0, W, H); g.fillStyle = "#fff"; const star = (cx, cy, R) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * 0.4 : R; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill(); }; const R = H * 0.11; [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([x, y]) => star(W / 2 + x * H * 0.27, H / 2 + y * H * 0.27, R)); }), w, w * 0.53);
  const flagUSA = (w) => plane(cvs(w, w * 0.53, (g, W, H) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#b22234"; g.fillRect(0, i * H / 13, W, H / 13 + 1); } g.fillStyle = "#3c3b6e"; g.fillRect(0, 0, W * 0.4, H * 7 / 13); g.fillStyle = "#fff"; for (let r = 0; r < 9; r++) for (let c = 0; c < (r % 2 ? 5 : 6); c++) { g.beginPath(); g.arc(W * 0.4 * (c + (r % 2 ? 1 : 0.5)) / 6, (H * 7 / 13) * (r + 0.5) / 9, H * 0.018, 0, TAU); g.fill(); } }), w, w * 0.53);
  const flagCHN = (w) => plane(cvs(w, w * 2 / 3, (g, W, H) => { g.fillStyle = "#de2910"; g.fillRect(0, 0, W, H); g.fillStyle = "#ffde00"; const star = (cx, cy, R, rot = 0) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, r = i % 2 ? R * 0.38 : R; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill(); }; const u = W / 30; star(5 * u, 5 * u, 3 * u); [[10, 2], [12, 4], [12, 7], [10, 9]].forEach(([x, y]) => star(x * u, y * u, u, Math.atan2(5 - y, 5 - x) + Math.PI / 2)); }), w, w * 2 / 3);
  const stone = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#cfc7b8"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, TAU); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.strokeStyle = "rgba(6,16,28,.25)"; g.lineWidth = 3; for (let r = 0.2; r < 0.44; r += 0.06) { g.beginPath(); g.arc(w / 2, h / 2, w * r, 0, TAU); g.stroke(); } g.fillStyle = "#070d18"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.1, 0, TAU); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }), s, s);
  const boat = (s) => plane(cvs(s, s * 0.5, (g, w, h) => { g.fillStyle = "#6b3b1f"; g.beginPath(); g.moveTo(w * 0.05, h * 0.55); g.lineTo(w * 0.95, h * 0.55); g.lineTo(w * 0.8, h * 0.85); g.lineTo(w * 0.2, h * 0.85); g.closePath(); g.fill(); g.fillStyle = INK; [0.3, 0.7].forEach((x) => { g.beginPath(); g.arc(w * x, h * 0.2, h * 0.08, 0, TAU); g.fill(); g.fillRect(w * x - h * 0.06, h * 0.28, h * 0.12, h * 0.27); }); }), s, s * 0.5);
  const water = (w, h) => plane(cvs(w, h, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "rgba(91,140,255,.55)"); gr.addColorStop(1, "rgba(20,40,90,.9)"); g.fillStyle = gr; g.beginPath(); g.moveTo(0, 20); for (let x = 0; x <= W; x += 10) g.lineTo(x, 20 + Math.sin(x / 50) * 10); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill(); g.fillStyle = "#e8c77a"; g.beginPath(); g.moveTo(0, H - 60); g.quadraticCurveTo(W / 2, H - 110, W, H - 60); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill(); g.globalCompositeOperation = "destination-in"; const fade = g.createLinearGradient(0, 0, W, 0); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(0.12, "rgba(0,0,0,1)"); fade.addColorStop(0.88, "rgba(0,0,0,1)"); fade.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = fade; g.fillRect(0, 0, W, H); const vf = g.createLinearGradient(0, 0, 0, H); vf.addColorStop(0, "rgba(0,0,0,1)"); vf.addColorStop(0.85, "rgba(0,0,0,1)"); vf.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = vf; g.fillRect(0, 0, W, H); }), w, h);
  const ownerTag = (s) => dyn(420, 90, (g, w, h, k) => { g.fillStyle = k ? "#ffc933" : "#fff3d6"; rr(g, 0, 0, w, h, h / 2); g.fill(); g.fillStyle = INK; g.font = "700 34px Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MAALIK: " + ["FAMILY A", "FAMILY B", "FAMILY C", "FAMILY D"][k % 4], w / 2, h / 2 + 2); });
  const bankI = (s) => plane(cvs(s, s * 0.8, (g, w, h) => { g.fillStyle = "#fff3d6"; g.beginPath(); g.moveTo(w * 0.06, h * 0.3); g.lineTo(w * 0.5, h * 0.04); g.lineTo(w * 0.94, h * 0.3); g.closePath(); g.fill(); g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.07); for (let i = 0; i < 5; i++) g.fillRect(w * (0.14 + i * 0.16), h * 0.42, w * 0.08, h * 0.38); g.fillRect(w * 0.05, h * 0.82, w * 0.9, h * 0.1); g.fillStyle = INK; g.font = `700 ${h * 0.1}px Poppins`; g.textAlign = "center"; g.fillText("BANK", w / 2, h * 0.26); }), s, s * 0.8);
  const donut = (s) => dyn(s, s, (g, w, h, k) => { const cx = w / 2, cy = h / 2, r = w * 0.42; g.lineWidth = w * 0.16; g.strokeStyle = "#2a3550"; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); const p = Math.min(35, k) / 100; g.strokeStyle = "#de2910"; g.shadowColor = "#de2910"; g.shadowBlur = 20; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + p * TAU); g.stroke(); g.shadowBlur = 0; g.fillStyle = "#fff3d6"; g.font = `400 ${w * 0.15}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$150T", cx, cy - w * 0.03); g.fillStyle = "#93a0be"; g.font = `700 ${w * 0.05}px Poppins`; g.fillText("WORLD MONEY (approx)", cx, cy + w * 0.09); });
  const dollarNote = (w) => plane(cvs(w, w * 0.45, (g, W, H) => { g.fillStyle = "#cfe8c6"; rr(g, 0, 0, W, H, 10); g.fill(); g.fillStyle = "#2f6b3a"; g.font = `700 ${H * 0.22}px Poppins`; g.textAlign = "left"; g.fillText("$1", W * 0.05, H * 0.28); g.textAlign = "right"; g.fillText("$1", W * 0.95, H * 0.92); g.beginPath(); g.arc(W / 2, H / 2, H * 0.28, 0, TAU); g.fill(); g.fillStyle = "#cfe8c6"; g.font = `700 ${H * 0.16}px Poppins`; g.textAlign = "center"; g.fillText("ONE", W / 2, H * 0.56); }), w, w * 0.45);
  const goldBar = (w) => plane(cvs(w, w * 0.45, (g, W, H) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#ffe27a"); gr.addColorStop(1, "#c98a10"); g.fillStyle = gr; g.beginPath(); g.moveTo(W * 0.15, H * 0.15); g.lineTo(W * 0.85, H * 0.15); g.lineTo(W * 0.98, H * 0.9); g.lineTo(W * 0.02, H * 0.9); g.closePath(); g.fill(); g.fillStyle = "#7a4a00"; g.font = `700 ${H * 0.2}px Poppins`; g.textAlign = "center"; g.fillText("1 OZ GOLD", W / 2, H * 0.62); }), w, w * 0.45);
  const chain = (n = 4, broken = false) => plane(cvs(320, 80, (g, w, h) => { g.strokeStyle = "#cfd8ee"; g.lineWidth = 10; for (let i = 0; i < n; i++) { if (broken && i === Math.floor(n / 2)) continue; g.beginPath(); g.ellipse(40 + i * 75, h / 2, 34, 18, 0, 0, TAU); g.stroke(); } }), 320, 80);
  const iou = (w) => plane(cvs(w, w * 0.5, (g, W, H) => { g.fillStyle = "#cfe8c6"; rr(g, 0, 0, W, H, 10); g.fill(); g.fillStyle = "#2f6b3a"; g.font = `400 ${H * 0.3}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("I.O.U.", W / 2, H * 0.42); g.font = `700 ${H * 0.1}px Poppins`; g.fillText("\"I PROMISE TO PAY\"", W / 2, H * 0.74); }), w, w * 0.5);
  const basket = (s) => plane(cvs(s, s * 0.8, (g, w, h) => { [["#ff4d6d", 0.3], ["#ffc933", 0.5], ["#39e75f", 0.7]].forEach(([c, x]) => { g.fillStyle = c; g.beginPath(); g.arc(w * x, h * 0.35, w * 0.12, 0, TAU); g.fill(); }); g.fillStyle = "#c98a4a"; g.beginPath(); g.moveTo(w * 0.1, h * 0.4); g.lineTo(w * 0.9, h * 0.4); g.lineTo(w * 0.8, h * 0.95); g.lineTo(w * 0.2, h * 0.95); g.closePath(); g.fill(); g.strokeStyle = "#8a5a2a"; g.lineWidth = 5; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(w * (0.1 + i * 0.16), h * 0.4); g.lineTo(w * (0.2 + i * 0.12), h * 0.95); g.stroke(); } }), s, s * 0.8);
  const btc = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#f7931a"; g.shadowColor = "#f7931a"; g.shadowBlur = 30; g.beginPath(); g.arc(w / 2, h / 2, w * 0.44, 0, TAU); g.fill(); g.shadowBlur = 0; g.fillStyle = "#fff"; g.font = `700 ${h * 0.56}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.save(); g.translate(w / 2, h / 2 + 4); g.rotate(0.24); g.fillText("₿", 0, 0); g.restore(); }), s, s);
  const jar = () => dyn(300, 460, (g, w, h, k) => { g.fillStyle = "rgba(247,147,26,.15)"; rr(g, 20, 40, w - 40, h - 60, 30); g.fill(); g.fillStyle = "#93a0be"; g.fillRect(40, 10, w - 80, 34); const n = Math.min(24, Math.round(k)); for (let i = 0; i < n; i++) { const c = i % 4, r = Math.floor(i / 4); g.fillStyle = "#f7931a"; g.beginPath(); g.arc(70 + c * 55, h - 60 - r * 58, 24, 0, TAU); g.fill(); } });
  const lock = (s) => plane(cvs(s, s, (g, w, h) => { g.strokeStyle = "#ffc933"; g.lineWidth = w * 0.1; g.beginPath(); g.arc(w / 2, h * 0.4, w * 0.22, Math.PI, 0); g.stroke(); g.fillStyle = "#ffc933"; rr(g, w * 0.18, h * 0.4, w * 0.64, h * 0.5, 14); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(w / 2, h * 0.62, w * 0.07, 0, TAU); g.fill(); }), s, s);
  const choice = (label, col, icon) => plane(cvs(320, 300, (g, w, h) => { g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 24; rr(g, 10, 10, w - 20, h - 20, 36); g.fill(); g.shadowBlur = 0; g.fillStyle = INK; g.font = "400 120px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(icon, w / 2, h * 0.4); g.font = "400 54px Anton, Poppins"; g.fillText(label, w / 2, h * 0.8); }), 320, 300);

  SC.main = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 150, ...r); styleMid(S, L);
    // 0 STAKES/hook: 92% not cash
    let [s0, o0] = seg(0);
    A(ttl("92% PAISA", 130, CREAM), 0, 420, -0.25, "pop", 0.3, { out: o0 });
    A(ttl("CASH HI NAHI!", 100, C.red), 0, 290, -0.15, "pop", 0.3, { out: o0, live: shake });
    A(cashGrid(), 0, -20, -0.1, "fade", 0.1, { out: o0, live: count(-0.1, 2.5, 100) });
    // 1 only 7-8% cash
    let [s1, o1] = seg(1);
    A(ttl("SIRF 7-8% ASLI CASH", 96, 0x7bd88f), 0, 420, s1, "pop", 0.3, { out: o1 });
    A(cashGrid(), 0, -20, s1, "fade", 0.01, { out: o1, live: (o) => o.userData.set(100, 100) });
    A(tag("estimate · US, China, EU, Japan data", C.gry, 26, 0xffffff), 0, -330, s1 + 0.8, "pop", 0.3, { out: o1 });
    // 2 rest is a number on a computer
    let [s2, o2] = seg(2);
    A(ttl("BAAKI SAB?", 110, CREAM), 0, 420, s2, "pop", 0.3, { out: o2 });
    A(monitor(620), 0, 110, s2 + 0.3, "pop", 0.35, { out: o2, live: (o) => o.userData.set(12400, 12400) });
    A(tag("SIRF EK NUMBER", C.teal, 40), 0, -230, s2 + 1.0, "pop", 0.3, { out: o2, live: pulse });
    // 3 salary comes
    let [s3, o3] = seg(3);
    A(ttl("SALARY AAYI!", 120, C.ylw), 0, 420, s3, "pop", 0.3, { out: o3 });
    A(investor(280), -260, 80, s3 + 0.3, "slide", 0.4, { out: o3, fromX: -500 });
    A(burst(150, C.ylw, 14, "PAYDAY", 0.3), 230, 140, s3 + 0.8, "pop", 0.35, { out: o3, live: (o, lt) => { o.rotation.z = lt * 0.6; } });
    // 4 no cash truck
    let [s4, o4] = seg(4);
    A(truck(560), -900, 100, s4, "fade", 0.01, { out: o4, live: (o, lt) => { o.position.x = -700 + Math.min(700, (lt - s4) * 900); } });
    A(crossI(C.red, 300), 0, 250, s4 + 0.9, "pop", 0.3, { out: o4, z: 3 });
    A(tag("KOI CASH TRUCK NAHI", C.red, 36, 0xffffff), 0, -150, s4 + 1.1, "pop", 0.3, { out: o4 });
    // 5 bank computer number changes
    let [s5, o5] = seg(5);
    A(ttl("BAS NUMBER BADLA", 100, CREAM), 0, 420, s5, "pop", 0.3, { out: o5 });
    A(monitor(620), 0, 110, s5 + 0.2, "pop", 0.3, { out: o5, live: (o, lt) => { const v = Math.round(12400 + 45000 * eo((lt - s5 - 0.8) / 1.0)); o.userData.set(v, v); } });
    A(tag("+ ₹45,000", C.teal, 40), 250, -200, s5 + 1.6, "pop", 0.3, { out: o5 });
    // 6 BIG QUESTION
    let [s6, o6] = seg(6);
    A(ttl("TOH PAISA", 120, CREAM), 0, 360, s6, "pop", 0.3, { out: o6 });
    A(ttl("HAI KYA?", 150, C.ylw), 0, 200, s6 + 0.3, "pop", 0.3, { out: o6 });
    A(burst(170, C.red, 16, "?", 0.9, "#ffffff"), 0, -100, s6 + 0.7, "pop", 0.35, { out: o6, live: pulse });
    // 7 a ledger
    let [s7, o7] = seg(7);
    A(ttl("EK LEDGER", 120, C.ylw), 0, 420, s7, "pop", 0.3, { out: o7 });
    A(ledger(760), 0, 80, s7 + 0.3, "pop", 0.35, { out: o7, live: showRows(s7 + 0.9, 0.7, 4) });
    A(tag("KAUN KITNA OWN KARTA HAI", C.teal, 32), 0, -250, s7 + 2.6, "pop", 0.3, { out: o7 });
    // 8 example
    let [s8, o8] = seg(8);
    A(ttl("EK MAZEDAAR EXAMPLE", 92, CREAM), 0, 300, s8, "pop", 0.3, { out: o8 });
    A(stone(240), 0, 20, s8 + 0.4, "pop", 0.35, { out: o8, live: (o, lt) => { o.rotation.z = lt * 0.8; } });
    // 9 Pacific, Yap, Micronesia flag
    let [s9, o9] = seg(9);
    A(ocean(1000, 760), 0, 60, s9, "fade", 0.3, { out: o9, z: -5 });
    A(islandI(260), 60, 140, s9 + 0.4, "pop", 0.35, { out: o9 });
    A(pin("YAP ISLAND"), 120, 260, s9 + 0.9, "pop", 0.3, { out: o9, live: pulse });
    A(flagFSM(150), -230, 300, s9 + 1.4, "pop", 0.3, { out: o9 });
    A(tag("MICRONESIA", C.blue, 30, 0xffffff), -230, 200, s9 + 1.5, "pop", 0.3, { out: o9 });
    // 10 stones as money
    let [s10, o10] = seg(10);
    A(ttl("PATTHAR = PAISA", 110, C.ylw), 0, 420, s10, "pop", 0.3, { out: o10 });
    A(stone(330), -120, 90, s10 + 0.3, "pop", 0.35, { out: o10 });
    A(stone(200), 230, 40, s10 + 0.7, "pop", 0.35, { out: o10 });
    A(tag("JITNA BADA, UTNA KEEMTI", C.teal, 32), 0, -220, s10 + 1.4, "pop", 0.3, { out: o10 });
    // 11 a stone sank (stakes)
    let [s11, o11] = seg(11);
    A(water(1000, 560), 0, -60, s11, "fade", 0.2, { out: o11, z: -3 });
    A(boat(320), 0, 250, s11, "pop", 0.3, { out: o11 });
    A(stone(180), 30, 330, s11 + 0.2, "fade", 0.01, { out: o11, live: (o, lt) => { const q = clamp((lt - s11 - 0.6) / 1.4); o.position.y = 150 + 330 - 560 * eo(q); o.rotation.z = q * 2; } });
    A(ttl("DOOB GAYA!", 110, C.red), 0, 430, s11 + 0.8, "pop", 0.3, { out: o11, live: shake });
    // 12-13 villagers: no problem, everyone knows the owner
    let [s12, o12] = seg(12);
    A(water(1000, 560), 0, -60, s12, "fade", 0.01, { out: o12, z: -3 });
    A(boat(320), 0, 250, s12, "fade", 0.01, { out: o12 });
    A(stone(180), 0, -220, s12, "fade", 0.01, { out: o12 });
    A(tag("\"KOI BAAT NAHI!\"", 0xfff3d6, 40), 0, 420, s12 + 0.3, "pop", 0.3, { out: o12 });
    let [s13, o13] = seg(13);
    A(water(1000, 560), 0, -60, s13, "fade", 0.01, { out: o13, z: -3 });
    A(boat(320), 0, 250, s13, "fade", 0.01, { out: o13 });
    A(stone(180), 0, -220, s13, "fade", 0.01, { out: o13 });
    A(ownerTag(), 200, -60, s13 + 0.3, "pop", 0.3, { out: o13, live: (o) => o.userData.set(0, 0) });
    A(tag("SABKO PATA HAI KISKA HAI", C.teal, 32), 0, 420, s13 + 0.6, "pop", 0.3, { out: o13 });
    // 14 stone stays on the sea floor
    let [s14, o14] = seg(14);
    A(water(1000, 560), 0, -60, s14, "fade", 0.01, { out: o14, z: -3 });
    A(stone(180), 0, -220, s14, "fade", 0.01, { out: o14, live: (o, lt) => { o.position.y = 150 - 220 + 6 * Math.sin(lt * 2); } });
    A(ttl("NEECHE HI PADA RAHA", 92, CREAM), 0, 420, s14 + 0.2, "pop", 0.3, { out: o14 });
    // 15 HEAD FAKE: still used to buy
    let [s15, o15] = seg(15);
    A(water(1000, 560), 0, -60, s15, "fade", 0.01, { out: o15, z: -3 });
    A(stone(180), 0, -220, s15, "fade", 0.01, { out: o15 });
    A(ttl("PHIR BHI KHAREEDAARI!", 88, C.ylw), 0, 420, s15 + 0.2, "pop", 0.35, { out: o15, live: pulse });
    A(investor(200), -260, 230, s15 + 0.6, "pop", 0.3, { out: o15 }); A(investor(200, "think"), 260, 230, s15 + 0.9, "pop", 0.3, { out: o15 });
    A(arrow(200, C.ylw, 16), 0, 250, s15 + 1.3, "slide", 0.3, { out: o15, fromX: -150 });
    // 16 only owner changes in the register
    let [s16, o16] = seg(16);
    A(water(1000, 560), 0, -60, s16, "fade", 0.01, { out: o16, z: -3 });
    A(stone(180), 0, -220, s16, "fade", 0.01, { out: o16 });
    A(tag("PATTHAR KABHI HILA NAHI", C.red, 34, 0xffffff), 0, 420, s16, "pop", 0.3, { out: o16 });
    A(ownerTag(), 0, 220, s16 + 0.6, "pop", 0.3, { out: o16, live: (o, lt) => { const k = Math.min(3, Math.floor((lt - s16 - 1.2) / 0.7) + 1); o.userData.set(Math.max(0, k), Math.max(0, k)); } });
    // 17 banking = same
    let [s17, o17] = seg(17);
    A(ttl("AAJ KI BANKING = SAME", 88, C.ylw), 0, 420, s17, "pop", 0.3, { out: o17 });
    A(stone(240), -230, 120, s17 + 0.3, "pop", 0.35, { out: o17 });
    A(ttl("=", 140, CREAM, 200), 0, 120, s17 + 0.8, "pop", 0.3, { out: o17 });
    A(bankI(300), 230, 120, s17 + 1.1, "pop", 0.35, { out: o17 });
    // 18 $150T world money
    let [s18, o18] = seg(18);
    A(ttl("DUNIYA KA PAISA", 100, CREAM), 0, 430, s18, "pop", 0.3, { out: o18 });
    A(donut(520), 0, 120, s18 + 0.3, "pop", 0.35, { out: o18, live: (o) => o.userData.set(0, 0) });
    A(tag("JUNE 2026 · ESTIMATE", C.gry, 28, 0xffffff), 0, -200, s18 + 1.0, "pop", 0.3, { out: o18 });
    // 19 China ~35%
    let [s19, o19] = seg(19);
    A(donut(520), 0, 120, s19, "fade", 0.01, { out: o19, live: count(s19 + 0.2, 1.4, 35) });
    A(flagCHN(170), 300, 360, s19 + 0.6, "pop", 0.3, { out: o19 });
    A(ttl("~35% CHINA", 110, C.red), 0, -230, s19 + 1.2, "pop", 0.35, { out: o19, live: pulse });
    // 20 RE-HOOK: the real twist
    let [s20, o20] = seg(20);
    A(ttl("AB ASLI TWIST", 130, C.red), 0, 200, s20, "pop", 0.3, { out: o20, live: shake });
    A(burst(120, C.ylw, 14, "!", 0.9), 0, -50, s20 + 0.3, "pop", 0.3, { out: o20 });
    // 21 dollar backed by gold, $35/oz
    let [s21, o21] = seg(21);
    A(ttl("$  <->  GOLD", 110, C.ylw), 0, 420, s21, "pop", 0.3, { out: o21 });
    A(dollarNote(300), -280, 150, s21 + 0.3, "pop", 0.3, { out: o21 });
    A(chain(3), 0, 150, s21 + 0.8, "fade", 0.2, { out: o21 });
    A(goldBar(300), 280, 150, s21 + 1.1, "pop", 0.3, { out: o21 });
    A(tag("$35 = 1 OUNCE GOLD", C.ylw, 38), 0, -100, s21 + 1.8, "pop", 0.3, { out: o21 });
    // 22 15 Aug 1971 link broken (USA flag)
    let [s22, o22] = seg(22);
    A(dollarNote(300), -280, 260, s22, "fade", 0.01, { out: o22 });
    A(chain(3, true), 0, 260, s22, "fade", 0.01, { out: o22, live: shake });
    A(goldBar(300), 280, 260, s22, "fade", 0.01, { out: o22, live: (o, lt) => { o.position.x = 280 + Math.min(120, (lt - s22) * 80); } });
    A(flagUSA(220), -200, -20, s22 + 0.5, "pop", 0.3, { out: o22 });
    A(calendar(220, "AUG", "15", "#ff4d6d", "1971"), 200, -20, s22 + 1.0, "pop", 0.35, { out: o22 });
    A(tag("LINK TOD DIYA", C.red, 40, 0xffffff), 0, 430, s22 + 1.6, "pop", 0.3, { out: o22 });
    // 23 money became a promise
    let [s23, o23] = seg(23);
    A(ttl("SIRF EK PROMISE", 110, C.ylw), 0, 420, s23, "pop", 0.3, { out: o23 });
    A(iou(460), 0, 130, s23 + 0.3, "pop", 0.35, { out: o23, live: (o, lt) => { o.rotation.z = 0.04 * Math.sin(lt * 3); } });
    // 24 fiat money
    let [s24, o24] = seg(24);
    A(burst(260, C.teal, 18, "FIAT\nMONEY", 0.3), 0, 140, s24, "pop", 0.35, { out: o24, live: (o, lt) => { o.rotation.z = lt * 0.3; } });
    // 25-26 $1 in 1971 -> ~$8 today
    let [s25, o25] = seg(25);
    A(ttl("1971", 130, CREAM), 0, 420, s25, "pop", 0.3, { out: o25 });
    A(basket(360), 0, 120, s25 + 0.3, "pop", 0.35, { out: o25 });
    A(tag("$1", C.teal, 60), 230, 220, s25 + 0.8, "pop", 0.3, { out: o25 });
    let [s26, o26] = seg(26);
    A(ttl("AAJ", 130, CREAM), 0, 420, s26, "pop", 0.3, { out: o26 });
    A(basket(360), 0, 120, s26, "fade", 0.01, { out: o26 });
    A(counter(500, 200, 150, C.red, "~$", ""), 230, 230, s26 + 0.3, "pop", 0.3, { out: o26, live: count(s26 + 0.3, 1.2, 8) });
    A(txa("US CPI · $1 (1971) ≈ $8.25 (2026)", 30, C.dim, { w: 800 }), 0, -180, s26 + 1.0, "fade", 0.3, { out: o26 });
    // 27 same money, value fell
    let [s27, o27] = seg(27);
    A(ttl("PAISA WAHI", 110, CREAM), 0, 300, s27, "pop", 0.3, { out: o27 });
    A(ttl("VALUE GIR GAYI", 110, C.red), 0, 140, s27 + 0.6, "pop", 0.3, { out: o27, live: shake });
    A(arrow(220, C.red, 18), 0, -60, s27 + 1.0, "fade", 0.2, { out: o27, live: (o) => { o.rotation.z = -Math.PI / 2; } });
    // 28 Bitcoin 2009
    let [s28, o28] = seg(28);
    A(ttl("ISILIYE 2009 MEIN", 96, CREAM), 0, 430, s28, "pop", 0.3, { out: o28 });
    A(btc(300), 0, 150, s28 + 0.4, "pop", 0.4, { out: o28, live: (o, lt) => { o.rotation.y = 0; o.scale.x = Math.cos(lt * 3); } });
    A(ttl("BITCOIN", 110, 0xf7931a), 0, -90, s28 + 0.8, "pop", 0.3, { out: o28 });
    // 29 fixed supply 21M
    let [s29, o29] = seg(29);
    A(ttl("SUPPLY FIXED", 110, 0xf7931a), 0, 430, s29, "pop", 0.3, { out: o29 });
    A(jar(), -150, 80, s29 + 0.3, "fade", 0.2, { out: o29, live: count(s29 + 0.3, 1.5, 24) });
    A(lock(180), 230, 160, s29 + 1.2, "pop", 0.3, { out: o29 });
    A(tag("MAX 21 MILLION", C.ylw, 38), 230, 0, s29 + 1.6, "pop", 0.3, { out: o29 });
    A(tag("KOI SARKAR PRINT NAHI KAR SAKTI", C.teal, 28), 0, -230, s29 + 2.4, "pop", 0.3, { out: o29 });
    // 30 CTA: bank or bitcoin
    let [s30, o30] = seg(30);
    A(ttl("TRUST KISPE?", 120, CREAM), 0, 430, s30, "pop", 0.3, { out: o30 });
    A(choice("BANK", "#5b8cff", "₹"), -190, 180, s30 + 0.5, "pop", 0.3, { out: o30 });
    A(choice("BITCOIN", "#f7931a", "₿"), 190, 180, s30 + 0.8, "pop", 0.3, { out: o30 });
    A(tag("COMMENT MEIN BATAO ↓", C.ylw, 38), 0, -60, s30 + 1.4, "pop", 0.3, { out: o30, live: pulse });
    // 31 follow
    let [s31] = seg(31);
    A(ttl("AISE MONEY SECRETS", 92, CREAM), 0, 430, s31, "pop", 0.3);
    A(burst(230, GRN, 18, "FOLLOW", 0.34), 0, 170, s31 + 0.4, "pop", 0.45, { live: (o, lt) => { o.rotation.z = lt * 0.4; } });
    A(ttl("TRADERS STATION", 110, GRN), 0, -130, s31 + 1.0, "pop", 0.4);
    return S; };

  SC.cover = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 150, ...r); styleMid(S, L, true);
    A(ttl("92% PAISA", 150, CREAM), 0, 420, 0, "fade", 0.01);
    A(ttl("EXIST HI NAHI KARTA?", 92, C.red), 0, 270, 0, "fade", 0.01);
    A(stone(300), -170, 20, 0, "fade", 0.01);
    A(btc(200), 220, 40, 0, "fade", 0.01);
    A(tag("PATTHAR SE BITCOIN TAK", C.ylw, 40), 0, -240, 0, "fade", 0.01);
    return S; };
  return SC;
}
