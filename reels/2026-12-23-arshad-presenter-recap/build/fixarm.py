from PIL import Image, ImageFilter; import numpy as np, cv2
src=np.array(Image.open('/tmp/claude-0/s/192500004830/scratchpad/arshad_photos/7250bf3d-image.jpg').convert('RGB'))
rb=np.array(Image.open('cut/arm_isnet-general-use.png'))[:,:,3]
lum=src.astype(float)@[.299,.587,.114]
dark=(lum<115).astype(np.uint8)*255
# limit dark-key to chair region (below y=1000, x 20..1120)
dark[:950]=0; dark[1606:]=0
m=np.maximum(rb, dark)
m=(m>110).astype(np.uint8)*255
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
n,lab,st,_=cv2.connectedComponentsWithStats(m)
big=1+np.argmax(st[1:,cv2.CC_STAT_AREA]); m=np.where(lab==big,255,0).astype(np.uint8)
# fill holes
h,w=m.shape; ff=m.copy(); mask=np.zeros((h+2,w+2),np.uint8); cv2.floodFill(ff,mask,(0,0),255); m=m|cv2.bitwise_not(ff)
# keep soft rembg alpha for hair edges in head region, hard key elsewhere
a=m.astype(float)
top=rb.astype(float); a[:700]=np.minimum(a[:700], np.maximum(top[:700], 0)) if False else a[:700]
a[:700]=top[:700]  # hair: rembg soft alpha
a=cv2.GaussianBlur(a,(0,0),1.0); a[:700]=top[:700]
out=np.dstack([src,a.clip(0,255).astype(np.uint8)])
Image.fromarray(out).save('cut/arm.png')
im=Image.fromarray(out); bg=Image.new('RGB',im.size,(236,232,232)); bg.paste(im,(0,0),im); bg.resize((576,1024)).save('armchk.jpg',quality=85)
