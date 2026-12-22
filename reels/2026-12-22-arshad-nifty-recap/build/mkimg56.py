# own PIL cards for reel 56 (verified 22 Dec 2026 Nifty 50 numbers; no creator images)
from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r56/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BLUE=(96,165,250)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def cat(d,s,x,y,f,fill): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=fill)
# 1 date card
W,H=760,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([180,60,580,500],36,fill=(245,245,240)); d.rounded_rectangle([180,60,580,170],36,fill=BLUE); d.rectangle([180,130,580,170],fill=BLUE)
cat(d,'DECEMBER',380,92,arch(44),'white'); cat(d,'22',380,195,arch(220),(20,20,24))
for x in (260,500): d.rounded_rectangle([x-14,30,x+14,95],10,fill=(200,200,205))
ctext(d,540,'TUESDAY · NIFTY 50',arch(50),GOLD,W)
im.save(O+'date.jpg',quality=92)
# 2 intraday chart (hourly points, Dhan NSE index data)
P=[(9.25,25608.10),(12.25,25345.30),(12.75,25247.85),(13.25,25268.50),(14.25,25375.95),(15.25,25433.15),(15.48,25446.30),(15.5,25465.20)]
W,H=900,760; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
x0,x1,y0,y1=70,840,120,620; lo,hi=25200,25650
X=lambda t: x0+(t-9.25)/(15.5-9.25)*(x1-x0); Y=lambda v: y1-(v-lo)/(hi-lo)*(y1-y0)
for v,c,lab in [(25608.10,G,'OPEN ~25,608'),(25465.20,GOLD,'CLOSE 25,465'),(25247.85,R,'LOW 25,248')]:
    for xx in range(x0,x1,22): d.line([xx,Y(v),xx+11,Y(v)],fill=c,width=3)
pts=[(X(t),Y(v)) for t,v in P]; poly=pts+[(pts[-1][0],y1),(pts[0][0],y1)]
ov=Image.new('RGBA',(W,H),(0,0,0,0)); od=ImageDraw.Draw(ov); od.polygon(poly,fill=(248,113,113,45)); im.paste(ov,(0,0),ov); d=ImageDraw.Draw(im)
d.line(pts,fill='white',width=7,joint='curve')
for (x,y),c in [(pts[0],G),(pts[2],R),(pts[-1],GOLD)]: d.ellipse([x-13,y-13,x+13,y+13],fill=c)
d.text((x0+20,Y(25608.10)-58),'OPEN ~25,608',font=arch(40),fill=G)
d.text((X(12.75)-90,Y(25247.85)+22),'LOW 25,248',font=arch(40),fill=R)
d.text((x1-300,Y(25465.20)-62),'CLOSE 25,465',font=arch(40),fill=GOLD)
d.text((x0,y1+30),'9:15 AM',font=inter(30),fill=MUT); d.text((x1-110,y1+30),'3:30 PM',font=inter(30),fill=MUT)
ctext(d,20,'NIFTY 50 · 22 DEC',arch(52),'white',W); ctext(d,y1+80,'Simplified (hourly points)',inter(28),MUT,W)
im.save(O+'chart.jpg',quality=92)
# 3 fall card 360
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,30,'HIGH SE LOW TAK',inter(44),MUT,W); ctext(d,110,'~360',arch(220),R,W); ctext(d,370,'POINTS GIRA',arch(70),'white',W)
ctext(d,470,'25,608  →  25,248',inter(40),MUT,W)
im.save(O+'fall.jpg',quality=92)
# 4 recovery
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,30,'LOW SE RECOVERY',inter(44),MUT,W); ctext(d,110,'+217',arch(220),G,W); ctext(d,370,'POINTS WAPAS',arch(70),'white',W)
ctext(d,470,'25,248  →  25,465',inter(40),MUT,W)
im.save(O+'recover.jpg',quality=92)
# 5 close card
W,H=880,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,30,'NIFTY 50 CLOSE',inter(46),MUT,W); ctext(d,120,'25,465.20',arch(170),GOLD,W)
d.rounded_rectangle([170,360,710,470],30,fill=(60,22,26)); ctext(d,378,'−97.35  (−0.38%)',arch(62),R,W)
ctext(d,510,'Sensex 82,831.56  (−446)',inter(40),MUT,W)
im.save(O+'close.jpg',quality=92)
# 6 drags card
W,H=860,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
rows=[('2nd DIN','lagaatar girawat',R,'↓'),('AIRTEL','sabse bade drags mein',R,'↓'),('BANKS','dabaav mein',R,'↓')]
for i,(a,b,col,m) in enumerate(rows):
    y=20+i*205; d.rounded_rectangle([30,y,W-30,y+180],26,fill=CARD)
    d.ellipse([60,y+45,150,y+135],fill=col); cat(d,m,105,y+48,inter(66),BG)
    d.text((190,y+30),a,font=arch(70),fill='white'); d.text((190,y+112),b,font=inter(40),fill=MUT)
im.save(O+'drags.jpg',quality=92)
# 7 crude
W,H=820,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
cx=410; d.polygon([(cx,70),(cx-120,280),(cx+120,280)],fill=(40,40,48)); d.ellipse([cx-130,180,cx+130,440],fill=(40,40,48))
d.ellipse([cx-60,250,cx-20,290],fill=(90,90,100)); cat(d,'↑',cx+190,120,arch(170),R)
ctext(d,470,'CRUDE OIL KI TEZI',arch(66),GOLD,W)
im.save(O+'crude.jpg',quality=92)
# 8 levels to watch
W,H=880,700; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,16,'LEVELS TO WATCH',arch(58),'white',W)
for i,(lab,v,col,sub) in enumerate([('UPAR','25,600',G,'kal ka high'),('NEECHE','25,250',R,'kal ka low')]):
    y=120+i*250; d.rounded_rectangle([40,y,W-40,y+220],28,fill=CARD)
    d.text((80,y+30),lab,font=inter(44),fill=MUT); d.text((80,y+86),sub,font=inter(36),fill=MUT)
    d.text((W-80-d.textlength(v,font=arch(120)),y+40),v,font=arch(120),fill=col)
ctext(d,640,'Prediction nahi · sirf dekhne wale levels',inter(34),GOLD,W)
im.save(O+'levels.jpg',quality=92)
print('ok')
