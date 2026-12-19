# reel 37: colour grid from reference De37Qbfodht on our normal looks (no website UI).
# A = charcoal black / forest green / crimson red · B = lemon / charcoal black / electric lavender · C = mocha brown / champagne gold / burnt amber
# Rewrites kitA/B/C.js from their .orig copies; run after listreel scenes (adds COL overrides to scenes.js init).
def kit(k, R):
    s = open(f'web/kit{k}.js.orig').read()
    for a, b in R:
        assert a in s, (k, a[:50]); s = s.replace(a, b)
    open(f'web/kit{k}.js', 'w').write(s)
kit('A', [('K.bg = (t) => { x.fillStyle = "#11100E"; x.fillRect(0, 0, W, H); x.drawImage(HT, 0, Math.sin(t * .3) * 6); };',
 '''K.bg = (t) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#161616"); g.addColorStop(.5, "#141C18"); g.addColorStop(1, "#123524"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = x.createRadialGradient(1000, 1560, 30, 1000, 1560, 760); r.addColorStop(0, "rgba(179,18,30,.42)"); r.addColorStop(1, "rgba(179,18,30,0)"); x.fillStyle = r; x.fillRect(0, 0, W, H);
  x.save(); x.translate(0, 1640); x.rotate(-.16); for (let i = 0; i < 3; i++) { x.globalAlpha = (.16 - i * .04) * (.8 + .2 * Math.sin(t * .9 + i)); x.fillStyle = "#B3121E"; x.fillRect(-300 + ((t * 40 + i * 300) % 600) - 300, i * 34, 1900, 8 - i * 2); } x.restore();
  x.drawImage(HT, 0, Math.sin(t * .3) * 6); };''')])
kit('B', [('const OUT = "#07060F", CY = "#22E6FF", MG = "#FF3DD8";', 'const OUT = "#07060F", CY = "#FFF200", MG = "#8B5CF6";'),
 ('win: "rgba(34,230,255,.6)"', 'win: "rgba(255,242,0,.6)"'), ('bld: "#2A1F5C", bld2: "#3B2C7A"', 'bld: "#26223A", bld2: "#352C55"'),
 ('g.addColorStop(0, "#05030F"); g.addColorStop(.6, "#120A33"); g.addColorStop(1, "#1E0B3A"); x.fillStyle = g; x.fillRect(0, 0, W, H);', 'g.addColorStop(0, "#0C0C0E"); g.addColorStop(.6, "#161616"); g.addColorStop(1, "#241845"); x.fillStyle = g; x.fillRect(0, 0, W, H); { const q = x.createRadialGradient(920, 330, 20, 920, 330, 620); q.addColorStop(0, "rgba(139,92,246,.30)"); q.addColorStop(1, "rgba(139,92,246,0)"); x.fillStyle = q; x.fillRect(0, 0, W, H); const q2 = x.createRadialGradient(120, 1580, 10, 120, 1580, 420); q2.addColorStop(0, "rgba(255,242,0,.10)"); q2.addColorStop(1, "rgba(255,242,0,0)"); x.fillStyle = q2; x.fillRect(0, 0, W, H); } //'),
 ('gg.addColorStop(0, "rgba(255,61,216,.0)"); gg.addColorStop(1, "rgba(255,61,216,.35)");', 'gg.addColorStop(0, "rgba(139,92,246,.0)"); gg.addColorStop(1, "rgba(139,92,246,.45)");')])
kit('C', [('tagFill: "#F2C14E"', 'tagFill: "#F1D7A1"'), ('bld: "#3A2F4A", bld2: "#4B3A5E"', 'bld: "#4A3326", bld2: "#5C4030"'), ('K.accent = "#F2C14E"', 'K.accent = "#F1D7A1"'),
 ('g.addColorStop(0, "#0B0B24"); g.addColorStop(.45, "#2A1E4A"); g.addColorStop(.72, "#8A4A5A"); g.addColorStop(.85, "#E0915A"); g.addColorStop(1, "#3A2418");',
  'g.addColorStop(0, "#1A100B"); g.addColorStop(.45, "#4A3326"); g.addColorStop(.72, "#9A5424"); g.addColorStop(.85, "#C8651B"); g.addColorStop(1, "#2E1D13");'),
 ('x.fillStyle = "#FFF6D8";', 'x.fillStyle = "#F1D7A1";'), ('x.fillStyle = "#4A2E3A";', 'x.fillStyle = "#4A3326";'),
 ('x.fillStyle = "#2E1E30";', 'x.fillStyle = "#2E1E15";'), ('x.fillStyle = "#24161E"; x.fillRect(0, 1290', 'x.fillStyle = "#20150E"; x.fillRect(0, 1290')])
p = 'web/scenes.js'; s = open(p).read()
if 'const PAL = ' not in s:
    a = 'function init(o) { TL = o.TL; bs = TL.bs; CUTS = TL.cuts || []; G = o.GEO; V = window.VER;'
    assert a in s
    s = s.replace(a, 'const PAL = { A: { y: "#FF3B4E" }, B: { y: "#FFF200" }, C: { y: "#F1D7A1" } };\n' + a + ' Object.assign(COL, PAL[V] || {});')
    open(p, 'w').write(s)
print('pal ok')
