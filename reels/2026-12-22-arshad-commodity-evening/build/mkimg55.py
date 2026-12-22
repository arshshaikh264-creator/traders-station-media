# own graphics for r55 (no broker logo/app UI, no creator)
from PIL import Image, ImageDraw, ImageFont
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r55/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
GOLD=(234,179,8); G=(52,211,153); R=(248,113,113); BG=(16,20,28); MUT=(160,166,180); CARD=(26,31,42); BLUE=(96,165,250); OR=(251,146,60); SIL=(203,213,225); CU=(217,119,6); ZN=(148,163,184)
def ctext(d,y,s,f,fill,W): d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def cat(d,s,x,y,f,fill): d.text((x-d.textlength(s,font=f)/2,y),s,font=f,fill=fill)
# 1 market timings (stock vs commodity) on a 9 AM - midnight axis
W,H=900,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,18,'MARKET TIMINGS',arch(56),'white',W)
x0,x1=70,850; hx=lambda h:x0+(h-9)/15*(x1-x0)
for h,l in [(9,'9 AM'),(12,'12'),(15,'3 PM'),(18,'6 PM'),(21,'9 PM'),(24,'12 AM')]:
    d.line([hx(h),540,hx(h),560],fill=MUT,width=3); cat(d,l,hx(h),570,inter(28),MUT)
d.line([x0,540,x1,540],fill=MUT,width=3)
d.text((x0,110),'Stock market (NSE/BSE)',font=inter(38),fill='white'); d.text((x0,160),'9:15 AM - 3:30 PM',font=arch(40),fill=MUT)
d.rounded_rectangle([hx(9.25),220,hx(15.5),262],20,fill=(90,96,110)); d.rounded_rectangle([hx(15.5),220,x1,262],20,outline=(60,66,80),width=3)
cat(d,'BAND',(hx(15.5)+x1)/2,222,arch(34),R)
d.text((x0,300),'Commodity (MCX, non-agri)',font=inter(38),fill='white'); d.text((x0,350),'9:00 AM - 11:55 PM*',font=arch(40),fill=G)
d.rounded_rectangle([hx(9),410,hx(23.92),452],20,fill=(16,120,90)); cat(d,'SHAAM KO BHI KHULA',(hx(15.5)+hx(23.9))/2,414,arch(32),'white')
ctext(d,606,'*US summer time mein 11:30 PM tak',inter(26),MUT,W)
im.save(O+'timings.jpg',quality=92)
# 2 commodity tiles
W,H=900,620; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,14,'MCX PE KYA TRADE HOTA HAI',arch(48),'white',W)
items=[('GOLD',GOLD),('SILVER',SIL),('CRUDE OIL',OR),('NATURAL GAS',BLUE),('COPPER',CU),('ZINC',ZN)]
for i,(n,c) in enumerate(items):
    cx=160+(i%3)*290; cy=200+(i//3)*240
    d.rounded_rectangle([cx-130,cy-95,cx+130,cy+125],28,fill=CARD)
    if n in('GOLD','SILVER'): d.polygon([(cx-55,cy+20),(cx+55,cy+20),(cx+35,cy-30),(cx-35,cy-30)],fill=c)
    elif n=='CRUDE OIL': d.rounded_rectangle([cx-35,cy-55,cx+35,cy+25],10,fill=c); d.line([cx-35,cy-30,cx+35,cy-30],fill=BG,width=5); d.line([cx-35,cy,cx+35,cy],fill=BG,width=5)
    elif n=='NATURAL GAS': d.polygon([(cx,cy-60),(cx+35,cy),(cx+22,cy+25),(cx-22,cy+25),(cx-35,cy)],fill=c); d.polygon([(cx,cy-20),(cx+15,cy+10),(cx,cy+22),(cx-15,cy+10)],fill=(219,234,254))
    else: d.ellipse([cx-42,cy-50,cx+42,cy+34],fill=c); d.ellipse([cx-22,cy-30,cx+22,cy+14],fill=BG)
    cat(d,n,cx,cy+50,arch(38 if len(n)<10 else 32),'white')
im.save(O+'tiles.jpg',quality=92)
# 3 evening clock + hours bar (winter / US summer)
W,H=900,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.ellipse([60,60,330,330],outline=GOLD,width=10); d.line([195,195,190,110],fill='white',width=11); d.line([195,195,160,95],fill='white',width=7)
d.ellipse([700,80,860,240],fill=(253,224,71)); d.ellipse([740,60,900,220],fill=BG)
d.text((380,110),'NON-AGRI',font=arch(44),fill=MUT); d.text((380,170),'9:00 AM se',font=arch(56),fill='white')
for i,(a,b,c) in enumerate([('Winter (abhi)','11:55 PM tak',G),('US summer time','11:30 PM tak',GOLD)]):
    y=370+i*105; d.rounded_rectangle([60,y,W-60,y+88],24,fill=CARD); d.text((95,y+20),a,font=inter(40),fill=MUT); d.text((W-95-d.textlength(b,font=arch(48)),y+16),b,font=arch(48),fill=c)
im.save(O+'hours.jpg',quality=92)
# 4 agri earlier
W,H=900,480; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,30,'AGRI COMMODITIES',arch(64),G,W); ctext(d,140,'jaldi band hoti hain',inter(48),'white',W)
d.rounded_rectangle([90,240,W-90,330],24,fill=CARD); ctext(d,256,'Zyaadatar: 5:00 PM tak',arch(48),'white',W)
d.rounded_rectangle([90,350,W-90,440],24,fill=CARD); ctext(d,368,'Cotton jaise kuch: 9:00 PM tak',inter(40),MUT,W)
im.save(O+'agri.jpg',quality=92)
# 5 why evening: India vs US
W,H=900,600; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,20,'DAAM GLOBAL SE JUDE',arch(56),GOLD,W)
for i,(n,c) in enumerate([('GOLD',GOLD),('CRUDE',OR)]):
    cx=270+i*360; d.rounded_rectangle([cx-150,110,cx+150,230],28,fill=CARD); cat(d,n,cx,140,arch(56),c)
