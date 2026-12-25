"""Copy finished reels into the traders-station-media repo layout:
reels/<date>-<slug>-<v>/{reel.mp4, reel_nomusic.mp4?, caption.txt, cover.jpg, cover_4x5.jpg, notes.md}"""
import sys, os, re, shutil, subprocess, datetime
TS='/home/user/traders_station'; REPO='/home/user/traders-station-media/reels'
r, slug = sys.argv[1], sys.argv[2]
d=f'{TS}/reel{r}'; md=open(f'{d}/post_captions.md').read()
for v in 'MABCDEF':
    src=f'{d}/out/traders_station_reel{r}_{v}.mp4'
    if not os.path.exists(src): continue
    date=datetime.date.fromtimestamp(os.path.getmtime(src)).isoformat()
    o=f'{REPO}/{date}-{slug}-{v.lower()}'; os.makedirs(o, exist_ok=True)
    shutil.copy(src, f'{o}/reel.mp4')
    nm=src.replace('.mp4','_nomusic.mp4')
    pass  # no nomusic exports (user request)
    m=re.search(rf'^## {v}\b.*?\n(.*?)(?=^## |^---|\Z)', md, re.S|re.M)
    open(f'{o}/caption.txt','w').write((m.group(1).strip() if m else '')+'\n')
    shutil.copy(f'{d}/post_captions.md', f'{o}/notes.md')
    subprocess.run(['ffmpeg','-y','-v','error','-ss','2.0','-i',src,'-frames:v','1','-q:v','3',f'{o}/cover.jpg'],check=True)
    nc=f'{TS}/covers3d/out/{r}_{v}.jpg'
    if os.path.exists(nc):  # neon cover style (reel 79 onwards)
        shutil.copy(nc,f'{o}/cover.jpg')
        if v=='M': shutil.copy(nc,f'{o}/cover_main.jpg')
    subprocess.run(['ffmpeg','-y','-v','error','-i',f'{o}/cover.jpg','-vf','crop=1080:1440:0:228,scale=-2:1350,pad=1080:1350:(ow-iw)/2:0:0x030807' if os.path.exists(nc) else 'crop=1080:1350:0:285','-q:v','3',f'{o}/cover_4x5.jpg'],check=True)
    print(o, os.listdir(o))
