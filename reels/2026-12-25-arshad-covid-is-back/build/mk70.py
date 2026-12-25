# r70 cards: headline, map and photo cards cropped from the reference (no creator face) + own cards
import subprocess
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/mk68.py').read(); exec(src[:src.index('def scout(')])
O=S+'r70/ts/web/img/'; Fr=lambda t:Image.open(S+f'ref_DhXW/f{t}.png').convert('RGB')
import numpy as np
def crop(n,t,b):
    im=Fr(t).crop(b); k=1000/im.width; im.resize((1000,round(im.height*k)),Image.LANCZOS).save(O+n+'.jpg',quality=94); print(n,im.size)
# boxes found from the sheet (sheet scale 480/1080), inset 3 px
crop('variant','9',(122,56,971,533)); crop('spike','15',(112,180,970,512)); crop('map','19',(78,106,994,622)); crop('kit','22',(112,47,970,561)); crop('symp','27',(112,302,970,1602)); crop('ward','35',(122,73,977,549)); crop('sev','39',(112,102,970,567)); crop('five','48',(112,423,970,1500))
crop('head','5',(112,150,970,466)) if __import__('os').path.exists(S+'ref_DhXW/f5.png') else None
s=Image.open(O+'symp.jpg'); W,H=s.size; s.crop((0,0,W,int(H*.428))).save(O+'symp1.jpg',quality=94); s.crop((0,int(H*.693),W,int(H*.93))).save(O+'symp2.jpg',quality=94)
s=Image.open(O+'five.jpg'); W,H=s.size; s.crop((60,int(H*.395),W-60,int(H*.725))).save(O+'five1.jpg',quality=94); s.crop((60,int(H*.727),W-60,int(H*.955))).save(O+'five2.jpg',quality=94)
def sofa(d,W,H):
    d.rounded_rectangle([170,30,730,330],22,fill=(60,68,84)); d.rounded_rectangle([190,50,710,310],12,fill=(10,12,18)); d.polygon([(405,115),(405,245),(515,180)],fill=RD)
    d.rectangle([420,330,480,352],fill=(60,68,84)); d.rounded_rectangle([340,350,560,364],7,fill=(60,68,84))
    ct(d,W/2,385,'MOVIE YA SERIES',arch(76),W_); ct(d,W/2,485,'Dekhne ka plan hai?',inter(44),GOLD)
def vum(d,W,H): ct(d,W/2,30,'WHO',arch(150),BL); ct(d,W/2,215,'VARIANT UNDER',arch(90),W_); ct(d,W/2,315,'MONITORING',arch(110),GOLD); ct(d,W/2,470,'19 November 2026 se',inter(44),W_)
card('r70','vum',900,560,vum)
card('r70','sofa',900,560,sofa)
def name(d,W,H): ct(d,W/2,40,'NAYE VARIANT KA NAAM',arch(58),W_); ct(d,W/2,150,'PJ.2.1',arch(210),RD); ct(d,W/2,400,'PERIJOVE',arch(110),GOLD)
card('r70','name',900,560,name)
def risk(d,W,H): ct(d,W/2,30,'WHO KA RISK LEVEL',arch(62),W_); ct(d,W/2,130,'LOW',arch(250),G); ct(d,W/2,410,'KAM',arch(70),G); ct(d,W/2,500,'Data abhi seemit hai',inter(36),MUT)
card('r70','risk',900,560,risk)
def nosym(d,W,H): ct(d,W/2,40,'NAYA YA ALAG SYMPTOM',arch(62),W_); ct(d,W/2,160,'NAHI MILA',arch(150),G); ct(d,W/2,380,'ABHI TAK',arch(80),GOLD)
card('r70','nosym',900,560,nosym)
card('r70','party',900,560,two('NEW YEAR PARTY?',('PEHLE','KHABAR'),('PHIR','PARTY'),'Bheed mein dhyaan rakho',RD,G))
card('r70','pvp',900,560,two('KYA SAHI HAI?',('YE NAHI','PANIC'),('YE KARO','SAMBHAL'),'Precaution zaroori hai',RD,G))
card('r70','news',900,560,two('KIS PAR BHAROSA?',('FORWARD','NAHI'),('OFFICIAL','HAAN'),'WHO aur sarkari update dekho',RD,G))
def share(d,W,H): d.polygon([(330,60),(620,170),(330,280),(385,170)],fill=BL); ct(d,W/2,325,'SHARE KARO',arch(110),W_); ct(d,W/2,465,'Parivaar aur doston ke saath',inter(42),GOLD)
card('r70','share',900,560,share)
import glob
fs=[f for f in sorted(glob.glob(O+'*.jpg'))]; Wd=Image.new('RGB',(7*360,4*340),(60,60,60))
for i,f in enumerate(fs): im=Image.open(f).convert('RGB'); im.thumbnail((350,330)); Wd.paste(im,(i%7*360,i//7*340))
Wd.save(S+'r70/imgs.jpg'); print([f.split('/')[-1][:-4] for f in fs])
