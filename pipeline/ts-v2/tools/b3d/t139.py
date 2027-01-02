# TS 139 A : how a price is made. One mango, one market, a split-flap price board.
import json
exec(open('k/kit.py').read())
TL=json.load(open('/home/user/traders_station/reel139/web/tl_A.json')) if os.path.exists('/home/user/traders_station/reel139/web/tl_A.json') else None
if TL: CS=[max(0,c['s']) for c in TL['captions']]+[TL['duration']]
else: CS=[0,4.0,7.3,10.4,14.0,16.9,20.0,23.9,25.9,30.5,34.0,38.5,42.6,46,47.5,49.5]
L=lambda i,f=0: CS[i]+(CS[i+1]-CS[i])*f
# --- mango
mg=mat('mango',(.95,.40,.03),0,.33,coat=.35); N,K_=nodes(mg); b=find(mg,'BSDF_PRINCIPLED'); tc_=N.new('ShaderNodeTexCoord'); sp_=N.new('ShaderNodeSeparateXYZ'); ns=N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value=2.6; ns.inputs['Detail'].default_value=5; ad=N.new('ShaderNodeMath'); ad.operation='MULTIPLY_ADD'; ad.inputs[1].default_value=.55
K_.new(tc_.outputs['Object'],sp_.inputs[0]); K_.new(tc_.outputs['Object'],ns.inputs['Vector']); K_.new(ns.outputs[0],ad.inputs[0]); K_.new(sp_.outputs[0],ad.inputs[2]); rp_=N.new('ShaderNodeValToRGB'); K_.new(ad.outputs[0],rp_.inputs[0]); K_.new(rp_.outputs[0],b.inputs['Base Color'])
E_=rp_.color_ramp.elements; E_[0].position=.0; E_[0].color=(.93,.36,.015,1); E_[1].position=1; E_[1].color=(.50,.035,.012,1); q=E_.new(.42); q.color=(.88,.20,.012,1)
fn=N.new('ShaderNodeTexNoise'); fn.inputs['Scale'].default_value=46; bp_=N.new('ShaderNodeBump'); bp_.inputs['Strength'].default_value=.10; bp_.inputs['Distance'].default_value=.01; K_.new(tc_.outputs['Object'],fn.inputs['Vector']); K_.new(fn.outputs[0],bp_.inputs['Height']); K_.new(bp_.outputs[0],b.inputs['Normal'])
me=ball(1,mg,n=6)
for v in me.vertices:
    x,y,z=v.co; w=1+.10*math.cos(2.2*(x+.25)); v.co=(x*1.26,y*.84*w,z*.90*w+.17*math.sin(x*1.5)*(1-abs(z)*.4)-.08*x*x)
leafm=mat('leaf',(.035,.17,.030),0,.42,coat=.3); stem=mat('stem',(.10,.055,.02),0,.7)
lf=prism([(0,0),(.16,.10),(.42,.17),(.75,.12),(1.05,0),(.75,-.11),(.42,-.15),(.16,-.09)],.02,leafm,.006)
for v in lf.vertices: v.co.z+=.20*math.sin(v.co.x*2.4)+abs(v.co.y)*.5
lf.transform(MT((1.10,0,.34))@MR(.55,'Z')@MR(-.25,'Y'))
MANGO=joined([smooth(me,3),lf,cyl(.045,.26,stem,(1.16,0,.34),(0,.7,0),n=16,bev=.008)]); mango=obj('mango',MANGO); mangos=[inst(mango) for _ in range(9)]
Ms=.135   # hero size on the table, metres per unit
# --- stall
T=[box((2.3,.20,.06),wood,(0,-.34+.215*i,.93),bev=.012) for i in range(4)]+[box((2.3,.05,.34),woodd,(0,-.43,.74),bev=.01)]+[box((.10,.10,.92),woodd,(s*1.05,y,.46),bev=.012) for s in(-1,1) for y in(-.34,.31)]+[box((2.16,.05,.10),woodd,(0,.31,.35),bev=.01)]
table=obj('table',joined(T))
def crate():
    P=[box((.62,.025,.075),wood,(0,s*.20,.05+.095*i),bev=.006) for s in(-1,1) for i in range(3)]+[box((.025,.40,.075),wood,(s*.30,0,.05+.095*i),bev=.006) for s in(-1,1) for i in range(3)]+[box((.04,.04,.30),woodd,(s*.28,y,.15),bev=.005) for s in(-1,1) for y in(-.18,.18)]+[box((.60,.40,.02),woodd,(0,0,.01),bev=.004)]
    return joined(P)
