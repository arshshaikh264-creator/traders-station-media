# r136 A (personal page): will the whole world's internet stop? Sea cables, then the cooking gas.
import json
exec(open('k/kit.py').read())
TL=json.load(open('/home/user/arshad/r136/web/tl_A.json')); CS=[0]+[p['t'] for p in TL['ph']][1:]+[TL['duration']]
L=lambda i,f=0: CS[i]+(CS[i+1]-CS[i])*f
UPF=(math.pi/2,0,0); from mathutils import Quaternion
# --- globe: dark glass sea, land in raised dots, sea cables as light
sea=mat('sea',(.004,.020,.060),.2,.20,(.01,.06,.20),.10,coat=.8); land=mat('land',(.05,.55,.32),.1,.34,(.04,.8,.35),.30,coat=.3); ind=mat('ind',(1,.42,.05),.1,.3,(1,.45,.05),1.1); wire=mat('wire',(0,0,0),0,.5,(.15,.70,1),4.5); wirer=mat('wirer',(0,0,0),0,.5,(1,.10,.03),4.5)
def sph(lo,la,r=1.0): a,b=math.radians(lo),math.radians(la); return Vector((r*math.cos(b)*math.cos(a),r*math.cos(b)*math.sin(a),r*math.sin(b)))
def dots_(pts,m,r):
    V=[];Fa=[]
    for lo,la in pts:
        n=sph(lo,la); u=n.cross(Vector((0,0,1))).normalized(); v=n.cross(u); k=len(V)
        for h in(.998,1.014): V+=[n*h+(u*math.cos(j*math.pi/3)+v*math.sin(j*math.pi/3))*r*(1 if h<1 else .86) for j in range(6)]
        Fa.append([k+6+j for j in range(6)]); Fa+=[[k+j,k+(j+1)%6,k+6+(j+1)%6,k+6+j] for j in range(6)]
    me=bpy.data.meshes.new('d'); me.from_pydata(V,[],Fa); me.materials.append(m); me.update(); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return me
LD=json.load(open('k/land.json'))
def tube(P,r,m,n=10):   # smooth tube through points
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3; s=c.splines.new('NURBS'); s.points.add(len(P)-1); s.use_endpoint_u=True; s.order_u=3; s.resolution_u=n
    for p,q in zip(s.points,P): p.co=(*q,1)
    c.materials.append(m); o=link('c',c); bpy.context.view_layer.update(); return smooth(tomesh(o),3)
def gc(a,b,lift=.10,n=16):
    A,B=sph(*a),sph(*b); w=A.angle(B); return [((A*math.sin((1-i/n)*w)+B*math.sin(i/n*w))/math.sin(w))*(1.012+lift*math.sin(math.pi*i/n)) for i in range(n+1)]
RT=[((73,19),(56,25)),((73,19),(43,12)),((43,12),(32,30)),((32,30),(5,43)),((80,13),(104,1)),((104,1),(114,22)),((114,22),(140,35)),((140,35),(179,42)),((5,43),(-9,39)),((-9,39),(-74,40)),((-5,50),(-71,42)),((-9,39),(-38,-4)),((104,1),(115,-32)),((39,-4),(73,19)),((18,-34),(39,-4)),((18,-34),(-9,39)),((-80,26),(-38,-4)),((-118,34),(-179,42)),((151,-34),(-179,-18))]
globe=obj('globe',joined([ball(1.0,sea,n=5),dots_([(a,b) for a,b,c in LD if c!='India'],land,.0135),dots_([(a,b) for a,b,c in LD if c=='India'],ind,.0150)]+[tube(gc(a,b,.05+.05*(sph(*a)-sph(*b)).length),.0042,wire) for a,b in RT]))
nodesm=obj('nodesm',joined([ball(.017,wire,sph(*p,1.012),n=2) for p in {q for r in RT for q in r}]))
gulf=obj('gulf',joined([tube(gc((48,29.5),(56.5,26.2),.02),.008,wirer),tube(gc((56.5,26.2),(60,24),.02),.008,wirer)]+[ball(.022,wirer,sph(56.5,26.2,1.02),n=2)])); halo=obj('halo',ring(.085,.006,wirer))
# --- wifi sign, router
def arcp(r0,r1,a=.80,n=18): q=[(r1*math.sin(-a+2*a*i/n),r1*math.cos(-a+2*a*i/n)) for i in range(n+1)]; return q+[(r0*math.sin(a-2*a*i/n),r0*math.cos(a-2*a*i/n)) for i in range(n+1)]
wm=mat('wm',(.03,.35,.85),.15,.25,(.03,.35,1),.45,coat=.6); wo=mat('wo',(.05,.06,.075),.3,.4,coat=.3)
wf=[obj('wf',moved(cyl(.17,.24,wm,bev=.05),UP))]+[obj('wf',moved(prism(arcp(r,r+.20),.24,wm,.06),UP)) for r in(.42,.84,1.26)]; wfo=[obj('wfo',moved(cyl(.17,.24,wo,bev=.05),UP))]+[obj('wfo',moved(prism(arcp(r,r+.20),.24,wo,.06),UP)) for r in(.42,.84,1.26)]
bigx=obj('bigx',joined([box((2.6,.26,.42),redd,rot=(0,a,0),bev=.07,seg=4) for a in(math.pi/4,-math.pi/4)])); tickb=obj('tickb',moved(prism([(-.9,.05),(-.58,.36),(-.18,-.08),(.72,.95),(1.04,.64),(-.18,-.72)],.26,green,.06),UP))
# --- sea bed with cables
sand=mat('sand',(.10,.115,.12),0,.85); bumpnoise(sand,2.2,.8,.10,7); rock=mat('rock',(.045,.055,.06),0,.8); bumpnoise(rock,3,.9,.08,8); coral=mat('coral',(.45,.07,.05),0,.55); weed=mat('weed',(.01,.11,.05),0,.5,coat=.3)
def bed_():
    n=70; S=15; V=[((i/n-.5)*2*S,(j/n-.5)*2*S,.13*math.sin(i*.5+j*.3)+.10*math.sin(j*.9-i*.2)+.06*math.sin(i*1.7)) for j in range(n+1) for i in range(n+1)]; me=bpy.data.meshes.new('b'); me.from_pydata(V,[],[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]); me.materials.append(sand); return smooth(me,3)
