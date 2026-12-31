# durC.py <reelDir> <fps>: broll.json lengths from tl_C, first title from frame 1
import json,sys,re
R=sys.argv[1]+'/';F=int(sys.argv[2]);p=R+'web/tl_C.json';d=json.load(open(p));d['fps']=F;json.dump(d,open(p,'w'),ensure_ascii=False)
t=[x['t'] for x in d['ph']];D=d['duration'];b=json.load(open(R+'broll.json'));assert len(b)==len(t),(len(b),len(t))
for i,x in enumerate(b): x[3]=round((t[i+1]-t[i]+(.28 if i==0 else .25)) if i+1<len(t) else D-t[i]+.32,2)
json.dump(b,open(R+'broll.json','w'));print([(x[0],x[3]) for x in b],D)
s=open(R+'web/scenes.js').read();i=s.index('at2:');j=s.index('}',i);s=s[:i]+'at:-1,at2:-1'+s[j:];open(R+'web/scenes.js','w').write(s)
