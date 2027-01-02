# r138 A (personal page): three risks of 2027, and the third one reaches your EMI
import json,re
_r=open('k/r136.py').read(); _m,_sh=_r.split('# ================= SHOTS =================')
_m=re.sub(r"TL=json.*\n","TL=json.load(open('/home/user/arshad/r138/web/tl_A.json')); CS=[0]+[p['t'] for p in TL['ph']][1:]+[TL['duration']]\n",_m)
# parts of r136 that this reel does not use are left out
_m=re.sub(r"# --- sea bed with cables\n.*?(?=# --- cooking gas cylinder)","RK=random.Random(5)\nBK=bokeh(44)\n",_m,flags=re.S)
_m=re.sub(r"# --- wifi sign, router\n.*?(?=tickb=)","",_m,flags=re.S).replace("txt('LPG',.36,.01,white","txt('LNG',.36,.01,white")
_m=re.sub(r"(?m)^def under.*\n|^def pulses.*\n|^def cutter.*\n|^def wifi.*\n","",_m)
_m=re.sub(r"(?m)^    (for i,\(a,b\) in enumerate\(zip\(wf,wfo.*|q=Quaternion\(\(0,0,1\),ang.*)\n","",_m)
_m=_m.replace('for a,b in RT]))','for a,b in RT[:0]]))').replace('nd=True','nd=False'); _sh=re.sub(r'put\(nodesm,[^;]*;','',_sh)   # the internet cables of r136 stay out
exec(_m)
stoned=mat('stoned',(.16,.13,.10),0,.8)
def house_():
    w=mat('hw',(.78,.70,.56),0,.55); rf=mat('hr2',(.50,.055,.02),0,.5,coat=.2); gl=mat('hg',(0,0,0),0,.2,(1,.62,.25),2.4); P=[box((.50,.40,.30),w,(0,0,.15),bev=.01),moved(prism([(-.33,0),(.33,0),(0,.25)],.50,rf,.012),MT((0,0,.29))@UP),box((.10,.02,.19),woodd,(0,-.205,.095),bev=.004),box((.09,.10,.20),stoned,(.15,.05,.46),bev=.006),box((.62,.52,.02),mat('gr',(.05,.17,.04),0,.8),(0,0,.0),bev=.005)]
    for x in(-.155,.155): P+=[box((.11,.02,.11),gl,(x,-.203,.17),bev=.004),box((.13,.015,.13),white,(x,-.201,.17),bev=.004)]
    return joined(P)
