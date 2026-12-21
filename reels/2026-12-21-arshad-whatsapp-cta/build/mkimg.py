from PIL import Image, ImageDraw, ImageFont, ImageFilter
F='/tmp/claude-0/s/192500004830/scratchpad/tsa/web/fonts/'; O='/tmp/claude-0/s/192500004830/scratchpad/r46/ts/web/img/'
inter=lambda s: ImageFont.truetype(F+'Inter.ttf', s); arch=lambda s: ImageFont.truetype(F+'Archivo.ttf', s)
def font_w(f, w):
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
def bubbles(name, msgs, out=False, header='Direct messages', W=860, bg=(18,18,22), green=False):
    H = 150 + sum(130 for _ in msgs) + 40
    im = Image.new('RGB', (W, H), bg); d = ImageDraw.Draw(im)
    d.rectangle([0,0,W,100], fill=(11,90,70) if green else (30,30,36))
    d.ellipse([28,22,84,78], fill=(37,211,102) if green else (120,120,135))
    d.text((104,30), header, font=font_w(inter(34),700), fill='white')
    y = 140
    for m in msgs:
        f = font_w(inter(38),500); tw = d.textlength(m, font=f); bw = min(W-120, tw+64)
        if out: x0 = W-40-bw; col = (0,92,75)
        else: x0 = 40; col = (52,52,60)
        d.rounded_rectangle([x0,y,x0+bw,y+96], 30, fill=col); d.text((x0+32,y+24), m, font=f, fill='white'); y += 130
    im.save(O+name+'.jpg', quality=92)
bubbles('dm_q1', ['Bhai, trading mein ye problem hai', 'Iska solution kya hai?'])
bubbles('dm_q2', ['Guidance kaise milegi?', 'Group kaise join karein?'])
bubbles('dm_pile', ['Bhai guidance chahiye', 'Group kaise join karein?', 'Solution kya hai?', 'Help karo bhai'])
bubbles('msg_send', ['Hi Arshad, mera ek doubt hai', 'Trading mein yahan atak gaya'], out=True, header='Arshad Shaikh', green=True)
bubbles('msg_group', ['Hi Arshad, group join karna hai'], out=True, header='Arshad Shaikh', green=True)
bubbles('dm_lost', ['Bhai reply karo', 'Bhai??', 'Seen nahi hua...'], header='Message requests')
# big number card
W,H = 900, 560; im = Image.new('RGB', (W,H), (7,40,30)); d = ImageDraw.Draw(im)
for i in range(H): d.line([(0,i),(W,i)], fill=(7+int(10*i/H), 60-int(25*i/H), 42-int(12*i/H)))
cx,cy=110,110; d.ellipse([cx-62,cy-62,cx+62,cy+62], fill=(37,211,102)); d.rounded_rectangle([cx-34,cy-26,cx+34,cy+20], 14, fill='white'); d.polygon([(cx-20,cy+16),(cx-30,cy+38),(cx+2,cy+18)], fill='white')
d.text((200,62), 'WhatsApp', font=font_w(inter(44),800), fill=(37,211,102)); d.text((200,118), 'Arshad Shaikh · @arshad_76__', font=font_w(inter(34),500), fill=(220,235,228))
f = arch(96); t = '+91 91679 03413'; tw = d.textlength(t, font=f)
while tw > W-80: f = arch(f.size-4); tw = d.textlength(t, font=f)
d.text(((W-tw)/2, 250), t, font=f, fill='white')
d.rounded_rectangle([170,420,730,500], 40, fill=(37,211,102)); s='Seedha message karo'; ff=font_w(inter(40),800); d.text(((W-d.textlength(s,font=ff))/2,436), s, font=ff, fill=(5,40,28))
im.save(O+'wa_card.jpg', quality=92); print('ok')
# comment-keyword card (group link CTA)
W,H = 900, 520; im = Image.new('RGB', (W,H), (20,20,26)); d = ImageDraw.Draw(im)
d.rectangle([0,0,W,96], fill=(32,32,40)); d.text((40,26), 'Comments', font=font_w(inter(38),700), fill='white')
d.ellipse([40,140,130,230], fill=(110,110,125)); d.text((160,140), 'aapka comment', font=font_w(inter(32),500), fill=(170,170,185))
f = arch(120); d.text((160,182), 'WHATSAPP', font=f, fill=(37,211,102))
d.rounded_rectangle([140,390,760,470], 40, fill=(37,211,102)); s='Group link DM mein'; ff=font_w(inter(42),800); d.text(((W-d.textlength(s,font=ff))/2,404), s, font=ff, fill=(5,40,28))
im.save(O+'comment_wa.jpg', quality=92); print('ok2')
