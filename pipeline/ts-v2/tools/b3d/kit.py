"""k/kit.py : shot engine + premium model kit for the A (3D) reels. A topic file execs this, builds its models, lists SHOTS, calls run().
env: BGC=black|navy, RW width, RS samples, RE=1 re-render"""
import os
_s=open('v2/lib.py').read()
if os.environ.get('BGC','black')=='black': _s=_s.replace('NAVY=(.0020,.0085,.0185)','NAVY=(.0030,.0042,.0046)')
exec(_s)
import bmesh
FPS=30; RW=int(os.environ.get('RW','648')); sc.render.resolution_x=RW; sc.render.resolution_y=RW*16//9
cy=sc.cycles; cy.samples=int(os.environ.get('RS','4')); cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.denoising_prefilter='FAST'; cy.denoising_quality='FAST'; cy.use_adaptive_sampling=False; cy.transparent_max_bounces=16; cy.max_bounces=4; cy.diffuse_bounces=1; cy.glossy_bounces=3; cy.transmission_bounces=3; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=4
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.45; sc.render.use_persistent_data=True; sc.render.fps=FPS; sc.frame_end=9999
for l in(key,rim,kick,fill): l.visible_camera=False
OFF=Vector((0,0,-90)); MOV=[C]
Qz=lambda *e:Euler(e).to_quaternion()
def reg(o):
    o.rotation_mode='QUATERNION'; o.location=OFF; MOV.append(o); return o
def inst(o): return reg(link(o.name+'i',o.data))     # cheap copy, same mesh
def put(o,loc,rot=(0,0,0),s=1):
    o.location=loc; o.rotation_quaternion=rot if hasattr(rot,'w') else Qz(*rot); o.scale=(s,s,s) if not hasattr(s,'__len__') else s
def obj(n,me): return reg(link(n,me))
def smooth(me,ang=.7):
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=ang); return me
def box(dim,m,loc=(0,0,0),rot=(0,0,0),bev=.02,seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=dim; bpy.context.view_layer.update(); me=o.data; me.transform(Matrix.Diagonal((*dim,1))); o.scale=(1,1,1)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=min(bev,min(dim)*.45); b.segments=seg
    bpy.context.view_layer.update(); k=tomesh(o,o.matrix_world); k.materials.clear(); k.materials.append(m); return smooth(k,.6)
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),n=64,bev=.01,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=n,location=loc,rotation=rot)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,vertices=n,location=loc,rotation=rot)
    o=bpy.context.object
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; b.limit_method='ANGLE'; b.angle_limit=.6
    bpy.context.view_layer.update(); k=tomesh(o,o.matrix_world); k.materials.clear(); k.materials.append(m); return smooth(k,.6)
def ball(r,m,loc=(0,0,0),s=(1,1,1),n=3):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=r,subdivisions=n,location=loc,scale=s); o=bpy.context.object; bpy.context.view_layer.update(); k=tomesh(o,o.matrix_world); k.materials.clear(); k.materials.append(m); return smooth(k,3)
def ring(r,th,m,loc=(0,0,0),rot=(0,0,0),s=(1,1,1),a=48,b=14):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=th,major_segments=a,minor_segments=b,location=loc,rotation=rot); o=bpy.context.object; o.scale=s; bpy.context.view_layer.update(); k=tomesh(o,o.matrix_world); k.materials.clear(); k.materials.append(m); return smooth(k,3)
def txt(s,size,ext,m,loc=(0,0,0),rot=(0,0,0),bev=.006,maxw=None,res=5):
    t=text(s,size,ext,m,bev,res); bpy.context.view_layer.update(); w=t.dimensions.x
    if maxw and w>maxw: t.scale=(maxw/w,)*3
    t.location=loc; t.rotation_euler=rot; bpy.context.view_layer.update(); return tomesh(t)
