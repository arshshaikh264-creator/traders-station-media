"""refmusic.py instrumental.wav reelDir t0 t1 : creator's own music (voice removed) -> reelDir/audio/music_M.wav
Loops t0..t1 with a 1 s crossfade to the M length, at the same loudness as the in-house bed. For M only."""
import sys,os,shutil,subprocess,numpy as np,wave
src,R,t0,t1=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]); SR=48000; out=f'{R}/audio/music_M.wav'; keep=f'{R}/audio/bed_M.wav'
if not os.path.exists(keep): shutil.copy(out,keep)
def rd(b): return np.frombuffer(b,np.int16).reshape(-1,2)/32768
bed=rd(subprocess.run(['ffmpeg','-v','error','-i',keep,'-f','s16le','-ar',str(SR),'-ac','2','-'],capture_output=True).stdout); n=len(bed)
x=rd(subprocess.run(['ffmpeg','-v','error','-ss',str(t0),'-to',str(t1),'-i',src,'-f','s16le','-ar',str(SR),'-ac','2','-'],capture_output=True).stdout)
# even level: the slow loudness of the piece is pulled to its own middle, at most 9 dB either way; silent stretches are reported
k=SR; e=np.sqrt(np.convolve((x**2).mean(1)[::48],np.ones(k*4//48)/(k*4//48),'same'))+1e-6; md=np.median(e); q=(e<md*.18).mean(); e=np.clip(md/e,10**(-9/20),10**(9/20)); x=x*np.interp(np.arange(len(x)),np.arange(len(e))*48,e)[:,None]
if q>.06: print('WARNING: %d%% of this piece is nearly silent, choose t0 t1 inside the music'%(q*100))
if 20*np.log10(md)<-42: print('WARNING: hardly any music in this file, take another reel of the same creator')
f=SR; up=np.sqrt(np.linspace(0,1,f))[:,None]; o=np.zeros((n+len(x),2)); p=0
while p<n:
    s=x.copy()
    if p: s[:f]*=up
    s[-f:]*=up[::-1]; o[p:p+len(s)]+=s; p+=len(x)-f
o=o[:n]; o[-SR*2:]*=np.linspace(1,0,SR*2)[:,None]
r=lambda a:np.sqrt((a**2).mean()); g=min(r(bed)/r(o),.97/abs(o).max()); o*=g
open(f'{R}/audio/music_M.vol','w').write(f'{.075*r(bed)/r(o):.3f}')  # mix volume that keeps it as loud as our own bed
w=wave.open(out,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((o*32767).astype(np.int16).tobytes()); w.close(); print(R,'ok',round(n/SR,2),'s gain dB',round(20*np.log10(g),1),'bed rms',round(20*np.log10(r(bed)),1),'new',round(20*np.log10(r(o)),1))
