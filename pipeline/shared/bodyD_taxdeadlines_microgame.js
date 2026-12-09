  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  SC.main = (s) => { const S = stage(C.red); const A = (o, x, y, ...r) => S.add(o, x, y - 210, ...r); styleMicro(S, L);
    // 0 hook
    let [s0, o0] = seg(0);
    A(txa("₹5,000", 300, C.red, { w: 1000, glow: C.red }), 0, 640, 0, "pop", 0.35, { out: o0, live: pulse });
    A(txa("JURMANA", 170, C.wht, { w: 1000 }), 0, 440, 0.2, "pop", 0.4, { out: o0 });
    A(txa("SIRF EK TAREEKH MISS KARO", 62, C.ylw, { w: 1040 }), 0, 290, 0.9, "pop", 0.4, { out: o0 });
    A(stamp("LATE FEE", C.red, 64, -0.12), 0, 110, 1.5, "pop", 0.4, { out: o0 });
    // 1 two deadlines
    let [s1, o1] = seg(1);
    A(pill("DECEMBER 2026 · 2 DEADLINES", C.teal, 36), 0, 800, s1, "pop", 0.4, { out: o1 });
    const dc = (day, lab, col) => bigcard(440, 420, [{ t: "DEC", s: 46, c: C.dim, y: 70 }, { t: day, s: 210, f: "A", c: col, y: 215 }, { t: lab, s: 34, c: C.wht, y: 350 }], { edge: col });
    A(dc("15", "ADVANCE TAX", C.teal), -250, 480, s1 + 0.4, "pop", 0.45, { out: o1 });
    A(dc("31", "LATE ITR", C.org), 250, 480, s1 + 1.6, "pop", 0.45, { out: o1 });
    A(pill("DUSRI SABSE ZAROORI", C.red, 40), 0, 190, s1 + 3.0, "pop", 0.4, { out: o1, live: pulse });
    // 2 advance tax intro
    let [s2, o2] = seg(2);
    A(txa("15 DEC", 280, C.teal, { w: 1000, glow: C.teal }), 0, 720, s2, "pop", 0.4, { out: o2 });
    A(txa("ADVANCE TAX", 120, C.wht, { w: 1000 }), 0, 530, s2 + 0.3, "pop", 0.4, { out: o2 });
    A(pill("1", C.gry, 50, C.wht), -190, 340, s2 + 0.9, "pop", 0.35, { out: o2 });
    A(pill("2", C.gry, 50, C.wht), 0, 340, s2 + 1.2, "pop", 0.35, { out: o2 });
    A(pill("3", C.ylw, 50), 190, 340, s2 + 1.5, "pop", 0.35, { out: o2, live: pulse });
    A(txa("TEESRI KISHT", 80, C.ylw, { w: 1000 }), 0, 190, s2 + 1.6, "pop", 0.4, { out: o2 });
    // 3 who pays
    let [s3, o3] = seg(3);
    A(bigcard(940, 400, [{ t: "TDS KE BAAD SAAL KA TAX", s: 46, c: C.dim, y: 90 }, { t: "₹10,000+", s: 220, f: "A", c: C.ylw, y: 250 }], { edge: C.ylw }), 0, 650, s3, "pop", 0.45, { out: o3 });
    A(arrow(90, C.teal, 18), 0, 400, s3 + 1.5, "pop", 0.35, { out: o3, live: (o) => { o.rotation.z = -Math.PI / 2; } });
    A(tick(C.teal, 150), -330, 240, s3 + 2.0, "pop", 0.4, { out: o3 });
    A(txa("ADVANCE TAX LAGTA HAI", 74, C.teal, { w: 1040 }), 90, 240, s3 + 2.1, "pop", 0.4, { out: o3 });
    // 4 75%
    let [s4, o4] = seg(4);
    A(txa("15 DEC TAK", 70, C.dim, { w: 1000 }), 0, 800, s4, "pop", 0.4, { out: o4 });
    const pc = dyn(900, 360, (g, w, h, v) => { g.font = "400 280px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#2ee6c0"; g.shadowBlur = 30; g.fillStyle = "#2ee6c0"; g.fillText(v + "%", w / 2, h / 2); });
    A(pc, 0, 600, s4 + 0.2, "fade", 0.2, { out: o4, live: (o, lt) => { const q = eo((lt - (s4 + 0.4)) / 1.6); o.userData.set(Math.round(q * 75), Math.round(q * 75)); } });
    A(rect(840, 70, C.gry), 0, 380, s4 + 0.3, "fade", 0.2, { out: o4 });
    const fill = rect(1, 70, C.teal); A(fill, -420, 380, s4 + 0.3, "fade", 0.1, { out: o4, z: 2, live: (o, lt) => { const q = eo((lt - (s4 + 0.4)) / 1.6); const len = Math.max(1, 630 * q); o.scale.x = len; o.position.x = -420 + len / 2; } });
    A(txa("KUL TAX KA KAM SE KAM", 66, C.wht, { w: 1040 }), 0, 230, s4 + 1.8, "pop", 0.4, { out: o4 });
    A(txa("JAMA HONA CHAHIYE", 66, C.ylw, { w: 1040 }), 0, 140, s4 + 2.3, "pop", 0.4, { out: o4 });
    // 5 interest
    let [s5, o5] = seg(5);
    A(txa("MISS KIYA TOH?", 110, C.wht, { w: 1000 }), 0, 740, s5, "pop", 0.4, { out: o5 });
    A(txa("1%", 400, C.red, { w: 1000, glow: C.red }), 0, 470, s5 + 0.5, "pop", 0.4, { out: o5, live: pulse });
    A(txa("PER MONTH BYAAJ", 96, C.wht, { w: 1040 }), 0, 230, s5 + 1.2, "pop", 0.4, { out: o5 });
    A(crossI(C.red, 120), 0, 80, s5 + 1.8, "pop", 0.35, { out: o5 });
    // 6 senior exemption
    let [s6, o6] = seg(6);
    A(pill("RESIDENT SENIOR CITIZEN", C.blue, 34, C.wht), 0, 800, s6, "pop", 0.4, { out: o6 });
    A(txa("60+", 360, C.ylw, { w: 1000, glow: C.ylw }), 0, 560, s6 + 0.1, "pop", 0.4, { out: o6 });
    A(txa("BUSINESS INCOME NAHI", 72, C.wht, { w: 1040 }), 0, 340, s6 + 1.2, "pop", 0.4, { out: o6 });
    A(tick(C.teal, 140), -300, 170, s6 + 2.4, "pop", 0.4, { out: o6 });
    A(txa("ADVANCE TAX NAHI", 76, C.teal, { w: 1040 }), 70, 170, s6 + 2.5, "pop", 0.4, { out: o6 });
    // 7 31 dec
    let [s7, o7] = seg(7);
    A(txa("31 DEC", 300, C.org, { w: 1000, glow: C.org }), 0, 700, s7, "pop", 0.4, { out: o7 });
    A(txa("LATE ITR", 150, C.wht, { w: 1000 }), 0, 480, s7 + 0.3, "pop", 0.4, { out: o7 });
    A(pill("AAKHRI TAREEKH", C.red, 52), 0, 300, s7 + 1.0, "pop", 0.4, { out: o7, live: pulse });
    A(pill("BELATED RETURN · AY 2026-27", C.gry, 30, C.wht), 0, 160, s7 + 2.0, "pop", 0.4, { out: o7 });
    // 8 not filed yet
    let [s8, o8] = seg(8);
    A(txa("ITR NAHI BHARI?", 120, C.wht, { w: 1040 }), 0, 740, s8, "pop", 0.4, { out: o8 });
    A(tick(C.teal, 120), -380, 560, s8 + 1.2, "pop", 0.4, { out: o8 });
    A(txa("AB BHI BHAR SAKTE HO", 70, C.teal, { w: 1040 }), 60, 560, s8 + 1.3, "pop", 0.4, { out: o8 });
    A(txa("PAR LATE FEE LAGEGI", 84, C.red, { w: 1040 }), 0, 400, s8 + 2.2, "pop", 0.4, { out: o8 });
    A(stamp("LATE FEE", C.red, 70, -0.1), 0, 190, s8 + 2.7, "pop", 0.4, { out: o8 });
    // 9 fee table
    let [s9, o9] = seg(9);
    A(txa("TOTAL INCOME KE HISAAB SE", 56, C.dim, { w: 1040 }), 0, 800, s9, "pop", 0.4, { out: o9 });
    const fc = (a, v, col) => bigcard(470, 480, [{ t: a, s: 46, c: C.dim, y: 90 }, { t: "LAKH", s: 40, c: C.dim, y: 150 }, { t: v, s: 140, f: "A", c: col, y: 320 }], { edge: col });
    A(bigcard(470, 480, [{ t: "₹5 LAKH TAK", s: 44, c: C.dim, y: 110 }, { t: "FEE", s: 40, c: C.dim, y: 190 }, { t: "₹1,000", s: 120, f: "A", c: C.teal, y: 330 }], { edge: C.teal }), -255, 480, s9 + 0.3, "pop", 0.45, { out: o9 });
    A(bigcard(470, 480, [{ t: "₹5 LAKH SE ZYADA", s: 40, c: C.dim, y: 110 }, { t: "FEE", s: 40, c: C.dim, y: 190 }, { t: "₹5,000", s: 120, f: "A", c: C.red, y: 330 }], { edge: C.red }), 255, 480, s9 + 1.2, "pop", 0.45, { out: o9 });
    // 10 revised
    let [s10, o10] = seg(10);
    A(txa("ITR MEIN GALTI?", 110, C.wht, { w: 1040 }), 0, 760, s10, "pop", 0.4, { out: o10 });
    A(txa("REVISED RETURN", 100, C.ylw, { w: 1040 }), 0, 600, s10 + 0.9, "pop", 0.4, { out: o10 });
    A(txa("31 MARCH 2027", 130, C.teal, { w: 1040, glow: C.teal }), 0, 430, s10 + 1.7, "pop", 0.4, { out: o10 });
    A(pill("1 JAN SE FEE LAGEGI", C.red, 46), 0, 260, s10 + 3.0, "pop", 0.4, { out: o10 });
    A(pill("31 DEC TAK BHARO = EXTRA FEE NAHI", C.gry, 28, C.wht), 0, 130, s10 + 3.5, "pop", 0.4, { out: o10 });
    // 11 CTA
    let [s11] = seg(11);
    A(txa("DONO DATES", 130, C.wht, { w: 1000 }), 0, 780, s11, "pop", 0.4);
    A(pill("15 DEC", C.teal, 50), -190, 640, s11 + 0.5, "pop", 0.4);
    A(pill("31 DEC", C.org, 50), 190, 640, s11 + 0.8, "pop", 0.4);
    A(txa("ITR BHARI?", 190, C.ylw, { w: 1000, glow: C.ylw }), 0, 440, s11 + 1.9, "pop", 0.4);
    A(txa("HAAN YA NA · COMMENT KARO", 58, C.wht, { w: 1040 }), 0, 300, s11 + 2.6, "pop", 0.4);
    A(pill("FOLLOW KARO  @traders_station____", C.ylw, 34), 0, 160, s11 + 3.6, "pop", 0.4, { live: (o, lt) => o.scale.setScalar(1 + 0.03 * Math.sin(lt * 5)) });
    return S; };
  SC.cover = (s) => { const S = stage(C.red); styleMicro(S, L, true); const A = (o, x, y, ...r) => S.add(o, x, y - 210, ...r);
    A(txa("₹5,000", 290, C.red, { w: 1000, glow: C.red }), 0, 700, 0, "fade", 0.01);
    A(txa("JURMANA", 160, C.wht, { w: 1000 }), 0, 510, 0, "fade", 0.01);
    A(txa("15 DEC · 31 DEC", 110, C.ylw, { w: 1040 }), 0, 340, 0, "fade", 0.01);
    A(pill("TAX DEADLINES", C.teal, 44), 0, 170, 0, "fade", 0.01);
    return S; };
  return SC;
}
