# TS 140 A : the loan desk. A house loan, an insurance shield chained to it, and the customer's own "NAHI".
import json
exec(open('k/kit.py').read())
TL=json.load(open('/home/user/traders_station/reel140/web/tl_A.json')); CS=[max(0,c['s']) for c in TL['captions']]+[TL['duration']]
L=lambda i,f=0: CS[i]+(CS[i+1]-CS[i])*f
UPF=(math.pi/2,0,0)
# --- desk
desk=obj('desk',joined([box((2.6,1.15,.07),wood,(0,0,.965),bev=.02,seg=4),box((2.44,.05,.72),woodd,(0,-.40,.58),bev=.01),box((.06,1.0,.92),woodd,(-1.20,0,.46),bev=.01),box((.06,1.0,.92),woodd,(1.20,0,.46),bev=.01),box((2.44,.02,.05),gold,(0,-.43,.30),bev=.005)]))
plate=obj('plate',joined([prism([(-.30,0),(.30,0),(.30,.10),(-.30,.10)],.03,blk,.006),txt('LOAN DESK',.072,.004,gold,(0,.05,.018),maxw=.5)])); 
lamp=obj('lamp',joined([cyl(.12,.03,gold,(0,0,.015),bev=.008),cyl(.012,.42,gold,(0,0,.22),n=18),cyl(.20,.15,mat('shade',(.02,.16,.09),.1,.25,(.05,.5,.25),.35,coat=.6),(0,0,.48),r2=.11,bev=.01),ball(.05,ledy,(0,0,.41),n=2)]))
# --- bank building
stone=mat('stone',(.42,.39,.34),0,.55); bumpnoise(stone,9,.25,.01,5); stoned=mat('stoned',(.20,.19,.17),0,.6)
def bank_():
    P=[box((5.2,3.2,.16),stoned,(0,0,.08)),box((4.9,3.0,.16),stone,(0,0,.24)),box((4.6,2.8,.16),stone,(0,0,.40)),box((3.9,2.0,2.7),stoned,(0,.25,1.85)),box((1.0,.06,1.7),mat('door',(.05,.03,.02),0,.3,coat=.5),(0,-.78,1.33)),box((.05,.08,1.7),gold,(0,-.80,1.33),bev=.01)]
    for i in range(6): x=-1.95+.78*i; P+=[cyl(.17,2.35,stone,(x,-1.12,1.72),r2=.145,bev=.01,n=40),box((.44,.44,.10),stone,(x,-1.12,.53)),box((.44,.44,.12),stone,(x,-1.12,2.94))]
    P+=[box((4.7,2.9,.38),stone,(0,0,3.19),bev=.03),txt('BANK',.34,.02,gold,(0,-1.47,3.19),UPF),moved(prism([(-2.5,0),(2.5,0),(0,1.05)],2.9,stone,.03),MT((0,0,3.38))@UP),cyl(.30,.08,gold,(0,-1.47,3.78),(math.pi/2,0,0),bev=.02),txt('₹',.40,.01,stamp,(0,-1.52,3.78),UPF)]
    return joined(P)
bank=obj('bank',bank_())
# --- little house on the desk (the loan)
def house_():
    w=mat('hw',(.78,.70,.56),0,.55); rf=mat('hr2',(.50,.055,.02),0,.5,coat=.2); gl=mat('hg',(0,0,0),0,.2,(1,.62,.25),2.4); P=[box((.50,.40,.30),w,(0,0,.15),bev=.01),moved(prism([(-.33,0),(.33,0),(0,.25)],.50,rf,.012),MT((0,0,.29))@UP),box((.10,.02,.19),woodd,(0,-.205,.095),bev=.004),box((.09,.10,.20),stoned,(.15,.05,.46),bev=.006),box((.62,.52,.02),mat('gr',(.05,.17,.04),0,.8),(0,0,.0),bev=.005)]
    for x in(-.155,.155): P+=[box((.11,.02,.11),gl,(x,-.203,.17),bev=.004),box((.13,.015,.13),white,(x,-.201,.17),bev=.004)]
    return joined(P)
home=obj('home',house_())
# --- file with pages, insurance page, shield, chain
def sheet_(w,h,head,hm,rows,extra=()):
    P=[prism(rr2(w,h,.02),.006,paper,.001),moved(prism(rr2(w*.92,h*.15,.015),.004,hm,.001),MT((0,h*.38,.005))),txt(head,h*.095,.002,white,(0,h*.38,.009),bev=0,maxw=w*.82)]
    for i in range(rows): P.append(box((w*(.78 if i%3 else .60),.010,.003),gline,(-w*(.03 if i%3 else .12),h*(.22-.085*i),.005),bev=0))
    return joined(P+list(extra))
