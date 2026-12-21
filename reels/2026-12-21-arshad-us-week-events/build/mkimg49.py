from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r49/ts/web/img/'
def inter(s,w=500):
    f=ImageFont.truetype(F+'Inter.ttf', s)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
G=(52,211,153); R=(248,113,113); Y=(250,204,21); B=(96,165,250); BG=(16,20,28); MUT=(160,166,180)
def usflag(d,x,y,w):
    h=w*2/3
    for i in range(13): d.rectangle([x,y+i*h/13,x+w,y+(i+1)*h/13],fill=(178,34,52) if i%2==0 else (255,255,255))
    d.rectangle([x,y,x+w*.4,y+h*7/13],fill=(60,59,110))
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
EV=[('1','TUE · 22 DEC','8:30 PM','Consumer Confidence','Logon ka economy mood',B),
    ('2','WED · 23 DEC','7:00 PM','PCE Inflation','Fed ka favourite inflation data',R),
    ('3','WED · 23 DEC','7:00 PM','Q3 GDP','July–September quarter',Y),
    ('4','WED · 23 DEC','8:30 PM','New Home Sales','Naye ghar kitne bike',G),
    ('5','FRI · 25 DEC','CLOSED','Christmas','India + US market band',R)]
for n,day,tm,name,sub,col in EV:
    W,H=860,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,120],fill=(28,34,46)); usflag(d,34,30,90)
    d.text((148,28),day,font=inter(52,800),fill='white')
    d.ellipse([W-120,20,W-40,100],fill=col); ctext_w=d.textlength(n,font=inter(52,900)); d.text((W-80-ctext_w/2,28),n,font=inter(52,900),fill=BG)
    ctext(d,165,tm,inter(150,900),col,W)
    if tm!='CLOSED': ctext(d,330,'IST (India time)',inter(34,600),MUT,W)
    ctext(d,395,name,inter(64,800),'white',W)
    ctext(d,480,sub,inter(36,500),MUT,W)
    im.save(O+f'ev{n}.jpg',quality=92)
# week list
W,H=860,760; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
usflag(d,34,34,96); d.text((150,34),'Is hafte · US data',font=inter(54,800),fill='white'); d.text((150,98),'Time: IST',font=inter(32,600),fill=MUT)
for i,(n,day,tm,name,sub,col) in enumerate(EV):
    y=180+i*112; d.rounded_rectangle([30,y,W-30,y+96],22,fill=(26,31,42))
    d.ellipse([46,y+18,106,y+78],fill=col); d.text((76-d.textlength(n,font=inter(40,900))/2,y+22),n,font=inter(40,900),fill=BG)
    d.text((128,y+12),name,font=inter(40,800),fill='white'); d.text((128,y+58),day,font=inter(28,600),fill=MUT)
    d.text((W-60-d.textlength(tm,font=inter(40,900)),y+26),tm,font=inter(40,900),fill=col)
im.save(O+'week.jpg',quality=92)
print('ok')
