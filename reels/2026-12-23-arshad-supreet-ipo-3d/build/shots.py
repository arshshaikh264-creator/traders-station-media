from lib import *
import lib
from clone import Clone
pi=math.pi;rnd=random.Random(7)
ENV=np.load(H+'/env.npy') if os.path.exists(H+'/env.npy') else np.zeros(4000)
def mouth(t): return float(ENV[min(len(ENV)-1,max(0,int(round(t*30))))])
def talk(c,t,yaw=0,pitch=0,k=1.):
    m=mouth(t);c.pose(yaw+3.2*math.sin(t*1.9)+1.5*math.sin(t*4.3),pitch+2.2*math.sin(t*2.7+1)+3.2*m*k,1.8*math.sin(t*1.4),m*k,.6*math.sin(t*9))
def bokeh(y,seed=4):
    r=random.Random(seed);W={k:[] for k in range(4)};cols=(('#ffb45a',7),('#ffe0b0',6),('#ff5a3a',6),('#8fb8ff',5))
    plane(60,40,mat('#1a2550',1,em=.55),(0,y+9,6))
    for row,(yy,n,hm) in enumerate(((y+6,17,13),(y,13,8.5))):
        for k in range(n):
            w=r.uniform(1.7,2.7);x=(k-n/2)*2.35+r.uniform(-.4,.4);h=r.uniform(3,hm);box((w,1.5,h+8),mat('#141c3c' if row==0 else '#0b1026',.9,em=.25),(x,yy,(h-8)/2))
            for a in range(int(w/.38)):
                for b in range(int((h+4)/.5)):
                    if r.random()<.34: W[r.choices(range(4),(5,4,1,1))[0]].append((x-w/2+.25+a*.38,yy-.78,h-.4-b*.5,.17,.26))
    for k,(c,e) in enumerate(cols): quads(W[k],mat(c,em=e))
# ---------------------------------------------------------------- 1 drop + crown
def s1():
    reset('#04060b',.5);liq=mat(ORG,.12,coat=1.,key='liq');liq.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(*lin(RED),1);liq.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.25
    for i in range(26): box((rnd.uniform(.05,.16),.05,rnd.uniform(2,6)),mat(rnd.choice(['#5e7fb8','#b8c6e0','#ff5a2a']),em=rnd.uniform(.6,2.2),key=f'st{i}'),(rnd.uniform(-7,7),9+rnd.uniform(-1,3),rnd.uniform(0,7)))
    area((-3,-2,4),(0,0,1),260,1.6,'#cfe0ff');area((3,1.5,3),(0,0,.8),300,1.2,'#ffd9b0');area((0,3,5),(0,0,1),200,2)
    cyl(9,.05,mat('#0b1020',.08,.6),(0,0,-.10));prof=[(1.5,-.08),(1.62,.02),(1.66,.05),(1.7,.02),(1.72,-.08)];lathe(prof,mat(SIL,.15,1),n=96)
    # drop
    pr=[(0,-.42)]+[(.42*math.sin(a)*(1 if a>pi/2 else 1)*(1 if a<pi/2 else (1-(a-pi/2)/(pi/2))**.25),-.42*math.cos(a) if a<pi/2 else .85*((a-pi/2)/(pi/2))**1.25) for a in[pi*i/40 for i in range(1,40)]]+[(0,.86)]
    dr=mv(lathe(pr,liq,(0,0,3)))
    N,M=192,30;base=np.zeros(((M+22)*N,3));f=[]
    R=M+22
    for j in range(R-1):
        for i in range(N): k=(i+1)%N;f.append((j*N+i,j*N+k,(j+1)*N+k,(j+1)*N+i))
    cr=obj(mesh(base,f),liq);cr.data.shade_smooth();th=np.arange(N)/N*2*pi
    sp=(.5+.5*np.cos(13*th+.8*np.sin(3*th)))**2.2*(.75+.25*np.sin(5*th+1))
    dp=[];
    for i in range(70): a=rnd.uniform(0,2*pi);dp.append((mv(ball(rnd.uniform(.02,.075),liq,n=14)),a,rnd.uniform(.5,1.1),rnd.uniform(1.6,3.4),rnd.uniform(0,.35)))
    tx=mv(text('₹142',.95,mat('#F4F5F7',.18,.85,em=.25),(0,.1,1.9),ex=.09,bev=.018));ti=mv(text('NAYA IPO',.56,mat('#ffffff',.3,em=.9),(0,.9,3.24),ex=.05,bev=.01));c=Cam(50,2.2);T0=1.62
    def u(t):
        z=1.95+.03*math.sin(t*5)-(max(0,t-1.05)**2)*6.2;dr.location=(0,0,z);s=1 if z>.1 else .001;st=1+.12*max(0,t-1.1);dr.scale=(s/st**.5,s/st**.5,s*st)
        q=max(0,t-T0);h=1.15*math.sin(min(pi,(q/2.9)**.55*pi)) if q>0 else 0;rad=.35+.55*(1-math.exp(-q*2.2));V=[]
        for j in range(R):
            if j<22: # pool
                s_=j/21;r=np.full(N,1.62-(1.62-rad)*s_);zz=.0+.035*np.sin(r*16-q*13)*np.exp(-q*.7)*min(1,q*4)*(1-s_)
            else:
                s_=(j-22)/(M-1);g=1-abs(2*s_-1);g2=g**.8;outer=s_<.5;hh=h*(.42+.58*sp)
                r=rad+.36*h*g2**2*(.7+.3*sp)-(.0 if outer else .07*(1-g2)+.035)*min(1,q*6);zz=hh*g2
                if s_>=.999: r=np.full(N,.0);zz=np.full(N,.02)
            V.append(np.stack([r*np.cos(th),r*np.sin(th),np.broadcast_to(zz,(N,))],1))
        cr.data.vertices.foreach_set('co',np.concatenate(V).astype('f4').ravel());cr.data.update()
        for o,a,vr,vz,d in dp:
            p=q-d*.4;r=.6+vr*p*.75;zz=.5+vz*p*.62-1.15*p*p*.75;o.location=(r*math.cos(a),r*math.sin(a),zz if p>0 and zz>0 else -1)
        ti.scale=(max(.001,ease(-.25,.12,t)*(1-io(1.5,1.7,t))),)*3
        k=back(1.85,2.5,t);tx.scale=(max(.001,k),)*3;tx.location=(0,.1,.5+1.62*k+.03*math.sin(t*2));tx.rotation_euler=(pi/2,0,.25*math.sin((t-2)*.9))
        a=-.28+.12*t;d=lerp(6.1,6.9,io(1.4,2.6,t));c.at((d*math.sin(a),-d*math.cos(a),lerp(2.0,2.5,io(1.4,3,t))),(0,0,lerp(1.45,.95,io(1.2,2.2,t))),(0,-.4,1))
    return u
