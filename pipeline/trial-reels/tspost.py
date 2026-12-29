"""Traders Station posting helper (this chat posts since 29 Dec 2026).
tspost.py due                      list due reels
tspost.py prep <folder>            make the keyword / zoomed copy, push it, print the video link, cover link, caption
tspost.py rec <folder> <media id>  record as posted and push"""
import json,sys,subprocess as S,datetime as D,os,re
R='/tmp/claude-0/s/799811387020/scratchpad/w';os.chdir(R)
G=['git','-c','user.name=Claude','-c','user.email=noreply@anthropic.com']
T='\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01Hm9dhi4KV8XCTNwX2SqWqf'
ist=lambda:D.datetime.now(D.timezone(D.timedelta(hours=5.5)))
def sh(*a,**k):return S.run(a,check=True,**k)
def out(*a):return S.check_output(a,text=True)
def push(msg):
    sh(*G,'commit','-qm',msg+T)
    for _ in range(4):
        sh('git','pull','-q','--rebase')
        if S.run(['git','push','-q','origin','HEAD:main']).returncode==0:return
    sys.exit('push failed')
sh('git','pull','-q','--rebase')
P='pipeline/trial-reels/posted.json';s=json.load(open('pipeline/trial-reels/schedule.json'));p=json.load(open(P))
done=lambda k:any(k in p.get(x,{}) for x in('posted','skip','hold'))
def due():
    n=ist().isoformat()
    return sorted((v,l,k) for l in('main_slots','slots') for k,v in s[l].items() if v<=n and not done(k))
c=sys.argv[1]
if c=='due':
    for x in due():print(*x)
    print('NOTE: after a timeout the Windsor history can show the post only 2-4 min later: check for up to 5 min before calling it failed, never repost before that')
    print('left: main',sum(not done(k) for k in s['main_slots']),'trial',sum(not done(k) for k in s['slots']))
    print('next',sorted((v[:16],l,k) for l in('main_slots','slots') for k,v in s[l].items() if v>ist().isoformat() and not done(k))[:4]);sys.exit()
f=sys.argv[2];main=f in s['main_slots']
if main and f in s['slots']:sys.exit('in both lists')
if 'arshad' in f:sys.exit('wrong page')
if main and not f.endswith('-m'):sys.exit('main must be -m')
z={'a':.92,'b':.91,'c':.90,'d':.89,'e':.88,'f':.87}.get(f[-1] if f[-2]=='-' else '',.90)
if c=='prep':
    if f not in [x[2] for x in due()]:sys.exit('not due')
    def blob(k):
        o=out('git','ls-tree','HEAD',f'reels/{k}/reel.mp4').split();return o[2] if o else None
    b=blob(f)
    tree=out('git','ls-tree','-r','HEAD','reels')
    same=[l for l in tree.splitlines() if b in l and l.endswith('/reel.mp4') and l.split('/')[1]!=f and l.split('/')[1] in p['posted']]
    if same:sys.exit('SAME VIDEO already posted: '+str(same))
    w='../tsp/'+f;os.makedirs(w,exist_ok=True)
    with open(w+'/src.mp4','wb') as o:sh('git','show',f'HEAD:reels/{f}/reel.mp4',stdout=o)
    sh('python3','pipeline/trial-reels/keyword_text.py',f,w+'/src.mp4',w+'/out.mp4',*([] if main else [str(z)]))
    n='reel-kw.mp4' if main else 'reel-zoom.mp4';os.makedirs('reels/'+f,exist_ok=True)
    sh('cp',w+'/out.mp4',f'reels/{f}/{n}');sh('git','add','--sparse',f'reels/{f}/{n}')
    push(('Keyword copy for main feed: ' if main else 'Zoomed-out copy for Trial Reel: ')+f)
    h=out('git','rev-parse','HEAD').strip();u=f'https://raw.githubusercontent.com/arshshaikh264-creator/traders-station-media/{h}/reels/{f}/'
    for x in [n]+(['cover_main.jpg'] if main else []):print(out('curl','-s','-o','/dev/null','-I','-w','%{http_code}',u+x),u+x)
    print('MAIN' if main else f'TRIAL {z}');print('--- caption');print(out('git','show',f'HEAD:reels/{f}/caption.txt'))
if c=='rec':
    t=ist();sl=D.datetime.fromisoformat((s['main_slots'] if main else s['slots'])[f])
    q=lambda x:x.strftime('%-I:%M %p')
    p['posted'][f]=f'media id {sys.argv[3]}, posted {q(t)} IST, {t:%-d %b %Y}, {q(sl)} slot, '+('main feed' if main else f'Trial Reel, zoomed-out {z:.2f}')+', keyword text'
    open(P,'w').write(json.dumps(p,indent=2,ensure_ascii=False)+'\n');sh('git','add',P)
    push(('Main feed reel posted: ' if main else 'Trial Reel posted: ')+f);print(p['posted'][f])
    if not main:sh('rm','-rf','../tsp/'+f)
