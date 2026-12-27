"""bg96.py N : after build8x.py, add the full-screen picture layer (BGB, BGH in dN.py) to scenes.js and index.html"""
import sys,json,importlib,re; T='/home/user/traders_station/'; sys.path[:0]=[T,T+'tools']; N=sys.argv[1]; D=importlib.import_module('d'+N)
CL=json.load(open('/home/user/arshad/r90/clips.json') if len(sys.argv)>9 else open('/home/user/arshad/r90/web/clips.json')); P=open(T+'tools/patch_x96.js').read()
for i,s in enumerate(['','2','3']):
    p=f'{T}reel{N}{s}/web/scenes.js'; t=open(p).read(); assert 'bgDraw' not in t
    def r(a,b):
        global t
        assert t.count(a)==1,(a,t.count(a)); t=t.replace(a,b)
    r('function el(e, t, conv, end) {',f'const BGB = {json.dumps(D.BGB[i])};\nconst BGH = {json.dumps(D.BGH)};\n'+P+'function el(e, t, conv, end) {')
    r('  else if (k === "follow")','  else if (k === "bub") bubX(g, p);\n  else if (k === "badge") badgeX(g, p);\n  else if (k === "tchart") tchartX(g, p, t, conv);\n  else if (k === "follow")')
    r('  K.bg(t, sec);\n','  bgDraw(t);\n'); r('export default { init,','export default { need, init,'); open(p,'w').write(t)
    p=f'{T}reel{N}{s}/web/index.html'; t=open(p).read()
    if 'FRC' not in t:
        r('window.renderFrame = (f) => {\n  const t = f / TL.fps;',f'window.CLIPS = {json.dumps(CL)}; window.FRC = new Map();\nwindow.renderFrame = async (f) => {{\n  const t = f / TL.fps; const nd = S.need(t); for (const n of nd) if (!FRC.has(n)) {{ const im = await ld(`wf/${{String(n).padStart(4, "0")}}.jpg`); await im.decode(); FRC.set(n, im); }} for (const k of [...FRC.keys()]) if (!nd.includes(k)) FRC.delete(k);'); open(p,'w').write(t)
