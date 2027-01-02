exec(open('v2/lib.py').read())
FPS=30; A0,A1=1.98,4.96; B0=4.96; B1=B0+3.67; E=B1+4.5; NF=int(E*FPS); HIT=B1+1.25
RW=int(os.environ.get('RW','1080')); sc.render.resolution_x=RW; sc.render.resolution_y=RW*16//9
cy=sc.cycles; cy.samples=int(os.environ.get('RS','12')); cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.denoising_prefilter='FAST'; cy.denoising_quality=os.environ.get('DQ','BALANCED'); cy.use_adaptive_sampling=True; cy.adaptive_threshold=.04; cy.transparent_max_bounces=10; cy.max_bounces=4; cy.diffuse_bounces=1; cy.glossy_bounces=3; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=4
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.25; sc.render.use_persistent_data=True
sc.render.fps=FPS; sc.frame_start=0; sc.frame_end=NF
BM=barmesh(True); H=link('hero',BM)
LM=barmesh(False)
# background: pallets of bullion, out of focus
def pallet(x,y,n,rot):
    for k in range(n):
        for j in(-.5,.5):
            o=link('bg',LM); o.scale=(.5,)*3; a=(k%2)*math.pi/2+rot; off=Vector((0,j*.54,0)); off.rotate(Euler((0,0,a))); o.location=(x+off.x,y+off.y,.15+.3*k); o.rotation_euler=(0,0,a)
for x,y,n,r in((-4.4,7.5,5,.2),(-2.6,9.5,8,-.3),(3.3,8.2,4,.5),(4.9,10.2,7,.1),(.6,12.5,9,.3),(-6.6,11.5,6,.6),(7.4,13,8,-.2)): pallet(x,y,n,r)
ST=[]
for i in range(70):
    bpy.ops.mesh.primitive_cone_add(vertices=6,radius1=.007,radius2=.001,depth=random.uniform(.5,1.8),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.data.materials.append(streak); ST.append((o,random.uniform(-9,9),random.uniform(-2.0,7),random.uniform(.25,5.4),random.uniform(14,24)))
R1=torus(1,.016,glow); 
T31=text('−31%',1.12,.13,red,.03,10); T31.rotation_euler=(math.pi/2,0,0)
# floor cracks
CR=[]
def crack(pts,w):
    c=bpy.data.curves.new('cr','CURVE'); c.dimensions='3D'; c.bevel_depth=w; c.bevel_resolution=1; q=c.splines.new('POLY'); q.points.add(len(pts)-1)
    for m,(x,y) in enumerate(pts): q.points[m].co=(x,y,.003,1); q.points[m].radius=(1-m/(len(pts)-1))**.8*random.uniform(.6,1.25)+.08
    c.materials.append(ember); link('cr',c); CR.append(c)
for k in range(13):
    a=k*6.283/13+random.uniform(-.18,.18); L_=random.uniform(.9,2.9); n=18; x,y=.95*math.cos(a),.48*math.sin(a); h=a; P_=[(x,y)]
    for m in range(n):
        h=a+random.uniform(-.75,.75); st=L_/n*random.uniform(.5,1.5); x+=st*math.cos(h); y+=st*math.sin(h); P_.append((x,y))
        if m in(5,10) and random.random()<.75:
            u_,v_,g_=x,y,h+random.choice((-1,1))*random.uniform(.5,.9); B_=[(u_,v_)]
            for z_ in range(7): g2=g_+random.uniform(-.6,.6); u_+=.07*math.cos(g2); v_+=.07*math.sin(g2); B_.append((u_,v_))
            crack(B_,.0032)
    crack(P_,.0052)
# dust ring: soft noisy puffs
tx=bpy.data.textures.new('cl','CLOUDS'); tx.noise_scale=.55
DS=[]
for k in range(5):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=1,subdivisions=4,location=(k*7,0,0)); o=bpy.context.object; d=o.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=.45; d.texture_coords='GLOBAL'; bpy.context.view_layer.update(); m=tomesh(o,Matrix()); m.materials.clear(); m.materials.append(dust); [setattr(p,'use_smooth',True) for p in m.polygons]; DS.append(m)
DU=[]
for k in range(56):
    o=link('du',DS[k%5]); a=k*2.399; DU.append((o,a,random.uniform(1.5,3.4),random.uniform(.16,.44),random.uniform(0,6)))
