from PIL import Image, ImageDraw, ImageFont
import math, random
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r51/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BLUE=(96,165,250)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def cat(d,s,x,y,f,fill): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=fill)
# 1 calendar 21 DEC
W,H=760,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([180,60,580,520],36,fill=(245,245,240)); d.rounded_rectangle([180,60,580,170],36,fill=R); d.rectangle([180,130,580,170],fill=R)
cat(d,'DECEMBER',380,92,arch(44),'white'); cat(d,'21',380,200,arch(230),(20,20,24))
for x in (260,500): d.rounded_rectangle([x-14,30,x+14,95],10,fill=(200,200,205))
ctext(d,560,'Winter solstice wali date',inter(40),MUT,W)
im.save(O+'cal.jpg',quality=92)
# 2 gann time cycle (own clock/cycle drawing)
W,H=820,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
cx,cy,r=410,300,210; d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=GOLD,width=8)
for k in range(12):
    a=-math.pi/2+k*math.pi/6; x1,y1=cx+(r-26)*math.cos(a),cy+(r-26)*math.sin(a); x2,y2=cx+r*math.cos(a),cy+r*math.sin(a); d.line([x1,y1,x2,y2],fill=GOLD,width=6)
d.line([cx,cy,cx,cy-150],fill='white',width=10); d.line([cx,cy,cx+110,cy+60],fill='white',width=8); d.ellipse([cx-14,cy-14,cx+14,cy+14],fill=GOLD)
ctext(d,535,'W.D. GANN · TIME CYCLE',arch(58),GOLD,W)
im.save(O+'gann.jpg',quality=92)
# 3 seasonal dates wheel
W,H=860,780; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,14,'Gann traders ki seasonal dates',inter(40),'white',W)
cx,cy,r=430,410,180; d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(70,78,96),width=6)
pts=[('21 MAR','Equinox',-90,G),('22 JUN','Solstice',0,GOLD),('23 SEP','Equinox',90,G),('22 DEC','Solstice',180,R)]
for lab,sub,deg,col in pts:
    a=math.radians(deg); x,y=cx+r*math.cos(a),cy+r*math.sin(a); d.ellipse([x-22,y-22,x+22,y+22],fill=col)
    tx={0:x+115,180:x-115}.get(deg,x); ty={-90:y-110,90:y+30}.get(deg,y-50)
    cat(d,lab,tx,ty,arch(48),col); cat(d,sub,tx,ty+54,inter(30),MUT)
cat(d,'SAAL KE',cx,cy-40,inter(34),MUT); cat(d,'4 POINTS',cx,cy,arch(52),'white')
im.save(O+'wheel.jpg',quality=92)
# 4 solstice timing card
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,24,'Winter solstice 2026',inter(44),'white',W)
for i,(big,small,col) in enumerate([('21 DEC','8:50 PM UTC',GOLD),('22 DEC','2:20 AM IST',BLUE)]):
    y=110+i*210; d.rounded_rectangle([40,y,W-40,y+180],26,fill=CARD)
    d.text((80,y+38),big,font=arch(100),fill=col); d.text((W-80-d.textlength(small,font=inter(44)),y+66),small,font=inter(44),fill='white')
im.save(O+'solstice.jpg',quality=92)
# 5 example chart: date line, two possible paths
W,H=880,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
random.seed(7); x=60; y=330; pts=[(x,y)]
while x<420: x+=12; y+=random.uniform(-14,14); pts.append((x,y))
d.line(pts,fill='white',width=6)
d.line([430,90,430,560],fill=GOLD,width=4); cat(d,'21 DEC',430,40,arch(44),GOLD)
x0,y0=pts[-1]; up=[(x0,y0)]; dn=[(x0,y0)]; yu=yd=y0
for k in range(30): yu-=random.uniform(0,9); yd+=random.uniform(0,9); up.append((x0+12*(k+1),yu)); dn.append((x0+12*(k+1),yd))
d.line(up,fill=G,width=6); d.line(dn,fill=R,width=6)
cat(d,'UPAR?',up[-1][0]-20,up[-1][1]-60,arch(44),G); cat(d,'NEECHE?',dn[-1][0]-40,dn[-1][1]+14,arch(44),R)
d.rounded_rectangle([40,570,300,625],14,fill=(60,40,10)); d.text((58,578),'EXAMPLE ONLY',font=arch(36),fill=GOLD)
im.save(O+'fork.jpg',quality=92)
# 6 checklist
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
rows=[('DATE','sirf ALERT',GOLD,'!'),('PRICE ACTION','confirm karo',G,'✓'),('STOP LOSS','pehle se tay',G,'✓')]
for i,(a,b,col,m) in enumerate(rows):
    y=30+i*190; d.rounded_rectangle([30,y,W-30,y+165],26,fill=CARD)
    d.ellipse([60,y+40,145,y+125],fill=col); cat(d,'!' if m=='!' else '✓',102,y+46,arch(64) if m=='!' else inter(64),BG)
    d.text((180,y+28),a,font=arch(64),fill='white'); d.text((180,y+104),b,font=inter(38),fill=MUT)
im.save(O+'check.jpg',quality=92)
# 7 red flag
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.line([150,60,150,330],fill=(200,200,205),width=12); d.polygon([(156,60),(330,110),(156,170)],fill=R)
d.text((380,70),'"January tak',font=inter(52),fill='white'); d.text((380,140),'ka pata hai"',font=inter(52),fill='white')
ctext(d,390,'PROOF MAANGO',arch(92),R,W)
im.save(O+'redflag.jpg',quality=92)
print('ok')
