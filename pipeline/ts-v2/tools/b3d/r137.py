# r137 A (personal page): Qatar's gas ports are shut. What has that to do with the CNG in your vehicle?
import json,re
_r=open('k/r136.py').read(); _m,_sh=_r.split('# ================= SHOTS =================')
_m=re.sub(r"TL=json.*\n","TL=json.load(open('/home/user/arshad/r137/web/tl_A.json')); CS=[0]+[p['t'] for p in TL['ph']][1:]+[TL['duration']]\n",_m)
# parts of r136 that this reel does not use are left out
_m=re.sub(r"# --- sea bed with cables\n.*?(?=# --- cooking gas cylinder)","RK=random.Random(5)\nBK=bokeh(44)\n",_m,flags=re.S)
_m=re.sub(r"# --- wifi sign, router\n.*?(?=tickb=)","",_m,flags=re.S).replace("txt('LPG',.36,.01,white","txt('LNG',.36,.01,white")
_m=re.sub(r"(?m)^def under.*\n|^def pulses.*\n|^def cutter.*\n|^def wifi.*\n","",_m)
_m=re.sub(r"(?m)^    (for i,\(a,b\) in enumerate\(zip\(wf,wfo.*|q=Quaternion\(\(0,0,1\),ang.*)\n","",_m)
_m=_m.replace('for a,b in RT]))','for a,b in RT[:0]]))').replace('nd=True','nd=False'); _sh=re.sub(r'put\(nodesm,[^;]*;','',_sh)   # the internet cables of r136 stay out
exec(_m)
# ---------- three-wheeler, body along x, front at +x
agr=mat('agr',(.015,.30,.06),.15,.26,coat=.7); ayl=mat('ayl',(.90,.52,.03),.1,.30,coat=.6); rub=mat('rub',(.012,.012,.013),0,.7); chrome=mat('chrome',(.75,.77,.80),1,.12); seatm=mat('seatm',(.05,.03,.025),0,.5,coat=.3)
S3=lambda pts,w,m,y=0,bev=.02: moved(moved(prism(pts,w,m,bev),UP),MT((0,y,0)))
def wheel(x,y): return [ring(.20,.075,rub,(x,y,.275),(math.pi/2,0,0)),cyl(.15,.10,dsteel,(x,y,.275),(math.pi/2,0,0),n=40),cyl(.075,.13,chrome,(x,y,.275),(math.pi/2,0,0),n=32)]+[cyl(.016,.14,chrome,(x+.11*math.cos(a),y,.275+.11*math.sin(a)),(math.pi/2,0,0),n=12) for a in [i*math.pi/2.5 for i in range(5)]]
def auto_():
    P=[S3([(-1.12,.34),(-1.18,.60),(-1.16,1.00),(-.42,1.00),(-.36,.34)],1.18,agr,bev=.05),box((1.35,1.10,.07),agr,(.20,0,.36),bev=.02),S3([(.66,.36),(1.04,.36),(1.10,.52),(1.02,.82),(.88,1.08),(.72,1.10)],.86,agr,bev=.05),
       S3([(-1.20,.98),(-1.20,1.52),(-1.06,1.80),(-.70,1.89),(.42,1.88),(.66,1.78),(.64,1.72),(.42,1.80),(-.70,1.80),(-.98,1.72),(-1.08,1.48),(-1.08,.98)],1.20,ayl,bev=.015)]
    for s in(-1,1):
        P+=[S3([(-1.14,1.00),(-1.14,1.50),(-1.02,1.74),(-.66,1.80),(-.60,1.30),(-.56,1.00)],.035,ayl,s*.575,.008),box((.040,.04,.86),chrome,(.72,s*.44,1.42),(0,-.17,0),bev=.01),box((.035,.035,.84),dsteel,(.02,s*.57,1.42),bev=.008),cyl(.018,.70,chrome,(-.26,s*.57,1.04),(0,math.pi/2,0),n=16),
            cyl(.095,.05,chrome,(1.05,s*.24,.86),(0,math.pi/2-.3,0),n=40),cyl(.075,.055,ledw,(1.058,s*.24,.862),(0,math.pi/2-.3,0),n=40),cyl(.035,.03,mat('ind_',(.7,.25,.01),0,.3,(1,.35,.02),2),(1.01,s*.39,.70),(0,math.pi/2,0),n=24),box((.05,.13,.20),blk,(.66,s*.60,1.36),bev=.02),box((.02,.05,.09),mat('tail',(.5,.01,.005),0,.3,(1,.02,.01),2.2),(-1.185,s*.46,.72),bev=.008)]
        q=txt('CNG',.27,.010,white,(0,0,0),UPF if s<0 else (math.pi/2,0,math.pi),bev=.003); q.transform(MT((-.78,s*.600,.70))); P.append(q)
    P+=[moved(box((.018,.84,.70),glass,bev=.006),MT((.735,0,1.43))@MR(-.17,'Y')),box((.03,.92,.05),blk,(.80,0,1.09),bev=.01),box((.55,1.0,.14),seatm,(-.62,0,.90),bev=.05),box((.12,1.0,.52),seatm,(-.92,0,1.20),(0,-.12,0),bev=.05),box((.36,.44,.12),seatm,(.16,0,.80),bev=.04),box((.30,.36,.36),dsteel,(.16,0,.56),bev=.02),
        cyl(.022,.62,blk,(.52,0,1.18),(math.pi/2,0,0),n=16),cyl(.03,.55,dsteel,(.62,0,.95),(0,.35,0),n=16),S3([(.58,.44),(.66,.60),(.82,.66),(.98,.60),(1.06,.44),(1.02,.44),(.94,.56),(.82,.61),(.70,.56),(.63,.44)],.22,agr,bev=.01),box((.02,.34,.09),white,(1.085,0,.47),(0,.2,0),bev=.004)]
    return joined(P)