folder=obj('folder',joined([moved(prism(rr2(.74,1.0,.03),.02,mat('fold',(.03,.10,.34),0,.45,coat=.3),.004),MT((0,0,0)))]))
loanp=obj('loanp',sheet_(.66,.92,'HOME LOAN',blue,7)); insp=obj('insp',sheet_(.66,.92,'INSURANCE',redd,7,[txt('₹1,20,000',.085,.002,redd,(0,-.34,.005),bev=0)]))
SHP=[(0,1.05)]+[(.86*math.sin(math.pi*.5*i/6),1.05-.24*i/6) for i in range(1,7)]+[(.86,.10)]+[(.86*math.cos(a),.10-1.15*math.sin(a)**1.15) for a in [math.pi/2*j/12 for j in range(1,12)]]+[(0,-1.08)]
SHP=SHP+[(-x,y) for x,y in SHP[::-1] if x>0.001]
bluem=mat('bluem',(.012,.09,.46),.75,.24,(.01,.1,.7),.05,coat=.6)
shield=obj('shield',joined([moved(prism(SHP,.22,steel,.06),UP),moved(prism([(x*.86,y*.86) for x,y in SHP],.05,bluem,.02),MT((0,-.12,0))@UP),txt('BIMA',.46,.022,white,(0,-.16,.10),UPF,maxw=1.2)])); shields=[]
for c,n,m in(('A','A',bluem),('B','B',mat('am',(.55,.26,.01),.75,.24,coat=.6)),('C','C',mat('gm',(.012,.30,.08),.75,.24,coat=.6))): shields.append(obj('sh'+n,joined([moved(prism(SHP,.22,steel,.06),UP),moved(prism([(x*.86,y*.86) for x,y in SHP],.05,m,.02),MT((0,-.12,0))@UP),txt('COMPANY',.20,.014,white,(0,-.155,.42),UPF,maxw=1.15),txt(c,.72,.022,white,(0,-.16,-.10),UPF)])))
lk=ring(.105,.030,steel,s=(1,1.55,1)); links=[obj('lk',lk)]; links+=[inst(links[0]) for _ in range(12)]
# --- stamps, form, pen
def stampm(t,m): return joined([cyl(.055,.20,woodd,(0,0,.30),bev=.02),ball(.085,woodd,(0,0,.43)),box((.50,.24,.14),woodd,(0,0,.14),bev=.02),box((.50,.24,.05),m,(0,0,.045),bev=.01)])
stp=obj('stp',stampm('X',redd)); inkno=obj('inkno',joined([moved(prism(rr2(.50,.22,.03),.003,redd,.0005),MT((0,0,0))),moved(prism(rr2(.47,.19,.025),.004,paper,.0005),MT((0,0,.0006))),txt('NAHI',.15,.002,redd,(0,0,.003),bev=0)]))
def formq():
    P=[prism(rr2(1.3,1.0,.03),.010,paper,.002),moved(prism(rr2(1.22,.24,.02),.004,blue,.001),MT((0,.34,.007))),txt('INSURANCE LENA HAI?',.10,.002,white,(0,.34,.010),bev=0,maxw=1.1)]
    for y,t,c in((.04,'HAAN',ink_),(-.27,'NAHI',ink_)): P+=[prism(rr2(.20,.20,.02),.008,ink_,.002),]; P[-1].transform(MT((-.42,y,.004))); q=prism(rr2(.165,.165,.015),.010,paper,.001); q.transform(MT((-.42,y,.005))); P.append(q); P.append(txt(t,.19,.003,c,(.10,y,.007),bev=0))
    return joined(P)
