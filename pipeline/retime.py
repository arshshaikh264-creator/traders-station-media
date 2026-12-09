import re,json,sys
body,old,new,out=sys.argv[1:5]
O=json.load(open(old))['L']; od=[round(b-a,3) for a,b in O]
src=open(body).read()
src=re.sub(r'(s(\d+)) \+ ([0-9.]+)',lambda m:f'{m.group(1)} + {m.group(3)}*K[{m.group(2)}]',src)
a=src.index('// 0 hook'); b=src.index('// 1 ')
hook=re.sub(r'(, -?\d+, -?\d+, )([0-9.]+)(, ")',lambda m:f'{m.group(1)}{m.group(2)}*K[0]{m.group(3)}',src[a:b])
src=src[:a]+hook+src[b:]
src=src.replace('const seg =',f'const OD = {json.dumps(od)}; const K = L.map((l, i) => Math.min(1.5, (l[1] - l[0]) / OD[i]));\n  const seg =',1)
open(out,'w').write(src)
