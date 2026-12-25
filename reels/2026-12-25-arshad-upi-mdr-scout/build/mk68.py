# r68 cards: own drawings (no faces), one news-headline crop from the reference
import subprocess
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mkimg.py').read()
exec(src[:src.index('def crop(')]); exec(src[src.index('def card('):src.index('def rows(')])
PU=(145,90,250); W_='white'
def fit(d,s,mw,z):
    while d.textlength(s,font=arch(z))>mw: z-=2
    return arch(z)
def phone(d,x,y,w,h,c=(8,10,14)): d.rounded_rectangle([x,y,x+w,y+h],34,fill=(70,78,96)); d.rounded_rectangle([x+8,y+8,x+w-8,y+h-8],28,fill=c)
def pad(d,x,y,k,c=PU):
    d.rounded_rectangle([x-130*k,y-60*k,x+130*k,y+60*k],int(58*k),fill=c); d.ellipse([x-150*k,y-20*k,x-60*k,y+100*k],fill=c); d.ellipse([x+60*k,y-20*k,x+150*k,y+100*k],fill=c)
    d.rectangle([x-90*k,y-12*k,x-34*k,y+8*k],fill=W_); d.rectangle([x-72*k,y-30*k,x-52*k,y+26*k],fill=W_)
    for dx,dy,q in ((62,-24,RD),(62,20,G),(40,-2,GOLD),(84,-2,BL)): d.ellipse([x+(dx-9)*k,y+(dy-9)*k,x+(dx+9)*k,y+(dy+9)*k],fill=q)
def scout(d,W,H):
    d.rounded_rectangle([40,36,220,106],18,fill=(220,38,38)); d.ellipse([62,60,84,82],fill=W_); d.text((98,46),'LIVE',font=arch(46),fill=W_)
    d.text((250,46),'SCOUT KA LIVE',font=arch(50),fill=W_)
    pad(d,200,290,1.0); d.text((395,175),'1M+',font=arch(190),fill=GOLD); d.text((402,390),'viewers, media reports',font=inter(36),fill=MUT)
    for i,(x,y,r) in enumerate(((740,515,20),(800,490,26),(850,525,17),(690,535,14))): 
        c=RD if i%2 else (244,114,182); d.ellipse([x-r,y-r,x,y],fill=c); d.ellipse([x,y-r,x+r,y],fill=c); d.polygon([(x-r,y-r*.42),(x+r,y-r*.42),(x,y+r)],fill=c)
    d.text((44,500),'Instagram Live · 23 Dec 2026',font=inter(32),fill=MUT)
card('r68','scout',900,570,scout)
def breaking(d,W,H):
    d.rectangle([0,0,W,120],fill=(200,30,36)); ct(d,W/2,24,'BREAKING NEWS',arch(66),W_)
    ct(d,W/2,165,'UPI PAR',arch(80),W_); ct(d,W/2,260,'MDR CHARGE',arch(112),GOLD); ct(d,W/2,400,'LAGEGA YA NAHI?',arch(66),W_); ct(d,W/2,500,'22 December · Rajya Sabha',inter(34),MUT)
card('r68','breaking',900,570,breaking)
def sab(d,W,H):   # parliament-style building
    d.pieslice([330,120,570,330],180,360,fill=(214,196,160)); d.rectangle([444,80,456,124],fill=MUT); d.polygon([(456,80),(510,95),(456,110)],fill=GOLD)
    d.rectangle([150,222,750,252],fill=(232,216,184)); d.rectangle([170,252,730,372],fill=(190,172,136))
    for k in range(11): d.rectangle([188+k*50,258,210+k*50,372],fill=(240,226,198))
    d.rectangle([130,372,770,400],fill=(232,216,184)); ct(d,W/2,424,'ABHI HOLD PAR',arch(84),GOLD); ct(d,W/2,528,'Rajya Sabha mein likhit jawab',inter(34),MUT)
card('r68','sansad',900,590,sab)
def nodate(d,W,H):
    d.rounded_rectangle([290,40,610,340],28,fill=W_); d.rounded_rectangle([290,40,610,120],28,fill=RD); d.rectangle([290,90,610,120],fill=RD); ct(d,450,50,'NAYI DATE',arch(44),W_); ct(d,450,140,'?',arch(170),(20,24,32))
    ct(d,W/2,375,'KOI DATE NAHI',arch(88),RD); ct(d,W/2,485,'Sarkar ka jawab, 22 December 2026',inter(34),MUT)
card('r68','nodate',900,560,nodate)
def mdr(d,W,H):
    ct(d,W/2,24,'MDR = DUKAANDAAR KI FEES',fit(d,'MDR = DUKAANDAAR KI FEES',840,56),W_)
    for x,t,c in ((160,'AAP',BL),(450,'BANK / APP',PU),(740,'DUKAAN',G)):
        d.rounded_rectangle([x-125,150,x+125,340],28,fill=CARD); ct(d,x,360,t,arch(38),c)
    d.ellipse([130,175,190,235],fill=BL); d.pieslice([95,240,225,390],180,360,fill=BL)
    phone(d,405,162,90,168); ct(d,450,220,'UPI',arch(32),W_)
    d.rectangle([665,215,815,325],fill=(40,140,100)); d.rectangle([655,175,825,215],fill=G); d.rectangle([720,250,760,325],fill=(16,20,28))
    for x in (290,580): d.line([x,245,x+22,245],fill=GOLD,width=10); d.polygon([(x+18,225),(x+46,245),(x+18,265)],fill=GOLD)
    d.rounded_rectangle([200,435,700,515],24,fill=(90,26,34)); ct(d,450,447,'Payment lene ki fees',inter(42),W_)
