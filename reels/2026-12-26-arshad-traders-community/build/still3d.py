# 3D cover picture -> short clip with a slow push-in on our dark background
import sys,os
from PIL import Image,ImageFilter
n=sys.argv[1]; im=Image.open(f'web/img/c_{n}.png').convert('RGBA'); im=im.crop(im.getbbox()); W=H=900; k=min(820/im.width,820/im.height); os.makedirs(f'web/clip/{n}',exist_ok=True)
bg=Image.new('RGBA',(W,H),(9,18,13,255)); g=Image.new('RGBA',(W,H),(0,0,0,0)); from PIL import ImageDraw; ImageDraw.Draw(g).ellipse((150,150,750,750),fill=(30,120,60,150)); bg.alpha_composite(g.filter(ImageFilter.GaussianBlur(120)))
for i in range(60):
    z=k*(.93+.07*i/59); o=im.resize((int(im.width*z),int(im.height*z)),Image.LANCZOS); f=bg.copy(); f.alpha_composite(o,((W-o.width)//2,(H-o.height)//2)); f.convert('RGB').save(f'web/clip/{n}/{i+1:03d}.jpg',quality=92)