cr=obj('crate',crate())
cloth=[mat('ca',(.62,.02,.015),0,.75),mat('cb',(.78,.74,.66),0,.75)]
def canopy():
    P=[]
    for i in range(12):
        x=-1.5+i*.25; m=cloth[i%2]; P.append(box((.25,1.5,.02),m,(x+.125,-.1,2.62),(.22,0,0),bev=.004)); P.append(prism([(-.125,0),(.125,0),(.125,-.16)]+[(.125*math.cos(a),-.16-.10*math.sin(a)) for a in [math.pi*j/8 for j in range(1,8)]]+[(-.125,-.16)],.018,m,.003)); P[-1].transform(MT((x+.125,-.84,2.46))@UP)
    for s in(-1,1): P.append(cyl(.03,2.7,woodd,(s*1.42,.55,1.35),n=20)); P.append(cyl(.03,2.45,woodd,(s*1.42,-.78,1.22),n=20))
    return joined(P)
can=obj('can',canopy())
bulbm=mat('bulb',(0,0,0),0,.4,(1,.58,.22),14); bw=joined([ball(.035,bulbm,(-1.3+i*.37,-.80,2.16-.05*math.sin(i*1.9)**2),n=2) for i in range(8)]+[cyl(.004,.16,blk,(-1.3+i*.37,-.80,2.28),n=8,bev=0) for i in range(8)]); bulbs=obj('bulbs',bw)
# --- price board
FB=Flap('0123456789 ₹'); FB.cells(4)
bw_=4*.67+.34; frame=obj('bf',joined([box((bw_,.16,1.34),dsteel,bev=.05,seg=5),box((bw_-.20,.10,1.14),blk,(0,-.05,0),bev=.03)]+[ball(.032,ledy,(-bw_/2+.10+i*(bw_-.2)/13,-.09,s*.62),n=2) for i in range(14) for s in(-1,1)]))
head=obj('bh',joined([box((1.9,.12,.40),redd,bev=.05,seg=5),txt('PRICE',.30,.012,white,(0,-.065,0),(math.pi/2,0,0))])); post=obj('post',joined([cyl(.055,4,dsteel,(s*1.15,0,-2.6),n=28) for s in(-1,1)]))
def board(loc,a,b_,k,s=1,yaw=0,tag=True,posts=True,mid=3):
    R=MT(loc)@Matrix.Rotation(yaw,4,'Z')@Matrix.Scale(s,4); q=Matrix.Rotation(yaw,4,'Z').to_quaternion()
    put(frame,loc,q,s)
    if tag: put(head,R@Vector((0,0,.92)),q,s)
    if posts: put(post,R@Vector((0,.14,0)),q,s)
    FB.show(R@MT((0,-.10,0))@UP,a,b_,k,mid=mid)
# --- money, tags, paddles
n100=obj('n100',note_('₹100',(.20,.24,.46))); n10=obj('n10',note_('₹10',(.42,.20,.07))); n90=[obj('n90',note_('₹90',(.46,.34,.10)))]; n90+=[inst(n90[0]) for _ in range(2)]
def tag_(t,m,w=.62):
    return joined([moved(prism(rr2(w,.34,.05),.035,m,.01),UP),txt(t,.20,.008,white,(0,-.019,-.005),(math.pi/2,0,0),maxw=w*.84),cyl(.012,.22,steel,(0,0,-.27),n=16),cyl(.10,.02,steel,(0,0,-.38),n=36,bev=.006)])