form=obj('form',formq()); tickm=obj('tickm',moved(prism([(-.10,.0),(-.065,.035),(-.02,-.02),(.085,.115),(.12,.08),(-.02,-.085)],.016,green,.003),MT((0,0,0))))
pen=obj('pen',joined([cyl(.020,.56,blk,(0,0,.36),n=32,bev=.006),cyl(.021,.07,gold,(0,0,.30),n=32,bev=.003),cyl(.003,.09,gold,(0,0,.045),r2=.019,n=24,bev=0),box((.008,.012,.20),gold,(.024,0,.52),bev=.002)]))
# --- money blocks: loan, insurance, interest
def block(w,h,m,t,s): return joined([box((w,w*.7,h),m,(0,0,h/2),bev=.05,seg=5),txt(t,s,.016,white,(0,-w*.35-.008,h/2),UPF,maxw=w*.84)])
bl1=obj('bl1',block(1.8,.95,blue,'LOAN',.44)); bl2=obj('bl2',block(1.8,.50,yel,'INSURANCE',.30)); bl3=obj('bl3',block(1.8,1.0,redd,'BYAAJ',.44))
# --- numbers, book, calendar, letter, phone, coins
num=[obj('num',joined([txt(str(i),1.7,.20,gold,(0,0,0),UPF,bev=.05)])) for i in(1,2,3)]
book=obj('book',joined([box((1.05,1.45,.26),paper,(0,0,0),bev=.01),box((1.12,1.52,.035),redd,(0,0,.145),bev=.012),box((1.12,1.52,.035),redd,(0,0,-.145),bev=.012),box((.04,1.52,.30),redd,(-.55,0,0),bev=.015),txt('RBI',.38,.012,gold,(0,.24,.166)),txt('KE NIYAM',.17,.010,gold,(0,-.12,.166),maxw=.9),box((.86,.014,.008),gold,(0,.02,.165),bev=0),box((.86,.014,.008),gold,(0,-.26,.165),bev=0)]))
cal=Flap('0123456789',True); cal.cells(2); calb=obj('calb',joined([box((1.62,.18,1.62),dsteel,(0,0,.14),bev=.06,seg=5),box((1.50,.05,.32),redd,(0,-.08,.72),bev=.02),txt('DIN',.22,.012,white,(0,-.112,.72),UPF),box((1.46,.05,1.06),blk,(0,-.07,0),bev=.02)]))
env=obj('env',joined([prism(rr2(.92,.60,.02),.02,mat('env',(.66,.50,.30),0,.6),.004),moved(prism([(-.45,.29),(.45,.29),(0,-.06)],.008,mat('env2',(.52,.38,.21),0,.6),.002),MT((0,0,.012))),cyl(.055,.02,redd,(0,-.04,.022),bev=.006),txt('SHIKAYAT',.085,.002,ink_,(0,-.20,.011),bev=0,maxw=.7)]))
slot=obj('slot',joined([box((1.25,.95,1.55),redd,(0,0,.78),bev=.10,seg=6),box((.98,.03,.09),blk,(0,-.475,1.18),bev=.01),box((1.06,.05,.03),dsteel,(0,-.49,1.25),bev=.008),txt('BANK KO',.20,.012,white,(0,-.487,.86),UPF,maxw=.95),txt('LIKHIT MEIN',.15,.010,white,(0,-.487,.62),UPF,maxw=.95)]))
ph=obj('ph',joined([moved(prism(rr2(1.66,3.3,.24),.16,dsteel,.05),UP),moved(prism(rr2(1.54,3.18,.19),.02,mat('scr',(.55,.60,.66),0,.16,(.72,.82,1),.55,coat=1),.006),MT((0,-.082,0))@UP),moved(prism(rr2(1.42,.44,.06),.02,blue,.006),MT((0,-.095,1.16))@UP),txt('RBI PORTAL',.20,.008,white,(0,-.112,1.16),UPF,maxw=1.2)]+[moved(prism(rr2(1.30,.26,.05),.015,paper,.004),MT((0,-.094,.62-.36*i))@UP) for i in range(3)]+[txt(t,.11,.004,ink_,(0,-.106,.62-.36*i),UPF,bev=0,maxw=1.1) for i,t in enumerate(('BANK KA NAAM','KYA HUA','SABOOT'))]))
pbtn=obj('pbtn',joined([moved(prism(rr2(1.25,.36,.12),.08,green,.02),UP),txt('SHIKAYAT KARO',.14,.008,white,(0,-.045,0),UPF,maxw=1.05)]))
nt=obj('nt',note_('₹500',(.28,.33,.26))); nts=[nt]+[inst(nt) for _ in range(23)]; RN=random.Random(4); NP=[(RN.uniform(-1.3,1.3),RN.uniform(-.5,.9),RN.uniform(0,1),RN.uniform(0,6.3),RN.uniform(-2,2)) for _ in range(24)]
bigx=obj('bigx',joined([box((2.6,.26,.42),redd,rot=(0,a,0),bev=.07,seg=4) for a in(math.pi/4,-math.pi/4)])); tickb=obj('tickb',moved(prism([(-.9,.05),(-.58,.36),(-.18,-.08),(.72,.95),(1.04,.64),(-.18,-.72)],.26,green,.06),UP))
bub=lambda m,t,tm: joined([moved(joined([prism(rr2(1.7,1.0,.30),.20,m,.05),prism([(-.25,-.40),(.18,-.40),(-.42,-.82)],.20,m,.03)]),UP),txt(t,.34,.02,tm,(0,-.11,.02),UPF,maxw=1.36)])
b1=obj('b1',bub(redd,'HAAN',white)); b2_=obj('b2',bub(green,'NAHI',white)); bq=obj('bq',bub(redd,'BIMA LO!',white)); fbtn=obj('fb',joined([moved(prism(rr2(2.5,.86,.30),.24,blue,.06),UP),txt('FOLLOW',.44,.02,white,(0,-.13,0),UPF,maxw=2.0)])); fbase=obj('fbs',moved(prism(rr2(2.8,1.14,.38),.20,dsteel,.06),UP))
# --- people
off=person('fold','fold',(.030,.045,.09)); offp=person('rest','point',(.030,.045,.09)); offg=person('rest','give',(.030,.045,.09))
cus=person('rest','rest',(.40,.13,.05)); cusc=person('chin','rest',(.40,.13,.05)); cuss=person('stop','rest',(.40,.13,.05)); cush=person('head','head',(.40,.13,.05)); cusf=person('fold','fold',(.40,.13,.05)); cusu=person('up','up',(.40,.13,.05)); cusw=person('rest','give',(.40,.13,.05)); cusp=person('rest','phone',(.40,.13,.05))
BK=bokeh(44); BK2=bokeh(30,9,y=(-20,-9)); DZ=1.0
def office(t,lampon=True,h=True,n=True):
    put(desk,(0,0,0)); place(BK); place(BK2)
    if n: put(plate,(-.45,-.36,DZ+.0),UPF)
    if lampon: put(lamp,(.98,.22,DZ))
    if h: put(home,(-.80,.08,DZ+.01),(0,0,.25))
