import json,datetime as dt
D='/home/user/creator-watch/'
g=json.load(open(D+'goldd.json'));n=json.load(open(D+'niftyd.json'))
Y=lambda s:(lambda d:d.year+(d.timetuple().tm_yday-1)/365.25)(dt.date.fromisoformat(s))
def ser(d,a,b,k=3,step=3): 
    q=[x for x in d if a<=x[0]<=b]; return [(Y(x[0]),x[k]) for x in q[::step]]
C={'Y':'#FFC629','G':'#2EE05A','R':'#FF4D4D','B':'#4DA3FF','W':'#fff'}
def chart(out,line,col,pre=None,levels=(),marks=(),ticks=(),log=False,ymax=None,ymin=None,h=640):
    import math
    f=math.log if log else (lambda v:v)
    xs=[p[0] for p in (pre or [])+line];ys=[p[1] for p in (pre or [])+line]+[l[0] for l in levels]
    x0,x1=min(xs),max(xs);lo,hi=f(ymin or min(ys)),f(ymax or max(ys));lo-=(hi-lo)*.06
    X=lambda x:60+960*(x-x0)/(x1-x0);YY=lambda v:h-70-(h-190)*(f(v)-lo)/(hi-lo)
    P=lambda L:'M'+'L'.join(f'{X(a):.1f},{YY(b):.1f}' for a,b in L)
    s=f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="{h}" viewBox="0 0 1080 {h}" font-family="Inter" font-weight="800"><rect width="1080" height="{h}" fill="#0b1220"/>'
    for i in range(5): s+=f'<path d="M40,{90+i*(h-160)/4:.0f}H1040" stroke="#1f2b40" stroke-width="2"/>'
    for v,t,c in levels: s+=f'<path d="M40,{YY(v):.1f}H1040" stroke="{C[c]}" stroke-width="5" stroke-dasharray="18 10"/><rect x="40" y="{YY(v)-62:.1f}" width="{len(t)*25+36}" height="54" rx="10" fill="{C[c]}"/><text x="58" y="{YY(v)-20:.1f}" font-size="40" fill="#08101c">{t}</text>'
    if pre: s+=f'<path d="{P(pre+[line[0]])}" fill="none" stroke="{C["R"]}" stroke-width="8" stroke-dasharray="4 16" stroke-linecap="round"/>'
    s+=f'<path d="{P(line)}L{X(line[-1][0]):.0f},{h-60}L{X(line[0][0]):.0f},{h-60}Z" fill="{C[col]}" opacity=".16"/><path d="{P(line)}" fill="none" stroke="{C[col]}" stroke-width="8" stroke-linejoin="round"/>'
    for a,b,t,c,dx,dy in marks:
        w=len(t)*26+36;cx=min(max(X(a)+dx,w/2+14),1066-w/2);cy=YY(b)+dy
        s+=f'<circle cx="{X(a):.1f}" cy="{YY(b):.1f}" r="13" fill="{C[c]}" stroke="#fff" stroke-width="5"/><rect x="{cx-w/2:.0f}" y="{cy-34:.0f}" width="{w}" height="62" rx="12" fill="{C[c]}"/><text x="{cx:.0f}" y="{cy+13:.0f}" text-anchor="middle" font-size="42" fill="{"#08101c" if c in "YGW" else "#fff"}">{t}</text>'
    for a in ticks: s+=f'<text x="{min(max(X(a),80),1000):.0f}" y="{h-18}" text-anchor="middle" font-size="36" fill="#9fb0c8">{a}</text>'
    open('/home/user/arshad/'+out+'.svg','w').write(s+'</svg>')
pre=[(1980.05,850)]; low=(2001.13,255)
G=lambda a,b,st=5:ser(g,a,b,3,st)
m=[(1980.05,850,'$850','R',80,-62),(*low,'$255','R',-60,-62)]
L=[low]+G('2001-04-01','2026-12-31',10)
chart('r125/web/img/p_long',L,'Y',pre,marks=m+[(2026.08,5586,'$5,586','G',-60,-10)],ticks=(1980,2000,2026),log=True)
chart('r125/web/img/p_old',[low]+G('2001-04-01','2008-03-31'),'Y',pre,marks=m+[(2008.03,875,'28 SAAL','G',-60,-70)],ticks=(1980,1990,2000,2008))
chart('r125/web/img/p_g11',G('2009-01-01','2020-08-31'),'Y',marks=[(2011.68,1900,'$1,920','G',0,-66),(2015.95,1060,'-45%','R',0,58),(2020.57,1960,'9 SAAL','G',-60,-76)],ticks=(2009,2011,2015,2020))
chart('r125/web/img/p_g26',G('2024-01-01','2026-12-31',2),'Y',marks=[(2026.08,5318,'$5,586','G',-40,-66),(2026.99,3597,'-36%','R',-20,62)],ticks=(2024,2025,2026))
chart('r126/web/img/p_f1',[low]+G('2001-04-01','2013-06-30'),'Y',pre,levels=[(1813,'2.6 = $1,813','G')],marks=[(1980.05,850,'1980 TOP','R',100,-62),(2011.68,1900,'$1,920','R',-130,-66)],ticks=(1980,2001,2011))
chart('r126/web/img/p_f2',G('2009-01-01','2026-12-31',8),'Y',levels=[(4730,'4.2 = $4,700','G')],marks=[(2011.68,1900,'2011 TOP','R',0,-60),(2026.08,5400,'$5,500 PAAR','R',-250,-36)],ticks=(2011,2015,2020,2026))
N=lambda a,b,st=2:ser(n,a,b,3,st)
chart('r126/web/img/p_n1',N('2019-06-01','2021-04-30'),'B',levels=[(15471,'1.6 = 15,470','G')],marks=[(2020.05,12400,'12,430','R',0,-60),(2020.226,7610,'7,511','R',120,8),(2021.13,15314,'RUKA','R',0,74)],ticks=(2020,2021))
chart('r126/web/img/p_n2',N('2019-06-01','2023-10-31',3),'B',levels=[(20390,'2.6 = 20,390','G')],marks=[(2020.226,7610,'7,511','R',120,8),(2023.7,20192,'RUKA','R',-50,82)],ticks=(2020,2021,2022,2023))
chart('r126/web/img/p_n3',N('2020-01-01','2023-10-31',3),'B',levels=[(15471,'15,470','G'),(20390,'20,390','G')],marks=[(2021.8,18477,'18,604','R',-60,-58),(2022.46,15360,'-18%','R',0,66)],ticks=(2020,2021,2022,2023))
