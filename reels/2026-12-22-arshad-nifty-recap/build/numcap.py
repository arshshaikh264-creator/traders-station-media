import json, re
SP='/tmp/claude-0/s/192500004830/scratchpad'
M=[('Baais December','22 December'),('pachchees hazaar chhe sau','25,600'),('pachchees hazaar do sau pachaas','25,250'),
   ('pachchees hazaar chaar sau painsath','25,465'),('teen sau saath points','360 points'),('do sau points','200 points'),
   ('sattaanve points','97 points'),('do level','2 level')]
def pat(ph): return r'\*?' + r'\*? \*?'.join(ph.split()) + r'(\*?)([,.:]?)\*?'
for V in 'ABCDEF':
    p=f'{SP}/r56/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        for a,b in M: c['t']=re.sub(pat(a), lambda m: f'*{b}{m.group(2)}*', c['t'])
    json.dump(t,open(p,'w'),indent=1)
print([c['t'] for c in t['captions']])
