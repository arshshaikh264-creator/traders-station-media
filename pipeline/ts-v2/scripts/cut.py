import numpy as np,wave,json,sys
src,dst,cuts=sys.argv[1],sys.argv[2],json.loads(sys.argv[3])
w=wave.open(src);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),'<i2').astype(float);w.close()
def snap(t):
    c=int(t*sr);r=int(.15*sr);n=int(.02*sr);best=c;bv=1e18
    for i in range(c-r,c+r,int(.005*sr)):
        v=np.mean(a[max(0,i-n//2):i+n//2]**2)
        if v<bv:bv=v;best=i
    return best
segs=[];p=0;real=[]
for s,e in cuts:
    i,j=snap(s),snap(e);segs.append(a[p:i]);p=j;real.append([round(i/sr,3),round(j/sr,3)])
segs.append(a[p:]);f=int(.03*sr);out=segs[0]
for s in segs[1:]:
    out=np.concatenate([out[:-f],out[-f:]*np.linspace(1,0,f)+s[:f]*np.linspace(0,1,f),s[f:]])
o=wave.open(dst,'wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(np.clip(out,-32768,32767).astype('<i2').tobytes());o.close()
json.dump(real,open(dst.replace('.wav','_cuts.json'),'w'));print(real,len(out)/sr)
