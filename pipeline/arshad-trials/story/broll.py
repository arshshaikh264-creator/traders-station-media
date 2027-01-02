# broll.py <reelDir>: cinematic B-roll. broll.json = [[key, clip file, start s, seconds, crop position 0-1, speed, zoom (optional)], ...] in the order shown
# -> web/wf/NNNN.jpg (1080x1920, 30 fps, film look) + web/clips.json. Stops when a clip is repeated, see below.
import subprocess,json,os,sys
R=sys.argv[1]; B='/home/user/arshad/broll/clips/'; L=json.load(open(R+'/broll.json')); os.makedirs(R+'/web/wf',exist_ok=True)
# NO REPEAT (user, 30 Dec 2026): a clip or image used in one C video does not come back in the next 10 C videos, both pages together, and never twice in one video.
# clips_used.json in the repo is the list of what each C video used, oldest first. Usage: broll.py <reelDir> <video name, e.g. arshad-r111-C>
LOG='/home/user/tsm/pipeline/arshad-trials/story/clips_used.json'; NAME=sys.argv[2]
SAME={'7578620':'7578608'}  # same shoot, same person: counts as one clip
cid=lambda f:(lambda i:SAME.get(i,i))(f.split('_')[0].lstrip('u'))
ids=[cid(l[1]) for l in L]
twice=sorted({i for i in ids if ids.count(i)>1})
if twice: sys.exit(f'SAME CLIP TWICE IN THIS VIDEO {twice}')
U=json.load(open(LOG)) if os.path.exists(LOG) else []
pos=next((n for n,v in enumerate(U) if v['video']==NAME),len(U))
bad=[(i,v['video']) for v in U[max(0,pos-10):pos] for i in ids if i in v['clips']]
if bad: sys.exit(f'CLIP ALREADY USED IN THE LAST 10 C VIDEOS {bad}')
LOOK="eq=contrast=1.10:saturation=.86:gamma=.96,colorbalance=rs=-.05:gs=.0:bs=.07:rm=.02:bm=-.01:rh=.05:gh=.015:bh=-.06,unsharp=5:5:.45,vignette=PI/5"
n=0;O={};J=[]
for k,f,s,d,cx,sp,*zz in L:
    z=zz[0] if zz else 1  # part of the height kept (1 = all)
    N=round(d*30); O[k]=[n,N]
    J.append(['ffmpeg','-nostdin','-v','error','-y','-ss',str(s),'-t',str(d*sp+.4),'-i',B+f+'.mp4','-vf',f"setpts=(PTS-STARTPTS)/{sp},fps=30,crop='min(iw,ih*9/16)*{z}':'min(ih,iw*16/9)*{z}':'(iw-ow)*{cx}':'(ih-oh)/2',scale=1080:1920:flags=lanczos,{LOOK}",'-frames:v',str(N),'-q:v','2','-start_number',str(n),R+'/web/wf/%04d.jpg']); n+=N
from concurrent.futures import ThreadPoolExecutor as P
with P(3) as p: list(p.map(lambda c:subprocess.run(c,check=True),J))
miss=[i for i in range(n) if not os.path.exists(f'{R}/web/wf/{i:04d}.jpg')]
json.dump(O,open(R+'/web/clips.json','w'))
if miss: sys.exit(f'CLIP TOO SHORT, {len(miss)} FRAMES MISSING from {miss[0]}: '+str([k for k,(a,m) in O.items() if any(a<=i<a+m for i in miss)])+' - start earlier or lower the speed')
print(len(L),'shots',n,'frames','MISSING' if miss else 'ok',miss[:5],miss[-3:])
e={'video':NAME,'clips':ids}
if pos<len(U): U[pos]=e
else: U.append(e)
json.dump(U,open(LOG,'w'),indent=0)
