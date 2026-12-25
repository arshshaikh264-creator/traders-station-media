import glob
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mk68.py').read(); exec(src[:src.index('def scout(')])
_ct=ct
def ct(d,x,y,t,f,c):
    s=f.size
    while x==450 and d.textlength(t,font=f)>820: s-=2; f=f.font_variant(size=s)
    _ct(d,x,y,t,f,c)
O=S+'r72/ts/web/img/'
def fitc(d,cx,y,t,m,w,fill):
    s=m
    while d.textlength(t,font=arch(s))>w: s-=2
    ct(d,cx,y+(m-s)*.5,t,arch(s),fill)
def share(i,name,pct,plus,seg,col,where='INDIA MEIN'):
    def f(d,W,H):
        x,y,r=235,300,185; d.ellipse([x-r,y-r,x+r,y+r],outline=(42,50,66),width=46); d.arc([x-r,y-r,x+r,y+r],-90,-90+3.6*pct,fill=col,width=46)
        ct(d,x,y-52,f'{pct}%'+('+' if plus else ''),arch(92),W_)
        cx=665; d.text((cx-210,60),f'#{i}',font=arch(76),fill=GOLD)
        fitc(d,cx,170,name.split('|')[0],84,440,W_); fitc(d,cx,262,name.split('|')[1],84,440,W_)
        fitc(d,cx,378,seg,46,440,col); fitc(d,cx,438,where,38,440,MUT)
        ct(d,W/2,515,'Andaaza: company aur reports ke mutabik',inter(26),MUT)
    return f
D=[('AJAX|ENGINEERING',75,0,'CONCRETE MIXER',G),('NRB|BEARINGS',60,0,'NEEDLE BEARING',BL),('KDDL|LIMITED',90,1,'GHADI KI SUIYAN',GOLD),('VST|TILLERS',70,1,'POWER TILLER',G),('SHIVALIK|BIMETAL',80,0,'BIMETAL STRIPS',BL),('ASK|AUTOMOTIVE',50,0,'2-WHEELER BRAKE SHOE',RD),('SUBROS|LIMITED',41,0,'CAR KA AC',BL),('ADITYA|VISION',50,1,'ELECTRONICS RETAIL',G),('VINATI|ORGANICS',65,0,'2 KHAAS CHEMICALS',GOLD),('HLE|GLASCOAT',50,1,'FILTRATION MACHINES',RD)]
for i,(n,p,pl,s,c) in enumerate(D,1): card('r72',f'c{i}',900,560,share(i,n,p,pl,s,c,{8:'BIHAR MEIN',9:'DUNIYA MEIN'}.get(i,'INDIA MEIN')))
def bearing(d,W,H): pass
def lost(d,W,H):
    ct(d,W/2,28,'BIGG BOSS 20',arch(72),GOLD)
    for k,(n,t,c) in enumerate([('SCOUT','HAAR GAYE',RD),('QAZI','HAAR GAYE',RD),('YUNG DSA','JEET GAYA',G)]):
        y=150+k*132; d.rounded_rectangle([70,y,830,y+112],18,fill=(30,37,50)); d.text((110,y+20),n,font=arch(66),fill=W_); w=d.textlength(t,font=arch(52)); d.text((790-w,y+28),t,font=arch(52),fill=c)
card('r72','lost',900,560,lost)
def price(d,W,H):
    ct(d,W/2,40,'BADA MARKET SHARE',arch(84),G); ct(d,W/2,170,'≠' if False else 'KA MATLAB',arch(60),MUT); ct(d,W/2,265,'PRICE BADHEGA?',arch(104),W_); ct(d,W/2,410,'ZAROORI NAHI',arch(96),RD)
card('r72','price',900,560,price)
def andaz(d,W,H): ct(d,W/2,50,'YE NUMBER',arch(90),W_); ct(d,W/2,170,'ANDAAZE HAIN',arch(130),GOLD); ct(d,W/2,370,'Company aur reports ke mutabik',inter(42),W_); ct(d,W/2,440,'Khud bhi check karo',inter(42),MUT)
card('r72','andaz',900,560,andaz)
def dekho(d,W,H):
    ct(d,W/2,30,'YE BHI DEKHO',arch(88),GOLD)
    for i,t in enumerate(['PROFIT','KARZ','VALUATION']):
        y=175+i*120; d.ellipse([190,y,270,y+80],fill=G); ct(d,230,y+12,str(i+1),arch(52),BG); d.text((310,y+4),t,font=arch(72),fill=W_)
card('r72','dekho',900,560,dekho)
def norec(d,W,H): ct(d,W/2,60,'BUY YA SELL KI',arch(110),W_); ct(d,W/2,200,'SALAH NAHI',arch(160),RD); ct(d,W/2,430,'Sirf samajhne ke liye',inter(46),GOLD)
card('r72','norec',900,560,norec)
def save(d,W,H): d.polygon([(370,60),(530,60),(530,300),(450,235),(370,300)],fill=GOLD); ct(d,W/2,330,'SAVE KARO',arch(120),W_); ct(d,W/2,475,'10 companies ki list',inter(42),GOLD)
card('r72','save',900,560,save)
def mono(d,W,H): ct(d,W/2,50,'MONOPOLY?',arch(150),W_); ct(d,W/2,240,'TURANT SHARE MAT LO',arch(80),RD); ct(d,W/2,370,'Pehle samjho',arch(80),G)
card('r72','mono',900,560,mono)
def ten(d,W,H):
    ct(d,W/2,20,'10 SMALLCAPS',arch(84),GOLD)
    for i,(n,p,pl,s,c) in enumerate(D):
        x=60+(i%2)*420; y=130+(i//2)*82; d.text((x,y),n.split('|')[0],font=arch(50),fill=W_); t=f'{p}%'+('+' if pl else ''); w=d.textlength(t,font=arch(50)); d.text((x+370-w,y),t,font=arch(50),fill=c)
card('r72','ten',900,560,ten)
def tease(d,W,H):
    ct(d,W/2,20,'10 SMALLCAPS',arch(84),GOLD)
    for i,(n,p_,pl,s,c) in enumerate(D):
        x=60+(i%2)*420; y=130+(i//2)*82; d.text((x,y),f'#{i+1}',font=arch(50),fill=MUT); d.rounded_rectangle([x+95,y+8,x+215,y+50],10,fill=(42,50,66)); t=f'{p_}%'+('+' if pl else ''); w=d.textlength(t,font=arch(50)); d.text((x+370-w,y),t,font=arch(50),fill=c)
card('r72','tease',900,560,tease)
def vs(d,W,H): ct(d,W/2,50,'BADA NAAM',arch(130),RD); ct(d,W/2,230,'YA',arch(70),MUT); ct(d,W/2,340,'MARKET SHARE?',arch(130),G)
card('r72','vs',900,560,vs)
fs=[f'c{i}' for i in range(1,11)]+['lost','price','andaz','dekho','norec','save','mono','ten','vs','bb','win']
W0=Image.new('RGB',(6*380,4*245),(60,60,60))
for i,n in enumerate(fs+['mon38','sub59','fac11']):
    im=Image.open(O+n+'.jpg').convert('RGB'); im.thumbnail((370,240)); W0.paste(im,(i%6*380,i//6*245))
W0.save(S+'r72/imgs.jpg')
