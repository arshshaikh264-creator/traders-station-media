#!/usr/bin/env python3
"""Make the Instagram Story copy of a main feed post (user, 26 Dec 2026: every main feed post also goes on Story, carousels too).
Usage: python3 make_story.py <in.mp4> <out.mp4> <reel|carousel>
Instagram's API takes Stories of 3 to 60 s and at most 100 MB. A reel over 59 s is cut at a pause in the voice
between 40 and 59 s. NO added text line (user, 26 Dec 2026: "Avoid this lines"). A 9:16 reel fills the screen;
a carousel slide sits in the middle of its own blurred picture."""
import array, json, os, re, subprocess, sys
src, out, kind = sys.argv[1:4]
def probe(f):
    d = json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height:format=duration','-of','json',f]))
    v = [s for s in d['streams'] if s['codec_type'] == 'video'][0]
    return v['width'], v['height'], float(d['format']['duration']), any(s['codec_type'] == 'audio' for s in d['streams'])
W, H, dur, audio = probe(src)
if not audio: sys.exit('no sound in ' + src)
end = dur
if dur > 59:
    log = subprocess.run(['ffmpeg','-hide_banner','-i',src,'-t','60','-af','silencedetect=noise=-28dB:d=0.18','-vn','-f','null','-'],capture_output=True,text=True).stderr
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
    good = [s for s in starts if 40 <= s <= 58.6]
    if good: end = max(good) + 0.12
    else:                                                 # music hides the pauses: take the quietest 0.25 s of the voice band
        raw = subprocess.check_output(['ffmpeg','-v','error','-ss','44','-i',src,'-t','14.6','-vn','-af','highpass=f=300,lowpass=f=3400','-ac','1','-ar','8000','-f','s16le','-'])
        a = array.array('h', raw[:len(raw)//2*2]); n = 400   # 50 ms steps
        e = [sum(x*x for x in a[i:i+n]) for i in range(0, len(a)-n, n)]
        w = [sum(e[i:i+5]) for i in range(len(e)-4)]
        end = 44 + min(range(len(w)), key=w.__getitem__)*0.05 + 0.15
fh = 1920 if H/W > 1.6 else 1350
vf = (f'[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness=-0.18[bg];'
      f'[b]scale=1080:{fh}:force_original_aspect_ratio=decrease:flags=lanczos[fg];'
      f'[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p[v]')
fade = max(0, end-0.35)
subprocess.check_call(['ffmpeg','-v','error','-y','-i',src,'-t',f'{end:.2f}','-filter_complex',vf,'-map','[v]','-map','0:a:0','-af',f'afade=t=out:st={fade:.2f}:d=0.35',
    '-r','30','-c:v','libx264','-preset','veryfast','-crf','20','-maxrate','9M','-bufsize','18M','-c:a','aac','-b:a','160k','-ar','48000','-movflags','+faststart',out])
w, h, d, a = probe(out); mb = os.path.getsize(out)/1e6
if (w, h) != (1080, 1920) or not 3 <= d <= 60 or mb > 95 or not a:
    os.remove(out); sys.exit(f'bad output {w}x{h} {d:.1f}s {mb:.0f}MB')
print(f'ok {d:.1f}s of {dur:.1f}s, {mb:.1f} MB')
