# full render + street plate + mask -> street.jpg, bike.png (cut-out), shadow.png (soft ground shadow), rider box
import sys,json,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
R='/tmp/claude-0/s/192500004830/scratchpad/real/'; W=sys.argv[2] if len(sys.argv)>2 else '1080'
SRC={'day1':('shot_A','A'),'closeup':('shot_D','D'),'market':('shot_B','B'),'lean':('shot_C','C')}
for k in sys.argv[1].split(','):
    f,n=SRC.get(k,(f'st_{k}',k)); F=Image.open(R+f'{f}_1080.png').convert('RGB'); P=Image.open(R+f'plate_{n}_{W}.png').convert('RGB').resize(F.size); a=np.asarray(Image.open(R+f'mask_{n}_{W}.png').convert('RGBA').resize(F.size))[...,3].astype(np.float32)/255
    lab,m=nd.label(a>.35); sz=nd.sum(np.ones_like(a),lab,range(1,m+1)); big=lab==(1+int(np.argmax(sz))); a=np.where(nd.binary_dilation(big,iterations=3),a,0); a=np.clip((a-.08)/.92,0,1)
    f_,p=np.asarray(F,np.float32),np.asarray(P,np.float32); L=lambda x:x@np.array([.3,.59,.11],np.float32); g=lambda x,s:nd.gaussian_filter(x,s)
    solid=nd.binary_dilation(a>.02,iterations=2); w=(~solid).astype(np.float32); r=np.clip((g(L(f_)*w,5)+1)/(g(L(p)*w,5)+1),.12,1)
    ys,xs=np.where(a>.5); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max(); H=y1-y0; yy,xx=np.mgrid[0:1920,0:1080]
    fade=np.clip((yy-(y0+.45*H))/(.2*H),0,1)*np.clip(1-(np.hypot((xx-(x0+x1)/2)/(1.1*(x1-x0)+.35*H),(yy-y1+.08*H)/(.45*H))-.6)/.4,0,1)
    sh=(1-r)*fade; sh[sh<.04]=0; sh=g(sh,2)
    P.save(f'assets/prep/{k}_street.png'); Image.fromarray(np.dstack([f_,a*255]).astype(np.uint8),'RGBA').save(f'assets/prep/{k}_bike.png'); z=np.zeros((1920,1080,4),np.uint8); z[...,3]=sh*255; Image.fromarray(z,'RGBA').save(f'assets/prep/{k}_shadow.png')
    j=json.load(open('assets/riders.json')) if __import__('os').path.exists('assets/riders.json') else {}; j[k]=[round(float(v),4) for v in (x0/1080,y0/1920,x1/1080,y1/1920)]; json.dump(j,open('assets/riders.json','w')); print(k,j[k],'shadow max',sh.max().round(2))
