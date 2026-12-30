# broll.py <reelDir>: cinematic B-roll. broll.json = [[key, clip file, start s, seconds, crop position 0-1, speed, zoom (optional)], ...] in the order shown
# -> web/wf/NNNN.jpg (1080x1920, 30 fps, film look) + web/clips.json. Stops when a clip comes back within the next 5 shots (user, 30 Dec 2026).
import subprocess,json,os,sys
R=sys.argv[1]; B='/home/user/arshad/broll/clips/'; L=json.load(open(R+'/broll.json')); os.makedirs(R+'/web/wf',exist_ok=True)
ids=[l[1].split('_')[0].lstrip('u') for l in L]
bad=[(i,j,a) for i,a in enumerate(ids) for j in range(i+1,min(len(ids),i+6)) if ids[j]==a]
if bad: sys.exit(f'SAME CLIP WITHIN 5 SHOTS {bad}')
LOOK="eq=contrast=1.10:saturation=.86:gamma=.96,colorbalance=rs=-.05:gs=.0:bs=.07:rm=.02:bm=-.01:rh=.05:gh=.015:bh=-.06,unsharp=5:5:.45,vignette=PI/5"
n=0;O={};J=[]
for k,f,s,d,cx,sp,*zz in L:
    z=zz[0] if zz else 1  # part of the height kept (1 = all)
    N=round(d*30); O[k]=[n,N]
    J.append(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s),'-t',str(d*sp+.4),'-i',B+f+'.mp4','-vf',f"setpts=(PTS-STARTPTS)/{sp},fps=30,crop='min(iw,ih*9/16)*{z}':'min(ih,iw*16/9)*{z}':'(iw-ow)*{cx}':'(ih-oh)/2',scale=1080:1920:flags=lanczos,{LOOK}",'-frames:v',str(N),'-q:v','2','-start_number',str(n),R+'/web/wf/%04d.jpg']); n+=N
from concurrent.futures import ThreadPoolExecutor as P
with P(3) as p: list(p.map(lambda c:subprocess.run(c,check=True),J))
miss=[i for i in range(n) if not os.path.exists(f'{R}/web/wf/{i:04d}.jpg')]
json.dump(O,open(R+'/web/clips.json','w')); print(len(L),'shots',n,'frames','MISSING' if miss else 'ok',miss[:5],miss[-3:])
