import json,numpy as np
D='/tmp/claude-0/s/192500004830/scratchpad/real/mh/'
def rot(a,ang):
    a=np.array(a,float);a/=np.linalg.norm(a);K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+np.sin(ang)*K+(1-np.cos(ang))*K@K
def between(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);s=np.linalg.norm(v);c=a@b
    if s<1e-8: return np.eye(3)
    return rot(v/s,np.arctan2(s,c))
def load():
    V=[];UV=[];F=[];FU=[];cur=''
    for l in open(D+'base.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt': UV.append([float(x) for x in p[1:3]])
        elif p[0]=='g': cur=p[1]
        elif p[0]=='f' and cur=='body':
            q=[x.split('/') for x in p[1:]]; F.append([int(x[0])-1 for x in q]); FU.append([int(x[1])-1 for x in q])
    V=np.array(V)
    for t in ('caucasian-male-young.target','universal-male-young-averagemuscle-averageweight.target'):
        for l in open(D+t):
            if l[0]=='#' or not l.strip(): continue
            i,x,y,z=l.split(); V[int(i)]+=[float(x),float(y),float(z)]
    V=np.stack([-V[:,0],V[:,2],V[:,1]],1)*.1
    return V,np.array(UV),F,FU
class Rig:
    def __init__(s):
        s.V,s.UV,s.F,s.FU=load(); sk=json.load(open(D+'default.mhskel')); s.B=sk['bones']; J={k:s.V[v].mean(0) for k,v in sk['joints'].items()}
        s.h={b:J[x['head']] for b,x in s.B.items()}; s.t={b:J[x['tail']] for b,x in s.B.items()}
        s.G={b:np.eye(4) for b in s.B}; s.ch={b:[] for b in s.B}
        for b,x in s.B.items():
            if x['parent']: s.ch[x['parent']].append(b)
        W=json.load(open(D+'default_weights.mhw'))['weights']; s.W={b:(np.array([i for i,_ in w],int),np.array([v for _,v in w])) for b,w in W.items() if w}
    def desc(s,b):
        o=[b]
        for c in s.ch[b]: o+=s.desc(c)
        return o
    def P(s,b,tail=False): return (s.G[b]@np.append((s.t if tail else s.h)[b],1))[:3]
    def R(s,b,M,piv=None):
        p=s.P(b) if piv is None else piv; T=np.eye(4);T[:3,:3]=M;T[:3,3]=p-M@p
        for d in s.desc(b): s.G[d]=T@s.G[d]
    def move(s,d):
        T=np.eye(4);T[:3,3]=d
        for b in s.G: s.G[b]=T@s.G[b]
    def ik(s,up,lo,end,T,pole):
        S,E,W=s.P(up),s.P(lo),s.P(end); a=np.linalg.norm(E-S);b=np.linalg.norm(W-E); d=T-S; L=min(np.linalg.norm(d),(a+b)*.995); n=d/np.linalg.norm(d)
        x=(a*a-b*b+L*L)/(2*L); h=np.sqrt(max(a*a-x*x,0)); p=pole-(pole@n)*n; p/=np.linalg.norm(p); E2=S+n*x+p*h
        s.R(up,between(E-S,E2-S)); E=s.P(lo);W=s.P(end); s.R(lo,between(W-E,S+n*L-E)); return np.linalg.norm(d)/(a+b)
    def skin(s):
        n=len(s.V);O=np.zeros((n,3));tw=np.zeros(n);H=np.c_[s.V,np.ones(n)]
        for b,(i,w) in s.W.items(): O[i]+=w[:,None]*(H[i]@s.G[b].T)[:,:3]; tw[i]+=w
        m=tw>0; O[m]/=tw[m,None]; return O
def pose(cfg):
    r=Rig(); X=(1,0,0); d=np.radians
    r.R('root',rot(X,-d(cfg['pelvis'])))
    for b,a in cfg['spine'].items(): r.R(b,rot(X,-d(a)))
    r.R('root',rot((0,1,0),d(cfg.get('roll',0)))); r.move(np.array(cfg['hip'])-(r.P('upperleg01.L')+r.P('upperleg01.R'))/2)
    for s,sg in (('L',1),('R',-1)):
        sg=-1 if s=='L' else 1
        for b in ('clavicle','shoulder01'): r.R(f'{b}.{s}',rot((0,0,1),sg*d(cfg['shrug'])))
        g=np.array(cfg['grip'])*[sg,1,1]; k=r.ik('upperarm01.'+s,'lowerarm01.'+s,'wrist.'+s,g,np.array(cfg.get('elbow_in',cfg['elbow']) if sg>0 else cfg['elbow'])*[sg,1,1])
        f=np.array(cfg['ankle'])*[sg,1,1]; q=r.ik('upperleg01.'+s,'lowerleg01.'+s,'foot.'+s,f,np.array(cfg.get('knee_in',cfg['knee']) if sg>0 else cfg['knee'])*[sg,1,1]); print(s,'reach arm %.2f leg %.2f'%(k,q))
        # foot direction
        ft=r.P('foot.'+s,True)-r.P('foot.'+s); r.R('foot.'+s,between(ft,np.array(cfg['toe'])*[sg,1,1]))
        # hand: knuckle direction + palm down
        w=r.P('wrist.'+s); kn=(r.P('finger2-1.'+s)+r.P('finger4-1.'+s))/2; r.R('wrist.'+s,between(kn-w,np.array(cfg['hand'])*[sg,1,1]))
        w=r.P('wrist.'+s); ax=np.array(cfg['hand'])*[sg,1,1]; ax=ax/np.linalg.norm(ax); ac=r.P('finger5-1.'+s)-r.P('finger2-1.'+s); ac-=ac@ax*ax; want=np.array([sg,0,0.]); want-=want@ax*ax; r.R('wrist.'+s,between(ac,want))
        cv=np.array([1.,0,0])
        for fi in (2,3,4,5):
            for j,a in zip((1,2,3),cfg['curl']): r.R(f'finger{fi}-{j}.{s}',rot(cv,-d(a)))
        r.R(f'finger1-1.{s}',rot((0,1,0),sg*d(-25))); r.R(f'finger1-1.{s}',rot((1,0,0),-d(35)))
    return r
CFG=dict(pelvis=44,spine={'spine05':7,'spine04':8,'spine03':8,'spine02':8,'spine01':6,'neck01':-16,'neck02':-18,'neck03':-18,'head':-20},hip=(0,-.46,1.0),shrug=10,
  grip=(.30,.36,1.0),elbow=(.9,-.1,-.45),ankle=(.20,-.40,.51),knee=(.45,1,.15),toe=(.12,1,-.55),hand=(-.05,1,-.12),curl=(50,75,45))

HANG=dict(CFG,hip=(.17,-.44,.965),roll=9,knee_in=(1,.42,-.30),elbow_in=(.9,-.3,-.75),spine=dict(CFG['spine'],neck01=-17,neck02=-19,neck03=-19,head=-18))