def chain(a,b,sag,t,brk=0,n=9):
    a,b=Vector(a),Vector(b); d=(b-a); q0=d.to_track_quat('Y','Z')
    for i in range(n):
        u=(i+.5)/n; p=a.lerp(b,u); p.z-=sag*math.sin(u*math.pi); tw_=Quaternion((0,1,0),math.pi/2*(i%2)+.2*math.sin(t*3+i))
        if brk>0: s=-1 if u<.5 else 1; p+=Vector((s*1.7*brk*(1.2-abs(u-.5)),-1.5*brk*(i%3-.4),1.6*brk*(1-abs(u-.5))-4.9*brk*brk)); tw_=Quaternion((.3,1,.5*s),brk*9+i)
        put(links[i],p,q0@tw_)
from mathutils import Quaternion
bno=obj('bno',bub(redd,'NAHI!',white))
# ================= SHOTS =================
def s_no(u,d,t): office(t,h=False); put(off,(.1,.85,0),(0,0,.16*math.sin(t*7)*math.exp(-1.2*d))); put(loanp,(-.05,-.15,DZ+.012),(0,0,.05),.6); put(insp,(.28,-.12,DZ+.018),(0,0,-.15),.6); put(bno,(-.52,.55,2.18+.02*math.sin(t*3)),(0,-.04,.12),.42*max(.01,bounce(d-.15,.3))); move(u,(1.0,-2.3,1.45),(.5,-2.0,1.55),(0,.3,1.60),(0,.3,1.66),-.06,0,la=40,f=2.4,z=1.3)
def s_bank(u,d,t): put(bank,(0,2,0)); put(cus,(.15,-2.0,0),(0,0,math.pi)); place(BK); move(u,(-2.3,-7.6,.7),(-.8,-6.0,1.0),(0,1.2,2.2),(0,1.0,2.0),.05,0,la=30,f=4,z=1.08)
def s_ask(u,d,t): office(t); put(off,(0,.85,0),(0,0,.05*math.sin(t*3))); put(cusw,(.15,-1.15,0),(0,0,math.pi-.1)); k=sm((u-.1)/.5); put(loanp,V3((.05,-.75,1.25),(.22,-.05,DZ+.012),k),(.7*(1-k),0,.12),.62); move(u,(1.7,-3.0,2.1),(1.15,-2.5,1.9),(0,0,1.25),(0,.1,1.25),-.05,0,la=40,f=2.8,z=1.2)
def s_bima(u,d,t): office(t,h=False); put(offp,(.30,.85,0),(0,0,.04*math.sin(t*6))); z=drop(d,2.0,.26); q=max(0,d-.26); put(shield,(-.10,-.10,DZ+.46+z),(0,hit(q,.16,26,5),0),.40); move(u,(-.95,-2.1,1.25),(-.5,-1.7,1.35),(.02,.15,1.50),(.02,.15,1.52),.07,0,la=42,f=2.2,z=1.22)
def s_shock(u,d,t): office(t); put(cush,(0,-1.0,0),(.03*math.sin(t*7),0,.08)); put(shield,(.35,-.05,DZ+.44),(0,0,.4),.38); move(u,(.8,-2.5,1.85),(.5,-2.1,1.75),(0,-1,1.58),(0,-1,1.60),.09,.03,la=42,f=2,z=1.25)
def s_book(u,d,t): place(BK); put(desk,(0,0,0)); z=drop(d,1.6,.28); q=max(0,d-.28); put(book,(0,.05,DZ+.15+z),(hit(q,.06,30,7),0,.18),.72); [put(nts[i],(NP[i][0]*.7,-.1+NP[i][1]*.4,DZ+.02+.25*hit(q,1,9,4)*NP[i][2]),(0,0,NP[i][3]),.001) for i in range(2)]; h=hit(d-.28,.02,70,9); cam_((.75-.25*u+h,-1.75+.25*u,2.25+h),(0,.02,1.10),-.10+.08*u,42,2.4)
def s_xbank(u,d,t): office(t,h=False,n=False); put(off,(-.05,.85,0),(0,0,0)); put(shield,(0,-.10,DZ+.46),(0,0,.06*math.sin(t*2)),.40); z=drop(d,3,.20); put(bigx,(0,-.42,DZ+.50+z*.4),(0,hit(d-.2,.12),0),.42 if d>.02 else .001); h=hit(d-.20,.05,60,7); cam_((-.9+.3*u+h,-2.3+.3*u,1.20+h),(0,0,1.55),.08*(1-u),42,2.4,2.2)
def s_file(u,d,t): office(t,h=False); put(folder,(0,-.02,DZ+.012),(0,0,.05)); put(loanp,(0,-.02,DZ+.030),(0,0,.05)); move(u,(.55,-1.25,2.15),(.15,-.95,2.05),(0,0,DZ),(0,.02,DZ),.10,.02,la=42,f=2.4,z=1.1)
def s_slip(u,d,t): office(t,h=False,n=False); put(folder,(0,-.02,DZ+.012),(0,0,.05)); k=ease((u-.05)/.55); put(insp,(1.5*(1-k)+.10,-.02+.35*(1-k),DZ+.040+.35*(1-k)),(0,-.4*(1-k),-.5*(1-k)-.06)); put(loanp,(0,-.02,DZ+.030),(0,0,.05)); put(offg,(.55,.95,0),(0,0,.0)); move(u,(-1.0,-1.35,1.75),(-.65,-1.15,1.80),(.1,.02,DZ+.10),(.08,0,DZ+.04),-.08,0,la=42,f=2.2,z=1.15)
def s_look(u,d,t): office(t); put(cusc,(.1,-1.05,0),(0,0,math.pi+.1)); put(loanp,(-.05,-.15,DZ+.012),(0,0,.05),.6); put(insp,(.28,-.12,DZ+.018),(0,0,-.15),.6); move(u,(-1.25,1.25,1.85),(-.85,1.05,1.75),(.1,-.7,1.42),(.1,-.75,1.45),.05,-.02,la=40,f=2.2,z=1.2)
def s_stack(u,d,t): place(BK); put(bl1,(0,0,0)); z=drop(d-.15,3,.28); put(bl2,(0,0,.95+z),(0,0,hit(d-.43,.05,25,6))); h=hit(d-.43,.02,60,8); cam_((-2.3+.5*u+h,-5.4+.6*u,1.1+h),(0,0,1.15),.06*(1-u),38,4)
def s_grow(u,d,t): place(BK); put(bl1,(0,0,0)); put(bl2,(0,0,.95)); g=sm((d-.1)/1.5); put(bl3,(0,0,1.45),s=(1,1,max(.001,g*1.55))); move(u,(1.9,-4.5,.6),(1.3,-5.3,1.9),(0,0,1.2),(0,0,1.65),-.07,0,la=38,f=4,z=1.08)
def s_head(u,d,t): place(BK); put(bl1,(.9,1.6,0)); put(bl2,(.9,1.6,.95)); put(bl3,(.9,1.6,1.45),s=(1,1,1.55)); put(cush,(-.35,-.4,0),(.03*math.sin(t*6),0,.1)); move(u,(-1.1,-3.6,1.1),(-.7,-3.1,1.3),(.15,0,1.75),(.15,0,1.85),.06,.0,la=38,f=2.4,z=1.15)
def s_num(n,frm,to,ra):
    def f(u,d,t):
        place(BK); z=drop(d,2.2,.24); q=max(0,d-.24); put(num[n],(0,0,1.45+z),(0,hit(q,.14,26,6),.10+.25*u)); h=hit(d-.24,.03,60,8); cam_((mix(frm[0],to[0],sm(u))+h,mix(frm[1],to[1],sm(u)),mix(frm[2],to[2],sm(u))+h),(0,0,1.5),ra*(1-u),56,3.2)
    return f
