#!/usr/bin/env python3
"""Add the small, faint SEO keyword line at the bottom of a reel (user request, 25 Dec 2026).
Usage: python3 keyword_text.py <folder name or topic> <in.mp4> <out.mp4> [zoom factor]
Zoom factor (Trial Reels, e.g. 0.92) shrinks the picture on its own background colour first.
Exits 1 without an output file if the topic has no keywords or the result is wrong."""
import json, os, re, subprocess, sys, tempfile, textwrap
here = os.path.dirname(os.path.abspath(__file__))
name, src, out = sys.argv[1:4]
zoom = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
topic = re.sub(r'^\d{4}-\d\d-\d\d-', '', name)
kws = json.load(open(os.path.join(here, 'keywords.json'), encoding='utf-8'))
kw = kws.get(topic) or kws.get(re.sub(r'-[a-z]$', '', topic))
if not kw: sys.exit('no keywords for ' + topic)
def probe(f):
    d = json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',f]))
    return d['streams'][0]['width'], d['streams'][0]['height'], float(d['format']['duration'])
W, H, dur = probe(src)
# sampled below the top edge: some reels have a coloured progress bar there
px = subprocess.check_output(['ffmpeg','-v','error','-ss','3','-i',src,'-frames:v','1','-vf','crop=2:2:2:100,scale=1:1','-f','rawvideo','-pix_fmt','rgb24','-'])[:3]
bg = '0x%02X%02X%02X' % tuple(px)
ink = 'black' if sum(px) > 382 else 'white'
vf = []
if zoom < 1:
    w, h = int(W*zoom)//2*2, int(H*zoom)//2*2
    vf.append(f'scale={w}:{h}:flags=lanczos,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color={bg}')
size = round(H/107)                                   # 18 px on a 1920 px high reel
lines = textwrap.wrap(kw, 100)
tmp = tempfile.mkdtemp()
for i, l in enumerate(lines):                         # one filter per line keeps every line centred
    p = os.path.join(tmp, f'{i}.txt'); open(p, 'w', encoding='utf-8').write(l)
    y = H - round(H/110) - (len(lines)-i)*round(size*1.3)
    vf.append(f'drawtext=textfile={p}:expansion=none:fontsize={size}:fontcolor={ink}@0.30:x=(w-text_w)/2:y={y}')
vf.append('format=yuv420p')
subprocess.check_call(['ffmpeg','-v','error','-y','-i',src,'-vf',','.join(vf),'-c:v','libx264','-preset','veryfast','-crf','16' if zoom == 1 else '20',*(['-maxrate',os.environ['KW_MAXRATE'],'-bufsize','18M'] if os.environ.get('KW_MAXRATE') else []),'-c:a','copy','-movflags','+faststart',out])
w2, h2, d2 = probe(out)
if (w2, h2) != (W, H) or abs(d2-dur) > 0.1:
    os.remove(out); sys.exit('bad output')
print('ok', topic, len(lines), 'lines', f'{os.path.getsize(out)/1e6:.1f} MB')
