// ---------- stations (local coords: local x 540 = station centre; host stands at screen x ~225) ----------
// Reel 36 · Day 3 "Pip kya hai?" (body clock t)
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
function ticker(cx, cy, w, pair, a, b, hi, p, sw, t) { // price display; digit index hi flips from a to b at time sw
  if (p <= 0) return; card(cx, cy, w, 260, "#101418", p, { r: 22, edge: 12, draw: () => {
    T(pair, 0, -72, 34, "#B6BDC8", { f: HD, al: "center" }); const s = t < sw ? a : b, n = s.length, cw = (w - 80) / n;
    for (let i = 0; i < n; i++) { const X = -((n - 1) / 2) * cw + i * cw, on = i === hi, fl = on ? P(t, sw, .25) : 0;
      if (s[i] !== ".") { x.fillStyle = on ? (t >= sw ? GRN : "#2A2F37") : "#2A2F37"; x.fill(rr(X - cw / 2 + 4, -40, cw - 8, 110, 10)); if (on) { x.lineWidth = 5; x.strokeStyle = YEL; x.stroke(rr(X - cw / 2 + 4, -40, cw - 8, 110, 10)); } }
      x.save(); x.translate(X, 15); x.scale(1, on && fl > 0 && fl < 1 ? Math.abs(Math.cos(fl * Math.PI)) : 1); T(s[i], 0, 32, 84, WHITE, { f: HD, al: "center" }); x.restore(); } } }); }
function ruler(cx, cy, w, n, p, lit) { if (p <= 0) return; const k = back(p); x.save(); x.translate(cx, cy); x.scale(k, k);
  sticker(rr(-w / 2, -40, w, 80, 10), YEL, { bb: [-w / 2, -40, w, 80], edge: 8 }); x.lineWidth = 4; x.strokeStyle = INK;
  for (let i = 0; i <= n; i++) { const X = -w / 2 + 20 + i * (w - 40) / n; x.beginPath(); x.moveTo(X, -40); x.lineTo(X, i % 5 ? -16 : 4); x.stroke(); }
  if (lit > 0) { const X = -w / 2 + 20, d = (w - 40) / n; x.fillStyle = `rgba(230,57,70,${.55 * lit})`; x.fill(rr(X, -40, d, 80, 4)); } x.restore(); }

