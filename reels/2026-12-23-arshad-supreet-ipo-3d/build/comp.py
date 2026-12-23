"""comp.py framesdir out.mp4 [step]: scale 3D frames to 1080x1920, add grade + captions, mux audio"""
import sys,os,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
H='work';fd,out=sys.argv[1:3];st=int(sys.argv[3]) if len(sys.argv)>3 else 1
F=lambda w,s:ImageFont.truetype(f'{H}/fonts/M{w}.ttf',s)
W,HH=1080,1920;HI=(255,194,71);WH=(255,255,255)
# (label, [(word,start)...], end)
C=[("IPO · SUPREET CHEMICALS","Chemical:0 sector:.4 ka:.8 naya:.9 IPO!:1.3",1.9),("IPO · SUPREET CHEMICALS","Ek:2.0 share,:2.3 sirf:2.6 ₹142!:2.9",4.05),
("RETAIL · 1 LOT","Lekin:4.1 1:4.5 lot:4.7 ke:5.0 liye:5.1",5.2),("RETAIL · 1 LOT","lagenge:5.2 ₹14,910:5.6",7.25),("EXAMPLE · CHARGES SE PEHLE","Aur:7.3 maan:7.5 lo,:7.8 listing:8.1",8.5),("EXAMPLE · CHARGES SE PEHLE","₹150:8.5 pe:9.0 hui...:9.1",9.65),
("EXAMPLE · CHARGES SE PEHLE","toh:9.7 banenge:9.9 sirf:10.3 ₹840?:10.7",11.75),("SOCHNE WALI BAAT","Phir:11.95 bhi,:12.2 is:12.7 IPO:13.0 ki:13.3",13.5),("SOCHNE WALI BAAT","itni:13.5 charcha:13.9 kyun?:14.2",14.9),
("SPECIALTY CHEMICALS · VAPI","Naam:15.1 hai,:15.4",15.6),("SPECIALTY CHEMICALS · VAPI","Supreet:15.6 Chemicals:16.1",16.78),("KAHAN USE HOTA HAI","Iske:16.85 chemicals:17.2 lagte:17.6 hain:17.9",18.0),("KAHAN USE HOTA HAI","dawaiyon:18.0 mein,:18.6",18.8),("KAHAN USE HOTA HAI","kapdon:18.8 ke:19.2 rang:19.4 mein:19.6",19.8),("KAHAN USE HOTA HAI","aur:19.8 pesticides:20.2 mein:20.8",21.08),
("PRICE BAND","Price:21.1 band,:21.4 ₹134:21.9",22.9),("PRICE BAND","se:22.9 ₹142:23.2",24.4),("7 BUNDLES × 15 SHARES","1:24.5 lot:24.8 mein,:25.0 105:25.3 shares:25.9",26.32),
("EXAMPLE · ₹150 − ₹142","Har:26.4 share:26.7 par:27.0 ₹8,:27.2",28.05),("EXAMPLE · CHARGES SE PEHLE","yaani:28.1 poore:28.6 lot:28.9 par:29.1 ₹840:29.3",30.05),("EXAMPLE · ₹840 ÷ ₹14,910","Matlab,:30.1 sirf:30.4 5.63%!:30.8",32.7),("COMPANY KE NUMBERS","Ab:32.8 asli:33.1 twist:33.6 dekho!:33.9",34.5),
("NET PROFIT · FY24","FY24:34.7 mein:35.6 profit:35.7 tha:36.1",36.4),("NET PROFIT · FY24","₹25.59:36.4 crore:37.6",38.08),("NET PROFIT · FY26","Aur:38.1 FY26:38.4 mein,:39.2 seedha:39.4",40.0),("NET PROFIT · FY26","₹58.22:40.0 crore!:41.2",41.75),("FY24 SE FY26","Yaani:41.8 2:42.1 saal:42.4 mein:42.7",43.0),("ZYADATAR UCHAAL FY25 MEIN AAYA","127%:43.0 growth!:44.4",44.65),
("RISK · CHART SIRF EXAMPLE HAI","Par:44.7 yaad:44.9 rakho,:45.2",45.6),("RISK · CHART SIRF EXAMPLE HAI","listing:45.6 neeche:46.0 bhi:46.3",46.4),("RISK · CHART SIRF EXAMPLE HAI","khul:46.4 sakti:46.6 hai:47.0",47.5),("IPO WINDOW · 22–24 DEC 2026","IPO:47.6 24:48.0 December:48.4",48.8),("IPO WINDOW · 22–24 DEC 2026","tak:48.8 khula:48.9 hai:49.1",49.55),
("AAPKI CHOICE","Apply,:49.6 ya:50.2 avoid?:50.4",51.05),("AAPKI CHOICE","Faisla:51.1 aapka:51.6",52.15),("ROZ KA IPO HISAAB","Comment:52.2 karke:52.6 batao,:52.8",53.2),("ROZ KA IPO HISAAB","aur:53.2 follow:53.4 karo!:53.7",55.1)]
L=[(l,[(w[:w.rindex(':')],float(w[w.rindex(':')+1:])) for w in s.split()],e) for l,s,e in C]
g=np.zeros((HH,W,4),np.uint8);y=np.arange(HH);a=np.clip((y-1080)/420,0,1)**1.2*.86+np.clip((260-y)/260,0,1)*.45;g[...,3]=(a*255)[:,None];g[...,:3]=(5,6,11);G=Image.fromarray(g)
yy,xx=np.mgrid[0:HH,0:W];v=1-.20*np.clip(((xx/W-.5)**2*1.6+(yy/HH-.45)**2*1.3)*2,0,1);V=v[...,None].astype('f4')
cache={}
def cap(i,k):
    if (i,k) in cache: return cache[i,k]
    l,w,e=L[i];z=78;f=F(900,z);sp=lambda f:f.getlength(' ')
    tot=lambda f:sum(f.getlength(x) for x,_ in w)+sp(f)*(len(w)-1)
    while tot(f)>920: z-=2;f=F(900,z)
    im=Image.new('RGBA',(W,HH));sh=Image.new('RGBA',(W,HH));d=ImageDraw.Draw(im);ds=ImageDraw.Draw(sh);x=72
    d.rectangle((72,1263,77,1291),fill=(225,6,0));d.text((92,1277),l,font=F(800,27),fill=HI,anchor='lm')
    for j,(s,_) in enumerate(w):
        ds.text((x,1352+4),s,font=f,fill=(0,0,0,210),anchor='lm');d.text((x,1352),s,font=f,fill=HI if j==k else WH,anchor='lm');x+=f.getlength(s)+sp(f)
    d.text((72,1428),'@arshad_76__',font=F(800,30),fill=(205,208,216),anchor='lm')
    sh=sh.filter(ImageFilter.GaussianBlur(8));sh.alpha_composite(im)
    if len(cache)>40: cache.clear()
    cache[i,k]=sh;return sh