# ---------------------------------------------------------------- 2 lab + phone
def s2():
    reset('#080b14',.7);area((-3,-3,4),(0,0,1),220,1.8,'#ffe8d0');area((3.5,1,3),(0,0,1),160,1.2,'#ff7a4a');area((0,-4,1.5),(0,0,1),40,2,'#a9c4ff')
    box((12,5,.12),mat('#15171d',.25,.3,coat=.6),(0,1,-.06))
    for z in(1.0,2.3,3.6,4.9): 
        box((9,.7,.06),mat(SIL,.3,1),(0,3.2,z))
        for i in range(15):
            x=-4.2+i*.6;h=rnd.uniform(.45,.85);q=rnd.choice([RED,'#23315f','#d9dbe0',RED,'#23315f']);cyl(.17,h,mat(q,.3,coat=.4),(x,3.1,z+.03+h/2),n=24);cyl(.1,.12,mat(IV,.4),(x,3.1,z+h+.08),n=20)
    for x in(-4.5,4.5): box((.08,.7,6),mat(SIL,.3,1),(x,3.2,3))
    fl=[(0,.02),(.95,.02),(1.02,.1),(.98,.25),(.3,1.75),(.26,1.95),(.26,2.45),(.33,2.52)];E=empty((.55,1.15,0))
    lathe(fl+[(.30,2.5),(.23,2.44),(.23,1.95),(.27,1.74),(.93,.26),(.95,.12),(.0,.06)],mat('#ffffff',.02,tr=1,ior=1.3),par=E,n=72)
    lathe([(0,.07),(.92,.09),(.93,.25),(.62,.95),(0,.95)],mat(ORG,.15,em=.55),par=E,n=64)
    bub=[(mv(ball(rnd.uniform(.02,.05),mat('#ffb08a',.1,em=1),n=12,par=E)),rnd.uniform(-.5,.5),rnd.uniform(-.3,-.1),rnd.random()) for _ in range(16)]
    e,p=phone();mv(e);m2=img('ph2',em=1.05);c=Cam(55,1.8)
    box((.5,.5,.08),mat(CHAR,.3,.6),(-.3,-.75,.04),bev=.02)
    def u(t):
        a=io(4.05,5.6,t);flip=io(7.25,7.75,t);e.location=(-.3,-.8,.98);e.rotation_euler=(-.16,.05-.05*a,.32-.3*a+2*pi*flip+.13*math.sin((t-5.6)*1.3)*a)
        p.data.materials[0]=img('ph2',em=1.05) if t>7.5 else img('ph1',em=1.05)
        for o,x,y,ph in bub: k=(t*.35+ph)%1;w=(.93-.62*k*.75);o.location=(x*w,y,.12+k*.8)
        g=lambda A,B:tuple(lerp(i,j,a) for i,j in zip(A,B));d=(t-5.6)*.03
        c.at(g((1.9,-5.2,2.5),(-.12,-4.0+d*0-max(0,t-5.6)*-.10,1.12)),g((.25,.6,1.05),(-.28,-.8,.88)),(-.3,-.85,1))
    return u
# ---------------------------------------------------------------- 3 counter machine
def room(warm=True):
    for i in range(22): box((.5,.12,7),mat('#3a2022' if i%2 else '#5e2422',.7),(-5.2+i*.5,3.6,2.5))
    box((14,7,.2),mat('#2a1a12',.35,coat=.4),(0,.8,-.1))
