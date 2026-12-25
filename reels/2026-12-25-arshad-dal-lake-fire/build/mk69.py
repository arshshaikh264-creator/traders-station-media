# r69 cards: fire clips, photos and headlines cropped from the reference (no creator face) + own cards
import subprocess,glob
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mk68.py').read(); exec(src[:src.index('def scout(')])
R=S+'refs/DhXUy0dSLQB.mp4'; O=S+'r69/ts/web/img/'
def ff(*a): subprocess.run(['ffmpeg','-y','-v','error',*a],check=True)
for pre,t,n,c in (('fa',.1,75,'1080:725:0:0'),('fb',7.6,38,'1080:745:0:15'),('fc',14.15,54,'980:700:48:600'),('fd',25.1,34,'1080:595:0:662'),('fe',43.15,37,'1080:595:0:662')):
    ff('-ss',str(t),'-i',R,'-vf',f'fps=15,crop={c},scale=900:-2:flags=lanczos','-frames:v',str(n),'-start_number','0','-q:v','3',O+pre+'%02d.jpg')
for f in glob.glob(O+'fa*.jpg'):   # our own banner on the hook clip
    im=Image.open(f).convert('RGB'); d=ImageDraw.Draw(im); W,H=im.size; d.rectangle([0,H-150,W,H],fill=(200,30,36)); ct(d,W/2,H-143,'BREAKING NEWS',arch(66),W_); ct(d,W/2,H-62,'Dal Lake, Srinagar · 25 December 2026',inter(36),W_); im.save(f,quality=90)
for n,t,b in (('hl',9.2,(62,772,1016,1086)),('nie',12.4,(73,713,1004,1203)),('truck',13.6,(40,600,1036,1300)),('men',21,(0,552,1080,1366)),('boat',29,(62,440,1016,1140))):
    ff('-ss',str(t),'-i',R,'-frames:v','1',S+'ref_DhXU/x.png'); im=Image.open(S+'ref_DhXU/x.png').convert('RGB').crop(b); k=1000/im.width; im.resize((1000,round(im.height*k)),Image.LANCZOS).save(O+n+'.jpg',quality=93)
card('r69','count',900,560,two('ALAG REPORTS',('HOUSEBOAT','7'),('HUTS','8–15'),'Ginti badal sakti hai',RD,GOLD))
def safe(d,W,H):
    d.ellipse([360,60,540,240],fill=G); d.line([400,152,440,192],fill=W_,width=22); d.line([440,192,505,110],fill=W_,width=22)
    ct(d,W/2,270,'SABHI TOURIST',arch(76),W_); ct(d,W/2,365,'SURAKSHIT',arch(104),G); ct(d,W/2,495,'Adhikariyon ke mutabik',inter(36),MUT)
card('r69','safe',900,560,safe)
def cause(d,W,H): ct(d,W/2,24,'AAG KAISE LAGI?',arch(64),W_); ct(d,W/2,110,'?',arch(260),GOLD); ct(d,W/2,410,'ABHI SAAF NAHI',arch(78),RD); ct(d,W/2,505,'Jaanch baaki hai',inter(36),MUT)
def cr(d,W,H): ct(d,W/2,24,'EK HOUSEBOAT KA NUKSAAN',fit(d,'EK HOUSEBOAT KA NUKSAAN',840,60),W_); ct(d,W/2,130,'₹2.5 CRORE',arch(150),RD); ct(d,W/2,330,'LAGBHAG',arch(56),MUT); ct(d,W/2,420,'2022 ki aag ka andaaza, malikon ke',inter(36),MUT); ct(d,W/2,470,'pravakta ke mutabik. Is baar ka nahi.',inter(36),MUT)
card('r69','crore',900,560,cr)
def ins(d,W,H): d.polygon([(450,45),(570,90),(560,215),(450,290),(340,215),(330,90)],fill=BL); ct(d,450,88,'?',arch(150),W_); ct(d,W/2,320,'FIRE INSURANCE THA?',arch(66),W_); ct(d,W/2,410,'ABHI PATA NAHI',arch(76),GOLD); ct(d,W/2,505,'Houseboat malikon ke liye',inter(34),MUT)
card('r69','ins',900,560,ins)
def ghat(d,W,H): d.ellipse([360,40,540,220],fill=RD); d.polygon([(372,170),(528,170),(450,300)],fill=RD); d.ellipse([410,90,490,170],fill=BG); ct(d,W/2,315,'GHAT NO. 10',arch(120),W_); ct(d,W/2,460,'Dal Lake, Srinagar',inter(44),GOLD)
card('r69','ghat',900,560,ghat)
def call(d,W,H):
    phone(d,330,30,240,360); d.ellipse([385,90,515,220],fill=G); d.arc([415,120,485,190],20,160,fill=W_,width=16); ct(d,450,270,'HOST',arch(56),W_)
    ct(d,W/2,410,'CALL KARO',arch(84),G); ct(d,W/2,505,'Booking confirm karo',inter(38),MUT)
card('r69','call',900,560,call)
def home(d,W,H):
    for x,t in ((240,'GHAR'),(660,'DUKAAN')): d.rounded_rectangle([x-185,40,x+185,360],30,fill=CARD); ct(d,x,275,t,arch(64),W_)
    d.polygon([(130,170),(240,75),(350,170)],fill=BL); d.rectangle([155,170,325,265],fill=BL); d.rectangle([220,205,260,265],fill=BG)
    d.rectangle([570,150,750,265],fill=GOLD); d.rectangle([555,90,765,150],fill=RD); d.rectangle([640,190,680,265],fill=BG)
    ct(d,W/2,385,'INSURANCE MEIN AAG COVER?',fit(d,'INSURANCE MEIN AAG COVER?',840,64),W_); ct(d,W/2,480,'Policy ke kaagaz mein dekho',inter(38),MUT)
card('r69','home',900,560,home)
card('r69','cause',900,560,cause)
card('r69','poll',900,560,two('KASHMIR JAA RAHE HO?',('COMMENT','HAAN'),('COMMENT','NAHI'),'Aapka plan kya hai?',G,RD))
card('r69','vs',900,560,two('AAP KYA KAROGE?',('TRIP','CANCEL'),('BOOKING','CONFIRM'),'Pehle khabar samjho',RD,G))
fs=[O+n+'.jpg' for n in 'fa00 fa70 fb20 fc00 fc50 fd10 fe10 hl nie truck men boat count safe cause crore ins ghat call home poll vs'.split()]
Wd=Image.new('RGB',(6*420,4*290),(60,60,60))
for i,f in enumerate(fs): im=Image.open(f); im.thumbnail((410,280)); Wd.paste(im,(i%6*420,i//6*290))
Wd.save(S+'r69/imgs.jpg')