def s_three(u,d,t): place(BK); [put(num[i],(-1.15+1.15*i,.0,1.45+drop(d-.12*i,2.6,.24)),(0,hit(d-.12*i-.24,.12,26,6),.12*(1-i)),.72) for i in range(3)]; move(u,(-1.3,-5.6,1.1),(.3,-5.0,1.5),(0,0,1.45),(0,0,1.55),.06,0,la=36,f=4,z=1.18)
def s_chain(u,d,t): office(t,h=False,n=False); put(home,(-.62,-.05,DZ+.01),(0,0,.15),1.05); put(shield,(.62,-.05,DZ+.40),(0,0,-.10),.36); chain((-.34,-.12,DZ+.22),(.36,-.14,DZ+.36),.10,t); move(u,(.25,-1.9,1.35),(-.05,-1.55,1.42),(0,-.05,1.28),(0,-.05,1.30),-.05,.02,la=42,f=2.6,z=1.75)
def s_snap(u,d,t): office(t,h=False,n=False); k=max(0,d-.16); sl=ease(k/.5); put(home,(-.62-.10*sl,-.05,DZ+.01),(0,0,.15),1.05); put(shield,(.62+.8*sl,-.05,DZ+.40),(0,.9*sl,-.10),.36); chain((-.34,-.12,DZ+.22),(.36,-.14,DZ+.36),.02,t,brk=k*.9); h=hit(d-.16,.03,60,7); cam_((-1.1+.3*u+h,-2.35,1.62+h),(-.05,-.05,1.28),.07*(1-u),30,2.6)
def s_hand(u,d,t): office(t); put(cuss,(.0,-.95,0),(0,0,.10)); put(off,(.35,.85,0)); move(u,(1.25,-2.7,1.45),(.75,-2.45,1.55),(.0,-1.1,1.45),(.0,-1.1,1.48),-.06,0,la=42,f=2,focus=1.8,z=1.3)
def s_shop(u,d,t):
    place(BK)
    for i,o in enumerate(shields): p=sm((d-.15*i)/.35); put(o,(-1.25+1.25*i,.1*abs(i-1),1.15+.9*(1-p)*0),(0,0,(1-p)*3.1+.05*math.sin(t*2+i)),max(.001,.62*p))
    put(cus,(0,-2.1,0),(0,0,math.pi)); move(u,(-1.5,-5.2,2.3),(1.0,-5.4,2.0),(0,-.2,1.25),(0,-.2,1.25),.05,-.03,la=38,f=3.6,z=1.1)
