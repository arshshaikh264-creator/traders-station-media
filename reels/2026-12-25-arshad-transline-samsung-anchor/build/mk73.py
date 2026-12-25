import glob
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mk68.py').read(); exec(src[:src.index('def scout(')])
from PIL import Image,ImageDraw
_ct=ct
def ct(d,x,y,t,f,c,mw=820):
    s=f.size
    while d.textlength(t,font=f)>mw: s-=2; f=f.font_variant(size=s)
    _ct(d,x,y,t,f,c)
O=S+'r73/ts/web/img/'; L=S+'r73/ts/web/'
def paste(name,png,box):
    im=Image.open(O+name+'.jpg').convert('RGB'); k=im.width/900; g=Image.open(png).convert('RGB'); x,y,w,h=[int(v*k) for v in box]
    r=min(w/g.width,h/g.height); g=g.resize((int(g.width*r),int(g.height*r)),Image.LANCZOS); m=Image.new('L',g.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,g.width-1,g.height-1],int(18*k),fill=255)
    im.paste(g,(x+(w-g.width)//2,y+(h-g.height)//2),m); im.save(O+name+'.jpg',quality=95)
def recap(d,W,H):
    ct(d,450,25,'YE 2 IPO CHHOOT GAYE?',arch(70),W_)
    for x,p,c,a in((240,'+3.85%',GOLD,'₹13 se ₹13.50'),(660,'+30.7%',G,'₹127 se ₹166')):
        d.rounded_rectangle([x-195,130,x+195,520],22,fill=(24,30,42)); ct(d,x,315,p,arch(84),c,360); ct(d,x,415,a,inter(34),W_,360); ct(d,x,466,'Listing, 18 Dec 2026',inter(24),MUT,360)
card('r73','recap',900,560,recap); paste('recap',L+'l_oyo.png',(145,155,190,140)); paste('recap',L+'l_atom.png',(535,155,250,140))
def comp(d,W,H):
    d.rounded_rectangle([50,40,850,300],26,fill=(247,247,247))
    for i,(a,b) in enumerate((('CCTV','Surveillance'),('BIOMETRIC','Pehchaan system'),('SARKARI','Zyada customers'))):
        x=175+i*275; d.rounded_rectangle([x-125,335,x+125,515],22,fill=(24,30,42)); ct(d,x,365,a,arch(54),(GOLD,G,W_)[i],220); ct(d,x,445,b,inter(28),MUT,220)
card('r73','comp',900,560,comp); paste('comp',L+'l_tl.png',(110,55,680,230))
def phone(d,W,H):
    ct(d,620,45,'SAMSUNG FUNDS',arch(66),W_,500); ct(d,620,130,'YAANI INVESTMENT FUND',arch(40),G,500); d.line([400,215,840,215],fill=(50,60,78),width=3)
    ct(d,620,245,'PHONE COMPANY?',arch(60),W_,500); ct(d,620,330,'NAHI',arch(130),RD,500)
    ct(d,620,490,'Dono alag cheezein hain',inter(32),MUT,500)
card('r73','phone',900,560,phone); paste('phone',L+'l_phone.png',(35,60,320,440))
def dates(d,W,H):
    d.rounded_rectangle([60,50,440,510],26,fill=(245,245,245)); d.rounded_rectangle([60,50,440,150],26,fill=(214,48,58)); d.rectangle([60,110,440,150],fill=(214,48,58))
    ct(d,250,72,'DECEMBER 2026',arch(42),W_,350); ct(d,250,210,'28-30',arch(140),(20,24,34),350); ct(d,250,410,'IPO OPEN',arch(52),(214,48,58),350)
    for y,a,b,c in((60,'IPO SIZE','₹429 CRORE',W_),(215,'PRICE BAND','₹252-265',GOLD),(370,'LISTING (TENTATIVE)','4 JAN 2027',G)): d.text((490,y),a,font=inter(30),fill=MUT); d.text((490,y+42),b,font=arch(62),fill=c)
card('r73','dates',900,560,dates)
def nums(d,W,H):
    ct(d,450,20,'TRANSLINE KE NUMBERS',arch(60),GOLD)
    for i,(l,v) in enumerate((('FY24',35.5),('FY25',48.3),('FY26',70.3))):
        x=90+i*165; h=v*3.7; d.rounded_rectangle([x,440-h,x+125,440],12,fill=G); ct(d,x+62,440-h-52,f'₹{v:.0f} CR',arch(38),W_,160); ct(d,x+62,452,l,inter(30),MUT)
    x=650; d.line([70,440,850,440],fill=(80,90,108),width=3); d.rounded_rectangle([x,443,x+140,468],6,fill=RD); ct(d,x+70,310,'LOSS',arch(60),RD,220); ct(d,x+70,382,'₹2.27 CR',arch(42),W_,220); ct(d,x+70,476,'JUNE 2026 Q',inter(28),MUT,230)
    ct(d,450,522,'Net profit (PAT). Source: media reports',inter(24),MUT)
card('r73','nums',900,560,nums)
def cfo(d,W,H):
    ct(d,450,30,'OPERATING CASH FLOW',arch(72),W_)
    for i,(l,v) in enumerate((('FY24','-₹37.7 CR'),('FY25','-₹80.2 CR'),('FY26','-₹7.6 CR'))):
        x=170+i*280; d.rounded_rectangle([x-125,140,x+125,325],22,fill=(24,30,42)); ct(d,x,160,l,arch(52),MUT); ct(d,x,232,v,arch(56),RD,225)
    d.rounded_rectangle([45,350,855,480],22,fill=(24,30,42)); d.text((75,392),'JUNE 2026 QUARTER',font=arch(42),fill=W_); d.text((575,386),'+₹0.17 CR',font=arch(52),fill=G)
    ct(d,450,508,'Source: media reports',inter(26),MUT)
card('r73','cfo',900,560,cfo)
def save(d,W,H): d.polygon([(370,50),(530,50),(530,290),(450,225),(370,290)],fill=GOLD); ct(d,450,325,'SAVE KARO',arch(120),W_); ct(d,450,475,'IPO 28 se 30 December',inter(42),GOLD)
card('r73','save',900,560,save)
def sam1(d,W,H): ct(d,450,40,'SAMSUNG INDIA FUNDS',arch(76),W_); ct(d,450,150,'₹23 CRORE',arch(170),GOLD); ct(d,450,370,'IPO SE PEHLE',arch(80),G); ct(d,450,480,'Kis company mein?',inter(44),MUT)
card('r73','sam1',900,560,sam1)
def pakka(d,W,H): ct(d,450,50,'BADA NAAM',arch(120),W_); ct(d,450,205,'= PAKKA IPO?',arch(100),GOLD); ct(d,450,360,'NAHI',arch(160),RD)
card('r73','pakka',900,560,pakka)
def ruko(d,W,H): ct(d,450,50,'EK MINUTE',arch(130),W_); ct(d,450,215,'RUKO',arch(210),RD); ct(d,450,470,'Pehle poori baat suno',inter(42),GOLD)
card('r73','ruko',900,560,ruko)
def vs(d,W,H): ct(d,450,50,'BADA INVESTOR',arch(110),GOLD); ct(d,450,220,'YA',arch(70),MUT); ct(d,450,330,'NUMBERS?',arch(150),G)
card('r73','vs',900,560,vs)
fs=['comp','recap','phone','dates','nums','cfo','save','sam1','pakka','ruko','vs']+[sorted(glob.glob(O+n+'[0-9]*.jpg'))[k].split('/')[-1][:-4] for n in ('com','anc','sam','pri','mfs','ofs','fin') for k in (6,-1)]
W0=Image.new('RGB',(6*380,4*245),(60,60,60))
for i,n in enumerate(fs):
    im=Image.open(O+n+'.jpg').convert('RGB'); im.thumbnail((370,240)); W0.paste(im,(i%6*380,i//6*245))
W0.save(S+'r73/imgs.jpg')
