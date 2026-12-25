import glob
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mk68.py').read(); exec(src[:src.index('def scout(')])
O=S+'r71/ts/web/img/'
def poly(d,W,H):
    ct(d,W/2,28,'POLY MEDICURE',arch(72),W_); ct(d,W/2,118,'JULY SE SEPTEMBER 2026, EK SAAL PEHLE SE',inter(30),MUT)
    d.rounded_rectangle([170,190,400,450],14,fill=G); d.rounded_rectangle([500,424,730,450],8,fill=RD)
    ct(d,285,280,'+31%',arch(80),BG); ct(d,615,315,'+3%',arch(92),RD); ct(d,285,465,'REVENUE',arch(44),W_); ct(d,615,465,'PROFIT',arch(44),W_)
card('r71','poly',900,560,poly)
def norec(d,W,H): ct(d,W/2,60,'YE KOI SALAH',arch(110),W_); ct(d,W/2,200,'NAHI HAI',arch(170),RD); ct(d,W/2,430,'Sirf samajhne ke liye',inter(46),GOLD)
card('r71','norec',900,560,norec)
def claim(d,W,H): ct(d,W/2,50,'NEXT MULTIBAGGER?',arch(78),W_); ct(d,W/2,190,'CLAIM',arch(190),RD); ct(d,W/2,430,'CONFIRM NAHI HUA',arch(80),GOLD)
card('r71','claim',900,560,claim)
def four(d,W,H):
    ct(d,W/2,30,'4 CHEEZEIN DEKHO',arch(84),GOLD)
    for i,t in enumerate(['SALES GROWTH','MARGIN','CAPACITY','EXPORT']):
        y=160+i*95; d.ellipse([170,y,240,y+70],fill=G); ct(d,205,y+10,str(i+1),arch(46),BG); d.text((280,y+4),t,font=arch(62),fill=W_)
card('r71','four',900,560,four)
def exp2(d,W,H):
    ct(d,W/2,28,'EXPORT',arch(84),W_); ct(d,W/2,126,'Bain ka andaaza',inter(34),MUT)
    d.rounded_rectangle([190,330,390,450],12,fill=BL); d.rounded_rectangle([510,210,710,450],12,fill=G)
    ct(d,290,350,'$4B',arch(72),BG); ct(d,610,290,'$8B',arch(92),BG); ct(d,290,465,'FY25',arch(44),W_); ct(d,610,465,'2030',arch(44),W_)
card('r71','exp2',900,560,exp2)
card('r71','andaz',900,560,two('DHYAAN RAKHO',('YE HAI','ANDAAZA'),('YE NAHI','GUARANTEE'),'Bain report ka anumaan',G,RD))
fs=[f for f in ['mig125','imp98','chn86','slw95','pmd77','exp59','mii65','res77','fin50','news','hosp','pli','poly','norec','claim','four','exp2','andaz']]
import os; W0=Image.new('RGB',(6*380,3*260),(60,60,60))
for i,n in enumerate(fs):
    f=O+n+'.jpg'; f=f if os.path.exists(f) else sorted(glob.glob(O+n.rstrip('0123456789')+'*.jpg'))[-1]
    im=Image.open(f).convert('RGB'); im.thumbnail((370,250)); W0.paste(im,(i%6*380,i//6*260))
W0.save(S+'r71/imgs.jpg')
