from PIL import Image,ImageDraw,ImageFont
import os,math
H=os.path.dirname(os.path.abspath(__file__));F=lambda w,s:ImageFont.truetype(f'{H}/fonts/M{w}.ttf',s)
RED='#E10600';IV='#EFE9DD';INK='#0B0E16';NAVY='#1C2F6B';GOLD='#E0A33A';GRN='#12B866'
def T(d,x,y,s,w,z,c,a='mm',maxw=None):
    f=F(w,z)
    while maxw and d.textlength(s,font=f)>maxw: z-=2;f=F(w,z)
    d.text((x,y),s,font=f,fill=c,anchor=a)
def im(w,h,c=INK): i=Image.new('RGB',(w,h),c);return i,ImageDraw.Draw(i)
def save(i,n): i.save(f'{H}/tex/{n}.png')
def grad(w,h,a,b):
    a=[int(a[i:i+2],16) for i in(1,3,5)];b=[int(b[i:i+2],16) for i in(1,3,5)]
    i=Image.new('RGB',(1,h));[i.putpixel((0,y),tuple(int(p+(q-p)*y/h) for p,q in zip(a,b))) for y in range(h)];return i.resize((w,h))
def scr():
    i=grad(720,1540,'#17181d','#2b0d10');d=ImageDraw.Draw(i);T(d,90,70,'9:41',800,36,'#fff');d.rounded_rectangle((255,40,465,95),28,fill='#000')
    d.rounded_rectangle((600,56,652,82),7,outline='#fff',width=3);d.rectangle((605,61,640,77),fill='#fff');return i,d
def phone1(n,a,big,c,sub):
    i,d=scr();T(d,360,170,'IPO application',600,36,'#c9ccd3');d.rounded_rectangle((60,235,660,345),24,fill='#fff');T(d,360,290,'SUPREET CHEMICALS',900,44,INK,maxw=540)
    T(d,360,405,'RETAIL  ·  UPPER PRICE',800,32,GOLD);d.rounded_rectangle((50,470,670,960),44,fill='#fff');T(d,360,560,a,900,52,'#3a3d45',maxw=540);T(d,360,700,big,900,150,c,maxw=560)
    d.line((110,810,610,810),fill='#d5d7dc',width=3);T(d,360,880,sub,800,46,INK,maxw=540)
    d.rounded_rectangle((50,1040,670,1120),24,fill='#33262b');d.rounded_rectangle((50,1150,520,1230),24,fill='#33262b');save(i,n)
phone1('ph1','1 LOT','₹14,910',NAVY,'105 shares × ₹142');phone1('ph2','MAAN LO LISTING','₹150',RED,'₹150 − ₹142 = ₹8')
for n,fol in(('fo1',0),('fo2',1)):
    i,d=scr();T(d,360,165,'arshad_76__',800,42,'#fff')
    if os.path.exists(f'{H}/tex/dp.png'):
        dp=Image.open(f'{H}/tex/dp.png').convert('RGB').resize((300,300),1);m=Image.new('L',(300,300),0);ImageDraw.Draw(m).ellipse((0,0,299,299),fill=255);i.paste(dp,(210,250),m)
    d.ellipse((200,240,520,560),outline=RED,width=9)
    d.rounded_rectangle((90,620,630,735),34,fill='#fff' if fol else '#2f6bff');T(d,360,677,'✓ Following'.replace('✓ ','') if fol else '+ Follow',900,52,INK if fol else '#fff')
    T(d,360,825,'Arshad',900,74,'#fff');T(d,360,905,'IPO ka simple hisaab',800,40,GOLD)
    for k,s in enumerate(('IPO','LOT','FY26')): d.rounded_rectangle((55+k*208,990,250+k*208,1230),20,fill=[ '#3a3d49',RED,'#3a3d49'][k]);T(d,152+k*208,1110,s,900,48,'#fff')
    save(i,n)
i,d=im(200,2000,IV)
for k in range(10): T(d,100,100+200*k,str(k),900,170,INK);d.line((0,200*k,200,200*k),fill='#a9a497',width=4)
save(i,'digits')
i,d=im(1400,380,'#F4F5F7');d.rectangle((0,340,1400,380),fill=RED);T(d,700,150,'SUPREET CHEMICALS',900,112,INK,maxw=1240);T(d,700,268,'VAPI, GUJARAT',800,52,'#55585f');save(i,'sign')
i,d=im(1400,760,IV);d.rectangle((26,26,1374,734),outline=INK,width=6);d.rectangle((26,26,1374,190),fill=INK);T(d,700,108,'SUPREET CHEMICALS',900,92,'#fff');T(d,700,265,'PRICE BAND · PER SHARE',800,52,'#55585f');T(d,700,430,'₹134 – ₹142',900,190,RED,maxw=1200)
d.line((90,570,1310,570),fill='#b9b3a5',width=4);T(d,90,650,'IPO · DEC 2026',800,46,INK,'lm')
import random;random.seed(3);x=900
while x<1300: w=random.choice((4,7,11));d.rectangle((x,610,x+w,690),fill=INK);x+=w+random.choice((5,8))
save(i,'cert')
i,d=im(900,520,IV);d.rectangle((0,0,900,120),fill=RED);T(d,450,62,'SUPREET CHEMICALS',900,62,'#fff');T(d,450,290,'15',900,260,INK);T(d,450,455,'SHARES',900,72,INK);save(i,'bund')
for n,a,b in(('c22','22','IPO OPEN'),('c24','24','AAKHRI DIN')):
    i,d=im(1000,1000,'#F7F5EF');d.rectangle((0,0,1000,210),fill=RED);T(d,500,112,'DECEMBER 2026',900,92,'#fff');T(d,500,500,a,900,460,INK);d.line((120,775,880,775),fill='#b9b3a5',width=4);T(d,500,870,b,900,96,RED);save(i,n)
i,d=im(1000,1000,'#F2EEE4');c=500
for k in range(101):
    a=math.radians(225-270*k/100);r1=440;r0=385 if k%10==0 else 412;d.line((c+r0*math.cos(a),c-r0*math.sin(a),c+r1*math.cos(a),c-r1*math.sin(a)),fill=INK if k<75 else RED,width=9 if k%10==0 else 4)
    if k%25==0: T(d,c+315*math.cos(a),c-315*math.sin(a),str(k),900,72,INK)
T(d,c,700,'PROFIT',900,64,INK);T(d,c,775,'₹ CRORE',800,48,RED);save(i,'dial')