def s3():
    reset('#0a0a10',.6);room();area((-2.5,-4.5,4),(0,0,1.2),620,1.6,'#ffe3c0');area((3,-2,2.5),(0,0,1),260,1,'#ff8a6a');area((0,2.5,4),(0,1,1),120,2,'#ffc890')
    B=empty((0,0,1.25));box((3.1,.8,2.3),mat(CHAR,.35,.5),(0,.1,0),bev=.07,par=B);box((2.9,.1,2.1),mat('#101116',.4),(0,-.3,0),bev=.03,par=B)
    for z in(1.16,-1.16): box((3.3,.95,.09),mat(GOLD,.25,1),(0,.08,z),bev=.03,par=B)
    text('SUPREET CHEMICALS',.23,mat(IV,.4,em=.35),(0,-.37,.83),par=B,ex=.01);text('EXAMPLE · 1 LOT',.17,mat(GOLD,.4,em=.5),(0,-.37,.55),par=B,ex=.01,w=800)
    text('₹8 × 105 SHARES',.2,mat(IV,.4,em=.35),(0,-.37,-.6),par=B,ex=.01);text('AGAR ₹150 PE LIST HUA',.14,mat(GOLD,.4,em=.5),(0,-.37,-.87),par=B,ex=.01,w=800)
    box((.6,.1,.86),mat(RED,.35,coat=.5),(-1.02,-.36,-.02),bev=.02,par=B);text('₹',.62,mat('#fff' if 0 else '#ffffff',.3,em=.3),(-1.02,-.42,-.02),par=B,ex=.01)
    D=[]
    for i in range(3):
        x=-.34+i*.68;n=14;v=[];f=[]
        for k in range(n+1): q=k/n*2-1;v+=[(-.31,-.06*(1-q*q),q*.4),(.31,-.06*(1-q*q),q*.4)]
        for k in range(n): f.append((2*k,2*k+1,2*k+3,2*k+2))
        nm=f'dg{i}';me=mesh(v,f,[(0,0)]*(4*n));o=obj(me,img('digits',.45),(x,-.36,-.02),par=B);o.data.materials[0].node_tree.nodes['Image Texture'].extension='REPEAT';me.shade_smooth();D.append((o,n))
    # window: hide drums above/below using front masks
    for z,h in((.41,.05),(-.45,.05)): box((2.75,.12,h),mat(GOLD,.25,1),(0,-.38,z),bev=.012,par=B)
    for x in(-.69,0,.68,1.37,-1.37): box((.05,.12,.9),mat(GOLD,.25,1),(x,-.38,-.02),bev=.012,par=B)
    L=mv(empty((1.62,0,-.1),par=B));cyl(.045,.9,mat(SIL,.2,1),(0,0,.45),par=L);ball(.15,mat(RED,.15,coat=1),(0,0,.95),par=L);c=Cam(50,3.2)
    def u(t):
        for i,((o,n),d) in enumerate(zip(D,(8,4,0))):
            x=ease(9.5,10.55+i*.22,t,2.6);c0=1-(d+.5)/10+(1-x)*(2+i*.6);U=[]
            for k in range(n):
                a=c0+(k/n-.5)*.094;b=c0+((k+1)/n-.5)*.094;U+=[0,a,1,a,1,b,0,b]
            o.data.uv_layers[0].data.foreach_set('uv',U);o.data.update()
        L.rotation_euler=(.9*math.sin(pi*io(9.5,10.4,t)),0,0);a=lerp(-.35,.05,io(9.5,11.2,t));d=lerp(8.6,7.7,io(9.6,11.7,t));c.at((d*math.sin(a),-d*math.cos(a),1.7),(0,0,.72),(0,-.35,1.2))
    return u
# ---------------------------------------------------------------- office
def office(desk=False):
    reset('#0a0d1a',.55);bokeh(14);r=mat('#1a1012',.75)
    for x in(-1.35,-1.2,-1.05,-.9,.92,1.07,1.22,1.37): tube([(x,1.7,-.5),(x,1.7,4)],.085,mat('#7a2320',.7))
    for z in(2.62,): box((5,.1,.05),mat(GOLD,.3,1),(0,1.5,z))
    for x,y,z in((-.44,.95,1.98),(.52,1.15,2.1)):
        lathe([(.02,.26),(.05,.24),(.17,0),(.165,0),(.045,.22)],mat(GOLD,.25,1),(x,y,z));ball(.05,mat('#ffd08a',em=25),(x,y,z+.05));cyl(.006,1.2,mat(INK),(x,y,z+.85));point((x,y,z-.05),7,.05,'#ffc27a')
    area((-1.1,-1.7,2.3),(0,0,1.4),62,.8,'#ffe6d0');area((1.3,.5,1.9),(0,0,1.45),40,.5,'#ff7a4a');area((-1.0,.9,2.1),(0,0,1.45),60,.5,'#6f9cff');area((.5,-2.4,1.2),(0,0,1.2),26,1.2,'#9db6ff')
def s4():
    office();c=Clone();m=Cam(60,1.6)
    def u(t):
        talk(c,t,lerp(-26,3,io(11.8,12.7,t)),lerp(16,0,io(11.8,12.6,t)));d=lerp(1.75,1.2,io(11.75,14.9,t));m.at((lerp(-.28,.1,io(11.7,14.9,t)),-d,1.55),(0,0,1.475),(0,-.05,1.58))
    return u
def s9():
    office();c=Clone((.0,0,0));m=Cam(60,1.8);g=mat(GRN,.25,.2,em=.0);t1=mv(text('5.63%',.26,mat('#ffffff',.25,.0,em=.9),(0,.28,1.965),ex=.03,bev=.006))
    def u(t):
        talk(c,t,lerp(8,-3,io(30,31,t)),2);k=back(30.65,31.15,t);t1.scale=(max(.001,k),)*3;t1.rotation_euler=(pi/2,0,.12*math.sin(t*1.6));m.at((lerp(.22,-.1,io(30,32.7,t)),-lerp(2.25,2.05,io(30,32.7,t)),1.6),(0,0,1.5),(0,-.05,1.6))
    return u
def s10():
    office();c=Clone();m=Cam(70,1.5)
    def u(t): talk(c,t,lerp(12,0,io(32.5,33.1,t)),lerp(6,-1,io(32.5,33.2,t)));m.at((lerp(.35,0,io(32.5,34.4,t)),-lerp(1.35,.92,ease(32.5,33.9,t)),1.57),(0,0,1.5),(0,-.05,1.58))
    return u
def s15():
    office();c=Clone();m=Cam(50,2.4);m.d.shift_y=-.135;box((2.6,.62,.06),mat('#3a1d14',.3,coat=.5),(0,-.52,.98),bev=.012);box((2.5,.5,.9),mat('#1a1012',.6),(0,-.5,.5))
    P=[]
    for x,col,s in((-.205,GRN,'APPLY?'),(.205,RED,'AVOID?')):
        e=empty((x,-.80,1.09),rot=(-.42,0,0));box((.385,.08,.2),mat(CHAR,.3,.7),(0,.03,0),bev=.015,par=e);b=mv(box((.35,.09,.165),mat(col,.25,em=.45,coat=.8),(0,-.02,0),bev=.02,par=e));text(s,.076,mat('#ffffff',.3,em=2.2),(0,-.0485,0),ex=.004,par=b);P.append(b)
    def u(t):
        talk(c,t,lerp(0,10,io(49.6,49.9,t))-lerp(0,18,io(50.3,50.6,t))+lerp(0,8,io(51,51.3,t)),3)
        for b,a in zip(P,(49.65,50.45)): b.location[1]=-.02+.05*math.sin(pi*min(1,max(0,(t-a)/.4)))
        m.at((lerp(-.15,.12,io(49.4,52.2,t)),-2.75,1.62),(0,-.2,1.26),(0,-.3,1.45))
    return u
