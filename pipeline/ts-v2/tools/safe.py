"""safe.py reelFolder : footer and captions inside the safe zone (y 220-1470; user, 28 Dec 2026: 'Maintain the Safe Zone aswell'). Run after hq/hq.py."""
import sys
p=sys.argv[1]+'/web/core.js'; s=open(p).read()
if 'W / 2, 1466, 25' not in s:
    for a,b,k in(('W / 2, 1548, 26','W / 2, 1466, 25',0),('1482','1412',s.index('// HQ LOOK'))):
        assert a in s[k:],a; s=s[:k]+s[k:].replace(a,b,1)
    open(p,'w').write(s)
