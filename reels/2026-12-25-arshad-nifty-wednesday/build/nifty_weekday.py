import csv,datetime as D,numpy as np
R=[]
for r in csv.DictReader(open('a/Nifty50-Trend-Predictor-HEAD/Nifty-50-Trend-Predictor/content/nifty.csv')):
    try: R.append((D.datetime.strptime(r['Date'],'%d %b %Y').date(),float(r['Close'])))
    except Exception as e: pass
R=sorted(set(R)); print(len(R),R[0],R[-1])
gaps=[(a[0],b[0]) for a,b in zip(R,R[1:]) if (b[0]-a[0]).days>6]; print('gaps',gaps[-8:])
def run(a,b,lab):
    X=[(q[0].weekday(),q[1]/p[1]) for p,q in zip(R,R[1:]) if a<=q[0]<=b]; print(lab,len(X))
    tot=np.prod([x for _,x in X])
    for w,n in enumerate(['Mon','Tue','Wed','Thu','Fri']):
        v=[x for d,x in X if d==w]; print('  ',n,len(v),f'{(np.prod(v)-1)*100:9.1f}%  mean {np.mean(v)*100-100:.3f}%')
    nw=np.prod([x for d,x in X if d!=2]); print('   all but Wed',f'{(nw-1)*100:.1f}%','total',f'{(tot-1)*100:.0f}%')
d=D.date
run(d(1995,1,1),d(2026,12,31),'1995-Oct2024'); run(d(1995,11,3),d(2026,12,31),'Nov 1995-Oct2024'); run(d(1996,1,1),d(2026,12,31),'1996-')
run(d(1995,11,3),d(2001,7,1),'to Jul 2001'); run(d(1995,1,1),d(2001,7,1),'95 to Jul 2001'); run(d(2001,7,2),d(2026,12,31),'after Jul 2001')
print([r for r in R if d(1995,10,30)<=r[0]<=d(1995,11,8)], [r for r in R if d(1995,1,1)<=r[0]<=d(1995,1,6)])
from collections import Counter
print('dup dates',[k for k,v in Counter(r[0] for r in R).items() if v>1][:10])
mv=sorted(((abs(q[1]/p[1]-1),q[0],q[0].strftime('%a'),round((q[1]/p[1]-1)*100,1)) for p,q in zip(R,R[1:]) if q[0]>=d(1995,11,3)),reverse=True)[:14]; print([m[1:] for m in mv])
