"""reference frames -> web/wf: its caption band and big titles are painted out, picture made a little smaller so our heading fits above it. usage: cut.py lo hi"""
import subprocess,numpy as np,cv2,sys
LO,HI=int(sys.argv[1]),int(sys.argv[2])
S='/home/user/creator-watch/run28/DhdZP6Kva7D.mp4'; O='/home/user/arshad/r92/web/wf/'; cv2.setNumThreads(1)
p=subprocess.Popen(['ffmpeg','-v','error','-threads','1','-i',S,'-frames:v',str(HI+1),'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE); n=-1
def paint(f,a,b):
    k=lambda y0,y1:cv2.GaussianBlur(np.median(f[y0:y1],0).astype(np.float32)[None],(0,0),24)[0]
    t=np.linspace(0,1,b-a)[:,None,None]; f[a:b]=np.clip(k(a-8,a)*(1-t)+k(b,b+6)*t+np.random.normal(0,.6,(b-a,720,1)),0,255).astype(np.uint8)
X0,Y0,W,H=108,156,864,1536
while True:
    r=p.stdout.read(720*1280*3); n+=1
    if len(r)<720*1280*3 or n>HI: break
    if n<LO: continue
    f=np.frombuffer(r,np.uint8).reshape(1280,720,3).copy()
    b=400 if n<=73 else 368 if 126<=n<=163 else 368 if 814<=n<=899 else 196
    paint(f,104,b)
    if 424<=n<=524: paint(f,886,1094)
    g=cv2.resize(f,(W,H),interpolation=cv2.INTER_AREA if W<720 else cv2.INTER_LANCZOS4); g=cv2.addWeighted(g,1.35,cv2.GaussianBlur(g,(0,0),1.4),-.35,0)
    o=cv2.copyMakeBorder(g,Y0,1920-H-Y0,X0,1080-W-X0,cv2.BORDER_REFLECT_101)
    # outside the picture: only the smooth background colour of the edge
    e=cv2.copyMakeBorder(cv2.GaussianBlur(g,(0,0),14)[6:-6,6:-6],Y0+6,1920-H-Y0+6,X0+6,1080-W-X0+6,cv2.BORDER_REPLICATE); e=cv2.resize(cv2.GaussianBlur(cv2.resize(e,(270,480),interpolation=cv2.INTER_AREA),(0,0),9),(1080,1920),interpolation=cv2.INTER_CUBIC)
    m=np.zeros((1920,1080),np.float32); m[Y0+22:Y0+H-22,X0+22:X0+W-22]=1; m=cv2.GaussianBlur(m,(0,0),9)[...,None]
    o=np.clip(o*m+e*(1-m)+np.random.normal(0,.5,(1920,1080,1)),0,255).astype(np.uint8); cv2.imwrite(f'{O}{n:04d}.jpg',o,[cv2.IMWRITE_JPEG_QUALITY,92])
print(LO,HI,'ok')
