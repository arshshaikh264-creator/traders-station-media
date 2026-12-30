"""build8x.py N : generic builder (reel 83 on). Data in d<N>.py -> reelN[,2,3]/web/scenes.js + spec.py"""
import sys,json,re,importlib
T='/home/user/traders_station/'; sys.path[:0]=[T,T+'tools']
from build82 import fit,EL,SRC
import align
N=sys.argv[1]; D=importlib.import_module('d'+N)
EL2=EL+''.join(f'  else if (k === "{k}") {fn};\n' for k,fn in dict(sc='scX(g, p, t, conv)',iform='iformX(g, p, t, conv)',gauge='gaugeX(g, p, t, conv)',bal='balX(g, p, t, conv)',lock='lockX(g, p, t, conv)',two='twoX(g, p, t, conv)',hcard='hcardX(g, p, t, conv)',phoney='phoneyX(g, p, t, conv)',clist='clistX(g, p, t, conv)',atom='atomX(g, p, t, conv)',drop='dropX(g, p, t)',gbar='gbarX(g, p, t)',beam='beamX(g, p, t, conv)',flask='flaskX(g, p, t)',fall='fallX(g, p, t, conv)',pool='poolX(g, p, t, conv)',gline='glineX(g, p, t, conv)',hmark='hmarkX(g, p, t, conv)',hphone='hphoneX(g, p, t, conv)',cchart='cchartX(g, p, t, conv)',ten='tenX(g, p, t, conv)',refp='refpX(g, p, t, conv)').items())
def hookcaps(n,v):
    s=align.Script(f'{T}reel{n}/audio/hook{v}.wav',[c.strip() for c in D.HOOK[v].split('|')]); return [(max(0 if i==0 else .05,t),d) for i,(t,d) in enumerate(s.caps)]
for i,vs in enumerate(getattr(D,'VS',('MAD','BE','CF'))):
    n=N+['','2','3'][i]; B0,C0,EE,ry=D.B[i],D.C[i],D.E[i],D.RY[i]; ts=[b[0] for b in B0]
    BE=[[f'b{j+1}',ts[j],ts[j+1] if j+1<len(ts) else 999,b[1]] for j,b in enumerate(B0)]
    for a,b0 in enumerate(EE):
        if b0[0]=='phoney' and b0[2] is None:
            nx=[e[1] for e in EE if e[0]=='phoney' and e[1]>b0[1] and not any(b0[1]<q<=e[1] for q in ts)]
            if nx: b0[2]=round(min(nx)+.05,2)
    HD={f'b{j+1}':[[b[0],b[2],40,'gr'],[round(b[0]+.1,2),b[3],fit(b[3]),b[4]]] for j,b in enumerate(B0)}
    HH={v:[[s,min(z,fit(s,z)),c] for s,z,c in ((D.HOOKH[v][0],40,'gr'),(D.HOOKH[v][1],128,D.HOOKH[v][2]))] for v in vs}
    hk={v:(getattr(D,'HOOKT',{}).get(v) or hookcaps(n,v)) for v in vs}; print(n,hk); he={v:D.HOOKE[v] for v in vs}
    s=open(SRC).read()
    for k,val in (('BEATS',BE),('HD',HD),('HOOKH',HH),('HOOKE',he),('BODYE',EE)):
        s,c=re.subn(rf'^const {k} = .*;$',lambda m:f'const {k} = {json.dumps(val,ensure_ascii=False)};',s,count=1,flags=re.M); assert c==1,k
    s=s.replace('// ===== Reel 81 · Flight cancel refund',f'// ===== Reel {N} · {D.TITLE}').replace('FLIGHT CANCEL REFUND',D.LABEL).replace('o: () => "#FF9F43"','o: () => "#FF9F43", k: () => "#FF6EC1"')
    s=re.sub(r'total: \d+',f'total: {len(B0)}',s); s=s.replace('function el(e, t, conv, end) {',open(T+'tools/patch_x82.js').read()+open(T+'tools/patch_x83.js').read()+open(T+'tools/patch_x85.js').read()+open(T+'tools/patch_x86.js').read()+open(T+'tools/patch_x87.js').read()+open(T+'tools/patch_x88.js').read()+open(T+'tools/patch_x110.js').read()+open(T+'tools/patch_sc.js').read()+'function el(e, t, conv, end) {',1)
    s=s.replace('T(mo, 0, -100, 40,','T(mo, 0, -100, fitA(mo, 40, 262),').replace('T(dy, 0, 108, 190, "#111"','T(dy, 0, dy.length > 2 ? 78 : 108, dy.length > 2 ? 98 : 190, "#111"')
    s=s.replace('const p = P(t, t0, .35) * out(t, t1);','const p = k === "sc" ? (t1 != null && t >= t1 + .05 ? 0 : P(t, t0 - .3, .35)) : P(t, t0, .35) * out(t, t1); /*HARDSC*/',1); assert 'HARDSC' in s
    s=s.replace('  else if (k === "follow")',EL2+'  else if (k === "follow")',1); open(f'{T}reel{n}/web/scenes.js','w').write(s)
    open(f'{T}reel{n}/spec.py','w').write(f'TITLE={D.TITLE!r}\nBEATS={BE!r}\nBODY0={C0!r}\nHOOK={hk!r}\nHOOKE={he!r}\nBODYE={EE!r}\nHEADS={{}}\nHOOKH={{}}\nTURN={ry[1]}\nQ={ry[2]}\nRISERS={ry[0]!r}\n')
