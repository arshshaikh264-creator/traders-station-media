import json
B='/home/user/tsm/'; p=B+'MEMORY.md'; s=open(p).read()
assert s.count('- Done up to reel 118 (M')==1 and s.count('Next reel number: 119.')==1
s=s.replace('- Done up to reel 118 (M','- Done up to reel 119 (M'); s=s.replace('Next reel number: 119.','Next reel number: 120. 119 2026-ke-6-scam (finance.bros.in Dhm9mzIhc_l, 31 Dec 2026, folders 2026-12-31-…): READY. M (cartoon with emotion effects) and A: six scams of 2026, best in the first two weeks of January. B the three tricks behind every scam, C the true Delhi digital-arrest case (film clips): evergreen.')
open(p,'w').write(s)
p=B+'pipeline/trial-reels/keywords.json'; d=json.load(open(p)); d['2026-ke-6-scam']='2026 ke bade scam, digital arrest scam, SMS scam, deepfake video fraud, Ponzi app fraud, 1930 cyber crime helpline, online fraud se kaise bache, fake police call, investment fraud India'; json.dump(d,open(p,'w'),ensure_ascii=False,indent=2); open(p,'a').write('\n')
p=B+'pipeline/ts-v2/brand/music_sequence.json'; s=open(p).read(); a='"118": "creator songs (M, A, B, C)"'; assert s.count(a)==1; open(p,'w').write(s.replace(a,a+',\n    "119": "creator songs (M, A, B, C)"')); json.load(open(p))