def prism(pts,th,m,bev=.02):   # flat shape with thickness along z, rounded edge
    bm=bmesh.new(); vs=[bm.verts.new((a,b,-th/2)) for a,b in pts]; f=bm.faces.new(vs); r=bmesh.ops.extrude_face_region(bm,geom=[f]); [v.co.__setattr__('z',th/2) for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if bev: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if e.calc_face_angle(0)>.6],offset=bev,segments=3,affect='EDGES')
    me=bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); me.materials.append(m); return smooth(me,.5)
def rr2(w,h,r,n=8):   # rounded rectangle outline
    P=[]
    for cx,cy_,a in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,1),(-w/2+r,-h/2+r,2),(w/2-r,-h/2+r,3)):
        for i in range(n+1): q=(a+i/n)*math.pi/2; P.append((cx+r*math.cos(q),cy_+r*math.sin(q)))
    return P
def moved(me,M): me.transform(M); return me
MT=Matrix.Translation; MR=lambda a,x:Matrix.Rotation(a,4,x)
UP=MR(math.pi/2,'X')   # stand a flat (xy) thing up, facing -Y
# ---------- materials
wood=mat('wood',(.20,.085,.030),0,.46,coat=.18); bumpnoise(wood,3.2,.35,.012,7,(1,9,9),(.34,.60)); woodd=mat('woodd',(.075,.032,.014),0,.5,coat=.15); bumpnoise(woodd,3.2,.35,.012,7,(1,9,9),(.36,.62))
steel=mat('steel',(.55,.57,.60),1,.22); dsteel=mat('dsteel',(.055,.058,.064),.9,.30); blk=mat('blk',(.010,.010,.012),0,.26,coat=.5); paper=mat('paper',(.80,.77,.70),0,.62); ink_=mat('ink_',(.012,.014,.02),0,.5); gline=mat('gline',(.30,.32,.36),0,.6)
green=mat('green',(.010,.42,.085),.1,.28,(.02,1,.2),.12,coat=.45); blue=mat('blue',(.015,.10,.62),.1,.28,(.02,.15,1),.10,coat=.45); yel=mat('yel',(.95,.50,.02),.1,.28,(1,.5,.02),.10,coat=.45); redd=mat('redd',(.62,.010,.008),.1,.28,(1,.02,.01),.10,coat=.45)
ledg=mat('ledg',(.01,.4,.06),0,.5,(.03,1,.16),1.5); ledr=mat('ledr',(.5,.01,.005),0,.5,(1,.03,.012),1.6); ledy=mat('ledy',(.6,.3,.02),0,.5,(1,.52,.04),1.8); ledw=mat('ledw',(0,0,0),0,.5,(.85,.93,1),1.8)
glass=mat('glass',(.02,.03,.04),0,.06,coat=1)
# ---------- people: smooth figures in clothes, any arm pose
def fig(arms,cloth,trouser=None,skin_=(.80,.46,.16),collar=True,lean=0,kurta=False,step=0,metal=.9):
    """arms=((elbow,hand),(elbow,hand)) for right(-x) and left(+x), metres"""
    P=[]
    def cap(a,b,r1,r2=None):
        r2=r2 or r1; a,b=Vector(a),Vector(b); n=max(6,int((b-a).length/.03))
        for i in range(n+1): bpy.ops.mesh.primitive_ico_sphere_add(radius=mix(r1,r2,i/n),subdivisions=2,location=a.lerp(b,i/n)); P.append(bpy.context.object)
    def el(c,s): bpy.ops.mesh.primitive_ico_sphere_add(radius=1,subdivisions=3,location=c,scale=s); P.append(bpy.context.object)
    for s in(-1,1):
        y=s*step; cap((s*.095,0,.90),(s*.12,-y*.5-.02*abs(step)*10*.1,.50),.088,.062); cap((s*.12,-y*.5,.50),(s*.135,-y+.015,.09),.060,.042); el((s*.14,-y-.055,.045),(.046,.115,.045))
    hs=[]
    for s,(e,h) in zip((-1,1),arms):
        sh=(s*.205,lean*.5,1.40); cap((s*.10,lean*.5,1.42),sh,.07,.068); cap(sh,e,.056,.046); cap(e,h,.043,.033); hv=Vector(h); d=(hv-Vector(e)).normalized(); el(hv+d*.03,(.040,.046,.056)); hs.append(hv+d*.03)
        cap(hv+d*.05,hv+d*.10,.022,.016); cap(hv+d*.03+Vector((-s*.03,0,.02)),hv+d*.06+Vector((-s*.045,0,.045)),.016,.013)
    el((0,lean*.35,1.28),(.185,.115,.20)); el((0,lean*.15,1.08),(.145,.10,.17)); el((0,0,.94),(.160,.112,.12)); cap((0,lean*.5,1.42),(0,lean*.6-.005,1.56),.058,.052)
    hy=lean*.7; el((0,hy-.015,1.685),(.088,.104,.122)); el((0,hy-.118,1.672),(.014,.022,.022)); el((0,hy+.012,1.735),(.094,.104,.090)); [el((s*.088,hy,1.68),(.014,.024,.034)) for s in(-1,1)]
    if kurta: cap((0,0,1.0),(0,0,.66),.150,.185)
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in P: o.select_set(True)
    bpy.context.view_layer.objects.active=P[0]; bpy.ops.object.join(); o=bpy.context.object; m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.0125; m.use_smooth_shade=True; q=o.modifiers.new('s','SMOOTH'); q.iterations=8; q.factor=.6
    bpy.context.view_layer.update(); me=tomesh(o,o.matrix_world); me.materials.clear()
    cl=mat('cl',cloth,0,.62,coat=.06); bumpnoise(cl,60,.12,.004,2); tr_=mat('tr',trouser or tuple(c*.35 for c in cloth),0,.6); sk=mat('sk',skin_,metal,.28); sh_=mat('sho',(.012,.012,.014),0,.18,coat=.6); hr=mat('hr',(.014,.011,.010),.2,.34,coat=.3); sl=mat('sl',(.75,.78,.84),0,.5)
    for x in(cl,sk,sh_,tr_,hr,sl): me.materials.append(x)
    for p in me.polygons:
        c=p.center; i=0
        if c.z>1.765 or (c.z>1.70 and c.y>hy+.035): i=4
        elif c.z>1.535 or any((c-h).length<.085 for h in hs): i=1
        elif c.z<.085: i=2
        elif c.z<(.70 if kurta else .93) and not any((c-Vector(a[0])).length<.12 or (c-Vector(a[1])).length<.16 for a in arms): i=3
        elif collar and c.z>1.478: i=5
        p.material_index=i
    return obj('fig',me)
