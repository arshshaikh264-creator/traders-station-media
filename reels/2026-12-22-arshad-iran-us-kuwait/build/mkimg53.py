from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r53/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BLUE=(96,165,250); OR=(251,146,60)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def cat(d,s,x,y,f,fill): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=fill)
# 1 region schematic (no real map): three labelled dots
W,H=860,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
pts={'IRAQ':(250,190,BLUE),'IRAN':(620,220,OR),'KUWAIT':(330,420,GOLD)}
for a,b in [('IRAQ','IRAN'),('IRAN','KUWAIT'),('IRAQ','KUWAIT')]:
    d.line([pts[a][:2],pts[b][:2]],fill=(60,68,86),width=4)
for n,(x,y,c) in pts.items():
    d.ellipse([x-70,y-70,x+70,y+70],outline=c,width=5); d.ellipse([x-22,y-22,x+22,y+22],fill=c); cat(d,n,x,y+82,arch(44),c)
cat(d,'Ali Al Salem airbase',330,560,inter(36),MUT)
ctext(d,20,'MIDDLE EAST',arch(52),'white',W)
im.save(O+'region.jpg',quality=92)
# 2 claim vs confirmed
W,H=880,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([20,40,430,600],28,fill=(60,40,10)); d.rounded_rectangle([450,40,860,600],28,fill=(16,60,46))
cat(d,'CLAIM',225,80,arch(64),GOLD); cat(d,'(IRGC)',225,160,inter(36),MUT)
for i,s in enumerate(['US Patriot','system ko','target kiya']): cat(d,s,225,260+i*62,inter(44),'white')
cat(d,'?',225,460,arch(110),GOLD)
cat(d,'CONFIRMED',655,80,arch(58),G); cat(d,'(Kuwait army)',655,160,inter(36),MUT)
for i,s in enumerate(['Air defence ne','hamle ka','saamna kiya']): cat(d,s,655,260+i*62,inter(44),'white')
cat(d,'Nuksaan: confirm nahi',655,500,inter(34),R)
im.save(O+'claim.jpg',quality=92)
# 3 iraq strike
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rounded_rectangle([30,30,W-30,H-30],28,fill=CARD)
ctext(d,70,'IRAQ: DRONE STRIKE',arch(64),BLUE,W)
ctext(d,190,'3',arch(150),'white',W); ctext(d,350,'Iranian nationals maare gaye',inter(40),'white',W)
ctext(d,430,'US official (reports): strike US ne ki',inter(34),MUT,W)
im.save(O+'iraq.jpg',quality=92)
# 4 watchlist (no direction)
W,H=860,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,10,'Traders kya dekhein',inter(44),'white',W)
for i,(a,c) in enumerate([('CRUDE OIL',OR),('GOLD',GOLD),('RUPEE',G)]):
    y=90+i*170; d.rounded_rectangle([40,y,W-40,y+145],26,fill=CARD)
    d.ellipse([70,y+30,155,y+115],outline=c,width=6); d.polygon([(112,y+42),(92,y+68),(132,y+68)],fill=c); d.polygon([(112,y+103),(92,y+77),(132,y+77)],fill=c)
    d.text((190,y+38),a,font=arch(64),fill='white'); d.text((W-250,y+52),'asar?',font=inter(42),fill=MUT)
im.save(O+'watch.jpg',quality=92)
# 5 volatility wave (illustrative)
W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
import math
pts=[(60+x, 280+ (25+x*0.17)*math.sin(x/28)) for x in range(0,740,4)]
d.line(pts,fill='white',width=6); ctext(d,20,'VOLATILITY',arch(80),R,W); ctext(d,470,'Bade, tez move dono taraf',inter(40),MUT,W)
im.save(O+'vol.jpg',quality=92)
# 6 developing / no rumours
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.ellipse([330,40,530,240],outline=GOLD,width=10); d.line([430,140,430,80],fill=GOLD,width=10); d.line([430,140,480,170],fill=GOLD,width=10)
ctext(d,280,'SITUATION DEVELOPING',arch(60),GOLD,W)
ctext(d,380,'Afwaah pe trade nahi',inter(48),'white',W); ctext(d,450,'Confirmed khabar ka intezaar',inter(38),MUT,W)
im.save(O+'dev.jpg',quality=92)
print('ok')