t110=obj('t110',tag_('₹110',redd)); 
pad=joined([moved(prism(rr2(.50,.34,.06),.03,yel,.01),MT((0,0,.34))@UP),txt('₹90',.22,.008,blk,(0,-.017,.335),(math.pi/2,0,0),maxw=.40),txt('₹90',.22,.008,blk,(0,.017,.335),(math.pi/2,0,math.pi),maxw=.40),cyl(.014,.34,wood,(0,0,.06),n=14)]); pads=[obj('pad',pad)]; pads+=[inst(pads[0]) for _ in range(9)]
# --- people
sell=person('hip','stop',(.60,.42,.16),kurta=True,collar=False,trouser=(.55,.52,.46)); sellr=person('rest','give',(.60,.42,.16),kurta=True,collar=False,trouser=(.55,.52,.46)); sfold=person('fold','fold',(.60,.42,.16),kurta=True,collar=False,trouser=(.55,.52,.46))
boss=person('fold','fold',(.035,.045,.075))
CL=[(.05,.16,.34),(.30,.05,.05),(.06,.24,.15),(.28,.16,.05)]
crowd=[person('rest','up',c,collar=i%2==0,kurta=i==3) for i,c in enumerate(CL)]; crowd+=[inst(crowd[i%4]) for i in range(6)]
bro=person('rest','give',(.02,.30,.42)); run1=person('chin','rest',(.02,.30,.42),step=.34,lean=-.10); run2=person('rest','chin',(.02,.30,.42),step=-.34,lean=-.10); brog=person('give','give',(.02,.30,.42)); brosad=person('head','head',(.02,.30,.42))
def row(t,up=1,dx=0,n=10,y=-1.35,appear=None):
    for i in range(n):
        o=crowd[i]; x=(-1.9+.95*(i%5))+(.45 if i>4 else 0)+dx; yy=y-(.75 if i>4 else 0); k=1 if appear is None else sm((appear-i*.09)/.9); yy-=(1-k)*5; bob=.03*abs(math.sin(t*9+i))*(1-k)+.012*math.sin(t*2.2+i*1.7); a=math.pi+.07*math.sin(i*2.3); put(o,(x,yy,bob),(.0,0,a),.97+.05*((i*37)%3)/2)
        if up: M=Matrix.Translation(o.location)@o.rotation_quaternion.to_matrix().to_4x4(); h=M@Vector((.27,-.15,1.93)); put(pads[i],h,(0,.10*math.sin(t*3.1+i*1.3),a),up)
# --- company tower
R_=random.Random(8); winl=mat('wl',(0,0,0),0,.4,(1,.66,.32),3.0); wind=mat('wd',(.015,.025,.045),.2,.10,coat=.8); wall=mat('wall',(.045,.05,.06),.3,.35)
def tower(w,h,d,nx,nz,s):
    P=[box((w,d,h),wall,(0,0,h/2),bev=.04)]
    for f in(0,1):
        for i in range(nx):
            for j in range(nz):
                m=winl if R_.random()<.33 else wind; a=-(nx-1)/2+i; z=.35+j*(h-.55)/nz+.12
                P.append(box((w/nx*.74,.03,h/nz*.60),m,(a*w/nx,-d/2-.005,z),bev=.006,seg=1) if f==0 else box((.03,d/nx*.74,h/nz*.60),m,(w/2+.005,a*d/nx,z),bev=.006,seg=1))
    return joined(P)
