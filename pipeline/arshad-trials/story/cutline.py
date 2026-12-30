"""cutline.py <reelDir> <part> <line no>... : take whole spoken lines out of a finished voice part (sound, lines.py, heard.json), no new voice needed. Then: mk.py, align.py, tl2.py"""
import sys,json,re,wave,runpy,numpy as np
R=sys.argv[1].rstrip('/')+'/';k=sys.argv[2];C=sorted(map(int,sys.argv[3:]),reverse=True)
G=runpy.run_path(R+'lines.py');L=G['L'];ls=L[k].strip().split('\n');H=json.load(open(R+'src/heard.json'))
w=wave.open(f'{R}audio/{k}.wav');sr=w.getframerate();ch=w.getnchannels();a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,ch);w.close()
n=[len(l.split('>>')[0].split()) for l in ls]
def quiet(t):  # quietest 20 ms in the .3 s before a word
    m=np.abs(a.astype(float)).mean(1);z=int(.02*sr);i0=max(0,int((t-.3)*sr));i1=int((t+.02)*sr);return min(range(i0,max(i0+1,i1-z),z//2),key=lambda i:m[i:i+z].mean())+z//2
for c in C:
    i=sum(n[:c]);j=i+n[c];A=quiet(H[k][i][1]);B=quiet(H[k][j][1]);f=int(.012*sr);x=a[:A].astype(float);y=a[B:].astype(float);u=np.linspace(0,1,f)[:,None]
    x[-f:]=x[-f:]*(1-u)+0;y[:f]*=u;a=np.concatenate([x,y]).astype(np.int16);d=(B-A)/sr;H[k]=H[k][:i]+[[q[0],round(q[1]-d,2),round(q[2]-d,2)] for q in H[k][j:]];print('cut',round(d,2),'s:',ls[c]);del ls[c];del n[c]
w=wave.open(f'{R}audio/{k}.wav','wb');w.setnchannels(ch);w.setsampwidth(2);w.setframerate(sr);w.writeframes(a.tobytes());w.close()
L[k]='\n'.join(ls);open(R+'lines.py','w').write('VERS='+repr(G['VERS'])+'\nL={'+',\n'.join(f"{q!r}:'''{v}'''" for q,v in L.items())+'}');json.dump(H,open(R+'src/heard.json','w'),ensure_ascii=False)
