  // 9 Dec 2026 (6 PM) reel: ICICI savings account cash + failed ECS charges from 1 Dec 2026. Microgame safe-zone. Local y: 0 = world 180.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const calendar = (s, top = "DEC 2026", big = "1") => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, 10, 30, w - 20, h - 40, 24); g.fill(); g.fillStyle = "#ff4d6d"; rr(g, 10, 30, w - 20, h * 0.26, 24); g.fill(); g.fillRect(10, 30 + h * 0.13, w - 20, h * 0.13); g.fillStyle = "#fff"; g.font = `700 ${h * 0.14}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(top, w / 2, 30 + h * 0.13); g.fillStyle = "#0b1426"; g.font = `400 ${h * 0.46}px Anton, Poppins`; g.fillText(big, w / 2, h * 0.64); g.fillStyle = "#93a0be"; g.fillRect(w * 0.22, 4, 14, 44); g.fillRect(w * 0.78 - 14, 4, 14, 44); }), s, s);
  const coinI = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 8; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h / 2 + 4); }), s, s);
  const phone = (s, msg, col) => plane(cvs(s, s * 1.8, (g, w, h) => { g.fillStyle = "#1b2440"; rr(g, w * 0.12, 6, w * 0.76, h - 12, 34); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#06101c"; rr(g, w * 0.18, h * 0.07, w * 0.64, h * 0.86, 20); g.fill(); g.fillStyle = hex(col); rr(g, w * 0.22, h * 0.2, w * 0.56, h * 0.26, 14); g.fill(); g.fillStyle = "#06101c"; g.font = `700 ${w * 0.085}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(msg[0], w / 2, h * 0.29); g.fillText(msg[1], w / 2, h * 0.37); g.fillStyle = "#2a3550"; rr(g, w * 0.22, h * 0.52, w * 0.56, h * 0.08, 10); g.fill(); rr(g, w * 0.22, h * 0.64, w * 0.4, h * 0.08, 10); g.fill(); }), s, s * 1.8);
  const atm = (s) => plane(cvs(s, s * 1.15, (g, w, h) => { g.fillStyle = "#5b8cff"; rr(g, w * 0.1, h * 0.04, w * 0.8, h * 0.9, 22); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#06101c"; rr(g, w * 0.2, h * 0.12, w * 0.6, h * 0.3, 12); g.fill(); g.fillStyle = "#2ee6c0"; g.font = `700 ${h * 0.12}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ATM", w / 2, h * 0.27); g.fillStyle = "#2a3550"; rr(g, w * 0.2, h * 0.5, w * 0.6, h * 0.1, 8); g.fill(); g.fillStyle = "#ffc933"; rr(g, w * 0.3, h * 0.66, w * 0.4, h * 0.1, 6); g.fill(); g.fillStyle = "#2e8b57"; g.fillRect(w * 0.34, h * 0.62, w * 0.32, h * 0.06); }), s, s * 1.15);
  const piggy = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ff9ab8"; g.beginPath(); g.ellipse(w * 0.5, h * 0.55, w * 0.38, h * 0.28, 0, 0, TAU); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#ff9ab8"; g.beginPath(); g.moveTo(w * 0.28, h * 0.34); g.lineTo(w * 0.34, h * 0.14); g.lineTo(w * 0.46, h * 0.3); g.fill(); g.fillStyle = "#e0698f"; rr(g, w * 0.82, h * 0.48, w * 0.12, h * 0.14, 8); g.fill(); g.fillStyle = "#06101c"; g.beginPath(); g.arc(w * 0.7, h * 0.46, w * 0.025, 0, TAU); g.fill(); g.fillRect(w * 0.4, h * 0.3, w * 0.2, h * 0.04); g.fillStyle = "#ff9ab8"; g.fillRect(w * 0.28, h * 0.78, w * 0.08, h * 0.14); g.fillRect(w * 0.62, h * 0.78, w * 0.08, h * 0.14); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w * 0.5, h * 0.12, w * 0.07, 0, TAU); g.fill(); }), s, s);
  const doc = (s) => plane(cvs(s, s * 1.25, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, w * 0.12, 8, w * 0.76, h - 16, 18); g.fill(); g.fillStyle = "#5b8cff"; g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.1); g.fillStyle = "#93a0be"; for (let i = 0; i < 6; i++) g.fillRect(w * 0.18, h * (0.26 + i * 0.1), i % 2 ? w * 0.4 : w * 0.64, h * 0.04); g.fillStyle = "#ff4d6d"; g.fillRect(w * 0.6, h * 0.5, w * 0.2, h * 0.04); }), s, s * 1.25);
  const counter = (w, h, size, color, prefix = "₹") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(color); g.shadowBlur = 30; g.fillStyle = hex(color); g.fillText(prefix + fmtIN(v), W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  const bar = (A, s, o, y, frac, col, t) => { A(rect(760, 64, C.gry), 0, y, s, "fade", 0.2, { out: o }); const f = rect(1, 64, col); A(f, -380, y, s, "fade", 0.1, { out: o, z: 2, live: (ob, lt) => { const q = eo((lt - s - 0.3) / (t || 1.2)); const len = Math.max(1, 760 * frac * q); ob.scale.x = len; ob.position.x = -380 + len / 2; } }); };

  SC.main = (s) => { const S = stage(C.org); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMicroSafe(S, L);
    // 0 STAKES
    let [s0, o0] = seg(0);
    A(txa("ICICI ACCOUNT?", 110, C.wht, { w: 1040 }), 0, 360, 0, "pop", 0.4, { out: o0 });
    A(counter(900, 340, 290, C.red), 0, 170, 0.6, "pop", 0.4, { out: o0, live: count(0.8, 1.5, 550) });
    A(calendar(250), -250, -140, 1.6, "pop", 0.45, { out: o0 });
    A(phone(150, ["EMI", "FAIL"], C.red), 0, -150, 2.2, "pop", 0.4, { out: o0 });
    A(stamp("1 DEC SE", C.red, 60, -0.1), 250, -170, 3.0, "pop", 0.4, { out: o0 });
    A(pill("KAT SAKTE HAIN", C.org, 40), 0, -340, 3.5, "pop", 0.4, { out: o0 });
    // 1 BIG QUESTION
    let [s1, o1] = seg(1);
    A(txa("KAUN MEHENGA?", 100, C.wht, { w: 1040 }), 0, 370, s1, "pop", 0.4, { out: o1 });
    A(bigcard(380, 400, [{ t: "CASH", s: 54, f: "A", c: C.teal, y: 345 }], { edge: C.teal }), -215, 100, s1 + 0.4, "pop", 0.45, { out: o1 });
    A(note(280, 140, 0x2e8b57, "500", false), -215, 130, s1 + 0.6, "pop", 0.4, { out: o1 });
    A(bigcard(380, 400, [{ t: "EMI BOUNCE", s: 50, f: "A", c: C.red, y: 345 }], { edge: C.red }), 215, 100, s1 + 1.2, "pop", 0.45, { out: o1 });
    A(phone(130, ["EMI", "FAIL"], C.red), 215, 120, s1 + 1.4, "pop", 0.4, { out: o1 });
    A(txa("?", 300, C.ylw, { w: 500, glow: C.ylw }), 0, -230, s1 + 2.0, "pop", 0.4, { out: o1, live: pulse });
    // 2 free limit
    let [s2, o2] = seg(2);
    A(txa("CASH LIMIT", 90, C.wht, { w: 1040 }), 0, 370, s2, "pop", 0.4, { out: o2 });
    A(atm(250), -300, 100, s2 + 0.3, "pop", 0.45, { out: o2 });
    A(txa("₹1 LAKH", 150, C.teal, { w: 700, glow: C.teal }), 130, 130, s2 + 0.8, "pop", 0.45, { out: o2 });
    A(pill("MAHINE KA FREE", C.teal, 36), 130, 10, s2 + 1.3, "pop", 0.4, { out: o2 });
    bar(A, s2 + 1.5, o2, -150, 1.0, C.teal, 0.8);
    // 3 head-fake A: above limit
    let [s3, o3] = seg(3);
    A(txa("LIMIT KE UPAR", 90, C.wht, { w: 1040 }), 0, 370, s3, "pop", 0.4, { out: o3 });
    A(rect(760, 64, C.gry), 0, 180, s3 + 0.1, "fade", 0.2, { out: o3 });
    A(rect(760 * 0.6, 64, C.teal, 0.5), -380 + 760 * 0.3, 180, s3 + 0.2, "fade", 0.2, { out: o3, z: 1 });
    A(rect(760 * 0.4, 64, C.ylw), -380 + 760 * 0.6 + 760 * 0.2, 180, s3 + 0.4, "pop", 0.3, { out: o3, z: 2, live: pulse });
    A(txa("₹4", 300, C.ylw, { w: 700, glow: C.ylw }), -130, -30, s3 + 0.9, "pop", 0.45, { out: o3, live: pulse });
    A(pill("HAR ₹1,000 PAR", C.ylw, 40), 0, -230, s3 + 1.5, "pop", 0.4, { out: o3 });
    // 4 old vs new + minimum
    let [s4, o4] = seg(4);
    A(bigcard(360, 230, [{ t: "PEHLE", s: 30, c: C.dim, y: 58 }, { t: "₹3.50", s: 90, f: "A", c: C.dim, y: 148 }], { edge: C.gry }), -220, 300, s4, "pop", 0.45, { out: o4 });
    A(rect(280, 12, C.red), -220, 300, s4 + 0.7, "fade", 0.2, { out: o4, z: 3, live: (o) => { o.rotation.z = -0.28; } });
    A(arrow(80, C.teal, 16), 0, 300, s4 + 1.2, "pop", 0.35, { out: o4 });
    A(bigcard(360, 230, [{ t: "AB", s: 30, c: C.dim, y: 58 }, { t: "₹4", s: 100, f: "A", c: C.red, y: 148 }], { edge: C.red }), 220, 300, s4 + 1.6, "pop", 0.45, { out: o4 });
    A(txa("MINIMUM", 90, C.wht, { w: 900 }), 0, 60, s4 + 2.3, "pop", 0.4, { out: o4 });
    A(txa("₹150", 220, C.ylw, { w: 900, glow: C.ylw }), 0, -150, s4 + 2.8, "pop", 0.45, { out: o4, live: pulse });
    A(coinI(110), -330, -330, s4 + 3.3, "pop", 0.35, { out: o4 }); A(coinI(110), 330, -330, s4 + 3.5, "pop", 0.35, { out: o4 });
    // 5 example
    let [s5, o5] = seg(5);
    A(pill("EXAMPLE", C.gry, 30, C.wht), 0, 400, s5, "pop", 0.35, { out: o5 });
    A(bigcard(380, 230, [{ t: "CASH JAMA", s: 28, c: C.dim, y: 58 }, { t: "₹2 LAKH", s: 80, f: "A", c: C.ylw, y: 148 }], { edge: C.ylw }), -200, 250, s5 + 0.3, "pop", 0.45, { out: o5 });
    A(arrow(70, C.teal, 16), 40, 250, s5 + 1.0, "pop", 0.35, { out: o5 });
    A(bigcard(300, 230, [{ t: "UPAR WALA", s: 28, c: C.dim, y: 58 }, { t: "₹1 LAKH", s: 70, f: "A", c: C.org, y: 148 }], { edge: C.org }), 270, 250, s5 + 1.6, "pop", 0.45, { out: o5 });
    A(counter(900, 300, 230, C.red), 0, 0, s5 + 2.4, "pop", 0.4, { out: o5, live: count(s5 + 2.5, 1.2, 400) });
    A(pill("GST ALAG", C.gry, 34, C.wht), 0, -170, s5 + 3.6, "pop", 0.4, { out: o5 });
    A(note(260, 130, 0x2e8b57, "500", false), -180, -320, s5 + 4.0, "pop", 0.4, { out: o5 }); A(note(260, 130, 0x2e8b57, "500", false), 140, -330, s5 + 4.3, "pop", 0.4, { out: o5 });
    // 6 HEAD FAKE reveal B
    let [s6, o6] = seg(6);
    A(stamp("PAR...", C.red, 100, -0.06), 0, 360, s6, "pop", 0.4, { out: o6 });
    A(phone(260, ["EMI", "BOUNCE"], C.red), -200, 20, s6 + 0.7, "pop", 0.45, { out: o6, live: (o, lt) => { o.rotation.z = 0.05 * Math.sin(lt * 9); } });
    A(txa("ASLI", 150, C.wht, { w: 600 }), 190, 130, s6 + 1.2, "pop", 0.4, { out: o6 });
    A(txa("JHATKA", 150, C.red, { w: 700, glow: C.red }), 190, -30, s6 + 1.6, "pop", 0.4, { out: o6, live: pulse });
    A(pill("CASH NAHI", C.gry, 34, C.wht), 0, -300, s6 + 2.3, "pop", 0.4, { out: o6 });
    // 7 first fail 500
    let [s7, o7] = seg(7);
    A(txa("PEHLA FAIL", 100, C.wht, { w: 1040 }), 0, 370, s7, "pop", 0.4, { out: o7 });
    A(bigcard(520, 330, [{ t: "1st FAILED DEBIT", s: 36, c: C.dim, y: 70 }, { t: "₹500", s: 170, f: "A", c: C.ylw, y: 210 }], { edge: C.ylw }), 0, 130, s7 + 0.4, "pop", 0.45, { out: o7 });
    A(pill("WAHI PURANA", C.gry, 40, C.wht), 0, -150, s7 + 1.5, "pop", 0.4, { out: o7 });
    A(tick(C.dim, 140), 0, -300, s7 + 2.3, "pop", 0.35, { out: o7 });
    // 8 2nd & 3rd
    let [s8, o8] = seg(8);
    A(txa("DOOSRA + TEESRA", 90, C.wht, { w: 1040 }), 0, 380, s8, "pop", 0.4, { out: o8 });
    A(bigcard(380, 330, [{ t: "2nd FAIL", s: 36, c: C.dim, y: 70 }, { t: "₹550", s: 120, f: "A", c: C.red, y: 210 }], { edge: C.red }), -210, 150, s8 + 0.4, "pop", 0.45, { out: o8 });
    A(bigcard(380, 330, [{ t: "3rd FAIL", s: 36, c: C.dim, y: 70 }, { t: "₹550", s: 120, f: "A", c: C.red, y: 210 }], { edge: C.red }), 210, 150, s8 + 1.4, "pop", 0.45, { out: o8 });
    A(stamp("NAYA", C.red, 110, -0.08), 0, -170, s8 + 2.6, "pop", 0.4, { out: o8 });
    A(pill("PEHLE ₹500 THA", C.gry, 34, C.wht), 0, -330, s8 + 3.4, "pop", 0.4, { out: o8 });
    // 9 RE-HOOK total
    let [s9, o9] = seg(9);
    A(txa("EK MAHINE, 3 BOUNCE", 80, C.wht, { w: 1040 }), 0, 380, s9, "pop", 0.4, { out: o9 });
    A(calendar(230, "1 MAHINA", "3"), -300, 170, s9 + 0.4, "pop", 0.45, { out: o9 });
    A(txa("500+550+550", 80, C.ylw, { w: 700 }), 150, 200, s9 + 0.9, "pop", 0.4, { out: o9 });
    A(counter(900, 330, 280, C.red), 0, -60, s9 + 1.5, "pop", 0.4, { out: o9, live: count(s9 + 1.6, 1.3, 1600) });
    A(pill("GST ALAG", C.gry, 34, C.wht), 0, -270, s9 + 3.0, "pop", 0.4, { out: o9 });
    // 10 fix
    let [s10, o10] = seg(10);
    A(txa("BACHNA HAI?", 100, C.wht, { w: 1040 }), 0, 370, s10, "pop", 0.4, { out: o10 });
    A(calendar(230, "DUE DATE", "!"), -250, 110, s10 + 0.4, "pop", 0.45, { out: o10 });
    A(piggy(250), 190, 110, s10 + 1.0, "pop", 0.45, { out: o10 });
    A(pill("PEHLE BALANCE RAKHO", C.teal, 38), 0, -150, s10 + 1.7, "pop", 0.4, { out: o10 });
    A(tick(C.teal, 140), 0, -300, s10 + 2.5, "pop", 0.35, { out: o10 });
    // 11 check chart
    let [s11, o11] = seg(11);
    A(txa("CHARGE CHART", 100, C.wht, { w: 1040 }), 0, 370, s11, "pop", 0.4, { out: o11 });
    A(doc(260), -200, 100, s11 + 0.4, "pop", 0.45, { out: o11 });
    A(txa("CHECK", 130, C.teal, { w: 600, glow: C.teal }), 180, 170, s11 + 1.0, "pop", 0.4, { out: o11 });
    A(pill("ACCOUNT TYPE ALAG", C.ylw, 34), 150, 20, s11 + 1.8, "pop", 0.4, { out: o11 });
    A(pill("APNE BANK KI SITE", C.gry, 32, C.wht), 0, -240, s11 + 2.6, "pop", 0.4, { out: o11 });
    // 12 CTA
    let [s12] = seg(12);
    A(txa("COMMENT", 120, C.wht, { w: 1000 }), 0, 360, s12, "pop", 0.4);
    A(txa("ICICI", 340, C.ylw, { w: 1000, glow: C.ylw }), 0, 110, s12 + 0.6, "pop", 0.45, { live: pulse });
    A(pill("FOLLOW  @traders_station____", C.ylw, 34), 0, -110, s12 + 1.8, "pop", 0.4);
    A(pill("SAVE", C.teal, 40), -170, -250, s12 + 2.4, "pop", 0.4);
    A(pill("DOST KO BHEJO", C.blue, 40, C.wht), 150, -250, s12 + 2.9, "pop", 0.4);
    return S; };
  SC.cover = (s) => { const S = stage(C.org); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMicroSafe(S, L, true);
    A(txa("ICICI ACCOUNT", 100, C.wht, { w: 1000 }), 0, 395, 0, "fade", 0.01);
    A(txa("₹550", 330, C.red, { w: 1000, glow: C.red }), 0, 120, 0, "fade", 0.01);
    A(txa("BOUNCE FEE?", 150, C.ylw, { w: 1040 }), 0, -90, 0, "fade", 0.01);
    A(pill("1 DEC 2026 SE NAYE CHARGES", C.teal, 36), 0, -240, 0, "fade", 0.01);
    return S; };
  return SC;
}
