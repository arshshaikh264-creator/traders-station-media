# r61-r63 images: crops from the three references (no creator face, only confirmed numbers) + own cards
from PIL import Image, ImageDraw, ImageFont
S='/tmp/claude-0/s/192500004830/scratchpad/'; F=S+'tsa/web/fonts/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); RD=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BL=(96,165,250)
def crop(r,v,sec,box,name):
    im=Image.open(f'{S}ref5/fr_{v}/f_{int(sec*2)+1:03d}.png').convert('RGB').crop(box); k=900/max(im.size); im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS); im.save(f'{S}{r}/ts/web/img/{name}.jpg',quality=91)
A='DhS-IVcppwW'; B='DhS11G_P75G'; D='DhSo085PEeu'
for a in [('cal4',3,(50,200,670,830)),('boat',10,(72,165,648,390)),('pe',11,(72,408,648,506)),('qib',15,(74,455,646,760)),('krishna',17.5,(70,165,650,655)),('kclip',19,(74,168,646,322)),
          ('bags',28,(70,165,650,680)),('minapp',30,(60,350,660,1030)),('supreet',34.5,(70,165,650,790)),('spat',37.5,(60,300,660,950))]: crop('r61',A,a[1],a[2],a[0])
for a in [('page27',0,(0,0,720,590)),('chart',1,(0,0,720,590)),('ten',2.5,(0,60,720,1040)),('clip',51,(30,300,690,980)),('weekend',8.5,(0,80,720,1080)),('flag',10,(0,60,720,860)),('gandhi',11,(20,190,700,850)),
          ('xmas',12,(0,60,720,860)),('eid',40,(0,480,720,1060)),('holi',20.5,(0,90,720,890)),('goodfri',23,(20,190,700,1000)),('m9',27,(0,90,720,1000)),('trip',28.5,(0,90,720,900)),
          ('ambed',31.5,(0,200,720,1030)),('ramnav',33.5,(0,160,720,1030)),('mahavir',37,(0,60,720,900)),('only16',35,(0,60,720,1020)),('a6',39.5,(0,80,720,1010)),('june',45,(0,400,720,920)),('diwali',49,(0,60,720,1000)),('muhurat',50,(0,60,720,1060)),
          ('year',53,(40,300,690,1060)),('bse',55.5,(0,200,720,1040))]: crop('r62',B,a[1],a[2],a[0])
for a in [('note',.5,(0,0,720,590)),('atm',1,(0,0,720,590)),('flow',4,(120,420,720,980)),('bloom',6,(60,500,660,830)),('btclip',8,(30,90,700,985)),('hands',13.5,(0,20,720,585)),('daily',17.5,(0,60,720,960)),('few',19.5,(0,90,720,890)),
          ('comp',22,(0,100,720,900)),('tax',23,(0,300,720,1050)),('gst',24,(0,480,600,1050)),('box',26,(0,360,720,960)),('arrows',32.5,(0,60,720,1040)),('shops',35,(0,60,720,1000)),('truck',39,(30,360,720,830)),
          ('fdclip',45,(20,40,700,700)),('flats',52.5,(0,100,720,900)),('board6',52,(0,100,720,900))]: crop('r63',D,a[1],a[2],a[0])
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
card('r61','pat1',900,570,two('SAGAR DEFENCE · PROFIT',('FY25','₹31 CR'),('FY26','₹88 CR'),'Restated profit, lagbhag'))
card('r61','kpat',900,570,two('KRISHNA BUILDSPACE · PROFIT',('FY24','₹11 CR'),('FY26','₹25 CR'),'Consolidated profit, lagbhag'))
card('r61','grow',900,570,two('SUPREET · PROFIT GROWTH',('FY25','+103%'),('FY26','+12%'),'Pichhle saal ke mukable',G,RD))
def ocf(d,W,H):
    ct(d,W/2,26,'BUSINESS KA CASH FLOW',arch(54),'white'); ct(d,W/2,100,'April–September 2026',inter(38),MUT)
    d.line([90,220,W-90,220],fill=MUT,width=5); d.rounded_rectangle([W/2-110,222,W/2+110,430],14,fill=RD); ct(d,W/2,285,'−',arch(90),'white'); ct(d,W/2,455,'NEGATIVE',arch(76),RD)