GR=[]
for i in range(70):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(.008,.028),subdivisions=1); o=bpy.context.object; o.data.materials.append(gold); o.scale=(1,random.uniform(.5,1),.35); GR.append((o,random.uniform(0,6.28),random.uniform(.8,4.4),random.uniform(1.5,5.4)))
MT=[]
for i in range(26):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(.003,.007),subdivisions=1); o=bpy.context.object; o.data.materials.append(ember); MT.append((o,random.uniform(-3.5,3.5),random.uniform(-3,4),random.uniform(0,6),random.uniform(0,6.28)))
# tower
LH=.30; TW=[]
for i in range(16):
    for j in(-1,1):
        o=link('tw',LM); o.scale=(.5,)*3; a=(0 if i%2==0 else math.pi/2)+.025*math.sin(i*2.3+j); off=Vector((0,j*.265,0)); off.rotate(Euler((0,0,a))); TW.append((o,i,Vector((off.x,off.y,LH*i+LH/2)),a))
M1=man('look'); M2=man('shock')
for m in(M1,M2): m.scale=(.86,)*3
bpy.ops.mesh.primitive_cylinder_add(radius=.016,depth=1); LN=bpy.context.object; LN.data.materials.append(glow)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.05); LT=bpy.context.object; LT.data.materials.append(glow)
# red arrow that knocks the top off
v=[(-.16,0),(-.16,1.15),(.16,1.15),(.16,0),(.42,0),(0,-.62),(-.42,0)]; c=bpy.data.curves.new('ar','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=.13; c.bevel_depth=.03; s=c.splines.new('POLY'); s.points.add(6); s.use_cyclic_u=True
for p,(x,y) in zip(s.points,v): p.co=(x,y,0,1)
c.materials.append(red); AR=link('ar',c)
OFF=Vector((0,0,-60))
def arrow(t):
    d=t-HIT; p=(d+.42)/.95
    if d<-.42: return None
    if p<1: q=p; return Vector((mix(-3.4,1.3,q),mix(-.5,-.5,q),mix(7.0,3.1,q))),mix(-1.05,-.85,q)
    return None
# rigid body for the collapse
def simulate():
    f='v2/sim.json'
    if os.path.exists(f): return json.load(open(f))
    bpy.ops.rigidbody.world_add(); rw=sc.rigidbody_world; rw.collection=bpy.data.collections.new('rb'); sc.collection.children.link(rw.collection); rw.substeps_per_frame=60; rw.solver_iterations=30; rw.time_scale=1.0
    n0=200; rw.point_cache.frame_start=n0; rw.point_cache.frame_end=n0+130
    def add(o,typ,shape,**k):
        rw.collection.objects.link(o) if o.name not in rw.collection.objects else None
        r=o.rigid_body
        if r is None:
            bpy.context.view_layer.objects.active=o; bpy.ops.rigidbody.object_add(); r=o.rigid_body
        r.type=typ; r.collision_shape=shape; r.friction=.32; r.restitution=.12; r.use_margin=True; r.collision_margin=.002
        for a,b in k.items(): setattr(r,a,b)
    box=bpy.ops.mesh.primitive_cube_add(size=1,location=(0,0,-.5)); G=bpy.context.object; G.scale=(40,40,1); add(G,'PASSIVE','BOX')
    bpy.ops.mesh.primitive_cylinder_add(radius=.26,depth=1.5,location=(1.38,-.95,.75)); MC=bpy.context.object; add(MC,'PASSIVE','CYLINDER')
    for o,i,p,a in TW:
        o.location=p; o.rotation_euler=(0,0,a); add(o,'ACTIVE' if i>=11 else 'PASSIVE','CONVEX_HULL',mass=3,linear_damping=.12,angular_damping=.05)
    bpy.ops.mesh.primitive_cube_add(size=1); Q=bpy.context.object; Q.scale=(.8,.8,1.5); add(Q,'ACTIVE','BOX',kinematic=True)
    for k in range(40):
        x=-1.16+k*.058 if k<27 else max(-2.4,.41-(k-27)*.20); Q.location=(x,-.10,11*LH+.80); Q.rotation_euler=(0,.12,-.012*min(k,27)); Q.keyframe_insert('location',frame=n0+k); Q.keyframe_insert('rotation_euler',frame=n0+k)
    for fc in Q.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
        for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    R=[]
    for k in range(120):
        sc.frame_set(n0+k); dg=bpy.context.evaluated_depsgraph_get(); R.append([[round(x,4) for x in (*o.evaluated_get(dg).matrix_world.to_translation(),*o.evaluated_get(dg).matrix_world.to_quaternion())] for o,i,p,a in TW if i>=11])
    bpy.ops.rigidbody.world_remove()
    for x in(G,Q,MC): bpy.data.objects.remove(x)
    json.dump(R,open(f,'w')); return R
SIM=simulate(); print('SIM',len(SIM),[round(SIM[-1][k][2],2) for k in range(10)],flush=True)
for o,*_ in TW: o.rotation_mode='QUATERNION'
def bounce(h,t,g=16,v=1.7):
    T=math.sqrt(2*h/g)
    if t<T: return h-.5*g*t*t
    u=t-T; z=v*u-.5*g*u*u; return max(0,z)
MOV=[H,R1,T31,M1,M2,LN,LT,AR,C]+[x[0] for x in ST+DU+GR+MT+TW]
TH=math.sqrt(8.4/16)
def pose(t):
    s1=t<A0; s2=A0<=t<A1; s3=t>=A1
    for o,x,y,z,v in ST:
        if s1: o.location=(((x-v*t+9)%18)-9,y,z); o.rotation_euler=(0,math.pi/2,0)
        else: o.location=OFF
    for o,x,y,z,a in MT: o.location=(x+.25*math.sin(t*.7+a),y+.2*math.cos(t*.5+a),(z+.16*t)%6+.05)
    w=t-(A0+TH); T31.location=OFF; AR.location=OFF
    if s1:
        p=t/A0; H.location=(0,0,1.95+.05*math.sin(t*3)); H.rotation_euler=(.20+.10*math.sin(t*2),-.12+.06*math.sin(t*2.6),.05+.35*p)
        a=mix(-2.25,-1.35,ease(p)); r=mix(2.35,4.9,ease(p*1.05)); look((r*math.cos(a),r*math.sin(a),1.95+mix(.75,1.35,p)),(0,0,mix(1.95,1.62,p)),mix(-.20,.02,sm(p)))
    elif s2:
        u=t-A0; z=bounce(4.2,u); q=min(1,u/TH); H.location=(0,0,.30+z+.12*(1-q)); H.rotation_euler=(mix(1.1,0,q),mix(.7,0,q),mix(-.9,.22,q))
        a=mix(-1.95,-1.50,sm(u/3)); r=mix(6.6,5.1,ease(u/2.4)); sh=.11*math.exp(-8*w)*math.sin(75*w) if w>0 else 0
        k=sm((t-3.45)/.5); look((r*math.cos(a),r*math.sin(a),mix(.9,1.55,sm(u/2.6))+sh),(0,0,mix(mix(1.9,.62,ease((u-.05)/.75)),1.02,k)+sh*.6),0)
        q=ease((t-3.52)/.40); ov=1+.10*math.sin(min(1,max(0,(t-3.52)/.55))*math.pi)
        T31.location=(.05,1.0,mix(-1.0,1.42,q)) if t>3.50 else OFF; T31.scale=(ov,)*3; T31.rotation_euler=(math.pi/2-.05,0,mix(-.5,.04,ease((t-3.52)/.7)))
    else: H.location=OFF
    if s2 and w>0:
        q=ease(w/1.1); rr=mix(.6,8,q); R1.location=(0,0,.02); R1.scale=(rr,rr,max(.05,1-q))
    else: R1.location=OFF
    for o,a,v,s,r in DU:
        if s2 and 0<w<1.9:
            q=ease(w/1.5); DA.inputs[1].default_value=1-sm((w-.25)/1.5); k=min(1,w/.15)*(.75+.5*q); R=.9+v*q; o.location=(1.2*R*math.cos(a),R*math.sin(a),.05+.35*s*q); o.scale=(max(.001,s*k*1.25),max(.001,s*k*1.25),max(.001,s*k)); o.rotation_euler=(r,r*.7+w*.5,a)
        else: o.location=OFF
    for o,a,v,vz in GR:
        if s2 and w>0:
            tt=min(w,2*vz/12); o.location=((1+v*tt)*math.cos(a),(.5+v*tt)*math.sin(a),max(.012,vz*tt-6*tt*tt)); o.rotation_euler=(a+9*tt,a*2+11*tt,0)
        else: o.location=OFF
    u=t-B0; d=t-HIT
    for n,(o,i,p,a) in enumerate(TW):
        if not s3: o.location=OFF; continue
        k=d*30
        if i>=11 and k>=0:
            k=min(k,len(SIM)-1.001); f=int(k); A,B=SIM[f][n-22],SIM[f+1][n-22]; g=k-f; o.location=Vector(A[:3]).lerp(Vector(B[:3]),g); from_=__import__('mathutils').Quaternion(A[3:]); o.rotation_quaternion=from_.slerp(__import__('mathutils').Quaternion(B[3:]),g); continue
        tt=u-.095*i-.03*(n%2)-.02
        if tt<0: o.location=OFF; continue
        z=bounce(2.4,tt,24,1.1); o.location=p+Vector((0,0,z)); o.rotation_quaternion=Euler((0,0,a+.35*min(1,z/2.4))).to_quaternion()
    top=LH*16; top2=LH*11
    if s3:
        hg=mix(.05,top,sm((u-.3)/1.7)); hg=mix(hg,top2,sm((d-.10)/.9)) if d>0 else hg
        LN.location=(-1.22,-.35,hg/2); LN.scale=(1,1,hg); LT.location=(-1.22,-.35,hg)
        sh=d>.12; M1.location=OFF if sh else (1.38,-.95,0); M2.location=(1.38,-.95,0) if sh else OFF; rz=2.55+.06*math.sin(t*1.3); M1.rotation_euler=(0,0,-.75); M2.rotation_euler=(0,0,-.35)
        q=arrow(t)
        if q: AR.location=q[0]; AR.rotation_euler=(math.pi/2,q[1]+.15,0)
        if d>1.72:
            k=(d-1.72)/.38; ov=1+.10*math.sin(min(1,k*.75)*math.pi); T31.location=(mix(.0,.0,1),.0,mix(6.2,4.02,ease(k))); T31.scale=(.56*ov,)*3; T31.rotation_euler=(math.pi/2-.10,0,mix(.9,.16,ease(k*.7)))
        a=mix(-1.98,-1.30,u/(E-B0)); r=mix(7.6,11.2,ease(u/2.0)); r=mix(r,9.5,(lambda q:q*(2-q))(min(1,(d+.2)/3.6))) if d>-.2 else r; sh=.07*math.exp(-7*d)*math.sin(70*d) if d>0 else 0
        look((r*math.cos(a),r*math.sin(a),mix(.9,3.0,sm(u/2.2))),(.05,0,mix(1.1,2.25,sm(u/1.9))+sh),0)
    else: LN.location=LT.location=M1.location=M2.location=OFF
    for c in CR:
        c.bevel_factor_end=max(.001,ease(w/.45)) if s2 and w>0 else .001
        c.materials[0]=ember
    em_=find(ember,'BSDF_PRINCIPLED').inputs['Emission Strength']; em_.default_value=mix(9,2.5,sm(w/2.2)) if s2 and w>0 else 7
    cam.dof.aperture_fstop=3.2 if s1 else (4.0 if s2 else 5.6)
CRO=[o for o in sc.collection.objects if o.name.startswith('cr')]
def snap(): return [(o.location.copy(),(o.rotation_quaternion if o.rotation_mode=='QUATERNION' else o.rotation_euler).copy(),o.scale.copy()) for o in MOV]
def key2(f,t):   # motion blur: two keys per frame (skipped for cuts)
    cut=any((t<c<=t+1/FPS) for c in(A0,A1))
    pose(t); a=snap(); d0=cam.dof.focus_distance
    if cut: b=a
    else: pose(t+1/FPS); b=snap(); pose(t)
    for o,x,y in zip(MOV,a,b):
        if (x[0]-y[0]).length>6: y=x if x[0].z>-30 else y
        if x[0].z<-30: y=x
        rp='rotation_quaternion' if o.rotation_mode=='QUATERNION' else 'rotation_euler'
        o.animation_data_clear()
        if x==y: o.location=x[0]; setattr(o,rp,x[1]); o.scale=x[2]; continue
        for fr,s in((f,x),(f+1,y)):
            o.location=s[0]; setattr(o,rp,s[1]); o.scale=s[2]
            for k in('location',rp,'scale'): o.keyframe_insert(k,frame=fr)
        for fc in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    cam.dof.focus_distance=d0
    for o in CRO: o.location=(0,0,0) if A0+TH<t<A1 else OFF
from bpy_extras.object_utils import world_to_camera_view as wc
sc.render.use_motion_blur=True; sc.render.motion_blur_shutter=.45
try: sc.render.motion_blur_position='START'
except Exception: pass
def main(i0,i1,step,out):
    os.makedirs(out,exist_ok=True)
    for f in range(i0,min(i1,NF),step):
        t=f/FPS; q=time.time(); key2(f,t); sc.frame_set(f); sc.render.filepath=f'{out}/{f:04d}.png'; bpy.ops.render.render(write_still=True)
        p=wc(sc,C,LT.matrix_world.to_translation()); print('F',f,round(time.time()-q,1),round(p.x,3),round(1-p.y,3),flush=True)
a=sys.argv; main(int(a[1]),int(a[2]),int(a[3]),a[4])