bed=obj('bed',bed_()); RK=random.Random(5)
rocks=obj('rocks',joined([ball(1,rock,(RK.choice((-1,1))*RK.uniform(1.9,7),RK.uniform(-1,9),.0),(RK.uniform(.25,.9),RK.uniform(.25,.8),RK.uniform(.2,.8)),n=2) for _ in range(26)]+[cyl(.03,RK.uniform(.5,1.5),weed if i%3 else coral,(RK.choice((-1,1))*RK.uniform(1.5,4.5),RK.uniform(0,6),.5),(RK.uniform(-.25,.25),RK.uniform(-.25,.25),0),n=8,r2=.006,bev=0) for i in range(46)]))
cab=mat('cab',(.02,.022,.026),.1,.32,coat=.5); bands=[mat('bd',c,.1,.35,coat=.4) for c in((.85,.40,.02),(.7,.02,.015),(.02,.25,.75))]
def cable_(x,r,m,seed):
    Rn=random.Random(seed); P=[(x+.35*math.sin(y*.45+seed),y,r+.17+.04*math.sin(y*1.3+seed)) for y in [-7+.8*i for i in range(25)]]; ps=[tube(P,r,cab)]
    for i in range(2,23):
        a,b=Vector(P[i]),Vector(P[i+1]); d=(b-a).normalized(); q=cyl(r*1.07,.13,m,bev=.008,n=32); q.transform(MT(a)@d.to_track_quat('Z','Y').to_matrix().to_4x4()); ps.append(q)
    return joined(ps)
cabs=[obj('cab',cable_(x,r,m,s)) for x,r,m,s in((-.75,.17,bands[0],1),(0,.22,bands[1],2),(.85,.15,bands[2],4))]
pulse=[obj('pl',ball(.085,mat('pl',(0,0,0),0,.5,(.25,.8,1),14),s=(1,2.6,1),n=2)) for _ in range(1)]; pulse+=[inst(pulse[0]) for _ in range(8)]
bubm=mat('bubm',(.5,.7,.85),.9,.08,coat=1); bb=obj('bb',ball(.045,bubm,n=3)); bbs=[bb]+[inst(bb) for _ in range(33)]; BP=[(RK.uniform(-3,3),RK.uniform(-2,5),RK.uniform(0,1),RK.uniform(.3,1.5)) for _ in range(34)]
def under(t):
    gr.location=OFF; put(bed,(0,0,0)); put(rocks,(0,0,0)); [put(c,(0,0,0)) for c in cabs]
    for o,(x,y,p,s) in zip(bbs,BP): put(o,(x+.08*math.sin(t*2+p*9),y,((p+t*.16*(.6+s*.4))%1)*4.2),s=s)
def cpos(x,seed,y,r): return (x+.35*math.sin(y*.45+seed),y,r+.17+.04*math.sin(y*1.3+seed)+r*.95)
def pulses(t,sp=3.2):
    for i,o in enumerate(pulse): x,s,r=((-.75,1,.17),(0,2,.22),(.85,4,.15))[i%3]; y=-4+((t*sp+i*1.9)%11); put(o,cpos(x,s,y,r))
# cable end: armour, steel wires, copper, glass threads
def cut_():
    P=[cyl(.60,1.9,cab,(0,0,-.95),bev=.03),cyl(.50,2.2,mat('pe',(.55,.28,.02),0,.4,coat=.4),(0,0,-.85),bev=.02)]
    for i in range(18): a=i*math.pi/9; P.append(cyl(.068,2.7,steel,(.40*math.cos(a),.40*math.sin(a),-.75),n=18,bev=.01))
    P+=[cyl(.30,2.95,mat('cop',(.80,.28,.10),1,.25),(0,0,-.68),bev=.02),cyl(.20,3.15,white,(0,0,-.60),bev=.02)]
    for i in range(7): a=i*math.pi/3.5; P.append(cyl(.028,3.7,mat('fib',(0,0,0),0,.5,[(.2,.7,1),(1,.5,.1),(.2,1,.4)][i%3],6),(.10*math.cos(a),.10*math.sin(a),-.50),n=12,bev=0))
    return joined(P)
cutc=obj('cutc',cut_())
# cutter (two jaws)
def jaw(): return joined([prism([(-.10,-.12),(.20,-.20),(1.25,-.02),(1.30,.10),(.75,.30),(.10,.24)],.16,steel,.03),moved(prism([(.15,-.20),(1.22,-.03),(1.22,.02),(.15,-.10)],.05,white,.01),MT((0,0,0))),moved(prism([(-.05,.05),(-.15,.22),(-1.9,.62),(-2.0,.46),(-.3,-.02)],.17,redd,.05),MT((0,0,0)))])
j1=obj('j1',jaw()); _m=jaw(); _m.transform(Matrix.Diagonal((1,-1,1,1))); _b=bmesh.new(); _b.from_mesh(_m); bmesh.ops.reverse_faces(_b,faces=_b.faces); _b.to_mesh(_m); _b.free(); j2=obj('j2',_m); bolt=obj('bolt',cyl(.10,.26,gold,bev=.02))
# --- 100 cubes, one lit
cb=obj('cb',box((.30,.30,.30),mat('cbm',(.022,.035,.070),.3,.30,coat=.5),bev=.04)); cbs=[cb]+[inst(cb) for _ in range(99)]; cbg=obj('cbg',box((.31,.31,.31),mat('cbgm',(.95,.50,.02),.1,.28,(1,.5,.03),1.5,coat=.4),bev=.04)); t1=obj('t1',txt('1%',1.15,.14,gold,rot=UPF,bev=.035)); t1s=obj('t1s',txt('SE BHI KAM',.34,.05,white,rot=UPF,bev=.012))
# --- cooking gas cylinder
cred=mat('cred',(.60,.012,.008),.25,.30,(1,.02,.01),.04,coat=.6)
def spin(prof,m,n=64):
    V=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof for a in [2*math.pi*j/n for j in range(n)]]; me=bpy.data.meshes.new('s'); me.from_pydata(V,[],[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(prof)-1) for j in range(n)]); me.materials.append(m); return smooth(me,.6)
