import re,subprocess,sys
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
FPS=30; A0,A1,B0=1.98,4.96,4.96; B1=B0+3.67; HIT=B1+1.25; E=B1+4.5; N=int(E*FPS)
only=eval(sys.argv[1]) if len(sys.argv)>1 else None
F=lambda s,w='Bold':ImageFont.truetype(f'/home/user/arshad/r133/web/fonts/Inter-{w}.otf',s)
P={int(m[0]):(float(m[1]),float(m[2])) for m in re.findall(r'^F (\d+) \S+ (\S+) (\S+)',open('v2/fr.log').read(),re.M)}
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
if not only: p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-framerate','30','-i','-','-c:v','libx264','-crf','13','-preset','medium','-pix_fmt','yuv420p','v2/pic.mp4'],stdin=subprocess.PIPE)
for i in(only or range(N)):
    t=i/FPS; im=Image.open(f'v2/fr/{i:04d}.png').convert('RGB').resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,55,2))
    a=grade(im)*VG+GR[i%6]; im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA')
    d=ImageDraw.Draw(im,'RGBA'); d.text((540,250),'@arshad_76__',font=F(27,'SemiBold'),fill=(255,255,255,120),anchor='mm')
    pill(im,540,395,'Jung mein sona badhta hai?',a=1 if t<A0-.2 else io(t,-1,A0),size=56)
    pill(im,540,395,'Is jung mein sona gira',a=io(t,2.75,A1),size=52)
    pill(im,858,400,'Jung se pehle','February 2026',a=io(t,B0+.3,B1),size=44)
    pill(im,858,400,'Saal ke end mein','December 2026',a=io(t,B1+.05,HIT-.38),size=44)
    pill(im,540,370,'Saal ke end mein','December 2026',a=io(t,HIT+.9,E+1),size=44)
    if t>=B0+.3 and i in P:
        px,py=P[i]; up=(lambda q:q*q*(3-2*q))(max(0,min(1,(t-B0-.3)/1.7))); dd=t-HIT; dn=(lambda q:q*q*(3-2*q))(max(0,min(1,(dd-.1)/.9))); v=5200*up-1600*dn; s='$'+format(int(round(v/10)*10),',d'); f=F(54,'ExtraBold'); w=d.textlength(s,font=f); y=max(330,py*1920-52); x=max(42+w,px*1080+w/2)
        G=Image.new('RGBA',im.size,(0,0,0,0)); g=ImageDraw.Draw(G); g.text((x,y+4),s,font=f,fill=(0,0,0,190),anchor='rm'); G=G.filter(ImageFilter.GaussianBlur(5)); im.alpha_composite(G); ImageDraw.Draw(im).text((x,y),s,font=f,fill='#ff5a4f' if dd>.1 else '#ffffff',anchor='rm')
    im=im.convert('RGB')
    if only: im.save(f'v2/c{i:04d}.jpg',quality=93)
    else: p.stdin.write(im.tobytes())
if not only: p.stdin.close(); p.wait()
print('COMP',N)
