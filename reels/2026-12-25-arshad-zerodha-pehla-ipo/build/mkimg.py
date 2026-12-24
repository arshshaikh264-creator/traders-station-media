# r64-r66 images: crops from the three references (no creator face, only confirmed numbers) + own cards
from PIL import Image, ImageDraw, ImageFont
S='/tmp/claude-0/s/192500004830/scratchpad/'; F=S+'tsa/web/fonts/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); RD=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BL=(96,165,250)
def crop(r,v,fr,box,name):
    im=Image.open(f'{S}ref6/fr_{v}/f_{fr:03d}.png').convert('RGB').crop(box); k=900/max(im.size); im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS); im.save(f'{S}{r}/ts/web/img/{name}.jpg',quality=91)
A='DhVqIMtP7Kr'; B='DhVXHQEP2ao'; D='DhVJqUFvPeV'
for n,f,x in [('sebi',1,(0,0,720,590)),('cert1',6,(40,180,680,1000)),('rules',10,(40,180,690,960)),('smeipo',17,(0,200,720,1060)),('forge',19,(0,150,720,1000)),('two2',27,(50,180,690,1000)),('cash2',32,(0,160,720,1060)),
 ('lots',37,(50,180,690,930)),('lotcut',41,(50,180,690,930)),('pr',48,(30,150,700,880)),('min2',52,(50,180,690,980)),('min1',54,(50,180,690,860)),('sold',62,(50,180,690,1000)),('rej',66,(0,150,720,1000)),('op3',68,(50,180,690,980)),
 ('screen',70,(0,150,720,1060)),('maker',72,(0,150,720,1060)),('mm3',80,(50,180,690,1040)),('mmrem',83,(40,180,700,760)),('swipe',86,(0,150,720,1060)),('nobuyer',88,(50,180,700,860)),('desk',90,(0,100,720,1000)),('lagu',94,(40,180,700,960))]: crop('r64',A,f,x,n)
for n,f,x in [('phone',1,(0,0,720,590)),('notes',5,(0,100,720,1000)),('onedin',9,(40,320,700,830)),('wedph',12,(0,200,720,1060)),('ts',19,(0,120,720,1040)),('y1995',21,(0,120,720,1000)),('cal5',47,(40,240,700,940)),('nse',91,(0,100,720,1040)),
 ('setl',100,(40,180,700,800)),('paytue',106,(40,180,700,950)),('rozana',120,(40,180,700,800)),('study',122,(40,260,700,760)),('ledger',111,(0,100,720,1040)),('jan27',136,(40,180,700,920)),('bridge',139,(0,100,720,1100)),('khareedo',103,(0,200,720,1060))]: crop('r65',B,f,x,n)
for n,f,x in [('ms',6,(0,150,720,1050)),('kotak',8,(0,150,720,1050)),('bade',9,(0,150,720,1050)),('ipoq',12,(50,180,690,1060)),('acko',24,(0,30,720,1050)),('draft',27,(40,180,700,980)),('lead',33,(30,130,700,880)),('hire',43,(40,180,700,1030)),
 ('print',47,(0,120,720,1100)),('price',51,(40,180,700,880)),('april',55,(40,180,700,1040)),('pen',57,(0,120,720,1050)),('licence',61,(40,180,700,1000)),('fo',72,(0,100,720,1050)),('brok',78,(40,180,700,1050)),('bse',85,(0,100,720,1100)),
 ('newsh',94,(40,180,700,920)),('amazon',95,(0,250,720,1050)),('sell',98,(40,180,700,1000)),('ackol',101,(0,150,720,1050)),('loss',109,(40,130,700,900)),('ys',114,(40,180,700,980)),('nahi',118,(40,180,700,1040)),('swipe',20,(0,150,720,1050))]: crop('r66',D,f,x,n)
def card(r,name,W,H,fn):
    im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im); fn(d,W,H); im.save(f'{S}{r}/ts/web/img/{name}.jpg',quality=92)
