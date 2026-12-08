  const L = T.L; const PAPER = 0x6f8f52, PLASTIC = 0x2ee6c0;
  SC.main = (s) => { const S = stage(C.teal); const A = S.add;
    const o0 = L[1][0] - 0.05;
    A(txa("KYA SAARE NOTES", 130, C.wht, { w: 1000 }), 0, 740, 0, "pop", 0.4, { out: o0 });
    A(txa("PLASTIC KE HO", 150, C.ylw, { w: 1000 }), 0, 600, 0.12, "pop", 0.4, { out: o0 });
    A(txa("JAYENGE?", 190, C.wht, { w: 1000 }), 0, 450, 0.24, "pop", 0.4, { out: o0 });
    A(note(700, 330, PAPER, "500", false), 0, 140, 0.6, "pop", 0.5, { out: o0, live: (o, lt) => { o.rotation.z = 0.05 * Math.sin(lt * 3); } });
    A(stamp("VIRAL CLAIM", C.red, 76, -0.12), 150, -110, 3.0, "pop", 0.4, { out: o0 });
    // 1 sach vs jhooth
    const s1 = L[1][0], o1 = L[2][0] - 0.05;
    A(bigcard(450, 230, [{ t: "SACH", s: 130, c: C.teal, f: "A" }], { edge: C.teal, lw: 7 }), -250, 480, s1 + 0.2, "pop", 0.4, { out: o1 });
    A(bigcard(450, 230, [{ t: "JHOOTH", s: 130, c: C.red, f: "A" }], { edge: C.red, lw: 7 }), 250, 480, s1 + 0.9, "pop", 0.4, { out: o1 });
    // 2 governor
    const s2 = L[2][0], o2 = L[3][0] - 0.05;
    A(pill("4 DEC 2026", C.ylw, 46), 0, 790, s2 + 1.8, "pop", 0.4, { out: o2 });
    A(txa("RBI GOVERNOR", 110, C.wht, { w: 1000 }), 0, 660, s2 + 2.5, "pop", 0.4, { out: o2 });
    A(note(640, 300, PLASTIC, "100", true), 0, 360, s2 + 5.0, "pop", 0.5, { out: o2, live: (o, lt) => { o.position.y = 360 + 10 * Math.sin(lt * 3); } });
    A(txa("POLYMER NOTES", 84, C.teal, { w: 1000 }), 0, 150, s2 + 5.3, "pop", 0.4, { out: o2 });
    A(txa("FY 2027-28", 150, C.ylw, { w: 1000 }), 0, -30, s2 + 7.0, "pop", 0.45, { out: o2 });
    A(pill("TARGET · FINAL LAUNCH DATE NAHI", C.gry, 30, C.wht), 0, -190, s2 + 7.9, "pop", 0.4, { out: o2 });
    // 3 trials
    const s3 = L[3][0], o3 = L[4][0] - 0.05;
    A(txa("SHART:", 120, C.ylw, { w: 1000 }), 0, 700, s3, "pop", 0.4, { out: o3 });
    A(txa("FIELD TRIALS", 140, C.wht, { w: 1000 }), 0, 540, s3 + 0.4, "pop", 0.4, { out: o3 });
    A(txa("SUCCESSFUL HON", 120, C.teal, { w: 1000 }), 0, 400, s3 + 0.9, "pop", 0.4, { out: o3 });
    A(rect(800, 56, C.gry), 0, 200, s3 + 1.2, "fade", 0.3, { out: o3 });
    A(rect(1, 56, C.teal), -400, 200, s3 + 1.2, "fade", 0.1, { out: o3, live: (o, lt) => { const q = eo((lt - (s3 + 1.4)) / 1.5); o.scale.x = Math.max(1, 800 * q); o.position.x = -400 + 400 * q; } });
    A(pill("TRIAL CHAL RAHA HAI", C.ylw, 38), 0, 90, s3 + 1.6, "pop", 0.4, { out: o3 });
    // 4 approval
    const s4 = L[4][0], o4 = L[5][0] - 0.05;
    A(txa("TRIAL APPROVAL", 110, C.wht, { w: 1000 }), 0, 760, s4, "pop", 0.4, { out: o4 });
    A(note(450, 215, PLASTIC, "10", true), -250, 470, s4 + 1.0, "pop", 0.45, { out: o4 });
    A(note(450, 215, PLASTIC, "20", true), 250, 470, s4 + 1.7, "pop", 0.45, { out: o4 });
    A(tick(C.teal, 100), -250, 290, s4 + 1.4, "pop", 0.35, { out: o4 });
    A(tick(C.teal, 100), 250, 290, s4 + 2.1, "pop", 0.35, { out: o4 });
    A(pill("SIRF ₹10 & ₹20 KE LIYE", C.ylw, 38), 0, 120, s4 + 2.4, "pop", 0.4, { out: o4 });
    // 5 govt
    const s5 = L[5][0], o5 = L[6][0] - 0.05;
    A(txa("SARKAR:", 120, C.ylw, { w: 1000 }), 0, 740, s5, "pop", 0.4, { out: o5 });
    A(txa("PAPER KO PLASTIC SE", 82, C.wht, { w: 1000 }), 0, 620, s5 + 0.5, "pop", 0.4, { out: o5 });
    A(txa("REPLACE KARNE KA PROPOSAL NAHI", 62, C.red, { w: 1000 }), 0, 530, s5 + 1.5, "pop", 0.4, { out: o5 });
    A(note(640, 300, PAPER, "500", false), 0, 270, s5 + 2.8, "pop", 0.5, { out: o5 });
    A(stamp("PAPER CHALEGA", C.teal, 80, -0.07), 0, -10, s5 + 4.0, "pop", 0.45, { out: o5 });
    // 6 why
    const s6 = L[6][0], o6 = L[7][0] - 0.05;
    A(txa("PLASTIC KYUN?", 130, C.ylw, { w: 1000 }), 0, 760, s6, "pop", 0.4, { out: o6 });
    const cn = dyn(1000, 230, (g, w, h, v) => { g.font = "400 170px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ffc933"; g.shadowBlur = 26; g.fillStyle = "#ffc933"; g.fillText("~₹" + fmtIN(v) + " CR", w / 2, h / 2); });
    A(cn, 0, 530, s6 + 1.3, "fade", 0.2, { out: o6, live: (o, lt) => { const q = eo((lt - (s6 + 1.5)) / 2.0); o.userData.set(Math.round(q * 50), q * 5000); } });
    A(txa("HAR SAAL", 90, C.wht, { w: 1000 }), 0, 360, s6 + 3.0, "pop", 0.4, { out: o6 });
    A(txa("KHARAB NOTES BADALNE PE", 66, C.dim, { w: 1000 }), 0, 250, s6 + 3.3, "pop", 0.4, { out: o6 });
    A(pill("ESTIMATE · MEDIA REPORTS", C.gry, 28, C.wht), 0, 120, s6 + 4.4, "pop", 0.4, { out: o6 });
    // 7 pros cons
    const s7 = L[7][0], o7 = L[8][0] - 0.05;
    const pc = (txt1, txt2, col, y, t0, ic) => { A(bigcard(940, 250, [{ t: txt1, s: 52, c: C.wht, y: 90 }, { t: txt2, s: 52, c: col, y: 165 }], { edge: col, lw: 6 }), 0, y, t0, "pop", 0.45, { out: o7 }); A(ic, -400, y + 150, t0 + 0.2, "pop", 0.35, { out: o7, z: 5 }); };
    pc("POLYMER NOTE", "ZYADA CHALTA HAI", C.teal, 520, s7 + 0.3, tick(C.teal, 90));
    pc("PLASTIC WASTE &", "RECYCLING KA SAWAL", C.org, 190, s7 + 2.6, plane(cvs(90, 90, (g) => { g.fillStyle = hex(C.org); g.beginPath(); g.arc(45, 45, 42, 0, TAU); g.fill(); g.font = "700 66px Poppins"; g.fillStyle = "#06101c"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", 45, 48); }), 90, 90));
    // 8 verdict
    const s8 = L[8][0], o8 = L[9][0] - 0.05;
    A(txa("SAB NOTES BADLENGE", 92, C.wht, { w: 1000 }), 0, 760, s8, "pop", 0.4, { out: o8 });
    A(stamp("GALAT", C.red, 130, -0.1), 0, 560, s8 + 0.9, "pop", 0.45, { out: o8 });
    A(txa("SACH:", 100, C.ylw, { w: 1000 }), 0, 360, s8 + 3.3, "pop", 0.4, { out: o8 });
    A(bigcard(940, 150, [{ t: "CHHOTE NOTES PE TRIAL", s: 52, c: C.teal }], { edge: C.teal }), 0, 220, s8 + 4.5, "pop", 0.45, { out: o8 });
    A(bigcard(940, 150, [{ t: "LAUNCH = TRIAL KE RESULT PE", s: 46, c: C.ylw }], { edge: C.ylw }), 0, 40, s8 + 6.0, "pop", 0.45, { out: o8 });
    // 9 CTA
    const s9 = L[9][0];
    A(txa("SACH vs JHOOTH", 130, C.wht, { w: 1000 }), 0, 620, s9, "pop", 0.4);
    A(txa("ROZ AISE HI", 100, C.ylw, { w: 1000 }), 0, 470, s9 + 0.2, "pop", 0.4);
    A(pill("FOLLOW KARO  @traders_station____", C.ylw, 34), 0, 270, s9 + 1.2, "pop", 0.4, { live: (o, lt) => o.scale.setScalar(1 + 0.03 * Math.sin(lt * 5)) });
    return S; };
  SC.cover = (s) => { const S = stage(C.teal); const A = S.add;
    A(txa("PLASTIC NOTES?", 160, C.ylw, { w: 1000 }), 0, 640, 0, "fade", 0.01);
    A(note(660, 310, PLASTIC, "100", true), 0, 340, 0, "fade", 0.01);
    A(stamp("VIRAL vs SACH", C.red, 100, -0.06), 0, 20, 0, "fade", 0.01);
    A(txa("RBI NE KYA KAHA?", 100, C.wht, { w: 1000 }), 0, -190, 0, "fade", 0.01);
    return S; };
  return SC;
}
