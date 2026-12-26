# reference reel's own icons (cut out, mascot left out) -> short pop-in clips on our dark background
import math,os
from PIL import Image,ImageFilter,ImageDraw
I='/home/user/creator-watch/dl/manav/ic/r_'; W=900
def bg(c):
    b=Image.new('RGBA',(W,W),(9,18,13,255)); g=Image.new('RGBA',(W,W),(0,0,0,0)); ImageDraw.Draw(g).ellipse((150,150,750,750),fill=c+(150,)); b.alpha_composite(g.filter(ImageFilter.GaussianBlur(120))); return b
G=(30,120,60);R=(130,35,25)
C=dict(likes=(G,[('heart',235,330,300,.1),('chat',660,330,300,.5),('star',450,660,260,1.0)]),
 nojeal=(R,[('jeal',450,190,215,.05),('comp',450,450,215,.75),('ego',450,715,230,1.7)]),
 lift=(G,[('arrO',200,560,330,.1),('arrG',450,430,460,.4),('arrG',700,560,330,.7)]),
 crowd=(G,[('up',450,430,360,.9),('pO',130,560,180,.1),('pG',200,270,180,.25),('pP',700,270,180,.4),('pG2',775,560,180,.55),('pG',330,760,170,.7),('pO',575,760,170,.8)]),
 solo=(R,[('pO',240,470,300,.1),('down',620,440,420,.5)]),
 link=(G,[('plane',450,320,400,.1),('cbar',450,690,150,.7)]),
 ideas=(G,[('bulb',270,430,340,.1),('chat',640,430,340,.5)]))
def back(p): p=min(1,max(0,p)); return 1+2.4*(p-1)**3+1.4*(p-1)**2
for n,(c,L) in C.items():
    d=f'web/clip/{n}'; os.makedirs(d,exist_ok=True); B=bg(c); im={e[0]:Image.open(I+e[0]+'.png').convert('RGBA') for e in L}
    for f in range(90):
        o=B.copy(); t=f/30
        for k,(nm,x,y,h,t0) in enumerate(L):
            p=back((t-t0)/.35)
            if t<=t0 or p<=.02: continue
            s=h*p/im[nm].height; q=im[nm].resize((max(1,int(im[nm].width*s)),max(1,int(im[nm].height*s))),Image.LANCZOS); yy=int(y+8*math.sin(t*2.2+k)); o.alpha_composite(q,(max(0,int(x-q.width/2)),max(0,int(yy-q.height/2))))
        o.convert('RGB').save(f'{d}/{f+1:03d}.jpg',quality=93)
