"""Background music by the user's method (25 Dec 2026): decide the TYPE of video first, then take the next track of that type in order.
No track repeats until every track of the type has been used. usage: pick('r71','A','educational') -> path of the mp3"""
import json,os
H=os.path.dirname(os.path.abspath(__file__)); LG=H+'/music_ledger.json'
LIB={l.split('|')[0]:l.strip().split('|')[1:] for l in open(H+'/lib.txt') if l.strip()}
def pick(reel,v,typ):
    L=json.load(open(LG)) if os.path.exists(LG) else []
    for e in L:
        if e['reel']==reel and e['version']==v and e['type']==typ: return f"{H}/src/{e['track']}.mp3"
    names=[e['track'] for e in L]; T=LIB[typ]; t=min(T,key=lambda n:(names.count(n),T.index(n)))
    L=[e for e in L if not (e['reel']==reel and e['version']==v)]+[dict(reel=reel,version=v,type=typ,track=t)]
    json.dump(L,open(LG,'w'),indent=1); return f'{H}/src/{t}.mp3'