# ---------------------------------------------------------------- plant
def plant(dusk):
    reset('#e59a63' if dusk else '#f2c9a0',.55 if dusk else .75,top='#1b2550' if dusk else '#4d79b8')
    sun=bpy.data.lights.new('s','SUN');sun.energy=2.6;sun.angle=.05;sun.color=lin('#ffc08a');o=obj(sun);o.rotation_euler=(math.radians(58),0,math.radians(-50))
    box((160,160,.2),mat('#3b3c42',.8),(0,40,-.1));box((60,5,.02),mat('#26272c',.7),(0,-1.2,.02))
    for i in range(-12,13): box((1.2,.12,.01),mat(IV,.6),(i*2.6,-1.2,.04))
    TK=[]
    for i,(x,y) in enumerate(((-7,9),(-2.3,9.5),(2.4,9),(7.2,9.6),(-4.8,14.5),(0,15),(5,14.6))):
        h=5.4 if y<12 else 7;cyl(2.1,h,mat('#d9dce2',.35,.35),(x,y,h/2),n=64,bev=.05);lathe([(2.12,h),(1.2,h+.55),(0,h+.7)],mat('#bfc3cb',.4,.4),(x,y,0));cyl(2.13,.5,mat(RED if i%2==0 else NAVY,.4),(x,y,h*.72),n=64,bev=.01)
        ring(2.15,.03,mat(GOLD,.4,.5),(x,y,h+.55));[box((.05,.05,.6),mat(GOLD,.4,.5),(x+2.15*math.cos(a),y+2.15*math.sin(a),h+.3)) for a in[2*pi*k/14 for k in range(14)]]
        if y<12: text(f'T-{i+11}',.75,mat(INK,.5),(x,y-2.14,h*.47),ex=.01)
        for k in range(12): box((.5,.04,.04),mat(GOLD,.4,.5),(x+1.2,y-1.85,.4+k*h/12))
    for x,h in((-11,13),(10.5,15),(3.2,17),(-6,16)): cyl(.45,h,mat(SIL,.35,.8),(x,19,h/2));cyl(.5,.8,mat(RED,.5),(x,19,h-1.2));ball(.22,mat(RED,em=14),(x,18.4,h+.3))
    for z,q in((3.1,RED),(3.35,SIL),(3.6,NAVY),(3.85,GOLD)): cyl(.1,40,mat(q,.35,.5),(0,4.6+(z-3.1)*.5,z),(0,pi/2,0),n=20,bev=0)
    for x in range(-15,16,5): box((.16,.16,3),mat('#2b2d35',.5,.5),(x,4.4,1.5));box((.16,.16,3),mat('#2b2d35',.5,.5),(x,5.4,1.5));box((.2,1.4,.16),mat('#2b2d35',.5,.5),(x,4.9,3))
    for x in range(-14,15,4): ball(.13,mat('#ffcf8a',em=18),(x,4.2,2.8),n=12)
    return TK
def truck():
    e=empty();W=mat('#0f1013',.8)
    cyl(.95,5.4,mat('#e4e6ea',.22,.5),(0,0,1.75),(0,pi/2,0),par=e,n=56,bev=.25)
    for x in(-1.6,0,1.6): ring(.96,.035,mat(SIL,.2,1),(x,0,1.75),(0,pi/2,0),e);cyl(.22,.16,mat(RED,.4),(x,0,2.72),par=e)
    box((5.4,1.94,.18),mat(RED,.4),(0,0,.86),par=e);box((1.5,2,1.9),mat(NAVY,.25,coat=.7),(3.75,0,1.6),bev=.16,par=e);box((.95,2.03,.7),mat('#0a0d14',.06),(3.95,0,1.95),bev=.08,par=e);box((8,1.2,.2),mat('#1b1c21',.5),(.7,0,.62),par=e)
    text('SUPREET CHEMICALS',.36,mat(INK,.5),(0,-1.01,1.75),par=e,ex=.004)
    wh=[]
    for x in(-2.2,-1.1,1.9,3.8):
        for y in(-.92,.92): w=mv(empty((x,y,.5),par=e));cyl(.5,.32,W,(0,0,0),(pi/2,0,0),par=w,n=36);cyl(.24,.34,mat(SIL,.3,1),(0,0,0),(pi/2,0,0),par=w,n=6);wh.append(w)
    ball(.1,mat('#fff2d0',em=20),(4.52,-.65,1.05),par=e);return mv(e),wh
def sign(x,y,z,w=7.6):
    box((w+.2,.2,w*.271+.2),mat('#2b2d35',.4,.6),(x,y+.12,z));plane(w,w*.271,img('sign',.5),(x,y,z))
    for q in(-.38,.38): box((.2,.2,z),mat('#2b2d35',.5,.5),(x+w*q,y+.3,z/2))
def s5():
    plant(False);sign(0,2.6,5.0,5.6);e,wh=truck();cl=Clone((-.5,-7.2,0),.12);c=Cam(42,4)
    def u(t):
        x=lerp(-7,2.1,ease(14.6,16.9,t,2.2));e.location=(x,-1,0);talk(cl,t,8,-2,.6)
        for w in wh:w.rotation_euler=(0,x/.5,0)
        c.at((lerp(1.3,.35,io(14.9,16.8,t)),-12.6,1.5),(lerp(.5,.05,io(14.9,16.8,t)),0,2.5),(-.6,-6.4,1.5))
    return u
def s12():
    plant(True);cl=Clone((0,-10,0));e,wh=truck();e.location=(3.9,-.4,0);c=Cam(40,5);c.d.shift_y=-.1;area((-2,-13,3),(0,-10,1.4),90,1.2,'#ffd9b0')
    n=mv(text('₹58.22 Cr',1.5,mat('#0fae5c',.25,.1,em=.75),(0,3.4,8.0),ex=.16,bev=.02))
    def u(t):
        talk(cl,t,0,-3,.8);k=back(39.9,40.6,t);n.scale=(max(.001,k),)*3;a=io(38,41.7,t);c.at((lerp(-.25,.3,a),lerp(-12.7,-14.6,a),1.4),(0,0,lerp(2.6,4.3,a)),(0,-8.6,1.6))
    return u