// A · Day 3 milestone, "aaj itne pips kamaaye" chatter, first question: pip kya hai?
at(0, t => {
  milestone(820, 1430, "3", "", P(t, .15, .45), { w: 280, h: 400 });
  arrowSign(520, 1060, 260, 80, RED, "ZERO SE", P(t, .6, .35), 1);
  bubble(720, 760, 620, 210, "AAJ ITNE PIPS KAMAAYE!", P(t, 4.5, .4) * (1 - P(t, 6.6, .25)), { ts: 34, tail: [[620, 880, 18], [590, 920, 11]] });
  label("SAWAAL #1", 820, 1010, 36, YEL, INK, P(t, 6.4, .35), { rot: .08 });
  heading("PIP HOTA KYA HAI?", 700, 690, 46, PAPER, INK, P(t, 7.4, .4));
});
// B · the pip formula: price ka sabse chhota standard move
at(1300, t => {
  chalkboard(700, 860, 660, 440, P(t, 8.7, .45), () => {
    T("Pip formula", 0, -120, 60, WHITE, { f: HD, al: "center" });
    x.save(); x.setLineDash([16, 12]); x.lineWidth = 5; x.strokeStyle = "rgba(255,253,247,.7)"; x.beginPath(); x.moveTo(-220, -90); x.lineTo(220 * (2 * eo(P(t, 9.2, .6)) - 1), -90); x.stroke(); x.restore();
    const a = P(t, 10.1, .3); if (a > 0) card(-215, -10, 150, 86, YEL, a, { r: 16, edge: 9, draw: () => T("PIP =", 0, 16, 40, INK, { f: HD, al: "center" }) });
    const b = P(t, 10.9, .3); if (b > 0) { x.save(); x.globalAlpha *= b; T("price ka", 110, 4, 40, WHITE, { f: HD, al: "center" }); x.restore(); }
    const c = P(t, 11.4, .3); if (c > 0) { x.save(); x.globalAlpha *= c; T("SABSE CHHOTA", 0, 90, 52, YEL, { f: HD, al: "center" }); x.restore(); }
    const d = P(t, 12.3, .3); if (d > 0) { x.save(); x.globalAlpha *= d; T("standard move", 0, 155, 44, WHITE, { f: HD, al: "center" }); x.restore(); }
  });
  label("SIMPLE ✓", 940, 630, 40, GRN, WHITE, P(t, 9.0, .35), { rot: .07 });
  ruler(700, 1260, 560, 20, P(t, 12.3, .4), P(t, 12.8, .3)); label("1 STEP = 1 PIP", 700, 1360, 32, WHITE, INK, P(t, 12.9, .3), { rot: -.03 });
});
// C · road distance in km, market move in pips
at(2600, t => {
  heading("ROAD 🛣️ = KM", 700, 650, 44, YEL, INK, P(t, 14.3, .4) * (1 - P(t, 16.4, .25)));
  heading("MARKET 📈 = PIPS", 700, 650, 44, GRN, WHITE, P(t, 16.6, .4));
  [0, 1, 2].forEach(i => { const p = P(t, 15.0 + i * .25, .4), cx = 470 + i * 200; milestone(cx, 1430, String(i + 1), "", p, { w: 150, h: 220, top: "KM" });
    label(t < 16.9 ? "KM" : `${(i + 1) * 10} PIPS`, cx, 1130, 28, t < 16.9 ? WHITE : GRN, t < 16.9 ? INK : WHITE, p, { rot: (i - 1) * .05 }); });
  stamp("KM = PIPS ✓", 700, 900, 50, GRN, P(t, 17.5, .3), -.06);
});
// D · gold 3,700 -> 3,701: only $1, but 10 pips (10 cent = 1 pip on most brokers)
at(3900, t => {
  billboard(700, 1430, 640, 470, P(t, 18.6, .5), (w, h) => {
    x.fillStyle = "#F7F9FC"; x.fillRect(-w / 2, -h / 2, w, h);
    x.strokeStyle = "#E3E8EF"; x.lineWidth = 2; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(-w / 2, -h / 2 + i * h / 6); x.lineTo(w / 2, -h / 2 + i * h / 6); x.stroke(); }
    T("XAUUSD · GOLD", -w / 2 + 20, -h / 2 + 34, 24, INK, { f: HD });
    const y0 = 130, y1 = -110, mp = P(t, 20.8, 1.2);
    x.strokeStyle = BLU; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(-w / 2 + 20, y0); x.lineTo(w / 2 - 20, y0); x.stroke(); x.setLineDash([]);
    label("3,700", -w / 2 + 70, y0 + 30, 22, BLU, WHITE, P(t, 19.4, .3));
    if (mp > 0) { x.strokeStyle = GRN; x.lineWidth = 3; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(-w / 2 + 20, y1); x.lineTo(w / 2 - 20, y1); x.stroke(); x.setLineDash([]); label("3,701", w / 2 - 70, y1 - 26, 22, GRN, WHITE, mp); }
    for (let i = 0; i < 10; i++) { const q = P(mp, i / 10, .1); if (q <= 0) continue; const cx = -200 + i * 44, top = y0 - (y0 - y1) * (i + 1) / 10, bot = y0 - (y0 - y1) * i / 10;
      candle(cx, top - 10, bot + 10, top, bot, 24, GRN, q); const lp = P(t, 24.3 + i * .08, .2); if (lp > 0) T(String(i + 1), cx, bot + 40, 20 * lp, INK, { f: HD, al: "center" }); }
  });
  label("SIRF $1 MOVE", 470, 700, 34, WHITE, INK, P(t, 22.7, .35), { rot: -.04 });
  stamp("= 10 PIPS", 900, 720, 44, GRN, P(t, 25.5, .3), .06);
  label("ZYAADATAR BROKERS", 520, 1255, 26, WHITE, INK, P(t, 27.4, .3), { rot: -.03 });
  chip("10¢ = 1 PIP", 890, 1300, 34, YEL, P(t, 29.0, .35), .05);
});
// E · four simple rules
at(5200, t => {
  signpost(560, 1430, "", INK, P(t, 31.2, .4), { h: 470, w: 340, sz: 40, lines: ["PIPS KE", "4 RULES"], rot: -.03 });
  [0, 1, 2, 3].forEach(i => numBadge(560 + (i - 1.5) * 90, 730, i + 1, 38, P(t, 31.8 + i * .15, .3)));
  stamp("SIMPLE", 880, 1120, 48, GRN, P(t, 32.2, .3), .08);
});
// F · rule 1: forex pairs, 4th digit after the decimal
at(6400, t => {
  numBadge(430, 680, 1, 50, P(t, 33.2, .35)); heading("FOREX", 700, 680, 46, BLU, WHITE, P(t, 33.5, .4));
  ticker(700, 950, 600, "EUR/USD", "1.0850", "1.0851", 5, P(t, 34.6, .45), 38.6, t);
  label("DECIMAL KE BAAD", 700, 1150, 32, WHITE, INK, P(t, 36.7, .3), { rot: -.03 }); chip("4TH DIGIT", 700, 1235, 38, YEL, P(t, 37.7, .3), .04);
  stamp("= 1 PIP", 720, 1350, 50, GRN, P(t, 39.1, .3), -.05);
});
// G · rule 2: yen pairs, 2nd digit
at(7600, t => {
  numBadge(430, 680, 2, 50, P(t, 39.8, .35)); heading("YEN ¥ PAIRS", 720, 680, 44, RED, WHITE, P(t, 40.7, .4));
  ticker(700, 950, 600, "USD/JPY", "150.25", "150.26", 5, P(t, 41.0, .45), 42.9, t);
  label("DECIMAL KE BAAD", 700, 1150, 32, WHITE, INK, P(t, 42.0, .3), { rot: -.03 }); chip("2ND DIGIT", 700, 1235, 38, YEL, P(t, 42.8, .3), .04);
});
// H · rule 3: gold, 10 cent = 1 pip, so $1 = 10 pips
at(8800, t => {
  numBadge(430, 680, 3, 50, P(t, 44.0, .35)); heading("GOLD 🥇", 700, 680, 46, YEL, INK, P(t, 44.9, .4));
  goldBar(560, 960, 1.6, P(t, 45.0, .4), "999");
  chip("10¢ = 1 PIP", 860, 900, 38, GRN, P(t, 45.6, .35), .04);
  ruler(700, 1200, 600, 10, P(t, 47.2, .4), 0); const rp = P(t, 47.7, 1.2); if (rp > 0) { x.fillStyle = "rgba(34,181,115,.45)"; x.fill(rr(420, 1160, 560 * eo(rp), 80, 6)); }
  label("$1", 420, 1300, 34, WHITE, INK, P(t, 47.7, .3)); stamp("= 10 PIPS", 840, 1320, 48, GRN, P(t, 49.1, .3), -.05);
});
// I · rule 4: pip value depends on lot size. Gold: 1 lot = $10/pip, 0.01 lot = $0.10/pip
at(10000, t => {
  numBadge(430, 680, 4, 50, P(t, 50.0, .35)); heading("1 PIP KI VALUE?", 720, 680, 42, PAPER, INK, P(t, 51.1, .4));
  label("= LOT SIZE", 700, 800, 40, YEL, INK, P(t, 52.6, .35), { rot: .03 });
  crate(520, 1430, 260, 260, "1 LOT", 34, P(t, 54.3, .45)); chip("1 PIP = $10", 520, 1080, 36, GRN, P(t, 56.6, .35), -.04);
  crate(880, 1430, 120, 110, "0.01", 24, P(t, 58.1, .45)); chip("1 PIP = $0.10", 880, 1230, 32, ORG, P(t, 60.0, .35), .05);
});
// J · save: calculator
at(11200, t => {
  flag(330, 1420, RED, "SAVE", P(t, 60.6, .5), { h: 300, w: 220, fh: 100, ts: 46, tc: WHITE });
  const cp = P(t, 61.3, .45); if (cp > 0) { const k = back(cp); x.save(); x.translate(780, 1100); x.scale(k, k);
    sticker(rr(-170, -240, 340, 480, 30), "#2A2F37", { bb: [-170, -240, 340, 480], edge: 10 }); x.fillStyle = "#CFE7C9"; x.fill(rr(-135, -205, 270, 100, 12));
    T("1 PIP = $?", 0, -140, 40, INK, { f: HD, al: "center" });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const on = (r * 3 + c) === Math.floor(t * 4) % 12; x.fillStyle = on ? YEL : "#C9CDD4"; x.fill(rr(-130 + c * 92, -75 + r * 74, 76, 60, 10)); }
    x.restore(); }
  heading("HAR TRADE MEIN KAAM", 660, 690, 34, YEL, INK, P(t, 62.4, .4));
});
// K · the truth: pips are not money. "500 pips kamaaye" -> kitne lot pe?
at(12500, t => {
  signpost(430, 1430, "", INK, P(t, 64.7, .4), { h: 470, w: 320, sz: 38, lines: ["AB EK", "SACH BAAT"], rot: -.04 });
  stamp("PIPS ≠ PAISA", 800, 1250, 50, RED, P(t, 65.8, .3), -.06);
  bubble(740, 760, 600, 210, "500 PIPS KAMAAYE! 😎", P(t, 67.6, .4) * (1 - P(t, 69.4, .25)), { ts: 34, tail: [[700, 880, 18], [690, 920, 11]] });
  const q = P(t, 69.6, .4); if (q > 0) heading("KITNE LOT PE? 🤔", 760, 760, 42, YEL, INK, q, .03);
});
// L · same claim, different money: 0.01 lot 500 pips = $50 vs 1 lot 50 pips = $500
at(13800, t => {
  const box = (cy, lot, pips, money, col, a, b, c) => { const p = P(t, a, .45); if (p <= 0) return;
    card(700, cy, 640, 260, WHITE, p, { r: 20, edge: 10, draw: () => {
      x.fillStyle = col; x.fill(rr(-320, -130, 640, 64, 18)); T(lot, -290, -86, 32, WHITE, { f: HD });
      const pp = P(t, b, .9); x.strokeStyle = GRN; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(-280, 90); x.lineTo(-280 + 300 * eo(pp), 90 - (lot.startsWith("1 ") ? 50 : 120) * eo(pp)); x.stroke();
      if (pp > 0) T(pips, -130, 20, 40, INK, { f: HD, al: "center", a: pp });
      const m = P(t, c, .3); if (m > 0) T(money, 180, 50, 76 * back(m), col === ORG ? ORG : GRN, { f: HD, al: "center", stroke: INK, sw: 4 }); } }); };
  box(800, "0.01 LOT", "500 PIPS", "$50", ORG, 70.8, 72.3, 73.8);
  box(1110, "1 LOT", "50 PIPS", "$500", GRN, 74.8, 75.9, 77.0);
  const z = P(t, 77.6, .35); if (z > 0) { chip("PIPS ✗", 520, 1320, 38, RED, z, -.05); chip("LOT SIZE ✓", 860, 1320, 38, GRN, P(t, 79.0, .35), .05); }
});
// M · how to start: three numbered posts (broker check, stop loss in pips, lot size inside your limit)
const STP3 = [["BROKER CHECK", YEL, 81.8], ["SL PIPS MEIN", "#7FD1FF", 85.3], ["LOT SIZE", GRN, 88.4]];
at(16000, t => { // post i world = 15240 + i*600
  heading("SHURUAAT AISE KARO", -380, 640, 34, YEL, INK, P(t, 80.4, .4) * (1 - P(t, 81.7, .3)));
  STP3.forEach(([name, col, a], i) => { const cx = -220 + i * 600, p = P(t, a, .4); if (p <= 0) return; const k = back(p);
    x.save(); x.translate(cx, 1430); x.scale(k, k);
    sticker(rr(-12, -360, 24, 360, 6), "#7A5230", { edge: 7, sd: .5, shade: false });
    sticker(rr(-200, -770, 400, 410, 22), WHITE, { bb: [-200, -770, 400, 410] });
    x.fillStyle = col; x.fill(circ(-180, -770, 46)); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(circ(-180, -770, 46)); T(String(i + 1), -180, -748, 58, INK, { f: HD, al: "center" });
    label(name, 0, -330, 38, col, col === GRN ? WHITE : INK, 1);
    if (i === 0) { sticker(rr(-70, -720, 140, 250, 20), "#101418", { edge: 8 }); x.fillStyle = "#1C2433"; x.fillRect(-58, -700, 116, 200); T("GOLD", 0, -650, 26, YEL, { f: HD, al: "center" });
      T("1 PIP", 0, -600, 26, WHITE, { f: HD, al: "center" }); T(t > 84.2 ? "= $?" : "...", 0, -545, 30, GRN, { f: HD, al: "center" }); }
    if (i === 1) { ruler(0, -620, 320, 10, 1, 0); const r = P(t, 86.7, 1.0); x.fillStyle = "rgba(230,57,70,.5)"; x.fill(rr(-140, -660, 280 * eo(r), 80, 6));
      chip("STOP LOSS", 0, -500, 28, RED, P(t, 86.8, .3)); chip("= ? PIPS", 0, -440, 26, WHITE, P(t, 87.6, .3), .03); }
    if (i === 2) { const m = P(t, 90.2, .9); x.fillStyle = "#E3E8EF"; x.fill(rr(-150, -650, 300, 46, 23)); x.fillStyle = m > .99 ? GRN : ORG; x.fill(rr(-150, -650, 300 * .72 * eo(m), 46, 23));
      x.lineWidth = 5; x.strokeStyle = INK; x.stroke(rr(-150, -650, 300, 46, 23)); x.strokeStyle = RED; x.beginPath(); x.moveTo(80, -670); x.lineTo(80, -584); x.stroke();
      T("LIMIT", 80, -690, 22, RED, { f: HD, al: "center" }); chip("LOSS ≤ LIMIT ✓", 0, -500, 26, GRN, P(t, 91.0, .3)); }
    x.restore(); });
});
// N · remember: pips measure the move, lot makes the money
at(17600, t => {
  heading("YAAD RAKHO", 700, 650, 48, YEL, INK, P(t, 92.7, .4));
  ruler(560, 900, 300, 10, P(t, 93.9, .4), 0); label("PIPS = MOVE 📏", 560, 1010, 34, WHITE, INK, P(t, 94.2, .3), { rot: -.04 });
  crate(860, 1430, 220, 220, "LOT", 34, P(t, 95.2, .45)); label("LOT = PAISA 💰", 860, 1120, 34, GRN, WHITE, P(t, 95.5, .3), { rot: .04 });
});
// O · comment quiz + tomorrow: Day 4, candles
at(18900, t => {
  const cb = P(t, 96.2, .4) * (1 - P(t, 100.1, .3)); bubble(720, 780, 560, 240, "💬 GOLD $2 = __ PIPS?", cb, { ts: 40, tail: [[480, 930, 20], [430, 970, 12]] });
  milestone(500, 1430, "4", "KAL", P(t, 100.3, .45), { w: 200, h: 300, cap: "#7FD1FF", sc: RED });
  const cp = P(t, 101.2, .45); if (cp > 0) { candle(850, 1000, 1400, 1080, 1320, 150, GRN, cp); const k = back(cp); x.save(); x.translate(850, 1190); x.scale(k, k);
    x.fillStyle = INK; x.fill(circ(-26, -10, 9)); x.fill(circ(26, -10, 9)); x.lineWidth = 6; x.strokeStyle = INK; x.beginPath(); x.arc(0, 8, 26, .2, Math.PI - .2); x.stroke(); x.restore(); }
  bubble(820, 760, 440, 200, "CANDLE KI BHASHA", P(t, 101.8, .4), { ts: 30, tail: [[840, 900, 18], [850, 950, 10]] });
});
// P · end: profile on the wall, follow
at(20200, t => {
  const wp = P(t, 102.8, .5); if (wp > 0) { const k = eo(wp); sticker(rr(385, 1430 - 790 * k, 630, 790 * k, 12), "#EFE6D2", { bb: [385, 640, 630, 790] });
    x.save(); x.beginPath(); x.rect(385, 1430 - 790 * k, 630, 790 * k); x.clip(); x.globalAlpha = .35; x.fillStyle = HT; x.fillRect(385, 640, 630, 790); x.restore(); }
  label("TRADE WITH ARSHAD", 700, 720, 40, YEL, INK, P(t, 103.2, .35), { rot: -.02 });
  const p = P(t, 103.4, .45); if (p > 0) { const k = back(p); x.save(); x.translate(700, 930); x.scale(k * .95, k * .95);
    sticker(rr(-310, -130, 620, 260, 26), "#101418", { bb: [-310, -130, 620, 260], edge: 12 });
    x.save(); x.translate(-205, -20); const r = 78; const ring = x.createLinearGradient(-r, r, r, -r); ring.addColorStop(0, "#FEDA75"); ring.addColorStop(.35, "#FA7E1E"); ring.addColorStop(.6, "#D62976"); ring.addColorStop(1, "#962FBF");
    x.lineWidth = 9; x.strokeStyle = ring; x.beginPath(); x.arc(0, 0, r + 9, 0, 7); x.stroke(); x.save(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.clip(); x.imageSmoothingQuality = "high"; x.drawImage(DP, -r, -r, 2 * r, 2 * r); x.restore(); x.restore();
    T("Arshad Shaikh", -100, -60, 40, WHITE, { f: BD }); T("@arshad_76__", -100, -16, 30, "#B6BDC8", { f: BT }); T("Day 1 → Day 30 · Trading series", -100, 26, 24, "#8E97A5", { f: MD });
    const done = t > 104.15, bs = 1 - .08 * Math.sin(Math.PI * cl((t - 103.9) / .25));
    x.save(); x.translate(95, 82); x.scale(bs, bs); x.fillStyle = done ? "#2A2F37" : "#0095F6"; x.fill(rr(-190, -30, 380, 60, 14)); x.lineWidth = 3; x.strokeStyle = done ? "#59606B" : INK; x.stroke(rr(-190, -30, 380, 60, 14));
    T(done ? "Following ✓" : "Follow", 0, 11, 30, WHITE, { f: BD, al: "center" }); x.restore(); x.restore(); }
  label("NEXT: DAY 4", 560, 1150, 34, WHITE, INK, P(t, 104.2, .3), { rot: -.05 });
  label("KAL MILTE HAIN 👋", 720, 1265, 38, GRN, WHITE, P(t, 104.8, .35), { rot: .04 });
  const d = P(t, 105.5, .5); if (d > 0) card(700, 1375, 560, 90, WHITE, d, { r: 12, edge: 8, shade: false, draw: () => { T("Educational content only.", 0, -6, 27, INK, { f: BT, al: "center" }); T("Not investment advice.", 0, 28, 27, INK, { f: BT, al: "center" }); } });
});