auto=obj('auto',auto_()); whs=[obj('wh',joined(wheel(0,0))) for _ in range(1)]; whs+=[inst(whs[0]) for _ in range(2)]
def autoat(x,y,z,rot,t,s=1,v=0,bz=0):
    M=MT((x,y,z))@MR(rot,'Z')@Matrix.Scale(s,4); put(auto,M@Vector((0,0,.012*math.sin(t*38)*bz)),(.006*math.sin(t*31)*bz,0,rot),s)
    for o,(a,b) in zip(whs,((-.74,-.47),(-.74,.47),(.82,0))): put(o,M@Vector((a,b,-.0)),Quaternion((0,0,1),rot)@Quaternion((0,1,0),v*t),s)
# wheels are modelled at height .275 round their own centre
for w in whs[:1]: w.data.transform(MT((0,0,-.275)))
_au=autoat
def autoat(x,y,z,rot,t,s=1,v=0,bz=0):
    _au(x,y,z,rot,t,s,v,bz)
    for o in whs: o.location.z+=.275*s
# ---------- CNG pump
pmw=mat('pmw',(.55,.60,.66),.2,.30,coat=.5)
pump=obj('pump',joined([box((1.10,.72,2.15),pmw,(0,0,1.15),bev=.07,seg=5),box((1.12,.74,.34),agr,(0,0,2.02),bev=.05),box((1.25,.85,.12),dsteel,(0,0,.06),bev=.03),box((.86,.04,.52),glass,(0,-.37,1.50),bev=.02),txt('CNG',.24,.012,white,(0,-.385,2.02),UPF),txt('CNG',.30,.008,ledg,(0,-.395,1.50),UPF,bev=0),box((.30,.06,.44),blk,(.22,-.37,.92),bev=.03)]+[box((.10,.03,.07),steel,(-.34+.13*i,-.37,1.08-.12*j),bev=.01) for i in range(3) for j in range(3)]+[tube([(.56,-.05,1.60),(.95,-.25,1.55),(1.02,-.45,.70),(.72,-.55,.30),(.35,-.52,.62),(.24,-.45,.95)],.032,blk),box((.09,.16,.22),redd,(.22,-.45,1.00),bev=.03),cyl(.022,.22,chrome,(.22,-.50,.84),(.5,0,0),n=16)]))
# ---------- jetty with loading arms and big round tanks
conc=mat('conc',(.16,.17,.18),0,.8); bumpnoise(conc,5,.3,.02,6)
def port_():
    P=[box((9,1.5,.22),conc,(0,1.6,.62),bev=.03)]+[cyl(.13,1.4,conc,(x,y,0),n=20,bev=0) for x in(-4,-2,0,2,4) for y in(1.1,2.1)]+[box((9,.04,.30),yel,(0,.84,.70),bev=.01)]
    for x in(-1.9,.1,2.1): P+=[box((.55,.55,.30),dsteel,(x,1.4,.88),bev=.03),cyl(.11,1.7,ayl,(x,1.4,1.75),n=24),tube([(x,1.4,2.55),(x,.95,3.10),(x,.10,3.15),(x,-.35,2.45)],.075,ayl),tube([(x,1.4,2.55),(x,1.9,2.75),(x,2.2,2.6)],.07,ayl),box((.34,.34,.42),redd,(x,2.25,2.55),bev=.05),ball(.13,steel,(x,1.4,2.55),n=3),cyl(.10,.30,steel,(x,-.38,2.32),n=24)]
    for x in(-3.5,.2,3.9): P+=[spin([(1.55,0),(1.55,1.9),(1.50,1.96),(1.42,1.98),(1.20,2.35),(.75,2.68),(0,2.80)],white),ring(1.56,.035,steel,(0,0,1.2)),ring(1.56,.035,steel,(0,0,.5)),ring(1.50,.05,yel,(0,0,1.98))]; [P[-k].transform(MT((x,5.6,.5))) for k in(1,2,3,4)]
    return joined(P)
