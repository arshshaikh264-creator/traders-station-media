import json, re
SP='/tmp/claude-0/s/192500004830/scratchpad'
REP=[(r'\*saadhe\* \*teen\* baje','*3:30* baje'),(r'\*subah\* \*nau\* baje se','subah *9 AM* se'),(r'raat \*gyaarah\*$','raat *11:55 PM*'),
     (r'^\*pachpan\* tak,','tak,'),(r'\*gyaarah\* \*tees\*','*11:30 PM*')]
for V in 'ABCDEF':
    p=f'{SP}/r55/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        for a,b in REP: c['t']=re.sub(a,b,c['t'])
        c['t']=re.sub(r'saadhe teen baje','3:30 baje',c['t'])
    json.dump(t,open(p,'w'),indent=1)
    bad=[c['t'] for c in t['captions'] if re.search('gyaarah|pachpan|saadhe|nau\\b|tees',c['t'])]
    print(V,bad)
print([c['t'] for c in t['captions'] if any(k in c['t'] for k in ('3:30','9 AM','11:'))])
