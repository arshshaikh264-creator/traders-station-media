import json,sys
T=json.load(open(sys.argv[1])); L=T.get('captions') or T['ph']
s=[0]+[(c.get('s') if 's' in c and not isinstance(c['s'],str) else c['t']) for c in L[1:]]+[T['duration']]
print(*[round(a+(b-a)*.72,2) for a,b in zip(s,s[1:])])
