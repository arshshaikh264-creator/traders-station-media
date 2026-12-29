"""dup.py <get_data json> <folder>...: does a caption match a post already on Instagram?"""
import json,sys,re,subprocess as S
n=lambda x:re.sub(r'\W+','',x or '').lower()[:60]
d=json.load(open(sys.argv[1]))['data'];m={n(x['media_caption']):x for x in d if n(x['media_caption'])}
print(len(d),'posts, newest',max(x['timestamp'] for x in d))
for f in sys.argv[2:]:
    c=S.check_output(['git','-C','/tmp/claude-0/s/799811387020/scratchpad/w','show',f'HEAD:reels/{f}/caption.txt'],text=True);x=m.get(n(c));print(f,'ALREADY '+str(x['media_permalink']) if x else 'new')
