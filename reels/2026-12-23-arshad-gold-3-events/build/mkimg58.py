# reel 58 images: crops from the reference DhSJcZLNh_2 (no creator face; MCX/flags/news screenshot/maps) + own PIL cards (verified numbers)
from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r58/ts/web/img/'
FR='/tmp/claude-0/s/192500004830/scratchpad/ref_DhSJ/fr/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BLUE=(96,165,250)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def cat(d,s,x,y,f,fill): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=fill)
def crop(src,box,name,up=1.25):
    im=Image.open(FR+src).convert('RGB').crop(box); im=im.resize((int(im.width*up),int(im.height*up)),Image.LANCZOS)
    s=900/max(im.size)
    if s<1: im=im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
    im.save(O+name+'.jpg',quality=90)
crop('f_4.png',(53,293,712,1000),'mcx')          # MCX gold Feb 2027 contract daily chart (ref ~4 s)
crop('f_11.png',(53,213,693,800),'jan13')        # US map + 13 January calendar (ref ~11 s)
crop('f_28.png',(60,220,660,705),'fednews')      # news screenshot: Wall Street betting on Jan Fed hike, 85% CME FedWatch (ref ~28 s)
crop('f_35.png',(40,190,710,780),'bondgold')     # US bond 5%+ vs gold seesaw (ref ~35 s)
crop('f_42.png',(53,220,667,990),'war')          # WAR: US vs Iran flags (ref ~42 s)
crop('f_45.png',(0,330,720,800),'ships')         # tanker attacks map, Strait of Hormuz (ref ~45 s), header with unverified count cropped out
crop('f_57.png',(60,195,660,990),'chain')        # how war hits gold: war > oil > inflation > rates > gold (ref ~57 s)
# own: CPI card
W,H=860,620; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,24,'US INFLATION (CPI)',arch(58),'white',W)
for i,(lab,v,col) in enumerate([('NOV 2026','3.7%',R),('FED KA TARGET','2%',G)]):
    y=120+i*230; d.rounded_rectangle([40,y,W-40,y+200],28,fill=CARD)
    d.text((80,y+75),lab,font=inter(38),fill=MUT); d.text((W-80-d.textlength(v,font=arch(130)),y+30),v,font=arch(130),fill=col)
ctext(d,580,'Source: US BLS',inter(28),MUT,W)
im.save(O+'cpi.jpg',quality=92)
# own: FED calendar 27 JAN
W,H=760,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([180,60,580,500],36,fill=(245,245,240)); d.rounded_rectangle([180,60,580,170],36,fill=BLUE); d.rectangle([180,130,580,170],fill=BLUE)
cat(d,'JANUARY',380,92,arch(44),'white'); cat(d,'27',380,195,arch(220),(20,20,24))
for x in (260,500): d.rounded_rectangle([x-14,30,x+14,95],10,fill=(200,200,205))
ctext(d,540,'US FED · RATE FAISLA',arch(50),GOLD,W)
im.save(O+'fed27.jpg',quality=92)
# own: rate now
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,30,'9 DEC 2026: FED NE RATE BADHAYA',inter(40),MUT,W); ctext(d,110,'4.00–4.25%',arch(150),'white',W)
d.rounded_rectangle([60,330,800,450],30,fill=(60,22,26)); ctext(d,350,'JANUARY: 80%+ CHANCE',arch(58),R,W)
ctext(d,480,'Hike ka chance · CME FedWatch',inter(32),MUT,W)
im.save(O+'rate.jpg',quality=92)
# own: crude
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,24,'BRENT CRUDE · $ / BARREL',arch(52),'white',W)
for i,(lab,v,col) in enumerate([('14 DEC','$84.8',MUT),('21 DEC','~$90',R)]):
    x=60+i*400; d.rounded_rectangle([x,130,x+340,470],30,fill=CARD)
    cat(d,lab,x+170,170,inter(44),MUT); cat(d,v,x+170,260,arch(110),col)
cat(d,'→',430,250,arch(90),GOLD)
ctext(d,520,'Tanker attacks ke baad tezi',inter(34),MUT,W)
im.save(O+'crude.jpg',quality=92)
# own: UBS forecast
W,H=880,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,20,'END-2027 GOLD FORECAST',arch(56),'white',W)
for i,(lab,v,col) in enumerate([('UBS','$5,000',GOLD),('GOLDMAN','$4,650',GOLD)]):
    y=110+i*200; d.rounded_rectangle([40,y,W-40,y+175],28,fill=CARD)
    d.text((80,y+60),lab,font=arch(50),fill='white'); d.text((W-70-d.textlength(v,font=arch(96)),y+36),v,font=arch(96),fill=col)
ctext(d,515,'per ounce · bank ka forecast',inter(36),MUT,W); ctext(d,565,'GUARANTEE NAHI',arch(50),R,W)
im.save(O+'ubs.jpg',quality=92)
# own: comment card
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,30,'JANUARY MEIN GOLD?',arch(70),'white',W)
for i,(t,col,ar) in enumerate([('UPAR',G,'↑'),('NEECHE',R,'↓')]):
    x=70+i*380; d.rounded_rectangle([x,150,x+340,420],30,fill=CARD); cat(d,ar,x+170,160,arch(130),col); cat(d,t,x+170,330,arch(64),col)
ctext(d,465,'Comment mein batao 👇'.replace(' 👇',''),inter(44),GOLD,W)
im.save(O+'vote.jpg',quality=92)
print('ok')
