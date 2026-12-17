// ---------- stations (local coords: local x 540 = station centre; host stands at screen x ~225) ----------
// Reel 35 · Day 2 "Kaun sa trader?" (body clock t)
const ST = [];
const at = (wx, fn) => ST.push([wx, fn]);
const TC = [ORG, BLU, "#8E5CE8", GRN];                        // trader 1..4 colours
const TN = ["SCALPER", "INTRADAY", "SWING", "POSITIONAL"];
function numBadge(cx, cy, n, r, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k); sticker(circ(0, 0, r), TC[n - 1], { edge: 8 }); T(String(n), 0, r * .44, r * 1.25, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); x.restore(); }
function arrowSign(cx, cy, w, h, col, txt, p, dir = 1) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  const pth = dir > 0 ? poly([[-w / 2, -h / 2], [w / 2 - 30, -h / 2], [w / 2, 0], [w / 2 - 30, h / 2], [-w / 2, h / 2]]) : poly([[w / 2, -h / 2], [-w / 2 + 30, -h / 2], [-w / 2, 0], [-w / 2 + 30, h / 2], [w / 2, h / 2]]);
  sticker(pth, col, { edge: 8, bb: [-w / 2, -h / 2, w, h] }); T(txt, -dir * 8, h * .3, h * .8, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); x.restore(); }
function clock(cx, cy, r, p, spd, t) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  sticker(rr(-14, -r - 26, 28, 22, 5), "#4A5568", { edge: 6, sd: .4, shade: false }); sticker(circ(0, 0, r), WHITE, { edge: 10, bb: [-r, -r, 2 * r, 2 * r] });
  x.lineWidth = 5; x.strokeStyle = INK; x.stroke(circ(0, 0, r)); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.beginPath(); x.moveTo(Math.cos(a) * r * .78, Math.sin(a) * r * .78); x.lineTo(Math.cos(a) * r * .9, Math.sin(a) * r * .9); x.stroke(); }
  const a = t * spd; x.lineCap = "round"; x.lineWidth = 8; x.strokeStyle = RED; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.sin(a) * r * .72, -Math.cos(a) * r * .72); x.stroke();
  x.lineWidth = 9; x.strokeStyle = INK; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.sin(a / 12) * r * .45, -Math.cos(a / 12) * r * .45); x.stroke(); x.fillStyle = INK; x.fill(circ(0, 0, 9)); x.restore(); }
function crate(cx, by, w, h, txt, sz, p) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, by); x.scale(k, k);
  sticker(rr(-w / 2, -h, w, h, 10), "#C8935A", { bb: [-w / 2, -h, w, h] }); x.lineWidth = 5; x.strokeStyle = "#7A5230"; x.beginPath(); x.moveTo(-w / 2 + 12, -h + 12); x.lineTo(w / 2 - 12, -12); x.moveTo(w / 2 - 12, -h + 12); x.lineTo(-w / 2 + 12, -12); x.stroke();
  x.lineWidth = 4; x.strokeStyle = INK; x.stroke(rr(-w / 2, -h, w, h, 10)); card(0, -h / 2, tw(txt, sz, HD) + sz, sz * 1.5, WHITE, 1, { r: 10, edge: 6, shade: false, draw: () => T(txt, 0, sz * .36, sz, INK, { f: HD, al: "center" }) }); x.restore(); }
function scoreboard(cx, cy, n, p, sub, subP) { chalkboard(cx, cy, 600, 300, p, () => {
  numBadge(-232, -60, n, 46, 1); T(TN[n - 1], 45, -38, TN[n - 1].length > 8 ? 50 : 60, WHITE, { f: HD, al: "center" });
  if (subP > 0) { x.save(); x.globalAlpha *= subP; T(sub, 0, 80, 48, YEL, { f: HD, al: "center" }); x.restore(); } }); }
function chip(s, cx, cy, sz, col, p, rot = 0) { label(s, cx, cy, sz, col, col === YEL || col === WHITE ? INK : WHITE, p, { rot }); }
function heading(s, cx, cy, sz, fill, txt, p, rot = -.03) { if (p <= 0) return; card(cx, cy, tw(s, sz, HD) + sz * 1.6, sz * 2.1, fill, p, { rot, r: 22, edge: 14, draw: () => T(s, 0, sz * .36, sz, txt, { f: HD, al: "center" }) }); }

