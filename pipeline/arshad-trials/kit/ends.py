"""python3 ends.py <reelDir>: count clip frames and show the first and last frames of each, to catch the creator's next or previous picture"""
import json,os,sys
from PIL import Image
R=sys.argv[1];L={k:len(os.listdir(f'{R}/web/clip/{k}')) for k in sorted(os.listdir(R+'/web/clip'))};json.dump(L,open(R+'/web/clips.json','w'));W=Image.new('RGB',(10*180,len(L)*115))
for r,k in enumerate(L):
    for c,i in enumerate([1,2,4,7,12,L[k]//2,L[k]-9,L[k]-5,L[k]-2,L[k]]):
        im=Image.open(f'{R}/web/clip/{k}/{i:03d}.jpg');im.thumbnail((178,113));W.paste(im,(c*180,r*115))
W.save(R+'/stills/ends.jpg');print(L)
