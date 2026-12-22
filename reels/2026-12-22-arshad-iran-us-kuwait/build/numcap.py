import json
SP='/tmp/claude-0/s/192500004830/scratchpad'
for V in 'ABCDEF':
    p=f'{SP}/r53/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']: c['t']=c['t'].replace('*teen*','*3*').replace('teen Iranian','3 Iranian')
    json.dump(t,open(p,'w'),indent=1)
print('ok')
