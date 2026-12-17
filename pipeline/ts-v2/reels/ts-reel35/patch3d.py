# inject the Three.js layer into generated scenes.js (run after listreel.py scenes)
p='/home/user/traders_station/reel35/web/scenes.js'; s=open(p).read()
s=s.replace('from "./core.js";','from "./core.js";\nimport * as G3 from "./g3.js";',1)
s=s.replace("K.init({ G, IMG, TL }); }","K.init({ G, IMG, TL }); G3.init(V); }",1)
s=s.replace("  K.bg(t, sec);\n","""  K.bg(t, sec);
  { const r = G3.render(t, t - bs, n); const d = () => { x.save(); if (r.night) { x.fillStyle = "rgba(2,4,14,.72)"; x.fillRect(0, 0, W, H); }
      x.globalAlpha = r.fade; if (V === "B") { x.shadowColor = "rgba(0,229,255,.7)"; x.shadowBlur = 24; } x.imageSmoothingEnabled = V !== "C"; x.drawImage(r.cv, 0, 0, W, H); x.restore(); };
    K.inLo ? K.inLo(d)() : d(); }
""",1)
open(p,'w').write(s); print('patched')