# ---------------------------------------------------------------- end uses
def s6a():
    reset('#0b0f1a',.8);area((-2,-3,4),(0,0,0),190,1.5,'#fff0dc');area((3,2,3),(0,0,0),150,1.2,'#ff8a6a');G=mv(empty());R_=mat(RED,.12,coat=1.);W=mat('#F4F5F7',.12,coat=1.)
    hp=lambda s:[(0,s*.52)]+[(.2*math.sin(a),s*(.32+.2*math.cos(a))) for a in[pi/2*k/10 for k in range(1,11)]]+[(.2,0)]
    a=lathe(hp(1),R_,n=32);b=lathe(hp(-1),W,n=32);a.location=b.location=(0,0,-9)
    for i in range(-3,4):
        for j in range(-3,22): 
            box((.94,.56,.1),mat('#dfe2e7',.35),(i,j*.62,-.05),bev=.03,par=G,seg=2)
            for o in(a,b): dup(o,(i,j*.62,.17),(0,pi/2,0),par=G)
    P=[]
    for i in(-1,0,1): p=mv(empty((i,1.5,1)));cyl(.24,.5,mat(RED,.35),(0,0,.25),par=p);cyl(.17,3,mat(SIL,.2,1),(0,0,1.9),par=p);cyl(.21,.14,mat(INK,.6),(0,0,-.02),par=p);P.append(p)
    c=Cam(50,1.8)
    def u(t):
        q=(t-16.6)/.55;k=math.floor(q);f=q-k;y=(k+io(.45,1,f))*.62;G.location=(0,-(y%6.2)+0,0)
        for p in P:p.location[2]=.42+.9*(1-math.sin(pi*min(1,f/.45)) if f<.45 else 1)
        c.at((lerp(-1.7,-1.1,io(16.7,18.8,t)),-2.6,1.75),(.1,1.1,.25),(0,.9,.3))
    return u
