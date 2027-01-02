"""file.py <reelDir>: build files, queue entry, MEMORY.md section for a finished photo-story reel (reads file.json in the reel folder)"""
import json,shutil,os,sys,glob
T='/home/user/tsm/'; A='/home/user/arshad/'; R=sys.argv[1].rstrip('/')+'/'; J=json.load(open(R+'file.json')); f='reels/'+J['folder']; B=T+f+'/build/'
os.makedirs(B,exist_ok=True)
for a,b in (('script.py','script.py'),('web/scenes.js','scenes.js'),('cov/covers.json','covers.json'),('build/SOURCES.md','SOURCES.md')):
    if os.path.exists(R+a): shutil.copy(R+a,B+b)
E=T+'pipeline/arshad-trials/story/'; os.makedirs(E,exist_ok=True)
for a in glob.glob(A+'lib/story/*')+[A+'lib/tl2.py',A+'lib/render.cjs',A+'lib/covers.cjs']:
    if os.path.isfile(a): shutil.copy(a,E)
os.makedirs(T+'pipeline/arshad-trials/music',exist_ok=True); os.makedirs(T+'pipeline/ts-v2/covers3d',exist_ok=True)
shutil.copy(A+'music/music_ledger.json',T+'pipeline/arshad-trials/music/'); shutil.copy(A+'lib/c3d.py',T+'pipeline/ts-v2/covers3d/c3d.py')
p=T+'pipeline/arshad-trials/queue.json'; q=json.load(open(p)); L=q['ready_for_manager']['reels']; n='arshad_'+J['slug'].replace('-','_')
if not any(e.get('folder')==f for e in L):
    L.append({"folder":f,"account":"arshad_76__","page_version":"M","trial_versions":"A,B","timely":J['timely'],"note":J['note']+" Covers in covers/. Captions in captions/.","trials_status":J.get('status',f"ready: M, A and B, use video/{n}_<M,A,B>_kw.mp4")}); open(p,'w').write(json.dumps(q,ensure_ascii=False,indent=2))
p=T+'MEMORY.md'; s=open(p).read(); a=next(x for x in (f"## r{J['n']-i} ·" for i in range(1,9)) if x in s)
import re
m=re.search(rf"## r{J['n']} ·.*?(?=\n## )",s,re.S)
if m: open(p,"w").write(s[:m.start()]+J["memory"].strip()+"\n"+s[m.end():])
else:
    assert s.count(a)==1,s.count(a); open(p,'w').write(s.replace(a,J['memory'].strip()+'\n\n'+a))
print('filed',f)