tw=obj('tw',tower(2.6,6.2,2.2,5,13,1)); tw2=obj('tw2',tower(1.9,4.4,1.8,4,9,2)); tw3=obj('tw3',tower(1.7,5.1,1.7,4,10,3)); sign=obj('sign',joined([box((2.5,.14,.56),blk,bev=.05),txt('COMPANY',.36,.014,ledw,(0,-.075,0),(math.pi/2,0,0),maxw=2.1)]))
bigx=obj('bigx',joined([box((2.6,.26,.42),redd,rot=(0,a,0),bev=.07,seg=4) for a in(math.pi/4,-math.pi/4)]))
# --- phone with live price
ph=obj('ph',joined([moved(prism(rr2(1.66,3.3,.24),.16,dsteel,.05),UP),moved(prism(rr2(1.54,3.18,.19),.02,mat('scr',(.008,.014,.022),0,.12,(.02,.05,.09),.25,coat=1),.006),MT((0,-.082,0))@UP)])); ltp=obj('ltp',joined([txt('LTP',.46,.02,ledw,(0,0,0),(math.pi/2,0,0))])); ltpn=obj('ltpn',txt('₹90',.62,.03,ledr,(0,0,0),(math.pi/2,0,0))); last=obj('last',joined([moved(prism(rr2(1.30,.30,.10),.05,ledy,.012),UP),txt('AAKHIRI SAUDA',.14,.006,blk,(0,-.03,0),(math.pi/2,0,0),maxw=1.12)]))
cu=box((.13,.13,1),ledg,(0,0,.5),bev=.012); cd_=box((.13,.13,1),ledr,(0,0,.5),bev=.012); candles=[]
v_=0; R2=random.Random(5)
for i in range(9): u_=R2.random()<(.62 if i<5 else .3); h=R2.uniform(.18,.46); candles.append((obj('cd',(cu if u_ else cd_).copy()),v_ if u_ else v_-h,h)); v_+=h if u_ else -h
_lo=min(z for _,z,h in candles); _hi=max(z+h for _,z,h in candles); candles=[(o,(z-_lo)/(_hi-_lo)*1.15/.9-.35,h/(_hi-_lo)*1.15/.9) for o,z,h in candles]
# --- order console
cons=obj('cons',joined([box((3.0,1.5,.34),dsteel,(0,0,.17),bev=.08,seg=5),box((2.84,1.34,.03),blk,(0,0,.345),bev=.01)]+[ring(.56,.05,steel,(s*.72,0,.37)) for s in(-1,1)]))
btn=lambda m,t,tm: joined([cyl(.50,.26,m,bev=.05),txt(t,.24,.012,tm,(0,0,.135),maxw=.80)])
bM=obj('bM',btn(redd,'MARKET',white)); bL=obj('bL',btn(green,'LIMIT',white)); glowr=obj('glr',ring(.56,.035,ledg))
lim=obj('lim',joined([box((2.3,.12,.16),green,bev=.04),txt('MERA DAAM: ₹100',.20,.01,white,(0,-.065,.26),(math.pi/2,0,0),maxw=2.1)]))
# --- comment + follow
bub=lambda m,t,tm: joined([moved(joined([prism(rr2(1.7,1.0,.30),.20,m,.05),prism([(-.25,-.40),(.18,-.40),(-.42,-.82)],.20,m,.03)]),UP),txt(t,.34,.02,tm,(0,-.11,.02),(math.pi/2,0,0),maxw=1.36)])
b1=obj('b1',bub(redd,'MARKET',white)); b2_=obj('b2',bub(green,'LIMIT',white)); fbtn=obj('fb',joined([moved(prism(rr2(2.5,.86,.30),.24,blue,.06),UP),txt('FOLLOW',.44,.02,white,(0,-.13,0),(math.pi/2,0,0),maxw=2.0)])); fbase=obj('fbs',moved(prism(rr2(2.8,1.14,.38),.20,dsteel,.06),UP)); 
BK=bokeh(46); BK2=bokeh(34,9,y=(-20,-9))
def stall(t,crates=True,hero=True,price=True,sway=1):
    put(table,(0,0,0)); put(can,(0,0,0)); put(bulbs,(0,0,.01*math.sin(t*2)))
    if crates:
        for s,j in((-1,0),):
            put(cr,(-.72,.10,.96),(0,0,.12)); 
            for i in range(7): put(mangos[i],(-.72+(-.16+.16*(i%3)) ,.10+(-.09 if i<3 else .09) if i<6 else .10,1.17+(.09 if i==6 else .02*(i%2))),(.3*i,.5*i,.9*i),.095)
    if hero: put(mango,(0,-.12,.96+Ms*.80),(0,-.30,-.75),Ms)
    place(BK); place(BK2)
HM=Vector((0,-.12,.96+Ms*.8))
# ================= SHOTS =================
def s_tower(u,d,t):
    put(tw,(0,3,0)); put(tw2,(-3.1,5.5,0)); put(tw3,(3.0,6.2,0)); put(sign,(0,1.80,5.0)); board((0,.9,2.35),' 100',' 100',1,.86,posts=False); place(BK); move(u,(-1.9,-7.4,.7),(-.9,-6.3,1.1),(0,1.5,2.85),(0,1.5,2.75),.05,.0,la=30,f=4,focus=8,z=1.12)