d.line([120,300,780,300],fill=(60,68,86),width=4)
d.rounded_rectangle([60,340,W-60,560],28,fill=(20,40,70))
ctext(d,360,'US stock market khulta hai',inter(42),'white',W)
ctext(d,420,'≈ 8:00 PM IST',arch(72),BLUE,W); ctext(d,510,'(US summer time mein ≈ 7:00 PM)',inter(30),MUT,W)
im.save(O+'global.jpg',quality=92)
# 6 risk: futures, lot size, leverage
W,H=900,620; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
ctext(d,20,'COMMODITY = FUTURES',arch(60),R,W)
for i,(a,b) in enumerate([('BADA LOT SIZE','ek contract = badi quantity'),('LEVERAGE','kam paise, bada exposure')]):
    y=130+i*170; d.rounded_rectangle([60,y,W-60,y+145],28,fill=CARD); d.text((100,y+20),a,font=arch(56),fill='white'); d.text((100,y+90),b,font=inter(36),fill=MUT)
ctext(d,500,'Chhota move  →  bada nuksaan',arch(54),R,W)
im.save(O+'risk.jpg',quality=92)
# 7 learn path
W,H=900,560; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
for i,(n,t,c) in enumerate([('1','PEHLE SEEKHO',G),('2','PAPER TRADE',BLUE),('3','PHIR SOCHO',GOLD)]):
    y=40+i*170; d.ellipse([70,y,200,y+130],fill=c); cat(d,n,135,y+18,arch(80),BG); d.text((240,y+30),t,font=arch(68),fill='white')
im.save(O+'learn.jpg',quality=92)
print('ok')
