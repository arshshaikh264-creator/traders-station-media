import json,re,subprocess,sys,os
os.chdir(sys.argv[1]); cfg=json.load(open('cfg.json'))
G=0.45; LEAD=0.25
d=lambda f:float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
blocks=cfg['groups']; N=len(blocks); LINES=cfg['lines']
B=[d(f'blocks/b{i+1}.wav') for i in range(N)]
def sil(f):
    o=subprocess.run(['ffmpeg','-v','info','-i',f,'-af','silencedetect=noise=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',o)]; du=[float(x) for x in re.findall(r'silence_duration: ([0-9.]+)',o)]
    return [(a,a+b) for a,b in zip(st,du)]
for n in ('gap','lead'):
    subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=24000:cl=mono','-t',str(G if n=='gap' else LEAD),f'blocks/{n}.wav'])
with open('l.txt','w') as f:
    f.write("file 'blocks/lead.wav'\n")
    for i in range(N):
        f.write(f"file 'blocks/b{i+1}.wav'\n")
        if i<N-1: f.write("file 'blocks/gap.wav'\n")
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','l.txt','-ar','24000','-ac','1','raw.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i','raw.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11,apad=pad_dur=4','-ar','48000','-ac','1','voice.wav'],check=True)
cum=LEAD;out=[None]*len(LINES)
for bi,g in enumerate(blocks):
    sl=sil(f'blocks/b{bi+1}.wav'); ends=[e for s,e in sl if 0.25<e<B[bi]-0.25]
    w=[len(re.sub(r'[^A-Za-z]','',LINES[i]))+3*len(re.findall(r'[.?!:]',LINES[i])) for i in g]
    tot=sum(w);acc=0;starts=[]
    for k,i in enumerate(g):
        t=B[bi]*acc/tot
        if k>0:
            near=min(ends,key=lambda e:abs(e-t)) if ends else t
            if abs(near-t)<0.9: t=near
        starts.append(t);acc+=w[k]
    for k,i in enumerate(g):
        s=starts[k]; e=starts[k+1] if k+1<len(starts) else B[bi]
        out[i]=[round(cum+s,3),round(cum+e,3)]
    cum+=B[bi]+G
out[0][0]=0.0
json.dump({'L':out,'dur':round(d('voice.wav'),2),'end':round(cum-G,2)},open('lines.json','w')); print(out); print(d('voice.wav'),cum-G)