def s_boss(u,d,t):
    put(boss,(.0,-1.2,0),(0,0,.12+.05*math.sin(t*1.4))); board((0,1.2,2.55),' 100',' 120',sm((u-.15)/.6),.80,yaw=-.06); put(tw,(0,5,0)); place(BK); move(u,(1.1,-4.1,1.15),(.4,-3.7,1.35),(0,-.4,1.95),(0,-.4,2.0),-.05,0,la=36,f=2.4,focus=3.0,z=1.3)
def s_wrong(u,d,t):
    put(tw,(0,3,0)); put(tw2,(-3.1,5.5,0)); put(tw3,(3.0,6.2,0)); k=max(0,d-.02); board((0,1.0,2.4),' 120',' 120',1,.86,yaw=.0,posts=False); z=drop(d,5,.20); put(bigx,(0,.35,2.5+z),(0,hit(d-.20,.12),0),1.15); h=hit(d-.20,.10,60,7); cam_((1.6+h,-6.0,.9+h),(0,1,2.5),.10*u+h*.4,32,4,7)
def s_mdrop(u,d,t):
    stall(t,hero=False); z=drop(d,1.5,.34); q=max(0,d-.34); put(mango,HM+Vector((0,0,z)),(0,hit(q,.22,15,4),-.75+1.2*(1-min(1,d/.34))),(Ms*(1+hit(q,.10,38,8)),Ms,Ms*(1-hit(q,.14,38,8)))); move(u,(-.62,-1.25,1.16),(-.40,-.98,1.12),HM,HM+Vector((0,0,.02)),.06,0,la=44,f=1.8,z=1.2)
def s_orbit(u,d,t):
    stall(t); a=-1.1+.9*sm(u); cam_(HM+Vector((math.sin(a)*.72,-math.cos(a)*.72,.16)),HM,-.03,50,1.6)
def s_deal(u,d,t):
    stall(t,hero=False); put(sellr,(.12,.66,0),(0,0,.0)); put(crowd[0],(.25,-1.02,0),(0,0,math.pi+.05)); k=sm((u-.15)/.5); put(mango,V3(HM,(.10,-.42,1.16),k),(0,-.3,-.75+k),Ms); put(n100,V3((.42,-.60,1.14),(.34,.06,1.00),sm((u-.30)/.5)),(0,.0,.25),.20); move(u,(-2.1,-3.0,1.85),(-1.6,-2.6,1.65),(.15,-.25,1.25),(.15,-.25,1.25),.03,-.02,la=38,f=2.4)
def s_money(u,d,t):
    stall(t); put(sellr,(.12,.66,0)); k=ease(u/.45); put(n100,(.34,-.22-.5*(1-k),.985+.16*(1-k)),(0,0,.25-.9*(1-k)),.24); move(u,(.95,-1.05,1.42),(.72,-.88,1.28),(.16,-.15,1.02),(.16,-.15,1.02),-.05,0,la=42,f=2,z=1.25)
def sb(a,b_,frm,to,ta=(0,1.2,2.55),tb=None,y=1.2,s=.8,yaw=0,k0=.05,k1=.55,ra=0,rb=0,la=42,mid=3,people=None):
    def f(u,d,t):
        stall(t); board((0,y,3.35),a,b_,max(0,min(1,(u-k0)/(k1-k0))),s,yaw,mid=mid)
        if people: people(t,u,d)
        h=hit(d-k1*(d/max(u,.01)),.02,60,9) if u>k1 else 0; q=sm(u); _a=V3(ta,frm,1.62); _b=V3(ta,to,1.62); cam_(V3(_a,_b,q),V3(ta,tb or ta,q),mix(ra,rb,q)+h,la,3)
    return f
B0=(0,1.1,3.35)
def s_rush(u,d,t):
    stall(t); put(sfold,(.1,.70,0)); row(t,0,appear=.15+u*2.2); move(u,(2.6,2.7,3.5),(1.6,2.9,2.7),(0,-.9,.9),(0,-1.1,1.1),.06,0,la=32,f=4)
