#!/usr/bin/env python3
"""Carousel music that CONTINUES from slide to slide (user, 30 Dec 2026: "Music needs to continued with each slide and not to get it restart").
One long track is cut into parts that follow each other: slide 1 plays the first part, slide 2 carries on where it ended, and so on.
Parts are whole bars of about 15 s, so a slide that loops, or an early swipe, still lands on the beat.
usage: music_flow.py <track: bed id like educational-5, or an audio file> <out dir> <slide 1 jpg> <slide 2 jpg> ...   (slides in order)
Use a real song of 2 minutes or more, not a house bed (educational-N): beds repeat, so slides sound alike and it feels like a restart (30 Dec 2026).
makes <out dir>/slide-N-music.mp4 and checks size, length, sound and that every part starts where the last one ended."""
import sys,os,subprocess as sp,tempfile,importlib.util,numpy as np
from concurrent.futures import ThreadPoolExecutor
SR=48000
def run(*a):return sp.run(a,check=True,stdin=sp.DEVNULL,capture_output=True)
def pcm(p,*f):return np.frombuffer(run('ffmpeg','-v','error','-i',p,*f,'-map','0:a:0','-ac','2','-ar',str(SR),'-f','f32le','-').stdout,np.float32).reshape(-1,2)
def main():
    track,out,*sl=sys.argv[1:];n=len(sl);assert n>1;os.makedirs(out,exist_ok=True);T=tempfile.mkdtemp()
    if os.path.exists(track):
        import librosa
        src=pcm(track);nz=np.where(np.abs(src).max(1)>.01)[0];src=src[nz[0]:nz[-1]+1]
        y=librosa.to_mono(src.T).astype(np.float32);bpm=float(np.atleast_1d(librosa.beat.beat_track(y=librosa.resample(y,orig_sr=SR,target_sr=22050),sr=22050)[0])[0])
        bar=240/bpm;seg=max(1,round(15/bar))*bar
    else:
        here=os.path.dirname(os.path.realpath(__file__));sp_=importlib.util.spec_from_file_location('beds',here+'/../ts-v2/tools/beds.py');b=importlib.util.module_from_spec(sp_);sp_.loader.exec_module(b)
        c,i=track.split('-');bpm=bpm_of(b,c,int(i)-1);bar=240/bpm;seg=max(1,round(15/bar))*bar
        b.save(T+'/b.wav',b.render(track,seg*n+.5,1e9,1e9));src=pcm(T+'/b.wav')
    L=int(round(seg*SR));need=L*n
    if len(src)<need:  # short track: carry on from its first bar, with a 1 s cross-fade, never a stop
        f=SR;r=np.linspace(0,1,f)[:,None].astype(np.float32);buf=src.copy()
        while len(buf)<need:buf=np.concatenate([buf[:-f],buf[-f:]*(1-r)+src[:f]*r,src[f:]])
        src=buf
    src=src[:need].copy();k=int(.4*SR);src[:k]*=np.linspace(0,1,k)[:,None];k=int(1.5*SR);src[-k:]*=np.linspace(1,0,k)[:,None]
    src.astype('<f4').tofile(T+'/s.raw')
    # one loudness for the whole song, so the level does not jump between slides
    import re
    raw=['-f','f32le','-ar',str(SR),'-ac','2','-i',T+'/s.raw']
    m=sp.run(['ffmpeg','-hide_banner',*raw,'-af','ebur128=peak=true','-f','null','-'],stdin=sp.DEVNULL,capture_output=True,text=True).stderr
    I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',m)[-1]);g=10**((-16-I)/20);src=src*g;pk=np.abs(src).max();src=src*min(1,.84/pk)
    def one(i):
        a=f'{T}/{i}.raw';src[i*L:(i+1)*L].astype('<f4').tofile(a);o=f'{T}/slide-{i+1}-music.mp4'
        run('ffmpeg','-v','error','-y','-loop','1','-framerate','30','-i',sl[i],'-f','f32le','-ar',str(SR),'-ac','2','-i',a,'-map','0:v:0','-map','1:a:0','-t',f'{seg:.4f}','-vf','scale=1080:1350:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','medium','-crf','16','-tune','stillimage','-threads','2','-c:a','aac','-b:a','192k','-movflags','+faststart',o);return o
    with ThreadPoolExecutor(2) as ex:fs=list(ex.map(one,range(n)))
    bad=0
    for i,o in enumerate(fs):
        wh=run('ffprobe','-v','error','-select_streams','v','-show_entries','stream=width,height','-of','csv=p=0',o).stdout.decode().strip();d=float(run('ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o).stdout)
        got=pcm(o).mean(1);h=SR*2;w=got[SR:SR+h];ref=src.mean(1);at=i*L+SR;lo=max(0,at-4800);win=ref[lo:at+4800+h];c=np.correlate(win,w,'valid');p=int(c.argmax());cc=float(c[p]/(np.linalg.norm(w)*np.linalg.norm(win[p:p+h])+1e-9));off=(lo+p-at)/SR
        db=20*np.log10(np.sqrt((got**2).mean())+1e-9);ok=wh=='1080,1350' and 12<d<18.5 and db>-40 and cc>.95 and abs(off)<.06;bad+=not ok
        print('ok ' if ok else 'BAD',f'slide-{i+1}-music.mp4 {d:.2f}s {db:.1f}dB starts at {i*seg:.1f}s of the song (match {cc:.3f}, off {off*1000:.0f}ms)')
    X=[pcm(o).mean(1)[::6] for o in fs];m=min(map(len,X));F=[np.fft.rfft(x[:m]-x[:m].mean(),2*m) for x in X];N=[np.linalg.norm(x[:m]-x[:m].mean()) for x in X]
    c,i,j=max((float(np.abs(np.fft.irfft(F[i]*np.conj(F[j]))).max()/N[i]/N[j]),i+1,j+1) for i in range(n) for j in range(i+1,n));rep=c>.6;bad+=rep
    print('BAD' if rep else 'ok ',f'most alike slides {i} and {j}: {c:.2f}'+(' -> the song repeats, take a longer one' if rep else ''))
    if bad:sys.exit(1)
    for o in fs:run('cp',o,out+'/'+os.path.basename(o))
def bpm_of(b,c,i):
    v=b.P[c][i];return float(v['bpm'] if isinstance(v,dict) else v[0])
main()
