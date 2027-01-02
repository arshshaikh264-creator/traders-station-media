# dots of land on a sphere, from the page's own map outline file -> k/land.json [[lon,lat],...]
import json,re,math,sys
Y0=float(sys.argv[1]); d=json.load(open('/home/user/traders_station/reel140/web/geo81.json')); Rs=[]
for c in d['countries']:
    if c['n']=='Antarctica': continue
    for r in re.findall(r'M[^Z]*Z?',c['d']):
        q=[tuple(map(float,p.split(','))) for p in r.strip('MZ').split('L') if ',' in p]
        if len(q)>3: Rs.append((min(x for x,_ in q),max(x for x,_ in q),min(y for _,y in q),max(y for _,y in q),q,c['n']))
def inside(q,x,y):
    k=False; j=len(q)-1
    for i in range(len(q)):
        (a,b),(c,e)=q[i],q[j]
        if (b>y)!=(e>y) and x<(c-a)*(y-b)/(e-b)+a: k=not k
        j=i
    return k
O=[]; S=2.1; la=-56
while la<78:
    n=max(1,int(360*math.cos(math.radians(la))/S)); y=Y0-331.9*math.log(math.tan(math.pi/4+math.radians(la)/2))
    for i in range(n):
        lo=-180+360*(i+(.5 if int(la/S)%2 else 0))/n; x=956.7+5.793*lo
        h=next((r[5] for r in Rs if r[0]<=x<=r[1] and r[2]<=y<=r[3] and inside(r[4],x,y)),None)
        if h: O.append([round(lo,2),round(la,2),h])
    la+=S*.88
json.dump(O,open('k/land.json','w')); print(len(O),sum(1 for o in O if o[2]=='India'))
