#!/usr/bin/env python3
"""Validator: rank new creator reels and pick ONE topic for @traders_station____.
Usage: validator.py candidates.json [--judge judge.json] [--now ISO] [--json]
candidates.json: scraper items (ownerUsername, shortCode, timestamp, videoPlayCount, caption, isPinned).
judge.json: {"<shortCode>": {"same_as":null or "<topic>","useful":0-5,"send":0-5,"provable":0-5,"why":"..."}}.
Without it a reel can be skipped but never picked: a script cannot judge usefulness, facts, or whether two
topics are really the same. Word overlap only suggests the closest topics; same_as is the decision.
Needs reels/*/notes.md and reels/*/caption.txt checked out."""
import argparse, collections, datetime as dt, glob, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
R = json.load(open(os.path.join(HERE, 'rules.json'), encoding='utf-8'))
STOP = set('''aur hai hain nahi toh kar karo karna mein par pe ka ki ke ko se ye yeh wo jo bhi sirf ek do teen kya kaise kaun
the and for you your with this that from are not has have was its more follow save comment share reel daily updates
education educational only purposes tradersstation learnandearn traders station disclaimer investment advice finance
financebros genzfinance genzfinancer stocklifters chartlifters paisaclassroom keywords india hindi dost bhejo hoti hota
apna apne aap aapko tum abhi agar phir sab koi liye baad pehle raha rahe rahi gaya kiya level simple video instagram com
https www reference version hook trial main feed http stockmarketindia sharemarket stockmarket'''.split())

def words(t):
    return {w for w in re.findall(r'[a-z]{3,}|\d{3,}', re.sub(r'(?<=\d),(?=\d)', '', t.lower())) if w not in STOP}

def topic(folder):
    t = re.sub(r'^\d{4}-\d\d-\d\d-', '', folder)
    return re.sub(r'(-v\d+)?-[a-gm]$', '', t)

def library(root):
    lib = {}
    for d in sorted(glob.glob(os.path.join(root, 'reels', '*'))):
        if not os.path.isdir(d): continue
        f = os.path.basename(d); e = lib.setdefault(topic(f), {'folders': [], 'refs': set(), 'words': set()})
        e['folders'].append(f); e['words'] |= words(topic(f).replace('-', ' '))
        for n in ('caption.txt', 'notes.md'):
            p = os.path.join(d, n)
            if not os.path.exists(p): continue
            t = open(p, encoding='utf-8').read()
            if n == 'notes.md': e['refs'] |= set(re.findall(r'instagram\.com/(?:reel|p)/([\w-]+)', t))
            else: e['words'] |= words(t)
    return lib

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('candidates'); ap.add_argument('--judge'); ap.add_argument('--now')
    ap.add_argument('--root', default=ROOT); ap.add_argument('--json', action='store_true'); a = ap.parse_args()
    items = json.load(open(a.candidates, encoding='utf-8')); items = items.get('items', items) if isinstance(items, dict) else items
    judge = json.load(open(a.judge, encoding='utf-8')) if a.judge else {}
    now = dt.datetime.fromisoformat(a.now.replace('Z', '+00:00')) if a.now else dt.datetime.now(dt.timezone.utc)
    lib = library(a.root)
    if not any(e['refs'] for e in lib.values()): sys.exit('no reel notes found: check out reels/*/notes.md and caption.txt first')
    own = {k: e for k, e in lib.items() if 'arshad' not in k}
    df = collections.Counter(w for e in own.values() for w in e['words']); N = len(own)
    idf = lambda w: math.log((N + 1) / (df[w] + 1)) + 0.1
    out = []
    for c in items:
        if c.get('isPinned'): continue
        s, cap = c['shortCode'], c.get('caption') or ''
        r = {'reel': s, 'by': c.get('ownerUsername'), 'status': 'OK', 'notes': [], 'score': None}
        exact = [k for k, e in own.items() if s in e['refs']]
        for why, rx in R['source_skip'].items():
            if re.search(rx, cap): r['status'] = 'SKIP'; r['notes'].append(why)
        if exact: r['status'] = 'SKIP'; r['notes'].insert(0, 'already made: ' + exact[0])
        elif any(s in e['refs'] for k, e in lib.items() if 'arshad' in k): r['notes'].append('made for @arshad_76__ only')
        cw = words(cap); tot = sum(map(idf, cw)) or 1
        near = sorted(((sum(idf(w) for w in cw & e['words']) / tot, k) for k, e in own.items()), reverse=True)[:3]
        r['closest'] = [f'{k} {v:.0%}' for v, k in near]
        if r['status'] != 'SKIP':
            age = max((now - dt.datetime.fromisoformat(c['timestamp'].replace('Z', '+00:00'))).total_seconds() / 3600, 1)
            vph = (c.get('videoPlayCount') or 0) / age
            part = {'reach': min(math.log10(vph + 1) / 4, 1), 'fresh': max(0, 1 - age / 72)}   # 10,000 views an hour = full marks
            j = judge.get(s)
            if j and 'same_as' not in j: sys.exit(f'{s}: judge must say same_as (null if it is a new topic)')
            if j and j['same_as']: r['status'] = 'SKIP'; r['notes'].insert(0, 'already made: ' + j['same_as'])
            elif j:
                for k in ('useful', 'send', 'provable'):
                    if not 0 <= j[k] <= 5: sys.exit(f'{s}: {k} must be 0 to 5')
                    part[k] = j[k] / 5
                r['score'] = round(sum(R['weights'][k] * v for k, v in part.items())); r['notes'].append(j.get('why', ''))
                if j['provable'] < 3: r['status'] = 'SKIP'; r['notes'].insert(0, 'facts not provable enough')
                elif r['score'] < R['min_score']: r['status'] = 'SKIP'; r['notes'].insert(0, f"score under {R['min_score']}")
            else: r['status'] = 'CHECK'; r['notes'].append('needs a judge; closest: ' + ', '.join(r['closest']))
            r['views_per_hour'] = round(vph)
        out.append(r)
    order = {'OK': 0, 'CHECK': 1, 'SKIP': 2}
    out.sort(key=lambda r: (order[r['status']], -(r['score'] or 0)))
    pick = next((r['reel'] for r in out if r['status'] == 'OK' and r['score'] is not None), None)
    if a.json: print(json.dumps({'pick': pick, 'reels': out}, ensure_ascii=False, indent=1)); return
    for r in out: print(f"{r['status']:5} {r['score'] if r['score'] is not None else '-':>3}  {r['by']:<16} {r['reel']}  {'; '.join(x for x in r['notes'] if x)}")
    print('PICK:', pick or 'none (nothing new and safe to make)')

if __name__ == '__main__': main()
