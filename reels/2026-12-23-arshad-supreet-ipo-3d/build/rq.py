"""usage: queue.py outdir W spp step nproc chunk  - renders every shot in chunks, resumable"""
import sys,os,subprocess,time;sys.path.insert(0,'work')
from concurrent.futures import ThreadPoolExecutor
out,W,sp,st,np_,ch=sys.argv[1],*map(int,sys.argv[2:7]);only=sys.argv[7].split(',') if len(sys.argv)>7 else None
T=dict(s1=(0,4.05),s2=(4.05,9.6),s3=(9.6,11.75),s4=(11.75,14.9),s5=(14.9,16.75),s6a=(16.75,18.8),s6b=(18.8,19.95),s6c=(19.95,21.05),s7=(21.05,26.3),s8=(26.3,30.05),s9=(30.05,32.65),s10=(32.65,34.5),s11=(34.5,38.05),s12=(38.05,41.7),s13=(41.7,44.65),s14=(44.65,47.45),s14b=(47.45,49.5),s15=(49.5,52.1),s16=(52.1,55.0))
J=[]
for n,(a,b) in T.items():
    if only and n not in only: continue
    a,b=round(a*30),round(b*30);a+=(-a)%st
    for c in range(a,b,ch*st): J.append((n,c,min(b,c+ch*st)))
def go(j):
    n,a,b=j
    for k in range(3):
        if all(os.path.exists(f'{out}/{f:05d}.jpg') for f in range(a,b,st)): break
        p=subprocess.run(['b/bin/python','work/render.py',n,str(a),str(b),str(st),out,str(W),str(sp),str(max(1,4//np_))],capture_output=True,text=True)
        bad=[l for l in (p.stdout+p.stderr).splitlines() if 'Error' in l and 'CUEW' not in l]
        if bad: print(j,bad[:3],flush=True)
    print('done',j,round(time.time()-T0),flush=True)
T0=time.time()
with ThreadPoolExecutor(np_) as e: list(e.map(go,J))
print('ALL',len(os.listdir(out)),round(time.time()-T0))