port=obj('port',port_()); lampb=mat('lampb',(0,0,0),0,.5,(1,.06,.03),14); alarm=obj('alarm',joined([ball(.10,lampb,n=3),cyl(.12,.06,dsteel,(0,0,-.08),n=24)])); alarms=[alarm,inst(alarm),inst(alarm)]
# barrier and the BAND sign
redw=[box((.34,.10,.20),redd if i%2==0 else white,(.34*i+.17,0,0),bev=.006) for i in range(11)]; bararm=obj('bararm',joined(redw+[box((.46,.30,.34),dsteel,(-.22,0,0),bev=.04)])); barp=obj('barp',joined([box((.50,.50,1.25),ayl,(0,0,.62),bev=.05),box((.62,.62,.10),dsteel,(0,0,.05),bev=.02)]))
sign=obj('sign',joined([moved(prism(rr2(2.5,1.0,.14),.14,redd,.04),UP),moved(ring(1,.022,white,s=(1,1,1)),Matrix.Diagonal((1.13,.38,1,1)))] if False else [moved(prism(rr2(2.5,1.0,.14),.14,redd,.04),UP),txt('BAND',.66,.03,white,(0,-.09,0),UPF,maxw=2.1),cyl(.02,.9,steel,(-.9,0,.9),n=12),cyl(.02,.9,steel,(.9,0,.9),n=12)]))
# radar: danger from the air
rad=obj('rad',joined([cyl(1.5,.10,mat('radm',(.004,.035,.020),.1,.18,(.0,.15,.06),.25,coat=.8),bev=.02,n=96),ring(1.52,.06,dsteel,a=96)]+[ring(r,.006,ledg,(0,0,.052),a=72,b=6) for r in(.37,.74,1.11)]+[box((2.95,.008,.008),ledg,(0,0,.052),bev=0),box((.008,2.95,.008),ledg,(0,0,.052),bev=0)])); 
def fan_():
    V=[(0,0,0)]+[(1.47*math.cos(-i*.03),1.47*math.sin(-i*.03),0) for i in range(22)]; me=bpy.data.meshes.new('f'); me.from_pydata(V,[],[(0,i+1,i+2) for i in range(21)]); me.materials.append(mat('fan',(0,0,0),0,.5,(.03,.8,.25),.9)); return me