// A · Day 2 milestone + a signpost of four "?" arrows: trader banna hai, lekin kaun sa?
at(0, t => {
  milestone(820, 1430, "2", "", P(t, .15, .45), { w: 280, h: 400 });
  sticker(rr(458, 760, 24, 670, 6), "#7A5230", { edge: 7, sd: .5, shade: false, bb: [458, 760, 24, 670] });
  TC.forEach((c, i) => arrowSign(470 + (i % 2 ? -10 : 70), 820 + i * 100, 220, 74, c, "?", P(t, 1.2 + i * .2, .35), i % 2 ? -1 : 1));
  bubble(780, 760, 420, 190, "KAUN SA?", P(t, 2.4, .4) * (1 - P(t, 4.7, .25)), { ts: 54, tail: [[640, 880, 18], [600, 920, 11]] });
  label("SAWAAL #1", 820, 1010, 36, YEL, INK, P(t, 3.8, .35), { rot: .08 });
  heading("TYPE KAISE DECIDE?", 720, 690, 46, PAPER, INK, P(t, 4.9, .4));
});
// B · the type formula on a chalkboard: TYPE = HOLD TIME
at(1300, t => {
  chalkboard(700, 880, 640, 420, P(t, 7.3, .45), () => {
    T("Type formula", 0, -110, 60, WHITE, { f: HD, al: "center" });
    x.save(); x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = "rgba(255,253,247,.7)"; x.beginPath(); x.moveTo(-220, -80); x.lineTo(220 * (2 * eo(P(t, 7.8, .6)) - 1), -80); x.stroke(); x.restore();
    const a = P(t, 8.6, .3); if (a > 0) card(-200, 40, 190, 100, YEL, a, { r: 16, edge: 9, draw: () => T("TYPE", 0, 18, 46, INK, { f: HD, al: "center" }) });
    const eq = P(t, 9.3, .25); if (eq > 0) T("=", -62, 62, 70 * back(eq), WHITE, { f: HD, al: "center" });
    const b = P(t, 10.2, .3); if (b > 0) card(110, 40, 300, 100, GRN, b, { r: 16, edge: 9, draw: () => T("HOLD TIME", 0, 16, 40, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }) });
  });
  label("SIMPLE ✓", 930, 650, 40, GRN, WHITE, P(t, 7.6, .35), { rot: .07 });
  clock(560, 1290, 90, P(t, 10.9, .4), 6, t); label("KITNI DER?", 820, 1300, 40, WHITE, INK, P(t, 11.3, .35), { rot: -.04 });
});
// C · four traders at the BUY counter, gold at $3,700, same $100 profit
at(2600, t => {
  const fp = P(t, 12.9, .5); if (fp > 0) TC.forEach((c, i) => { const q = P(t, 13.1 + i * .18, .4); if (q <= 0) return; const fx = 500 + i * 135;
    x.save(); x.translate(0, (1 - eo(q)) * 120); figure(fx, 1270, .95, c); x.restore(); numBadge(fx, 1215, i + 1, 26, q); });
  if (fp > 0) { x.save(); x.translate(700, 1430); x.scale(1, eo(fp)); sticker(rr(-330, -200, 660, 200, 10), "#C8935A", { bb: [-330, -200, 660, 200] });
    x.fillStyle = "rgba(0,0,0,.16)"; for (let i = 0; i < 3; i++) x.fill(rr(-320, -170 + i * 52, 640, 7, 3)); x.restore();
    label("BUY COUNTER", 700, 1340, 34, WHITE, INK, fp); }
  const g = P(t, 14.4, .4) * (1 - P(t, 16.5, .3)); if (g > 0) { goldBar(700, 880, 1.4, g, "999"); label("BUY $3,700", 700, 740, 48, YEL, INK, g, { rot: -.04 }); }
  heading("SAB KA PROFIT", 700, 760, 50, YEL, INK, P(t, 16.7, .4));
  TC.forEach((c, i) => label("+$100", 500 + i * 135, 950, 30, GRN, WHITE, P(t, 18.4 + i * .1, .3), { rot: (i % 2 ? .08 : -.08) }));
});
// D · one trading screen, four traders: same $100, different time and pips
const TRD = [[19.0, 20.0, 22.4, "2 MIN", "20 PIPS", 70, "1m"], [23.6, 24.4, 26.7, "SHAAM TAK", "200 PIPS", 130, "15m"], [27.6, 28.5, 31.0, "1 WEEK", "600 PIPS", 200, "4H"], [32.0, 33.0, 35.6, "2 MONTHS", "1000 PIPS", 260, "D"]];
at(3900, t => {
  const k = t < 23.6 ? 0 : t < 27.6 ? 1 : t < 32.0 ? 2 : 3, [s0, s1, s2, tag, pips, zh, tf] = TRD[k];
  billboard(700, 1430, 640, 470, P(t, 19.0, .5), (w, h) => {
    x.fillStyle = "#F7F9FC"; x.fillRect(-w / 2, -h / 2, w, h);
    x.strokeStyle = "#E3E8EF"; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 6); x.lineTo(w / 2, -h / 2 + i * h / 6); x.stroke(); }
    T("XAUUSD · " + tf, -w / 2 + 20, -h / 2 + 34, 24, INK, { f: HD });
    const ey = 150, ex = -w / 2 + 170, zp = P(t, s1, .6);
    x.fillStyle = "rgba(34,181,115,.22)"; x.fillRect(ex, ey - zh * eo(zp), w / 2 - 40 - ex, zh * eo(zp)); x.fillStyle = "rgba(230,57,70,.18)"; x.fillRect(ex, ey, w / 2 - 40 - ex, 50 * eo(zp));
    x.strokeStyle = BLU; x.lineWidth = 4; x.setLineDash([12, 8]); x.beginPath(); x.moveTo(-w / 2 + 20, ey); x.lineTo(w / 2 - 20, ey); x.stroke(); x.setLineDash([]);
    label("BUY 3,700", -w / 2 + 110, ey + 34, 20, BLU, WHITE, P(t, s0 + .2, .3));
    for (let i = 0; i < 5; i++) { const cx = -w / 2 + 40 + i * 28, b = ey + 10 + Math.sin(i * 2.1 + k) * 18; candle(cx, b - 34, b + 30, b - 16, b + 12, 16, i % 2 ? RED : GRN, 1); }
    const n = 7, cp = P(t, s1 + .1, 1.4); for (let i = 0; i < n; i++) { const q = P(cp, i / n, 1 / n); if (q <= 0) continue; const u = (i + 1) / n, cx = ex + 30 + i * 46, top = ey - zh * u - 6, bot = ey - zh * (u - 1 / n) + 8;
      candle(cx, top - 14, bot + 14, top, bot, 26, i === 2 ? RED : GRN, q); }
    const tp = P(t, s2, .3); if (tp > 0) { x.strokeStyle = GRN; x.lineWidth = 4; x.beginPath(); x.moveTo(ex, ey - zh); x.lineTo(w / 2 - 40, ey - zh); x.stroke(); label("TP +$100", w / 2 - 110, ey - zh - 30, 22, GRN, WHITE, tp); }
  });
  numBadge(420, 700, k + 1, 50, P(t, s0, .35)); label(tag, 900, 700, 40, YEL, INK, P(t, s0 + .3, .35), { rot: .04 });
  label(pips, 560, 1250, 40, WHITE, INK, P(t, s1 + .4, .35), { rot: -.05 }); stamp("+$100", 880, 1260, 48, GRN, P(t, s2, .3), .08);
  TC.forEach((c, i) => { const done = t > TRD[i][2], q = P(t, 19.2 + i * .08, .3); if (q <= 0) return; x.save(); x.globalAlpha *= i <= k ? 1 : .45; sticker(circ(560 + i * 95, 1370, 22), done ? c : "#4A5568", { edge: 6, shade: false }); x.restore(); });
});
// E · profit same; only time and lot size differ: small move = big lot, big move = small lot
at(5200, t => {
  heading("PROFIT SAME ✓", 700, 650, 48, GRN, WHITE, P(t, 36.4, .4));
  label("TIME ≠", 540, 800, 36, WHITE, INK, P(t, 37.4, .3), { rot: -.05 }); label("LOT SIZE ≠", 860, 800, 36, WHITE, INK, P(t, 38.1, .3), { rot: .05 });
  crate(530, 1430, 250, 250, "BADA LOT", 32, P(t, 39.5, .45)); arrow(530, 1130, 530, 1050, P(t, 39.1, .4), ORG, 12); label("CHHOTA MOVE", 530, 990, 30, ORG, WHITE, P(t, 39.2, .3));
  crate(880, 1430, 130, 110, "CHHOTA", 22, P(t, 41.8, .45)); arrow(880, 1290, 880, 960, P(t, 40.7, .5), GRN, 12); label("BADA MOVE", 880, 900, 30, GRN, WHITE, P(t, 40.8, .3));
});
// F-I · cricket: scalper T20, intraday ODI, swing Test, positional series
at(7600, t => {
  heading("🏏 CRICKET SE SAMJHO", 640, 650, 44, YEL, INK, P(t, 43.0, .4) * (1 - P(t, 44.6, .25)));
  scoreboard(700, 860, 1, P(t, 44.2, .45), "= T20", P(t, 45.9, .3));
  clock(560, 1250, 95, P(t, 47.4, .4), 22, t); label("SECONDS–MINUTES", 760, 1380, 30, WHITE, INK, P(t, 47.8, .3), { rot: -.03 });
  chip("1M CHART", 870, 1140, 32, ORG, P(t, 49.4, .3), .05); chip("5M CHART", 900, 1240, 32, ORG, P(t, 50.4, .3), -.05);
});
at(8800, t => {
  scoreboard(700, 860, 2, P(t, 51.8, .45), "= ODI · 1 DIN", P(t, 53.7, .3));
  const sp = P(t, 56.0, .4); if (sp > 0) { emoji("☀️", 520, 1190, 120 * back(sp)); label("SUBAH TRADE", 520, 1310, 30, YEL, INK, sp); }
  const mp = P(t, 56.9, .4); if (mp > 0) { emoji("🌙", 880, 1190, 120 * back(mp)); label("SHAAM BAND", 880, 1310, 30, NAVY, WHITE, mp); }
  arrow(600, 1150, 800, 1150, P(t, 56.4, .5), WHITE, 10);
});
at(10000, t => {
  scoreboard(700, 860, 3, P(t, 58.0, .45), "= TEST MATCH", P(t, 59.7, .3));
  const cp = P(t, 60.9, .4); if (cp > 0) card(560, 1230, 260, 230, WHITE, cp, { r: 16, draw: () => { x.fillStyle = RED; x.fill(rr(-130, -115, 260, 60, 14)); T("HOLD", 0, -72, 34, WHITE, { f: HD, al: "center" }); T("DIN →", 0, 0, 44, INK, { f: HD, al: "center" }); T("HAFTE", 0, 62, 50, "#8E5CE8", { f: HD, al: "center" }); } });
  chip("4H CHART", 880, 1150, 32, "#8E5CE8", P(t, 62.8, .3), .05); chip("DAILY CHART", 880, 1260, 32, "#8E5CE8", P(t, 63.4, .3), -.04);
});
at(11200, t => {
  scoreboard(700, 860, 4, P(t, 64.0, .45), "= POORI SERIES", P(t, 66.1, .3));
  const tp = P(t, 66.3, .4); if (tp > 0) emoji("🏆", 900, 1210, 130 * back(tp));
  label("HAFTE → MAHINE", 560, 1120, 34, WHITE, INK, P(t, 67.5, .3), { rot: -.04 });
  arrow(470, 1380, 760, 1210, P(t, 69.0, .6), GRN, 16); label("BADA TREND", 640, 1370, 30, GRN, WHITE, P(t, 69.4, .3), { rot: -.04 });
});
// J · save: four type cards on a bench, pick yours
at(12500, t => {
  flag(330, 1420, RED, "SAVE", P(t, 70.7, .5), { h: 300, w: 220, fh: 100, ts: 46, tc: WHITE });
  const bp = P(t, 71.0, .4); if (bp > 0) { x.save(); x.translate(800, 1430); x.scale(1, eo(bp)); sticker(rr(-260, -150, 520, 34, 8), "#8B5A2B", { bb: [-260, -150, 520, 34] }); for (const s of [-1, 1]) sticker(rr(s * 220 - 12, -120, 24, 120, 5), "#7A5230", { edge: 6, sd: .4, shade: false }); x.restore(); }
  TC.forEach((c, i) => { const q = P(t, 71.3 + i * .15, .35); if (q <= 0) return; const k = back(q), cx = 620 + i * 120; x.save(); x.translate(cx, 1200); x.rotate((i - 1.5) * .05); x.scale(k, k);
    sticker(rr(-52, -80, 104, 160, 12), WHITE, { bb: [-52, -80, 104, 160], edge: 8 }); numBadge(0, -30, i + 1, 30, 1); T(TN[i].slice(0, 5), 0, 50, 20, INK, { f: HD, al: "center" }); x.restore(); });
  heading("APNA TYPE CHUNO", 740, 680, 44, YEL, INK, P(t, 71.8, .4));
});
// K · the truth: beginners start with scalping because it looks like fast money -> fast loss
at(13800, t => {
  signpost(450, 1430, "", INK, P(t, 74.4, .4), { h: 470, w: 320, sz: 38, lines: ["AB EK", "SACH BAAT"], rot: -.04 });
  const gp = P(t, 75.5, .45); if (gp > 0) { const k = back(gp); x.save(); x.translate(830, 1130); x.scale(k, k);
    sticker(rr(-12, 0, 24, 300, 6), "#4A5568", { edge: 6, sd: .4, shade: false });
    const arc = new Path2D(); arc.arc(0, 0, 190, Math.PI, 0); arc.lineTo(0, 0); arc.closePath(); sticker(arc, WHITE, { bb: [-190, -190, 380, 190], edge: 10 });
    [[GRN, Math.PI, Math.PI * 1.4], [YEL, Math.PI * 1.4, Math.PI * 1.7], [RED, Math.PI * 1.7, Math.PI * 2]].forEach(([c, a, b]) => { x.lineWidth = 30; x.strokeStyle = c; x.beginPath(); x.arc(0, 0, 150, a, b); x.stroke(); });
    T("SPEED", 0, -60, 26, INK, { f: HD, al: "center" });
    const nd = Math.PI * (1.15 + .7 * eio(P(t, 77.8, .8))) + Math.sin(t * 30) * .02 * P(t, 78.6, .2); x.lineCap = "round"; x.lineWidth = 10; x.strokeStyle = INK; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(nd) * 140, Math.sin(nd) * 140); x.stroke(); x.fillStyle = INK; x.fill(circ(0, 0, 16));
    x.restore(); label("SCALPING", 830, 1200, 34, WHITE, INK, P(t, 75.9, .3)); }
  label("FAST PAISA 💸", 830, 830, 36, GRN, WHITE, P(t, 77.8, .35) * (1 - P(t, 80.8, .25)), { rot: -.04 });
  stamp("FAST LOSS", 830, 830, 56, RED, P(t, 81.0, .3), -.08);
});
// L · best type: not the fastest, the one that fits your life
at(15000, t => {
  heading("BEST TYPE?", 700, 650, 46, PAPER, INK, P(t, 82.8, .4));
  const f = P(t, 83.3, .35); if (f > 0) card(540, 930, 250, 140, ORG, f, { rot: -.05, r: 20, draw: () => T("FAST", 0, 22, 62, WHITE, { f: HD, al: "center", stroke: INK, sw: 8 }) });
  redX(540, 930, 70, P(t, 84.2, .35));
  const l = P(t, 84.8, .4); if (l > 0) card(790, 1130, 340, 200, GRN, l, { rot: .04, r: 22, draw: () => { T("TUMHARI LIFE", 0, -14, 36, WHITE, { f: HD, al: "center", stroke: INK, sw: 7 }); T("MEIN FIT ✓", 0, 50, 48, YEL, { f: HD, al: "center", stroke: INK, sw: 8 }); } });
  tick(980, 1000, 60, P(t, 87.0, .35));
});
// M · how to choose: four numbered posts along the road (time, nature, one type, stop loss)
const STP = [["TIME", YEL, 89.4], ["NATURE", "#7FD1FF", 94.0], ["1 TYPE", "#C9A7FF", 97.1], ["STOP LOSS", RED, 100.1]];
at(16700, t => { // post i world = 15940 + i*600
  heading("TYPE KAISE CHUNO", -220, 640, 44, YEL, INK, P(t, 87.6, .4) * (1 - P(t, 89.2, .3)));
  STP.forEach(([name, col, a], i) => { const cx = -220 + i * 600, p = P(t, a, .4); if (p <= 0) return; const k = back(p);
    x.save(); x.translate(cx, 1430); x.scale(k, k);
    sticker(rr(-12, -360, 24, 360, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
    sticker(rr(-200, -770, 400, 410, 22), WHITE, { bb: [-200, -770, 400, 410] });
    x.fillStyle = col; x.fill(circ(-180, -770, 46)); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(circ(-180, -770, 46)); T(String(i + 1), -180, -748, 58, INK, { f: HD, al: "center" });
    label(name, 0, -330, 44, col, col === RED ? WHITE : INK, 1);
    if (i === 0) { clock(-95, -650, 62, 1, 3, t); const s = P(t, 91.1, .3), w2 = P(t, 92.3, .3);
      if (s > 0) { chip("JOB", 90, -700, 26, WHITE, s, -.04); chip("BUSINESS", 90, -630, 26, WHITE, s, .03); }
      if (w2 > 0) { arrow(-150, -545, -60, -545, w2, INK, 8); chip("SWING", 60, -545, 26, "#8E5CE8", w2, -.03); chip("POSITIONAL", 0, -455, 26, GRN, P(t, 92.7, .3), .03); } }
    if (i === 1) { const q = P(t, 95.3, .35), r = P(t, 95.9, .35); if (q > 0) { emoji("🐢", -95, -620, 110 * back(q)); chip("SABR", -95, -500, 28, GRN, q); }
      if (r > 0) { emoji("🐇", 95, -620, 110 * back(r)); chip("SPEED", 95, -500, 28, ORG, r); } T("ya", 0, -600, 34, INK, { f: HD, al: "center", a: q }); }
    if (i === 2) { TC.forEach((c, j) => { const on = j === 2 && t > 97.7; sticker(circ(-135 + j * 90, -640, on ? 40 : 32), on ? c : "#C9CDD4", { edge: 6, shade: false }); T(String(j + 1), -135 + j * 90, -626, on ? 40 : 30, WHITE, { f: HD, al: "center", stroke: INK, sw: 6 }); });
      if (t > 97.7) { const rg = P(t, 97.7, .4); x.lineWidth = 6; x.strokeStyle = INK; x.beginPath(); x.arc(45, -640, 52 + 10 * (1 - rg), 0, 7); x.stroke(); }
      chip("SIRF EK", 0, -540, 30, "#8E5CE8", P(t, 97.4, .3)); chip("PRACTICE ↻", 0, -455, 28, GRN, P(t, 98.6, .3), .03); }
    if (i === 3) { const sh = new Path2D(); sh.moveTo(0, -730); sh.lineTo(110, -690); sh.lineTo(100, -560); sh.quadraticCurveTo(60, -490, 0, -460); sh.quadraticCurveTo(-60, -490, -100, -560); sh.lineTo(-110, -690); sh.closePath();
      sticker(sh, RED, { bb: [-110, -730, 220, 270], edge: 8 }); T("SL", 0, -575, 80, WHITE, { f: HD, al: "center", stroke: INK, sw: 8 });
      chip("HAR TRADE ✓", 0, -455, 26, YEL, P(t, 101.6, .3), -.03); }
    x.restore(); });
  stamp("ZAROORI", -220 + 3 * 600 + 150, 760, 40, RED, P(t, 102.3, .3), .1);
});
// N · remember: choose by your life, not by someone else's screen
at(18800, t => {
  heading("YAAD RAKHO", 700, 650, 48, YEL, INK, P(t, 103.0, .4));
  const mp = P(t, 104.4, .45); if (mp > 0) { const k = back(mp); x.save(); x.translate(540, 1150); x.scale(k, k);
    sticker(rr(-10, 100, 20, 180, 5), "#7A5230", { edge: 6, sd: .4, shade: false }); sticker(ell(0, 0, 130, 175), "#E0B050", { bb: [-130, -175, 260, 350], edge: 10 });
    x.fillStyle = "#CFE7F5"; x.fill(ell(0, 0, 105, 150)); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(ell(0, 0, 105, 150)); x.fillStyle = "rgba(255,255,255,.7)"; x.fill(poly([[-70, -90], [-40, -120], [10, -40], [-20, -10]]));
    T("TUMHARI", 0, 4, 34, INK, { f: HD, al: "center" }); T("LIFE", 0, 50, 46, GRN, { f: HD, al: "center" }); x.restore(); tick(640, 1000, 50, P(t, 105.0, .35)); }
  const sp = P(t, 106.3, .45); if (sp > 0) { const k = back(sp); x.save(); x.translate(880, 1160); x.rotate(.05); x.scale(k, k);
    sticker(rr(-110, -190, 220, 380, 26), "#101418", { bb: [-110, -190, 220, 380], edge: 10 }); x.fillStyle = "#1C2433"; x.fillRect(-90, -160, 180, 300);
    x.lineWidth = 6; x.strokeStyle = GRN; x.beginPath(); x.moveTo(-75, 90); x.lineTo(-30, 30); x.lineTo(5, 60); x.lineTo(70, -60); x.stroke(); T("+₹50,000", 0, -100, 30, GRN, { f: HD, al: "center" }); x.restore();
    label("DOOSRON KI SCREEN", 850, 1390, 22, WHITE, INK, sp); redX(880, 1150, 70, P(t, 107.0, .35)); }
});
// O · comment + tomorrow: Day 3, the language of candles
at(20100, t => {
  const cb = P(t, 108.2, .4) * (1 - P(t, 110.1, .3)); bubble(720, 760, 560, 220, "💬 TUM KAUN SE?", cb, { ts: 46, tail: [[480, 900, 20], [430, 940, 12]] });
  if (cb > 0) TC.forEach((c, i) => numBadge(570 + i * 100, 960, i + 1, 34, P(t, 109.0 + i * .12, .3) * cb));
  milestone(500, 1430, "3", "KAL", P(t, 110.3, .45), { w: 200, h: 300, cap: "#7FD1FF", sc: RED });
  const cp = P(t, 111.1, .45); if (cp > 0) { candle(850, 1000, 1400, 1080, 1320, 150, GRN, cp); const k = back(cp); x.save(); x.translate(850, 1190); x.scale(k, k);
    x.fillStyle = INK; x.fill(circ(-26, -10, 9)); x.fill(circ(26, -10, 9)); x.lineWidth = 6; x.strokeStyle = INK; x.beginPath(); x.arc(0, 8, 26, .2, Math.PI - .2); x.stroke(); x.restore(); }
  bubble(820, 760, 440, 200, "CANDLE KI BHASHA", P(t, 111.6, .4), { ts: 30, tail: [[840, 900, 18], [850, 950, 10]] });
});
// P · end: profile on the wall, follow
at(21400, t => {
  const wp = P(t, 112.8, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore(); }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 113.2, .35), { rot: -.02 });
  const p = P(t, 113.4, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 114.15, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 113.9) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  label("NEXT: DAY 3", 560, 1150, 34, WHITE, INK, P(t, 114.2, .3), { rot: -.05 });
  label("KAL MILTE HAIN 👋", 720, 1265, 38, GRN, WHITE, P(t, 114.8, .35), { rot: .04 });
  const d = P(t, 115.5, .5); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});

