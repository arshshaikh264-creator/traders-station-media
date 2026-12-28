"""evenvoice.py in.wav out.wav : slow gain so quiet phrases sit near the loud ones (max +14 dB, silence is not lifted)"""
import sys,numpy as np,wave
from scipy.ndimage import gaussian_filter1d as gf
w=wave.open(sys.argv[1]); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; h=sr//50; n=len(x)//h
e=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1))+1e-7); top=np.percentile(e,95); v=e>max(-48,top-32)
p=np.where(v,10**(e/10),0); L=10*np.log10((gf(p,22)+1e-12)/(gf(v*1.,22)+1e-3)+1e-12); tgt=np.median(L[v])+1.5
g=np.clip(tgt-L,-5,14); g=np.interp(np.arange(n),np.flatnonzero(v),g[v]); g=gf(g,8)
G=np.interp(np.arange(len(x)),np.arange(n)*h+h/2,g); y=x*10**(G/20); y=np.tanh(y/.9)*.9 if abs(y).max()>.9 else y
o=wave.open(sys.argv[2],'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
q=20*np.log10(np.sqrt((y[:n*h].reshape(n,h)**2).mean(1))+1e-7); sd=lambda a:round(float(np.std(gf(a[v],15))),1); print(sys.argv[2].split('/')[-1],round(len(x)/sr,2),'s spread dB before',sd(e),'after',sd(q))