def s_pick(u,d,t): place(BK); [put(o,(-1.35+1.35*i,.35 if i!=1 else -.35*sm(d/.5),1.2+(.16*sm(d/.5) if i==1 else 0)),(0,0,0),.62 if i!=1 else .62+.14*sm(d/.5)) for i,o in enumerate(shields)]; move(u,(.9,-4.2,1.0),(.3,-3.6,1.25),(0,0,1.3),(0,0,1.38),-.06,0,la=38,f=2.4,z=1.2)
def s_form(u,d,t): office(t,h=False,n=False); put(form,(0,-.05,DZ+.012),(0,0,.04)); move(u,(.35,-1.15,2.15),(.0,-.85,2.05),(0,-.02,DZ),(0,-.05,DZ),-.08,.0,la=42,f=4,z=1.75)
def s_tick(u,d,t):
    office(t,h=False,n=False); put(form,(0,-.05,DZ+.012),(0,0,0)); k=sm(d/.35); w=sm((d-.35)/.3); tip=V3(V3((.5,-.5,1.5),(-.50,-.32,DZ+.03),k),(-.33,-.22,DZ+.03),w); up_=sm((d-.9)/.4); tip=(tip[0]+.3*up_,tip[1]-.1*up_,tip[2]+.35*up_); put(pen,tip,(-.35,.55,0),.95); put(tickm,(-.42,-.32,DZ+.035),s=max(.001,1.25*bounce(d-.55,.25))); move(u,(-.95,-1.10,1.55),(-.70,-1.0,1.50),(-.20,-.25,DZ),(-.12,-.25,DZ),.06,0,la=46,f=2.2,z=1.15)