sweep=obj('sweep',joined([fan_(),box((1.47,.014,.012),ledg,(.735,0,.01),bev=0)])); blip=obj('blip',joined([moved(prism([(0,.16),(.14,-.10),(0,-.03),(-.14,-.10)],.05,mat('blp',(0,0,0),0,.5,(1,.03,.02),7),.008),MT((0,0,.03)))])); blips=[blip,inst(blip),inst(blip)]
tri=obj('tri',joined([moved(prism([(0,1.15),(1.12,-.80),(-1.12,-.80)],.22,ayl,.09),UP),box((.22,.10,.80),blk,(0,-.11,.20),bev=.05),ball(.14,blk,(0,-.10,-.48),(1,.5,1))]))
# 100 cubes: 45 of them Qatar's
cbm=mat('cbm',(.022,.035,.070),.3,.30,coat=.5); cbq=mat('cbq',(.95,.36,.02),.35,.25,(1,.35,.02),.55,coat=.6); cb=obj('cb',box((.30,.30,.30),cbm,bev=.04)); cbs=[cb]+[inst(cb) for _ in range(54)]; cg=obj('cg',box((.30,.30,.30),cbq,bev=.04)); cgs=[cg]+[inst(cg) for _ in range(44)]
p45=obj('p45',txt('45%',1.05,.16,cbq,(0,0,0),UPF,bev=.02)); pq=obj('pq',txt('QATAR SE',.34,.05,white,(0,0,0),UPF))
# cold tank: gas bubbles turn into a liquid
liq=mat('liq',(.02,.16,.55),.1,.05,(.02,.22,.9),.55,coat=1); bumpnoise(liq,3.2,.35,.03,4); frost=mat('frost',(.70,.82,.95),0,.75,(.3,.5,.9),.10)
Rf=random.Random(4); tankc=obj('tankc',joined([spin([(1.18,0),(1.25,.05),(1.25,1.60),(1.20,1.66),(1.08,1.66),(1.04,1.60),(1.04,.12),(0,.10)],steel),ring(1.26,.045,dsteel,(0,0,.35)),ring(1.26,.045,dsteel,(0,0,1.15))]+[ball(Rf.uniform(.03,.085),frost,(1.17*math.cos(a),1.17*math.sin(a),1.66+Rf.uniform(-.02,.05)),n=2) for a in [Rf.uniform(0,6.28) for _ in range(90)]]+[cyl(.05,Rf.uniform(.2,.5),frost,(1.28*math.cos(a),1.28*math.sin(a),1.42),n=8,r2=.004,bev=0,rot=(math.pi,0,0)) for a in [Rf.uniform(0,6.28) for _ in range(34)]]))
lq=obj('lq',cyl(1.04,.06,liq,bev=0,n=96)); deg=obj('deg',joined([moved(prism(rr2(1.95,.72,.16),.12,blk,.04),UP),moved(prism(rr2(1.83,.60,.12),.03,mat('dg',(.01,.05,.12),0,.2,coat=1),.008),MT((0,-.06,0))@UP),txt('-160°C',.44,.012,mat('dgt',(0,0,0),0,.5,(.25,.75,1),3.2),(0,-.082,0),UPF,bev=0,maxw=1.65)]))
gb=obj('gb',ball(.13,mat('gb',(.45,.65,.95),.55,.10,(.15,.4,1),.25,coat=1),n=3)); gbs=[gb]+[inst(gb) for _ in range(59)]; GP=[(Rf.uniform(0,6.28),Rf.uniform(.5,2.3),Rf.uniform(.4,3.6),Rf.uniform(.4,1.5)) for _ in range(60)]
# sacks, a young plant, pipe with a wheel valve
sackm=mat('sackm',(.62,.52,.34),0,.85); bumpnoise(sackm,40,.5,.006,3)
def sack_():
    b=box((.95,.55,.36),sackm,bev=.15,seg=6)
    for v in b.vertices: k=(1-(v.co.x/.48)**2); v.co.z*=1+.22*k; v.co.y*=1+.10*k
    return joined([b,box((.05,.40,.10),sackm,(.49,0,0),bev=.02),box((.05,.40,.10),sackm,(-.49,0,0),bev=.02),txt('KHAAD',.19,.006,mat('sk_',(.02,.25,.06),0,.6),(0,-.298,-.06),UPF,bev=0),txt('KHAAD',.19,.006,mat('sk_',(.02,.25,.06),0,.6),(0,0,.222),bev=0)])
sack=obj('sack',sack_()); sacks=[sack]+[inst(sack) for _ in range(6)]
leafm=mat('leafm',(.05,.42,.04),0,.35,(.03,.5,.03),.08,coat=.4)
def leaf(l,w): return prism([(0,0),(w*.55,l*.22),(w*.62,l*.5),(w*.35,l*.8),(0,l),(-w*.35,l*.8),(-w*.62,l*.5),(-w*.55,l*.22)],.012,leafm,.004)
plantl=obj('plantl',joined([tube([(0,0,0),(.02,0,.3),(-.01,0,.6),(.02,0,.85)],.022,leafm)]+[moved(leaf(.42,.22),MT((0,0,z))@MR(a,'Z')@MR(1.0,'X')) for z,a in((.30,.4),(.42,3.3),(.58,1.7),(.66,4.9),(.80,.9),(.84,3.9))]+[ball(.34,mat('soil',(.06,.03,.015),0,.9),(0,0,-.08),(1,1,.35),n=3)]))
pipem=mat('pipem',(.90,.48,.02),.35,.26,coat=.6); pipe=obj('pipe',joined([tube([(-1.1,0,3.2),(-1.1,0,1.9),(-1.05,0,1.5),(-.9,0,1.32),(-.5,0,1.28),(.6,0,1.28)],.13,pipem),cyl(.21,.10,steel,(-1.1,0,2.5),n=40),cyl(.21,.10,steel,(-.10,0,1.28),(0,math.pi/2,0),n=40),cyl(.21,.10,steel,(.55,0,1.28),(0,math.pi/2,0),n=40),ball(.19,dsteel,(.22,0,1.28)),cyl(.035,.34,dsteel,(.22,0,1.52),n=16)])); valve=obj('valve',joined([ring(.24,.032,redd),cyl(.05,.07,redd,n=24)]+[cyl(.018,.46,redd,(0,0,0),(math.pi/2,0,a),n=10) for a in(0,math.pi/3,2*math.pi/3)]))
coin=obj('coin',coin_(.42)); coins=[coin]+[inst(coin) for _ in range(35)]; rup=obj('rup',txt('₹',2.1,.34,redd,(0,0,0),UPF,bev=.04)); arwu=obj('arwu',moved(prism([(-.22,-.9),(.22,-.9),(.22,.15),(.60,.15),(0,.95),(-.60,.15),(-.22,.15)],.22,redd,.05),UP))
ships=[ship]+[inst(ship) for _ in range(6)]; darkh=mat('darkh',(.018,.022,.030),0,.6); dsh=ship.data.copy(); [dsh.materials.__setitem__(i,darkh) for i in range(len(dsh.materials))]; dships=[obj('ds',dsh)]; dships+=[inst(dships[0]) for _ in range(6)]
puls=obj('puls',ball(.030,mat('plsm',(0,0,0),0,.5,(1,.75,.2),9),n=2)); plsx=[puls]+[inst(puls) for _ in range(23)]
b1.data=bub(pipem,'PIPE',blk); b2_.data=bub(cred,'CYLINDER',white)
# the long way round: bright sea routes to India
rtm=mat('rtm',(0,0,0),0,.5,(1,.55,.08),5); RA=[[(-94,29),(-70,26),(-38,10),(-12,-12),(10,-34),(35,-35),(55,-12),(72,20)],[(6,3),(4,-10),(14,-34),(34,-35),(54,-10),(72,20)],[(116,-20),(100,-12),(86,2),(74,18)]]
def route(P):
    Q=[]
    for a,b in zip(P,P[1:]): A,B=sph(*a),sph(*b); w=A.angle(B); Q+=[((A*math.sin((1-i/8)*w)+B*math.sin(i/8*w))/math.sin(w)) for i in range(8)]
    return [q.normalized()*1.035 for q in Q+[sph(*P[-1])]]
