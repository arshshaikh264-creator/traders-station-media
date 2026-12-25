# r68 v3: the reference's own images (user: "use the images used in reference"); reel creator and other creators' faces left out
from PIL import Image,ImageFilter
import json
S='/tmp/claude-0/s/192500004830/scratchpad/'
B={'scoutref':('scout',(109,48,611,331)),'inforef':('info',(75,29,645,346)),'whatref':('what',(74,88,646,318)),'head':('head',(74,74,646,391)),'govtref':('coll',(64,914,357,1091)),'etref':('coll',(62,549,358,892))}
ims=[]
for n,(src,b) in B.items():
    im=Image.open(f'{S}ref_DhVV/m_{src}.png').crop(b); k=1100/im.width if im.width>im.height else 900/im.height
    im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2,90,2)); ims.append(im)
    for r in ('r68','r168'): im.save(f'{S}{r}/ts/web/img/{n}.jpg',quality=93)
W=Image.new('RGB',(3*560,2*480),(60,60,60))
for i,im in enumerate(ims): t=im.copy(); t.thumbnail((550,470)); W.paste(t,(i%3*560,i//3*480))
W.save(S+'r68/refs.jpg')
P=lambda a,b,n,h=560:['pic',a,b,n,540,930,h]
body=[P(.1,1.49,'sansad',570),P(1.54,3.37,'govtref',500),P(3.42,5.2,'govtref',555),P(5.35,7.2,'nodate'),P(7.25,9.2,'head',520),P(9.4,11.0,'inforef',490),P(11.05,12.6,'inforef',525),P(12.8,15.32,'whatref',380),P(15.37,17.4,'rate',540),
 P(17.55,19.24,'example'),P(19.29,21.1,'example',504),P(21.3,24.5,'p2p'),P(24.75,27.2,'whopays'),P(27.4,29.45,'daam'),P(29.5,31.2,'daam',504),P(31.45,33.0,'zero',540),P(33.05,34.35,'etref',600),P(34.5,36.7,'hold'),P(36.75,38.25,'hold',504),P(38.5,41.2,'poll'),['follow',41.3,None]]
ns={}; exec(open(S+'r168/ts/spec.py').read(),ns); hk=ns['HOOKE']['A']
for e in hk:
    if e[3].startswith('scout'): e[6]=530 if e[1]>2 else 480; e[3]='scoutref'
open(S+'r168/ts/spec.py','a').write(f"\nHOOKE['A']={hk!r}\nBODYE={body!r}\n")
ns={}; exec(open(S+'r68/ts/spec.py').read(),ns); H=ns['HOOKE']
for V in H:
    for e in H[V]:
        if e[3].startswith('scout'): e[3]='scoutref'; e[6]=520
open(S+'r68/ts/spec.py','a').write(f"\nHOOKE={H!r}\nBODYE={body!r}\n")
# etref: keep only the phone/QR photo and the complete bottom line (clipped text and tag removed)
C=Image.open(S+'ref_DhVV/m_coll.png'); ph=C.crop((63,618,314,785)); st=C.crop((62,854,358,892))
w=1000; ph=ph.resize((w,round(ph.height*w/ph.width)),Image.LANCZOS); st=st.resize((w,round(st.height*w/st.width)),Image.LANCZOS)
o=Image.new('RGB',(w,ph.height+st.height)); o.paste(ph,(0,0)); o.paste(st,(0,ph.height)); o=o.filter(ImageFilter.UnsharpMask(2.2,90,2))
for r in ('r68','r168'): o.save(f'{S}{r}/ts/web/img/etref.jpg',quality=93)
# inforef: the "capped at Rs 15" labels had no source, so they are painted out
from PIL import ImageDraw
im=Image.open(S+'r168/ts/web/img/inforef.jpg'); d=ImageDraw.Draw(im)
for b in ((1008,240,1099,302),(905,331,1088,356),(985,350,1088,384)): d.rectangle(b,fill=im.getpixel((1094,316)))
for r in ('r68','r168'): im.save(f'{S}{r}/ts/web/img/inforef.jpg',quality=95)
