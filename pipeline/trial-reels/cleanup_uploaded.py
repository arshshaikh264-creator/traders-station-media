"""Delete the video AND data (whole folder) of reels that are uploaded everywhere. User rules, 29 Dec 2026:
 Arshad: once a topic's Trials and main are up on Instagram. Traders Station: once the version is up on Instagram and
 the topic's M version is up on Instagram's main feed AND on YouTube.
Usage (repo root, after git pull): python3 -I pipeline/trial-reels/cleanup_uploaded.py plan.json live_ts.json live_arshad.json [--apply]
 plan.json = {"traders": {"<topic without -a/-m>": "<YouTube link of its M>"}, "arshad": ["<folder>"],
              "shorts": {"<folder dated 2027-01-02 or later>": "<public YouTube link of that same version>"}}
 User, 2 Jan 2027: every version (M, A, B) of a Traders Station reel also goes on YouTube Shorts. So a folder dated
 2027-01-02 or later stays until that same version is public on YouTube itself; older folders keep the old rule.
 live_*.json = Windsor get_data (instagram, media_caption, media_permalink) of that page, fresh, last_29dT.
Refuses: a version whose caption is not live; Traders Station versions waiting, on hold, or sharing a video with one that waits;
an Arshad folder with any version not live. --apply stages the deletions and logs them; commit and push afterwards."""
import collections, json, re, subprocess, sys
B = 'pipeline/trial-reels/'
git = lambda *a: subprocess.run(['git', *a], check=True, capture_output=True, text=True).stdout
load = lambda f: json.load(open(f))
norm = lambda s: re.sub(r'\W+', '', (s or '').lower())
plan = load(sys.argv[1]); caps = [[(norm(x['media_caption']), x['media_permalink']) for x in load(f)['data']] for f in sys.argv[2:4]]
posted, S, hold = load(B+'posted.json'), load(B+'schedule.json'), None
hold = posted['hold']; done = posted['posted']
files, blob = collections.defaultdict(list), {}
for l in git('ls-tree', '-r', 'HEAD', 'reels').splitlines():
    a, f = l.split('\t'); d = f.split('/')[1]; files[d].append(f)
    if f.endswith('/reel.mp4'): blob[d] = a.split()[2]
def link(page, path):
    k = norm(git('show', 'HEAD:' + path))[:60]
    return next((u for c, u in caps[page] if len(k) > 20 and c.startswith(k)), None)
waiting = {d for d in list(S['slots']) + list(S['main_slots']) + list(hold) if d not in done}
out = {}; YT = lambda u: re.search(r'(shorts/|watch\?v=|youtu\.be/)[\w-]{11}', u or '')
for topic, yt in plan.get('traders', {}).items():
    if 'arshad' in topic: sys.exit('wrong page: ' + topic)
    M = topic + '-m'; own = plan.get('shorts', {})
    if M not in done or not YT(yt): print('KEEP  ', topic, 'M not on both'); continue
    for d in sorted(files):
        if not re.fullmatch(re.escape(topic) + '-[a-z]', d): continue
        u = link(0, f'reels/{d}/caption.txt') if f'reels/{d}/caption.txt' in files[d] else None
        twin = [x for x in waiting if d in blob and blob.get(x) == blob[d]]
        why = 'waiting' if d in waiting or d not in done else 'not live' if not u else f'same video as {twin}' if twin else 'this version not on YouTube yet' if d >= '2027-01-02' and not YT(own.get(d)) else ''
        print('KEEP  ' if why else 'DELETE', d, why or u)
        if not why: out[d] = u + ' | M on YouTube: ' + yt
for d in plan.get('arshad', []):
    if 'arshad' not in d: sys.exit('wrong page: ' + d)
    v = sorted({m[1] for f in files[d] if (m := re.search(r'_([A-Z])(?:_kw)?\.mp4$', f))})
    u = {x: link(1, f'reels/{d}/captions/{x}.txt') if f'reels/{d}/captions/{x}.txt' in files[d] else None for x in v}
    ok = v and all(u.values()) and len(set(u.values())) == len(v)
    print('DELETE' if ok else 'KEEP  ', d, '' if ok else 'not live: ' + str([x for x in v if not u[x]]))
    if ok: out[d] = u
n = sum(len(files[d]) for d in out); print(len(out), 'folders,', n, 'files')
if '--apply' in sys.argv and out:
    head = git('rev-parse', 'HEAD').strip(); L = B + 'uploaded_deleted.json'
    try: log = load(L)
    except FileNotFoundError: log = {'_about': 'Folders deleted after upload (user, 29 Dec 2026). To get one back: git checkout <restore_commit> -- reels/<folder>', 'folders': {}}
    for d in out:
        log['folders'][d] = {'live': out[d], 'files': len(files[d]), 'restore_commit': head}
    subprocess.run(['git', 'update-index', '--force-remove', '-z', '--stdin'], check=True, input='\0'.join(f for d in out for f in files[d]) + '\0', text=True)
    json.dump(log, open(L, 'w'), ensure_ascii=False, indent=1); git('add', L); print('staged')