D=Image.new('RGBA',(W,HH));ImageDraw.Draw(D).text((72,1476),'Educational only, not investment advice.',font=F(600,25),fill=(190,194,204),anchor='lm')
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r',str(30/st),'-i','-','-i','work/mix.wav','-map','0:v','-map','1:a','-vf','unsharp=5:5:0.45,format=yuv420p','-c:v','libx264','-profile:v','high','-preset','medium' if st==1 else 'veryfast','-crf','16','-r','30','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-ar','48000','-b:a','256k','-t','55','-movflags','+faststart',out],stdin=subprocess.PIPE)
only=os.environ.get('F');rg=[int(x) for x in only.split(',')] if only else range(0,1650,st)
for f in rg:
    q=f'{fd}/{f:05d}.jpg'
    im=Image.open(q).convert('RGB').resize((W,HH),Image.LANCZOS) if os.path.exists(q) else Image.new('RGB',(W,HH))
    im=Image.fromarray((np.asarray(im,'f4')*V).astype('u1')).convert('RGBA');im.alpha_composite(G);t=f/30+.05
    i=next((i for i,(l,w,e) in enumerate(L) if t<e),None)
    if i is not None and t>=L[i][1][0][1]-.02: k=max([j for j,(s,a) in enumerate(L[i][1]) if a<=t] or [0]);im.alpha_composite(cap(i,k))
    im.alpha_composite(D);im=im.convert('RGB')
    if only: im.save(f't/cap_{f}.jpg')
    else: p.stdin.write(im.tobytes())
p.stdin.close();p.wait()
