from PIL import Image, ImageDraw, ImageFont
import math
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r47/ts/web/img/'
def inter(s,w=500):
    f=ImageFont.truetype(F+'Inter.ttf', s)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
G=(37,211,102); R=(239,68,68); Y=(250,204,21); BG=(18,18,24)
def ctext(d,y,s,f,fill,W):
    d.text(((W-d.textlength(s,font=f))/2,y),s,font=f,fill=fill)
def person(d,cx,cy,r,col):
    d.ellipse([cx-r*.45,cy-r,cx+r*.45,cy-r*.1],fill=col)
    d.pieslice([cx-r*.85,cy-r*.05,cx+r*.85,cy+r*1.4],180,360,fill=col)
# 1 group chat: many small traders together
W,H=880,620; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.rectangle([0,0,W,110],fill=(30,30,38)); d.ellipse([30,22,96,88],fill=(60,130,246))
for i,(dx,c) in enumerate([(-14,(200,220,255)),(14,(255,255,255))]): person(d,63+dx,60,20,c)
d.text((118,22),'Chhote Traders',font=inter(40,800),fill='white'); d.text((118,70),'Group · learning together',font=inter(28,500),fill=(170,170,185))
cols=[(96,165,250),(52,211,153),(250,204,21),(244,114,182),(167,139,250),(251,146,60),(45,212,191),(248,113,113)]
for i in range(8):
    x=110+(i%4)*220; y=230+(i//4)*200
    d.ellipse([x-70,y-70,x+70,y+70],fill=(36,36,46)); person(d,x,y+5,52,cols[i])
ctext(d,560-30,'+ aap bhi',inter(40,700),G,W)
im.save(O+'group.jpg',quality=92)
# 2 illustrative setup chart card
W,H=880,640; im=Image.new('RGB',(W,H),(14,18,26)); d=ImageDraw.Draw(im)
d.text((36,26),'Trade setup',font=inter(40,800),fill='white')
d.rounded_rectangle([W-330,24,W-30,74],25,fill=(60,60,75)); ctext_x=W-180
f=inter(26,700); s='EXAMPLE ONLY'; d.text((ctext_x-d.textlength(s,font=f)/2,34),s,font=f,fill=(230,230,240))
px0,px1,py0,py1=40,640,110,600
import random; random.seed(7); p=100; cs=[]
for i in range(16):
    o=p; c=o+random.uniform(-1.6,2.4); h=max(o,c)+random.uniform(.5,2.5); l=min(o,c)-random.uniform(.5,2.5); cs.append((o,h,l,c)); p=c
last=cs[-1][3]; entry=last; tgt=entry+8; sl=entry-4
lo=min(min(x[2] for x in cs),sl)-1; hi=tgt+2
def Y_(p): return py1-(p-lo)/(hi-lo)*(py1-py0)
for i,(o,h,l,c) in enumerate(cs):
    x=px0+20+i*36; col=G if c>=o else R
    d.line([x,Y_(h),x,Y_(l)],fill=col,width=3); d.rectangle([x-11,Y_(max(o,c)),x+11,Y_(min(o,c))+2],fill=col)
for lv,lab,col in [(tgt,'TARGET',G),(entry,'ENTRY',(96,165,250)),(sl,'SL',R)]:
    y=Y_(lv)
    for xx in range(px0,px1+40,24): d.line([xx,y,xx+12,y],fill=col,width=4)
    d.rounded_rectangle([px1+50,y-28,W-30,y+28],14,fill=col); f=inter(30,800); d.text((px1+50+(W-30-px1-50-d.textlength(lab,font=f))/2,y-19),lab,font=f,fill=(10,10,14))
im.save(O+'setup.jpg',quality=92)
# 3 post with like heart
def heart(d,cx,cy,s,col):
    d.ellipse([cx-s,cy-s*.8,cx,cy+s*.2],fill=col); d.ellipse([cx,cy-s*.8,cx+s,cy+s*.2],fill=col)
    d.polygon([(cx-s*.97,cy-s*.15),(cx+s*.97,cy-s*.15),(cx,cy+s*1.05)],fill=col)
W,H=880,640; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
d.ellipse([30,26,96,92],fill=(96,165,250)); person(d,63,62,22,(230,240,255))
d.text((116,40),'Setup share kiya',font=inter(36,700),fill='white')
st=Image.open(O+'setup.jpg').resize((560,407)); im.paste(st,(160,112))
heart(d,110,575,34,R); d.text((170,548),'Like',font=inter(40,800),fill='white')
im.save(O+'post_like.jpg',quality=92)
# 4 feedback / comment bubbles
def bubbles(name,msgs,header):
    W=860; H=150+130*len(msgs)+20; im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,100],fill=(30,30,38)); d.text((40,28),header,font=inter(38,700),fill='white')
    y=140
    for i,(who,m) in enumerate(msgs):
        f=inter(36,500); bw=min(W-160,d.textlength(m,font=f)+64)
        d.ellipse([30,y+14,98,y+82],fill=cols[(i*3)%8]); person(d,64,y+52,22,(20,20,26))
        d.rounded_rectangle([120,y,120+bw,y+96],30,fill=(52,52,62)); d.text((152,y+26),m,font=f,fill='white'); y+=130
    im.save(O+name+'.jpg',quality=92)
bubbles('feedback',[(0,'Entry level sahi hai'),(1,'SL thoda neeche rakho'),(2,'Target realistic hai')],'Feedback')
bubbles('comments',[(0,'Accha setup, bhai'),(1,'Mera view alag hai'),(2,'Saath mein seekhte hain')],'Comments')
# 5 network
W,H=880,700; im=Image.new('RGB',(W,H),(12,16,24)); d=ImageDraw.Draw(im)
cx,cy=W/2,H/2+10; nodes=[(cx,cy)]
for i in range(6):
    a=i*math.pi/3-math.pi/2; nodes.append((cx+250*math.cos(a),cy+250*math.sin(a)))
edges=[(0,i) for i in range(1,7)]+[(i,i%6+1) for i in range(1,7)]+[(1,4),(2,5),(3,6)]
for a,b in edges: d.line([nodes[a],nodes[b]],fill=(52,211,153),width=5)
for i,(x,y) in enumerate(nodes):
    r=80 if i==0 else 62; d.ellipse([x-r,y-r,x+r,y+r],fill=(30,36,48),outline=(52,211,153),width=6); person(d,x,y+6,r*.62,cols[i%8])
im.save(O+'network.jpg',quality=92)
# 6 comment IN card
W,H=900,540; im=Image.new('RGB',(W,H),(20,20,26)); d=ImageDraw.Draw(im)
d.rectangle([0,0,W,96],fill=(32,32,40)); d.text((40,26),'Comments',font=inter(38,700),fill='white')
d.ellipse([40,150,130,240],fill=(110,110,125)); person(d,85,200,28,(30,30,36))
d.text((160,140),'aapka comment',font=inter(32,500),fill=(170,170,185))
d.text((160,178),'IN',font=arch(150),fill=G)
d.rounded_rectangle([170,410,730,494],42,fill=G); ctext(d,428,'ya DM karo',inter(44,800),(5,40,28),W)
im.save(O+'comment_in.jpg',quality=92); print('ok')
