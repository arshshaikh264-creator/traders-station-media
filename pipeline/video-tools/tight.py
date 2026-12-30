"""tight.py [max_gap] <in.wav|mp3> <out.wav>...: cut every pause of a voice-over down to max_gap seconds (default .22). Words are not touched and not sped up."""
import sys,subprocess,wave,numpy as np
A=sys.argv[1:]; G=float(A.pop(0)) if A[0].replace('.','').isdigit() else .22; SR=48000
for i,o in zip(A[::2],A[1::2]):
    a=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',i,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16).astype(np.float64)
    h=SR//100; n=len(a)//h; r=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1)); q=r<max(60,np.percentile(r,95)*.045); keep=[];c=0;j=0;cut=0
    while j<n:
        if q[j]:
            e=j
            while e<n and q[e]: e+=1
            if j>0 and e<n and (e-j)/100>G:
                L=int((j+G*62)*h);R=int((e-G*38)*h); keep.append(a[c:L]); c=R; cut+=(R-L)/SR # a little more is left after a word (its tail) than before the next
            j=e
        else: j+=1
    keep.append(a[c:]); f=int(.008*SR)
    for k in range(len(keep)):
        s=keep[k].copy()
        if k: s[:f]*=np.linspace(0,1,f)
        if k<len(keep)-1: s[-f:]*=np.linspace(1,0,f)
        keep[k]=s
    b=np.concatenate(keep); w=wave.open(o,'wb'); w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(b.astype('<i2').tobytes()); w.close()
    print(o,round(len(a)/SR,1),'->',round(len(b)/SR,1),'s, pauses cut',round(cut,1),'s',len(keep)-1)