RTS=[route(P) for P in RA]; rts=obj('rts',joined([tube(q,.010,rtm) for q in RTS]+[ball(.03,rtm,q[0],n=2) for q in RTS]+[ball(.035,rtm,RTS[0][-1],n=2)]))
def glr(z,rot,tilt,s,t,which=(0,1,2),x=0):
    q=gl(z,rot,tilt,s,nd=False,x=x); put(rts,(x,0,z),q,s); k=0
    for w in which:
        Q=RTS[w]
        for i in range(8): f=((t*.28+i/8)%1)*(len(Q)-1); j=int(f); put(plsx[k],Vector((x,0,z))+q@(Q[j].lerp(Q[min(j+1,len(Q)-1)],f-j)*s),s=s); k+=1
# ================= SHOTS =================
def sea(t,x=0): gr.location=OFF; put(wav,(((-t*.25)%.9778)-.5,0,0)); place(BK)
def sh(o,x,y,t,s=.8,rot=0): put(o,(x,y,.10*s+.035*math.sin(t*2+x)),(.02*math.sin(t*1.7+y),.018*math.sin(t*1.3),rot),s)
def s_port(u,d,t):
    sea(t); put(port,(0,1.1,-.1)); sh(ship,.1-.5*u,-.55,t,.80); k=ease((d-.15)/.5); put(sign,(0,-1.9,2.15+2.6*(1-k)),(hit(d-.62,.10,16,4),0,0),.86); [put(a,(x,.9,1.15)) for a,x in zip(alarms,(-3.4,1.1,3.3)) if math.sin(t*11+x)>-.2]; h=hit(d-.62,.04,60,7)
    move(u,(-1.9+h,-7.4,2.9),(-.7+h,-6.7,2.4),(0,0,1.75),(0,0,1.85),.07,0,la=38,f=5,z=1.06)
