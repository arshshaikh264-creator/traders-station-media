import os
import re,subprocess,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FPS=30; T1,T2,T3,T4,E=3.10,6.06,7.84,10.22,20.0; N=int(E*FPS)
FR=os.environ.get('FR','v3/fr')
only=eval(sys.argv[1]) if len(sys.argv)>1 else None
F=lambda s,w='Bold':ImageFont.truetype(f'/home/user/arshad/r133/web/fonts/Inter-{w}.otf',s)
P={int(m[0]):tuple(map(float,m[1:])) for m in re.findall(r'^F (\d+) \S+ (\S+) (\S+) (\S+) (\S+) (\S+) (\S+) (\S+)',open(os.environ.get('LG','v3/fr.log')).read(),re.M)}
yy,xx=np.mgrid[0:1920,0:1080]; VG=(1-.30*np.clip((((xx-540)/760)**2+((yy-900)/1250)**2),0,1)**1.6)[...,None].astype(np.float32)
rg=np.random.default_rng(3); GR=[rg.normal(0,2.0,(1920,1080,1)).astype(np.float32) for _ in range(6)]
def grade(im):
    a=np.asarray(im,np.float32).copy(); r,g,b_=a[...,0],a[...,1],a[...,2]; m=np.clip((r-np.maximum(g,b_)-45)/50,0,1)*np.clip(1-(np.abs(g-b_)-10)/16,0,1); k=1-.55*m; a[...,1]*=k; a[...,2]*=k; hi=np.clip(a-188,0,255)*3.2; s=Image.fromarray(np.clip(hi,0,255).astype(np.uint8)).resize((270,480),Image.BILINEAR)
    b=sum(np.asarray(s.filter(ImageFilter.GaussianBlur(r)).resize((1080,1920),Image.BICUBIC),np.float32)*w for r,w in((4,.16),(14,.15)))
    return 255-(255-a)*(255-np.clip(b,0,255))/255
def pill(im,cx,cy,t,sub=None,a=1,size=50,col='#ffffff',dy=0):
    if a<=0: return
    cy+=int(18*(1-a)); L=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(L); f=F(size); g=F(int(size*.60),'SemiBold'); w=max(d.textlength(t,font=f),d.textlength(sub,font=g) if sub else 0)+size*1.15; h=size*1.72+(size*.72 if sub else 0)
    sh=Image.new('L',im.size,0); ImageDraw.Draw(sh).rounded_rectangle((cx-w/2,cy-h/2+12,cx+w/2,cy+h/2+12),22,fill=150); box=(int(max(0,cx-w/2-60)),int(cy-h/2-60),int(min(1080,cx+w/2+60)),int(cy+h/2+80)); shc=sh.crop(box).filter(ImageFilter.GaussianBlur(20)); S=Image.new('RGBA',im.size,(0,0,0,0)); S.paste(Image.new('RGBA',shc.size,(0,0,0,255)),box[:2],shc)
    d.rounded_rectangle((cx-w/2,cy-h/2,cx+w/2,cy+h/2),20,fill=(8,11,20,214),outline=(255,255,255,38),width=2)
    d.text((cx,cy-(size*.38 if sub else 0)),t,font=f,fill=col,anchor='mm')
    if sub: d.text((cx,cy+size*.62),sub,font=g,fill='#b9c3d3',anchor='mm')
    L=Image.alpha_composite(S,L); L.putalpha(L.getchannel('A').point(lambda v:int(v*a))); im.alpha_composite(L)
io=lambda t,a,b,d=.18:(lambda q:1-(1-q)**2)(max(0,min(1,(t-a)/d,(b-t)/d)))
def tx(im,x,y,s,sz,col='#ffffff',an='mm'):
    f=F(sz,'ExtraBold'); w=ImageDraw.Draw(im).textlength(s,font=f); x=max(45+(w/2 if an=='mm' else w),min(1035-(w/2 if an=='mm' else 0),x)); G=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(G).text((x,y+4),s,font=f,fill=(0,0,0,200),anchor=an); im.alpha_composite(G.filter(ImageFilter.GaussianBlur(5))); ImageDraw.Draw(im).text((x,y),s,font=f,fill=col,anchor=an)
import json
D=json.load(open('v3/nifty.json')); 
if not only: p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-framerate','30','-i','-','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p','v3/pic.mp4'],stdin=subprocess.PIPE)
for i in(only or range(N)):
    t=i/FPS; im=Image.open(f'{FR}/{i:04d}.png').convert('RGB').resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.8,70,2))
    a=grade(im)*VG+GR[i%6]; im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
    ImageDraw.Draw(im,'RGBA').text((540,250),'@arshad_76__',font=F(27,'SemiBold'),fill=(255,255,255,120),anchor='mm')
    pill(im,540,395,'Mother of All Bombs','MOAB, 3D model',a=1 if t<T1-.2 else io(t,-1,T1),size=56)
    q=P.get(i)
    if T1+.72<=t<T1+1.75 and q: k=max(0,min(1,(t-T1-.52)/.55)); tx(im,q[0]*1080,max(345,q[1]*1920-50),f'{round(30*k*k*(3-2*k))} feet',60)
    if t>4.3 and t<T2: k=min(1,(t-4.35)/1.1); pill(im,760 if t<T1+1.75 else 540,395,f'{int(round(9800*(1-(1-k)**3)/10)*10):,} kilo',a=io(t,4.35,T2),size=54)
    pill(im,540,395,'Iran par yahi gira','Khabar: 1 January 2027',a=io(t,T2+.1,T3),size=52)
    pill(im,540,395,'Nuclear bomb NAHI hai',a=io(t,T3+.35,T4),size=54)
    pill(im,540,395,'Ab paise ki baat',a=io(t,T4+.1,11.8),size=54)
    pill(im,540,395,'Nifty: pichhli jang','27 February se 31 December 2026',a=io(t,11.95,E+1),size=46)
    if q and T4+.9<t<11.86: tx(im,q[4]*1080+30,q[5]*1920-85,'25,179',50)
    if q and (14.86<=t<16.5 or t>=18.62): tx(im,q[4]*1080,q[5]*1920-52,'25,179',42)
    if q and 13.5<=t<14.86: tx(im,q[0]*1080+40,q[1]*1920-85,f'{int(q[6]):,}',56,'#ff6a5f')
    if q and 15.3<t<16.5: tx(im,q[0]*1080+60,q[1]*1920-60,'22,331',46,'#ff6a5f')
    if q and 16.5<=t<18.62: tx(im,q[0]*1080,q[1]*1920-85,f'{int(q[6]):,}',56,'#4be37f' if q[6]>=25179 else '#ffffff')
    if t>18.95 and q: tx(im,q[2]*1080-40,q[3]*1920-120,'25,310',54,'#4be37f')
    if t>=18.62 or 14.86<=t<16.5: tx(im,540,490,'NSE Nifty 50, har 5ve din ka close. Bars 18,000 se shuru. Education only.',23,'#d8dce6')
    im=im.convert('RGB')
    if only: im.save(f'v3/c{i:04d}.jpg',quality=93)
    else: p.stdin.write(im.tobytes())
if not only: p.stdin.close(); p.wait()
print('COMP',N)
