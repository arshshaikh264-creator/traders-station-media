import re
p='web/film_main.js'; s=open(p).read()
a=s.index('// ---------- stations (local coords'); b=s.index('// ---------- slow pacing: TL.warp') if '// ---------- slow pacing: TL.warp' in s else s.index('// ---------- frame ----------')
s=s[:a]+open('work/stations.js').read()+s[b:]
m0=s.index('const MOVES = ['); m1=s.index('function cam(t)')
moves='''const MOVES = [ // [t0, t1, camX, zoom]  (body clock; the hook plays at camX -1300 before 0)
  [-0.55, 0.05, 0, 1], [1.45, 1.9, 1300, 1], [5.95, 6.4, 2600, 1], [9.35, 9.8, 3900, 1], [12.05, 12.5, 5200, 1], [18.6, 19.05, 6500, 1], [22.8, 23.25, 7800, 1],
  [28.3, 28.75, 9100, 1], [32.95, 33.4, 10400, 1], [39.25, 39.7, 11700, 1], [43.9, 44.35, 13000, 1], [50.9, 51.35, 14300, 1], [54.95, 55.4, 15600, 1]];
'''
s=s[:m0]+moves+s[m1:]
s=re.sub(r'const POINT = \[[^\]]*\];','const POINT = [0.1, 1.4, 3.0, 4.7, 6.9, 8.1, 10.1, 11.0, 13.0, 14.8, 15.9, 17.4, 19.3, 20.6, 21.6, 23.5, 25.2, 26.7, 29.2, 31.2, 33.5, 34.7, 37.0, 38.5, 39.9, 41.5, 42.9, 44.6, 45.6, 47.3, 48.6, 49.8, 51.8, 53.9, 55.6, 57.3, 58.7];',s)
assert 'wave: tb > 74.0 && tb < 76.4' in s or 'wave: tb > 58.6 && tb < 61.76' in s
s=s.replace('wave: tb > 74.0 && tb < 76.4','wave: tb > 58.6 && tb < 61.76')
open(p,'w').write(s)
open('web/film.js','w').write(open('web/film_base.js').read()+open(p).read())