def s_pads(u,d,t):
    stall(t,crates=False,hero=False); row(t,bounce(u/.35)); move(u,(-1.9,1.05,1.75),(.1,1.0,1.72),(-1.0,-1.35,1.78),(.25,-1.35,1.80),-.04,.03,la=36,f=2.2,e=lambda p:p,z=1.25)
def s_mcrowd(u,d,t):
    stall(t,crates=False); row(t,1); move(u,(.34,.62,1.10),(-.10,.50,1.14),(0,-.5,1.30),(0,-.5,1.36),.05,-.02,la=30,f=1.8,focus=.72)
def s_sell(u,d,t):
    stall(t); put(sell,(.0,.62,0),(0,0,.04*math.sin(t*6))); k=drop(d,.8,.22); put(t110,(.20,-.18,1.35+k),(0,hit(d-.22,.10,45,8),.0),.95); move(u,(-.75,-1.95,1.20),(-.35,-1.55,1.34),(.08,.3,1.42),(.10,.3,1.46),.06,0,la=40,f=2.4,focus=1.9,z=1.35)
def s_sellc(u,d,t):
    stall(t); put(sell,(.0,.62,0),(0,0,.05*math.sin(t*7))); put(t110,(.24,-.18,1.35),s=.95); move(u,(-.75,-1.15,1.50),(-.60,-.95,1.52),(.14,.35,1.50),(.16,.35,1.50),-.06,-.02,la=46,f=1.8)
def s_gap(u,d,t):
    stall(t,crates=False); put(t110,(.22,-.05,1.35),(0,0,-.1)); k=sm(u/.4)-sm((u-.55)/.4); [put(n90[i],(-.85+.18*k+.02*i,-.18+.03*i,1.00+.012*i),(0,0,.2+.15*i),.22) for i in range(3)]; move(u,(-.15,-1.75,1.32),(.05,-1.45,1.22),(-.05,0,1.12),(-.02,0,1.12),0,.03,la=36,f=2.6,z=1.5)
def s_run(u,d,t):
    stall(t); row(t,1,0,5); o=(run1,run2)[int(t*6.5)%2]; y=-6.2+3.9*u; 
    for i in range(5): crowd[i].location.x+=(.55 if crowd[i].location.x>-.01 else -.55); pads[i].location.x=crowd[i].location.x-.27
    put(o,(0,y,.05*abs(math.sin(t*6.5*math.pi))),(0,0,math.pi)); put(n10,(-.1,y+.35,1.45),(.3*math.sin(t*9),.3,1.5),.14); move(u,(1.0,y+2.9,1.0),(.55,y+2.0,1.15),(0,y,1.25),(0,y,1.35),.08,.0,la=34,f=2.4,e=lambda p:p)
def s_reach(u,d,t):
    stall(t); k=ease(u/.4); put(bro,(.12,-.90-.5*(1-k),0),(-.08*(1-k),0,math.pi)); put(sfold,(.1,.70,0)); move(u,(-1.35,.35,1.62),(-1.0,.30,1.52),(.05,-.55,1.38),(.05,-.55,1.38),.06,.0,la=38,f=2.2,z=1.15)
def s_slam(u,d,t):
    stall(t); z=drop(d,.7,.18); put(n100,(.36,-.16,.985+z),(.5*z,0,.28),.26); z2=drop(d-.22,.7,.18); put(n10,(.52,-.27,1.00+z2),(.5*z2,.1*z2,-.15),.23); h=hit(d-.18,.02,70,9)+hit(d-.40,.02,70,9); cam_((.66+h,-1.12,1.62+h),(.22,-.14,1.0),-.10+.06*u,44,2)
def s_give(u,d,t):
    stall(t,hero=False); row(t,1,0,5,-1.9); put(brog,(.0,-.75,0),(0,0,.25*math.sin(u*3.0)-.1)); M=Matrix.Translation(brog.location)@brog.rotation_quaternion.to_matrix().to_4x4(); put(mango,M@Vector((0,-.62,1.27+.02*math.sin(t*5))),(0,0,.5),Ms*.95); move(u,(1.5,-3.9,1.15),(.9,-3.3,1.35),(0,-.9,1.35),(0,-.9,1.40),-.04,0,la=40,f=2,focus=2.9,z=1.1)