def s_refuse(u,d,t): office(t,h=False); put(form,(0,-.25,DZ+.012),(0,0,0),.6); put(tickm,(-.252,-.412,DZ+.024),s=.75); put(cusf,(0,-1.25,0),(0,0,math.pi)); put(offg,(.0,.90,0)); put(shield,(.0,.28,DZ+.42),(0,0,0),.30); move(u,(-1.9,-2.4,2.3),(-1.4,-2.5,1.9),(0,-.3,1.25),(0,-.3,1.3),.05,0,la=40,f=3,z=1.15)
def s_rain(u,d,t):
    place(BK); put(cusu,(0,0,0),(0,0,.1*math.sin(t*5)),1)
    for i,(x,y,p,r,s_) in enumerate(NP): z=3.6-((d*.95+p*3.4)%3.6); put(nts[i],(x*1.15+.08*math.sin(t*2+r),y-.2,z),(.9*math.sin(t*2.1+r),.8*math.cos(t*1.7+r),r+s_*t),.26)
    move(u,(-1.1,-4.3,.75),(-.5,-3.7,1.0),(0,0,1.45),(0,0,1.6),.07,0,la=38,f=2.6,z=1.1)
def s_back(u,d,t):
    office(t,h=False,n=False); put(offg,(0,.72,0)); 
    for i in range(8): k=sm((d-.07*i)/.35); put(nts[i],V3((-.1,.42,1.25),(-.20+.4*(i%2),-.20-.02*i,DZ+.012+.012*i),k),(.5*(1-k),0,.1*(i-4)),.34)
    move(u,(.85,-1.5,1.75),(.55,-1.25,1.65),(0,0,1.10),(0,-.05,1.08),-.06,0,la=42,f=2.2,z=1.2)
