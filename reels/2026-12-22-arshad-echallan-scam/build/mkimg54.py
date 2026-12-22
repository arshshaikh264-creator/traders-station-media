# crops from the reference reel DhP-PcON4O3 (no creator face; fake SMS link blurred)
from PIL import Image, ImageFilter
SRC='/tmp/claude-0/s/192500004830/scratchpad/ref_DhP9/full/'; O='/tmp/claude-0/s/192500004830/scratchpad/r54/ts/web/img/'
C={'sms':(5,(100,224,626,917)),'official':(9,(74,217,648,700)),'scammer':(19,(63,195,658,577)),'notif':(24,(60,190,662,1017)),
 'hacker':(27,(72,666,649,1000)),'trust':(41,(63,100,655,1006)),'people':(51,(69,190,651,1006)),'fear':(56,(67,94,653,944)),
 'relative':(59,(67,195,653,1010)),'police':(62,(165,195,554,988)),'breath':(77,(0,250,720,900)),'reverify':(81,(60,206,664,899)),
 'flight':(91,(67,217,648,665)),'bank':(97,(67,340,648,843)),'h1930':(100,(69,452,651,966))}
for n,(t,b) in C.items():
    im=Image.open(f'{SRC}t{t}.png').convert('RGB')
    if n=='sms':  # obscure the scam link
        r=(100,775,626,917); im.paste(im.crop(r).filter(ImageFilter.GaussianBlur(14)),r[:2])
    im=im.crop(b); im=im.resize((int(im.width*1.5),int(im.height*1.5)),Image.LANCZOS)
    im.save(O+n+'.jpg',quality=90)
print('ok')