def ct(d,x,y,s,f,c): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=c)
def two(title,a,b,note,ca=MUT,cb=G,sz=112):
    def fn(d,W,H):
        ct(d,W/2,26,title,arch(54),'white')
        for i,((l,v),c) in enumerate(zip((a,b),(ca,cb))):
            x=50+i*(W//2-10); w=W//2-90; d.rounded_rectangle([x,130,x+w,460],30,fill=CARD); ct(d,x+w/2,165,l,inter(42),MUT)
            z=sz
            while d.textlength(v,font=arch(z))>w-30: z-=4
            ct(d,x+w/2,260+(112-z)/2,v,arch(z),c)
        ct(d,W/2,330,'→',arch(70),GOLD) if False else None
        ct(d,W/2,495,note,inter(34),MUT)
    return fn

def rows(title,R,note='',h1='PEHLE',h2='AB'):
    def fn(d,W,H):
        ct(d,W/2,22,title,arch(52),'white'); d.text((400,100),h1,font=inter(32),fill=MUT); d.text((660,100),h2,font=inter(32),fill=GOLD)
        for i,(a,b,c) in enumerate(R):
            y=145+i*118; d.rounded_rectangle([30,y,W-30,y+104],22,fill=CARD); d.text((58,y+34),a,font=inter(33),fill='white')
            for x,t,col,mw in ((400,b,MUT,240),(660,c,G,195)):
                z=44
                while d.textlength(t,font=arch(z))>mw: z-=1
                d.text((x,y+52-z*.6),t,font=arch(z),fill=col)
        if note: ct(d,W/2,H-50,note,inter(28),MUT)
    return fn
card('r64','table',900,680,rows('SME IPO: KYA BADLEGA',[('Minimum apply','> ₹2 LAKH','₹1 LAKH'),('Bechna','POORA LOT','1 SHARE'),('Operating profit','₹1 CR','₹3 CR AVG'),('Market maker','3 SAAL','HAT RAHA')],'SEBI board, 22 Dec 2026 · abhi lagu nahi'))
card('r64','minvs',900,570,two('MINIMUM APPLICATION',('AB TAK','> ₹2 LAKH'),('NAYA RULE','₹1 LAKH'),'Abhi lagu nahi hua'))
def mmk(d,W,H):
    ct(d,W/2,26,'MARKET MAKER KYA KARTA HAI?',arch(50),'white')
    for i,(t,c,l) in enumerate([('BUY',G,'Khareedne ka order'),('SELL',RD,'Bechne ka order')]):
        x=50+i*420; d.rounded_rectangle([x,130,x+380,430],30,fill=CARD); ct(d,x+190,180,t,arch(110),c); ct(d,x+190,345,l,inter(34),'white')
    ct(d,W/2,480,'Dono taraf order, taaki trading chalti rahe',inter(34),MUT)
card('r64','mmk',900,560,mmk)
# ---- r65: computed from NSE's daily Nifty 50 closes, 3 Nov 1995 - 11 Oct 2024 (price index, no dividends/costs)
import csv,datetime as DT
R0=[]
for r in csv.DictReader(open(S+'nifty/a/Nifty50-Trend-Predictor-HEAD/Nifty-50-Trend-Predictor/content/nifty.csv')):
    try: R0.append((DT.datetime.strptime(r['Date'],'%d %b %Y').date(),float(r['Close'])))
    except ValueError: pass
R0=sorted(R0); s0=DT.date(1995,11,3); w=o=a_=1.0; SR=[]
X={i:[1.0,1.0] for i in range(5)}
for p,q in zip(R0,R0[1:]):
    if q[0]<=s0 and q[0]!=s0: continue
    k=q[1]/p[1]; wd=q[0].weekday()
    a_*=k
    if wd==2: w*=k
    else: o*=k
    if wd<5: X[wd][0 if q[0]<DT.date(2001,7,2) else 1]*=k
    SR.append((q[0],w,o,a_))
print('final',w,o,a_,X)
def lines(d,W,H):
    ct(d,W/2,22,'₹1 LAKH, NOV 1995 SE OCT 2024',arch(48),'white')
    x0,x1,y0,y1=50,W-240,120,560; T0,T1=SR[0][0],SR[-1][0]; mx=26
    for v in (0,10,20): y=y1-v/mx*(y1-y0); d.line([x0,y,x1,y],fill=(48,54,68),width=2)
    for j,c,lab,val in ((2,G,'Wednesday','₹%.0f LAKH'%SR[-1][1]),(1+1-0,G,None,None),(0,None,None,None)):
        pass
    for j,c in ((1,G),(2,RD)):
        pts=[(x0+(t[0]-T0).days/(T1-T0).days*(x1-x0),y1-t[j]/mx*(y1-y0)) for t in SR[::6]+[SR[-1]]]; d.line(pts,fill=c,width=7,joint='curve')
        y=pts[-1][1]; d.text((x1+14,y-44 if j==1 else y-78),'Wednesday' if j==1 else 'Baaki din',font=inter(32),fill=c); d.text((x1+14,y-6 if j==1 else y-40),('₹%.0f LAKH'%t_ if j==1 else '₹%.1f LAKH'%t_) if (t_:=SR[-1][j]) else '',font=arch(42),fill='white')
    d.text((x0,y1+10),'1995',font=inter(28),fill=MUT); d.text((x1-60,y1+10),'2024',font=inter(28),fill=MUT); ct(d,W/2,H-42,'Nifty 50 price index · dividend aur kharcha shaamil nahi',inter(26),MUT)
card('r65','lines',900,650,lines)
def bars(title,V,hi,note):
    def fn(d,W,H):
        ct(d,W/2,22,title,arch(50),'white'); mx=max(max(V),1); mn=min(min(V),0); y0,y1=150,470; sc=(y1-y0)/(mx-mn); yz=y1+mn*sc
        for i,(n,v) in enumerate(zip(['MON','TUE','WED','THU','FRI'],V)):
            x=60+i*160; c=G if i==hi else (96,110,135); top,bot=sorted((yz-v*sc,yz)); d.rounded_rectangle([x,top,x+125,max(bot,top+5)],8,fill=c)
            s_=f'{v:+.0f}%'; ct(d,x+62,(top-50) if v>=0 else (bot+6),s_,arch(42),'white'); ct(d,x+62,540,n,inter(32),c if i==hi else MUT)
        d.line([45,yz,W-45,yz],fill=MUT,width=3); ct(d,W/2,H-46,note,inter(28),MUT)
    return fn
pr=[(X[i][0]-1)*100 for i in range(5)]; po=[(X[i][1]-1)*100 for i in range(5)]
card('r65','before',900,650,bars('NOV 1995 SE JULY 2001',pr,2,'Nifty 50 · har din ka kul return'))
card('r65','after',900,650,bars('JULY 2001 SE OCT 2024',po,4,'Nifty 50 · har din ka kul return'))
def lk(d,W,H):
    ct(d,W/2,22,'₹1 LAKH KA HISAAB',arch(56),'white')
    for i,(a,b,c) in enumerate([('Poora Nifty','~₹25 LAKH','white'),('Sirf Wednesday','~₹18 LAKH',G),('Baaki saare din','~₹1.4 LAKH',RD)]):
        y=115+i*145; d.rounded_rectangle([40,y,W-40,y+128],24,fill=CARD); d.text((75,y+42),a,font=inter(40),fill='white'); f=arch(66); d.text((W-75-d.textlength(b,font=f),y+28),b,font=f,fill=c)
    ct(d,W/2,H-46,'Nov 1995 se Oct 2024 · price index',inter(28),MUT)
card('r65','lakh',900,610,lk)
# ---- r66
def team(d,W,H):
    ct(d,W/2,22,'ACKO IPO: 4 LEAD MANAGER',arch(52),'white')
    for i,t in enumerate(['ICICI SECURITIES','MORGAN STANLEY','KOTAK MAHINDRA CAPITAL','ZERODHA CORPORATE ADVISORS']):
        y=105+i*118; d.rounded_rectangle([40,y,W-40,y+102],22,fill=CARD); d.text((75,y+22),str(i+1),font=arch(56),fill=GOLD); d.text((150,y+32),t,font=arch(38),fill=G if i==3 else 'white')
card('r66','team',900,600,team)
card('r66','num',900,570,two('ACKO · FY26',('TOTAL INCOME','₹2,953 CR'),('NET LOSS','₹226 CR'),'DRHP ke hisaab se, lagbhag',G,RD))
card('r66','brk',900,570,two('ZERODHA · BROKING KAMAI',('FY25','₹3,066 CR'),('FY26','₹2,738 CR'),'Lagbhag 10% kam',G,RD))
def nvn(d,W,H):
    ct(d,W/2,26,'IPO MEIN KYA DEKHEIN?',arch(56),'white')
    for i,(t,s_,c) in enumerate([('BADA NAAM','Kaun laa raha hai',MUT),('NUMBER','Kamai, nuksaan, daam',G)]):
        x=50+i*420; d.rounded_rectangle([x,140,x+380,430],30,fill=CARD); z=60
        while d.textlength(t,font=arch(z))>340: z-=2
        ct(d,x+190,215,t,arch(z),c); ct(d,x+190,325,s_,inter(33),'white')
    ct(d,W/2,480,'Ye salah nahi hai. DRHP / RHP padho',inter(34),MUT)
card('r66','nvn',900,560,nvn)
import glob
for r in ('r64','r65','r66'):
    fs=sorted(glob.glob(f'{S}{r}/ts/web/img/*.jpg')); W=Image.new('RGB',(7*260,((len(fs)+6)//7)*270),(60,60,60)); d=ImageDraw.Draw(W)
    for i,f in enumerate(fs):
        im=Image.open(f); im.thumbnail((250,240)); x,y=i%7*260,i//7*270; W.paste(im,(x,y+24)); d.text((x+4,y+3),f.split('/')[-1][:-4],font=inter(18),fill='white')
    W.save(f'{S}{r}/imgs.jpg')