def cyl_(lab=True):
    pr=[(0,.10),(.18,.105),(.30,.14),(.385,.22),(.41,.33),(.41,.60)]+[(.416,.605),(.416,.635),(.41,.64)]+[(.41,.90),(.385,1.01),(.30,1.09),(.16,1.13),(0,1.135)]
    P=[spin(pr,cred),ring(.33,.022,cred,(0,0,.03)),cyl(.335,.09,cred,(0,0,.075),bev=.005),cyl(.055,.12,mat('brs',(.75,.48,.12),1,.25),(0,0,1.18),n=32),cyl(.075,.05,dsteel,(0,0,1.26),n=32),ring(.24,.022,cred,(0,0,1.42))]+[box((.07,.025,.34),cred,(.235*math.cos(a),.235*math.sin(a),1.26),(0,0,a+math.pi/2),bev=.01) for a in(.5,2.07,3.64,5.2)]
    if lab:
        q=txt('LPG',.30,.006,white,(0,0,0),UPF,bev=.002,res=8)
        for v in q.vertices: a=v.co.x/.418; y=v.co.y; v.co.x=(.416-y)*math.sin(a); v.co.y=-(.416-y)*math.cos(a)
        q.transform(MT((0,0,.80))); P.append(q); s=cyl(.4145,.05,white,(0,0,.48),bev=0); P.append(s)
    return joined(P)
