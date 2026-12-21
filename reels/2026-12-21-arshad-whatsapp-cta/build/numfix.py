# show the phone number as digits in captions (spoken as words: plus nine one, nine one six seven nine, zero three four one three)
import json
R='/tmp/claude-0/s/192500004830/scratchpad/r46/ts/web'
M={'*plus* *nine* *one,*':'*+91*','*nine* *one* *six* *seven* *nine,*':'*+91 91679*','*zero* *three* *four* *one* *three.*':'*+91 91679 03413*'}
for V in 'ABCDEF':
    p=f'{R}/tl_{V}.json'; t=json.load(open(p)); n=0
    for c in t['captions']:
        if c['t'] in M: c['t']=M[c['t']]; n+=1
    assert n==3,(V,n); json.dump(t,open(p,'w'),indent=1)
print('ok')