REST=((-.285,.02,1.13),(-.27,-.09,.90)),((.285,.02,1.13),(.27,-.09,.90))
def arm(k,s=1):   # named arm poses, s=-1 right, 1 left
    K=dict(rest=((.285,.02,1.13),(.27,-.09,.90)),give=((.27,-.16,1.14),(.20,-.47,1.20)),up=((.33,-.06,1.56),(.27,-.10,1.86)),head=((.40,-.05,1.52),(.135,-.05,1.70)),chin=((.25,-.14,1.16),(.07,-.17,1.50)),hip=((.38,.04,1.16),(.19,-.05,1.00)),stop=((.27,-.18,1.24),(.22,-.46,1.46)),phone=((.25,-.12,1.12),(.11,-.34,1.30)),fold=((.25,-.15,1.15),(-.06,-.20,1.20)),point=((.33,-.12,1.36),(.50,-.38,1.44)))
    e,h=K[k]; return ((s*e[0],*e[1:]),(s*h[0],*h[1:]))
def person(a,b,cloth,**k): return fig((arm(a,-1),arm(b,1)),cloth,**k)
# ---------- money
def note_(face,col,w=1.5,h=.66):   # a plain play note with its number, no real design copied
    m=mat('nt',col,0,.55); d=mat('ntd',tuple(c*.30 for c in col),0,.55); L=mat('ntl',tuple(min(1,c*1.5+.08) for c in col),0,.55)
    return joined([prism(rr2(w,h,.03),.012,m,.002),prism(rr2(w*.93,h*.84,.03),.014,L,.002),txt(face,.30,.003,d,(0,0,.008),bev=0),txt(face,.10,.002,d,(-w*.38,h*.30,.008),bev=0),txt(face,.10,.002,d,(w*.38,-h*.30,.008),bev=0)])