def s_portlow(u,d,t): sea(t); put(port,(0,1.1,-.1)); sh(ship,1.6*u-.4,-.55,t,.8); [put(a,(x,.9,1.15)) for a,x in zip(alarms,(-3.4,1.1,3.3)) if math.sin(t*11+x)>-.2]; move(u,(3.6,-4.6,.75),(2.4,-4.9,1.05),(.1,0,1.55),(0,0,1.65),-.08,0,la=34,f=4,z=1.35)
def s_auto(u,d,t): place(BK); k=ease(d/.55); autoat(-3.2*(1-k),0,0,-.55-.15*u,t,1.12,10*(1-k),1); move(u,(1.9,-5.0,.75),(1.1,-4.6,1.15),(0,0,1.15),(0,0,1.18),-.07,0,la=38,f=3.4,z=1.22)
def s_pumpa(u,d,t): place(BK); put(pump,(.50,.55,0),(0,0,-.25),1.02); autoat(-.62,-.45,0,-.95,t,.92,0,1); move(u,(-1.9,-4.9,1.9),(-.8,-4.7,1.5),(0,0,1.25),(.05,0,1.35),.06,0,la=38,f=3.4,z=1.22)
def s_link(u,d,t): place(BK); gl(2.25,RI-.25+.35*u,.18,1.05,g=True,t=t); autoat(.0,-1.35,.15,-.5,t,.62,0,1); move(u,(1.3,-5.3,1.4),(.3,-4.9,1.7),(0,0,1.7),(0,0,1.72),-.05,0,la=38,f=5,z=1.18)
def s_gulfz(u,d,t): place(BK); gl(1.7,RI+.16-.06*u,.10,1.9,g=True,t=t); move(u,(.2,-5.6,2.3),(.05,-4.3,2.45),(0,0,2.25),(0,0,2.42),.04,0,la=44,f=5)
def s_gate(u,d,t): sea(t); put(port,(0,2.1,-.1)); a=-1.25*(1-drop(d-.05,1,.45)) if d>.05 else -1.25; a=-1.25*max(0,drop(d-.05,1,.40)); put(barp,(-1.45,-2.2,0)); put(bararm,(-1.40,-2.5,1.10),(0,a,0),.86); h=hit(d-.45,.03,60,8); [put(al,(x,1.9,1.15)) for al,x in zip(alarms,(-3.4,1.1,3.3)) if math.sin(t*11+x)>-.2]; cam_((-1.5+.6*u+h,-6.6+.4*u,1.0+h),(0,0,1.55),.06*(1-u),36,4)
def s_go(u,d,t): sea(t); put(port,(-1.2,2.6,-.1)); [sh(o,-2.6+2.4*i+2.2*u,-.4-1.25*(i%2),t,.52,-.12) for i,o in enumerate(ships[:3])]; [put(f_,(-9,0,0)) for f_ in ()]; move(u,(1.9,-5.8,4.6),(.7,-5.5,3.9),(0,0,.9),(0,0,.95),-.10,0,la=36,f=6,z=1.3)
def s_rad(u,d,t): place(BK); q=Quaternion((1,0,0),1.05); M=MT((0,0,1.75))@q.to_matrix().to_4x4(); put(rad,(0,0,1.75),q); put(sweep,M@Vector((0,0,.06)),q@Quaternion((0,0,1),-t*3.4)); [put(b,M@Vector((x*(1-.35*u),y*(1-.35*u),.06)),q@Quaternion((0,0,1),math.atan2(-x,y)+math.pi),.95+.2*math.sin(t*12+i)) for i,(b,(x,y)) in enumerate(zip(blips,((.75,.80),(-.62,.95),(.15,1.15))))]; move(u,(-1.4,-4.9,1.3),(-.3,-4.3,1.9),(0,0,1.75),(0,0,1.78),.07,0,la=38,f=3.6,z=1.18)
def s_tri(u,d,t): place(BK); z=drop(d,2.2,.24); put(tri,(0,0,1.70+z),(0,hit(d-.24,.10,24,5),.30-.5*u),1.05); h=hit(d-.24,.03,60,8); cam_((1.2-.6*u+h,-5.4+.5*u,1.0+h),(0,0,1.72),-.06*(1-u),38,3)
def cubes(d,k0=.1):
    for i in range(100):
        r,c=i//10,i%10; x,z=(c-4.5)*.34,r*.34+.35
        if i<45: k=sm((d-k0-i*.011)/.22); put(cgs[i],(x,-.42*k,z),(0,0,0),.55+.50*k)
        else: put(cbs[i-45],(x,0,z))
def s_cube(u,d,t): place(BK); cubes(d); move(u,(1.9,-5.6,.95),(.7,-5.1,1.5),(0,0,1.9),(0,0,1.85),-.06,0,la=38,f=4,z=1.28)
def s_45(u,d,t): place(BK); z=drop(d,2.2,.24); put(p45,(0,-1.0,1.90+z),(0,0,.10-.15*u)); put(pq,(0,-1.0,1.35),(0,0,.1-.15*u),max(.001,bounce(d-.35,.3))); cubes(9); [o.location.__setattr__('y',o.location.y+2.0) for o in cbs+cgs]; h=hit(d-.24,.03,60,8); cam_((-1.1+.6*u+h,-6.1+.5*u,1.1+h),(0,0,1.85),.05*(1-u),38,2.8)
def s_ship(u,d,t): water(t); put(ship,(-1.3+1.6*u,0,.10+.04*math.sin(t*2)),(.025*math.sin(t*1.7),.02*math.sin(t*1.3),0),.80); put(foam,(-1.3+1.6*u,0,0),s=.80); move(u,(2.9,-5.6,1.7),(1.5,-5.0,1.35),(0,0,.95),(.1,0,1.0),-.05,0,la=36,f=5,z=1.62)
def cold(d,t,lv):
    put(tankc,(0,0,.1)); put(lq,(0,0,.25+1.25*lv),(0,0,t*.25))
    for o,(a,r,z,s) in zip(gbs,GP): k=sm((d-.1-.35*s*.6)/.9); R_=mix(r,.45*(r/2.3),k); aa=a+t*(1.2+.8*s); Z=mix(z+.5,1.0,k*k); (put(o,(R_*math.cos(aa),R_*math.sin(aa),Z+.3),s=max(.001,mix(s*1.5,.35*s,k))) if k<.985 else None)
