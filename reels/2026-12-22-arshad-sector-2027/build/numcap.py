# display numbers as digits in captions (voice says them as words); timing unchanged
import json
SP='/tmp/claude-0/s/192500004830/scratchpad'
M=[('*do* *hazaar* *sattaees*','*2027*'),('*do hazaar sattaees*','*2027*'),('do hazaar sattaees','2027'),('Do hazaar sattaees','2027')]
for V in 'ABCDEF':
    p=f'{SP}/r52/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        for a,b in M: c['t']=c['t'].replace(a,b)
    json.dump(t,open(p,'w'),indent=1)
print('ok')
for V in 'ABCDEF':
    p=f'{SP}/r52/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        c['t']=c['t'].replace('Jo bole ki use *do*','Jo bole ki use *2027*').replace('*hazaar* *sattaees* ka market','ka market')
    json.dump(t,open(p,'w'),indent=1)
print('ok2')
