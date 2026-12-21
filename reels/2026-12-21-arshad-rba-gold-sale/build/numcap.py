# display numbers as digits in captions (voice says them as words); timing unchanged
import json, sys
SP='/tmp/claude-0/s/192500004830/scratchpad'
M={'r49':[('*paanch*','*5*'),('paanch','5'),('*saade* *aath*','*8:30*'),('shaam *saat* baje','shaam *7* baje'),('*pachchees* *December*','*25* *December*'),('Teesra,','3.'),('Chautha,','4.'),('Pehla,','1.'),('Doosra aur','2.'),('Aur paanchva,','5.')],
   'r50':[('*chhattis* *tonne,*','*36* *tonne,*'),('*saat* *point* *do* *billion*','*7.2* *billion*'),('*unnees* *sau* *sattanave*','*1997*'),('*das* *percent.*','*10%.*'),('Nineteen ninety-seven','1997'),('Chhattis tonne','36 tonne')]}
r=sys.argv[1]
for V in 'ABCDEF':
    p=f'{SP}/{r}/ts/web/tl_{V}.json'; t=json.load(open(p))
    for c in t['captions']:
        for a,b in M[r]: c['t']=c['t'].replace(a,b)
    json.dump(t,open(p,'w'),indent=1)
print(r,'ok')
