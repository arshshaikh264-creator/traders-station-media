# Day 2 SLOW PACING (user 19 Dec): pauses inserted into the body voice at sentence/section breaks; visuals follow a time-warp
# (TL.warp knots new->old body time) so stations, camera and SFX stay in sync. Voice speed is untouched.
import json, subprocess, re, sys, wave, numpy as np
exec(open('build39_defs.py').read())
GAP = .5   # hook -> body breath
SR = 48000
def rd(p):
    with wave.open(p) as w: n=w.getnchannels(); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,n); return a, sr
def wr(p,a,sr):
    with wave.open(p,'wb') as w: w.setnchannels(a.shape[1]); w.setsampwidth(2); w.setframerate(sr); w.writeframes(a.astype('<i2').tobytes())
body, bsr = rd('audio/body_fast.wav'); BDF = len(body)/bsr
out = subprocess.run(['ffmpeg','-v','info','-i','audio/body_fast.wav','-af','silencedetect=n=-35dB:d=0.07','-f','null','-'],capture_output=True,text=True).stderr
ev = [(k,float(v)) for k,v in re.findall(r'silence_(start|end): ([\d.]+)', out)]
sil=[]; st=None
for k,v in ev:
    if k=='start': st=v
    elif st is not None: sil.append((st,v)); st=None
secT = {round(a,2) for a,_ in SEC}
plain = lambda tx: tx.replace('*','').strip()
ins = []   # (old point, gap, caption index)
for k in range(1,len(CAP)):
    c = CAP[k][0]; prev = plain(CAP[k-1][1])
    g = .6 if round(c,2) in secT else (.35 if prev[-1:] in '.?!:' else (.15 if prev.endswith(',') else 0))
    if not g: continue
    near = [s for s in sil if s[0]-.45 <= c <= s[1]+.45]
    if not near: print('no silence near', c, CAP[k][1]); continue
    s0,s1 = min(near, key=lambda s: abs((s[0]+s[1])/2-c)); p = (s0+s1)/2
    ins.append((p,g,k))
# audio
pieces=[]; last=0
for p,g,k in ins:
    i=int(p*bsr); pieces += [body[last:i], np.zeros((int(g*bsr),body.shape[1]),'<i2')]; last=i
pieces.append(body[last:]); nb=np.concatenate(pieces); wr('audio/body.wav', nb, bsr)
TOT = sum(g for _,g,_ in ins); BD = round(BD + TOT, 2)
def a2n(o):  # audio-exact old->new
    return o + sum(g for p,g,_ in ins if p <= o)
capshift = {k: sum(g for p,g,kk in ins if p <= CAP[k][0] or kk <= k) for k in range(len(CAP))}
CAP2 = [(round(c + capshift[k],3), tx) for k,(c,tx) in enumerate(CAP)]
cmap = {round(c,2): round(c + capshift[k],3) for k,(c,_) in enumerate(CAP)}
SEC2 = [(cmap.get(round(a,2), a2n(a)), tt) for a,tt in SEC]
# visual warp knots (old,new): each insertion stretches a window of +-h old seconds by its gap
kn=[(-50.0,-50.0)]; C=0; pts=[p for p,_,_ in ins]
for i,(p,g,k) in enumerate(ins):
    lo = pts[i-1] if i else -9; hi = pts[i+1] if i+1<len(pts) else 999
    h = min(.65, (p-lo)/2-.01, (hi-p)/2-.01)
    kn += [(p-h, p-h+C), (p+h, p+h+C+g)]; C += g
kn.append((BDF+60, BDF+60+C))
WARP = [[round(n,4), round(o,4)] for o,n in kn]
json.dump({'ins': ins, 'warp': WARP, 'BD': BD}, open('work/slow.json','w'))
print('inserted', len(ins), 'total +%.2fs' % TOT, 'BD', BD)
CAP, SEC = CAP2, SEC2
def finish(tl): tl['warp'] = WARP; return tl
for i, (V, h) in enumerate(HOOKS.items()):
    hk = f'audio/hook{i+1}.wav'; OFF = round(dur(hk) + GAP, 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', hk, '-i', 'audio/body.wav', '-filter_complex', f'[0]apad=pad_dur={GAP}[h];[h][1]concat=n=2:v=0:a=1', '-ar', '48000', f'audio/voice_{V}.wav'], check=True)
    D = round(OFF + BD, 2); words = speech(f'audio/voice_{V}.wav', dur(f'audio/voice_{V}.wav'))
    caps = mkcaps(h['caps'], OFF, words) + mkcaps(CAP, BD, words, OFF)
    secs = [{'a': 0, 'b': OFF, 'title': h['pill'].split(' ', 1)[1]}] + [{'a': round(a + OFF, 3), 'b': round((SEC[k + 1][0] if k + 1 < len(SEC) else BD) + OFF, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
    tl = {'fps': 30, 'width': 1080, 'height': 1920, 'duration': D, 'theme': h['theme'], 'combo': h['combo'], 'ver': V, 'off': OFF,
          'hook': {'n': h['n'], 'pill': h['pill'], 'head': h['head']}, 'sections': secs, 'captions': caps, 'words': words}
    json.dump(finish(tl), open(f'web/tl_{V}.json', 'w'), ensure_ascii=False); print(V, 'OFF', OFF, 'D', D)
import shutil; shutil.copy('audio/body.wav', 'audio/voice_M.wav')
words = speech('audio/voice_M.wav', dur('audio/voice_M.wav')); caps = mkcaps(CAP, BD, words, 0)
secs = [{'a': round(a, 3), 'b': round(SEC[k + 1][0] if k + 1 < len(SEC) else BD, 3), 'title': tt} for k, (a, tt) in enumerate(SEC)]
json.dump(finish({'fps': 30, 'width': 1080, 'height': 1920, 'duration': BD, 'theme': 'map', 'combo': 'M', 'ver': 'M', 'off': 0, 'hook': None, 'sections': secs, 'captions': caps, 'words': words}), open('web/tl_M.json', 'w'), ensure_ascii=False); print('M', BD)
