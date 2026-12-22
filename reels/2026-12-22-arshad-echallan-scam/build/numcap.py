import json, re
SP='/tmp/claude-0/s/192500004830/scratchpad'
for V in 'ABCDEF':
    p=f'{SP}/r54/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        c['t']=re.sub(r'\*?one\*? \*?nine\*? \*?three\*? \*?zero\*?','*1930*',c['t'])
    json.dump(t,open(p,'w'),indent=1)
print([c['t'] for c in t['captions'] if '1930' in c['t'] or 'nine' in c['t']])
