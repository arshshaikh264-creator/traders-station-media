import json,re,sys,shutil
src,name=sys.argv[1],sys.argv[2]
d=json.load(open(src)); t=' '.join(x['text'] for x in d)
p=re.search(r'saved to (\S+\.wav)',d[0]['text']); s=re.search(r'synthesis_?[iI]d"\s*:\s*"([^"]+)',t)
shutil.copy(p.group(1), name+'.wav'); open(name+'.sid','w').write(s.group(1)); print(name, s.group(1))
