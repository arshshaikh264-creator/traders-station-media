  // 9 Dec 2026 reel: "Pakistan airstrike on India in 24-48 hrs" rumour vs facts. Style: comic-history (main) + scifi-toon accent. Safe zone.
  const L = T.L; const N = L.length;
  const seg = (i) => [L[i][0], i < N - 1 ? L[i + 1][0] - 0.03 : undefined];
  const pulse = (o, lt) => o.scale.setScalar(1 + 0.04 * Math.sin(lt * 6));
  const shake = (o, lt) => { o.rotation.z = 0.06 * Math.sin(lt * 16); };
  const CREAM = 0xfff3d6, INK = 0x06101c, GRN = 0x39e75f;
  // comic title: Anton caps, cream with heavy ink outline + offset shadow
  const ttl = (s, size, color = CREAM, w = 1040) => plane(cvs(w, Math.ceil(size * 1.6), (g, W, H) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.fillStyle = "#000"; g.fillText(s, W / 2 + size * 0.06, H / 2 + size * 0.1); g.lineWidth = size * 0.14; g.strokeStyle = "#06101c"; g.strokeText(s, W / 2, H / 2 + size * 0.04); g.fillStyle = hex(color); g.fillText(s, W / 2, H / 2 + size * 0.04); }), w, Math.ceil(size * 1.6));
  // caption box (comic narration box)
  const capbox = (s, size = 34, bg = 0xffc933, tc = INK) => { const w = Math.ceil(size * s.length * 0.6 + 70), h = Math.ceil(size * 2.1); return plane(cvs(w + 12, h + 12, (g, W, H) => { g.fillStyle = "#000"; g.fillRect(12, 12, w, h); g.fillStyle = hex(bg); g.fillRect(0, 0, w, h); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.strokeRect(3, 3, w - 6, h - 6); g.font = `700 ${size}px Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(tc); g.fillText(s, w / 2, h / 2 + 2); }), w + 12, h + 12); };
  const stampC = (label, color, size = 80, rot = -0.12) => { const w = Math.ceil(size * label.length * 0.62 + 90), h = Math.ceil(size * 1.8); const m = plane(cvs(w, h, (g) => { g.strokeStyle = hex(color); g.lineWidth = 12; rr(g, 8, 8, w - 16, h - 16, 14); g.stroke(); g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = hex(color); g.fillText(label, w / 2, h / 2 + size * 0.04); }), w, h); m.rotation.z = rot; return m; };
  const post = (lines, s = 640, warn = true) => plane(cvs(s, s * 0.5, (g, w, h) => { g.fillStyle = "#0d1526"; rr(g, 6, 6, w - 12, h - 12, 22); g.fill(); g.lineWidth = 5; g.strokeStyle = "#2a3550"; g.stroke(); g.fillStyle = "#5b8cff"; g.beginPath(); g.arc(60, 60, 28, 0, TAU); g.fill(); g.fillStyle = "#93a0be"; g.fillRect(104, 42, 160, 16); g.fillRect(104, 66, 100, 12); g.font = "700 30px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; lines.forEach((ln, i) => { g.fillStyle = i === 0 && warn ? "#ff4d6d" : "#e8eefc"; g.fillText(ln, 34, 130 + i * 44); }); g.fillStyle = "#2a3550"; for (let i = 0; i < 4; i++) g.fillRect(34 + i * 140, h - 46, 70, 12); }), s, s * 0.5);
  const counter = (w, h, size, color, pre = "", post = "") => dyn(w, h, (g, W, H, v) => { g.font = `400 ${size}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 12; g.strokeStyle = "#06101c"; g.strokeText(pre + fmtIN(v) + post, W / 2, H / 2); g.fillStyle = hex(color); g.fillText(pre + fmtIN(v) + post, W / 2, H / 2); });
  const count = (t0, dur, to) => (o, lt) => { const v = Math.round(eo((lt - t0) / dur) * to); o.userData.set(v, v); };
  const clock = (s, txt = "3:30") => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#fff3d6"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.44, 0, TAU); g.fill(); g.lineWidth = 10; g.strokeStyle = "#06101c"; g.stroke(); g.lineCap = "round"; g.lineWidth = 12; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2, h * 0.74); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w * 0.62, h * 0.62); g.stroke(); g.font = `700 ${h * 0.14}px Poppins`; g.fillStyle = "#06101c"; g.textAlign = "center"; g.fillText(txt + " AM", w / 2, h * 0.32); }), s, s);
  const moon = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.4, 0, TAU); g.fill(); g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(w * 0.66, h * 0.4, w * 0.36, 0, TAU); g.fill(); }), s, s);
  const jet = (s, col = 0xe8eefc) => plane(cvs(s, s * 0.5, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.moveTo(w * 0.95, h * 0.5); g.lineTo(w * 0.55, h * 0.42); g.lineTo(w * 0.35, h * 0.05); g.lineTo(w * 0.27, h * 0.05); g.lineTo(w * 0.38, h * 0.42); g.lineTo(w * 0.12, h * 0.44); g.lineTo(w * 0.05, h * 0.25); g.lineTo(w * 0.02, h * 0.25); g.lineTo(w * 0.05, h * 0.5); g.lineTo(w * 0.02, h * 0.75); g.lineTo(w * 0.05, h * 0.75); g.lineTo(w * 0.12, h * 0.56); g.lineTo(w * 0.38, h * 0.58); g.lineTo(w * 0.27, h * 0.95); g.lineTo(w * 0.35, h * 0.95); g.lineTo(w * 0.55, h * 0.58); g.closePath(); g.fill(); }), s, s * 0.5);
  const siren = (s) => dyn(s, s, (g, w, h, on) => { g.fillStyle = on ? "#ff4d6d" : "#7a1f30"; if (on) { g.shadowColor = "#ff4d6d"; g.shadowBlur = 40; } g.beginPath(); g.arc(w / 2, h * 0.55, w * 0.3, Math.PI, 0); g.fill(); g.shadowBlur = 0; g.fillStyle = "#2a3550"; g.fillRect(w * 0.15, h * 0.55, w * 0.7, h * 0.12); });
  const blink = (o, lt) => o.userData.set(Math.floor(lt * 4) % 2, Math.floor(lt * 4) % 2);
  const tape = (label, w = 1300) => plane(cvs(w, 130, (g, W, H) => { g.fillStyle = "#ff4d6d"; g.fillRect(0, 15, W, 100); g.fillStyle = "#06101c"; g.fillRect(0, 15, W, 8); g.fillRect(0, 107, W, 8); g.font = "400 70px Anton, Poppins"; g.textBaseline = "middle"; g.fillStyle = "#fff"; for (let x = -100; x < W; x += label.length * 44 + 80) g.fillText(label, x, H / 2 + 4); }), w, 130);
  // location tile (no borders drawn): rounded block with name + optional pin
  const tileL = (name, col, w = 360, h = 200) => plane(cvs(w + 12, h + 12, (g, W, H) => { g.fillStyle = "#000"; rr(g, 12, 12, w, h, 26); g.fill(); g.fillStyle = hex(col); rr(g, 0, 0, w, h, 26); g.fill(); g.lineWidth = 7; g.strokeStyle = "#06101c"; g.stroke(); g.fillStyle = "rgba(255,255,255,.12)"; for (let y = 14; y < h; y += 22) for (let x = 14 + (y / 22 % 2) * 11; x < w; x += 22) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } g.font = `400 ${Math.min(54, w / name.length * 1.5)}px Anton, Poppins`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff3d6"; g.fillText(name, w / 2, h / 2 + 4); }), w + 12, h + 12);
  const pin = (label, col = 0xff4d6d) => plane(cvs(Math.ceil(110 + label.length * 21), 150, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.arc(40, 50, 26, Math.PI, 0); g.lineTo(40, 100); g.closePath(); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(40, 50, 10, 0, TAU); g.fill(); g.font = "700 32px Poppins"; g.textBaseline = "middle"; g.lineWidth = 6; g.strokeStyle = "#06101c"; g.strokeText(label, 80, 52); g.fillStyle = "#fff3d6"; g.fillText(label, 80, 52); }), Math.ceil(110 + label.length * 21), 150);
  const shield = (s, col = 0x2ee6c0) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = hex(col); g.beginPath(); g.moveTo(w / 2, h * 0.08); g.lineTo(w * 0.88, h * 0.22); g.quadraticCurveTo(w * 0.86, h * 0.72, w / 2, h * 0.94); g.quadraticCurveTo(w * 0.14, h * 0.72, w * 0.12, h * 0.22); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.stroke(); }), s, s);
  const blast = (s) => plane(cvs(s, s, (g, w, h) => { const pts = 14; g.fillStyle = "#ff9a3c"; g.beginPath(); for (let i = 0; i < pts * 2; i++) { const a = (i / (pts * 2)) * TAU, r = i % 2 ? w * 0.26 : w * 0.46; g.lineTo(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = "#06101c"; g.stroke(); g.fillStyle = "#ffc933"; g.beginPath(); g.arc(w / 2, h / 2, w * 0.2, 0, TAU); g.fill(); }), s, s);
  const mine = (s) => plane(cvs(s, s * 0.7, (g, w, h) => { g.fillStyle = "#3a2a1a"; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.3, h * 0.25); g.lineTo(w * 0.7, h * 0.25); g.lineTo(w, h); g.fill(); g.fillStyle = "#06101c"; g.beginPath(); g.arc(w / 2, h, w * 0.18, Math.PI, 0); g.fill(); g.fillStyle = "#ffc933"; g.fillRect(w * 0.08, h * 0.7, w * 0.2, h * 0.16); g.fillStyle = "#93a0be"; g.beginPath(); g.arc(w * 0.12, h * 0.9, 10, 0, TAU); g.arc(w * 0.24, h * 0.9, 10, 0, TAU); g.fill(); }), s, s * 0.7);
  const crosshair = (s) => plane(cvs(s, s, (g, w, h) => { g.strokeStyle = "#ff4d6d"; g.lineWidth = 7; g.beginPath(); g.arc(w / 2, h / 2, w * 0.4, 0, TAU); g.stroke(); g.beginPath(); g.arc(w / 2, h / 2, w * 0.22, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h * 0.3); g.moveTo(w / 2, h * 0.7); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w * 0.3, h / 2); g.moveTo(w * 0.7, h / 2); g.lineTo(w, h / 2); g.stroke(); }), s, s);
  const search = (q, res, ok = false, w = 860) => dyn(w, 220, (g, W, H, k) => { g.fillStyle = "#0d1526"; rr(g, 4, 4, W - 8, 90, 45); g.fill(); g.lineWidth = 4; g.strokeStyle = "#2a3550"; g.stroke(); g.font = "500 32px Poppins"; g.fillStyle = "#e8eefc"; g.textBaseline = "middle"; g.textAlign = "left"; const n = Math.min(q.length, Math.floor(k)); g.fillText(q.slice(0, n) + (n < q.length ? "|" : ""), 34, 50); if (k > q.length + 6) { g.fillStyle = ok ? "rgba(46,230,192,.18)" : "rgba(255,77,109,.18)"; rr(g, 4, 118, W - 8, 90, 16); g.fill(); g.strokeStyle = ok ? "#2ee6c0" : "#ff4d6d"; g.stroke(); g.font = "700 34px Poppins"; g.fillStyle = ok ? "#2ee6c0" : "#ff4d6d"; g.textAlign = "center"; g.fillText(res, W / 2, 164); } });
  const typing = (t0, cps = 22) => (o, lt) => { const v = Math.floor((lt - t0) * cps); o.userData.set(v, v); };
  const chili = (s) => plane(cvs(s, s, (g, w, h) => { g.fillStyle = "#ff4d6d"; g.beginPath(); g.moveTo(w * 0.25, h * 0.3); g.quadraticCurveTo(w * 0.9, h * 0.3, w * 0.75, h * 0.9); g.quadraticCurveTo(w * 0.5, h * 0.55, w * 0.25, h * 0.45); g.fill(); g.fillStyle = "#39e75f"; g.fillRect(w * 0.15, h * 0.28, w * 0.14, h * 0.12); }), s, s);
  const iconTxt = (emo, s = 120) => plane(cvs(s, s, (g, w, h) => { g.font = `${s * 0.7}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(emo, w / 2, h / 2 + 6); }), s, s);

  // ---------- style layer: comic-history (dark) + scifi HUD accent + microgame-free timer ----------
  const styleComic = (S, L, cover) => { const A = S.add;
    A(plane(cvs(1080, 1920, (g, w, h) => { for (let y = 0; y < h; y += 18) for (let x = (y / 18 % 2) * 9; x < w; x += 18) { const d = Math.hypot(x - w / 2, y - h * 0.45) / (w * 0.9); g.fillStyle = `rgba(255,243,214,${0.05 * (1 - Math.min(1, d))})`; g.beginPath(); g.arc(x, y, 3.2 * (1 - Math.min(0.9, d)), 0, TAU); g.fill(); } }), 1080, 1920), 0, 170, -0.1, "fade", 0.01, { z: -25 });
    // speed lines (comic) radiating faintly
    A(plane(cvs(1080, 1300, (g, w, h) => { g.strokeStyle = "rgba(255,201,51,.06)"; g.lineWidth = 6; for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * 200, h / 2 + Math.sin(a) * 200); g.lineTo(w / 2 + Math.cos(a) * 900, h / 2 + Math.sin(a) * 900); g.stroke(); } }), 1080, 1300), 0, 280, -0.1, "fade", 0.01, { z: -24, live: (o, lt) => { o.rotation.z = lt * 0.02; } });
    if (!cover) {
      A(rect(880, 22, C.gry), 0, 690, -0.1, "fade", 0.01, { z: 6 });
      const fill = rect(1, 22, C.ylw);
      A(fill, -440, 690, -0.1, "fade", 0.01, { z: 7, live: (o, lt) => { const p = clamp(lt / T.duration); const len = Math.max(1, 880 * p); o.scale.x = len; o.position.x = -440 + len / 2; } });
      const tagT = dyn(500, 70, (g, w, h, on) => { g.font = "700 28px Poppins"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = on ? "#2ee6c0" : "rgba(46,230,192,.4)"; g.fillText("● FACT CHECK MODE", 6, h / 2); });
      A(tagT, -200, 645, -0.1, "fade", 0.01, { z: 6, live: (o, lt) => o.userData.set(Math.floor(lt * 1.5) % 2, Math.floor(lt * 1.5) % 2) });
      const cam = rect(1, 1, 0x000000, 0); A(cam, 0, -2000, -0.1, "fade", 0.01, { live: (o, lt) => { let i = 0; for (let k = 0; k < L.length; k++) if (lt >= L[k][0]) i = k; const p = clamp((lt - L[i][0]) / Math.max(0.5, L[i][1] - L[i][0])); S.camera.zoom = 1 + 0.03 * eo(p); S.camera.updateProjectionMatrix(); } });
      // comic "panel slam" wipe on each line change (whoosh SFX tied to this)
      for (let i = 1; i < L.length; i++) { const wpe = plane(cvs(1100, 1200, (g, w, h) => { g.fillStyle = "rgba(255,201,51,.9)"; g.beginPath(); g.moveTo(w * 0.42, 0); g.lineTo(w * 0.58, 0); g.lineTo(w * 0.5, h); g.lineTo(w * 0.34, h); g.closePath(); g.fill(); }), 1100, 1200); const t0 = L[i][0] - 0.12;
        A(wpe, 0, 260, t0, "fade", 0.01, { z: 9, live: (o, lt) => { const q = (lt - t0) / 0.3; o.visible = q >= 0 && q <= 1; o.position.x = -1100 + 2200 * eo(q); o.material.opacity = 0.9 * (1 - q * 0.5); } }); }
    }
  };

  SC.main = (s) => { const S = stage(C.org); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleComic(S, L);
    const VAP = mkView(59.5, 78.5, 23.2, 38.8, 960, 820), VALL = mkView(59, 98, 6, 38.5, 980, 860);
    const MX = 0, MY = 40;
    // 0 STAKES: the X post being typed
    let [s0, o0] = seg(0);
    A(capbox("X PE BREAKING", 34, 0xff4d6d, 0xffffff), 0, 410, -0.2, "pop", 0.3, { out: o0 });
    A(xCompose(["Pakistan agle 24-48 ghante mein", "India pe airstrike kar", "sakta hai!"], 780), 0, 200, -0.2, "pop", 0.3, { out: o0, live: typing(-0.2, 22) });
    A(keyboard(780), 0, -90, -0.1, "rise", 0.3, { out: o0 });
    A(counter(560, 130, 92, C.red, "", ":00:00"), 0, -300, 1.6, "pop", 0.3, { out: o0, live: (o, lt) => { const v = Math.max(0, 48 - Math.floor((lt - 1.6) * 3)); o.userData.set(v, v); } });
    // 1 shares explode: network from the X post
    let [s1, o1] = seg(1);
    A(shareNet(), 0, 160, s1, "fade", 0.1, { out: o1, live: (o, lt) => { const v = Math.floor((lt - s1) * 14); o.userData.set(v, v); } });
    A(counter(900, 170, 110, C.ylw, "", " SHARES"), 0, -250, s1 + 0.3, "pop", 0.3, { out: o1, live: count(s1 + 0.3, 1.8, 18400) });
    A(txa("(example count)", 28, C.dim, { w: 400 }), 0, -350, s1 + 0.6, "fade", 0.2, { out: o1 });
    // 2 jets, siren, BREAKING
    let [s2, o2] = seg(2);
    A(jet(300), -500, 300, s2, "fade", 0.01, { out: o2, live: (o, lt) => { o.position.x = -500 + (lt - s2) * 420; } });
    A(jet(220), -620, 320, s2 + 0.3, "fade", 0.01, { out: o2, live: (o, lt) => { o.position.x = -620 + (lt - s2) * 460; } });
    A(siren(220), 0, 40, s2 + 1.0, "pop", 0.3, { out: o2, live: blink });
    A(tape("BREAKING"), 0, -170, s2 + 1.8, "slide", 0.35, { out: o2, fromX: 900, live: (o) => { o.rotation.z = -0.08; } });
    // 3 same line, same fear: X posts copied account to account
    let [s3, o3] = seg(3);
    for (let k = 0; k < 4; k++) A(xPost(["Pakistan agle 24-48 ghante...", "India pe airstrike..."], 500, k), -150 + k * 100, 310 - k * 130, s3 + k * 0.45, "pop", 0.3, { out: o3, z: k });
    A(capbox("WAHI LINE · WAHI DAR", 34, 0xff4d6d, 0xffffff), 0, -330, s3 + 2.2, "pop", 0.3, { out: o3 });
    // 4 BIG QUESTION
    let [s4, o4] = seg(4);
    A(ttl("LEKIN ASAL MEIN", 100, CREAM), 0, 330, s4, "pop", 0.3, { out: o4 });
    A(ttl("HO KYA RAHA HAI?", 110, C.ylw), 0, 180, s4 + 0.3, "pop", 0.3, { out: o4 });
    A(ttl("?", 300, C.ylw, 400), 0, -120, s4 + 0.7, "pop", 0.35, { out: o4, live: pulse });
    // 5 8 Dec night 3:30 (over the map)
    let [s5, o5] = seg(5);
    A(dimmed(mapPlane(VAP, { AFG: "#4a5160", PAK: "#1f6b3a" }), 0.5), MX, MY, s5, "fade", 0.4, { out: o5, z: -5 });
    A(capbox("8 DECEMBER · RAAT", 36, 0xffc933), 0, 410, s5, "pop", 0.3, { out: o5 });
    A(moon(180), -260, 230, s5 + 0.3, "pop", 0.35, { out: o5 });
    A(clock(260, "3:30"), 200, 160, s5 + 0.8, "pop", 0.4, { out: o5 });
    A(txa("(lagbhag)", 30, C.dim, { w: 300 }), 200, -10, s5 + 1.2, "fade", 0.2, { out: o5 });
    // 6 Pakistan strikes Zaranj, Afghanistan (map + flags)
    let [s6, o6] = seg(6);
    A(mapPlane(VAP, { AFG: "#4a5160", PAK: "#1f6b3a" }), MX, MY, s6, "fade", 0.01, { out: o6, z: -5 });
    { const [ax, ay] = at(VAP, MX, MY, 65.2, 34.6), [px, py] = at(VAP, MX, MY, 69.5, 28.4), [zx, zy] = at(VAP, MX, MY, 61.86, 30.96);
      A(nameTag("AFG", "AFGHANISTAN", 100), ax - 60, ay, s6 + 0.1, "pop", 0.3, { out: o6, z: 3 });
      A(nameTag("PAK", "PAKISTAN", 80), px - 20, py, s6 + 0.3, "pop", 0.3, { out: o6, z: 3 });
      A(pin("ZARANJ"), zx + 115, zy + 10, s6 + 0.9, "pop", 0.3, { out: o6, z: 4, live: pulse });
      const dx = zx - (px - 60), dy = zy - py; const ar = arrow(Math.hypot(dx, dy) - 60, C.red, 14); A(ar, (px - 60 + zx) / 2, (py + zy) / 2, s6 + 1.4, "fade", 0.2, { out: o6, z: 3, live: (o) => { o.rotation.z = Math.atan2(dy, dx); } });
      A(blast(110), zx, zy, s6 + 2.2, "pop", 0.3, { out: o6, z: 5 }); }
    A(capbox("PAKISTAN KI AIRSTRIKE", 32, 0xff4d6d, 0xffffff), 0, -360, s6 + 2.5, "pop", 0.3, { out: o6 });
    // 7 3 guards killed (Afghan officials)
    let [s7, o7] = seg(7);
    A(dimmed(mapPlane(VAP, { AFG: "#4a5160" }), 0.45), MX, MY, s7, "fade", 0.01, { out: o7, z: -5 });
    A(flagAFG(170), 0, 360, s7, "pop", 0.3, { out: o7 });
    A(capbox("AFGHAN OFFICIALS KE MUTAABIK", 30, 0xfff3d6), 0, 240, s7 + 0.2, "pop", 0.3, { out: o7 });
    [-200, 0, 200].forEach((x, k) => A(shield(160, C.dim), x, 70, s7 + 0.5 + k * 0.3, "pop", 0.3, { out: o7 }));
    A(ttl("3 GUARDS MAARE GAYE", 90, C.red), 0, -150, s7 + 1.6, "pop", 0.35, { out: o7 });
    // 8 Pakistan says: attacks on it, attackers hiding in Afghanistan
    let [s8, o8] = seg(8);
    A(mapPlane(VAP, { AFG: "#4a5160", PAK: "#1f6b3a" }, "PAK"), MX, MY, s8, "fade", 0.01, { out: o8, z: -5 });
    A(capbox("PAKISTAN KA KEHNA", 34, 0xffc933), 0, 410, s8, "pop", 0.3, { out: o8 });
    { const pts = [[66.9, 30.2], [71.5, 33.9], [69.3, 31.6], [64.5, 27.4]]; pts.forEach(([lo, la], k) => { const [x, y] = at(VAP, MX, MY, lo, la); A(blast(80), x, y, s8 + 0.6 + k * 0.4, "pop", 0.25, { out: o8, z: 3 }); });
      const [px, py] = at(VAP, MX, MY, 70.5, 28.0), [ax, ay] = at(VAP, MX, MY, 66.0, 34.2);
      A(nameTag("PAK", "PAKISTAN", 70), px - 30, py - 20, s8 + 0.2, "pop", 0.3, { out: o8, z: 4 });
      A(nameTag("AFG", "AFGHANISTAN", 100), ax - 60, ay, s8 + 2.4, "pop", 0.3, { out: o8, z: 4 }); }
    A(capbox("\"HAMLAVAR WAHAN CHHUPE HAIN\"", 28, 0xff4d6d, 0xffffff), 0, -360, s8 + 3.2, "pop", 0.3, { out: o8 });
    // 9 Afghanistan retaliates, tension up
    let [s9, o9] = seg(9);
    A(mapPlane(VAP, { AFG: "#4a5160", PAK: "#1f6b3a" }), MX, MY, s9, "fade", 0.01, { out: o9, z: -5 });
    { const [ax, ay] = at(VAP, MX, MY, 65.2, 33.6), [px, py] = at(VAP, MX, MY, 66.5, 28.3);
      A(flagAFG(130), ax - 70, ay + 40, s9 + 0.1, "pop", 0.3, { out: o9, z: 3 }); A(flagPAK(130), px + 140, py - 30, s9 + 0.3, "pop", 0.3, { out: o9, z: 3 });
      A(blast(120), (ax + px) / 2 + 30, (ay + py) / 2, s9 + 0.8, "pop", 0.3, { out: o9, z: 4, live: shake }); }
    A(rect(700, 34, C.gry), 0, -250, s9 + 1.4, "fade", 0.2, { out: o9 });
    const tb = rect(1, 34, C.red); A(tb, -350, -250, s9 + 1.5, "fade", 0.1, { out: o9, z: 2, live: (o, lt) => { const len = Math.max(1, 700 * 0.85 * eo((lt - s9 - 1.5) / 1.5)); o.scale.x = len; o.position.x = -350 + len / 2; } });
    A(capbox("TENSION ↑ · JAWAABI HAMLA", 30, 0xff4d6d, 0xffffff), 0, -360, s9 + 2.2, "pop", 0.3, { out: o9 });
    // 10 mine attack in Balochistan (Reko Diq, Chagai)
    let [s10, o10] = seg(10);
    A(mapPlane(VAP, { PAK: "#1f6b3a", AFG: "#2a3142" }), MX, MY, s10, "fade", 0.01, { out: o10, z: -5 });
    A(capbox("KUCH DIN PEHLE · BALOCHISTAN", 30, 0xffc933), 0, 410, s10, "pop", 0.3, { out: o10 });
    { const [rx, ry] = at(VAP, MX, MY, 62.06, 29.13); A(pin("REKO DIQ MINE", 0xffc933), rx + 180, ry + 10, s10 + 0.4, "pop", 0.3, { out: o10, z: 4 }); A(mine(200), rx + 120, ry - 120, s10 + 0.8, "rise", 0.35, { out: o10, z: 3 }); A(blast(110), rx, ry, s10 + 1.4, "pop", 0.3, { out: o10, z: 5, live: shake }); }
    A(capbox("MINE PE HAMLA", 36, 0xff4d6d, 0xffffff), 0, -360, s10 + 1.9, "pop", 0.3, { out: o10 });
    // 11 Pakistan blames India (wide map)
    let [s11, o11] = seg(11);
    A(mapPlane(VALL, { PAK: "#1f6b3a", IND: "#c26a1a", AFG: "#2a3142" }), MX, MY, s11, "fade", 0.3, { out: o11, z: -5 });
    { const [px, py] = at(VALL, MX, MY, 67.5, 29.5), [ix, iy] = at(VALL, MX, MY, 78.5, 22.5);
      A(nameTag("PAK", "PAKISTAN", 70), px - 60, py + 70, s11 + 0.2, "pop", 0.3, { out: o11, z: 4 });
      A(nameTag("IND", "INDIA", 80), ix - 10, iy, s11 + 0.4, "pop", 0.3, { out: o11, z: 4 });
      const dx = ix - px, dy = iy - py; A(arrow(Math.hypot(dx, dy) - 120, C.red, 16), (px + ix) / 2, (py + iy) / 2, s11 + 0.9, "fade", 0.2, { out: o11, z: 4, live: (o) => { o.rotation.z = Math.atan2(dy, dx); } }); }
    A(stampC("ILZAAM", C.red, 70, -0.1), 0, -340, s11 + 1.5, "pop", 0.3, { out: o11 });
    // 12 India rejects
    let [s12, o12] = seg(12);
    A(dimmed(mapPlane(VALL, { IND: "#c26a1a" }, "IND"), 0.6), MX, MY, s12, "fade", 0.01, { out: o12, z: -5 });
    A(flagIND(200), 0, 360, s12, "pop", 0.3, { out: o12 });
    A(capbox("INDIA NE SAAF KAHA", 34, 0xfff3d6), 0, 210, s12 + 0.4, "pop", 0.3, { out: o12 });
    A(stampC("BEBUNIYAAD", C.teal, 80, -0.08), 0, -40, s12 + 1.1, "pop", 0.35, { out: o12 });
    // 13 story spun from one allegation
    let [s13, o13] = seg(13);
    A(ttl("BAS...", 130, C.ylw, 600), 0, 360, s13, "pop", 0.3, { out: o13 });
    A(stampC("ILZAAM", C.red, 50, -0.1), -230, 120, s13 + 0.6, "pop", 0.3, { out: o13 });
    A(arrow(150, C.ylw, 14), 0, 120, s13 + 1.0, "slide", 0.3, { out: o13, fromX: -100 });
    A(xPost(["NAYI KAHANI", "taiyaar..."], 380, 1), 230, 120, s13 + 1.4, "pop", 0.3, { out: o13 });
    // 14 "next target India?" (scifi crosshair over India map)
    let [s14, o14] = seg(14);
    A(mapPlane(VALL, { IND: "#c26a1a" }, "IND"), MX, MY, s14, "fade", 0.01, { out: o14, z: -5 });
    { const [ix, iy] = at(VALL, MX, MY, 78.5, 22.5); A(crosshair(360), ix, iy, s14 + 0.2, "pop", 0.3, { out: o14, z: 3, live: (o, lt) => { o.rotation.z = lt * 1.5; } }); A(flagIND(110), ix + 230, iy + 150, s14 + 0.4, "pop", 0.3, { out: o14, z: 3 }); }
    A(ttl("\"AGLA NISHANA INDIA?\"", 80, C.red), 0, -360, s14 + 0.7, "pop", 0.3, { out: o14, live: shake });
    // 15 fact: no official statement
    let [s15, o15] = seg(15);
    A(ttl("FACT CHECK", 110, C.teal), 0, 400, s15, "pop", 0.3, { out: o15 });
    A(search("India pe hamle ka official statement?", "✕ KOI OFFICIAL STATEMENT NAHI MILA"), 0, 140, s15 + 0.4, "fade", 0.1, { out: o15, live: typing(s15 + 0.4, 26) });
    // 16 no public alert
    let [s16, o16] = seg(16);
    A(ttl("FACT CHECK", 110, C.teal), 0, 400, s16, "fade", 0.01, { out: o16 });
    A(search("India pe hamle ka official statement?", "✕ KOI OFFICIAL STATEMENT NAHI MILA"), 0, 140, s16, "fade", 0.01, { out: o16, live: (o) => o.userData.set(999, 999) });
    A(search("India govt public alert?", "✕ KOI PUBLIC ALERT NAHI", false), 0, -120, s16 + 0.2, "fade", 0.1, { out: o16, live: typing(s16 + 0.2, 26) });
    // 17 MEA Fact Check: FAKE
    let [s17, o17] = seg(17);
    A(capbox("MEA FACT CHECK · 8 DEC", 34, 0x2ee6c0), 0, 400, s17, "pop", 0.3, { out: o17 });
    A(post(["India ko Nimroz strike", "se jodne wale posts..."], 600, false), 0, 160, s17 + 0.4, "pop", 0.3, { out: o17 });
    A(stampC("FAKE", C.red, 130, -0.15), 0, 150, s17 + 1.8, "pop", 0.3, { out: o17, z: 3 });
    A(capbox("OFFICIAL: KUCH NAHI", 32, 0xffc933), 0, -200, s17 + 3.0, "pop", 0.3, { out: o17 });
    // 18 fear sells
    let [s18, o18] = seg(18);
    A(ttl("DAR SABSE TEZ BIKTA HAI", 76, C.red), 0, 380, s18, "pop", 0.3, { out: o18 });
    A(siren(220), -170, 110, s18 + 0.4, "pop", 0.3, { out: o18, live: blink });
    A(counter(400, 140, 100, C.ylw, "", " VIEWS"), 180, 100, s18 + 0.7, "pop", 0.3, { out: o18, live: count(s18 + 0.7, 1.4, 999) });
    // 19 don't panic
    let [s19, o19] = seg(19);
    A(circle(230, GRN, 0.2), 0, 120, s19, "pop", 0.3, { out: o19, live: pulse });
    A(ttl("GHABRAAO MAT", 120, GRN), 0, 120, s19 + 0.2, "pop", 0.35, { out: o19 });
    A(tick(GRN, 160), 0, -150, s19 + 0.6, "pop", 0.3, { out: o19 });
    // 20 if something big happens (re-hook)
    let [s20, o20] = seg(20);
    A(ttl("AGAR SACH MEIN", 100, CREAM), 0, 330, s20, "pop", 0.3, { out: o20 });
    A(ttl("KUCH BADA HOTA HAI...", 96, C.ylw), 0, 190, s20 + 0.3, "pop", 0.3, { out: o20 });
    A(siren(180), 0, -80, s20 + 0.8, "pop", 0.3, { out: o20, live: (o) => o.userData.set(0, 0) });
    A(capbox("OFF", 30, 0x2a3550, 0xffffff), 0, -230, s20 + 1.2, "pop", 0.3, { out: o20 });
    // 21 no masala, straight truth
    let [s21, o21] = seg(21);
    A(chili(200), -230, 160, s21, "pop", 0.3, { out: o21 });
    A(crossI(C.red, 200), -230, 160, s21 + 0.4, "pop", 0.3, { out: o21, z: 2 });
    A(circle(110, C.teal, 0.95), 230, 160, s21 + 0.9, "pop", 0.3, { out: o21 });
    A(tick(INK, 150), 230, 160, s21 + 1.0, "pop", 0.3, { out: o21, z: 2 });
    A(ttl("BINA MASALA · SEEDHA SACH", 72, CREAM), 0, -110, s21 + 1.4, "pop", 0.3, { out: o21 });
    // 22 war -> economy -> share market
    let [s22, o22] = seg(22);
    [["WAR", C.red], ["ECONOMY", C.ylw], ["SHARE MARKET", C.teal]].forEach(([t, c], k) => A(capbox(t, 40, c, k === 0 ? 0xffffff : INK), 0, 330 - k * 190, s22 + k * 0.6, "slide", 0.3, { out: o22, fromX: k % 2 ? 500 : -500 }));
    [0, 1].forEach((k) => A(txa("↓", 70, C.dim, { w: 120 }), 0, 235 - k * 190, s22 + 0.4 + k * 0.6, "fade", 0.2, { out: o22 }));
    A(capbox("ASLI SACH", 34, 0xfff3d6), 0, -300, s22 + 2.0, "pop", 0.3, { out: o22 });
    // 23 CTA
    let [s23] = seg(23);
    A(capbox("COMMENT MEIN LIKHO", 36, 0xffc933), 0, 400, s23, "pop", 0.3);
    A(ttl("SACH", 220, C.teal, 800), 0, 210, s23 + 0.4, "pop", 0.35, { live: pulse });
    A(circle(120, GRN, 0.95), 0, -60, s23 + 1.8, "pop", 0.35, { live: pulse });
    A(txa("FOLLOW", 60, INK, { w: 300 }), 0, -60, s23 + 1.9, "pop", 0.3, { z: 2 });
    A(ttl("TRADERS STATION", 90, GRN), 0, -240, s23 + 2.4, "pop", 0.35);
    return S; };

  SC.cover = (s) => { const S = stage(C.org); const A = (o, x, y, ...r) => S.add(o, x, y + 180, ...r); styleComic(S, L, true);
    const VALL = mkView(59, 98, 6, 38.5, 980, 860);
    A(dimmed(mapPlane(VALL, { PAK: "#1f6b3a", IND: "#c26a1a", AFG: "#4a5160" }), 0.5), 0, 40, 0, "fade", 0.01, { z: -5 });
    A(capbox("X PE VIRAL", 38, 0xff4d6d, 0xffffff), 0, 410, 0, "fade", 0.01);
    A(ttl("INDIA PE AIRSTRIKE", 100, CREAM), 0, 280, 0, "fade", 0.01);
    A(ttl("24-48 GHANTE MEIN?", 100, C.ylw), 0, 150, 0, "fade", 0.01);
    A(stampC("FACT CHECK", C.teal, 100, -0.1), 0, -60, 0, "fade", 0.01);
    A(flagPAK(120), -330, -250, 0, "fade", 0.01); A(flagIND(120), 330, -250, 0, "fade", 0.01);
    A(capbox("ASLI SACH KYA HAI?", 40, 0xffc933), 0, -260, 0, "fade", 0.01);
    return S; };
  return SC;
}
