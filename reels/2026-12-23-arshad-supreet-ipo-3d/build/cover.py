from PIL import Image,ImageDraw,ImageFont,ImageFilter
im=Image.open('fin/00396.jpg').convert('RGB').resize((1080,1920),Image.LANCZOS)
g=Image.new('L',(1,1920));[g.putpixel((0,y),int(235*min(1,max(0,(y-820)/420)))) for y in range(1920)]
im.paste((6,8,16),(0,0),g.resize((1080,1920)));d=ImageDraw.Draw(im)
F=lambda w,s:ImageFont.truetype(f'work/fonts/M{w}.ttf',s)
def t(y,s,sz,c,w=900):
    f=F(w,sz);x=(1080-d.textlength(s,font=f))/2;assert x>50,(s,x);d.text((x+4,y+5),s,font=f,fill=(0,0,0));d.text((x,y),s,font=f,fill=c)
t(985,'SUPREET CHEMICALS IPO',52,'#FFB82E',800)
t(1050,'₹14,910 lagao,',108,'#FFFFFF')
t(1185,'banenge ₹840?',108,'#FFB82E')
t(1350,'EXAMPLE · LISTING ₹150 PE',40,'#FFFFFF',800)
t(1415,'@arshad_76__',38,'#D0D4DE',600)
im.save('cover.jpg',quality=93);im.resize((360,640)).save('t/cv.jpg')
