"""comp.py <frames dir> <tl.json> <words.json|-> <out.mp4> <page ts|ar> <titles.json> [list of test frames]
3D frames -> finished picture: light grade, soft glow, opening title, word-by-word captions, handle. Safe zone x 35-1045, y 220-1470."""
import sys,json,re,subprocess,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from concurrent.futures import ProcessPoolExecutor
FRD,TLF,WF,OUT,PG,TT=sys.argv[1:7]; only=eval(sys.argv[7]) if len(sys.argv)>7 else None
FPS=30; TL=json.load(open(TLF)); N=int(TL['duration']*FPS+.999); TI=json.load(open(TT))
FD='/home/user/arshad/r133/web/fonts/Inter-%s.otf'; F=lambda s,w='ExtraBold':ImageFont.truetype(FD%w,s)
ACC={'ts':(46,227,108),'ar':(255,210,31)}[PG]; HD={'ts':'@traders_station____','ar':'@arshad_76__'}[PG]
# captions: [{s,e,w:[(word,start,hi)]}], chunks of at most 4 words / 2 lines
def chunks():
    C=[]
    for c in TI['caps']:
        W=c['w']; i=0
        while i<len(W):
            j=i+1
            while j<len(W) and j-i<5 and len(' '.join(w[0] for w in W[i:j+1]))<=26 and not re.search(r'[.?!,]$',W[j-1][0]): j+=1
            C.append(W[i:j]); i=j
    for a,b in zip(C,C[1:]+[None]):
        yield dict(w=a,s=a[0][1],e=(b[0][1] if b else TL['duration']))
CP=list(chunks())
yy,xx=np.mgrid[0:1920,0:1080]; VG=(1-.26*np.clip((((xx-540)/760)**2+((yy-860)/1250)**2),0,1)**1.6)[...,None].astype(np.float32)
bt=np.clip((yy-1120)/260,0,1)*np.clip((1760-yy)/260,0,1); tp=np.clip((560-yy)/330,0,1)
SH=(1-.42*bt)[...,None].astype(np.float32); ST=(1-.38*tp)[...,None].astype(np.float32); rg=np.random.default_rng(3); GR=[rg.normal(0,1.8,(1920,1080,1)).astype(np.float32) for _ in range(6)]
def glow(a):
    hi=np.clip(a-196,0,255)*2.6; s=Image.fromarray(np.clip(hi,0,255).astype(np.uint8)).resize((270,480),Image.BILINEAR)
    b=sum(np.asarray(s.filter(ImageFilter.GaussianBlur(r)).resize((1080,1920),Image.BICUBIC),np.float32)*w for r,w in((4,.14),(14,.14))); return 255-(255-a)*(255-np.clip(b,0,255))/255
def txt(im,lines,cy,a=1,sc=1,lh=1.16):
    """lines: [[(text,font,colour),...],...] centred, thick soft shadow"""
    L=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(L); S=Image.new('L',im.size,0); ds=ImageDraw.Draw(S); hs=[max(f.size for _,f,_ in l) for l in lines]; y=cy-sum(h*lh for h in hs)/2
    for l,h in zip(lines,hs):
        sp=h*.27; w=sum(d.textlength(t,font=f) for t,f,_ in l)+sp*(len(l)-1); x=540-w/2; y+=h*lh/2
        for t,f,c in l: ds.text((x,y+5),t,font=f,fill=235,anchor='lm',stroke_width=7); d.text((x,y),t,font=f,fill=c,anchor='lm',stroke_width=3,stroke_fill=(6,8,12,255)); x+=d.textlength(t,font=f)+sp
        y+=h*lh/2
    im.paste((0,0,0),(0,0),S.filter(ImageFilter.GaussianBlur(9)).point(lambda v:int(v*.75*a)))
    if a<1: L.putalpha(L.getchannel('A').point(lambda v:int(v*a)))
    im.paste(L,(0,0),L)
def fit(s,mx,w=960):
    while F(mx,'Black' if HASB else 'ExtraBold').getlength(s)>w: mx-=2
    return F(mx,'Black' if HASB else 'ExtraBold')
import os; HASB=os.path.exists(FD%'Black')
W_=(255,255,255,255)
_d=np.clip(1-yy/1500,0,1)[...,None]; WT=(np.array([.62,.92,1.12])).astype(np.float32); WA=(_d*np.array([2,30,52])+np.array([0,7,15])).astype(np.float32)
def frame(i):
    t=i/FPS; im=Image.open(f'{FRD}/{i:04d}.jpg').convert('RGB'); 
    if im.size[0]!=1080: im=im.resize((1080,1920),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6,85,2))
    title=next((x for x in TI['titles'] if x['s']<=t<x['e']),None); a=np.asarray(im,np.float32); a=(a*WT+WA if any(x<=t<y for x,y in TI.get('water',[])) else a); a=glow(a)*VG*SH*(ST if title else 1)+GR[i%6]; im=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    d=ImageDraw.Draw(im,'RGBA'); d.text((540,238),HD,font=F(26,'SemiBold'),fill=(255,255,255,150),anchor='mm')
    if title:
        q=min(1,(title['e']-t)/.16); k=min(1,(t-title['s'])/.2) if title['s']>0 else 1; f=fit(title['a'],88); g=fit(title['b'],104); txt(im,[[(title['a'],f,W_)],[(title['b'],g,tuple(title.get('c',ACC))+(255,))]],int(372-22*(1-k)),min(q,k))
    c=next((c for c in CP if c['s']<=t<c['e']),None)
    if c:
        ws=c['w']; f=F(70); ln=[[]]; 
        for w in ws:
            if ln[-1] and F(70).getlength(' '.join(x[0] for x in ln[-1]+[w]))>930: ln.append([])
            ln[-1].append(w)
        k=min(1,(t-c['s'])/.10); txt(im,[[(w[0],f,(ACC+(255,)) if w[2] else ((255,255,255,255) if w[1]<=t+.02 else (255,255,255,150))) for w in l] for l in ln],1345+int(14*(1-k)),.35+.65*k,lh=1.2)
    if TI.get('note') and t<TL['duration']: ImageDraw.Draw(im,'RGBA').text((540,1492),TI['note'],font=F(22,'SemiBold'),fill=(255,255,255,120),anchor='mm') if TI.get('note_y') else ImageDraw.Draw(im,'RGBA').text((540,1456),TI['note'],font=F(22,'SemiBold'),fill=(255,255,255,130),anchor='mm')
    return im
def job(r):
    a,b,o=r; p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-framerate','30','-i','-','-c:v','libx264','-crf','16','-preset','medium','-threads','2','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',o],stdin=subprocess.PIPE) if 0 else subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-framerate','30','-i','-','-c:v','libx264','-crf','16','-preset','medium','-threads','2','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
    for i in range(a,b): p.stdin.write(frame(i).tobytes())
    p.stdin.close(); return p.wait()
if __name__=='__main__':
    if only is not None:
        for i in only: frame(i).save(f'{OUT}_{i:04d}.jpg',quality=92)
    else:
        M=4; J=[(N*k//M,N*(k+1)//M,f'{OUT}.p{k}.mp4') for k in range(M)]
        with ProcessPoolExecutor(M) as e: print(list(e.map(job,J)))
        open(OUT+'.l','w').write(''.join(f"file '{os.path.basename(j[2])}'\n" for j in J)); subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-safe','0','-i',OUT+'.l','-c','copy',OUT],check=True); [os.unlink(j[2]) for j in J]; os.unlink(OUT+'.l'); print('COMP',N)
