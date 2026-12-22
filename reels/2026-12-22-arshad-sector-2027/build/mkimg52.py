from PIL import Image, ImageDraw, ImageFont
import math, random
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r52/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BLUE=(96,165,250)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def cat(d,s,x,y,f,fill): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=fill)
PUR=(167,139,250)
# 1 planets (own drawing): orbits + question
W,H=820,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
cx,cy=410,280
for r_,ang,col,s in [(110,30,BLUE,22),(175,200,GOLD,30),(240,320,R,26)]:
    d.ellipse([cx-r_,cy-r_*.55,cx+r_,cy+r_*.55],outline=(70,78,96),width=4)
    a=math.radians(ang); x,y=cx+r_*math.cos(a),cy+r_*.55*math.sin(a); d.ellipse([x-s,y-s,x+s,y+s],fill=col)
d.ellipse([cx-40,cy-40,cx+40,cy+40],fill=GOLD)
ctext(d,470,'PLANETS SE PREDICTION?',arch(56),'white',W); ctext(d,550,'2027 KA SECTOR',inter(40),MUT,W)
im.save(O+'planets.jpg',quality=92)
# 2 sector rotation wheel (generic, no data)
W,H=860,760; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,14,'Sectors ghoomte rehte hain',inter(42),'white',W)
cx,cy,r=430,410,230; d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=(70,78,96),width=6)
labs=[('BANK',G),('IT',BLUE),('PHARMA',PUR),('AUTO',GOLD),('METAL',R),('FMCG',G)]
for k,(lab,col) in enumerate(labs):
    a=-math.pi/2+k*math.pi/3; x,y=cx+r*math.cos(a),cy+r*math.sin(a)
    d.ellipse([x-62,y-62,x+62,y+62],fill=CARD,outline=col,width=5); cat(d,lab,x,y-20,arch(34 if len(lab)<5 else 26),col)
for k in range(6):
    a=-math.pi/2+k*math.pi/3+math.pi/6; x,y=cx+(r-4)*math.cos(a),cy+(r-4)*math.sin(a); t=a+math.pi/2
    d.polygon([(x+18*math.cos(t),y+18*math.sin(t)),(x-12*math.cos(t)+12*math.cos(a),y-12*math.sin(t)+12*math.sin(a)),(x-12*math.cos(t)-12*math.cos(a),y-12*math.sin(t)-12*math.sin(a))],fill='white')
cat(d,'KABHI UPAR',cx,cy-50,arch(44),G); cat(d,'KABHI NEECHE',cx,cy+10,arch(44),R)
im.save(O+'rotate.jpg',quality=92)
# 3 checklist
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
rows=[('RESULTS','company ki kamaai',G),('VALUATION','mehenga ya sasta?',G),('TIME FRAME','kitne time ke liye?',G)]
for i,(a,b,col) in enumerate(rows):
    y=30+i*190; d.rounded_rectangle([30,y,W-30,y+165],26,fill=CARD)
    d.ellipse([60,y+40,145,y+125],fill=col); cat(d,'✓',102,y+46,inter(64),BG)
    d.text((180,y+28),a,font=arch(64),fill='white'); d.text((180,y+104),b,font=inter(38),fill=MUT)
im.save(O+'check.jpg',quality=92)
# 4 diversification
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([60,110,380,430],26,fill=(70,30,30)); cat(d,'1 SECTOR',220,220,arch(52),'white'); cat(d,'SAARA PAISA',220,290,inter(36),MUT)
cat(d,'✗',220,440,inter(90),R)
cols=[G,BLUE,GOLD,PUR]
for i,c in enumerate(cols):
    x=480+(i%2)*170; y=110+(i//2)*170; d.rounded_rectangle([x,y,x+150,y+150],22,fill=CARD,outline=c,width=6)
cat(d,'✓',635,440,inter(90),G)
ctext(d,20,'Risk baant ke rakho',inter(44),'white',W)
im.save(O+'basket.jpg',quality=92)
# 5 stop loss example chart
W,H=880,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
random.seed(11); x=60; y=230; pts=[(x,y)]; ys=330
while x<480: x+=12; y+=random.uniform(-12,12); y=min(y,300); pts.append((x,y))
while y<ys: x+=12; y+=random.uniform(4,14); pts.append((x,min(y,ys)))
d.line(pts,fill='white',width=6)
for xx in range(60,820,40): d.line([xx,ys,xx+22,ys],fill=R,width=5)
ex,ey=pts[-1]; d.ellipse([ex-16,ey-16,ex+16,ey+16],fill=G); d.text((ex+28,ey-60),'EXIT',font=arch(44),fill=G)
d.text((60,ys+20),'STOP LOSS',font=arch(44),fill=R); cat(d,'NUKSAAN YAHIN RUKA',440,470,arch(44),G)
d.rounded_rectangle([40,570,300,625],14,fill=(60,40,10)); d.text((58,578),'EXAMPLE ONLY',font=arch(36),fill=GOLD)
im.save(O+'stoploss.jpg',quality=92)
# 6 red flag
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.line([150,60,150,330],fill=(200,200,205),width=12); d.polygon([(156,60),(330,110),(156,170)],fill=R)
d.text((380,70),'"2027 ka market',font=inter(52),fill='white'); d.text((380,140),'pata hai"',font=inter(52),fill='white')
ctext(d,390,'PROOF MAANGO',arch(92),R,W)
im.save(O+'redflag.jpg',quality=92)
# 7 prediction vs data
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([30,60,415,540],28,fill=(46,32,70)); d.rounded_rectangle([445,60,830,540],28,fill=(16,60,46))
cat(d,'PREDICTION',222,110,arch(52),PUR); cat(d,'?',222,190,arch(220),PUR); cat(d,'proof nahi',222,450,inter(38),MUT)
cat(d,'DATA',637,110,arch(56),G)
for i,h in enumerate([90,140,120,190]): d.rounded_rectangle([500+i*75,420-h,550+i*75,420],8,fill=G)
cat(d,'results · valuation',637,450,inter(34),MUT)
im.save(O+'vs.jpg',quality=92)
print('ok')