gas=obj('gas',cyl_()); gs=[gas]+[inst(gas) for _ in range(24)]
# --- stove with a live flame
stove=obj('stove',joined([box((1.9,1.1,.14),glass,(0,0,1.0),bev=.03),box((1.9,1.1,.05),steel,(0,0,.92),bev=.015),box((2.4,1.3,.85),mat('kit',(.10,.045,.02),0,.5,coat=.3),(0,.05,.45),bev=.02)]+[p for x in(-.45,.45) for p in(cyl(.16,.06,dsteel,(x,.05,1.10)),ring(.30,.014,blk,(x,.05,1.19)),box((.66,.03,.03),blk,(x,.05,1.18),bev=.006),box((.03,.66,.03),blk,(x,.05,1.18),bev=.006))]+[cyl(.075,.07,steel,(x,-.57,1.0),(math.pi/2,0,0)) for x in(-.45,.45)]))
fl=obj('fl',joined([moved(cyl(.030,.17,mat('flm',(0,0,0),0,.5,(.06,.28,1),9),r2=.001,n=10,bev=0),MT((.155*math.cos(a),.155*math.sin(a),.07))@MR(.45,Vector((-math.sin(a),math.cos(a),0)))) for a in [i*math.pi/10 for i in range(20)]])); pot=obj('pot',joined([spin([(0,0),(.26,0),(.31,.04),(.33,.30),(.35,.32),(.33,.32),(.30,.06),(0,.04)],steel),box((.16,.05,.03),blk,(.40,0,.24),bev=.01),box((.16,.05,.03),blk,(-.40,0,.24),bev=.01)]))
# --- gas ship on a moving sea
def ship_():
    hp=[(-3.1,-.62),(2.1,-.62),(2.9,-.36),(3.45,0),(2.9,.36),(2.1,.62),(-3.1,.62),(-3.25,.3),(-3.25,-.3)]; bl=[(x*.93-(.05 if x<0 else .05),y*.72) for x,y in hp]; n=len(hp); V=[(x,y,-.25) for x,y in bl]+[(x,y,.62) for x,y in hp]; me=bpy.data.meshes.new('h'); me.from_pydata(V,[],[[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]+[list(range(n,2*n)),list(range(n-1,-1,-1))]); hm=mat('hull',(.30,.018,.012),.1,.35,coat=.4); me.materials.append(hm)
    P=[me,box((5.3,1.20,.05),mat('deck',(.05,.16,.10),0,.6),(-.35,0,.63),bev=.01),box((.85,1.10,.95),white,(-2.55,0,1.10),bev=.04),box((.70,1.30,.26),white,(-2.50,0,1.62),bev=.03),box((.72,1.16,.10),glass,(-2.47,0,1.63),bev=.01),cyl(.14,.45,redd,(-2.85,0,1.9),bev=.02)]
    for i in range(3): x=-1.25+1.25*i; P+=[ball(.58,white,(x,0,.98),n=4),cyl(.50,.16,steel,(x,0,.70),bev=.02),box((.05,1.0,.05),steel,(x+.62,0,1.0),bev=.01)]
    P+=[tube([(-2.0,0,1.5),(-1,0,1.62),(1,0,1.62),(2.1,0,1.2)],.035,steel)]; q=txt('LPG',.36,.01,white,(0,0,0),UPF,bev=.003); q.transform(MT((.2,-.645,.26))); P.append(q); return joined(P)
ship=obj('ship',ship_()); wat=mat('wat',(.004,.030,.060),.1,.13,(.0,.03,.07),.15,coat=.6); bumpnoise(wat,2.6,.45,.06,5)
def waves_():
    n=90; S=14; V=[((i/n-.5)*2*S,(j/n-.5)*2*S,.07*math.sin(i*.55+j*.25)+.05*math.sin(j*.8-i*.33)+.035*math.sin(i*1.4+j*1.1)) for j in range(n+1) for i in range(n+1)]; me=bpy.data.meshes.new('w'); me.from_pydata(V,[],[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]); me.materials.append(wat); return smooth(me,3)
wav=obj('wav',waves_()); foam=obj('foam',joined([ball(.10,mat('foam',(.6,.68,.72),0,.7),(3.2-.42*i,s*(.25+.10*i),.03),(1.5,.7,.35),n=2) for i in range(9) for s in(-1,1)]))
def cliff_(s):
    Rn=random.Random(s); return joined([ball(1,mat('cl',(.20,.12,.065),0,.85),(Rn.uniform(-2.6,2.6),Rn.uniform(0,2.0),0),(Rn.uniform(.5,1.1),Rn.uniform(.5,1.0),Rn.uniform(.6,2.2)),n=2) for _ in range(22)])
cl1,cl2=obj('cl1',cliff_(3)),obj('cl2',cliff_(8)); pin=obj('pin',joined([ball(.34,redd,(0,0,.9),n=4),cyl(.02,.75,redd,(0,0,.32),r2=.30,bev=0),ball(.14,white,(0,-.25,.92),n=3)]))
def water(t,x=0): gr.location=OFF; put(wav,(((-t*.9)%.9778)-.5,0,0)); place(BK)
# --- half and half tank: more than half comes from outside (about 60%)
tankg=mat('tankg',(.10,.13,.17),.9,.28); bar1=obj('bar1',box((1.5,1.05,1),yel,(0,0,.5),bev=.05,seg=4)); bar2=obj('bar2',box((1.5,1.05,1),mat('ownm',(.02,.30,.10),.1,.3,(.02,.7,.15),.08,coat=.5),(0,0,.5),bev=.05,seg=4)); tb1=obj('tb1',txt('BAAHAR SE',.24,.016,blk,rot=UPF,maxw=1.3)); tb2=obj('tb2',txt('DESH KA',.24,.016,white,rot=UPF,maxw=1.2)); 
# --- plant
def plant_():
    P=[box((7,3,.10),dsteel,(0,1,.05),bev=.02)]
    for x in(-2.1,0,2.1): P+=[ball(.85,white,(x,1.6,1.55),n=5),cyl(.87,.05,steel,(x,1.6,1.55),bev=.01)]+[cyl(.05,1.4,steel,(x+.62*math.cos(a),1.6+.62*math.sin(a),.75),n=14) for a in(.6,2.2,3.7,5.3)]
    P+=[tube([(-3.2,.5,.6),(-1,.5,.6),(1,.5,.6),(3.2,.5,.6)],.07,yel),tube([(-3.2,.5,.85),(0,.5,.85),(3.2,.5,.85)],.05,steel)]+[cyl(.035,.8,steel,(x,.5,.45),n=12) for x in(-2.6,-1,1,2.6)]
    return joined(P)
plant=obj('plant',plant_()); belt=obj('belt',joined([box((9,.95,.16),blk,(0,-.9,.42),bev=.05),box((9,.06,.24),yel,(0,-1.40,.42),bev=.02),box((9,.06,.24),yel,(0,-.40,.42),bev=.02)]+[box((.12,.9,.40),dsteel,(x,-.9,.20),bev=.02) for x in(-3,-1,1,3)]))
# --- board: days of stock
cal=Flap(' 0123456789',True); cal.cells(2); calb=obj('calb',joined([box((1.62,.18,1.95),dsteel,(0,0,0),bev=.06,seg=5),box((1.50,.05,.30),redd,(0,-.08,.74),bev=.02),txt('LPG STOCK',.17,.012,white,(0,-.112,.74),UPF,maxw=1.3),box((1.46,.05,1.06),blk,(0,-.07,0),bev=.02),txt('DIN',.24,.012,gold,(0,-.10,-.76),UPF)]))
shelf=obj('shelf',joined([box((5.2,1.0,.08),steel,(0,0,z),bev=.01) for z in(.10,1.75)]+[box((.08,1.0,3.4),dsteel,(x,0,1.7),bev=.01) for x in(-2.6,2.6)]))
# --- phones
def phone_(items): return joined([moved(prism(rr2(1.66,3.3,.24),.16,dsteel,.05),UP),moved(prism(rr2(1.54,3.18,.19),.02,mat('scr',(.04,.055,.075),0,.16,(.05,.08,.13),.5,coat=1),.006),MT((0,-.082,0))@UP)]+items)
U=lambda m,x,z: moved(m,MT((x,-.10,z))@UP)
phb=obj('phb',phone_([U(prism(rr2(1.40,.40,.06),.02,redd,.006),0,1.20),txt('GAS BOOKING',.17,.008,white,(0,-.118,1.20),UPF,maxw=1.2)]+[txt('AGLA CYLINDER',.15,.006,white,(0,-.105,-.55),UPF,bev=0,maxw=1.3)])); pbt=obj('pbt',joined([moved(prism(rr2(1.25,.40,.14),.10,green,.02),UP),txt('BOOK KARO',.17,.008,white,(0,-.056,0),UPF,maxw=1.05)]))
msgm=mat('msgm',(.03,.24,.12),0,.4,(.02,.3,.1),.10,coat=.3); phm=obj('phm',phone_([txt('FORWARDED',.11,.005,mat('gy',(.35,.4,.45),0,.5),(-.22,-.105,1.22),UPF,bev=0)])); msg=obj('msg',joined([moved(prism(rr2(1.34,.92,.10),.06,msgm,.02),UP),txt('KHATRA!',.25,.012,ledr,(0,-.04,.22),UPF,maxw=1.15),txt('GAS KHATAM,',.15,.008,white,(0,-.04,-.05),UPF,maxw=1.15),txt('NET BAND!',.15,.008,white,(0,-.04,-.26),UPF,maxw=1.15)])); msgs=[msg]+[inst(msg) for _ in range(13)]
sq=obj('sq',moved(prism([(.9*math.cos(math.pi/8+i*math.pi/4),.9*math.sin(math.pi/8+i*math.pi/4)) for i in range(8)],.16,redd,.04),UP)); sqt=obj('sqt',joined([txt('RUKO',.52,.03,white,(0,-.10,0),UPF,maxw=1.35)])); mag=obj('mag',joined([moved(ring(.62,.075,gold),UP),cyl(.08,1.1,blk,(.80,0,-.80),(0,-math.pi/4,0),bev=.02)]))
bub=lambda m,t,tm: joined([moved(joined([prism(rr2(1.7,1.0,.30),.20,m,.05),prism([(-.25,-.40),(.18,-.40),(-.42,-.82)],.20,m,.03)]),UP),txt(t,.34,.02,tm,(0,-.11,.02),UPF,maxw=1.36)])
b1=obj('b1',bub(redd,'HAAN',white)); b2_=obj('b2',bub(green,'NAHI',white)); fbtn=obj('fb',joined([moved(prism(rr2(2.5,.86,.30),.24,blue,.06),UP),txt('FOLLOW',.44,.02,white,(0,-.13,0),UPF,maxw=2.0)])); fbase=obj('fbs',moved(prism(rr2(2.8,1.14,.38),.20,dsteel,.06),UP))
# --- people
ME=(.02,.10,.26); pp=person('rest','phone',ME); ph_=person('head','head',ME); pc=person('chin','rest',ME); ps=person('stop','rest',ME); pu=person('up','up',ME); pf=person('fold','fold',ME)
BK=bokeh(44); BK2=bokeh(30,9,y=(-20,-9))
def gl(z,rot,tilt=.25,s=1.25,y=0,x=0,nd=True,g=False,t=0):
    q=Quaternion((1,0,0),tilt)@Quaternion((0,0,1),rot)
    put(globe,(x,y,z),q,s); nd and put(nodesm,(x,y,z),q,s)
    if g: put(gulf,(x,y,z),q,s); p=sph(56.5,26.2,1.03); k=(t*1.3)%1; put(halo,Vector((x,y,z))+q@(p*s),q@p.to_track_quat('Z','Y'),s*(.5+1.6*k))
    return q
RI=-math.pi/2-math.radians(66)     # India / Gulf side towards the camera
def wifi(on,z,s=1,x=0,y=0,rot=0):
    for i,(a,b) in enumerate(zip(wf,wfo)): put(a if i<on else b,(x,y,z+(0 if i==0 else 0)),(0,0,rot),s)
def cutter(c,ang,op,s=.6): # c centre, jaw opening
    q=Quaternion((0,0,1),ang)@Quaternion((1,0,0),math.pi/2); put(j1,c,q@Quaternion((0,0,1),op),s); put(j2,c,q@Quaternion((0,0,1),-op),s); put(bolt,c,q,s)
# ================= SHOTS =================
def s_g1(u,d,t): place(BK); gl(1.75,RI-.35+.5*u); k=max(0,d-.9); put(bigx,(0,-1.75,1.75+drop(d-.9,2.4,.2)),(0,hit(k-.2,.1),0),.52) if d>.9 else None; h=hit(d-1.1,.04,60,7); move(u,(-1.2,-5.9,1.3),(-.3,-5.0,1.7),(0,0,1.95),(0,0,1.95),.06,0,la=36,f=5,z=1.12)
def s_w(u,d,t): place(BK); n=4-min(4,int(d/.19)); wifi(n,1.25,.95,rot=.15*math.sin(t)); move(u,(1.6,-4.9,1.0),(.9,-4.3,1.5),(0,0,1.95),(0,0,1.95),-.07,0,la=38,f=3.6,z=1.18)
def s_me(u,d,t): place(BK); put(ph_,(0,0,0),(.03*math.sin(t*6),0,.15)); wifi(0,2.35,.34,.62,.3,-.2); move(u,(-.9,-2.7,1.3),(-.5,-2.2,1.5),(.08,0,1.75),(.10,0,1.80),.06,0,la=40,f=2.2,z=1.3)
def s_dive(u,d,t): 
    under(t); pulses(t); move(u,(1.9,-6.6,5.4),(.5,-4.6,1.35),(0,.4,1.6),(0,.6,.60),-.12,0,la=36,f=3.5)
def s_cab(u,d,t): under(t); pulses(t); move(u,(-1.5,-3.3,.62),(-1.05,-2.3,.72),(.1,.3,.55),(.05,.5,.52),.08,0,la=34,f=2.2,focus=2.9)
def s_cutin(u,d,t): under(t); pulses(t); k=ease(d/.8); cutter((.0+.9*(1-k),-.7,.58+1.5*(1-k)),.10,.34-.16*abs(math.sin(d*4)),.58); move(u,(1.4,-3.9,1.5),(.75,-3.2,1.2),(.0,-.5,.85),(0,-.6,.72),-.08,0,la=38,f=2.6,z=1.1)
def s_gulfz(u,d,t): place(BK); gl(1.7,RI+.16-.06*u,.10,1.9,g=True,t=t); move(u,(.2,-5.6,2.3),(.05,-4.3,2.45),(0,0,2.25),(0,0,2.42),.04,0,la=44,f=5)
def s_snip(u,d,t): under(t); pulses(t,1); o=.40-.38*sm((d-.35)/.18)+.06*hit(d-.55,1,40,8); cutter((0,-.7,.56),.10,max(.02,o),.58); h=hit(d-.5,.03,60,8); cam_((-1.1+.25*u+h,-2.7,.95+h),(.05,-.6,.66),.07*(1-u),40,2.2)
def s_end(u,d,t): place(BK); q=Quaternion((0,1,0),.95)@Quaternion((0,0,1),t*.5); put(cutc,(-.25,0,1.65),q,.95); move(u,(1.9,-3.9,2.0),(1.5,-3.1,2.1),(.35,0,1.85),(.5,0,1.95),-.06,0,la=40,f=2.4,z=1.15)
def s_cubes(u,d,t):
    place(BK); k=sm((d-.35)/.35)
    for i,o in enumerate(cbs): x,z=(i%10-4.5)*.34,(i//10)*.34+.35; w=.05*math.sin(t*2+i*.4); put(o,(x,w,z)) if i!=47 else put(cbg,(x,w-.55*k,z),(0,0,.5*k),1+.35*k)
    move(u,(1.9,-5.2,1.0),(1.1,-4.7,1.6),(0,0,1.95),(0,0,1.9),-.06,0,la=38,f=4,z=1.0)
def s_one(u,d,t): place(BK); z=drop(d,2.2,.24); put(t1,(0,0,2.05+z),(0,hit(d-.24,.12,26,6),.12+.2*u)); put(t1s,(0,-.1,1.25),(0,0,.1),max(.001,bounce(d-.35,.3))); [put(o,((i%10-4.5)*.5,1.9,(i//10)*.5+.2),(0,0,.0),1.3) for i,o in enumerate(cbs)]; h=hit(d-.24,.03,60,8); cam_((-.9+.5*u+h,-4.6+.4*u,1.5+h),(0,0,1.85),.05*(1-u),40,2.6)
def s_slow(u,d,t): place(BK); n=2+(1 if math.sin(t*5)>.2 else 0); wifi(n,1.25,.95,rot=-.2); move(u,(-1.7,-4.7,1.1),(-.9,-4.3,1.5),(0,0,1.95),(0,0,1.95),.07,0,la=38,f=3.6,z=1.18)
def s_gslow(u,d,t): place(BK); gl(1.7,RI+.10+.06*u,.12,1.75,g=True,t=t); move(u,(-.9,-5.3,2.1),(-.4,-4.5,2.3),(0,0,2.1),(0,0,2.25),.05,0,la=42,f=5)
def s_spin(u,d,t): place(BK); gl(1.75,RI+2.2*ease(u*.9),.25); move(u,(1.3,-5.2,2.3),(.4,-5.7,1.8),(0,0,1.95),(0,0,1.95),-.06,0,la=36,f=5,z=1.12)
def s_ok(u,d,t): place(BK); gl(1.75,RI+2.2+.2*u,.25); put(tickb,(0,-1.75,1.72),(0,0,.1*math.sin(t*2)),max(.001,.55*bounce(d,.32))); move(u,(-1.1,-5.2,1.6),(-.4,-4.9,1.8),(0,0,1.95),(0,0,1.95),.05,0,la=36,f=5,z=1.12)
def s_gas(u,d,t): place(BK); z=drop(d,2.0,.26); q=max(0,d-.26); put(gas,(0,0,z),(hit(q,.05,28,5),0,.25-.25*u),1.55); h=hit(q,.05,60,7) if d>.26 else 0; cam_((-1.5+.6*u+h,-5.0+.6*u,.8+h),(0,0,1.45),.07*(1-u),38,3)
def s_flame(u,d,t): place(BK); put(stove,(0,0,0)); g=1-sm((d-.7)/.9); [put(fl,(.45,.05,1.10),(0,0,t*2),(1,1,max(.001,g*(1+.12*math.sin(t*31))))) if g>.01 else None]; put(pot,(-.45,.05,1.20)); move(u,(1.7,-2.5,1.75),(1.15,-1.9,1.55),(.30,0,1.20),(.40,0,1.18),-.06,0,la=40,f=2.4,z=1.15)
def s_kit(u,d,t): place(BK); put(pc,(.45,.5,0),(0,0,-.1)); put(gas,(-.45,-.1,0),(0,0,.2),.95); put(gs[1],(1.25,1.0,0),(0,0,1),.95); move(u,(-1.5,-3.6,1.0),(-.9,-3.0,1.2),(0,0,1.25),(.05,0,1.35),.06,0,la=38,f=2.6,z=1.12)
def s_ship(u,d,t): water(t); put(ship,(-1.3+1.6*u,0,.10+.04*math.sin(t*2)),(.025*math.sin(t*1.7),.02*math.sin(t*1.3),0),.80); put(foam,(-1.3+1.6*u,0,0),s=.80); move(u,(2.9,-5.6,1.7),(1.5,-5.0,1.35),(0,0,.95),(.1,0,1.0),-.05,0,la=36,f=5,z=1.62)
def s_bars(u,d,t): place(BK); a=sm(d/.6); b=sm((d-.35)/.6); put(bar1,(-.85,0,0),s=(1,1,max(.001,2.6*a))); put(bar2,(.85,0,0),s=(1,1,max(.001,1.73*b))); put(tb1,(-.85,-.54,.42)); put(tb2,(.85,-.54,.42)); put(gas,(-.85,0,2.6*a),(0,0,.3),.85); move(u,(-1.8,-5.6,1.0),(-.6,-5.2,1.9),(0,0,1.75),(0,0,1.85),.06,0,la=36,f=4,z=1.25)
def s_strait(u,d,t): water(t); put(cl1,(-.4,2.3,-.1)); put(cl2,(.6,-3.7,-.25),(0,0,2.9),(.7,.55,.42)); put(ship,(-2.6+2.6*u,.15,.06+.03*math.sin(t*2)),(0,0,0),.55); put(foam,(-2.6+2.6*u,.15,0),s=.55); move(u,(2.6,-5.3,4.3),(1.4,-4.9,3.9),(-.4,.2,.75),(.1,.2,.75),-.10,-.02,la=36,f=6,z=1.3)
def s_bow(u,d,t): water(t); put(ship,(-2.2+1.3*u,.0,.10+.05*math.sin(t*2)),(.03*math.sin(t*1.7),.03*math.sin(t*1.5),0),.95); put(foam,(-2.2+1.3*u,0,0),s=.95); put(cl1,(0,5.5,0)); put(pin,(1.9,-.2,.95+.08*math.sin(t*4)),s=.9); move(u,(4.6,-3.1,1.0),(4.2,-3.4,1.3),(.3,0,1.25),(.6,0,1.25),.06,0,la=34,f=4,z=1.35)
def s_shelf(u,d,t):
    place(BK); put(shelf,(0,1.2,0))
    for i in range(20):
        r,c=i//10,i%10; x=-2.25+.5*c; k=sm((d-.25-.05*((c*7+r*3)%20))/.25) if (c*7+r*3)%20<15 else 0
        if k<1: put(gs[i],(x,1.2-.0,.14+1.65*r),(0,0,.2*c),.98*(1-k)+.001)
    move(u,(-2.6,-4.4,1.3),(-1.2,-3.6,1.6),(-.1,1.1,1.75),(.1,1.1,1.75),.07,0,la=36,f=4,z=1.15)
def board(t,k,z=1.75): put(calb,(0,0,z),(0,0,.0)); cal.show(MT((0,0,z))@MT((0,-.12,0))@UP,'  ','25',k,stag=.10,mid=5)
def s_25(u,d,t): place(BK); board(t,sm((d+.05)/.75)); [put(gs[i],(-1.25+2.5*i,.3,0),(0,0,i),.9) for i in(0,1)]; h=hit(d-.75,.03,60,8); cam_((1.3-.7*sm(u)+h,-4.5+.7*sm(u),1.3+h),(0,0,1.75),-.06*(1-u),40,3)
def s_shk(u,d,t): place(BK); board(t,1,2.40); put(ph_,(-.15,-1.1,.0),(.03*math.sin(t*6),0,.1)); move(u,(.9,-4.4,1.2),(.5,-3.8,1.4),(0,-.5,2.1),(0,-.5,2.15),-.05,0,la=36,f=3.4,z=1.15)
def s_plant(u,d,t):
    place(BK); put(plant,(0,.6,0)); put(belt,(0,0,0)); 
    for i in range(7): x=-3.4+((t*1.1+i*1.05)%7.35); put(gs[i],(x,-.9,.50),(0,0,.1),.80)
    move(u,(-2.8,-5.2,2.3),(-.9,-4.7,1.7),(-.3,0,1.25),(.1,0,1.25),.06,0,la=36,f=5,z=1.15)
def s_belt(u,d,t):
    place(BK); put(plant,(0,.6,0)); put(belt,(0,0,0))
    for i in range(7): x=-3.4+((t*1.1+i*1.05)%7.35); put(gs[i],(x,-.9,.50),(0,0,.1),.80)
    move(u,(2.6,-3.0,.85),(1.7,-2.8,1.15),(-.2,-.9,1.0),(-.1,-.9,1.05),-.07,0,la=34,f=2.4,focus=2.6,z=1.2)
def s_up(u,d,t):
    place(BK)
    for i in range(4):
        for j in range(i+1): z=.0+1.19*.62*j; k=drop(d-.10*i-.05*j,1.8,.22); (d>.10*i+.05*j) and put(gs[i*(i+1)//2+j],(-1.15+.77*i,0,z+k),(0,0,.1*i),.62)
    put(tickb,(-.75,-.1,2.35),(0,0,0),max(.001,.42*bounce(d-.75,.3))); move(u,(1.5,-5.2,1.0),(.7,-4.7,1.5),(0,0,1.45),(0,0,1.5),-.05,0,la=38,f=4,z=1.15)
def s_pile(u,d,t):
    place(BK); n=0
    for r,(c,z) in enumerate(((5,0),(4,1.05),(3,2.1))):
        for i in range(c): put(gs[n],((i-(c-1)/2)*.80,.5+.15*r,z*.85),(0,0,n*.7),.85); n+=1
    put(pu,(.1,-1.0,0),(0,0,math.pi+.1)); move(u,(-1.3,-5.0,1.5),(-.7,-4.4,1.6),(0,0,1.5),(0,0,1.55),.06,0,la=38,f=3.4,z=1.1)
def s_pilex(u,d,t):
    place(BK); n=0
    for r,(c,z) in enumerate(((4,0),(3,1.05),(2,2.1))):
        for i in range(c): put(gs[n],((i-(c-1)/2)*.80,.5+.15*r,z*.85),(0,0,n*.7),.85); n+=1
    put(bigx,(0,-.5,1.55+drop(d,2,.18)),(0,hit(d-.18,.12),0),.80); h=hit(d-.18,.05,60,7); cam_((1.1-.3*u+h,-5.2+.3*u,1.2+h),(0,0,1.65),-.06*(1-u),40,4)
def phon(o,z,rot): put(o,(0,0,z),rot); return Matrix.Translation(o.location)@o.rotation_quaternion.to_matrix().to_4x4()
def s_book(u,d,t): place(BK); k=ease(d/.4); M=phon(phb,1.85-.8*(1-k),(-.08,0,-.5+.66*k)); put(gas,M@Vector((0,-.30,-.32)),(0,0,.5*math.sin(t)),.88); p=sm((d-.85)/.08)-sm((d-1.0)/.2); put(pbt,M@Vector((0,-.14+.05*p,-1.0)),phb.rotation_quaternion); move(u,(1.3,-5.0,1.4),(.4,-4.4,1.75),(0,0,1.9),(0,0,1.9),-.06,0,la=38,f=3,z=1.12)
def s_time(u,d,t): place(BK); put(pp,(.3,.2,0),(0,0,-.1)); put(gas,(-.55,-.2,drop(d-.15,1.6,.24)),(0,0,.2),.95); put(tickb,(-.55,-.60,1.75),(0,0,0),max(.001,.26*bounce(d-.55,.3))); move(u,(-1.1,-3.5,1.1),(-.5,-3.1,1.35),(0,0,1.35),(-.05,0,1.40),.05,0,la=38,f=2.8,z=1.2)
def s_msg(u,d,t): place(BK); M=phon(phm,1.85,(-.06,0,.14)); [put(msgs[i],M@Vector((0,-.18,-.95+1.02*((1 if d<.25+.55*i else 1)*(0 if i==1 else 1))-.0)),phm.rotation_quaternion,max(.001,bounce(d-.05-.45*i,.28))) for i in(0,1)]; move(u,(-1.3,-4.7,1.5),(-.4,-4.2,1.75),(0,0,1.9),(0,0,1.85),.06,0,la=38,f=3,z=1.12)
def s_fwd(u,d,t):
    place(BK); R=random.Random(7)
    for i,o in enumerate(msgs): a,b=R.uniform(-1.6,1.6),R.uniform(.9,3.1); k=ease((d-.03*i)/.6); put(o,(a*k,(-.2+R.uniform(-.8,1.6))*k,1.6+(b-1.6)*k+.03*math.sin(t*3+i)),(0,R.uniform(-.2,.2),R.uniform(-.3,.3)),max(.001,.50*k))
    move(u,(1.0,-5.6,1.9),(.3,-5.0,1.8),(0,0,1.9),(0,0,1.9),-.04,0,la=38,f=3,z=1.1)
def s_stop(u,d,t): place(BK); z=drop(d,2,.2); put(ps,(.42,.45,0),(0,0,.1)); put(sq,(-.42,-.75,1.30+z),(0,hit(d-.2,.12,26,6),.12),.50); put(sqt,(-.42,-.80,1.30+z),(0,hit(d-.2,.12,26,6),.12),.50); h=hit(d-.2,.03,60,8); cam_((-1.0+.4*u+h,-3.6+.2*u,1.3+h),(.02,0,1.50),.06*(1-u),36,3)
def s_chk(u,d,t): place(BK); put(msgs[0],(0,.5,1.75),(0,0,.1),1.35); x=-.75+1.3*sm(u); put(mag,(x,-.55,1.85+.1*math.sin(t*3)),(0,0,.15),.85); move(u,(-.9,-4.6,1.9),(.2,-4.2,1.75),(0,0,1.75),(.05,0,1.75),.05,0,la=40,f=3.4,z=1.2)
def s_ask(u,d,t): place(BK); put(pp,(.10,.1,0),(0,0,.1)); put(msgs[0],(-.50,-.25,2.05+.03*math.sin(t*3)),(0,0,.18),.50*max(.01,bounce(d-.1,.3))); move(u,(.9,-3.3,1.4),(.35,-2.9,1.6),(0,0,1.62),(-.05,0,1.68),-.05,0,la=40,f=2.8,z=1.25)
def s_bub(u,d,t): place(BK); k=bounce(d-.02,.3); k2=bounce(d-.22,.3); put(b1,(-.62,0,2.35+.03*math.sin(t*3)),(0,-.05,.18),max(.001,k)); put(b2_,(.55,-.35,1.25+.03*math.sin(t*3+1)),(0,.05,-.16),max(.001,k2)); move(u,(.9,-5.2,1.5),(.1,-4.7,1.75),(0,0,1.8),(0,0,1.8),-.05,0,la=40,f=4,z=1.4)
def s_fol(u,d,t): place(BK); p=sm((d-.35)/.08)-sm((d-.5)/.2); put(fbase,(0,.12,1.55)); put(fbtn,(0,-.02+.11*p,1.55)); q=Quaternion((1,0,0),.25)@Quaternion((0,0,1),RI+t*.8); put(globe,(0,-.05,2.55),q,.46); put(nodesm,(0,-.05,2.55),q,.46); h=hit(d-.43,.015,60,8); move(u,(-1.3,-4.9,1.2),(-.2,-4.3,1.6),(0,0,1.95),(0,0,1.95),.06+h,h,la=40,f=3.4,z=1.25)
def add(i,*fr):
    a=[x[0] for x in fr]+[1]
    for (f0,fn),f1 in zip(fr,a[1:]): shot(L(i,f0),L(i,f1),fn)
add(0,(0,s_g1),(.48,s_w),(.76,s_me)); add(1,(0,s_dive),(.55,s_cab)); add(2,(0,s_gulfz),(.38,s_cutin),(.70,s_snip)); add(3,(0,s_end),(.33,s_cubes),(.66,s_one)); add(4,(0,s_gslow),(.24,s_slow),(.50,s_spin),(.76,s_ok))
add(5,(0,s_gas),(.34,s_flame),(.70,s_kit)); add(6,(0,s_ship),(.28,s_bars),(.58,s_strait),(.80,s_bow)); add(7,(0,s_shelf),(.42,s_25),(.74,s_shk)); add(8,(0,s_plant),(.36,s_belt),(.68,s_up)); add(9,(0,s_pile),(.22,s_pilex),(.46,s_book),(.78,s_time)); add(10,(0,s_msg),(.36,s_fwd),(.62,s_stop)); add(11,(0,s_chk),(.5,s_ask)); add(12,(0,s_bub)); add(13,(0,s_fol))
if __name__=='__main__': run()
