# display numbers as digits in captions (voice says them as words); timing unchanged
import json
SP='/tmp/claude-0/s/192500004830/scratchpad'
M=[('*ikkees* *December*','*21* *December*'),('*ikkees*','*21*'),('*baees* *December*','*22* *December*'),('ikkees December','21 December'),('ikkees','21'),('baees','22')]
for V in 'ABCDEF':
    p=f'{SP}/r51/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        for a,b in M: c['t']=c['t'].replace(a,b)
    json.dump(t,open(p,'w'),indent=1)
print('ok')