def s6b():
    reset('#1a1420',.9);area((-3,-3,4),(0,0,1),300,2,'#fff0dc');area((3,3,3),(0,1,1),260,1.5,'#ffb08a');area((0,-4,0),(0,0,1),40,3)
    box((20,20,.1),mat('#20161a',.4),(0,3,-1.6));cols=[RED,'#ff8a1f','#1c4fd8','#c0158a','#12B866','#e0a33a'];F_=[];nx,nz=44,60
    for k in range(6):
        v=[(0,0,0)]*(nx*nz);f=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(nz-1) for i in range(nx-1)];o=obj(mesh(v,f),mat(cols[k],.55,key=f'fab{k}'),((k%3-1)*1.75,k//3*1.7,0));o.data.shade_smooth();F_.append(o)
        p=o.data.materials[0].node_tree.nodes['Principled BSDF'].inputs;p['Sheen Weight'].default_value=.6
        cyl(.05,1.9,mat(GOLD,.25,1),((k%3-1)*1.75,k//3*1.7,2.62),(0,pi/2,0),n=20)
    X,Z=np.meshgrid(np.linspace(-.78,.78,nx),np.linspace(-1.35,2.6,nz));fall=np.clip((2.6-Z)/3.95,0,1)
    dr=[(mv(ball(rnd.uniform(.05,.13),mat(rnd.choice(cols),.15,coat=1),n=16)),rnd.uniform(-2.4,2.4),rnd.uniform(-1.4,-.4),rnd.uniform(-1.2,.2),rnd.uniform(1.5,3.2)) for _ in range(34)];c=Cam(42,2.2)
    def u(t):
        for k,o in enumerate(F_):
            y=.22*fall*np.sin(X*7+t*5+k)+.4*fall**1.4*np.sin(Z*2.2+t*4.2+k*1.3)+.05*np.sin(X*17+k);o.data.vertices.foreach_set('co',np.stack([X*(1-.06*fall),y,Z],2).astype('f4').ravel());o.data.update()
        for o,x,y,z,v in dr: q=t-18.7;o.location=(x*(1+q*.3),y-.5*q,z+v*q-1.4*q*q)
        c.at((lerp(-1.5,.9,io(18.7,20.1,t)),-5.6,.9),(0,0,.45),(0,0,.6))
    return u
def s6c():
    reset('#f4d9a0',.8,top='#7aa3c8');sun=bpy.data.lights.new('s','SUN');sun.energy=5;sun.color=lin('#ffe2ae');o=obj(sun);o.rotation_euler=(math.radians(42),0,math.radians(-35));box((60,60,.2),mat('#4a2f1e',.9),(0,20,-.1))
    v=[];f=[]
    for k in range(9):
        a=k*2.4;l=.34+.05*(k%3);el=.35+k*.1
        for s,(r,w) in enumerate(((0,.02),(.4,.085),(.75,.07),(1,.004))):
            zz=.05+k*.035+l*r*math.sin(el)-l*r*r*.22;rr=l*r*math.cos(el)
            for sg in(-1,1): v.append((rr*math.cos(a)-sg*w*math.sin(a),rr*math.sin(a)+sg*w*math.cos(a),zz+.02*(sg*sg)))
        b=k*8
        for s in range(3): f.append((b+2*s,b+2*s+1,b+2*s+3,b+2*s+2))
    ms=[]
    for q in('#5fb53f','#86cf4e','#4a9f38'): m=mat(q,.5,key=q);me=mesh(v,f);me.materials.append(m);me.shade_smooth();ms.append(me)
    for i in range(-9,10):
        for j in range(34): obj(rnd.choice(ms),loc=(i*.55+rnd.uniform(-.05,.05),j*.42+rnd.uniform(-.05,.05),0),rot=(0,0,rnd.uniform(0,6.3)),sc=rnd.uniform(.85,1.25))
    for i in range(24): ball(rnd.uniform(1,2),mat('#4c7a45',.9),(rnd.uniform(-16,16),24+rnd.uniform(0,3),.4),n=16)
    B=mv(empty());
    for z in(1.45,1.75): cyl(.035,14,mat(RED,.35,.4),(0,0,z),(0,pi/2,0),par=B,n=16,bev=0)
    for i in range(-10,11): box((.03,.03,.42),mat(RED,.35,.4),(i*.6,0,1.6),(0,.6 if i%2 else -.6,0),par=B)
    dm=mat('#ffffff',.3,em=.5,alpha=.55);d0=ball(.017,dm,(0,0,-5),n=8);sp=[]
    for i in range(-4,5):
        cyl(.05,.16,mat(INK,.4),(i*1.1,0,1.36),par=B,n=16);cyl(.035,.06,mat(GOLD,.4),(i*1.1,0,1.26),par=B,n=16)
        for k in range(70): o=mv(dup(d0,(0,0,0),par=B));sp.append((o,i*1.1,rnd.gauss(0,.24),rnd.gauss(0,.2),rnd.random()))
    c=Cam(45,2.6)
    def u(t):
        B.location=(0,lerp(3.8,2.2,io(19.6,21.3,t)),0)
        for o,x,a,b,ph in sp: k=(t*1.5+ph)%1;o.location=(x+a*k,b*k,1.24-k*1.0)
        c.at((lerp(-1.1,-.3,io(19.9,21.1,t)),-1.6,1.55),(0,2.6,.95),(0,2.2,1.1))
    return u
# ---------------------------------------------------------------- 7 / 8 desk
def desk():
    reset('#07080d',.5);area((-2.2,-1.5,4),(0,0,0),190,1.3,'#ffe6c8');area((3,2,2.5),(0,0,0),80,1,'#ff7a5a')
    for i in range(16): box((.62,14,.1),mat('#3b1712' if i%2 else '#471d15',.45,coat=.3),(-5+i*.64,0,-.06),bev=.01)
    box((3.7,4.6,.03),mat('#1a1c23',.7),(0,0,.015),bev=.01)
    cu=empty((-1.75,2.25,.03));lathe([(0,0),(.55,.02),(.75,.1),(.72,.1),(.5,.04)],mat(IV,.25,coat=.5),par=cu);lathe([(0,.06),(.28,.06),(.42,.5),(.39,.5),(.26,.1),(0,.1)],mat(IV,.25,coat=.5),par=cu);cyl(.38,.01,mat('#2a120a',.1),(0,0,.42),par=cu)
def flat(tex,w,h,th,par): e=empty(par=par);box((w,h,th),mat(IV,.6),(0,0,th/2),bev=.008,par=e,seg=2);plane(w*.985,h*.97,img(tex,.5),(0,0,th+.003),(-pi/2,0,0),par=e).rotation_euler=(-pi/2,0,0);return e
def s7():
    desk();C=mv(empty());
    for k in range(7): e=flat('cert',2.7,1.46,.035,C);e.location=(rnd.uniform(-.03,.03),rnd.uniform(-.03,.03),k*.038);e.rotation_euler=(0,0,rnd.uniform(-.03,.03))
    PN=empty((.55,-1.55,.09),rot=(0,pi/2,.35));cyl(.055,1.5,mat(INK,.2,coat=1),par=PN);cyl(.058,.1,mat(GOLD,.2,1),(0,0,.3),par=PN)
    pos=[(-.62,1.05),(.62,1.05),(-1.18,.28),(0,.28),(1.18,.28),(-.62,-.5),(.62,-.5)];Bs=[]
    for x,y in pos: e=empty();[setattr(flat('bund',1.08,.62,.05,e),'location',(rnd.uniform(-.015,.015),rnd.uniform(-.015,.015),k*.052)) for k in range(3)];Bs.append((mv(e),x,y))
    c=Cam(50,3)
    def u(t):
        out=io(24.25,24.6,t);k=ease(21.0,21.6,t);C.location=(-7*out,.3,lerp(1.4,.03,k));C.rotation_euler=(0,0,lerp(.5,-.05,k)-.4*out)
        for i,(e,x,y) in enumerate(Bs): q=ease(24.45+i*.12,24.85+i*.12,t);e.location=(x,y+(1-q)*.6,lerp(4.5,.03,q));e.rotation_euler=(0,0,(1-q)*.8+.05*math.sin(i*2.1));e.scale=(.001 if q==0 else 1,)*3
        z=io(24.2,24.9,t);c.at((lerp(-.5,.15,io(21,26,t)),lerp(-4.0,-3.4,z),lerp(6.7-.28*(t-21),9.3,z)),(0,lerp(-.35,-.55,z),0),(0,.2,.2))
    return u
def s8():
    desk();Bs=[]
    for i in range(7): e=empty();[setattr(flat('bund',1.08,.62,.05,e),'location',(0,0,k*.052)) for k in range(3)];Bs.append(mv(e))
    K=mv(empty());cyl(.72,.14,mat(GOLD,.22,1),par=K,bev=.03,n=80);cyl(.6,.15,mat('#14161d',.3,.6),par=K,n=80);ring(.6,.02,mat(GOLD,.2,1),(0,0,.075),par=K);text('₹8',.62,mat(GOLD,.3,.3,em=.7),(0,0,.1),(0,0,0),.03,.008,K)
    N=mv(text('₹840',1.15,mat('#0fae5c',.2,.1,em=.8),(0,.35,.6),(.55,0,0),.09,.02));L=mv(text('PER LOT · CHARGES SE PEHLE',.165,mat(IV,.4,em=.7),(0,-.42,.35),(.55,0,0),.012,0,w=800));c=Cam(50,3)
    def u(t):
        w=io(28.7,29.3,t)
        for i,e in enumerate(Bs): a=2*pi*i/7+t*.5+pi/2;r=1.75-1.45*w;s=max(.001,1-w);e.location=(r*math.cos(a),r*math.sin(a)*1.05+.25,.03);e.rotation_euler=(0,0,a-pi/2);e.scale=(s,)*3
        k=back(26.3,26.9,t);s=max(.001,k*(1-io(28.8,29.25,t)));K.scale=(s,)*3;K.location=(0,.25,.35+.6*math.sin(pi*io(26.3,27.3,t)));K.rotation_euler=(2*pi*ease(26.3,27.4,t),0,.0+t*.0)
        q=back(29.15,29.65,t);N.scale=(max(.001,q),)*3;L.scale=(max(.001,ease(29.4,29.8,t)),)*3;c.at((.0+.25*math.sin(t*.8),-3.1,8.0),(0,-.45,0),(0,.2,.4))
    return u
# ---------------------------------------------------------------- 11 gauge
def s11():
    reset('#0a0c13',.7);area((-3,-3.5,3.5),(0,0,1),260,1.5,'#ffe8cf');area((3,-2,0),(0,0,0),90,1.4,'#ff7a5a');area((2,1,4),(0,1,1),160,2,'#a9c4ff')
    for i in range(16): cyl(.24,9,mat('#8b8f99',.3,.95),(-4+i*.54,2.6,1),n=28,bev=0)
    for z,q in((2.75,'#a8a29a'),(.95,NAVY),(-.35,'#a8a29a'),(-1.3,RED)):
        cyl(.3,12,mat(q,.28,.85 if q[1]=='a' else .3),(0,1.1,z),(0,pi/2,0),n=40,bev=0)
        for x in(-2.4,2.2): 
            cyl(.42,.14,mat(SIL,.3,1),(x,1.1,z),(0,pi/2,0));cyl(.42,.14,mat(SIL,.3,1),(x+.17,1.1,z),(0,pi/2,0));[cyl(.04,.44,mat(INK,.4,.8),(x+.085,1.1+.36*math.cos(a),z+.36*math.sin(a)),(0,pi/2,0),n=6,bev=0) for a in[pi*k/4 for k in range(8)]]
    G=empty((0,.1,1.2));cyl(1.12,.3,mat(SIL,.2,1),(0,.05,0),(pi/2,0,0),par=G,n=80,bev=.06);cyl(1.0,.31,mat(IV,.5),(0,.04,0),(pi/2,0,0),par=G,n=80);
    o=plane(1.96,1.96,img('dial',.5),(0,-.13,0),par=G);
    # round dial
    n=72;o.data=mesh([(0,0,0)]+[(.98*math.cos(2*pi*i/n),0,.98*math.sin(2*pi*i/n)) for i in range(n)],[(0,1+i,1+(i+1)%n) for i in range(n)],sum([[(.5,.5),(.5+.49*math.cos(2*pi*i/n),.5+.49*math.sin(2*pi*i/n)),(.5+.49*math.cos(2*pi*(i+1)/n),.5+.49*math.sin(2*pi*(i+1)/n))] for i in range(n)],[]));o.data.materials.append(img('dial',.5))
    N=mv(empty((0,-.19,0),par=G));box((.055,.03,.78),mat(RED,.3),(0,0,.33),par=N,bev=.01);cyl(.1,.08,mat(GOLD,.2,1),(0,0,0),(pi/2,0,0),par=N);cyl(.13,1.3,mat(GOLD,.25,1),(0,.2,-1.4),par=G)
    W=mv(empty((0,-.15,-1.05)));ring(.85,.085,mat(RED,.25,coat=.8),(0,0,0),(pi/2,0,0),W);cyl(.17,.24,mat(SIL,.25,1),(0,0,0),(pi/2,0,0),par=W)
    for k in range(6): a=pi*k/3;o=cyl(.045,.8,mat(RED,.25,coat=.8),(.42*math.sin(a),0,.42*math.cos(a)),(0,a,0),par=W,n=16)
    ball(.6,mat('#8b8f99',.3,.95),(0,.9,-1.05));c=Cam(50,2.6)
    def u(t):
        v=25.59*back(35.2,37.4,t,1.1);N.rotation_euler=(0,math.radians(-135+270*v/100),0);W.rotation_euler=(0,2.6*io(34.6,37.2,t),0);a=lerp(-.38,.06,io(34.4,38,t));d=lerp(7.6,7.0,io(34.4,38,t));c.at((d*math.sin(a),-d*math.cos(a),1.0),(0,0,.3),(0,-.15,1.2))
    return u
# ---------------------------------------------------------------- 13 bars + candles
def stage():
    reset('#07090f',.5);area((-3,-4,4.5),(0,0,1),300,1.6,'#ffe8d0');area((3.4,1,3),(0,0,1),170,1.2,'#7fb0ff');area((0,3,1),(0,4,2),60,3,'#ff5a3a')
    cyl(14,.1,mat('#0e1118',.12,.5,coat=.4),(0,2,-.05),n=80)
    for i in range(16): cyl(.03,9,mat('#4a5a80' if i%5 else RED,em=.25 if i%5 else .8),(-6+i*.8,8+(i%3)*.8,3.5),n=10,bev=0)
def s13():
    stage();area((-2.6,-4.2,2.6),(-1.3,-.9,1.1),170,.8,'#ffe6d0');area((-3,.6,2.4),(-1.3,-.9,1.2),120,.6,'#6f9cff');cl=Clone((-1.28,-.9,0),.18);B=[]
    for x,v,q,y,s in((-.42,25.59,'#8a92a6','FY24','25.59'),(.4,51.92,'#c9ced8','FY25','51.92'),(1.22,58.22,GRN,'FY26','58.22')):
        h=v/58.22*2.45;b=mv(box((.6,.6,h),mat(q,.25,.2,em=.35 if q==GRN else 0,coat=.6),(x,0,h/2),bev=.03));n=mv(text(s,.32,mat('#ffffff',.3,em=.9),(x,-.1,h+.22),ex=.02));text(y,.24,mat(IV,.4,em=.6),(x,-.33,.32),ex=.015);B.append((b,n,h))
    text('NET PROFIT · ₹ CRORE',.17,mat(GOLD,.4,em=.7),(.4,-1.0,.06),(1.1,0,0),ex=.01,w=800)
    P=mv(text('+127%',.62,mat('#0fae5c',.2,.1,em=.8),(.1,.2,3.4),ex=.06,bev=.012));c=Cam(48,3.6);c.d.shift_y=-.075
    def u(t):
        talk(cl,t,-10,-4)
        for i,(b,n,h) in enumerate(B): k=max(.002,back(41.75+i*.3,42.4+i*.3,t,1.1));b.scale=(1,1,k);b.location[2]=h*k/2;n.location[2]=h*k+.24;n.scale=(max(.001,io(.25,.8,k)),)*3
        q=back(43.0,43.5,t);P.scale=(max(.001,q),)*3;a=lerp(-.2,.1,io(41.7,44.6,t));d=lerp(10.2,9.4,io(41.7,44.6,t));c.at((d*math.sin(a),-d*math.cos(a),1.9),(0,0,1.2),(0,-.6,1.5))
    return u
def s14():
    stage();K=[];v=[(1.0,1.35),(1.3,1.6),(1.55,1.45),(1.45,1.85),(1.8,2.1),(2.05,1.95),(1.95,2.3),(2.2,.95)]
    for i,(a,b) in enumerate(v):
        q=GRN if b>a else RED;e=mv(empty((-1.58+i*.45,0,0)));h=abs(b-a);box((.3,.3,h),mat(q,.25,em=.5,coat=.6),(0,0,0),bev=.02,par=e);cyl(.025,h+.4,mat(q,.3,em=.5),(0,0,0),par=e,n=10,bev=0);K.append((e,(a+b)/2,a,h))
    for i in range(18): box((.13,.03,.03),mat(IV,em=1.2),(-1.75+i*.21,.1,1.72))
    text('ISSUE PRICE ₹142',.25,mat(IV,.4,em=1),(-.75,-.1,2.66),ex=.01,w=800);D=mv(text('↓' if 0 else 'NEECHE BHI?',.36,mat('#ff1a10',.3,em=.9),(.0,-.3,.42),ex=.04,bev=.006));c=Cam(50,2.8)
    def u(t):
        for i,(e,m,a,h) in enumerate(K):
            k=ease(44.5+i*.12,44.9+i*.12,t) if i<7 else ease(45.95,46.5,t,2);k=max(.002,k);s=1 if i<7 else -1;e.scale=(1,1,k);e.location[2]=a+s*h*k/2 if s<0 or True else m
        q=back(46.0,46.45,t);D.scale=(max(.001,q),)*3;c.at(Vector((lerp(-1.6,1.2,io(44.6,47.4,t)),-9.2,1.9))+shake(t,.05*max(0,1-abs(t-46.5)*4)),(0,0,1.05),(0.3,0,1.4))
    return u
def s14b():
    reset('#0a0a10',.6);room();area((-2.5,-3.5,4),(0,0,1.2),240,1.4,'#ffe3c0');area((3,-1,2.5),(0,0,1),100,1,'#ff8a6a');area((0,2.5,4),(0,1,1),120,2,'#ffc890')
    A=empty((0,0,.05),rot=(-.14,0,0));box((2.5,.09,2.7),mat(CHAR,.5),(0,.1,1.3),bev=.03,par=A);plane(2.3,2.4,img('c24',.6),(0,.03,1.25),par=A);H_=mv(empty((0,0,2.45),par=A));plane(2.3,2.4,img('c22',.6),(0,.0,-1.2),par=H_);p=plane(2.3,2.4,mat(IV,.7),(0,.004,-1.2),par=H_)
    for i in range(9): ring(.13,.022,mat(GOLD,.2,1),(-.96+i*.24,.05,2.55),(0,pi/2,0),A,24)
    for x,n in((-1.75,9),(1.72,12),(2.1,6)): [cyl(.27,.075,mat(GOLD,.22,1),(x+rnd.uniform(-.02,.02),-.35,.04+k*.08),n=36) for k in range(n)]
    c=Cam(50,2.8)
    def u(t):
        k=io(47.85,48.3,t);H_.rotation_euler=(-2.75*k,0,0);H_.scale=(1,1,1 if k<.99 else .001);a=lerp(.3,-.08,io(47.4,49.4,t));d=lerp(7.6,6.9,io(47.4,49.5,t));c.at((d*math.sin(a),-d*math.cos(a),1.7),(0,0,.85),(0,0,1.3))
    return u
def s16():
    office();cl=Clone((.3,.9,-.02),-.05);e,p=phone(scr='fo1');mv(e);c=Cam(50,2.0);F=mv(ring(.1,.012,mat('#ffffff',em=2),(0,-.06,.2),(pi/2,0,0),e));e.scale=(.36,)*3
    def u(t):
        k=back(52.0,52.7,t,1.0);e.location=(-.075,-.55,lerp(.6,1.42,k));e.rotation_euler=(-.05,.05,lerp(-1.4,.16,k)+.05*math.sin(t*1.7));p.data.materials[0]=img('fo2' if t>53.62 else 'fo1',em=1.05)
        q=min(1,max(0,(t-53.45)/.5));F.scale=(max(.001,.3+2.2*q) if 0<q<1 else .001,)*3
        talk(cl,t,-6,0);c.at((lerp(-.15,.1,io(52,55,t)),-lerp(2.05,1.85,io(52,55,t)),1.5),(0,-.2,1.3),(-.1,-.57,1.42))
    return u
SH=[('s1',s1,0,4.05),('s2',s2,4.05,9.6),('s3',s3,9.6,11.75),('s4',s4,11.75,14.9),('s5',s5,14.9,16.75),('s6a',s6a,16.75,18.8),('s6b',s6b,18.8,19.95),('s6c',s6c,19.95,21.05),('s7',s7,21.05,26.3),('s8',s8,26.3,30.05),('s9',s9,30.05,32.65),('s10',s10,32.65,34.5),('s11',s11,34.5,38.05),('s12',s12,38.05,41.7),('s13',s13,41.7,44.65),('s14',s14,44.65,47.45),('s14b',s14b,47.45,49.5),('s15',s15,49.5,52.1),('s16',s16,52.1,55.0)]
