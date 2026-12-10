  const styleMicro = (S, L, cover) => { const A = S.add; const acc = C.ylw;
    A(plane(cvs(1080, 1500, (g, w, h) => { g.strokeStyle = "rgba(91,140,255,.14)"; g.lineWidth = 2; for (let x = 0; x <= w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }), 1080, 1500), 0, 250, 0, "fade", 0.01, { z: -20 });
    const fr = (w, h, x, y) => A(rect(w, h, acc, 0.95), x, y, 0, "fade", 0.01, { z: 5 });
    fr(1040, 10, 0, 925); fr(1040, 10, 0, -345); fr(10, 1280, -525, 290); fr(10, 1280, 525, 290);
    [[-525, 925], [525, 925], [-525, -345], [525, -345]].forEach(([x, y]) => A(rect(34, 34, C.red), x, y, 0, "fade", 0.01, { z: 6 }));
    if (!cover) {
      A(rect(980, 30, C.gry), 0, 880, 0, "fade", 0.01, { z: 4 });
      const fill = rect(1, 30, C.teal);
      A(fill, -490, 880, 0, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const d = Math.max(0.5, L[i][1] - L[i][0]); const p = clamp((lt - L[i][0]) / d); const len = Math.max(1, 980 * (1 - p)); o.scale.x = len; o.position.x = -490 + len / 2; o.material.color.setHex(p > 0.75 ? C.red : p > 0.5 ? C.org : C.teal); } });
      const lv = dyn(420, 80, (g, w, h, n) => { g.font = "700 40px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#ffc933"; g.fillText("LEVEL " + n + "/" + L.length, 6, h / 2); });
      A(lv, -300, 828, 0, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; o.userData.set(i, i + 1); } });
    }
    A(plane(cvs(1080, 1920, (g, w, h) => { g.fillStyle = "rgba(0,0,0,.07)"; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); }), 1080, 1920), 0, 170, 0, "fade", 0.01, { z: 100 });
  };
  const styleSci = (S, L, cover) => { const A = S.add;
    A(plane(cvs(1080, 900, (g, w, h) => { const vx = w / 2, vy = 0; g.strokeStyle = "rgba(46,230,192,.35)"; g.lineWidth = 2; for (let i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(vx, vy); g.lineTo(vx + i * 160, h); g.stroke(); } for (let k = 1; k < 12; k++) { const y = h * Math.pow(k / 12, 2); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(7,13,24,1)"); gr.addColorStop(0.5, "rgba(7,13,24,0)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), 1080, 900), 0, -250, 0, "fade", 0.01, { z: -20 });
    const r1 = circle(420, C.blue, 0.35, 5); A(r1, 0, 330, 0, "fade", 0.01, { z: -15, live: (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 1.5)) });
    const r2 = circle(330, C.teal, 0.22, 3); A(r2, 0, 330, 0, "fade", 0.01, { z: -15, live: (o, lt) => o.scale.setScalar(1 + 0.05 * Math.sin(lt * 2 + 1)) });
    const dash = plane(cvs(900, 900, (g, w, h) => { g.strokeStyle = "rgba(255,201,51,.5)"; g.lineWidth = 6; g.setLineDash([30, 40]); g.beginPath(); g.arc(w / 2, h / 2, 430, 0, TAU); g.stroke(); }), 900, 900);
    A(dash, 0, 330, 0, "fade", 0.01, { z: -14, live: (o, lt) => { o.rotation.z = -lt * 0.25; } });
    // (no frame/border: user rule 10 Dec 2026)
    if (!cover) {
      A(rect(1080, 6, C.teal, 0.3), 0, 0, 0, "fade", 0.01, { z: 4, live: (o, lt) => { o.position.y = 900 - ((lt * 220) % 1250); } });
      const tag = dyn(520, 70, (g, w, h) => { g.font = "700 30px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#2ee6c0"; g.fillText("● LIVE · FED WATCH", 6, h / 2); });
      A(tag, -250, 880, 0, "fade", 0.01, { z: 5, live: (o, lt) => { o.userData.set("a"); o.visible = Math.floor(lt * 1.5) % 2 === 0 || true; } });
    }
  };
  // Safe-zone version of the microgame layer: all UI inside screen y 285-1490 / x 40-1040 (world y = 1130 - screen y). Timer at y~425, level text ~470.
  const styleMicroSafe = (S, L, cover) => { const A = S.add; const acc = C.ylw;
    A(plane(cvs(1080, 1500, (g, w, h) => { g.strokeStyle = "rgba(91,140,255,.14)"; g.lineWidth = 2; for (let x = 0; x <= w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }), 1080, 1500), 0, 250, 0, "fade", 0.01, { z: -20 });
    const fr = (w, h, x, y) => A(rect(w, h, acc, 0.95), x, y, 0, "fade", 0.01, { z: 5 });
    if (!cover) {
      A(rect(900, 26, C.gry), 0, 700, 0, "fade", 0.01, { z: 4 });
      const fill = rect(1, 26, C.teal);
      A(fill, -450, 700, 0, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const d = Math.max(0.5, L[i][1] - L[i][0]); const p = clamp((lt - L[i][0]) / d); const len = Math.max(1, 900 * (1 - p)); o.scale.x = len; o.position.x = -450 + len / 2; o.material.color.setHex(p > 0.75 ? C.red : p > 0.5 ? C.org : C.teal); } });
      const lv = dyn(420, 80, (g, w, h, n) => { g.font = "700 38px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#ffc933"; g.fillText("LEVEL " + n + "/" + L.length, 6, h / 2); });
      A(lv, -240, 650, 0, "fade", 0.01, { z: 5, live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; o.userData.set(i, i + 1); } });
    }
    A(plane(cvs(1080, 1920, (g, w, h) => { g.fillStyle = "rgba(0,0,0,.07)"; for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); }), 1080, 1920), 0, 170, 0, "fade", 0.01, { z: 100 });
  };

  // Midcentury-toon layer (flat atomic-age shapes, cream/mustard/teal blocks) + safe-zone microgame UI. No frame box.
  const styleMid = (S, L, cover) => { const A = S.add;
    const sb = (r, n, col, op) => plane(cvs(r * 2 + 20, r * 2 + 20, (g, w, h) => { g.fillStyle = hex(col); g.globalAlpha = op; g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU, rr_ = i % 2 ? r * 0.45 : r; g.lineTo(w / 2 + Math.cos(a) * rr_, h / 2 + Math.sin(a) * rr_); } g.closePath(); g.fill(); }), r * 2 + 20, r * 2 + 20);
    const bm = (col, op) => plane(cvs(600, 300, (g) => { g.fillStyle = hex(col); g.globalAlpha = op; g.beginPath(); g.moveTo(20, 40); g.quadraticCurveTo(300, 330, 580, 40); g.quadraticCurveTo(300, 150, 20, 40); g.fill(); }), 600, 300);
    A(circle(300, 0xffc933, 0.07), -420, 700, 0, "fade", 0.01, { z: -30 });
    A(circle(220, 0x2ee6c0, 0.07), 440, -300, 0, "fade", 0.01, { z: -30 });
    A(bm(0x2ee6c0, 0.1), 300, 560, 0, "fade", 0.01, { z: -29, live: (o, lt) => { o.rotation.z = 0.1 + 0.03 * Math.sin(lt); } });
    A(sb(130, 8, 0xff9a3c, 0.09), -400, -200, 0, "fade", 0.01, { z: -29, live: (o, lt) => { o.rotation.z = lt * 0.15; } });
    A(sb(90, 6, 0xffc933, 0.1), 420, 260, 0, "fade", 0.01, { z: -29, live: (o, lt) => { o.rotation.z = -lt * 0.2; } });
    styleMicroSafe(S, L, cover);
  };
