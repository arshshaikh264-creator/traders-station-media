import onnxruntime as o,numpy as np,sys; from PIL import Image,ImageOps,ImageFilter
s=o.InferenceSession('/tmp/claude-0/s/218940710459/scratchpad/seg/b.onnx',providers=['CPUExecutionProvider']); R='/home/user/arshad/r84n/'
# name: (photo, centre x, centre y, crop height as part of the photo) -> 1240x2204 picture + person cut-out
C=dict(calm=('16474886',.50,.50,.56),b1=('31991121',.62,.52,.92),b2=('39570852',.46,.55,.86),saree=('33446270',.45,.33,.62),atm=('11284045',.525,.62,.66),der=('34014555',.58,.55,.86),lap=('7129651',.35,.5,.98),lap2=('4307818',.45,.55,.62),a1=('7534630',.5,.40,.72),a2=('7534378',.52,.42,.80),kiosk=('13326556',.44,.52,.96),shop=('26861411',.52,.52,.96),cover=('34014593',.66,.5,1),cash=('33813215',.48,.52,.98),late=('33736848',.5,.56,.80),friends=('4307867',.52,.5,.98),happy=('35358271',.5,.36,.70),shop2=('35704478',.43,.46,.80))
for k in (sys.argv[1:] or C):
    f,cx,cy,h=C[k]; im=ImageOps.exif_transpose(Image.open(f'{R}src/{f}.jpg')).convert('RGB'); W,H=im.size; ch=h*H; cw=ch*9/16
    if cw>W: cw=W; ch=cw*16/9
    x=min(max(cx*W-cw/2,0),W-cw); y=min(max(cy*H-ch/2,0),H-ch); im=im.crop((int(x),int(y),int(x+cw),int(y+ch))).resize((1240,2204),Image.LANCZOS)
    a=np.asarray(im.resize((1024,1024)),np.float32)/255; a=((a-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32)
    m=s.run(None,{s.get_inputs()[0].name:a})[-1].squeeze(); m=1/(1+np.exp(-m)) if m.min()<-.01 or m.max()>1.01 else m
    m=Image.fromarray((m*255).clip(0,255).astype(np.uint8)).resize(im.size,Image.LANCZOS); im.save(f'{R}web/img/{k}.jpg',quality=94); c=im.convert('RGBA'); c.putalpha(m); c.save(f'{R}web/img/{k}_c.png'); print(k,round(np.asarray(m).mean()/255,2),flush=True)
