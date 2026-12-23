import sys
from rembg import remove, new_session
from PIL import Image
P='/tmp/claude-0/s/192500004830/scratchpad/arshad_photos/'
s=new_session(sys.argv[1])
for f,o in [("7250bf3d-image.jpg","arm")]:
    im=Image.open(P+f).convert('RGB')
    out=remove(im,session=s,post_process_mask=True)
    out.save(f'cut/{o}_{sys.argv[1]}.png'); print(o,out.size)