def coin_(r=.30,t='₹'): return joined([cyl(r,.06,gold,bev=.012),ring(r*.90,.014,gold,(0,0,.032)),txt(t,r*1.15,.012,stamp,(0,-.0,.034),bev=.004)])
# ---------- split-flap price board: digits really turn over
class Flap:
    W,H=.62,.92
    def __init__(s,chars,frame=True,label=None,lm=None):
        s.ch=chars; s.up={}; s.dn={}; fm=mat('fm',(.018,.019,.022),0,.32,coat=.35); tw=mat('tw',(.93,.90,.80),0,.5)
        for c in chars:
            t=text(c,.80,.004,tw,0,6); bpy.context.view_layer.update(); k=min(1,.50/max(.01,t.dimensions.x)); t.scale=(k,1,1); bpy.context.view_layer.update(); me=tomesh(t) if c!=' ' else None
            if c==' ': bpy.data.objects.remove(t)
            for up in(1,0):
                a=box((s.W,s.H/2-.008,.018),fm,(0,(s.H/4)*(1 if up else -1),0),bev=.006,seg=2); ps=[a]
                if me:
                    bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,.004 if up else -.004,0),plane_no=(0,-1 if up else 1,0),clear_outer=True); q=bpy.data.meshes.new('d'); bm.to_mesh(q); bm.free(); q.transform(MT((0,0,.011))); ps.append(q)
                (s.up if up else s.dn)[c]=joined(ps)
    def cells(s,n):   # n positions, each: top, bottom, moving front, moving back
        s.n=n; s.o=[[obj('fl',s.up[s.ch[0]].copy()) for _ in range(4)] for _ in range(n)]
    def show(s,M,a,b,k,stag=.10,mid=3):
        """M = matrix of the board centre (xy plane faces +z); a->b strings, k in 0..1 overall, each digit passes `mid` random flaps"""
        for i,(ob,x,y) in enumerate(zip(s.o,a,b)):
            X=(i-(s.n-1)/2)*(s.W+.05); q=max(0,min(1,(k-i*stag)/max(.01,1-stag*(s.n-1)))); seq=[x]+[s.ch[(i*5+j*3+1)%len(s.ch)] for j in range(mid)]+[y] if x!=y else [x]
            u=q*(len(seq)-1); j=min(len(seq)-1,int(u)); f=u-j; cur=seq[j]; nx=seq[min(j+1,len(seq)-1)]
            T,B,F,K=ob; T.data=s.up[nx if f>0 else cur]; B.data=s.dn[cur]; L=M@MT((X,0,0))
            def pl(o,m): o.location=m.to_translation(); o.rotation_quaternion=m.to_quaternion(); o.scale=m.to_scale()
            pl(T,L); pl(B,L)
            if f>0:
                an=-f*math.pi
                if f<.5: F.data=s.up[cur]; pl(F,L@MT((0,0,.014))@MR(an*-1,'X'))
                else: K.data=s.dn[nx]; pl(K,L@MT((0,0,.014))@MR(-(1-f)*math.pi,'X'))
# ---------- background: soft out-of-focus lights
def bokeh(n=40,seed=3,cols=((1,.55,.18),(1,.75,.4),(.3,.6,1)),y=(9,20),z=(1.5,8),r=(.05,.13),e=7):
    R=random.Random(seed); M_=[mat('bk',(0,0,0),0,.5,c,e) for c in cols]; L=[]
    for i in range(n): L.append((obj('bk',ball(R.uniform(*r),M_[i%len(M_)],n=2)),(R.uniform(-9,9),R.uniform(*y),R.uniform(*z))))
    return L
def place(L,dx=0):
    for o,p in L: put(o,(p[0]+dx,p[1],p[2]))