def s_cold(u,d,t): place(BK); cold(d*.9,t,.10+.55*u); move(u,(1.7,-5.1,3.5),(1.0,-4.6,3.3),(0,0,1.35),(0,0,1.35),-.08,0,la=40,f=3.6,z=1.18)
def s_liq(u,d,t): place(BK); cold(9,t,.72+.1*u); put(deg,(0,-1.42,1.05),(-.05,0,0),max(.001,bounce(d-.15,.32))); move(u,(-1.5,-4.9,2.7),(-.5,-4.3,2.5),(0,0,1.45),(0,0,1.45),.07,0,la=38,f=3.2,z=1.18)
def s_pumpb(u,d,t): place(BK); put(pump,(0,0,0),(0,0,.35-.3*u),1.25); move(u,(-1.2,-4.9,.9),(-.3,-4.3,1.7),(0,0,1.55),(0,0,1.7),.06,0,la=38,f=3,z=1.16)
def s_flame(u,d,t): place(BK); put(stove,(0,0,0)); g=sm(d/.22); [put(f_,(x,.05,1.10),(0,0,t*2+x),(1,1,max(.001,g*(1+.12*math.sin(t*31+x))))) for f_,x in((fl,.45),(fl2,-.45))]; put(pot,(-.45,.05,1.20)); move(u,(1.7,-2.5,1.75),(1.15,-1.9,1.55),(.30,0,1.20),(.40,0,1.18),-.06,0,la=40,f=2.4,z=1.15)
fl2=inst(fl)
def s_khaad(u,d,t): place(BK); [put(o,(x,.35+y,z+drop(d-.07*i,1.8,.24)),(0,0,r)) for i,(o,(x,y,z,r)) in enumerate(zip(sacks,((-.55,0,.25,.05),(.52,.05,.25,-.06),(0,0,.66,.03))))]; g=ease((d-.35)/.6); put(plantl,(.78,-.75,.10),(0,0,t*.3),max(.001,1.15*g)); put(plant2,(-.85,-.85,.10),(0,0,1+t*.3),max(.001,.95*ease((d-.5)/.6))); move(u,(-1.5,-4.5,1.5),(-.6,-4.0,1.3),(0,0,.95),(.0,0,1.0),.06,0,la=38,f=3,z=1.3)
plant2=inst(plantl)
def s_q(u,d,t): place(BK); put(stove,(0,0,0)); g=1-sm((d-.35)/.6); [put(f_,(x,.05,1.10),(0,0,t*2+x),(1,1,max(.001,g*(1+.12*math.sin(t*31+x))))) for f_,x in((fl,.45),(fl2,-.45)) if g>.01]; put(pc,(-.05,1.05,0),(0,0,0)); move(u,(-1.3,-3.3,1.9),(-.6,-3.0,1.75),(0,0,1.35),(0,.2,1.42),.05,0,la=38,f=3,z=1.12)
def s_stop(u,d,t): place(BK); put(ps,(0,0,0),(0,0,.12-.2*u),1.0); move(u,(1.0,-3.1,1.25),(.35,-2.4,1.55),(0,0,1.45),(0,0,1.58),-.05,0,la=40,f=2.4,z=1.22)
def s_few(u,d,t):
    sea(t); P_=[(-2.1,1.9),(0,2.2),(2.2,1.9),(-1.2,.35),(1.25,.3),(-2.3,-1.0),(.35,-1.15)]
    for i,(x,y) in enumerate(P_):
        k=1-sm((d-.35-.10*i)/.3) if i not in(3,6) else 1
        if i in(3,6): sh(ships[i],x+.5*u,y,t,.46)
        elif k>.01: sh(dships[i] if d>.35+.10*i-.08 else ships[i],x+.5*u,y,t,.46*max(.02,k))
    move(u,(1.0,-6.3,5.6),(.2,-5.8,5.0),(0,0,.55),(0,0,.5),-.07,0,la=38,f=6,z=1.18)
