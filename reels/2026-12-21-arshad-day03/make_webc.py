# webc/film.js (cover page) = web/film.js + COVER switch + Day 3 cover(); webc/tl_*.json = web/tl_*.json
import shutil, glob, os
d = os.path.dirname(os.path.abspath(__file__))
s = open(f'{d}/web/film.js').read()
s = s.replace('let DIST = []; // cumulative', 'let COVER = false; let DIST = []; // cumulative', 1)
assert s.count('  hookCard(t);\n') == 1 and s.count('  sectionTag(t); captions(t);\n') == 1
s = s.replace('  hookCard(t);\n', '  if (!COVER) hookCard(t);\n').replace('  sectionTag(t); captions(t);\n', '  if (!COVER) { sectionTag(t); captions(t); }\n')
c = open(f'{d}/webc/film.js').read(); cov = c[c.index('\nconst CV = {'):]
cov = cov[:cov.index('export function cover()')]
CV = '''
const CV = { M: ["SHARE PRICE", "UPAR-NEECHE KYUN?"], A: ["PRICE KOI EK INSAAN", "DECIDE NAHI KARTA"], B: ["DEMAND VS SUPPLY", "60 SEC · DAY 3"],
  C: ["SCHOOL NE NAHI SIKHAYA:", "PRICE KYUN HILTA?"], D: ["PRICE COMPANY NAHI,", "LOG DECIDE KARTE"], E: ["BUYERS ZYADA =", "PRICE UPAR ↑"], F: ["NEWS · RESULT · PRICE", "SAMJHO 60 SEC MEIN"] };
'''
fn = c[c.index('export function cover()'):].replace('DAY 2 OF 30', 'DAY 3 OF 30').replace('"DAY 2"', '"DAY 3"')
s = s.rstrip() + '\n' + CV + fn
open(f'{d}/webc/film.js', 'w').write(s)
for f in glob.glob(f'{d}/web/tl_*.json'): shutil.copy(f, f'{d}/webc/')
print('webc ok')