card('r68','mdr',900,560,mdr)
def rate(d,W,H):
    ct(d,W/2,24,'PLAN MEIN KYA THA?',arch(56),W_); ct(d,W/2,105,'0.4%',arch(210),GOLD); ct(d,W/2,350,'₹2,000 SE UPAR',arch(64),W_); ct(d,W/2,435,'Merchant payment par',inter(38),MUT); ct(d,W/2,490,'Zyada se zyada ₹300 per payment',inter(38),G)
card('r68','rate',900,570,rate)
card('r68','example',900,560,two('EXAMPLE',('PAYMENT','₹10,000'),('DUKAAN KI FEES','₹40'),'0.4% ke hisaab se',W_,RD))
def p2p(d,W,H):
    ct(d,W/2,24,'DOST / FAMILY KO',arch(60),W_)
    for x,c in ((210,BL),(690,G)): d.ellipse([x-50,130,x+50,230],fill=c); d.pieslice([x-100,240,x+100,440],180,360,fill=c)
    d.rounded_rectangle([345,190,555,285],24,fill=GOLD); ct(d,450,205,'₹ UPI',arch(58),(16,20,28)); d.polygon([(560,215),(600,238),(560,261)],fill=GOLD)
    ct(d,W/2,375,'FREE',arch(100),G); ct(d,W/2,495,'Plan mein bhi koi charge nahi tha',inter(36),MUT)
card('r68','p2p',900,560,p2p)
card('r68','whopays',900,560,two('FEES KAUN DETA?',('DUKAANDAAR','HAAN'),('CUSTOMER','NAHI'),'Plan ke hisaab se',RD,G))
def tag(d,W,H):
    ct(d,W/2,24,'LOGON KA SAWAAL',arch(58),W_); d.polygon([(200,130),(640,130),(740,255),(640,380),(200,380)],fill=GOLD); d.ellipse([655,235,695,275],fill=BG)
    d.text((235,160),'SAAMAAN KA',font=arch(46),fill=BG); d.text((235,215),'DAAM?',font=arch(112),fill=BG); ct(d,W/2,415,'KYA KHARCHA JUDEGA?',arch(58),W_); ct(d,W/2,500,'Ye logon ka sawaal hai, faisla nahi',inter(34),MUT)
card('r68','daam',900,560,tag)
def zero(d,W,H):
    ct(d,W/2,24,'ABHI UPI PAR NAYA CHARGE',fit(d,'ABHI UPI PAR NAYA CHARGE',840,56),W_); ct(d,W/2,120,'₹0',arch(270),G); ct(d,W/2,440,'KOI NAYA CHARGE NAHI',arch(58),W_)
card('r68','zero',900,540,zero)
def hold(d,W,H):
    for x,t,c,s in ((240,'CANCEL',MUT,'Nahi hua'),(660,'HOLD',GOLD,'Ye hua hai')):
        d.rounded_rectangle([x-185,50,x+185,390],30,fill=CARD); ct(d,x,275,t,arch(70),c); ct(d,x,400,s,inter(40),c)
    d.ellipse([155,85,325,255],outline=MUT,width=16); d.line([195,125,285,215],fill=MUT,width=16); d.line([285,125,195,215],fill=MUT,width=16)
    d.ellipse([575,85,745,255],outline=GOLD,width=16); d.rectangle([628,130,648,210],fill=GOLD); d.rectangle([672,130,692,210],fill=GOLD); ct(d,W/2,475,'Plan taala gaya hai',inter(36),W_)
card('r68','hold',900,550,hold)
card('r68','poll',900,560,two('UPI HAMESHA FREE?',('COMMENT','HAAN'),('COMMENT','NAHI'),'Aap kya sochte ho?',G,RD))
card('r68','versus',900,560,two('KAUNSI KHABAR?',('SCOUT LIVE','1M+'),('UPI CHARGE','HOLD?'),'Aapki jeb se kaunsi judi hai?',PU,GOLD))
subprocess.run(['ffmpeg','-y','-v','error','-ss','23','-i',S+'refs/DhVVRlWo-SA.mp4','-frames:v','1',S+'ref_DhVV/h.png'],check=True)
Image.open(S+'ref_DhVV/h.png').convert('RGB').crop((74,72,646,392)).resize((900,503),Image.LANCZOS).save(S+'r68/ts/web/img/head.jpg',quality=92)
import glob
fs=sorted(glob.glob(S+'r68/ts/web/img/*.jpg')); Wd=Image.new('RGB',(5*420,((len(fs)+4)//5)*280),(60,60,60))
for i,f in enumerate(fs): im=Image.open(f); im.thumbnail((410,270)); Wd.paste(im,(i%5*420,i//5*280))
Wd.save(S+'r68/imgs.jpg')