def s_over(u,d,t):
    row(t,1); place(BK2); place(BK); put(brosad,(.0,.55,0),(0,0,.06*math.sin(t*3))); move(u,(-.95,1.75,2.05),(-.60,1.55,1.95),(.1,-1.2,1.55),(.1,-1.2,1.6),.04,-.02,la=32,f=3,focus=2.6)
def s_sad(u,d,t):
    stall(t); put(brosad,(0,-1.0,0),(.03*math.sin(t*5),0,.1)); move(u,(.85,-2.55,1.95),(.6,-2.15,1.80),(0,-1,1.58),(0,-1,1.60),.10,.04,la=42,f=2,z=1.25)
def s_sell90(u,d,t):
    stall(t,hero=False,crates=False); k=sm(u/.55); put(mango,V3((.25,-.30,1.10),(-.35,-.30,1.10),k),(0,0,.5+2*k),Ms); put(n90[0],V3((-.45,-.18,1.0),(.35,-.18,1.0),k),(0,0,.15),.26); put(bro,(.45,-1.05,0),(0,0,math.pi)); put(crowd[1],(-.45,-1.05,0),(0,0,math.pi)); move(u,(-.9,.95,1.80),(-.4,.85,1.62),(0,-.30,1.10),(0,-.30,1.08),.05,-.03,la=38,f=2.6,z=1.6)
def s_phone(u,d,t):
    place(BK); k=ease(d/.5); put(ph,(0,0,1.85-.9*(1-k)),(-.10,0,.55-.75*k+.06*math.sin(t))); Mx=Matrix.Translation(ph.location)@ph.rotation_quaternion.to_matrix().to_4x4(); q=ph.rotation_quaternion
    for i,(o,z,h) in enumerate(candles): a=sm((d-.25-i*.10)/.25); put(o,Mx@Vector((-.56+i*.14,-.20,-.95+z*.9)),q,(.8,.8,max(.001,h*.9*a)))
    put(ltp,Mx@Vector((0,-.13,1.10)),q); put(ltpn,Mx@Vector((0,-.13,.52)),q,1+hit(d-.6,.08,20,5)); move(u,(-1.6,-5.0,1.3),(-.5,-4.3,1.7),(0,0,2.0),(0,0,2.06),.06,0,la=38,f=3,z=1.05)
def s_ltp(u,d,t):
    place(BK); put(ph,(0,0,1.85),(-.10,0,-.2)); Mx=Matrix.Translation(ph.location)@ph.rotation_quaternion.to_matrix().to_4x4(); q=ph.rotation_quaternion
    for o,z,h in candles: put(o,Mx@Vector((-.56+candles.index((o,z,h))*.14,-.20,-.95+z*.9)),q,(.8,.8,h*.9))
    put(ltp,Mx@Vector((0,-.13,1.10)),q); put(ltpn,Mx@Vector((0,-.13,.52)),q); p=bounce(d-.15,.35); put(last,Mx@Vector((0,-.24,.06)),q,max(.001,p)); move(u,(1.5,-2.9,2.9),(.75,-2.55,2.55),(0,0,2.42),(0,-.05,2.36),-.10,-.02,la=40,f=2.4,z=1.3)
def s_few(u,d,t):
    stall(t); put(sfold,(.1,.70,0)); put(crowd[0],(-1.1,-2.3,0),(0,0,math.pi+.1)); put(crowd[2],(1.2,-2.9,0),(0,0,math.pi-.1)); M0=crowd[0].location; move(u,(2.9,-5.2,3.2),(2.0,-4.9,2.5),(0,-.8,.9),(0,-.8,1.0),.03,0,la=36,f=4)