# ---------- camera + shots
HT=[0]
def cam_(loc,to,roll=0,lens=42,f=2.8,focus=None,shake=1):
    loc=Vector(loc); to=Vector(to); d=(loc-to).length*.0032*shake; t=HT[0]; cam.lens=lens; cam.dof.aperture_fstop=f; look((loc.x+d*math.sin(t*2.3),loc.y,loc.z+d*math.sin(t*3.1+1)),to,roll+.004*shake*math.sin(t*1.9),focus)
V3=lambda a,b,k:tuple(mix(x,y,k) for x,y in zip(a,b))
def move(k,a,b,ta,tb,ra=0,rb=0,la=42,lb=None,f=2.8,focus=None,e=sm,z=1): q=e(k); a=V3(ta,a,z); b=V3(tb,b,z); focus=focus*z if focus else None; cam_(V3(a,b,q),V3(ta,tb,q),mix(ra,rb,q),mix(la,lb or la,q),f,focus)
def hit(d,a=.06,w=70,c=9): return a*math.exp(-c*d)*math.sin(w*d) if d>0 else 0
def drop(d,h,T=.30): return h*(1-(d/T)**2) if 0<=d<T else (h if d<0 else .04*h*abs(math.sin((d-T)*15))*math.exp(-7*(d-T)))
def bounce(d,T=.38,o=.14): return 0 if d<=0 else (ease(d/T)*(1+o*math.sin(min(1,d/T)*math.pi)))
SHOTS=[]; ANN=[]; AN={}
def shot(t0,t1,fn): SHOTS.append((t0,t1,fn))
def pose(t):
    HT[0]=t
    for o in MOV:
        if o is not C: o.location=OFF
    gr.location=(0,0,0)
    s=next((s for s in SHOTS if s[0]<=t<s[1]),SHOTS[-1]); s[2](max(0,min(1,(t-s[0])/(s[1]-s[0]))),t-s[0],t)
from bpy_extras.object_utils import world_to_camera_view as wc
MOV.append(gr); gr.rotation_mode='QUATERNION'
def snap(): return [(o.location.copy(),o.rotation_quaternion.copy(),o.scale.copy()) for o in MOV]
def key2(f,t):
    cut=any(t<s[0]<=t+1/FPS for s in SHOTS); pose(t); D=[o.data for o in MOV]; a=snap(); fd,le=cam.dof.focus_distance,cam.lens
    if cut: b=a
    else: pose(t+1/FPS); b=snap(); pose(t)
    for o,x,y in zip(MOV,a,b):
        if (x[0]-y[0]).length>4: y=x
        if o.animation_data: o.animation_data_clear()
        if x==y: o.location,o.rotation_quaternion,o.scale=x; continue
        for fr,s in((f,x),(f+1,y)):
            o.location,o.rotation_quaternion,o.scale=s
            for k in('location','rotation_quaternion','scale'): o.keyframe_insert(k,frame=fr)
        for fc in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    cam.dof.focus_distance=fd; cam.lens=le
sc.render.use_motion_blur=True; sc.render.motion_blur_shutter=.45
def run():
    a=sys.argv; E=SHOTS[-1][1]; NF=int(E*FPS); fs=eval(a[1],{'range':range,'NF':NF,'mids':[int((s[0]+(s[1]-s[0])*.6)*FPS) for s in SHOTS]}); out=a[2]; os.makedirs(out,exist_ok=True); print('SHOTS',len(SHOTS),'NF',NF,flush=True)
    for f in fs:
        if f>=NF or (os.path.exists(f'{out}/{f:04d}.jpg') and not os.environ.get('RE')): continue
        t=f/FPS; q=time.time(); key2(f,t); sc.frame_set(f); sc.render.image_settings.file_format='JPEG'; sc.render.image_settings.quality=97; sc.render.filepath=f'{out}/{f:04d}.jpg'; bpy.ops.render.render(write_still=True); print('F',f,round(time.time()-q,1),flush=True)