home=obj('home',house_())
HS=2.8
S3=lambda pts,w,m,y=0,bev=.02: moved(moved(prism(pts,w,m,bev),UP),MT((0,y,0)))
# ---------- magazine: thick, its cover opens
pgm=mat('pgm',(.70,.68,.62),0,.6); cov=mat('cov',(.55,.012,.010),.1,.24,coat=.8); navy_=mat('navy_',(.012,.035,.11),.1,.25,coat=.7); nvl=mat('nvl',(.02,.05,.14),.1,.3,coat=.5)
mgb=obj('mgb',joined([moved(box((1.9,2.55,.16),pgm,bev=.01),UP)]+[moved(box((1.91,2.56,.004),mat('pgl',(.35,.34,.31),0,.7),(0,0,-.07+.02*i),bev=0),UP) for i in range(8)]+[moved(box((1.95,2.6,.02),cov,(0,0,-.09),bev=.004),UP),box((.05,.20,2.6),cov,(-.98,0,0),bev=.02),txt('3 KHATRE',.26,.004,ink_,(0,-.083,.85),UPF,bev=0)]+[box((1.35 if j<3 else .8,.004,.05),mat('pgt',(.25,.25,.27),0,.7),(-.05 if j<3 else -.32,-.083,.50-.14*j-.06*(j//4)),bev=0) for j in range(11)]))
def mcov_():   # hinge on its left edge (x=0)
    return joined([moved(box((1.95,2.6,.025),cov,(.975,0,0),bev=.005),UP),txt('2027',.70,.012,white,(.975,-.016,.62),UPF,maxw=1.6),txt('DUNIYA KA ANDAAZA',.17,.008,white,(.975,-.016,1.06),UPF,maxw=1.65),moved(ring(.44,.022,gold),MT((.975,-.03,-.35))@UP),moved(cyl(.40,.03,navy_,bev=.008),MT((.975,-.02,-.35))@UP),box((1.6,.02,.05),gold,(.975,-.016,-1.05),bev=.004)]+[moved(ring(.40,.008,gold,s=(k,1,1)),MT((.975,-.045,-.35))@UP) for k in(.35,.72)]+[box((.78*w_,.012,.012),gold,(.975,-.045,-.35+z),bev=0) for z,w_ in((0,1),(.18,.88),(-.18,.88))])
mgc=obj('mgc',mcov_())
def magaz(x,y,z,rot,op,s=1,tilt=0):
    q=Quaternion((0,0,1),rot)@Quaternion((1,0,0),tilt); M=Matrix.Translation((x,y,z))@q.to_matrix().to_4x4(); put(mgb,(x,y,z),q,s); put(mgc,M@Vector((-.98*s,-.10*s,0)),q@Quaternion((0,0,1),-op),s)
# ---------- three numbered towers
TC=[mat('tw1',(.02,.16,.60),.2,.26,(.02,.2,1),.10,coat=.6),mat('tw2',(.90,.45,.02),.2,.26,(1,.45,.02),.08,coat=.6),mat('tw3',(.62,.012,.010),.2,.26,(1,.02,.01),.12,coat=.6)]
tows=[obj('tow',joined([box((1.0,.80,1.5),TC[i],(0,0,.75),bev=.08,seg=5),box((1.12,.92,.10),dsteel,(0,0,.05),bev=.03),txt(str(i+1),1.05,.05,white,(0,-.40,.80),UPF,bev=.012)])) for i in range(3)]
# ---------- podium with two microphones, no person
star=lambda r,m,y=0: moved(prism([(r*(1 if i%2==0 else .42)*math.cos(math.pi/2+i*math.pi/5),r*(1 if i%2==0 else .42)*math.sin(math.pi/2+i*math.pi/5)) for i in range(10)],.025,m,.004),UP)
lect=obj('lect',joined([S3([(-.46,0),(-.40,1.05),(.40,1.05),(.46,0)],.55,wood,bev=.03),box((1.02,.64,.08),woodd,(0,-.02,1.10),(.22,0,0),bev=.02),cyl(.25,.03,navy_,(0,-.29,.62),(math.pi/2,0,0)),ring(.25,.018,gold,(0,-.305,.62),(math.pi/2,0,0)),moved(star(.16,gold),MT((0,-.32,.62)))]+[p for s in(-1,1) for p in(tube([(s*.16,.02,1.12),(s*.15,-.02,1.35),(s*.10,-.14,1.52)],.012,blk),ball(.045,dsteel,(s*.095,-.16,1.54),(1,1.3,1)))]))
fb_=mat('fb_',(.015,.04,.20),0,.6); fr_=mat('fr_',(.50,.012,.015),0,.6); fw_=mat('fw_',(.70,.70,.70),0,.6)
def flag_():   # striped cloth with hanging folds
    V=[];F_=[];M_=[]; nx,nz=30,26
    for j in range(nz+1):
        for i in range(nx+1): u,v=i/nx,j/nz; V.append((.06+u*.95*(.35+.65*v),.13*math.sin(u*9+v*1.5)*(1-.3*v),2.75-1.7*(1-v)-.25*u*(1-v)))
    for j in range(nz):
        for i in range(nx): F_.append((j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i)); M_.append(0 if (j>=nz*.5 and i<nx*.45) else 1+(j//2)%2)
    me=bpy.data.meshes.new('f'); me.from_pydata(V,[],F_); [me.materials.append(m) for m in(fb_,fr_,fw_)]; [p.__setattr__('material_index',k) for p,k in zip(me.polygons,M_)]; return joined([smooth(me,3),cyl(.03,2.9,gold,(0,0,1.45),n=20),ball(.07,gold,(0,0,2.95)),cyl(.25,.06,dsteel,(0,0,.03))])
flag=obj('flag',flag_())
# ---------- calendar board and red pulses on the globe
cald=Flap(' 0123456789',True); cald.cells(2); calo=obj('calo',joined([box((1.62,.18,1.95),dsteel,(0,0,0),bev=.06,seg=5),box((1.50,.05,.30),redd,(0,-.08,.74),bev=.02),box((1.46,.05,1.06),blk,(0,-.07,0),bev=.02)])); mth=[obj('mt',txt(t_,.19,.012,white,(0,-.112,.74),UPF)) for t_ in('DECEMBER','JANUARY')]; plc=[obj('pc',txt(t_,.24,.012,gold,(0,-.10,-.76),UPF)) for t_ in('CUBA','IRAN')]
pm=mat('pm',(0,0,0),0,.5,(1,.05,.02),9); spot=obj('spot',ball(.030,pm,n=3)); halo2=inst(halo)
def mark(z,q,s,lo,la,t): p=sph(lo,la,1.03); k=(t*1.4)%1; put(spot,Vector((0,0,z))+q@(p*s),q,s); put(halo2,Vector((0,0,z))+q@(p*s),q@p.to_track_quat('Z','Y'),s*(.4+1.8*k))
wand=obj('wand',joined([cyl(.045,1.7,blk,n=32),cyl(.048,.22,white,(0,0,.78),n=32),cyl(.048,.22,white,(0,0,-.78),n=32)])); spk=obj('spk',ball(.035,mat('spk',(0,0,0),0,.5,(1,.7,.15),9),n=1)); spks=[spk]+[inst(spk) for _ in range(27)]
comp_=obj('comp',joined([cyl(1.05,.12,dsteel,bev=.03,n=96),ring(1.05,.05,gold,(0,0,.05),a=96),cyl(.94,.02,paper,(0,0,.065),bev=0,n=96)]+[box((.025,.14 if i%3 else .24,.012),ink_,(.80*math.cos(i*math.pi/6),.80*math.sin(i*math.pi/6),.08),(0,0,i*math.pi/6-math.pi/2),bev=0) for i in range(12)])); ned=obj('ned',joined([prism([(0,.74),(.10,0),(-.10,0)],.03,redd,.006),prism([(0,-.74),(.10,0),(-.10,0)],.03,steel,.006),cyl(.07,.06,gold,(0,0,.01))]))
# ---------- chip on its board
pcb=mat('pcb',(.006,.075,.035),.1,.35,coat=.6); tr_=mat('trace',(.75,.42,.10),1,.3); die_=mat('die_',(.05,.06,.10),.9,.16,coat=.8)
def board_():
    R_=random.Random(9); P=[box((5.4,5.4,.10),pcb,(0,0,-.05),bev=.02)]
    for k in range(4):
        for i in range(11):
            o=-.75+.15*i; L_=R_.uniform(.5,1.5); b=R_.uniform(-.6,.6); M=MR(k*math.pi/2,'Z'); P+=[moved(box((L_,.035,.012),tr_,(1.05+L_/2,o,.005),bev=0),M),moved(box((math.hypot(.5,b),.035,.012),tr_,(1.05+L_+.25,o+b/2,.005),(0,0,math.atan2(b,.5)),bev=0),M),moved(cyl(.055,.02,tr_,(1.05+L_+.5,o+b,.006),n=18,bev=0),M)]
    for _ in range(30): a=R_.uniform(0,6.28); r=R_.uniform(1.75,2.45); P.append(box((R_.uniform(.10,.24),R_.uniform(.08,.14),.09),R_.choice([blk,dsteel,mat('cer',(.35,.22,.10),0,.5)]),(r*math.cos(a),r*math.sin(a),.05),(0,0,R_.choice((0,math.pi/2))),bev=.01))
    return joined(P)
brd=obj('brd',board_())
def chipm():
    P=[box((1.9,1.9,.16),blk,(0,0,.10),bev=.03),box((1.30,1.30,.05),steel,(0,0,.20),bev=.015),box((.86,.86,.03),die_,(0,0,.235),bev=.004)]+[box((.17,.05,.05),gold,(s*1.0,-.80+.16*i,.05),bev=.008) for s in(-1,1) for i in range(11)]+[box((.05,.17,.05),gold,(-.80+.16*i,s*1.0,.05),bev=.008) for s in(-1,1) for i in range(11)]
    P+=[box((.19,.19,.006),mat('cell'+str((i+j)%3),[(.10,.20,.55),(.45,.12,.40),(.08,.40,.35)][(i+j)%3],.9,.2,coat=.8),(-.315+.21*i,-.315+.21*j,.253),bev=0) for i in range(4) for j in range(4)]; return joined(P)
chp=obj('chp',chipm()); chps=[chp]+[inst(chp) for _ in range(19)]; n90=obj('n90',txt('90%',1.05,.16,mat('cbq_',(.95,.36,.02),.35,.25,(1,.35,.02),.55,coat=.6),(0,0,0),UPF,bev=.02)); dchp=chp.data.copy(); dk=mat('dk',(.018,.022,.030),0,.6); [dchp.materials.__setitem__(i,dk) for i in range(len(dchp.materials))]; dch=[obj('dc',dchp),]; dch+=[inst(dch[0])]
spl=[mat('spl',(0,0,0),0,.5,(1,.65,.15),12)]; pz=obj('pz',ball(.045,spl[0],n=2)); pzs=[pz]+[inst(pz) for _ in range(15)]
# ---------- phone, laptop, price tags
phn=obj('phn',phone_([moved(ring(.34,.05,ledw),MT((0,-.10,.45))@UP),txt('PHONE',.24,.008,white,(0,-.105,-.55),UPF,bev=0)])); lapm=mat('lapm',(.30,.32,.35),1,.28)
lap=obj('lap',joined([box((2.3,1.5,.09),lapm,(0,0,.05),bev=.03),box((2.0,.62,.012),blk,(0,.24,.10),bev=.004),box((.62,.40,.008),dsteel,(0,-.42,.098),bev=.003)]+[box((.13,.10,.018),mat('ky',(.05,.055,.06),0,.4),(-.90+.15*i,.03+.14*j,.110),bev=.004) for i in range(13) for j in range(4)]+[moved(joined([box((2.3,.07,1.5),lapm,(0,0,.75),bev=.03),box((2.14,.01,1.34),mat('lsc',(.02,.05,.10),0,.15,(.05,.18,.5),.9,coat=1),(0,-.037,.76),bev=.004)]),MT((0,.74,.08))@MR(-.28,'X'))]))
tagp=lambda t_,w=1.5: joined([moved(prism([(-w/2+.25,.28),(w/2,.28),(w/2,-.28),(-w/2+.25,-.28),(-w/2,0)],.07,ayl_,.02),UP),moved(ring(.06,.016,steel),MT((-w/2+.24,-.04,0))@UP),txt(t_,.34,.012,blk,(.10,-.045,0),UPF,maxw=w*.66)])
ayl_=mat('ayl_',(.90,.52,.03),.1,.30,coat=.6); tagm=obj('tagm',tagp('MEHNGA')); tagm2=inst(tagm); upar=obj('upar',moved(prism([(-.22,-.9),(.22,-.9),(.22,.15),(.60,.15),(0,.95),(-.60,.15),(-.22,.15)],.22,redd,.05),UP)); uparg=obj('uparg',moved(prism([(-.22,-.9),(.22,-.9),(.22,.15),(.60,.15),(0,.95),(-.60,.15),(-.22,.15)],.22,green,.05),UP))
# ---------- AI bubble: thin shiny skin over dark, letters inside
skin=bpy.data.materials.new('skin'); skin.use_nodes=True; nt=skin.node_tree; [nt.nodes.remove(x) for x in list(nt.nodes)]; ou=nt.nodes.new('ShaderNodeOutputMaterial'); mx_=nt.nodes.new('ShaderNodeMixShader'); tp=nt.nodes.new('ShaderNodeBsdfTransparent'); gls=nt.nodes.new('ShaderNodeBsdfGlossy'); gls.inputs['Roughness'].default_value=.05; gls.inputs['Color'].default_value=(.75,.88,1,1); lw=nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.35; nt.links.new(lw.outputs['Facing'],mx_.inputs[0]); nt.links.new(tp.outputs[0],mx_.inputs[1]); nt.links.new(gls.outputs[0],mx_.inputs[2]); nt.links.new(mx_.outputs[0],ou.inputs[0])
bubl=obj('bubl',ball(1.25,skin,n=6)); ait=obj('ait',txt('AI',1.05,.18,mat('aim',(.02,.20,.75),.2,.22,(.05,.35,1),1.1,coat=.7),(0,0,0),UPF,bev=.03)); sb=obj('sb',ball(.10,skin,n=4)); sbs=[sb]+[inst(sb) for _ in range(27)]
gcm=mat('gcm',(.02,.50,.10),.1,.3,(.03,1,.2),.35,coat=.4); rcm=mat('rcm',(.62,.012,.01),.1,.3,(1,.03,.01),.40,coat=.4)
cnd=[obj('cnd',joined([box((.30,.30,h_),rcm if h_r else gcm,(0,0,0),bev=.03),cyl(.022,h_+.5,steel,n=12)])) for h_,h_r in((.55,0),(.70,0),(.60,0),(.80,1),(1.05,1),(.95,1),(1.15,1))]
# ---------- money for India
nt5=note_('500',(.36,.37,.34)); nts=[obj('nt',nt5)]; nts+=[inst(nts[0]) for _ in range(29)]; coin=obj('coin',coin_(.42)); coins=[coin]+[inst(coin) for _ in range(35)]; l15=obj('l15',joined([txt('₹1.5',.92,.14,gold,(0,0,.45),UPF,bev=.02),txt('LAKH CRORE',.42,.08,white,(0,0,-.22),UPF,bev=.012,maxw=2.3)]))
# ---------- government debt: a tower of sealed papers; yield board
def paper_(): return joined([box((1.7,1.15,.10),paper,bev=.01),box((1.72,.14,.104),redd,(0,0,0),bev=.006),cyl(.13,.05,gold,(.0,-.0,.07))])
pap=obj('pap',paper_()); paps=[pap]+[inst(pap) for _ in range(17)]; yb=Flap(' 0123456789%',True); yb.cells(2); ybo=obj('ybo',joined([box((1.62,.18,1.95),dsteel,(0,0,0),bev=.06,seg=5),box((1.50,.05,.30),navy_,(0,-.08,.74),bev=.02),txt('US BOND YIELD',.16,.012,white,(0,-.112,.74),UPF,maxw=1.38),box((1.46,.05,1.06),blk,(0,-.07,0),bev=.02),txt('SE UPAR',.24,.012,gold,(0,-.10,-.76),UPF)]))
# ---------- press that squeezes a rupee; hourglass; house
prs=obj('prs',joined([cyl(.95,.34,dsteel,(0,0,.17),bev=.04),cyl(.40,1.8,mat('chrome_',(.75,.77,.80),1,.12),(0,0,1.25),bev=.02),box((1.5,1.5,.12),ayl_,(0,0,.40),bev=.03)])); rbig=obj('rbig',moved(coin_(.95),UP)); base_=obj('base_',joined([cyl(1.25,.30,dsteel,(0,0,.15),bev=.05,n=96),cyl(1.0,.08,steel,(0,0,.32),bev=.01,n=96)]))
hg=obj('hg',joined([spin([(.62,1.02),(.64,.75),(.50,.35),(.10,.03),(.07,0),(.10,-.03),(.50,-.35),(.64,-.75),(.62,-1.02)],skin)]+[cyl(.80,.12,woodd,(0,0,z),bev=.03) for z in(1.08,-1.08)]+[cyl(.045,2.1,gold,(.68*math.cos(a),.68*math.sin(a),0),n=18) for a in(.5,2.6,4.7)])); sandm=mat('sandm',(.90,.50,.10),0,.7,(1,.5,.08),.20); st_=obj('st_',spin([(0,-.95),(.06,-.95),(.48,-.37),(.60,-.10),(0,-.06)],sandm)); sbt=obj('sbt',spin([(.57,0),(.45,.10),(0,.48)],sandm)); sln=obj('sln',cyl(.018,1.0,sandm,n=10,bev=0)); emi=obj('emi',txt('EMI',.62,.10,mat('cbq2',(.95,.36,.02),.35,.25,(1,.35,.02),.55,coat=.6),(0,0,0),UPF,bev=.015))
def glass_(x,y,z,t,k,s=1): put(hg,(x,y,z),(0,0,t*.2),s); put(st_,(x,y,z+(.03+.95*(1-(1-k*.8)))*0+.95*s-.0),(0,0,0),(s*(1-.5*k),s*(1-.5*k),s*(1-.8*k)+.001)); put(sbt,(x,y,z-1.01*s),(0,0,0),(s,s,s*(.25+.9*k))); put(sln,(x,y,z-.45*s),(0,0,0),s*.95)
b1.data=bub(TC[0],'CHIPS',white); b2_.data=bub(TC[2],'KARZ',white)
# ================= SHOTS =================
def towers(d,t,lift=None):
    for i,o in enumerate(tows): z=drop(d-.14*i,3,.26); put(o,(-1.18+1.18*i,0,z+(0 if lift!=i else 0)),(0,hit(d-.14*i-.26,.04,26,7),0),(1,1,(1,1.12,1.45)[i]))
def s_tow(u,d,t): place(BK); towers(d+.16,t); h=hit(d-.40,.04,60,7); move(u,(-1.9+h,-5.9,.8),(-.8+h,-5.3,1.5),(0,0,1.15),(0,0,1.25),.07,0,la=36,f=4,z=1.2)
def s_tow3(u,d,t): place(BK); towers(9,t); move(ease(u*1.1),(.2,-5.0,2.2),(.55,-3.3,1.45),(0,0,1.2),(1.10,0,1.25),-.05,.03,la=38,f=2.8,z=1.25)
def s_emi(u,d,t): place(BK); put(home,(-.10,.35,.0),(0,0,.35-.3*u),HS); z=drop(d-.1,2.4,.26); put(emi,(0,-1.15,.55+z),(0,hit(d-.36,.08,24,6),.05)); h=hit(d-.36,.03,60,8); cam_((1.4-.6*u+h,-5.3+.5*u,1.0+h),(0,0,1.25),-.05*(1-u),38,3)
def s_mag(u,d,t): place(BK); z=drop(d,1.8,.26); magaz(0,0,1.75+z,.45-.5*u,0,1.0,-.06); h=hit(d-.26,.03,60,8); cam_((-1.2+.7*u+h,-5.5+.5*u,1.2+h),(0,0,1.8),.05*(1-u),38,3)
def s_open(u,d,t): place(BK); magaz(.35,0,1.72,-.10,2.35*ease((d-.05)/.9),.92,-.05); move(u,(1.5,-5.9,2.2),(.6,-5.2,1.9),(0,0,1.75),(0,0,1.75),-.05,0,la=38,f=3.4,z=1.15)
def s_lec(u,d,t): place(BK); put(lect,(0,0,0),(0,0,.1),1.35); put(flag,(-1.15,.9,0),(0,0,.1),.92); put(flag2,(.95,.9,0),(0,0,.1),.92); move(u,(-1.5,-4.8,.8),(-.6,-4.3,1.4),(0,0,1.35),(0,0,1.45),.06,0,la=38,f=3.2,z=1.18)
flag2=inst(flag)
def s_mic(u,d,t): place(BK); put(lect,(0,0,0),(0,0,.1),1.35); put(flag,(-1.0,1.3,0),(0,0,.1),.92); put(flag2,(.95,1.3,0),(0,0,.1),.92); move(u,(1.3,-2.5,2.3),(.5,-2.0,2.2),(0,-.2,1.95),(0,-.2,2.0),-.07,0,la=42,f=2.0,z=1.15)
def dat(t,k,w,a,b): put(calo,(0,0,1.72)); put(mth[w],(0,0,1.72)); put(plc[w],(0,0,1.72)); cald.show(MT((0,0,1.72))@MT((0,-.12,0))@UP,a,b,k,stag=.10,mid=4)
def s_cub(u,d,t): place(BK); q=gl(1.75,-math.pi/2+math.radians(79)+.14-.1*u,.28,1.45,nd=False); mark(1.75,q,1.45,-79,21.7,t); move(u,(-.9,-5.5,1.6),(-.3,-4.8,2.0),(0,0,1.9),(0,0,1.95),.05,0,la=40,f=5,z=1.1)
def s_d28(u,d,t): place(BK); dat(t,sm((d+.05)/.6),0,'  ','28'); h=hit(d-.6,.03,60,8); cam_((1.3-.7*sm(u)+h,-4.7+.6*sm(u),1.3+h),(0,0,1.72),-.06*(1-u),40,3)
def s_irn(u,d,t): place(BK); q=gl(1.75,RI+.12-.1*u,.22,1.55,nd=False); mark(1.75,q,1.55,53,32,t); move(u,(1.0,-5.6,2.1),(.3,-4.8,2.1),(0,0,1.95),(0,0,2.05),-.05,0,la=40,f=5,z=1.1)
def s_wand(u,d,t):
    place(BK); put(wand,(0,0,1.75),(0,.9+.35*math.sin(t*4),.2),1.2)
    for i,o in enumerate(spks): a=i*2.4; k=(t*1.1+i*.37)%1; put(o,(.75+.9*k*math.cos(a),.2*math.sin(a),2.35+.9*k*math.sin(a)),s=max(.001,1.2*(1-k)))
    k=d-.45; put(tri_x,(.48,-.85,1.20),(0,hit(k-.12,.1),0),max(.001,.42*bounce(k,.28))) if k>0 else None; move(u,(-1.0,-5.1,1.4),(-.3,-4.7,1.7),(0,0,1.8),(0,0,1.8),.05,0,la=38,f=3,z=1.14)
tri_x=obj('tri_x',joined([box((2.6,.26,.42),redd,rot=(0,a,0),bev=.07,seg=4) for a in(math.pi/4,-math.pi/4)]))
def s_comp(u,d,t): place(BK); q=Quaternion((1,0,0),1.05); put(comp_,(0,0,1.65),q,1.25); a=1.9*math.exp(-1.6*d)*math.cos(6*d)-.5; M=Matrix.Translation((0,0,1.65))@q.to_matrix().to_4x4(); put(ned,M@Vector((0,0,.14)),q@Quaternion((0,0,1),a),1.25); move(u,(1.3,-4.8,1.5),(.5,-4.3,2.1),(0,0,1.65),(0,0,1.68),-.06,0,la=38,f=3,z=1.16)
def s_tw3(u,d,t): place(BK); towers(d+.05,t); move(u,(1.7,-5.6,2.6),(.6,-5.2,1.9),(0,0,1.1),(0,0,1.15),-.05,0,la=36,f=4,z=1.2)
def s_twn(u,d,t): place(BK); q=gl(1.75,-math.pi/2-math.radians(121)+.16-.14*u,.30,1.65,nd=False); mark(1.75,q,1.65,121,23.7,t); move(u,(-.9,-5.6,1.6),(-.1,-4.6,2.2),(0,0,1.95),(0,0,2.1),.05,0,la=40,f=5,z=1.1)
def chipon(t,sp=1):
    gr.location=OFF; put(brd,(0,0,.6)); put(chp,(0,0,.65),(0,0,0),1.0)
    for i,o in enumerate(pzs): k=i%4; f=(t*.9*sp+i*.29)%1; off_=-.60+.15*((i*3)%9); p=MR(k*math.pi/2,'Z')@Vector((2.3-1.25*f,off_,.64)); put(o,p,s=max(.001,math.sin(f*math.pi)))
def s_chip(u,d,t): chipon(t); place(BK); move(u,(2.3,-3.6,2.6),(1.3,-3.0,2.2),(.1,0,.75),(0,0,.80),-.09,0,la=38,f=2.4,z=1.2)
def s_die(u,d,t): chipon(t); move(u,(-1.1,-1.9,1.7),(-.5,-1.5,1.75),(0,0,.90),(0,0,.90),.10,0,la=42,f=1.8,z=1.15)
def s_90(u,d,t):
    place(BK); z=drop(d,2.2,.24); put(n90,(0,-1.1,2.35+z),(0,0,.1-.15*u))
    for i in range(20):
        x,y=(i%5-2)*.62,(i//5)*.62; o=chps[i] if i<18 else dch[i-18]; put(o,(x,.2+y*.55,.35+y*.45),(.85,0,0),.25)
    h=hit(d-.24,.03,60,8); cam_((-1.1+.6*u+h,-5.6+.5*u,1.3+h),(0,0,1.65),.05*(1-u),38,3)
def s_brk(u,d,t): chipon(t,.0 if d>.35 else 1); k=max(0,d-.3); put(tri_x,(0,0,1.15+drop(d-.1,2,.22)),(math.pi/2,0,hit(d-.32,.1,26,6)),.62); h=hit(d-.32,.04,60,7); cam_((1.7-.4*u+h,-3.9+.3*u,3.0+h),(0,0,.85),-.06*(1-u),38,3)
def s_dev(u,d,t): place(BK); put(lap,(-.28,.35,.05),(0,0,.25),.95); k=ease((d-.15)/.45); put(phn,(.72,-.75,.90-1.2*(1-k)),(-.08,0,-.25),.50); put(tagm,(-.45,-.55,1.95+drop(d-.5,1.5,.22)),(0,hit(d-.72,.14,20,5),.05),.72); put(tagm2,(.78,-1.15,1.72+drop(d-.68,1.5,.22)),(0,hit(d-.9,.14,20,5)-.08,-.05),.50); move(u,(-1.3,-4.6,1.9),(-.5,-4.2,1.7),(.08,0,1.15),(.12,0,1.15),.05,0,la=38,f=3.2,z=1.42)
def s_bub1(u,d,t): place(BK); s=.55+.45*ease(d/1.1); w=.02*math.sin(t*9); put(bubl,(0,0,1.85+.05*math.sin(t*1.6)),(0,0,t*.3),(s*(1+w),s*(1+w),s*(1-w))); put(ait,(0,0,1.85+.05*math.sin(t*1.6)),(0,0,.25*math.sin(t*1.1)),s*.95); [put(o,(1.9*math.cos(i*2.4+t*.3)*(.6+.02*i),.8*math.sin(i*1.7),.5+((t*.25+i*.137)%1)*3.0),s=.5+.05*(i%9)) for i,o in enumerate(sbs)]; move(u,(-1.3,-5.1,1.3),(-.4,-4.6,1.8),(0,0,1.85),(0,0,1.85),.06,0,la=38,f=3,z=1.14)
def s_bubc(u,d,t): place(BK); put(bubl,(0,0,1.85),(0,0,t*.3),1.0+.04*math.sin(t*7)); put(ait,(0,0,1.85),(0,0,.1),.95); move(u,(1.5,-3.3,2.5),(.7,-2.9,2.0),(0,0,1.85),(0,0,1.87),-.08,0,la=40,f=2.2,z=1.2)
def s_ind(u,d,t): place(BK); gl(1.7,RI-1.6*(1-ease(d/.9)),.20,1.45,nd=False); put(uparg,(1.0,-1.35,1.45+.06*math.sin(t*5)),(0,0,.1),max(.001,.62*bounce(d-.75,.32))); move(u,(1.2,-5.5,1.5),(.4,-5.0,1.9),(0,0,1.85),(0,0,1.85),-.05,0,la=38,f=5,z=1.12)
def s_cnd(u,d,t):
    place(BK); Z=(2.3,2.55,2.8,2.45,1.95,1.45,.95)
    for i,o in enumerate(cnd): k=ease((d-.09*i)/.3); put(o,(-1.35+.45*i,0,Z[i]-.1),s=(1,1,max(.001,k)))
    move(u,(-1.5,-5.4,2.4),(-.2,-4.9,1.6),(0,0,1.75),(.05,0,1.65),.06,0,la=38,f=3.4,z=1.32)
def s_in(u,d,t):
    place(BK); gl(1.55,RI+.04,.20,1.35,nd=False); p=Vector((0,-1.28,1.95))
    for i,o in enumerate(nts): f=((t*.55+i/30)%1); a=i*2.399; r=2.9*(1-f)**1.3; put(o,(p.x+r*math.cos(a),p.y-1.0*(1-f)+.2,p.z+r*.85*math.sin(a)),(1.2+f,a,t*2+i),max(.001,.34*(1-.75*f)*min(1,f*6)))
    move(u,(1.1,-5.9,1.9),(.3,-5.3,2.0),(0,0,1.85),(0,0,1.9),-.06,0,la=38,f=5,z=1.12)
def s_15(u,d,t):
    place(BK); z=drop(d,2.4,.25); put(l15,(0,-.55,2.05+z),(0,hit(d-.25,.06,24,6),.10-.16*u),1.0)
    for i,o in enumerate(coins): c=i%6; put(o,((c-2.5)*.62,.6,.06+.085*(i//6)),(0,0,i),.72)
    h=hit(d-.25,.03,60,8); cam_((-1.1+.6*u+h,-5.4+.5*u,1.1+h),(0,0,1.65),.05*(1-u),38,3)
def s_pap(u,d,t):
    place(BK)
    for i,o in enumerate(paps): put(o,(.05*math.sin(i*2.1),0,.06+.155*i+drop(d-.045*i,2.2,.22)),(0,0,.10*math.sin(i*1.7)),1)
    put(flag,(-1.35,1.1,0),(0,0,.1),.95); move(u,(1.6,-5.0,.7),(.9,-4.8,2.2),(0,0,1.0),(0,0,1.75),-.05,0,la=38,f=3.4,z=1.15)
def s_yld(u,d,t): place(BK); put(ybo,(0,0,1.75)); yb.show(MT((0,0,1.75))@MT((0,-.12,0))@UP,'  ','5%',sm((d+.05)/.75),stag=.10,mid=5); put(upar,(1.10,-.10,1.75+.06*math.sin(t*5)),(0,0,-.1),max(.001,.55*bounce(d-.75,.32))); h=hit(d-.75,.03,60,8); cam_((-1.3+.7*sm(u)+h,-6.2+.5*sm(u),1.3+h),(.22,0,1.75),.06*(1-u),40,3)
def s_sq(u,d,t): place(BK); k=sm((d-.25)/.5); sq_=1-.34*k; put(base_,(0,0,0)); put(rbig,(0,0,.40+.95*sq_),(0,0,.12),(1+.16*k,1,sq_)); put(prs,(0,0,.40+1.9*sq_+.02+1.2*(1-sm(d/.3))),(0,0,0),.8); h=hit(d-.35,.03,70,6); cam_((1.2-.6*u+h,-5.3+.5*u,1.3+h),(0,0,1.55),-.06*(1-u),38,3)
def s_wait(u,d,t): place(BK); glass_(-.35,0,1.55,t,.15+.55*u,1.05); put(emi,(.66,-.9,.75),(0,0,-.12),.85); move(u,(-1.5,-5.0,1.9),(-.6,-4.6,1.6),(.08,0,1.5),(.12,0,1.45),.06,0,la=38,f=3,z=1.32)
def s_hglow(u,d,t): place(BK); glass_(.35,-.1,1.35,t,.45+.3*u,.9); put(home,(-.85,.5,.0),(0,0,.4),HS*.72); put(pc,(.0,1.9,0),(0,0,0)); move(u,(1.4,-4.2,1.0),(.7,-3.9,1.4),(0,0,1.25),(0,0,1.3),-.06,0,la=38,f=2.8,z=1.16)
def s_wch(u,d,t):
    place(BK); [put(o,(-1.18+1.18*i,0,0),(0,0,0),(1,1,(1,1.12,1.45)[i]*(1+.05*math.sin(t*4+i*2)))) for i,o in enumerate(tows)]; move(u,(-1.6,-5.8,2.4),(.2,-5.2,1.6),(0,0,1.15),(0,0,1.25),.06,0,la=36,f=4,z=1.2)
def s_thk(u,d,t): place(BK); put(pc,(0,-.4,0),(0,0,.05*math.sin(t*2))); [put(o,(-1.18+1.18*i,1.7,0),(0,0,0),(1,1,(1,1.12,1.45)[i])) for i,o in enumerate(tows)]; move(u,(1.0,-3.7,1.4),(.35,-3.2,1.55),(0,0,1.45),(0,0,1.55),-.05,0,la=40,f=2.4,z=1.22)
exec(re.search(r"(?m)^def s_bub.*$",_sh).group(0)); exec(re.search(r"(?m)^def s_fol.*$",_sh).group(0)); exec(re.search(r"(?m)^def add.*\n.*\n.*$",_sh).group(0))
add(0,(0,s_tow),(.42,s_tow3),(.70,s_emi)); add(1,(0,s_mag),(.5,s_open)); add(2,(0,s_lec),(.55,s_mic)); add(3,(0,s_cub),(.27,s_d28),(.56,s_irn)); add(4,(0,s_wand),(.38,s_comp),(.70,s_tw3)); add(5,(0,s_twn),(.28,s_chip),(.52,s_die),(.72,s_90)); add(6,(0,s_brk),(.42,s_dev)); add(7,(0,s_bub1),(.36,s_bubc),(.60,s_ind)); add(8,(0,s_cnd),(.34,s_in),(.64,s_15)); add(9,(0,s_pap),(.46,s_yld)); add(10,(0,s_sq),(.40,s_wait),(.70,s_hglow)); add(11,(0,s_wch),(.5,s_thk)); add(12,(0,s_bub)); add(13,(0,s_fol))
if __name__=='__main__': run()
