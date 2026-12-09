  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const clock = () => card(420, 420, "", { fill: "rgba(14,24,46,.94)", edge: C.ylw, lw: 8, r: 210, draw: (g, w, h) => { g.strokeStyle = "#ffc933"; g.lineWidth = 12; g.lineCap = "round"; const cx = w / 2, cy = h / 2; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(cx + Math.sin(a) * 160, cy - Math.cos(a) * 160); g.lineTo(cx + Math.sin(a) * 182, cy - Math.cos(a) * 182); g.lineWidth = 8; g.stroke(); } g.lineWidth = 16; g.beginPath(); g.moveTo(cx, cy); const ha = Math.PI / 12; g.lineTo(cx + Math.sin(ha) * 90, cy - Math.cos(ha) * 90); g.stroke(); g.strokeStyle = "#ff4d6d"; g.lineWidth = 10; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, cy + 130); g.stroke(); g.fillStyle = "#fff"; g.beginPath(); g.arc(cx, cy, 14, 0, 7); g.fill(); } });
  SC.main = (s) => { const S = stage(C.blue); const A = (o, x, y, ...r) => S.add(o, x, y - 210, ...r); styleSci(S, L);
    // 0 hook
    let [s0, o0] = seg(0);
    A(txa("AAJ RAAT", 130, C.wht, { w: 1000 }), 0, 780, 0, "pop", 0.35, { out: o0 });
    A(txa("12:30 BAJE", 230, C.ylw, { w: 1000, glow: C.ylw }), 0, 600, 0.15, "pop", 0.4, { out: o0, live: pulse });
    A(clock(), 0, 260, 0.6, "pop", 0.45, { out: o0 });
    A(pill("GOLD", C.ylw, 44), -280, 20, 2.4, "pop", 0.4, { out: o0 });
    A(pill("SIP", C.teal, 44), 280, 20, 3.4, "pop", 0.4, { out: o0 });
    A(txa("PAR ASAR?", 90, C.red, { w: 1000 }), 0, -40, 4.4, "pop", 0.4, { out: o0 });
    // 1 fed decision
    let [s1, o1] = seg(1);
    A(txa("US FED", 230, C.blue, { w: 1000, glow: C.blue }), 0, 720, s1, "pop", 0.4, { out: o1 });
    A(txa("RATE DECISION", 110, C.wht, { w: 1040 }), 0, 530, s1 + 0.3, "pop", 0.4, { out: o1 });
    A(pill("10 DEC · 12:30 AM IST", C.ylw, 48), 0, 360, s1 + 1.3, "pop", 0.4, { out: o1 });
    A(pill("9 DEC, 2:00 PM ET", C.gry, 30, C.wht), 0, 230, s1 + 2.2, "pop", 0.4, { out: o1 });
    // 2 rate and odds
    let [s2, o2] = seg(2);
    A(txa("ABHI FED RATE", 64, C.dim, { w: 1040 }), 0, 800, s2, "pop", 0.4, { out: o2 });
    A(txa("3.75–4%", 230, C.ylw, { w: 1000 }), 0, 640, s2 + 0.1, "pop", 0.4, { out: o2 });
    A(txa("0.25% HIKE KA CHANCE", 64, C.wht, { w: 1040 }), 0, 440, s2 + 1.6, "pop", 0.4, { out: o2 });
    const pc = dyn(700, 330, (g, w, h, v) => { g.font = "400 260px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff4d6d"; g.shadowBlur = 30; g.fillStyle = "#ff4d6d"; g.fillText("~" + v + "%", w / 2, h / 2); });
    A(pc, 0, 250, s2 + 1.8, "fade", 0.2, { out: o2, live: (o, lt) => { const q = eo((lt - (s2 + 2.0)) / 1.2); o.userData.set(Math.round(q * 95), Math.round(q * 95)); } });
    A(pill("FUTURES · REPORTS KE MUTABIQ", C.gry, 28, C.wht), 0, 60, s2 + 3.2, "pop", 0.4, { out: o2 });
    // 3 inflation bars
    let [s3, o3] = seg(3);
    A(txa("WAJAH? US INFLATION", 76, C.wht, { w: 1040 }), 0, 800, s3, "pop", 0.4, { out: o3 });
    A(txa("TARGET", 52, C.dim, { w: 300 }), -330, 620, s3 + 0.5, "fade", 0.3, { out: o3 });
    A(rect(1, 90, C.teal), -210, 540, s3 + 0.5, "fade", 0.1, { out: o3, live: (o, lt) => { const q = eo((lt - (s3 + 0.6)) / 0.8); const len = Math.max(1, 2 * 150 * q); o.scale.x = len; o.position.x = -210 + len / 2; } });
    A(txa("2%", 90, C.teal, { w: 300 }), 200, 540, s3 + 1.3, "pop", 0.4, { out: o3 });
    A(txa("CORE PCE (OCT)", 52, C.dim, { w: 500 }), -270, 360, s3 + 1.8, "fade", 0.3, { out: o3 });
    A(rect(1, 90, C.red), -210, 280, s3 + 1.8, "fade", 0.1, { out: o3, live: (o, lt) => { const q = eo((lt - (s3 + 1.9)) / 1.0); const len = Math.max(1, 3.3 * 150 * q); o.scale.x = len; o.position.x = -210 + len / 2; } });
    A(txa("3.3%", 110, C.red, { w: 320, glow: C.red }), 380, 280, s3 + 3.0, "pop", 0.4, { out: o3 });
    // 4 tone + three effects
    let [s4, o4] = seg(4);
    A(txa("ASLI SAWAAL", 100, C.dim, { w: 1000 }), 0, 780, s4, "pop", 0.4, { out: o4 });
    A(txa("FED KA TONE", 200, C.ylw, { w: 1000, glow: C.ylw }), 0, 590, s4 + 0.4, "pop", 0.4, { out: o4 });
    A(pill("3 ASAR · LAST WALA SABSE IMPORTANT", C.red, 34), 0, 400, s4 + 1.8, "pop", 0.4, { out: o4 });
    A(pill("1", C.gry, 60, C.wht), -200, 230, s4 + 2.4, "pop", 0.35, { out: o4 });
    A(pill("2", C.gry, 60, C.wht), 0, 230, s4 + 2.7, "pop", 0.35, { out: o4 });
    A(pill("3", C.gry, 60, C.wht), 200, 230, s4 + 3.0, "pop", 0.35, { out: o4 });
    // 5 gold
    let [s5, o5] = seg(5);
    A(pill("ASAR 1/3 · GOLD", C.ylw, 40), 0, 800, s5, "pop", 0.4, { out: o5 });
    A(ingot(560, 300), 0, 560, s5 + 0.2, "pop", 0.45, { out: o5, live: (o, lt) => { o.position.y = 350 - 40 * eo((lt - (s5 + 2.6)) / 1.0) + 8 * Math.sin(lt * 3); } });
    A(pill("DOLLAR MAZBOOT", C.blue, 48, C.wht), 0, 330, s5 + 1.0, "pop", 0.4, { out: o5 });
    const ar = arrow(120, C.red, 20); A(ar, 0, 190, s5 + 1.8, "pop", 0.35, { out: o5, live: (o) => { o.rotation.z = -Math.PI / 2; } });
    A(txa("GOLD PAR DABAV", 100, C.red, { w: 1040 }), 0, 40, s5 + 2.6, "pop", 0.4, { out: o5 });
    A(pill("SAKTA HAI · GUARANTEE NAHI", C.gry, 28, C.wht), 0, -20, s5 + 3.0, "pop", 0.4, { out: o5 });
    // 6 rupee
    let [s6, o6] = seg(6);
    A(pill("ASAR 2/3 · RUPEE + FII", C.org, 40), 0, 800, s6, "pop", 0.4, { out: o6 });
    A(txa("₹", 420, C.org, { w: 600, glow: C.org }), 0, 520, s6 + 0.2, "pop", 0.45, { out: o6, live: (o, lt) => { o.position.y = 310 - 30 * eo((lt - (s6 + 2.2)) / 1.0); } });
    A(pill("MAZBOOT DOLLAR", C.blue, 48, C.wht), 0, 270, s6 + 1.0, "pop", 0.4, { out: o6 });
    A(txa("RUPEE PAR DABAV", 100, C.red, { w: 1040 }), 0, 110, s6 + 2.0, "pop", 0.4, { out: o6 });
    A(pill("FII KA MOOD BHI BADAL SAKTA HAI", C.gry, 28, C.wht), 0, 0, s6 + 3.0, "pop", 0.4, { out: o6 });
    // 7 SIP
    let [s7, o7] = seg(7);
    A(pill("ASAR 3/3 · TUMHARI SIP", C.teal, 40), 0, 800, s7, "pop", 0.4, { out: o7 });
    A(txa("SIP", 400, C.teal, { w: 800, glow: C.teal }), 0, 520, s7 + 0.2, "pop", 0.45, { out: o7 });
    A(txa("EK RAAT KI HEADLINE", 76, C.wht, { w: 1040 }), 0, 330, s7 + 1.2, "pop", 0.4, { out: o7 });
    A(txa("LONG TERM PLAN", 100, C.ylw, { w: 1040 }), 0, 190, s7 + 2.0, "pop", 0.4, { out: o7 });
    A(txa("MAT BADLO", 100, C.ylw, { w: 1040 }), 0, 60, s7 + 2.5, "pop", 0.4, { out: o7 });
    // 8 market
    let [s8, o8] = seg(8);
    A(txa("10 DEC", 260, C.ylw, { w: 1000, glow: C.ylw }), 0, 720, s8, "pop", 0.4, { out: o8 });
    A(txa("MARKET HIL SAKTA HAI", 80, C.wht, { w: 1040 }), 0, 520, s8 + 0.4, "pop", 0.4, { out: o8 });
    A(crossI(C.red, 150), -300, 330, s8 + 1.8, "pop", 0.4, { out: o8 });
    A(txa("JALDBAAZI MEIN", 70, C.red, { w: 800 }), 120, 370, s8 + 1.9, "pop", 0.4, { out: o8 });
    A(txa("ORDER NAHI", 100, C.red, { w: 800 }), 120, 260, s8 + 2.2, "pop", 0.4, { out: o8 });
    // 9 hike or hold
    let [s9, o9] = seg(9);
    A(txa("HIKE YA HOLD?", 150, C.wht, { w: 1040 }), 0, 760, s9, "pop", 0.4, { out: o9 });
    A(pill("HIKE", C.red, 90, C.wht), -230, 500, s9 + 0.5, "pop", 0.4, { out: o9 });
    A(txa("VS", 70, C.dim, { w: 300 }), 0, 500, s9 + 0.8, "pop", 0.3, { out: o9 });
    A(pill("HOLD", C.teal, 90), 230, 500, s9 + 1.1, "pop", 0.4, { out: o9 });
    A(txa("COMMENT KARO", 110, C.ylw, { w: 1040 }), 0, 270, s9 + 1.7, "pop", 0.4, { out: o9, live: pulse });
    // 10 CTA
    let [s10] = seg(10);
    A(txa("SAVE · SHARE", 140, C.wht, { w: 1040 }), 0, 700, s10, "pop", 0.4);
    A(txa("DOST KO BHEJO", 100, C.teal, { w: 1040 }), 0, 520, s10 + 0.5, "pop", 0.4);
    A(pill("FOLLOW KARO  @traders_station____", C.ylw, 34), 0, 340, s10 + 1.2, "pop", 0.4, { live: (o, lt) => o.scale.setScalar(1 + 0.03 * Math.sin(lt * 5)) });
    return S; };
  SC.cover = (s) => { const S = stage(C.blue); styleSci(S, L, true); const A = (o, x, y, ...r) => S.add(o, x, y - 210, ...r);
    A(txa("AAJ RAAT", 120, C.wht, { w: 1000 }), 0, 910, 0, "fade", 0.01);
    A(txa("FED HIKE?", 260, C.ylw, { w: 1000, glow: C.ylw }), 0, 690, 0, "fade", 0.01);
    A(clock(), 0, 340, 0, "fade", 0.01);
    A(txa("GOLD · RUPEE · SIP", 90, C.teal, { w: 1040 }), 0, 30, 0, "fade", 0.01);
    return S; };
  return SC;
}
