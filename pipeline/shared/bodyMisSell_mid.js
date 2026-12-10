  // 10 Dec 2026 reel: RBI mis-selling rules from 1 Jan 2027. midcentury + microgame safe. Local y: 0 = world 180.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const calendar = (s, top = "JAN 2027", big = "1") => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, 10, 30, w - 20, h - 40, 24); g.fill(); g.fillStyle = "#ff4d6d"; rr(g, 10, 30, w - 20, h * 0.26, 24); g.fill(); g.fillRect(10, 30 + h * 0.13, w - 20, h * 0.13); g.fillStyle = "#fff"; g.font = `700 ${h * 0.14}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(top, w / 2, 30 + h * 0.13); g.fillStyle = "#0b1426"; g.font = `400 ${h * 0.46}px Anton, Poppins`; g.fillText(big, w / 2, h * 0.64); g.fillStyle = "#93a0be"; g.fillRect(w * 0.22, 4, 14, 44); g.fillRect(w * 0.78 - 14, 4, 14, 44); }), s, s);
  const coinI = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.45, 0, TAU); g.fill(); g.strokeStyle = "#c98a10"; g.lineWidth = 8; g.stroke(); g.fillStyle = "#7a4a00"; g.font = `700 ${h * 0.5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("₹", w / 2, h / 2 + 4); }), s, s);
  const bank = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#5b8cff"; g.beginPath(); g.moveTo(w * .5, h * .08); g.lineTo(w * .94, h * .36); g.lineTo(w * .06, h * .36); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#f4f6ff"; for (let i = 0; i < 4; i++) g.fillRect(w * (.14 + i * .21), h * .42, w * .12, h * .38); g.fillStyle = "#93a0be"; g.fillRect(w * .06, h * .84, w * .88, h * .08); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w * .5, h * .27, w * .06, 0, TAU); g.fill(); }), s, s);
  const shield = (s, col, mark) => plane(cvs(s, s * 1.1, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.moveTo(w * .5, h * .04); g.lineTo(w * .9, h * .18); g.lineTo(w * .84, h * .6); g.quadraticCurveTo(w * .7, h * .86, w * .5, h * .96); g.quadraticCurveTo(w * .3, h * .86, w * .16, h * .6); g.lineTo(w * .1, h * .18); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#06101c"; g.font = `700 ${h * .5}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(mark, w / 2, h * .5); }), s, s * 1.1);
  const form = (s, checked) => plane(cvs(s, s * 1.2, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, w * .1, 8, w * .8, h - 16, 18); g.fill(); g.fillStyle = "#5b8cff"; g.fillRect(w * .18, h * .07, w * .64, h * .09); for (let i = 0; i < 2; i++) { g.strokeStyle = "#0b1426"; g.lineWidth = 5; g.strokeRect(w * .2, h * (.26 + i * .2), w * .12, w * .12); g.fillStyle = "#93a0be"; g.fillRect(w * .4, h * (.29 + i * .2), w * .42, h * .05); if (checked && i === 0) { g.strokeStyle = "#2ee6c0"; g.lineWidth = 9; g.beginPath(); g.moveTo(w * .21, h * .3); g.lineTo(w * .26, h * .35); g.lineTo(w * .34, h * .22); g.stroke(); } } g.strokeStyle = "#ff4d6d"; g.lineWidth = 5; g.beginPath(); g.moveTo(w * .22, h * .82); g.quadraticCurveTo(w * .35, h * .7, w * .45, h * .82); g.quadraticCurveTo(w * .55, h * .92, w * .7, h * .78); g.stroke(); }), s, s * 1.2);
  const phone = (s, msg, col) => plane(cvs(s, s * 1.8, (g, w, h) => { g.fillStyle = "#1b2440"; rr(g, w * 0.12, 6, w * 0.76, h - 12, 34); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); g.fillStyle = "#06101c"; rr(g, w * 0.18, h * 0.07, w * 0.64, h * 0.86, 20); g.fill(); g.fillStyle = hex(col); rr(g, w * 0.22, h * 0.2, w * 0.56, h * 0.26, 14); g.fill(); g.fillStyle = "#06101c"; g.font = `700 ${w * 0.085}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(msg[0], w / 2, h * 0.29); g.fillText(msg[1], w / 2, h * 0.37); g.fillStyle = "#2a3550"; rr(g, w * 0.22, h * 0.52, w * 0.56, h * 0.08, 10); g.fill(); rr(g, w * 0.22, h * 0.64, w * 0.4, h * 0.08, 10); g.fill(); }), s, s * 1.8);
  const person = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h * .3, w * .17, 0, TAU); g.fill(); g.fillStyle = "#2ee6c0"; g.beginPath(); g.moveTo(w * .15, h * .95); g.quadraticCurveTo(w * .5, h * .25, w * .85, h * .95); g.closePath(); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 5; g.stroke(); }), s, s);
  const doc = (s) => plane(cvs(s, s * 1.25, (g, w, h) => { g.fillStyle = "#f4f6ff"; rr(g, w * 0.12, 8, w * 0.76, h - 16, 18); g.fill(); g.fillStyle = "#5b8cff"; g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.1); g.fillStyle = "#93a0be"; for (let i = 0; i < 6; i++) g.fillRect(w * 0.18, h * (0.26 + i * 0.1), i % 2 ? w * 0.4 : w * 0.64, h * 0.04); g.fillStyle = "#ff4d6d"; g.fillRect(w * 0.6, h * 0.5, w * 0.2, h * 0.04); }), s, s * 1.25);
  const counter = (w, h, size, color, prefix = "") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = hex(color); g.shadowBlur = 30; g.fillStyle = hex(color); g.fillText(prefix + fmtIN(v), W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };

  SC.main = (s) => { const S = stage(C.org); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMid(S, L);
    // 0 STAKES
    let [s0, o0] = seg(0);
    A(txa("LOAN LIYA?", 120, C.wht, { w: 1040 }), 0, 370, 0, "pop", 0.4, { out: o0 });
    A(bank(230), -270, 120, 0.5, "pop", 0.45, { out: o0 });
    A(arrow(100, C.teal, 16), -40, 120, 1.0, "pop", 0.35, { out: o0 });
    A(shield(220, C.red, "?"), 230, 120, 1.5, "pop", 0.45, { out: o0, live: pulse });
    A(stamp("ZABARDASTI", C.red, 80, -0.08), 0, -150, 2.3, "pop", 0.4, { out: o0 });
    A(pill("INSURANCE THAMA DIYA?", C.org, 38), 0, -310, 3.0, "pop", 0.4, { out: o0 });
    // 1 urgency
    let [s1, o1] = seg(1);
    A(calendar(300), -230, 150, s1 + 0.1, "pop", 0.45, { out: o1 });
    A(txa("2027", 170, C.ylw, { w: 600, glow: C.ylw }), 190, 190, s1 + 0.6, "pop", 0.45, { out: o1, live: pulse });
    A(pill("RBI KA NAYA RULE", C.teal, 40), 190, 50, s1 + 1.2, "pop", 0.4, { out: o1 });
    A(stamp("1 JAN SE", C.red, 80, -0.06), 0, -190, s1 + 2.0, "pop", 0.4, { out: o1 });
    A(pill("DEADLINE ~3 HAFTE", C.gry, 32, C.wht), 0, -330, s1 + 2.7, "pop", 0.4, { out: o1 });
    // 2 BIG QUESTION
    let [s2, o2] = seg(2);
    A(txa("KYA BANK", 110, C.wht, { w: 1040 }), 0, 380, s2, "pop", 0.4, { out: o2 });
    A(txa("MAJBOOR KAREGA?", 110, C.red, { w: 1040, glow: C.red }), 0, 260, s2 + 0.5, "pop", 0.4, { out: o2 });
    A(person(200), -270, 20, s2 + 1.0, "pop", 0.4, { out: o2 });
    A(shield(200, C.ylw, "i"), 240, 20, s2 + 1.5, "pop", 0.4, { out: o2 });
    A(txa("?", 300, C.ylw, { w: 500, glow: C.ylw }), 0, -230, s2 + 2.2, "pop", 0.4, { out: o2, live: pulse });
    // 3 head-fake A
    let [s3, o3] = seg(3);
    A(bigcard(760, 280, [{ t: "BANK BOLE = LENA PADEGA?", s: 46, f: "A", c: C.wht, y: 90 }, { t: "(ye tumhari soch)", s: 34, c: C.dim, y: 190 }], { edge: C.org }), 0, 280, 0.1 + s3, "pop", 0.45, { out: o3 });
    A(bank(210), -260, -60, s3 + 0.8, "pop", 0.4, { out: o3 });
    A(tick(C.org, 150), 240, -60, s3 + 1.5, "pop", 0.35, { out: o3 });
    A(pill("SOCHA: HAAN", C.org, 38), 0, -260, s3 + 1.9, "pop", 0.4, { out: o3 });
    // 4 HEAD FAKE reveal
    let [s4, o4] = seg(4);
    A(stamp("PAR...", C.red, 100, -0.06), 0, 380, s4, "pop", 0.4, { out: o4 });
    A(shield(260, C.red, "✕"), -240, 110, s4 + 0.6, "pop", 0.45, { out: o4, live: (o, lt) => { o.rotation.z = 0.05 * Math.sin(lt * 8); } });
    A(txa("COMPULSORY", 90, C.wht, { w: 700 }), 200, 190, s4 + 1.1, "pop", 0.4, { out: o4 });
    A(txa("BUNDLING", 110, C.red, { w: 700, glow: C.red }), 200, 70, s4 + 1.6, "pop", 0.4, { out: o4, live: pulse });
    A(stamp("NAHI CHALEGI", C.red, 80, -0.07), 0, -200, s4 + 2.3, "pop", 0.4, { out: o4 });
    A(pill("RBI FINAL RULES", C.gry, 32, C.wht), 0, -340, s4 + 3.0, "pop", 0.4, { out: o4 });
    // 5 loan + third party
    let [s5, o5] = seg(5);
    A(txa("LOAN / ACCOUNT", 90, C.wht, { w: 1040 }), 0, 380, s5, "pop", 0.4, { out: o5 });
    A(bigcard(360, 260, [{ t: "LOAN", s: 80, f: "A", c: C.teal, y: 130 }], { edge: C.teal }), -215, 150, s5 + 0.4, "pop", 0.45, { out: o5 });
    A(txa("+", 150, C.wht, { w: 200 }), 0, 150, s5 + 0.9, "pop", 0.35, { out: o5 });
    A(bigcard(360, 260, [{ t: "INSURANCE", s: 56, f: "A", c: C.org, y: 110 }, { t: "3rd party", s: 30, c: C.dim, y: 190 }], { edge: C.org }), 215, 150, s5 + 1.3, "pop", 0.45, { out: o5 });
    A(rect(780, 14, C.red), 0, 150, s5 + 2.0, "fade", 0.2, { out: o5, z: 4, live: (o) => { o.rotation.z = -0.12; } });
    A(pill("SHART NAHI BAN SAKTA", C.red, 40, C.wht), 0, -120, s5 + 2.5, "pop", 0.4, { out: o5 });
    A(tick(C.teal, 140), 0, -290, s5 + 3.2, "pop", 0.35, { out: o5 });
    // 6 re-hook
    let [s6, o6] = seg(6);
    A(txa("EK AUR RULE", 110, C.wht, { w: 1040 }), 0, 370, s6, "pop", 0.4, { out: o6 });
    A(txa("ZYADA KAAM KA", 100, C.ylw, { w: 1040, glow: C.ylw }), 0, 210, s6 + 0.5, "pop", 0.4, { out: o6, live: pulse });
    A(txa("?", 320, C.teal, { w: 500, glow: C.teal }), 0, -60, s6 + 1.2, "pop", 0.4, { out: o6, live: pulse });
    // 7 separate consent
    let [s7, o7] = seg(7);
    A(txa("ALAG CONSENT", 100, C.wht, { w: 1040 }), 0, 380, s7, "pop", 0.4, { out: o7 });
    A(form(230, true), -300, 130, s7 + 0.4, "pop", 0.45, { out: o7 });
    A(form(230, true), 0, 130, s7 + 1.0, "pop", 0.45, { out: o7 });
    A(form(230, true), 300, 130, s7 + 1.6, "pop", 0.45, { out: o7 });
    A(pill("HAR PRODUCT, ALAG FORM", C.teal, 38), 0, -150, s7 + 2.2, "pop", 0.4, { out: o7 });
    A(pill("ONLINE: ALAG SECTION", C.gry, 32, C.wht), 0, -290, s7 + 2.8, "pop", 0.4, { out: o7 });
    // 8 phone transcript
    let [s8, o8] = seg(8);
    A(txa("PHONE PAR HAAN?", 100, C.wht, { w: 1040 }), 0, 380, s8, "pop", 0.4, { out: o8 });
    A(phone(250, ["CALL", "HAAN"], C.ylw), -250, 60, s8 + 0.4, "pop", 0.45, { out: o8, live: (o, lt) => { o.rotation.z = 0.04 * Math.sin(lt * 9); } });
    A(arrow(100, C.teal, 16), -20, 90, s8 + 1.3, "pop", 0.35, { out: o8 });
    A(doc(240), 220, 90, s8 + 1.9, "pop", 0.45, { out: o8 });
    A(txa("TRANSCRIPT", 80, C.teal, { w: 800, glow: C.teal }), 0, -230, s8 + 2.6, "pop", 0.4, { out: o8 });
    A(pill("TUMHE MILNA CHAHIYE", C.gry, 32, C.wht), 0, -350, s8 + 3.2, "pop", 0.4, { out: o8 });
    // 9 refund
    let [s9, o9] = seg(9);
    A(txa("MIS-SELLING SAABIT", 90, C.wht, { w: 1040 }), 0, 380, s9, "pop", 0.4, { out: o9 });
    A(stamp("SAABIT", C.red, 90, -0.08), -230, 170, s9 + 0.5, "pop", 0.4, { out: o9 });
    A(arrow(90, C.teal, 16), -20, 170, s9 + 1.2, "pop", 0.35, { out: o9 });
    A(txa("REFUND", 120, C.teal, { w: 600, glow: C.teal }), 230, 170, s9 + 1.7, "pop", 0.4, { out: o9, live: pulse });
    A(coinI(150), -260, -110, s9 + 2.3, "pop", 0.35, { out: o9 }); A(coinI(150), 0, -140, s9 + 2.55, "pop", 0.35, { out: o9 }); A(coinI(150), 260, -110, s9 + 2.8, "pop", 0.35, { out: o9 });
    A(pill("POORA PAISA + COMPENSATION", C.teal, 34), 0, -320, s9 + 3.1, "pop", 0.4, { out: o9 });
    // 10 re-hook 30 days
    let [s10, o10] = seg(10);
    A(txa("SHIKAYAT KAB TAK?", 90, C.wht, { w: 1040 }), 0, 380, s10, "pop", 0.4, { out: o10 });
    A(calendar(300, "COPY", "30"), -230, 120, s10 + 1.2, "pop", 0.45, { out: o10 });
    A(counter(500, 330, 300, C.ylw), 200, 120, s10 + 1.0, "pop", 0.4, { out: o10, live: count(s10 + 1.2, 1.2, 30) });
    A(txa("DIN", 110, C.wht, { w: 500 }), 210, -50, s10 + 1.8, "pop", 0.4, { out: o10 });
    A(pill("AGREEMENT KI COPY MILNE SE", C.gry, 32, C.wht), 0, -250, s10 + 2.4, "pop", 0.4, { out: o10 });
    // 11 CTA
    let [s11] = seg(11);
    A(txa("COMMENT", 120, C.wht, { w: 1000 }), 0, 360, s11, "pop", 0.4);
    A(txa("RULE", 340, C.ylw, { w: 1000, glow: C.ylw }), 0, 110, s11 + 0.5, "pop", 0.45, { live: pulse });
    A(pill("FOLLOW  @traders_station____", C.ylw, 34), 0, -110, s11 + 1.2, "pop", 0.4);
    A(pill("SAVE", C.teal, 40), -170, -250, s11 + 1.6, "pop", 0.4);
    A(pill("DOST KO BHEJO", C.blue, 40, C.wht), 150, -250, s11 + 1.9, "pop", 0.4);
    return S; };
  SC.cover = (s) => { const S = stage(C.org); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleMid(S, L, true);
    A(txa("1 JAN 2027 SE", 100, C.wht, { w: 1000 }), 0, 395, 0, "fade", 0.01);
    A(txa("BANK", 250, C.red, { w: 1000, glow: C.red }), 0, 190, 0, "fade", 0.01);
    A(txa("ZABARDASTI", 150, C.ylw, { w: 1040 }), 0, 10, 0, "fade", 0.01);
    A(txa("INSURANCE? BAND", 100, C.wht, { w: 1040 }), 0, -140, 0, "fade", 0.01);
    A(pill("RBI KA NAYA RULE", C.teal, 36), 0, -280, 0, "fade", 0.01);
    return S; };
  return SC;
}