card('r61','ocf',900,570,ocf)
def four(d,W,H):
    ct(d,W/2,22,'APPLY SE PEHLE 4 CHEEZEIN',arch(52),'white')
    for i,(n,t) in enumerate([('1','VALUATION (P/E)'),('2','CASH FLOW'),('3','MINIMUM PAISA'),('4','QIB DEMAND')]):
        y=105+i*125; d.rounded_rectangle([40,y,W-40,y+108],24,fill=CARD); d.text((80,y+17),n,font=arch(64),fill=GOLD); d.text((170,y+26),t,font=arch(50),fill='white')
card('r61','four',900,620,four)

def aap(d,W,H):
    ct(d,W/2,26,'AAP PAR ASAR',arch(60),'white')
    for i,(a,b,c) in enumerate([('LOAN / EMI','MEHNGA HO SAKTA HAI',RD),('NAYI FD','KUCH BANKS MEIN ZYADA BYAAJ',G)]):
        y=125+i*205; d.rounded_rectangle([40,y,W-40,y+185],28,fill=CARD); d.text((80,y+25),a,font=arch(58),fill=c); d.text((80,y+108),b,font=inter(40),fill='white')
card('r63','aap',900,560,aap)
def exp(d,W,H):
    ct(d,W/2,26,'EXPIRY + CHHUTTI',arch(60),'white')
    for i,(t,c,l) in enumerate([('EK DIN PEHLE',G,'NAYI EXPIRY'),('CHHUTTI',RD,'EXPIRY WALA DIN')]):
        x=50+i*440; d.rounded_rectangle([x,140,x+360,440],30,fill=CARD); ct(d,x+180,185,l,inter(34),MUT); z=60
        while d.textlength(t,font=arch(z))>330: z-=2
        ct(d,x+180,280,t,arch(z),c)
    ct(d,430+20,250,'←',inter(80),GOLD); ct(d,W/2,480,'Exchange ka circular dekho',inter(36),MUT)
card('r62','expiry',900,560,exp)
def ap3(d,W,H):
    ct(d,W/2,22,'APRIL 2027 · 3 CHHUTTIYAN',arch(54),'white')
    for i,(n,t,w) in enumerate([('14','AMBEDKAR JAYANTI','WED'),('15','RAM NAVAMI','THU'),('19','MAHAVIR JAYANTI','MON')]):
        y=110+i*160; d.rounded_rectangle([40,y,W-40,y+142],24,fill=CARD); d.text((75,y+22),n,font=arch(88),fill=GOLD); d.text((230,y+45),t,font=arch(46),fill='white'); d.text((W-60-d.textlength(w,font=inter(34))-10,y+52),w,font=inter(34),fill=MUT)
card('r62','apr3',960,610,ap3)
def ma3(d,W,H):
    ct(d,W/2,22,'MARCH 2027 · 3 CHHUTTIYAN',arch(54),'white')
    for i,(n,t,w) in enumerate([('10','RAMZAN EID','WED'),('22','HOLI','MON'),('26','GOOD FRIDAY','FRI')]):
        y=110+i*160; d.rounded_rectangle([40,y,W-40,y+142],24,fill=CARD); d.text((75,y+22),n,font=arch(88),fill=GOLD); d.text((230,y+45),t,font=arch(46),fill='white'); d.text((W-60-d.textlength(w,font=inter(34))-10,y+52),w,font=inter(34),fill=MUT)
card('r62','mar3',960,610,ma3)
import glob
for r in ('r61','r62','r63'):
    fs=sorted(glob.glob(f'{S}{r}/ts/web/img/*.jpg')); W=Image.new('RGB',(6*260,((len(fs)+5)//6)*250),(60,60,60)); d=ImageDraw.Draw(W)
    for i,f in enumerate(fs):
        im=Image.open(f); im.thumbnail((250,220)); x,y=i%6*260,i//6*250; W.paste(im,(x,y+24)); d.text((x+4,y+3),f.split('/')[-1][:-4],font=inter(18),fill='white')
    W.save(f'{S}{r}/imgs.jpg')
