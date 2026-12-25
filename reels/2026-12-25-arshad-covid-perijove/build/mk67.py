# r67 cards: own drawings + the variant graphic from the reference (no creator)
import re,csv,math,datetime as DT
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mkimg.py').read()
exec(src[:src.index('def crop(')]); exec(src[src.index('def card('):src.index('def rows(')])
RN='r67'; FR=f'{S}r67/fr/015.png'
im=Image.open(FR).convert('RGB').crop((0,456,720,936)); im.resize((900,600),Image.LANCZOS).save(f'{S}r67/ts/web/img/variant.jpg',quality=91)
def virus(d,x,y,r,c=RD):
    for k in range(14):
        a=k*math.tau/14; X,Y=x+math.cos(a)*r*1.35,y+math.sin(a)*r*1.35; d.line([x,y,X,Y],fill=c,width=max(4,r//12)); q=r//8; d.ellipse([X-q,Y-q,X+q,Y+q],fill=c)
    d.ellipse([x-r,y-r,x+r,y+r],fill=(150,50,60)); 
    for dx,dy,q in ((-.35,-.3,.2),(.3,.1,.26),(-.1,.45,.15),(.25,-.5,.13)): d.ellipse([x+dx*r-q*r,y+dy*r-q*r,x+dx*r+q*r,y+dy*r+q*r],fill=RD)
def fit(d,s,mw,z):
    while d.textlength(s,font=arch(z))>mw: z-=2
    return arch(z)
def alert(d,W,H):
    ct(d,W/2,24,'WHO KE 3 ALERT LEVEL',arch(54),'white')
    for i,(a,b,c) in enumerate([('VARIANT OF CONCERN','Sabse upar',MUT),('VARIANT OF INTEREST','Beech mein',MUT),('UNDER MONITORING','PJ.2.1 yahan hai',G)]):
        y=110+i*150; d.rounded_rectangle([40,y,W-40,y+132],24,fill=CARD if i<2 else (16,66,52)); d.text((75,y+22),a,font=fit(d,a,760,50),fill=c if i==2 else 'white'); d.text((75,y+84),b,font=inter(32),fill='white' if i==2 else MUT)
    ct(d,W/2,H-48,'WHO, 19 November 2026',inter(28),MUT)
card('r67','alert',900,625,alert)
def state(t,big,c,sub,vir=False):
    def fn(d,W,H):
        ct(d,W/2,30,t,fit(d,t,W-60,54),'white')
        if vir: virus(d,W/2,225,72); y=350
        else: y=190
        f=fit(d,big,W-90,120); ct(d,W/2,y,big,f,c)
        for i,l in enumerate(sub): ct(d,W/2,y+ (150 if not vir else 125)+i*48,l,inter(35),MUT)
    return fn
card('r67','saboot',900,600,state('ZYADA KHATARNAAK HAI?','SABOOT NAHI',G,['Abhi tak ka status. Data abhi kam hai.','Source: WHO'],True))
def vac(d,W,H):
    ct(d,W/2,30,'VACCINE KA KYA?',arch(54),'white')
    d.rounded_rectangle([170,190,560,280],16,fill=(200,225,245)); d.rectangle([300,190,560,280],fill=BL); d.rectangle([560,215,600,255],fill=MUT); d.line([600,235,740,235],fill='white',width=8); d.rectangle([110,222,170,248],fill=MUT); d.rectangle([92,180,112,290],fill=MUT)
    for k in range(5): d.line([330+k*45,190,330+k*45,222],fill='white',width=5)
    f=fit(d,'ABHI BHI BACHATI HAI',820,80); ct(d,W/2,340,'ABHI BHI BACHATI HAI',f,G); ct(d,W/2,445,'Gambhir bimaari aur maut se bachaav',inter(36),'white'); ct(d,W/2,500,'WHO, 23 December 2026',inter(30),MUT)
card('r67','vaccine',900,570,vac)
card('r67','india',900,560,state('INDIA · 11 DECEMBER TAK','CASE NAHI MILA',G,['Media reports mein koi confirmed case nahi.','Aage ka update sarkari source se dekho.']))
R0=[]
for r in csv.DictReader(open(S+'nifty/a/Nifty50-Trend-Predictor-HEAD/Nifty-50-Trend-Predictor/content/nifty.csv')):
    try: R0.append((DT.datetime.strptime(r['Date'],'%d %b %Y').date(),float(r['Close'])))
    except ValueError: pass
Y=[x for x in sorted(R0) if x[0].year==2020]; LO=min(Y,key=lambda x:x[1]); PK=max((x for x in Y if x[0]<LO[0]),key=lambda x:x[1]); RC=next(x for x in Y if x[0]>LO[0] and x[1]>PK[1]); print(PK,LO,LO[1]/PK[1]-1,RC,(RC[0]-LO[0]).days)
def chart(mode):
    def fn(d,W,H):
        ct(d,W/2,22,{'crash':'NIFTY 2020: GIRAWAT','full':'NIFTY 2020: WAPSI','sold':'BECHKAR BAHAR, TOH...'}[mode],arch(52),'white')
        x0,x1,y0,y1=60,W-50,140,520; X=lambda t:x0+(t-Y[0][0]).days/365*(x1-x0); V=lambda v:y1-(v-7000)/(14200-7000)*(y1-y0)
        d.line([x0,V(PK[1]),x1,V(PK[1])],fill=(70,78,96),width=3)
        a=[(X(t),V(v)) for t,v in Y if t<=LO[0]]; b=[(X(t),V(v)) for t,v in Y if t>=LO[0]]
        d.line(a,fill=RD,width=9,joint='curve')
        if mode!='crash': d.line(b,fill=G,width=9,joint='curve')
        dot=lambda p,c:d.ellipse([X(p[0])-13,V(p[1])-13,X(p[0])+13,V(p[1])+13],fill=c,outline='white',width=4)
        dot(PK,GOLD); dot(LO,RD); d.text((X(PK[0])-10,V(PK[1])-58),'12,362',font=arch(38),fill='white')
        if mode!='sold': d.text((X(LO[0])+28,V(LO[1])-22),'7,610',font=arch(38),fill='white')
        if mode=='crash': d.text((430,235),'-38%',font=arch(150),fill=RD); d.text((435,400),'14 Jan se 23 Mar 2020',font=inter(34),fill=MUT)
        if mode=='full': dot(RC,GOLD); s='9 NOV: NAYA RECORD'; d.text((X(RC[0])-d.textlength(s,font=arch(34))-26,V(RC[1])-52),s,font=arch(34),fill=GOLD)
        if mode=='sold': d.text((X(LO[0])+30,V(LO[1])-30),'YAHAN BECHA',font=arch(38),fill=RD); s='YE WAPSI CHOOK GAYI'; d.text((300,150),s,font=arch(38),fill=G)
        for m in (1,4,7,10): d.text((X(DT.date(2020,m,1)),y1+14),['JAN','APR','JUL','OCT'][m//3],font=inter(28),fill=MUT)
        ct(d,W/2,H-44,'Nifty 50 daily close',inter(26),MUT)
    return fn
for m in ('crash','full','sold'): card('r67',m,900,630,chart(m))
def fut(d,W,H):
    ct(d,W/2,26,'IS BAAR MARKET KYA KAREGA?',fit(d,'IS BAAR MARKET KYA KAREGA?',820,54),'white')
    P=[(70,400),(150,350),(220,375),(300,300),(380,330),(440,270)]; d.line(P,fill=BL,width=9,joint='curve')
    for e,c in ((150,G),(270,MUT),(400,RD)):
        for k in range(0,10,2): d.line([440+k*36,270+(e-270)*k/10,440+(k+1)*36,270+(e-270)*(k+1)/10],fill=c,width=7)
    d.ellipse([425,255,455,285],fill='white'); d.text((815,205),'?',font=arch(120),fill=GOLD); ct(d,W/2,480,'KOI NAHI JAANTA',arch(62),GOLD)
card('r67','future',900,570,fut)
card('r67','guarantee',900,520,state('2020 KA RECORD','GUARANTEE NAHI',RD,['Jo tab hua, wo dobara ho, zaroori nahi.']))
def claim(d,W,H):
    ct(d,W/2,30,'"YE SAB SAAZISH HAI"',arch(60),'white'); ct(d,W/2,115,'Viral reels ka daava',inter(36),MUT)
    d.rounded_rectangle([70,200,W-70,390],26,fill=(90,26,34)); ct(d,W/2,225,'CLAIM',arch(64),'white'); ct(d,W/2,305,'CONFIRM NAHI HUA',arch(58),RD); ct(d,W/2,435,'Forward karne se pehle source poocho',inter(34),'white')
card('r67','claim',900,520,claim)
card('r67','darrdata',900,570,two('FAISLA KISSE?',('KHABAR KA','DARR'),('APNA','DATA'),'Apna goal, time aur risk dekho',RD,G))
def doc(d,W,H):
    ct(d,W/2,30,'SYMPTOMS HAIN?',arch(60),'white'); x,y=W/2,250
    d.rounded_rectangle([x-95,y-95,x+95,y+95],34,fill=RD); d.rectangle([x-20,y-62,x+20,y+62],fill='white'); d.rectangle([x-62,y-20,x+62,y+20],fill='white')
    ct(d,x,385,'DOCTOR SE MILO',arch(72),G); ct(d,x,485,'Reel dekhkar ilaaj mat karo',inter(36),MUT)
card('r67','doctor',900,560,doc)
def news(d,W,H):
    virus(d,190,270,95); d.text((350,130),'NAYA VARIANT',font=arch(54),fill='white'); d.text((350,205),'PJ.2.1',font=arch(130),fill=RD); d.text((350,365),'"Perijove"',font=inter(48),fill='white'); ct(d,W/2,470,'30+ deshon mein mila',inter(36),MUT)
card('r67','news',900,550,news)
fs=sorted(__import__('glob').glob(f'{S}r67/ts/web/img/*.jpg')); print(len(fs)); W=Image.new('RGB',(5*420,((len(fs)+4)//5)*320),(60,60,60))
for i,f in enumerate(fs): im=Image.open(f); im.thumbnail((410,310)); W.paste(im,(i%5*420,i//5*320))
W.save(f'{S}r67/imgs.jpg')
