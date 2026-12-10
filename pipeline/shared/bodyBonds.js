  // 10 Dec 2026 (6 PM) reel: RBI draft bank bonds framework vs FD. Midcentury-toon + microgame safe-zone. Local y: 0 = world 180.
  const calendar = (s, top = "DEC 2026", big = "1") => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, 10, 30, w - 20, h - 40, 24); g.fill(); g.fillStyle = "#ff4d6d"; rr(g, 10, 30, w - 20, h * 0.26, 24); g.fill(); g.fillRect(10, 30 + h * 0.13, w - 20, h * 0.13); g.fillStyle = "#fff"; g.font = `700 ${h * 0.14}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(top, w / 2, 30 + h * 0.13); g.fillStyle = "#0b1426"; g.font = `400 ${h * 0.46}px Anton, Poppins`; g.fillText(big, w / 2, h * 0.64); g.fillStyle = "#93a0be"; g.fillRect(w * 0.22, 4, 14, 44); g.fillRect(w * 0.78 - 14, 4, 14, 44); }), s, s);
  const coinI = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 8; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h / 2 + 4); }), s, s);
  const phone = (s, msg, col) => plane(cvs(s, s * 1.8, (g, w, h) => { g.fillStyle = "#1b2440"; rr(g, w * 0.12, 6, w * 0.76, h - 12, 34); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#06101c"; rr(g, w * 0.18, h * 0.07, w * 0.64, h * 0.86, 20); g.fill(); g.fillStyle = hex(col); rr(g, w * 0.22, h * 0.2, w * 0.56, h * 0.26, 14); g.fill(); g.fillStyle = "#06101c"; g.font = `700 ${w * 0.085}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(msg[0], w / 2, h * 0.29); g.fillText(msg[1], w / 2, h * 0.37); g.fillStyle = "#2a3550"; rr(g, w * 0.22, h * 0.52, w * 0.56, h * 0.08, 10); g.fill(); rr(g, w * 0.22, h * 0.64, w * 0.4, h * 0.08, 10); g.fill(); }), s, s * 1.8);
  const atm = (s) => plane(cvs(s, s * 1.15, (g, w, h) => { g.fillStyle = "#5b8cff"; rr(g, w * 0.1, h * 0.04, w * 0.8, h * 0.9, 22); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#06101c"; rr(g, w * 0.2, h * 0.12, w * 0.6, h * 0.3, 12); g.fill(); g.fillStyle = "#2ee6c0"; g.font = `700 ${h * 0.12}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ATM", w / 2, h * 0.27); g.fillStyle = "#2a3550"; rr(g, w * 0.2, h * 0.5, w * 0.6, h * 0.1, 8); g.fill(); g.fillStyle = "#ffc933"; rr(g, w * 0.3, h * 0.66, w * 0.4, h * 0.1, 6); g.fill(); g.fillStyle = "#2e8b57"; g.fillRect(w * 0.34, h * 0.62, w * 0.32, h * 0.06); }), s, s * 1.15);
  const piggy = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ff9ab8"; g.beginPath(); g.ellipse(w * 0.5, h * 0.55, w * 0.38, h * 0.28, 0, 0, TAU); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#ff9ab8"; g.beginPath(); g.moveTo(w * 0.28, h * 0.34); g.lineTo(w * 0.34, h * 0.14); g.lineTo(w * 0.46, h * 0.3); g.fill(); g.fillStyle = "#e0698f"; rr(g, w * 0.82, h * 0.48, w * 0.12, h * 0.14, 8); g.fill(); g.fillStyle = "#06101c"; g.beginPath(); g.arc(w * 0.7, h * 0.46, w * 0.025, 0, TAU); g.fill(); g.fillRect(w * 0.4, h * 0.3, w * 0.2, h * 0.04); g.fillStyle = "#ff9ab8"; g.fillRect(w * 0.28, h * 0.78, w * 0.08, h * 0.14); g.fillRect(w * 0.62, h * 0.78, w * 0.08, h * 0.14); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w * 0.5, h * 0.12, w * 0.07, 0, TAU); g.fill(); }), s, s);
  const doc = (s) => plane(cvs(s, s * 1.25, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, w * 0.12, 8, w * 0.76, h - 16, 18); g.fill(); g.fillStyle = "#5b8cff"; g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.1); g.fillStyle = "#93a0be"; for (let i = 0; i < 6; i++) g.fillRect(w * 0.18, h * (0.26 + i * 0.1), i % 2 ? w * 0.4 : w * 0.64, h * 0.04); g.fillStyle = "#ff4d6d"; g.fillRect(w * 0.6, h * 0.5, w * 0.2, h * 0.04); }), s, s * 1.25);
  const counter = (w, h, size, color, prefix = "₹") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(color); g.shadowBlur = 30; g.fillStyle = hex(color); g.fillText(prefix + fmtIN(v), W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  const bar = (A, s, o, y, frac, col, t) => { A(rect(760, 64, C.gry), 0, y, s, "fade", 0.2, { out: o }); const f = rect(1, 64, col); A(f, -380, y, s, "fade", 0.1, { out: o, z: 2, live: (ob, lt) => { const q = eo((lt - s - 0.3) / (t || 1.2)); const len = Math.max(1, 760 * frac * q); ob.scale.x = len; ob.position.x = -380 + len / 2; } }); };

  const bank = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.moveTo(w * 0.5, h * 0.06); g.lineTo(w * 0.94, h * 0.34); g.lineTo(w * 0.06, h * 0.34); g.closePath(); g.fill(); g.fillStyle = "#f4f6ff"; for (let i = 0; i < 4; i++) g.fillRect(w * (0.14 + i * 0.2), h * 0.4, w * 0.12, h * 0.4); g.fillStyle = "#2ee6c0"; g.fillRect(w * 0.06, h * 0.84, w * 0.88, h * 0.09); g.fillStyle = "#06101c"; g.font = `700 ${h * 0.14}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h * 0.24); }), s, s);
  const bond = (s, lab = "BANK BOND") => plane(cvs(s * 1.5, s, (g, w, h) => { g.fillStyle = "#f4efe0"; rr(g, 8, 8, w - 16, h - 16, 16); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 6; g.stroke(); g.strokeStyle = "#2ee6c0"; g.lineWidth = 3; rr(g, 26, 26, w - 52, h - 52, 10); g.stroke(); g.fillStyle = "#0b1426"; g.font = `400 ${h * 0.2}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(lab, w / 2, h * 0.34); g.fillStyle = "#93a0be"; g.fillRect(w * 0.2, h * 0.55, w * 0.6, h * 0.05); g.fillRect(w * 0.2, h * 0.68, w * 0.4, h * 0.05); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w * 0.78, h * 0.72, h * 0.12, 0, TAU); g.fill(); }), s * 1.5, s);
  const shield = (s) => plane(cvs(s, s * 1.15, (g, w, h) => { g.fillStyle = "#5b8cff"; g.beginPath(); g.moveTo(w * 0.5, h * 0.04); g.lineTo(w * 0.92, h * 0.2); g.lineTo(w * 0.86, h * 0.62); g.quadraticCurveTo(w * 0.8, h * 0.88, w * 0.5, h * 0.97); g.quadraticCurveTo(w * 0.2, h * 0.88, w * 0.14, h * 0.62); g.lineTo(w * 0.08, h * 0.2); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 6; g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 14; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(w * 0.3, h * 0.48); g.lineTo(w * 0.45, h * 0.64); g.lineTo(w * 0.72, h * 0.32); g.stroke(); }), s, s * 1.15);
  const chartDown = (w, h, col) => plane(cvs(w, h, (g) => { g.strokeStyle = hex(col); g.lineWidth = 14; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(30, h * 0.15); g.lineTo(w * 0.3, h * 0.35); g.lineTo(w * 0.5, h * 0.3); g.lineTo(w * 0.72, h * 0.62); g.lineTo(w - 70, h * 0.82); g.stroke(); g.fillStyle = hex(col); g.beginPath(); g.moveTo(w - 20, h * 0.9); g.lineTo(w - 110, h * 0.88); g.lineTo(w - 50, h * 0.7); g.closePath(); g.fill(); }), w, h);
  const lock = (s) => plane(cvs(s, s, (g, w, h) => { g.strokeStyle = "#ffc933"; g.lineWidth = w * 0.09; g.beginPath(); g.arc(w / 2, h * 0.38, w * 0.2, Math.PI, 0); g.stroke(); g.fillStyle = "#2ee6c0"; rr(g, w * 0.2, h * 0.4, w * 0.6, h * 0.5, 14); g.fill(); g.fillStyle = "#06101c"; g.beginPath(); g.arc(w / 2, h * 0.62, w * 0.07, 0, TAU); g.fill(); g.fillRect(w * 0.47, h * 0.62, w * 0.06, h * 0.14); }), s, s);

  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const TT = (A, s, o, t) => A(txa(t, t.length > 12 ? 90 : 100, C.wht, { w: 1040 }), 0, 370, s, "pop", 0.4, { out: o });

  SC.main = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMid(S, L);
    // 0 STAKES
    let [s0, o0] = seg(0);
    A(txa("FD MEIN PAISA?", 120, C.wht, { w: 1040 }), 0, 360, 0, "pop", 0.35, { out: o0 });
    A(bank(300), -230, 80, 0.5, "pop", 0.45, { out: o0 });
    A(piggy(240), 230, 80, 1.0, "pop", 0.45, { out: o0 });
    A(stamp("1 APR 2027", C.red, 64, -0.08), 0, -230, 1.8, "pop", 0.4, { out: o0 });
    A(coinI(100), -380, -330, 2.4, "pop", 0.35, { out: o0 }); A(coinI(100), 380, -330, 2.6, "pop", 0.35, { out: o0 });
    // 1 BIG QUESTION
    let [s1, o1] = seg(1);
    TT(A, s1, o1, "BANK BONDS?");
    A(bank(260), -260, 120, s1 + 0.4, "pop", 0.45, { out: o1 });
    A(arrow(120, C.teal, 18), -20, 120, s1 + 0.9, "pop", 0.35, { out: o1 });
    A(bond(190), 250, 120, s1 + 1.3, "pop", 0.45, { out: o1 });
    A(txa("FD RATE GIREGA?", 100, C.ylw, { w: 1040, glow: C.ylw }), 0, -190, s1 + 2.0, "pop", 0.45, { out: o1, live: pulse });
    A(pill("RBI DRAFT", C.gry, 34, C.wht), 0, -330, s1 + 3.0, "pop", 0.4, { out: o1 });
    // 2 draft not final
    let [s2, o2] = seg(2);
    TT(A, s2, o2, "RBI DRAFT");
    A(doc(280), -230, 100, s2 + 0.4, "pop", 0.45, { out: o2 });
    A(calendar(240, "DEC 2026", "4"), 150, 120, s2 + 1.0, "pop", 0.45, { out: o2 });
    A(stamp("FINAL NAHI", C.red, 80, -0.08), 0, -200, s2 + 1.9, "pop", 0.4, { out: o2 });
    A(pill("COMMENTS TAK 25 DEC", C.gry, 32, C.wht), 0, -340, s2 + 2.4, "pop", 0.4, { out: o2 });
    // 3 HEAD FAKE A
    let [s3, o3] = seg(3);
    TT(A, s3, o3, "AAM SOCH");
    A(bond(200), -260, 200, s3 + 0.4, "pop", 0.45, { out: o3 });
    A(arrow(100, C.red, 16), 0, 200, s3 + 0.9, "pop", 0.35, { out: o3 });
    A(txa("FD", 170, C.wht, { w: 500 }), 230, 220, s3 + 1.3, "pop", 0.4, { out: o3 });
    A(chartDown(520, 300, C.red), 0, -90, s3 + 1.8, "pop", 0.45, { out: o3 });
    A(pill("RATE GIREGA?", C.red, 40, C.wht), 0, -320, s3 + 2.5, "pop", 0.4, { out: o3 });
    // 4 HEAD FAKE B
    let [s4, o4] = seg(4);
    A(stamp("PAR...", C.red, 110, -0.06), 0, 370, s4, "pop", 0.4, { out: o4 });
    A(chartDown(420, 250, C.dim), -150, 100, s4 + 0.6, "pop", 0.4, { out: o4 });
    A(crossI(C.red, 300), -150, 100, s4 + 1.1, "pop", 0.4, { out: o4 });
    A(txa("RATE CUT", 110, C.wht, { w: 600 }), 190, 150, s4 + 1.5, "pop", 0.4, { out: o4 });
    A(txa("KA ZIKR NAHI", 100, C.teal, { w: 800, glow: C.teal }), 100, 20, s4 + 2.0, "pop", 0.4, { out: o4 });
    A(pill("RBI DRAFT MEIN", C.gry, 36, C.wht), 0, -230, s4 + 2.6, "pop", 0.4, { out: o4 });
    // 5 who buys
    let [s5, o5] = seg(5);
    TT(A, s5, o5, "KAUN KHAREEDEGA?");
    A(bond(190), -270, 190, s5 + 0.4, "pop", 0.45, { out: o5 });
    A(bank(200), 0, 190, s5 + 1.0, "pop", 0.45, { out: o5 });
    A(pill("BADE INSTITUTIONS", C.blue, 34, C.wht), 0, 30, s5 + 1.6, "pop", 0.4, { out: o5 });
    A(txa("MIN ₹1 CRORE", 130, C.ylw, { w: 1000, glow: C.ylw }), 0, -110, s5 + 2.4, "pop", 0.45, { out: o5, live: pulse });
    A(note(250, 125, 0x2e8b57, "500", false), -230, -300, s5 + 3.2, "pop", 0.4, { out: o5 }); A(note(250, 125, 0x2e8b57, "500", false), 230, -310, s5 + 3.5, "pop", 0.4, { out: o5 });
    // 6 RE-HOOK
    let [s6, o6] = seg(6);
    TT(A, s6, o6, "PURANI FD?");
    A(doc(300), -200, 90, s6 + 0.4, "pop", 0.45, { out: o6 });
    A(txa("?", 380, C.ylw, { w: 500, glow: C.ylw }), 200, 90, s6 + 1.0, "pop", 0.45, { out: o6, live: pulse });
    A(pill("KYA HOGA?", C.red, 40, C.wht), 0, -200, s6 + 1.8, "pop", 0.4, { out: o6 });
    // 7 fixed FD continues
    let [s7, o7] = seg(7);
    TT(A, s7, o7, "FIXED RATE FD");
    A(doc(250), -270, 130, s7 + 0.4, "pop", 0.45, { out: o7 });
    A(lock(170), -270, -110, s7 + 0.8, "pop", 0.4, { out: o7 });
    A(calendar(230, "MATURITY", "✓"), 150, 130, s7 + 1.2, "pop", 0.45, { out: o7 });
    bar(A, s7 + 1.6, o7, -170, 1.0, C.teal, 1.2);
    A(pill("CONTRACT RATE TAK", C.teal, 36), 0, -300, s7 + 2.6, "pop", 0.4, { out: o7 });
    // 8 insurance
    let [s8, o8] = seg(8);
    TT(A, s8, o8, "DEPOSIT INSURANCE");
    A(shield(290), -250, 110, s8 + 0.4, "pop", 0.45, { out: o8 });
    A(counter(560, 240, 130, C.ylw), 190, 150, s8 + 0.9, "pop", 0.4, { out: o8, live: count(s8 + 1.0, 1.3, 500000) });
    A(pill("PER BANK, PER PERSON", C.blue, 32, C.wht), 150, 10, s8 + 1.8, "pop", 0.4, { out: o8 });
    A(bank(170), -330, -250, s8 + 2.4, "pop", 0.4, { out: o8 }); A(bank(170), 330, -250, s8 + 2.7, "pop", 0.4, { out: o8 });
    A(pill("HAR BANK ALAG", C.gry, 32, C.wht), 0, -330, s8 + 3.0, "pop", 0.4, { out: o8 });
    // 9 re-hook: new rate drivers
    let [s9, o9] = seg(9);
    TT(A, s9, o9, "NAYA RATE KYA?");
    A(bigcard(760, 150, [{ t: "BOND YIELD", s: 70, f: "A", c: C.teal }], { edge: C.teal }), 0, 230, s9 + 0.4, "pop", 0.45, { out: o9 });
    A(bigcard(760, 150, [{ t: "LIQUIDITY", s: 70, f: "A", c: C.ylw }], { edge: C.ylw }), 0, 50, s9 + 1.1, "pop", 0.45, { out: o9 });
    A(bigcard(760, 150, [{ t: "BANK KI ZAROORAT", s: 64, f: "A", c: C.org }], { edge: C.org }), 0, -130, s9 + 1.8, "pop", 0.45, { out: o9 });
    A(pill("YE TAY KARENGE", C.gry, 34, C.wht), 0, -300, s9 + 2.5, "pop", 0.4, { out: o9 });
    // 10 timeline
    let [s10, o10] = seg(10);
    TT(A, s10, o10, "ABHI KYA KAREIN?");
    A(calendar(250, "COMMENTS", "25"), -240, 110, s10 + 0.4, "pop", 0.45, { out: o10 });
    A(calendar(250, "PROPOSED", "1 APR"), 120, 110, s10 + 1.0, "pop", 0.45, { out: o10 });
    A(stamp("FINAL BAAD MEIN", C.red, 60, -0.06), 0, -170, s10 + 1.9, "pop", 0.4, { out: o10 });
    A(pill("DRAFT PADHO, PANIC NAHI", C.teal, 34), 0, -320, s10 + 2.8, "pop", 0.4, { out: o10 });
    // 11 CTA
    let [s11] = seg(11);
    A(txa("COMMENT", 120, C.wht, { w: 1000 }), 0, 360, s11, "pop", 0.4);
    A(txa("FD", 380, C.ylw, { w: 1000, glow: C.ylw }), 0, 110, s11 + 0.6, "pop", 0.45, { live: pulse });
    A(pill("FOLLOW  @traders_station____", C.ylw, 34), 0, -110, s11 + 1.6, "pop", 0.4);
    A(pill("SAVE", C.teal, 40), -170, -250, s11 + 2.2, "pop", 0.4);
    A(pill("DOST KO BHEJO", C.blue, 40, C.wht), 150, -250, s11 + 2.7, "pop", 0.4);
    return S; };
  SC.cover = (s) => { const S = stage(C.teal); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMid(S, L, true);
    A(txa("BANK BONDS", 120, C.wht, { w: 1040 }), 0, 395, 0, "fade", 0.01);
    A(txa("FD RATE", 250, C.ylw, { w: 1000, glow: C.ylw }), 0, 150, 0, "fade", 0.01);
    A(txa("GIREGA?", 230, C.red, { w: 1040, glow: C.red }), 0, -90, 0, "fade", 0.01);
    A(pill("RBI DRAFT 4 DEC 2026", C.teal, 36), 0, -250, 0, "fade", 0.01);
    return S; };
  return SC;
}
