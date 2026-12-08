  const L = T.L;
  const E = (i) => L[i][1];
  SC.main = (s) => { const S = stage(C.org); const A = S.add;
    // 0 hook
    const o0 = L[1][0] - 0.05;
    A(txa("GOLD LOAN", 190, C.ylw, { w: 1000 }), 0, 700, 0, "pop", 0.4, { out: o0 });
    A(txa("LIYA HAI?", 200, C.wht, { w: 1000 }), 0, 540, 0.12, "pop", 0.4, { out: o0 });
    A(ingot(620, 340), 0, 220, 0.3, "pop", 0.5, { out: o0, live: (o, lt) => { o.position.y = 220 + 12 * Math.sin(lt * 3); } });
    A(pill("YE DHYAN SE DEKHO", C.red, 42), 0, -90, 1.3, "pop", 0.4, { out: o0 });
    // 1 price fall
    const s1 = L[1][0], o1 = L[2][0] - 0.05;
    A(txa("GOLD KA RATE", 96, C.wht, { w: 1000 }), 0, 780, s1, "pop", 0.4, { out: o1 });
    const pc = dyn(900, 330, (g, w, h, v) => { g.font = "400 250px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff4d6d"; g.shadowBlur = 30; g.fillStyle = "#ff4d6d"; g.fillText("-" + v.toFixed(1) + "%", w / 2, h / 2); });
    A(pc, 0, 540, s1 + 0.5, "fade", 0.2, { out: o1, live: (o, lt) => { const q = eo((lt - (s1 + 0.6)) / 1.8); o.userData.set(Math.round(q * 278), q * 27.8); } });
    A(txa("JANUARY SE AB TAK", 64, C.dim, { w: 1000 }), 0, 360, s1 + 1.8, "pop", 0.4, { out: o1 });
    const pr = (d, v, col) => bigcard(470, 250, [{ t: d, s: 44, c: C.dim, y: 62 }, { t: "₹" + v, s: 62, c: col, y: 150 }], { edge: col });
    A(pr("29 JAN", "1,75,340", C.ylw), -260, 130, s1 + 4.3, "pop", 0.45, { out: o1 });
    A(arrow(60, C.red, 12), 0, 130, s1 + 5.4, "pop", 0.3, { out: o1 });
    A(pr("1 DEC", "1,26,585", C.red), 260, 130, s1 + 6.1, "pop", 0.45, { out: o1 });
    A(pill("PER 10 GM · 24K BENCHMARK", C.gry, 30, C.wht), 0, -110, s1 + 7.0, "pop", 0.4, { out: o1 });
    // 2 auctions
    const s2 = L[2][0], o2 = L[3][0] - 0.05;
    A(stamp("AUCTION NOTICES", C.red, 84, -0.05), 0, 700, s2, "pop", 0.4, { out: o2 });
    [["BAJAJ FINANCE", 1.4], ["FEDBANK", 2.3], ["DCB BANK", 3.0]].forEach(([n, d], i) => A(bigcard(760, 130, [{ t: n, s: 54, c: C.wht }], { edge: C.org }), 0, 480 - i * 160, s2 + d, "pop", 0.4, { out: o2 }));
    A(pill("DCB AUCTIONS: 10 & 11 DEC", C.ylw, 40), 0, 10, s2 + 3.9, "pop", 0.4, { out: o2 });
    // 3-5 example bars
    const s3 = L[3][0], o5 = L[6][0] - 0.05, Y0 = -200, H0 = 520;
    A(pill("EXAMPLE", C.teal, 40), 0, 790, s3, "pop", 0.35, { out: o5 });
    const t4 = L[4][0] + 0.5;
    const gh = (lt) => H0 * (1 - 0.28 * eo((lt - t4) / 1.4));
    const bar = (x, col, hf, lab, valf, t0) => { const b = rect(260, 1, col); A(b, x, Y0, t0, "fade", 0.1, { out: o5, live: (o, lt) => { const h = Math.max(1, hf(lt) * eo((lt - t0) / 0.7)); o.scale.y = h; o.position.y = Y0 + h / 2; } });
      const v = dyn(560, 120, (g, w, h, txt) => { g.font = "700 78px Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(col); g.fillText(txt, w / 2, h / 2); });
      A(v, x, Y0, t0, "fade", 0.1, { out: o5, live: (o, lt) => { const h = Math.max(1, hf(lt) * eo((lt - t0) / 0.7)); o.position.y = Y0 + h + 70; o.userData.set(valf(lt), "₹" + fmtIN(valf(lt))); } });
      A(txa(lab, 60, col, { w: 500 }), x, Y0 - 60, t0, "pop", 0.35, { out: o5 }); };
    bar(-230, C.ylw, gh, "GOLD", (lt) => Math.round(gh(lt) / H0 * 100000 / 100) * 100, s3 + 0.5);
    bar(230, C.blue, () => 390, "LOAN", () => 75000, s3 + 2.3);
    A(plane(cvs(1000, 20, (g) => { g.setLineDash([20, 14]); g.strokeStyle = hex(C.red); g.lineWidth = 6; g.beginPath(); g.moveTo(10, 10); g.lineTo(990, 10); g.stroke(); }), 1000, 20), 0, Y0 + 390, L[5][0] + 0.3, "fade", 0.4, { out: o5 });
    A(stamp("-28%", C.red, 90, 0.1), -230, 560, t4 + 0.2, "pop", 0.4, { out: o5 });
    const ltv = bigcard(760, 210, [{ t: "LTV 104%", s: 120, c: C.red, f: "A", y: 85 }, { t: "LOAN > GOLD (EXAMPLE)", s: 36, c: C.dim, y: 170 }], { edge: C.red, lw: 7 });
    A(ltv, 0, 700, L[5][0] + 1.6, "pop", 0.45, { out: o5, live: (o, lt) => { o.scale.setScalar(1 + 0.03 * Math.sin(lt * 6)); } });
    // 6-8 checklist
    const s6 = L[6][0], o9 = L[9][0] - 0.05;
    A(txa("TOH KYA KAREIN?", 120, C.ylw, { w: 1000 }), 0, 770, s6 + 0.1, "pop", 0.4, { out: o9 });
    const item = (n, a, b, y, t0, col) => { const c = card(960, 230, "", { fill: "rgba(14,24,46,.95)", edge: col, lw: 5, draw: (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.arc(100, h / 2, 56, 0, TAU); g.fill(); g.font = "400 78px Anton, Poppins"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#06101c"; g.fillText(String(n), 100, h / 2 + 4); g.textAlign = "left"; g.font = "700 46px Poppins"; g.fillStyle = "#fff"; g.fillText(a, 190, h / 2 - 34); g.fillStyle = hex(col); g.fillText(b, 190, h / 2 + 34); } }); A(c, 0, y, t0, "pop", 0.45, { out: o9 }); };
    item(1, "LOAN BALANCE + AAJ KA", "GOLD RATE CHECK KARO", 520, s6 + 1.4, C.teal);
    item(2, "THODA REPAY KARKE", "LOAN KAM KARO", 260, L[7][0] + 0.05, C.ylw);
    item(3, "NOTICE / CALL IGNORE NAHI,", "PEHLE LENDER SE BAAT KARO", 0, L[8][0] + 0.05, C.org);
    // 9 CTA
    const s9 = L[9][0];
    A(txa("DOST KO BHEJO", 150, C.wht, { w: 1000 }), 0, 640, s9, "pop", 0.4);
    A(txa("JISKA GOLD LOAN", 92, C.ylw, { w: 1000 }), 0, 500, s9 + 0.15, "pop", 0.4);
    A(txa("CHAL RAHA HAI", 92, C.ylw, { w: 1000 }), 0, 395, s9 + 0.25, "pop", 0.4);
    A(pill("FOLLOW KARO  @traders_station____", C.ylw, 34), 0, 180, s9 + 1.4, "pop", 0.4, { live: (o, lt) => o.scale.setScalar(1 + 0.03 * Math.sin(lt * 5)) });
    return S; };
  SC.cover = (s) => { const S = stage(C.org); const A = S.add;
    A(txa("GOLD LOAN", 210, C.ylw, { w: 1000 }), 0, 640, 0, "fade", 0.01);
    A(txa("AUCTION NOTICES", 112, C.wht, { w: 1000 }), 0, 490, 0, "fade", 0.01);
    A(ingot(640, 350), 0, 270, 0, "fade", 0.01);
    A(stamp("-28% GOLD", C.red, 110, 0.08), 0, -50, 0, "fade", 0.01);
    A(txa("AB KYA KAREIN?", 100, C.teal, { w: 1000 }), 0, -240, 0, "fade", 0.01);
    return S; };
  return SC;
}
