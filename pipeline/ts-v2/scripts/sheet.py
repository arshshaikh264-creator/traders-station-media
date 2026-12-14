import sys,glob
from PIL import Image
v=sys.argv[1]; fs=sorted(glob.glob(f'stills/{v}_*.png'),key=lambda f:float(f.split('_')[1][:-4]));cols=7;rows=(len(fs)+cols-1)//cols
w,h=270,480;S=Image.new('RGB',(cols*w,rows*h))
for i,f in enumerate(fs): S.paste(Image.open(f).resize((w,h)),((i%cols)*w,(i//cols)*h))
S.save(f'stills/sheet{v}.jpg',quality=85)
