#!/usr/bin/env python3
"""Reviewer: check a finished reel folder before the user sees it. Never posts or edits anything.
Usage: reviewer.py reels/<folder> [--sheet out.jpg] [--text-only] [--json]
Exit 0 = automatic checks pass, 1 = FIX. A pass still needs the eye and ear checks it prints."""
import argparse, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
R = json.load(open(os.path.join(HERE, 'rules.json'), encoding='utf-8'))
EYES = ['spelling and overlaps on every frame', 'text inside the white guide box', "no other creator's face, logo or handle",
        'every number on screen matches the fact base in notes.md', 'map and flags shown if a country is named',
        'voice is natural speed, captions match the voice', 'first 2 seconds carry the hook']

def has(d, n):
    # present on disk, or in the repo but not downloaded by a light checkout
    return os.path.exists(os.path.join(d, n)) or bool(run('git', '-C', d, 'ls-files', '--', n).stdout.strip())

def run(*c): return subprocess.run(c, capture_output=True, text=True)

def text_checks(d, fix, warn):
    rd = lambda n: open(os.path.join(d, n), encoding='utf-8').read() if os.path.exists(os.path.join(d, n)) else ''
    name = os.path.basename(d.rstrip('/')); cap, notes = rd('caption.txt'), rd('notes.md'); C = R['caption']
    if 'arshad' in name: fix.append('this is an @arshad_76__ reel; reviewer is for Traders Station only')
    if not re.search(r'-[mabcdef]$', name): fix.append('folder name must end in -m or -a to -f')
    if not cap.strip(): fix.append('caption.txt is missing or empty')
    else:
        if len(cap) > C['max_chars']: fix.append(f"caption is {len(cap)} characters (max {C['max_chars']})")
        n = len(re.findall(r'#\w+', cap))
        if n < C['min_hashtags']: fix.append(f"{n} hashtags (need {C['min_hashtags']})")
        for k, rx in C['must_have'].items():
            if not re.search(rx, cap): fix.append(f'caption has no {k}')
        for k, rx in R['never_say'].items():
            m = re.search(rx, cap)
            if m: fix.append(f'caption: {k} ("{m.group(0)[:50]}")')
    if not notes: fix.append('notes.md is missing')
    else:
        if not re.search(r'(?i)fact base|facts?\b.{0,40}checked|sources?:', notes): fix.append('notes.md has no fact base')
        if not re.search(r'(?i)\bmusic\b|\bsong\b|\bbed\b', notes): warn.append('notes.md does not name the music')
        if not re.search(r'instagram\.com/(reel|p)/', notes): warn.append('notes.md has no reference link, so the validator cannot spot a repeat')
    p = os.path.join(HERE, '..', 'trial-reels', 'keywords.json')
    if os.path.exists(p):
        t = re.sub(r'^\d{4}-\d\d-\d\d-', '', name); k = json.load(open(p, encoding='utf-8'))
        if t not in k and re.sub(r'-[a-z]$', '', t) not in k: warn.append('no SEO keywords in keywords.json yet')
    if not has(d, 'cover.jpg'): fix.append('cover.jpg is missing')
    if name.endswith('-m') and not has(d, 'cover_main.jpg'): fix.append('cover_main.jpg is missing (main page reel)')

def video_checks(d, fix, warn, sheet):
    V = R['video']; f = os.path.join(d, 'reel.mp4')
    if not os.path.exists(f): fix.append('reel.mp4 is missing'); return
    p = run('ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height,r_frame_rate,duration:format=duration', '-of', 'json', f)
    if p.returncode: fix.append('reel.mp4 cannot be read'); return
    j = json.loads(p.stdout); dur = float(j['format']['duration'])
    v = next((s for s in j['streams'] if s['codec_type'] == 'video'), None); a = next((s for s in j['streams'] if s['codec_type'] == 'audio'), None)
    if not v: fix.append('no picture'); return
    if (v['width'], v['height']) != (V['width'], V['height']): fix.append(f"size {v['width']}x{v['height']} (need {V['width']}x{V['height']})")
    n, q = map(int, v['r_frame_rate'].split('/'))
    if abs(n / q - V['fps']) > 0.1: fix.append(f"{n/q:.0f} fps (need {V['fps']})")
    vf = f"fps=10,scale=270:-1,freezedetect=n=0.0003:d={V['max_freeze_s']},blackdetect=d=0.4:pic_th=0.999:pix_th=0.02"
    cmd = ['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-map', '0:v', '-vf', vf]
    if a: cmd += ['-map', '0:a', '-af', f"silencedetect=n=-50dB:d={V['max_silence_s']},ebur128=peak=true"]
    log = run(*cmd, '-f', 'null', '-').stderr
    for t in re.findall(r'freeze_start: ([\d.]+)', log): warn.append(f'picture stands still from {float(t):.1f}s')
    for t in re.findall(r'black_start:([\d.]+)', log): fix.append(f'black screen at {float(t):.1f}s')
    if not a: fix.append('no sound')
    else:
        if abs(float(a.get('duration', dur)) - float(v.get('duration', dur))) > V['av_gap_s']: fix.append('sound and picture lengths differ')
        for t in re.findall(r'silence_start: ([\d.-]+)', log): fix.append(f'silence at {float(t):.1f}s')
        i = float(re.findall(r'I:\s+(-?[\d.]+|-inf) LUFS', log)[-1]); pk = float(re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', log)[-1])
        if abs(i - V['lufs']) > V['lufs_tolerance']: fix.append(f"loudness {i} LUFS (need {V['lufs']})")
        if pk > V['true_peak_max']: fix.append(f'sound may crackle (peak {pk} dB)')
    if sheet:
        x, y = R['safe_zone']['x'], R['safe_zone']['y']
        box = f"drawbox=x={x[0]}:y={y[0]}:w={x[1]-x[0]}:h={y[1]-y[0]}:color=white@0.6:t=4"
        r = run('ffmpeg', '-v', 'error', '-y', '-i', f, '-vf', f"fps={12/dur},{box},scale=360:-1,tile=6x2", '-frames:v', '1', sheet)
        if r.returncode: warn.append('could not make the review sheet')

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('folder'); ap.add_argument('--sheet'); ap.add_argument('--text-only', action='store_true')
    ap.add_argument('--json', action='store_true'); a = ap.parse_args(); fix, warn = [], []
    if not os.path.isdir(a.folder): sys.exit('no such folder: ' + a.folder)
    text_checks(a.folder, fix, warn)
    if not a.text_only: video_checks(a.folder, fix, warn, a.sheet)
    if a.json: print(json.dumps({'folder': a.folder, 'pass': not fix, 'fix': fix, 'warn': warn, 'eyes': EYES}, indent=1, ensure_ascii=False))
    else:
        print('FIX ' if fix else 'PASS', os.path.basename(a.folder.rstrip('/')))
        for x in fix: print('  FIX :', x)
        for x in warn: print('  note:', x)
        if not fix and not a.text_only: print('  STILL TO CHECK BY EYE AND EAR:', '; '.join(EYES))
    sys.exit(1 if fix else 0)

if __name__ == '__main__': main()
