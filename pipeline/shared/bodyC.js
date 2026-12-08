  const L = T.L;
  SC.main = (s) => { const S = stage(C.ylw); const A = S.add;
    const o0 = L[1][0] - 0.05;
    A(txa("AAJ KA", 120, C.wht, { w: 1000 }), 0, 740, 0, "pop", 0.4, { out: o0 });
    A(txa("₹1 CRORE", 250, C.ylw, { w: 1000, glow: C.ylw }), 0, 540, 0.1, "pop", 0.4, { out: o0 });
    A(txa("20 SAAL BAAD", 130, C.wht, { w: 1000 }), 0, 340, 0.9, "pop", 0.4, { out: o0 });
    A(txa("KITNE KA?", 210, C.red, { w: 1000, glow: C.red }), 0, 150, 1.9, "pop", 0.45, { out: o0, live: (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6)) });
    // 1-4 bars
    const s1 = L[1][0], oB = L[5][0] - 0.05;
    A(pill("₹1 CRORE KI VALUE · 20 SAAL BAAD", C.teal, 34), 0, 800, s1, "pop", 0.4, { out: oB });
    A(rect(500, 54, C.gry), -340 + 250, 700, s1 + 0.2, "fade", 0.3, { out: oB });
    A(txa("AAJ", 44, C.dim, { w: 200 }), -430, 700, s1 + 0.2, "fade", 0.3, { out: oB });
    A(txa("₹100 LAKH", 46, C.wht, { w: 500 }), -90, 700, s1 + 0.4, "fade", 0.3, { out: oB, z: 3 });
    const rows = [[4, 45.6, C.teal, s1 + 2.2, s1 + 5.2, 480], [5, 37.7, C.ylw, L[2][0] + 0.1, L[2][0] + 1.5, 330], [6, 31.2, C.org, L[3][0] + 0.0, L[3][0] + 1.3, 180], [7, 25.8, C.red, L[4][0] + 0.0, L[4][0] + 1.3, 30]];
    rows.forEach(([r, v, col, ta, tc, y]) => {
      A(txa(r + "%", 110, col, { w: 260 }), -430, y + 8, ta, "pop", 0.35, { out: oB });
      A(txa("INFLATION", 24, C.dim, { w: 260 }), -430, y - 66, ta + 0.1, "fade", 0.3, { out: oB });
      const bar = rect(1, 80, col); A(bar, -340, y, ta, "fade", 0.1, { out: oB, live: (o, lt) => { const q = eo((lt - tc) / 1.3); const val = lerp(100, v, q); const len = val * 5 * Math.min(1, eo((lt - ta) / 0.4)); o.scale.x = Math.max(1, len); o.position.x = -340 + len / 2; } });
      const lab = dyn(460, 110, (g, w, h, val) => { g.font = "400 72px Anton, Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = hex(col); g.fillText("₹" + Math.round(val) + " LAKH", 6, h / 2 + 4); });
      A(lab, 0, y, ta, "fade", 0.1, { out: oB, live: (o, lt) => { const q = eo((lt - tc) / 1.3); const val = lerp(100, v, q); const len = val * 5 * Math.min(1, eo((lt - ta) / 0.4)); o.position.x = -340 + len + 20 + 230; o.userData.set(Math.round(val), val); } }); });
    A(pill("ASSUMPTION HAI · FORECAST NAHI", C.gry, 28, C.wht), 0, -160, L[4][0] + 2.0, "pop", 0.4, { out: oB });
    // 5 five percent
    const s5 = L[5][0], o5 = L[6][0] - 0.05;
    A(txa("AAJ: ₹1 CRORE MEIN JO AATA HAI", 58, C.wht, { w: 1040 }), 0, 780, s5 + 0.2, "pop", 0.4, { out: o5 });
    A(txa("20 SAAL BAAD (5% INFLATION)", 58, C.dim, { w: 1040 }), 0, 640, s5 + 3.6, "pop", 0.4, { out: o5 });
    const cr = dyn(1000, 330, (g, w, h, v) => { g.font = "400 220px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff4d6d"; g.shadowBlur = 30; g.fillStyle = "#ffc933"; g.fillText("₹" + v.toFixed(2), w / 2, h / 2); });
    A(cr, 0, 430, s5 + 5.6, "fade", 0.3, { out: o5, live: (o, lt) => { const q = eo((lt - (s5 + 6.0)) / 2.0); const v = lerp(1, 2.65, q); o.userData.set(Math.round(v * 100), v); } });
    A(txa("CRORE", 150, C.wht, { w: 800 }), 0, 230, s5 + 6.0, "pop", 0.4, { out: o5 });
    A(pill("LAGBHAG · 5% PER YEAR ASSUMED", C.ylw, 34), 0, 90, s5 + 8.0, "pop", 0.4, { out: o5 });
    // 6
    const s6 = L[6][0], o6 = L[7][0] - 0.05;
    A(txa("SIRF BACHANA", 150, C.wht, { w: 1000 }), 0, 700, s6, "pop", 0.4, { out: o6 });
    A(txa("KAAFI NAHI", 170, C.red, { w: 1000 }), 0, 530, s6 + 0.2, "pop", 0.4, { out: o6 });
    A(pill("RETURN", C.teal, 70), -250, 250, s6 + 2.8, "pop", 0.4, { out: o6 });
    A(txa(">", 150, C.ylw, { w: 200 }), 0, 250, s6 + 3.4, "pop", 0.4, { out: o6 });
    A(pill("INFLATION", C.red, 70), 250, 250, s6 + 3.9, "pop", 0.4, { out: o6 });
    // 7 cta
    const s7 = L[7][0];
    A(txa("DOST KO BHEJO", 150, C.wht, { w: 1000 }), 0, 650, s7, "pop", 0.4);
    A(txa("JO BOLTA HAI", 90, C.dim, { w: 1000 }), 0, 510, s7 + 0.4, "pop", 0.4);
    A(txa("BAS ₹1 CRORE HO JAYE", 100, C.ylw, { w: 1040 }), 0, 400, s7 + 1.0, "pop", 0.4);
    A(pill("FOLLOW KARO  @traders_station____", C.ylw, 34), 0, 200, s7 + 2.4, "pop", 0.4, { live: (o, lt) => o.scale.setScalar(1 + 0.03 * Math.sin(lt * 5)) });
    return S; };
  SC.cover = (s) => { const S = stage(C.ylw); const A = S.add;
    A(txa("₹1 CRORE", 250, C.ylw, { w: 1000, glow: C.ylw }), 0, 620, 0, "fade", 0.01);
    A(txa("20 SAAL BAAD", 120, C.wht, { w: 1000 }), 0, 440, 0, "fade", 0.01);
    const ar = arrow(150, C.red, 22); ar.rotation.z = -Math.PI / 2; A(ar, 0, 300, 0, "fade", 0.01);
    A(txa("₹38 LAKH?", 200, C.red, { w: 1040, glow: C.red }), 0, 130, 0, "fade", 0.01);
    A(pill("5% INFLATION ASSUMED", C.teal, 40), 0, -90, 0, "fade", 0.01);
    return S; };
  return SC;
}
