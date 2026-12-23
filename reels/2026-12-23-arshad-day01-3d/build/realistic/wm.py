from PIL import Image,ImageDraw,ImageFont,ImageFilter
import os
F='../d3/web/fonts/'; bd=[f for f in os.listdir(F)]; print(bd)
f=ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-Bold.otf',40)
for n,o,wy in (('A','1_day1_street',1640),('D','2_rider_bike_closeup',1850),('C','3_corner_lean',1640),('B','4_share_market_screen',1800)):
    p=f'shot_{n}_1080.png'
    if not os.path.exists(p): continue
    a=Image.open(p).convert('RGBA'); s=Image.new('RGBA',a.size,(0,0,0,0)); ImageDraw.Draw(s).text((540,wy),'@arshad_76__',font=f,fill=(0,0,0,200),anchor='mm'); s=s.filter(ImageFilter.GaussianBlur(7)); a=Image.alpha_composite(a,s); ImageDraw.Draw(a).text((540,wy),'@arshad_76__',font=f,fill=(255,255,255,235),anchor='mm'); a.convert('RGB').save(f'preview_{o}.jpg',quality=95)
