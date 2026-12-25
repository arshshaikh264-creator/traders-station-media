"""Delete reel.mp4 files that are live on BOTH Instagram and YouTube (user rule, 25 Dec 2026).

Usage (repo root, after git pull): python3 pipeline/trial-reels/cleanup.py matches.json [--apply]
matches.json = {"<reel folder name>": "<YouTube link of that same video>"}
Without --apply it only lists. With --apply it stages the deletions and updates youtube_deleted.json;
commit and push afterwards. Works in a sparse/blobless clone (nothing is downloaded).
A folder is refused unless posted.json records its own Instagram post and no slot is still waiting for it.
"""
import json, re, subprocess, sys
B = 'pipeline/trial-reels/'
load = lambda n: json.load(open(B + n))
git = lambda *a: subprocess.run(['git', *a], check=True, capture_output=True, text=True).stdout
M = json.load(open(sys.argv[1])); posted = load('posted.json')['posted']; S = load('schedule.json'); D = load('youtube_deleted.json')
LIVE = re.compile(r'instagram\.com/|media_id|already on In')
YT = re.compile(r'(youtube\.com/(watch\?v=|shorts/)|youtu\.be/)[\w-]{11}')
waiting = [k for k in list(S['slots']) + list(S['main_slots']) if k not in posted]
ok = []
for f, url in M.items():
    p = f'reels/{f}/reel.mp4'
    why = ('no Instagram post recorded' if not LIVE.search(str(posted.get(f, ''))) else
           'still waiting to be posted' if f in waiting else
           'no YouTube link' if not YT.search(url) else
           'file not in repo' if not git('ls-files', '--', p).strip() else '')
    print('KEEP  ' if why else 'DELETE', p, why)
    if not why: ok.append((p, url))
if '--apply' in sys.argv and ok:
    head = git('rev-parse', 'HEAD').strip()
    for p, url in ok:
        git('update-index', '--force-remove', p)
        D['files'][p] = url; D.setdefault('restore_commits', {})[p] = head
    json.dump(D, open(B + 'youtube_deleted.json', 'w'), ensure_ascii=False, indent=1)
    git('add', B + 'youtube_deleted.json')
print(len(ok), 'to delete' if '--apply' not in sys.argv else 'staged for deletion')
