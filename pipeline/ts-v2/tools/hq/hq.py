"""hq.py reelFolder [clipsFolder] : put the HQ look (28 Dec 2026, user: 'improve the quality, it should not look average') on a built TS reel.
Same theme, fonts, captions and timing as before; adds: living backdrop lit by the current picture, light beams, moving floor grid, dust,
large framed picture cards with shine, metal gradient titles and numbers, 3D objects instead of flat emojis, light sweep on every new beat.
Run after build8x.py and `listreel.py N tl`. 3D objects: hq/obj/q_*.png (made by lib/c3d.py)."""
import sys,os,re,glob,json,shutil
A=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(sys.argv[1],'web'); I=R+'/img'
rd=lambda f:open(f'{R}/{f}').read()
def wr(f,s): open(f'{R}/{f}','w').write(s)
if len(sys.argv)>2:
    for f in glob.glob(I+'/v_*'): os.remove(f)
    for f in glob.glob(sys.argv[2]+'/v_*.jpg'): os.link(f,f'{I}/{os.path.basename(f)}')
for f in glob.glob(A+'/obj/q_*.png'): shutil.copy(f,I)
json.dump(sorted(f[:-4] if f.endswith('.jpg') else f for f in os.listdir(I) if f.endswith(('.png','.jpg'))),open(I+'/list.json','w'))
H=open(A+'/hq.js').read(); part=lambda n: re.search(rf'//#{n}\n(.*?)(?=\n//#|\Z)',H,re.S).group(1)
s=rd('core.js')
if 'HQ LOOK' not in s:
    for fn in('chrome','captions','headline'): s,n=re.subn(rf'export function {fn}\(',f'function {fn}_old(',s); assert n==1,fn
    wr('core.js',s+'\n// HQ LOOK\n'+part('core'))
s=rd('kitA.js')
if 'HQ LOOK' not in s: wr('kitA.js',s.replace('import { W, H, COL,','import { HQ, W, H, COL,').replace('export default K;','// HQ LOOK\n'+part('kit')+'\nexport default K;'))
s=rd('scenes.js')
if 'HQ LOOK' not in s:
    s=s.replace('import { W, H, COL,','import { HQ, HT2, W, H, COL,',1)
    for fn in('refpX','emoX','rowsX','stampX','pillX'): s,n=re.subn(rf'(?m)^function {fn}\(',f'function {fn}_old(',s); assert n==1,fn
    a='  if (k === "icon") K.icon('; assert s.count(a)==1
    s=s.replace(a,'  if (k === "num") numQ(g, p, t, t0);\n  else if (k === "lab") labQ(g, p);\n  else if (k === "stamp") stampQ(g, p);\n  else if (k === "icon") K.icon(')
    a='  OV = []; const n = sec.n;\n'; assert s.count(a)==1
    s=s.replace(a,a+'  ambient(t, sec);\n').replace('// ===== Reel','// HQ LOOK\n// ===== Reel',1)
    a='lockup("TRADERS", "station", 540, 1120, 110, p, { q: P(t, t0 + .6, .5) });'; assert s.count(a)==1
    s=s.replace(a,'{ const q = P(t, t0 + .35, .45); HT2("TRADERS", 540, 1140 + 40 * (1 - eo(p)), 122, COL.w, { al: "center", a: eo(p), t: t - t0 }); HT2("STATION", 540, 1256 + 40 * (1 - eo(q)), 122, COL.g, { al: "center", a: eo(q), t: t - t0 - .3 }); }')
    wr('scenes.js',s+'\n'+part('scenes'))
print(R,'HQ look on')