def s_cons(pm,pl,frm,to,ta,tb,ra=0,la=40):
    def f(u,d,t):
        place(BK); put(cons,(0,0,.55)); a=sm((d-pm)/.09)-sm((d-pm-.16)/.2) if pm else 0; b3=sm((d-pl)/.09) if pl else 0; put(bM,(-.72,0,1.08-.14*a)); put(bL,(.72,0,1.08-.14*b3))
        if b3>.5: put(glowr,(.72,0,.95),s=1.0); 
        if pl and d>pl+.2: k=bounce(d-pl-.2,.35); put(lim,(0,.55,1.55),s=max(.001,k))
        h=hit(d-pl-.09,.015,70,9) if pl else (hit(d-pm-.09,.012,70,9) if pm else 0); q=sm(u); _a=V3(ta,frm,1.6); _b=V3(tb,to,1.6); cam_(V3(_a,_b,q),V3(ta,tb,q),ra*(1-q)+h,la,2.6)
    return f
def s_bub(u,d,t):
    place(BK); k=bounce(d-.02,.3); k2=bounce(d-.22,.3); put(b1,(-.62,0,2.35+.03*math.sin(t*3)),(0,-.05,.18),max(.001,k)); put(b2_,(.55,-.35,1.25+.03*math.sin(t*3+1)),(0,.05,-.16),max(.001,k2)); move(u,(.9,-5.2,1.5),(.1,-4.7,1.75),(0,0,1.8),(0,0,1.8),-.05,0,la=40,f=4,z=1.4)
def s_fol(u,d,t):
    place(BK); p=sm((d-.35)/.08)-sm((d-.5)/.2); put(fbase,(0,.12,1.75)); put(fbtn,(0,-.02+.11*p,1.75)); put(mango,(0,-.15,2.72+.05*abs(math.sin(t*6))),(0,0,t*1.2),.24); h=hit(d-.43,.015,60,8); move(u,(-1.3,-4.9,1.2),(-.2,-4.3,1.6),(0,0,2.0),(0,0,2.0),.06+h,h,la=40,f=3.4,z=1.35)
people=lambda t,u,d: row(t,1)
def add(i,*fr):
    a=[x[0] for x in fr]+[1]
    for (f0,fn),f1 in zip(fr,a[1:]): shot(L(i,f0),L(i,f1),fn)
add(0,(0,s_tower),(.50,s_boss))
add(1,(0,s_wrong),(.34,s_mdrop),(.70,s_orbit))
add(2,(0,s_deal),(.36,s_money),(.62,sb('   0',' 100',(-.9,-2.9,1.9),(-.3,-2.2,2.3),B0,B0,ra=.06)))
add(3,(0,s_rush),(.45,s_pads),(.76,s_mcrowd))
add(4,(0,s_sell),(.52,s_sellc))
add(5,(0,s_gap),(.46,sb(' 100',' 100',(1.1,-.9,2.55),(.7,-1.1,2.8),B0,B0,ra=-.07,la=40)))
add(6,(0,s_run),(.44,s_reach),(.72,s_slam))
add(7,(0,sb(' 100',' 100',(.25,-3.6,1.1),(.1,-3.2,1.3),(0,.4,2.3),(0,.4,2.5),la=34,people=people)),(.42,sb(' 100',' 110',(1.2,-1.0,3.0),(.35,-1.5,3.3),B0,B0,ra=-.08,k1=.5)))
add(8,(0,s_give),(.40,s_sad),(.66,s_over))
add(9,(0,s_sell90),(.42,sb(' 110','  90',(-1.15,-1.1,2.7),(-.3,-1.7,3.2),B0,B0,ra=.08,k1=.5)))
add(10,(0,s_phone),(.52,s_ltp))
add(11,(0,s_few),(.50,s_cons(0,.35,(1.9,-2.5,2.3),(1.2,-2.2,2.2),(.45,0,1.1),(.4,.1,1.2),-.05)))
add(12,(0,s_cons(0,0,(-2.3,-1.9,1.9),(-1.5,-1.8,1.9),(-.6,0,1.0),(-.5,0,1.0),.06)),(.52,s_cons(0,0,(1.5,-2.1,2.2),(.3,-2.9,2.6),(.5,0,1.0),(0,0,1.0),-.06)))
add(13,(0,s_bub)); add(14,(0,s_fol))
if __name__=='__main__': run()
