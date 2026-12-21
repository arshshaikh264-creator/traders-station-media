from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r50/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); NAVY=(1,33,105)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def star(d,cx,cy,r,fill):
    import math; pts=[]
    for i in range(10):
        rr=r if i%2==0 else r*.45; a=-math.pi/2+i*math.pi/5; pts.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
    d.polygon(pts,fill=fill)
def auflag(d,x,y,w):
    h=w/2; d.rectangle([x,y,x+w,y+h],fill=NAVY)
    d.line([x,y,x+w/2,y+h/2],fill='white',width=int(h*.1)); d.line([x+w/2,y,x,y+h/2],fill='white',width=int(h*.1))
    d.line([x,y,x+w/2,y+h/2],fill=(200,16,46),width=int(h*.04)); d.line([x+w/2,y,x,y+h/2],fill=(200,16,46),width=int(h*.04))
    d.rectangle([x,y+h*.2,x+w/2,y+h*.3],fill='white'); d.rectangle([x+w*.2,y,x+w*.3,y+h/2],fill='white')
    d.rectangle([x,y+h*.225,x+w/2,y+h*.275],fill=(200,16,46)); d.rectangle([x+w*.225,y,x+w*.275,y+h/2],fill=(200,16,46))
    star(d,x+w*.25,y+h*.75,h*.13,'white')
    for a,b in [(.75,.2),(.62,.45),(.88,.42),(.75,.82)]: star(d,x+w*a,y+h*b,h*.07,'white')
def bar(d,x,y,w,h,col): d.rounded_rectangle([x,y,x+w,y+h],18,fill=col)
def ingots(d,cx,by,n,s):
    for i in range(n):
        x=cx-(n*s*1.1)/2+i*s*1.1; d.polygon([(x,by),(x+s,by),(x+s*.85,by-s*.45),(x+s*.15,by-s*.45)],fill=GOLD); d.line([(x+s*.15,by-s*.45),(x+s*.85,by-s*.45)],fill=(255,230,120),width=4)
# 1 headline card
W,H=860,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rectangle([0,0,W,130],fill=(26,31,42)); auflag(d,34,30,140)
d.text((200,26),'Reserve Bank of Australia',font=inter(44),fill='white'); d.text((200,80),'Disclosed: 15 Dec 2026',font=inter(30),fill=MUT)
ingots(d,W/2,330,5,120); ctext(d,370,'~ AADHA GOLD',arch(96),GOLD,W); ctext(d,500,'just under half of its holdings',inter(34),MUT,W)
im.save(O+'rba.jpg',quality=92)
# 2 three facts
W,H=860,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
for i,(big,small,col) in enumerate([('~36 tonne','gold becha',GOLD),('~A$7.2 bn','sale value',G),('1997','ke baad pehli baar',(96,165,250))]):
    y=30+i*205; d.rounded_rectangle([30,y,W-30,y+180],26,fill=(26,31,42))
    d.text((70,y+40),big,font=arch(96),fill=col); d.text((W-70-d.textlength(small,font=inter(38)),y+70),small,font=inter(38),fill='white')
im.save(O+'facts.jpg',quality=92)
# 3 share before vs target
W,H=860,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,24,'Reserves mein gold ka hissa',inter(42),'white',W)
bar(d,150,170,220,380,GOLD); bar(d,490,450,220,100,G)
ctext_=lambda s,x,y,f,c: d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=c)
ctext_('BADA',260,110,arch(52),GOLD); ctext_('10%',600,380,arch(64),G)
ctext_('PEHLE',260,570,inter(38),MUT); ctext_('TARGET',600,570,inter(38),MUT)
im.save(O+'share.jpg',quality=92)
# 4 forecast quote
W,H=860,520; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
auflag(d,34,34,120); d.text((180,40),'RBA ka kehna',font=inter(46),fill='white')
ctext(d,170,'Ye sale gold price ka',inter(52),'white',W); ctext(d,250,'FORECAST NAHI',arch(96),R,W); ctext(d,390,'Reserves ko balance karna',inter(40),MUT,W)
im.save(O+'forecast.jpg',quality=92)
print('ok')
