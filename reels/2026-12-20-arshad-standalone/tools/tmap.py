#!/usr/bin/env python3
"""Old->new time map after re-pacing the voice (buildS v2), so spec.py visuals stay on the words.
usage: python3 tmap.py rNN   (needs rNN/audio/body_v1.wav + hook{i}_v1.wav saved BEFORE buildS v2 ran)
writes rNN/ts/tmap.json {body: [[old,new],...], hook: {V: [[old,new],...]}}"""
import sys, json, numpy as np
sys.path.insert(0, '/tmp/claude-0/s/192500004830/scratchpad/tsa/tools'); import walign
SP = '/tmp/claude-0/s/192500004830/scratchpad'; N = sys.argv[1]; A = f'{SP}/{N}/audio'
exec(open(f'{SP}/standalone/scripts.py').read()); S = R[N]
toks = lambda tx: tx.replace('*', '').split()
def pts(a, b):
    P = [(0.0, 0.0)]
    for (s0, e0), (s1, e1) in zip(a, b):
        for o, n in ((s0, s1), (e0, e1)):
            if o > P[-1][0] + .01 and n > P[-1][1] + .005: P.append((round(o, 3), round(n, 3)))
    return P
def body_clock(W, wav):  # body clock 0 = first word start - .05 in the old build (off0), same in v2 (pace starts at first word - .05)
    return W
FLAT = [w for _, l in S['LINES'] for w in toks(l)]
old = walign.align(f'{A}/body_v1.wav', FLAT); new = walign.align(f'{A}/body.wav', FLAT)
out = {'body': pts(old, new), 'hook': {}}
for i, V in enumerate('ABCDEF'):
    HT = toks(S['HOOKS'][i][2])
    out['hook'][V] = pts(walign.align(f'{A}/hook{i+1}_v1.wav', HT), walign.align(f'{A}/hook{i+1}.wav', HT))
json.dump(out, open(f'{SP}/{N}/ts/tmap.json', 'w'))
P = np.array(out['body']); print(N, 'body anchors', len(P), 'end old->new', P[-1])