def s_alone(u,d,t): water(t); put(ship,(-2.0+1.1*u,.0,.10+.05*math.sin(t*2)),(.03*math.sin(t*1.7),.03*math.sin(t*1.5),0),.95); put(foam,(-2.0+1.1*u,0,0),s=.95); move(u,(4.6,-3.1,1.0),(4.0,-3.5,1.3),(.3,0,1.25),(.5,0,1.25),.06,0,la=34,f=4,z=1.35)
def s_rt1(u,d,t): place(BK); glr(1.75,RI+.55-.35*u,.10,1.30,t); move(u,(-1.3,-5.7,1.5),(-.3,-5.2,1.9),(0,0,1.9),(0,0,1.9),.05,0,la=38,f=5,z=1.14)
def s_rt2(u,d,t): place(BK); glr(1.75,RI+1.9-1.0*ease(u),.05,1.30,t); move(u,(1.2,-5.6,2.2),(.4,-5.3,1.8),(0,0,1.9),(0,0,1.9),-.05,0,la=38,f=5,z=1.14)
def s_unl(u,d,t): sea(t); put(port,(0,1.1,-.1)); sh(ship,-.9+.9*ease(d/1.1),-.55,t,.80); move(u,(-3.3,-5.3,3.3),(-2.2,-5.6,2.6),(0,0,1.6),(0,0,1.6),.07,0,la=36,f=5,z=1.25)
def s_okp(u,d,t): place(BK); put(pump,(-.55,.35,0),(0,0,.25),1.05); put(gas,(.75,-.05,0),(0,0,-.2),1.15); put(tickb,(.05,-1.15,1.55),(0,0,.1*math.sin(t*2)),max(.001,.62*bounce(d-.35,.32))); move(u,(1.4,-5.0,1.2),(.5,-4.7,1.5),(0,0,1.4),(0,0,1.42),-.05,0,la=38,f=3.4,z=1.15)
def s_far(u,d,t): place(BK); glr(1.75,RI+1.35-.9*u,.02,1.35,t,(0,)); move(u,(-.9,-5.5,1.3),(-.2,-4.9,1.9),(0,0,1.9),(0,0,1.85),.06,0,la=38,f=5,z=1.14)
def s_coins(u,d,t):
    place(BK)
    for i,o in enumerate(coins):
        c=i%3; n=(2,5,9)[c]; j=i//3
        if j<n: put(o,((c-1)*1.0,.0,.06+.075*j*1.2+drop(d-.12*c-.05*j,2.2,.22)),(0,0,i*.7),1.05)
    move(u,(-1.6,-4.3,.8),(-.7,-4.0,1.3),(0,0,.95),(.05,0,.90),.06,0,la=38,f=3,z=1.38)
def s_price(u,d,t): place(BK); z=drop(d,2.6,.26); put(rup,(-.48,0,1.35+z),(0,hit(d-.26,.08,24,5),.25-.35*u),1.0); put(arwu,(.86,.1,1.75+.06*math.sin(t*5)),(0,0,.1),max(.001,.85*bounce(d-.4,.32))); h=hit(d-.26,.035,60,8); cam_((1.2-.7*u+h,-5.1+.5*u,.9+h),(.1,0,1.75),-.06*(1-u),38,3)
def s_pipe(u,d,t): place(BK); put(pipe,(-.05,0,0)); put(valve,(.17,0,1.70),(0,0,t*1.6)); put(gas,(.75,-.55,0),(0,0,-.2),.95*max(.01,bounce(d-.45,.32))); move(u,(1.3,-4.9,1.5),(.5,-4.5,1.6),(-.1,0,1.55),(-.05,0,1.5),-.05,0,la=38,f=3.2,z=1.15)
def s_askp(u,d,t): place(BK); put(pc,(0,.1,0),(0,0,.1)); put(pipe,(1.0,1.3,-.2),(0,0,.1),.9); put(gas,(-.74,.5,0),(0,0,.2),.95); move(u,(-.9,-3.4,1.3),(-.35,-3.0,1.5),(0,0,1.40),(0,0,1.50),.05,0,la=40,f=2.8,z=1.25)
exec(re.search(r"(?m)^def s_bub.*$",_sh).group(0)); exec(re.search(r"(?m)^def s_fol.*$",_sh).group(0)); exec(re.search(r"(?m)^def add.*\n.*\n.*$",_sh).group(0))
add(0,(0,s_port),(.36,s_auto),(.68,s_pumpa)); add(1,(0,s_link),(.52,s_gulfz)); add(2,(0,s_portlow),(.30,s_gate),(.62,s_go)); add(3,(0,s_rad),(.55,s_tri)); add(4,(0,s_ship),(.40,s_cube),(.72,s_45)); add(5,(0,s_cold),(.52,s_liq)); add(6,(0,s_pumpb),(.34,s_flame),(.68,s_khaad)); add(7,(0,s_q),(.58,s_stop)); add(8,(0,s_few),(.55,s_alone)); add(9,(0,s_rt1),(.40,s_rt2),(.72,s_unl)); add(10,(0,s_okp)); add(11,(0,s_far),(.38,s_coins),(.68,s_price)); add(12,(0,s_pipe),(.5,s_askp)); add(13,(0,s_bub)); add(14,(0,s_fol))
if __name__=='__main__': run()