def s_write(u,d,t): office(t,h=False,n=False); put(loanp,(0,-.05,DZ+.012),(0,0,.0),.95); x=-.22+.44*((d*1.1)%1); put(pen,(x,-.02-.08*int(d*1.1),DZ+.02+.006*math.sin(t*30)),(-.4,.5,0),.95); move(u,(.7,-1.15,1.75),(.35,-1.05,1.7),(0,-.05,DZ),(0,-.05,DZ),-.07,0,la=42,f=2.2,z=1.1)
def s_post(u,d,t): place(BK); put(slot,(0,0,0)); k=ease((u-.10)/.55); put(env,V3((.35,-2.1,1.55),(0,-.30,1.18),k),(1.45+.1*(1-k),0,.5*(1-k)),.85); move(u,(-1.35,-3.3,1.75),(-.75,-2.7,1.55),(0,-.5,1.10),(0,-.5,1.10),.06,0,la=40,f=2.6,z=1.25)
def s_cal(u,d,t): place(BK); k=sm((u-.02)/.8); put(calb,(0,0,1.5),(0,0,.12)); cal.show(MT((0,0,1.5))@Matrix.Rotation(.12,4,'Z')@MT((0,-.12,0))@UP,'01','30',k,stag=.08,mid=6); move(u,(1.4,-4.0,1.2),(.6,-3.4,1.55),(0,0,1.62),(0,0,1.62),-.05,0,la=40,f=3,z=1.15)
def s_port(u,d,t): place(BK); k=ease(d/.45); put(ph,(0,0,1.85-.9*(1-k)),(-.10,0,.5-.66*k)); Mx=Matrix.Translation(ph.location)@ph.rotation_quaternion.to_matrix().to_4x4(); p=sm((d-1.0)/.08)-sm((d-1.15)/.2); put(pbtn,Mx@Vector((0,-.14+.05*p,-.72)),ph.rotation_quaternion); move(u,(-1.3,-4.9,1.4),(-.3,-4.3,1.75),(0,0,1.85),(0,0,1.85),.06,0,la=38,f=3,z=1.10)
def s_bal(u,d,t): office(t); put(shield,(.25,-.08,DZ+.46),(0,0,.25*math.sin(t*1.2)),.42); put(tickb,(.25,-.45,DZ+.30),(0,0,0),max(.001,.20*bounce(d-.35,.3))); move(u,(-1.0,-1.9,1.25),(-.5,-1.6,1.40),(-.05,0,1.36),(.08,0,1.40),.06,0,la=42,f=2.2,z=1.55)
def s_walk(u,d,t): put(bank,(0,4.0,0)); place(BK); put(cus,(0,-.3-1.0*u,.03*abs(math.sin(t*7))),(0,0,.04*math.sin(t*7))); put(home,(-.27,-.52-1.0*u,1.05),(0,0,.1),.5); move(u,(.9,-4.4,.9),(.5,-4.5,1.1),(0,-.3,1.5),(0,-1.0,1.6),-.05,0,la=36,f=2.6,z=1.15)
def s_hua(u,d,t): office(t); put(cusp,(.05,-1.15,0),(0,0,.10)); put(bq,(-.55,.25,2.35+.03*math.sin(t*3)),(0,-.04,.15),.42*max(.01,bounce(d-.1,.3))); move(u,(.9,-3.4,1.5),(.35,-3.0,1.65),(0,-.9,1.68),(0,-.9,1.70),-.05,0,la=40,f=3,z=1.15)
def s_bub(u,d,t): place(BK); k=bounce(d-.02,.3); k2=bounce(d-.22,.3); put(b1,(-.62,0,2.35+.03*math.sin(t*3)),(0,-.05,.18),max(.001,k)); put(b2_,(.55,-.35,1.25+.03*math.sin(t*3+1)),(0,.05,-.16),max(.001,k2)); move(u,(.9,-5.2,1.5),(.1,-4.7,1.75),(0,0,1.8),(0,0,1.8),-.05,0,la=40,f=4,z=1.4)
def s_fol(u,d,t): place(BK); p=sm((d-.35)/.08)-sm((d-.5)/.2); put(fbase,(0,.12,1.75)); put(fbtn,(0,-.02+.11*p,1.75)); put(home,(0,-.10,2.34+.05*abs(math.sin(t*6))),(0,0,.5*math.sin(t*2)),1.1); h=hit(d-.43,.015,60,8); move(u,(-1.3,-4.9,1.2),(-.2,-4.3,1.6),(0,0,2.0),(0,0,2.0),.06+h,h,la=40,f=3.4,z=1.35)
def add(i,*fr):
    a=[x[0] for x in fr]+[1]
    for (f0,fn),f1 in zip(fr,a[1:]): shot(L(i,f0),L(i,f1),fn)
add(0,(0,s_bima),(.42,s_shock),(.72,s_bank))
add(1,(0,s_ask),(.40,s_book),(.72,s_xbank))
add(2,(0,s_file),(.34,s_slip),(.72,s_look))
add(3,(0,s_stack),(.42,s_grow),(.74,s_head))
add(4,(0,s_three))
add(5,(0,s_num(0,(-1.2,-4.4,1.2),(-.4,-3.8,1.4),.06)),(.24,s_chain),(.56,s_snap))
add(6,(0,s_hand),(.38,s_shop),(.70,s_pick))
add(7,(0,s_num(1,(1.2,-4.4,1.7),(.4,-3.8,1.5),-.06)),(.24,s_form),(.48,s_tick),(.78,s_refuse))
add(8,(0,s_num(2,(-1.0,-4.2,2.0),(-.3,-3.8,1.6),.06)),(.22,s_back),(.56,s_rain))
add(9,(0,s_no),(.34,s_write),(.64,s_post))
add(10,(0,s_cal),(.48,s_port))
add(11,(0,s_bal),(.50,s_walk))
add(12,(0,s_hua)); add(13,(0,s_bub)); add(14,(0,s_fol))
if __name__=='__main__': run()
