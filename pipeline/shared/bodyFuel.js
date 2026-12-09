  // 10 Dec 2026 reel: SBI Card 1% fuel / transport fee (microgame, safe-zone layout). Local y: 0 = world 180 (screen y 950); band +-410.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  // --- relatable illustrations (canvas) ---
  const creditCard = (w, h) => plane(cvs(w, h, (g) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#1f4fd8"); gr.addColorStop(1, "#0a1f6b"); g.fillStyle = gr; rr(g, 4, 4, w - 8, h - 8, 28); g.fill(); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 4; g.stroke(); g.fillStyle = "#e6b840"; rr(g, w * 0.08, h * 0.3, w * 0.17, h * 0.2, 8); g.fill(); g.strokeStyle = "#8a6a10"; g.lineWidth = 2; g.stroke(); g.fillStyle = "#fff"; g.font = `700 ${h * 0.11}px Poppins`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("SBI CARD", w * 0.08, h * 0.14); g.font = `700 ${h * 0.1}px Poppins`; g.fillText("•••• •••• •••• 2026", w * 0.08, h * 0.72); g.fillStyle = "#ff4d6d"; g.beginPath(); g.arc(w * 0.82, h * 0.82, h * 0.1, 0, TAU); g.fill(); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w * 0.9, h * 0.82, h * 0.1, 0, TAU); g.fill(); }), w, h);
  const pump = (s) => plane(cvs(s, s * 1.2, (g, w, h) => { g.fillStyle = "#5b8cff"; rr(g, w * 0.14, h * 0.08, w * 0.5, h * 0.82, 18); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#0b2a2a"; rr(g, w * 0.22, h * 0.16, w * 0.34, h * 0.2, 8); g.fill(); g.fillStyle = "#2ee6c0"; g.font = `700 ${h * 0.11}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w * 0.39, h * 0.27); g.fillStyle = "#2a3550"; g.fillRect(w * 0.06, h * 0.9, w * 0.66, h * 0.07); g.strokeStyle = "#ffc933"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(w * 0.64, h * 0.4); g.quadraticCurveTo(w * 0.92, h * 0.4, w * 0.9, h * 0.7); g.stroke(); g.fillStyle = "#ffc933"; g.fillRect(w * 0.84, h * 0.66, w * 0.14, h * 0.14); }), s, s * 1.2);
  const calendar = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, 10, 30, w - 20, h - 40, 24); g.fill(); g.fillStyle = "#ff4d6d"; rr(g, 10, 30, w - 20, h * 0.26, 24); g.fill(); g.fillRect(10, 30 + h * 0.13, w - 20, h * 0.13); g.fillStyle = "#fff"; g.font = `700 ${h * 0.14}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("DEC 2026", w / 2, 30 + h * 0.13); g.fillStyle = "#0b1426"; g.font = `400 ${h * 0.46}px Anton, Poppins`; g.fillText("1", w / 2, h * 0.64); g.fillStyle = "#93a0be"; g.fillRect(w * 0.22, 4, 14, 44); g.fillRect(w * 0.78 - 14, 4, 14, 44); }), s, s);
  const metro = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#2ee6c0"; rr(g, w * 0.14, h * 0.12, w * 0.72, h * 0.62, 30); g.fill(); g.fillStyle = "#06101c"; rr(g, w * 0.22, h * 0.2, w * 0.56, h * 0.26, 10); g.fill(); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w * 0.3, h * 0.6, w * 0.05, 0, TAU); g.arc(w * 0.7, h * 0.6, w * 0.05, 0, TAU); g.fill(); g.strokeStyle = "#93a0be"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(w * 0.2, h * 0.88); g.lineTo(w * 0.34, h * 0.74); g.moveTo(w * 0.8, h * 0.88); g.lineTo(w * 0.66, h * 0.74); g.stroke(); }), s, s);
  const toll = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#93a0be"; g.fillRect(w * 0.14, h * 0.2, w * 0.1, h * 0.7); g.fillStyle = "#2a3550"; rr(g, w * 0.04, h * 0.62, w * 0.3, h * 0.3, 8); g.fill(); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? "#fff" : "#ff4d6d"; g.fillRect(w * (0.24 + i * 0.12), h * 0.28, w * 0.12, h * 0.1); } g.strokeStyle = "#ffc933"; g.lineWidth = 6; g.strokeRect(w * 0.24, h * 0.28, w * 0.72, h * 0.1); }), s, s);
  const bus = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; rr(g, w * 0.08, h * 0.22, w * 0.84, h * 0.5, 26); g.fill(); g.fillStyle = "#06101c"; for (let i = 0; i < 4; i++) g.fillRect(w * (0.14 + i * 0.19), h * 0.3, w * 0.15, h * 0.17); g.fillStyle = "#06101c"; g.beginPath(); g.arc(w * 0.28, h * 0.74, w * 0.08, 0, TAU); g.arc(w * 0.72, h * 0.74, w * 0.08, 0, TAU); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(w * 0.28, h * 0.74, w * 0.035, 0, TAU); g.arc(w * 0.72, h * 0.74, w * 0.035, 0, TAU); g.fill(); }), s, s);
  const coinI = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 8; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h / 2 + 4); }), s, s);
  const counter = (w, h, size, color, prefix = "₹") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(color); g.shadowBlur = 30; g.fillStyle = hex(color); g.fillText(prefix + fmtIN(v), W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  const bar = (S, A, s, o, y, grow, col) => { A(rect(760, 64, C.gry), 0, y, s, "fade", 0.2, { out: o }); const f = rect(1, 64, col); A(f, -380, y, s, "fade", 0.1, { out: o, z: 2, live: (ob, lt) => { const q = eo((lt - s - 0.3) / grow[0]); const len = Math.max(1, 760 * grow[1] * q); ob.scale.x = len; ob.position.x = -380 + len / 2; ob.material.color.setHex(len > 760 * 0.66 && col === C.teal ? C.red : col); } }); A(rect(8, 110, C.ylw), -380 + 760 * 0.66, y, s + 0.4, "pop", 0.3, { out: o, z: 3 }); };

  SC.main = (s) => { const S = stage(C.red); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMicroSafe(S, L);
    // 0 STAKES
    let [s0, o0] = seg(0);
    A(counter(900, 340, 300, C.red), 0, 270, 0, "pop", 0.35, { out: o0, live: count(0.2, 1.6, 600) });
    A(txa("KA JHATKA", 110, C.wht, { w: 1000 }), 0, 70, 0.5, "pop", 0.4, { out: o0 });
    A(pump(240), -270, -190, 1.2, "pop", 0.4, { out: o0 });
    A(creditCard(480, 300), 120, -190, 1.9, "pop", 0.45, { out: o0, live: (o, lt) => { o.rotation.z = -0.1 + 0.02 * Math.sin(lt * 3); } });
    A(stamp("FEE ALERT", C.red, 56, -0.12), 160, -370, 3.0, "pop", 0.4, { out: o0 });
    // 1 BIG QUESTION
    let [s1, o1] = seg(1);
    A(calendar(340), -200, 200, s1, "pop", 0.45, { out: o1 });
    A(txa("?", 420, C.ylw, { w: 600, glow: C.ylw }), 190, 190, s1 + 0.5, "pop", 0.4, { out: o1, live: pulse });
    A(pill("KYA BADLA?", C.teal, 50), 0, -90, s1 + 1.0, "pop", 0.4, { out: o1 });
    A(pill("KAUN FASEGA?", C.red, 50), 0, -230, s1 + 1.7, "pop", 0.4, { out: o1, live: pulse });
    // 2 threshold
    let [s2, o2] = seg(2);
    A(txa("1 BILLING CYCLE", 100, C.wht, { w: 1040 }), 0, 360, s2, "pop", 0.4, { out: o2 });
    A(pump(190), -280, 70, s2 + 0.5, "pop", 0.4, { out: o2 });
    bar(S, A, s2 + 0.6, o2, -100, [2.2, 0.88], C.teal);
    A(txa("₹50,000", 100, C.ylw, { w: 700, glow: C.ylw }), 122, 20, s2 + 1.2, "pop", 0.4, { out: o2 });
    A(txa("₹50,000+", 190, C.ylw, { w: 1000, glow: C.ylw }), 0, -260, s2 + 3.0, "pop", 0.45, { out: o2, live: pulse });
    // 3 HEAD FAKE (obvious answer A)
    let [s3, o3] = seg(3);
    A(txa("SIRF UPAR KE PAISE PAR?", 70, C.wht, { w: 1040 }), 0, 360, s3, "pop", 0.4, { out: o3 });
    A(rect(760, 64, C.gry), 0, 160, s3 + 0.2, "fade", 0.2, { out: o3 });
    A(rect(760 * 0.66, 64, C.teal, 0.35), -380 + 760 * 0.33, 160, s3 + 0.3, "fade", 0.2, { out: o3, z: 1 });
    A(rect(760 * 0.34, 64, C.ylw), -380 + 760 * 0.66 + 760 * 0.17, 160, s3 + 0.7, "pop", 0.3, { out: o3, z: 2, live: pulse });
    A(arrow(90, C.ylw, 16), 190, 60, s3 + 1.0, "pop", 0.35, { out: o3, live: (o) => { o.rotation.z = Math.PI / 2; } });
    A(pill("50,000 SE UPAR WALA HISSA", C.ylw, 34), 20, -60, s3 + 1.4, "pop", 0.4, { out: o3 });
    A(tick(C.teal, 120), 0, -230, s3 + 2.0, "pop", 0.4, { out: o3, live: (o) => { o.material.opacity = 0.7; } });
    // 4 HEAD FAKE reveal (B)
    let [s4, o4] = seg(4);
    A(stamp("PAR...", C.red, 90, -0.06), 0, 380, s4, "pop", 0.4, { out: o4 });
    A(rect(760, 64, C.gry), 0, 230, s4 + 0.3, "fade", 0.2, { out: o4 });
    const rf = rect(1, 64, C.red); A(rf, -380, 230, s4 + 0.3, "fade", 0.1, { out: o4, z: 2, live: (o, lt) => { const q = eo((lt - s4 - 0.5) / 0.9); const len = Math.max(1, 760 * q); o.scale.x = len; o.position.x = -380 + len / 2; } });
    A(txa("1%", 420, C.red, { w: 1000, glow: C.red }), 0, 20, s4 + 1.2, "pop", 0.4, { out: o4, live: pulse });
    A(txa("POORE FUEL KHARCHE PAR", 66, C.wht, { w: 1040 }), 0, -210, s4 + 2.0, "pop", 0.4, { out: o4 });
    A(pill("SIRF UPAR WALE PAR NAHI", C.gry, 32, C.wht), 0, -330, s4 + 3.0, "pop", 0.4, { out: o4 });
    // 5 example 60,000 -> 600
    let [s5, o5] = seg(5);
    A(pill("EXAMPLE", C.gry, 30, C.wht), 0, 400, s5, "pop", 0.35, { out: o5 });
    A(bigcard(380, 230, [{ t: "FUEL KHARCHA", s: 30, c: C.dim, y: 60 }, { t: "₹60,000", s: 96, f: "A", c: C.ylw, y: 150 }], { edge: C.ylw }), -200, 240, s5 + 0.2, "pop", 0.45, { out: o5 });
    A(arrow(80, C.teal, 16), 60, 240, s5 + 0.9, "pop", 0.35, { out: o5 });
    A(bigcard(280, 230, [{ t: "1% FEE", s: 30, c: C.dim, y: 60 }, { t: "₹600", s: 96, f: "A", c: C.red, y: 150 }], { edge: C.red }), 270, 240, s5 + 1.3, "pop", 0.45, { out: o5 });
    A(counter(900, 300, 240, C.red), 0, -40, s5 + 1.8, "pop", 0.4, { out: o5, live: count(s5 + 1.9, 1.2, 600) });
    A(txa("ISME TAX ALAG", 64, C.dim, { w: 1040 }), 0, -240, s5 + 2.8, "pop", 0.4, { out: o5 });
    // 6 RE-HOOK
    let [s6, o6] = seg(6);
    A(txa("SIRF PETROL?", 140, C.wht, { w: 1040 }), 0, 300, s6, "pop", 0.4, { out: o6 });
    A(pump(250), 0, 10, s6 + 0.4, "pop", 0.4, { out: o6 });
    A(crossI(C.red, 220), 0, 10, s6 + 1.0, "pop", 0.35, { out: o6 });
    A(txa("NAHI!", 200, C.red, { w: 800, glow: C.red }), 0, -240, s6 + 1.5, "pop", 0.4, { out: o6 });
    // 7 transport
    let [s7, o7] = seg(7);
    A(txa("TRANSPORT PAR BHI", 80, C.wht, { w: 1040 }), 0, 370, s7, "pop", 0.4, { out: o7 });
    const tc = (x, lab, ic, t) => { A(bigcard(250, 330, [{ t: lab, s: 36, c: C.wht, y: 285 }], { edge: C.teal }), x, 130, t, "pop", 0.45, { out: o7 }); A(ic(190), x, 170, t + 0.1, "pop", 0.4, { out: o7 }); };
    tc(-270, "METRO", metro, s7 + 0.3); tc(0, "TOLL", toll, s7 + 1.3); tc(270, "BUS", bus, s7 + 2.2);
    A(txa("+1%", 240, C.red, { w: 800, glow: C.red }), 0, -170, s7 + 3.0, "pop", 0.4, { out: o7, live: pulse });
    A(pill("REPORTS KE MUTABIQ", C.gry, 30, C.wht), 0, -340, s7 + 3.6, "pop", 0.4, { out: o7 });
    // 8 limit 30,000
    let [s8, o8] = seg(8);
    A(txa("EK PAYMENT", 100, C.wht, { w: 1040 }), 0, 340, s8, "pop", 0.4, { out: o8 });
    A(txa("₹30,000+", 210, C.ylw, { w: 1000, glow: C.ylw }), 0, 130, s8 + 0.5, "pop", 0.45, { out: o8, live: pulse });
    A(pill("HAR PAYMENT ALAG GINA JAATA HAI", C.teal, 32), 0, -80, s8 + 1.6, "pop", 0.4, { out: o8 });
    A(note(300, 150, 0x2e8b57, "500", false), -140, -260, s8 + 2.1, "pop", 0.4, { out: o8 });
    A(coinI(110), 120, -260, s8 + 2.4, "pop", 0.35, { out: o8 });
    // 9 example 35,000 -> 350
    let [s9, o9] = seg(9);
    A(pill("EXAMPLE", C.gry, 30, C.wht), 0, 400, s9, "pop", 0.35, { out: o9 });
    A(bigcard(380, 230, [{ t: "PAYMENT", s: 30, c: C.dim, y: 60 }, { t: "₹35,000", s: 96, f: "A", c: C.ylw, y: 150 }], { edge: C.ylw }), -200, 190, s9 + 0.1, "pop", 0.45, { out: o9 });
    A(bigcard(280, 230, [{ t: "1% FEE", s: 30, c: C.dim, y: 60 }, { t: "₹350", s: 96, f: "A", c: C.red, y: 150 }], { edge: C.red }), 270, 190, s9 + 0.9, "pop", 0.45, { out: o9 });
    A(stamp("FEE", C.red, 70, -0.1), 0, -110, s9 + 1.5, "pop", 0.4, { out: o9 });
    // 10 relief
    let [s10, o10] = seg(10);
    A(txa("ROZ KA KHARCHA?", 110, C.wht, { w: 1040 }), 0, 350, s10, "pop", 0.4, { out: o10 });
    A(tick(C.teal, 180), 0, 140, s10 + 1.3, "pop", 0.4, { out: o10 });
    A(txa("ZYADATAR LOGON PAR", 66, C.teal, { w: 1040 }), 0, -30, s10 + 2.2, "pop", 0.4, { out: o10 });
    A(txa("ASAR NAHI PADEGA", 66, C.teal, { w: 1040 }), 0, -110, s10 + 3.0, "pop", 0.4, { out: o10 });
    A(pill("REPORTS KE HISAAB SE", C.gry, 30, C.wht), 0, -230, s10 + 3.8, "pop", 0.4, { out: o10 });
    A(coinI(100), -300, -340, s10 + 4.4, "pop", 0.35, { out: o10 }); A(coinI(100), 0, -340, s10 + 4.7, "pop", 0.35, { out: o10 }); A(coinI(100), 300, -340, s10 + 5.0, "pop", 0.35, { out: o10 });
    // 11 action
    let [s11, o11] = seg(11);
    A(txa("APNA FUEL BILL", 100, C.wht, { w: 1040 }), 0, 340, s11, "pop", 0.4, { out: o11 });
    A(pump(260), -250, 20, s11 + 0.4, "pop", 0.4, { out: o11 });
    A(txa("CHECK KARO", 90, C.teal, { w: 800 }), 150, 120, s11 + 0.9, "pop", 0.4, { out: o11 });
    A(pill("CYCLE KA TOTAL", C.ylw, 40), 150, -40, s11 + 1.5, "pop", 0.4, { out: o11 });
    A(txa("₹50,000 PAAR?", 80, C.red, { w: 900 }), 40, -230, s11 + 2.0, "pop", 0.4, { out: o11, live: pulse });
    // 12 CTA
    let [s12] = seg(12);
    A(txa("COMMENT", 120, C.wht, { w: 1000 }), 0, 360, s12, "pop", 0.4);
    A(txa("FUEL", 340, C.ylw, { w: 1000, glow: C.ylw }), 0, 150, s12 + 0.6, "pop", 0.45, { live: pulse });
    A(pill("FOLLOW  @traders_station____", C.ylw, 34), 0, -110, s12 + 2.2, "pop", 0.4);
    A(pill("SAVE", C.teal, 40), -170, -250, s12 + 3.0, "pop", 0.4);
    A(pill("DOST KO BHEJO", C.blue, 40, C.wht), 150, -250, s12 + 3.5, "pop", 0.4);
    return S; };
  SC.cover = (s) => { const S = stage(C.red); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMicroSafe(S, L, true);
    A(txa("SBI CARD", 110, C.wht, { w: 1000 }), 0, 395, 0, "fade", 0.01);
    A(txa("₹600", 320, C.red, { w: 1000, glow: C.red }), 0, 120, 0, "fade", 0.01);
    A(txa("FUEL FEE?", 150, C.ylw, { w: 1040 }), 0, -90, 0, "fade", 0.01);
    A(pill("1 DEC 2026 SE NAYA RULE", C.teal, 38), 0, -240, 0, "fade", 0.01);
    A(pump(150), -330, -330, 0, "fade", 0.01);
    return S; };
  return SC;
}
