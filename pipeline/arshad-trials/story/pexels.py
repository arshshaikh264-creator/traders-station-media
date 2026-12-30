import subprocess,sys,re
from concurrent.futures import ThreadPoolExecutor as P
SZ=['hd_1080_1920','uhd_1440_2560','uhd_2160_3840','uhd_2560_1440','uhd_3840_2160','hd_1080_2336','hd_1080_2048','hd_1920_1080']; FP=[30,25,24,60,50]
def code(u): return subprocess.run(['curl','-sS','-I','-m','15','-o','/dev/null','-w','%{http_code} %header{content-length}','--',u],capture_output=True,text=True).stdout.split()
def one(i):
    U=[(f'https://videos.pexels.com/video-files/{i}/{i}-{s}_{f}fps.mp4',s) for s in SZ for f in FP]
    with P(10) as q: C=list(q.map(lambda u:code(u[0]),U))
    ok=[(u[1],int(c[1]) if len(c)>1 else 0,u[0]) for u,c in zip(U,C) if c and c[0]=='200']
    if not ok: return i,'none',C[0]
    s,z,u=ok[0]; subprocess.run(['curl','-sS','-m','100','-o',f'{i}.mp4','--',u]); return i,s,round(z/1e6,1),u.split('_')[-1]
with P(4) as p:
    for r in p.map(one,sys.argv[1:]): print(*r,flush=True)
