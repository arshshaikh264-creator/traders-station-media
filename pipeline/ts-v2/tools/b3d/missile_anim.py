exec(open('v2/lib.py').read())
import bmesh
FPS=30; T1,T2,T3,T4,E=3.10,6.06,7.84,10.22,20.0; NF=int(E*FPS)
RW=int(os.environ.get('RW','810')); sc.render.resolution_x=RW; sc.render.resolution_y=RW*16//9
cy=sc.cycles; cy.samples=int(os.environ.get('RS','8')); cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.denoising_prefilter='FAST'; cy.denoising_quality='FAST'; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.04; cy.transparent_max_bounces=24; cy.max_bounces=4; cy.diffuse_bounces=1; cy.glossy_bounces=3; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.sample_clamp_indirect=4
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.30; sc.render.use_persistent_data=True; sc.render.fps=FPS; sc.frame_end=NF
for l in(key,rim,kick,fill): l.visible_camera=False
OFF=Vector((0,0,-90)); G=[]   # groups of (object, scene)
def fade(m,near,far):
    N,L=nodes(m); o_=find(m,'OUTPUT_MATERIAL'); src=o_.inputs[0].links[0].from_socket; em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(*NAVY,1); cd=N.new('ShaderNodeCameraData'); r=N.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs['From Min'].default_value=near; r.inputs['From Max'].default_value=far; L.new(cd.outputs['View Distance'],r.inputs['Value']); mx=N.new('ShaderNodeMixShader'); L.new(r.outputs[0],mx.inputs[0]); L.new(src,mx.inputs[1]); L.new(em.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o_.inputs[0])
# ---------- bomb, nose along +X, 9.19 m = 8.1 units
olive=mat('olive',(.075,.088,.030),.25,.36,coat=.25); bumpnoise(olive,9,.10,.01,5,rough=(.30,.46))
oldk=mat('oldk',(.022,.026,.012),.3,.42); yel=mat('yel',(.80,.46,.04),0,.38,coat=.3); steel=mat('steel',(.42,.44,.47),1,.28); grid=mat('grid',(.018,.018,.020),.6,.42); pale=mat('pale',(.62,.64,.58),0,.5)
def lathe(P,m,n=72):
    v=[];f=[]
    for x,r in P:
        for k in range(n): a=k*2*math.pi/n; v.append((x,r*math.cos(a),r*math.sin(a)))
    for i in range(len(P)-1):
        for k in range(n): f.append((i*n+k,(i+1)*n+k,(i+1)*n+(k+1)%n,i*n+(k+1)%n))
    f.append(tuple(range(n))); f.append(tuple(reversed(range((len(P)-1)*n,len(P)*n))))
    me=bpy.data.meshes.new('l'); me.from_pydata(v,[],f); me.update(); me.materials.append(m)
    for p in me.polygons: p.use_smooth=len(p.vertices)==4
    me.set_sharp_from_angle(angle=.7); return me
def prof(x):
    K=((0,.25),(.5,.29),(1.15,.43),(1.3,.456),(5.9,.456),(6.35,.445),(6.9,.395),(7.35,.305),(7.7,.19),(7.95,.085),(8.1,.02))
    for (a,ra),(b,rb) in zip(K,K[1:]):
        if a<=x<=b:
            i=[k[0] for k in K].index(a); p0=K[max(0,i-1)]; p3=K[min(len(K)-1,i+2)]; q=(x-a)/(b-a); m1=(rb-p0[1])/max(.01,b-p0[0])*(b-a); m2=(p3[1]-ra)/max(.01,p3[0]-a)*(b-a)
            return ra*(2*q**3-3*q*q+1)+m1*(q**3-2*q*q+q)+rb*(-2*q**3+3*q*q)+m2*(q**3-q*q)
    return .02
P=[]; x=0; seams=[.5,1.3,2.35,4.6,5.45,6.35]
while x<=8.1:
    P.append((x,max(.012,prof(x)))); x+=.05
for s in seams: P+=[(s-.018,prof(s)),(s-.012,prof(s)-.014),(s+.012,prof(s)-.014),(s+.018,prof(s))]
P=sorted({round(a,4):b for a,b in P if not any(.019<abs(a-s)*1.0<.0 for s in seams)}.items())
ms=[lathe(P,olive)]
ms.append(lathe([(5.62,.4565),(5.62,.4635),(5.86,.4635),(5.86,.4565)],yel)); ms.append(lathe([(8.06,.055),(8.20,.045),(8.24,.02)],steel,32))
def box(loc,dim,m,rot=(0,0,0),bev=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=dim; bpy.context.view_layer.update(); me=tomesh(o,o.matrix_world); me.materials.clear(); me.materials.append(m); return me
def poly(pts,th,m,M):   # flat plate from 2d points, thickness th
    bm=bmesh.new(); vs=[bm.verts.new((a,b,-th/2)) for a,b in pts]; f=bm.faces.new(vs); r=bmesh.ops.extrude_face_region(bm,geom=[f]); [v.co.__setattr__('z',th/2) for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=th*.25,segments=2,affect='EDGES'); me=bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); me.transform(M); me.materials.append(m); return me
W_=[(2.0,.40),(2.25,1.02),(3.55,1.02),(4.75,.40)]
ms.append(poly(W_,.05,oldk,Matrix.Rotation(1.13,4,'X'))); ms.append(poly(W_,.05,oldk,Matrix.Rotation(math.pi+1.13,4,'X')))
for k in range(4):
    a=math.pi/4+k*math.pi/2; R=Matrix.Rotation(a,4,'X'); g=[box((.30,0,.38),(.06,.06,.30),steel)]
    for j in range(7): g.append(box((.30,-.33+.11*j,.82),(.16,.018,.62),grid)); g.append(box((.30,0,.52+.10*j),(.16,.68,.018),grid))
    for m in g: m.transform(R); ms.append(m)
for xx in(3.1,4.2):
    bpy.ops.mesh.primitive_torus_add(major_radius=.075,minor_radius=.020,location=(xx,0,.52),rotation=(math.pi/2,0,0)); o=bpy.context.object; bpy.context.view_layer.update(); m=tomesh(o,o.matrix_world); m.materials.clear(); m.materials.append(steel); [setattr(p,'use_smooth',True) for p in m.polygons]; ms.append(m)
def wrap(s,size,x0,ang,m=pale):   # text painted on the round body
    t=text(s,size,0,m,0,6); bpy.context.view_layer.update(); me=tomesh(t,Matrix()); bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
    for k in range(-14,15): bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,k*.03,0),plane_no=(0,1,0))
    for v in bm.verts:
        a=ang+v.co.y/.46; x=x0+v.co.x; r=prof(x)+.0035; v.co=(x,-r*math.cos(a),r*math.sin(a))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); return me
ms.append(wrap('MOAB',.46,5.03,.12)); ms.append(wrap('GBU-43/B',.17,1.82,.12)); 
BO=joined(ms); BO.name='bomb'; B=link('bomb',BO); B.rotation_mode='QUATERNION'
# scene 1 dressing
ST=[]
for i in range(62):
    bpy.ops.mesh.primitive_cone_add(vertices=6,radius1=.008,radius2=.001,depth=random.uniform(.6,2.4),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.data.materials.append(streak); ST.append((o,random.uniform(-10,10),random.uniform(-2.6,8),random.uniform(-2.5,5.5),random.uniform(18,30)))
CM=[]
for k in range(5):
    m=mat(f'cl{k}',(0,0,0)); N,L=nodes(m); N.clear(); im=N.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(os.path.abspath(f'v3/cl/{k}.png')); im.image.alpha_mode='CHANNEL_PACKED'; im.extension='CLIP'
    em=N.new('ShaderNodeEmission'); em.inputs[1].default_value=.68; L.new(im.outputs[0],em.inputs[0]); tr=N.new('ShaderNodeBsdfTransparent'); mx=N.new('ShaderNodeMixShader'); L.new(im.outputs[1],mx.inputs[0]); L.new(tr.outputs[0],mx.inputs[1]); L.new(em.outputs[0],mx.inputs[2]); o_=N.new('ShaderNodeOutputMaterial'); L.new(mx.outputs[0],o_.inputs[0])
    me=bpy.data.meshes.new('cl'); me.from_pydata([(-1.6,-1,0),(1.6,-1,0),(1.6,1,0),(-1.6,1,0)],[],[(0,1,2,3)]); uv=me.uv_layers.new(); [setattr(uv.data[i],'uv',q) for i,q in enumerate(((0,0),(1,0),(1,1),(0,1)))]; me.materials.append(m); CM.append(me)
CL=[]
for i in range(30):
    o=link('cloud',CM[i%5]); y=mix(-1.9,15,(i/29)**1.15); s=random.uniform(.9,1.5)*(1+.07*(y+2)); o.scale=(s*(-1 if i%2 else 1),s,s); o.visible_shadow=False; o.visible_diffuse=False; CL.append((o,(i*11.3)%34-17,y,-1.55-.10*y-random.uniform(0,.9)*(1 if y>0 else .5)-s*.25,random.uniform(5.5,7.5),0))
# scene 2 dressing
suit=mat('suit',(.020,.026,.042),0,.55,coat=.12); skin=mat('skin',(.80,.46,.16),.9,.27); shoe=mat('shoe',(.012,.012,.014),0,.18,coat=.6); shirt=mat('shirt',(.75,.78,.84),0,.5)
def dress(o,pose):
    me=o.data; me.materials.clear(); [me.materials.append(m) for m in(suit,skin,shoe,shirt)]; H=((-.25,-.11,.88),(.18,-.25,1.21)) if pose=='look' else ((-.135,-.06,1.71),(.135,-.06,1.71))
    for p in me.polygons:
        c=p.center; i=0
        if c.z>1.535 or any((c-Vector(h)).length<.078 for h in H): i=1
        elif c.z<.085: i=2
        elif c.z>1.475 or (c.y<-.07 and c.z>1.18 and abs(c.x)<(c.z-1.18)*.26 and abs(c.x)<.07): i=3
        p.material_index=i
    return o
strip=mat('strip',(0,0,0),0,.5,(.12,.28,.75),.16); stripw=mat('stripw',(0,0,0),0,.5,(1,.42,.12),.22); SL=[]
for i in range(15):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; w=i%7==3; o.scale=(.16,.05,random.uniform(7,14)); o.data.materials.append(stripw if w else strip); o.visible_shadow=False; SL.append((o,(i-7)*2.5+random.uniform(-.8,.8),random.uniform(15,26),o.scale[2]/2))
M1=dress(man('look'),'look'); M1.scale=(.86,)*3
bpy.ops.mesh.primitive_cylinder_add(radius=.018,depth=1); LN=bpy.context.object; LN.data.materials.append(glow)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.07); LT=bpy.context.object; LT.data.materials.append(glow)
R1=torus(1,.016,glow); R2=torus(1,.010,glow)
MT=[]
for i in range(34):
    bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(.004,.010),subdivisions=1); o=bpy.context.object; o.data.materials.append(ember); MT.append((o,random.uniform(-4.5,4.5),random.uniform(-3,5),random.uniform(0,9),random.uniform(0,6.28)))
def efade(m):   # melt the map into the sea before its clipped edge
    N,L=nodes(m); o_=find(m,'OUTPUT_MATERIAL'); src=o_.inputs[0].links[0].from_socket; g=N.new('ShaderNodeNewGeometry'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'],sx.inputs[0]); q=[]
    for ax,a,b in(('X',1.02,1.75),('Y',1.55,2.55),('X',-3.2,-4.2)):
        r=N.new('ShaderNodeMapRange'); r.interpolation_type='SMOOTHSTEP'; r.inputs['From Min'].default_value=a; r.inputs['From Max'].default_value=b
        if b<a: r.inputs['From Min'].default_value=b; r.inputs['From Max'].default_value=a; r.inputs['To Min'].default_value=1; r.inputs['To Max'].default_value=0
        L.new(sx.outputs[ax],r.inputs['Value']); q.append(r.outputs[0])
    M_=N.new('ShaderNodeMath'); M_.operation='MAXIMUM'; L.new(q[0],M_.inputs[0]); L.new(q[1],M_.inputs[1]); M2_=N.new('ShaderNodeMath'); M2_.operation='MAXIMUM'; L.new(M_.outputs[0],M2_.inputs[0]); L.new(q[2],M2_.inputs[1])
    tr=N.new('ShaderNodeBsdfTransparent'); mx=N.new('ShaderNodeMixShader'); L.new(M2_.outputs[0],mx.inputs[0]); L.new(src,mx.inputs[1]); L.new(tr.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o_.inputs[0])
# ---------- scene 3a: map (clipped at 66 E, no country further east is drawn)
S_=.17; LON0,LAT0=53.5,31.0; cz=math.cos(math.radians(30))
def clip(P,box):
    x0,y0,x1,y1=box
    for ax,v,sg in((0,x0,1),(0,x1,-1),(1,y0,1),(1,y1,-1)):
        Q=[]
        for a,b in zip(P,P[1:]+P[:1]):
            ia,ib=(a[ax]-v)*sg>=0,(b[ax]-v)*sg>=0
            if ia: Q.append(a)
            if ia!=ib: q=(v-a[ax])/(b[ax]-a[ax]); Q.append([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q])
        P=Q
        if len(P)<3: return []
    return P
land=mat('land',(.030,.062,.150),.1,.5,coat=.2); fade(land,9,19); edge=mat('edge',(.1,.2,.4),0,.5,(.16,.33,.75),.9); fade(edge,9,19); efade(land); efade(edge); sea=mat('sea',(.006,.016,.036),0,.85); fade(sea,9,20)
iran=mat('iran',(.62,.045,.018),.0,.38,(1,.06,.02),.25,coat=.3); iedge=mat('iedge',(1,.5,.3),0,.5,(1,.42,.22),5)
me=bpy.data.meshes.new('s'); me.from_pydata([(-60,-60,-.02),(60,-60,-.02),(60,60,-.02),(-60,60,-.02)],[],[(0,1,2,3)]); SEA=link('sea',me,sea)
def ctry(rings,ext,m,line,lw):
    c=bpy.data.curves.new('ct','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=ext; c.bevel_depth=.006; c.bevel_resolution=1; c.materials.append(m); e=bpy.data.curves.new('ce','CURVE'); e.dimensions='3D'; e.bevel_depth=lw; e.bevel_resolution=1; e.materials.append(line)
    for R in rings:
        if R[0]==R[-1]: R=R[:-1]
        R=clip([list(p[:2]) for p in R],(24,8,66,47))
        if len(R)<4: continue
        Q=[((x-LON0)*cz*S_,(y-LAT0)*S_) for x,y in R]
        for cu,z in((c,0),(e,ext+.008)):
            s=cu.splines.new('POLY'); s.points.add(len(Q)-1); s.use_cyclic_u=True
            for p,(x,y) in zip(s.points,Q): p.co=(x,y,z,1)
    return link('ct',c),link('ce',e)
MP=[SEA]; IR=[]
for f in json.load(open('v3/ne50.json'))['features']:
    n=f['properties']['NAME']; g=f['geometry']
    if n in('India','China'): continue
    PO=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]; R=[r for p in PO for r in p]
    b=[q for r in R for q in r]
    if max(q[0] for q in b)<24 or min(q[0] for q in b)>66 or max(q[1] for q in b)<8 or min(q[1] for q in b)>47: continue
    a=ctry(R,.14 if n=='Iran' else .035,iran if n=='Iran' else land,iedge if n=='Iran' else edge,.010 if n=='Iran' else .0045)
    (IR if n=='Iran' else MP).extend(a)
TI=text('IRAN',.46,.035,white,.006,6); 
bpy.ops.mesh.primitive_uv_sphere_add(radius=.075); HP=bpy.context.object; HP.data.materials.append(glow)
# ---------- scene 3b: nuclear sign, crossed out
blk=mat('blk',(.016,.015,.015),.2,.30,coat=.5); yl2=mat('yl2',(.95,.50,.02),0,.30,(1,.5,.02),.12,coat=.5)
def disc(r,th,m,z=0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=th,vertices=128,location=(0,0,z)); o=bpy.context.object; b=o.modifiers.new('b','BEVEL'); b.width=.03; b.segments=4; bpy.context.view_layer.update(); k=tomesh(o,o.matrix_world); k.materials.clear(); k.materials.append(m); [setattr(p,'use_smooth',True) for p in k.polygons]; k.set_sharp_from_angle(angle=.6); return k
ss=[disc(1.50,.26,yl2),disc(1.36,.30,blk),disc(.215,.44,yl2)]
for k in range(3):
    a0=math.pi/2+k*2*math.pi/3-math.pi/6+math.pi/3; pts=[(1.12*math.cos(a0+j*math.pi/3/16),1.12*math.sin(a0+j*math.pi/3/16)) for j in range(17)]+[(.34*math.cos(a0+j*math.pi/3/8),.34*math.sin(a0+j*math.pi/3/8)) for j in range(8,-1,-1)]
    ss.append(poly(pts,.10,yl2,Matrix.Translation((0,0,.17))))
NU=link('nu',joined(ss)); X1=link('x1',box((0,0,0),(4.1,.40,.22),red)); X2=link('x2',box((0,0,0),(4.1,.40,.22),red))
for o in(X1,X2): b=o.modifiers.new('b','BEVEL'); b.width=.05; b.segments=3; o.rotation_mode='QUATERNION'
NU.rotation_mode='QUATERNION'
# ---------- scene 4: real Nifty closes as columns
D=json.load(open('v3/nifty.json')); i0=[d[0] for d in D].index('2026-03-30'); IX=[0]+list(range(4,len(D),5)); IX[-1]=len(D)-1; K0=IX.index(i0); V=[D[i][1] for i in IX]; n=len(V); DX=.20; XB=lambda k:(k-(n-1)/2)*DX; ZH=lambda v:(v-18000)/8200*7.2; L0=ZH(V[0])
grn=mat('grn',(.012,.42,.10),.35,.26,(.02,1,.22),.16,coat=.4); rd2=mat('rd2',(.62,.012,.010),.35,.26,(1,.02,.01),.22,coat=.4); nb=mat('nb',(.95,.52,.10),.9,.24)
BR=[]
for k,v in enumerate(V):
    m=nb if k==0 else (rd2 if k<=K0 else grn if v>=V[k-1] else rd2)
    me_=box((0,0,.5),(DX*.80,.62,1),m); o=link('bar',me_); BR.append((o,ZH(v)))
c=bpy.data.curves.new('lv','CURVE'); c.dimensions='3D'; c.bevel_depth=.016; s=c.splines.new('POLY'); s.points.add(1); s.points[0].co=(XB(0),-.36,L0,1); s.points[1].co=(XB(n-1),-.36,L0,1); c.materials.append(glow); LV=link('lv',c)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.11); MK=bpy.context.object; MK.data.materials.append(glow)
M11=text('−11%',1.0,.12,red,.03,10); M2=dress(man('shock'),'shock'); M3=dress(man('look'),'look')
for m in(M2,M3): m.scale=(.72,)*3
TB=[None]*n; ta,tb=13.55,16.15
for k in range(n): TB[k]=ta-.1 if k==0 else (mix(ta,tb-.35,k/K0) if k<=K0 else mix(16.75,18.95,sm((k-K0)/(n-1-K0))*.5+.5*(k-K0)/(n-1-K0)))
C4=(11.86,13.50,14.86,16.50,17.62,18.62); HT=[0]; VL=[0]
def cam_(loc,to,roll=0):
    d=(Vector(loc)-Vector(to)).length*.0035; t=HT[0]; look((loc[0]+d*math.sin(t*2.3),loc[1],loc[2]+d*math.sin(t*3.1+1)),to,roll+.004*math.sin(t*1.9))
RGT=Vector((1,0,0))
MOV=[x[0] for x in SL]+[B,M1,M2,M3,LN,LT,R1,R2,NU,X1,X2,TI,HP,MK,M11,LV,C,gr]+[x[0] for x in ST+CL+MT]+MP+IR+[b[0] for b in BR]
Qz=lambda *e:Euler(e).to_quaternion()
def pose(t):
    HT[0]=t
    for o in MOV:
        if o is not C: o.location=OFF
    s1=t<T1; s2=T1<=t<T2; s3=T2<=t<T3; s5=T3<=t<T4; s4=t>=T4
    if not s3 and not s1: gr.location=(0,0,0)
    if s2 or s4 or s5:
        for o,x,y,z in SL:
            if t<C4[5]: o.location=(x,y,z)
        for o,x,y,z,a in MT: o.location=(x+.25*math.sin(t*.7+a),y+.2*math.cos(t*.5+a),(z+.16*t)%9+.05)
    if s1:
        p=t/T1
        for o,x,y,z,v in ST: o.location=(((x-v*t+10)%20)-10,y,z)
        for o,x,y,z,v,r in CL: o.location=(((x-v*t+17)%34)-17,y,z)
        sc_=.62; B.scale=(sc_,)*3; q=Qz(.10*math.sin(t*2.1)+.05,-.05+.05*math.sin(t*1.7),.04*math.sin(t*1.3)); B.rotation_quaternion=q; B.location=Vector((0,0,1.6+.06*math.sin(t*2.6)))-q@Vector((4.3*sc_,0,0))
        if t<1.55:
            e=ease(t/1.9); a=mix(-.62,-1.50,e); r=mix(3.3,9.2,e); cam_((r*math.cos(a),r*math.sin(a),1.6+mix(.30,.85,sm(t/1.55))),(mix(1.4,.1,e),0,mix(1.75,1.50,e)),mix(-.18,.04,sm(t/1.55)))
        else:
            k=(t-1.55)/1.55; cam_((mix(-6.3,-4.7,ease(k)),mix(-2.5,-1.35,sm(k)),mix(2.9,2.35,sm(k))),(mix(0,1.3,sm(k)),0,1.5),mix(.14,-.05,sm(k)))
        for o,*_ in CL: o.rotation_euler=(C.location-o.location).to_track_quat('Z','Y').to_euler()
    elif s2:
        u=t-T1; TL=.34; z=max(0,4.2*(1-(u/TL)**2)) if u<TL else .05*abs(math.sin((u-TL)*16))*math.exp(-6*(u-TL)); w=u-TL
        B.scale=(.92,)*3; B.location=(0,0,z+.02); B.rotation_quaternion=Qz(0,0,-.55+.16*u)@Qz(0,-math.pi/2,0)
        M1.location=(1.75,-.9,0); M1.rotation_euler=(0,0,-1.0)
        hg=8.25*.92*sm((u-.52)/.55); LN.location=(-1.45,-.3,max(.02,hg/2)); LN.scale=(1,1,max(.04,hg)); LT.location=(-1.45,-.3,max(.04,hg))
        if w>0:
            for R,sp,dl in((R1,7,0),(R2,5,.12)):
                q=ease((w-dl)/1.2) if w>dl else 0
                if q>0: R.location=(0,0,.02); rr=.6+sp*q; R.scale=(rr,rr,max(.05,1-q))
        sh=.16*math.exp(-8*w)*math.sin(70*w) if w>0 else 0
        if u<.72: k=u/.72; cam_((mix(-2.7,-2.3,k),mix(-4.9,-4.3,k),.32),(.15,0,mix(3.4,2.3,ease(u/.36))+sh),.10)
        elif u<1.75: k=(u-.72)/1.03; a=mix(-1.98,-1.66,sm(k)); rr=mix(13.2,15.4,ease(k)); cam_((rr*math.cos(a),rr*math.sin(a),mix(1.3,2.3,sm(k))),(0,0,3.60),0)
        else: k=(u-1.75)/1.21; cam_((mix(4.3,3.7,sm(k)),mix(-6.0,-5.5,sm(k)),mix(.55,1.0,sm(k))),(mix(.95,.85,k),0,mix(2.6,3.2,ease(k))),mix(-.08,-.02,k))
    elif s3:
        u=t-T2
        for o in MP: o.location=(0,0,0)
        h=mix(.0,.20,ease((u-.05)/.5)); 
        for o in IR: o.location=(0,0,h+.03)
        TI.location=(.10,.30,h+.25); TI.rotation_euler=(.0,0,0)
        HPz=mix(7,h+.2,min(1,(u-.25)/.45)); hx,hy=-.30,-.28
        if .25<u<.70: HP.location=(hx-(HPz-.4)*.35,hy+(HPz-.4)*.5,HPz)
        w=u-.70
        if w>0:
            HP.location=(hx,hy,h+.2); k=1.4+.9*math.exp(-5*w)+.25*math.sin(w*9); HP.scale=(k,)*3
            for R,dl in((R1,0),(R2,.30)):
                q=ease((w-dl)/1.1) if w>dl else 0
                if q>0: R.location=(hx,hy,h+.24); rr=.1+2.0*q; R.scale=(rr,rr,max(.05,1-q))
        else: HP.scale=(1,)*3
        e=ease(u/1.5); sh=.05*math.exp(-8*w)*math.sin(70*w) if w>0 else 0
        if u<.70: k=u/.70; cam_((mix(-.9,0,ease(k)),mix(-5.6,-2.6,ease(k)),mix(11.5,8.0,ease(k))),(.05,mix(-.4,0,ease(k)),.1),mix(.22,.04,ease(k)))
        else: k=w/1.08; cam_((mix(-2.9,-2.0,ease(k)),mix(-4.1,-4.7,ease(k)),mix(3.3,4.2,ease(k))),(mix(-.10,.05,ease(k)),-.10,.15+sh),mix(-.10,-.02,k))
    elif s5:
        u=t-T3; e=ease(u/.7); B0_=Qz(math.pi/2,0,0); q0=Qz(0,0,mix(-2.6,-.30+.14*u,e))@B0_; NU.location=(0,0,2.0+mix(1.4,0,e)+.04*math.sin(t*2)); NU.rotation_quaternion=q0
        for X,an,tt in((X1,math.pi/4,T3+1.72),(X2,-math.pi/4,T3+1.90)):
            d=t-tt
            if d>-.12:
                g=ease((d+.12)/.12) ; X.rotation_quaternion=q0@Qz(0,0,an); X.location=NU.location+q0@Vector((0,0,mix(4.5,.36 if X is X1 else .40,g)))
        d=t-(T3+1.72); sh=.07*math.exp(-9*d)*math.sin(70*d) if d>0 else 0
        if u<.92: k=u/.92; cam_((mix(-2.1,1.3,sm(k)),mix(-3.5,-3.9,k),mix(1.1,2.6,sm(k))),(mix(-.15,.1,k),0,2.05),mix(.20,-.06,sm(k)))
        else: k=(u-.92)/1.46; r=mix(9.3,8.2,ease(k)); a=mix(-1.80,-1.50,sm(k)); cam_((r*math.cos(a),r*math.sin(a),mix(1.5,2.3,sm(k))),(0,0,1.95+sh),0)
    else:
        for k,(o,h) in enumerate(BR):
            d=t-TB[k]
            if k==0: d=t-(T4+.35)
            if d<=0: continue
            e=ease(d/.42); ov=1+.10*math.sin(min(1,d/.42)*math.pi); o.location=(XB(k),0,0); o.scale=(1,1,max(.01,h*e*ov))
        j=max([k for k in range(n) if t>=TB[k]],default=0); a_=min(n-1,j+1); g=0 if a_==j else max(0,min(1,(t-TB[j])/max(.001,TB[a_]-TB[j]))); 
        if t>T4+.6: MK.location=(mix(XB(j),XB(a_),g),-.05,mix(ZH(V[j]),ZH(V[a_]),g)+.20)
        xm=mix(XB(j),XB(a_),g); VL[0]=mix(V[j],V[a_],g)
        sd=t>14.86 and t<18.2
        (M2 if sd else M3).location=(XB(0)-.12+(1.5 if t>C4[5] else 0),-1.75,0); (M2 if sd else M3).rotation_euler=(0,0,2.75 if C4[0]<=t<C4[1] else 2.5 if not sd else .2)
        d=t-15.05
        if 0<d<1.45:
            q=ease(d/.35)*(1-ease((d-3)/.25)); ov=1+.12*math.sin(min(1,d/.45)*math.pi); M11.location=(XB(0)+1.35,.1,mix(-.9,5.75,q)); M11.scale=(.95*ov,)*3; M11.rotation_euler=(math.pi/2-.05,0,mix(-.5,-.04,ease(d/.6)))
        d=t-18.55
        if d>0: LV.location=(0,0,0)
        LV.data.bevel_factor_end=max(.001,min(1,ease(d/.5))) if d>0 else .001
        u=t-T4; x0=XB(0); q=lambda a,b:max(0,min(1,(t-a)/(b-a))); mz=MK.location.z
        if t<C4[0]: k=q(T4,C4[0]); cam_((x0+mix(-1.9,-2.7,ease(k)),mix(-4.9,-11.0,ease(k)),mix(.55,1.5,sm(k))),(x0+.35,0,mix(1.6,4.5,ease(k))),mix(.10,0,ease(k)))
        elif t<C4[1]: k=q(C4[0],C4[1]); cam_((x0+mix(-1.25,-.80,sm(k)),mix(-4.35,-3.95,k),mix(1.25,1.60,sm(k))),(x0+.12,0,mix(2.1,2.55,sm(k))),mix(-.07,0,k))
        elif t<C4[2]: k=q(C4[1],C4[2]); cam_((x0+mix(-2.2,-.5,sm(k)),mix(-5.0,-5.9,k),mix(8.6,7.4,sm(k))),(x0+mix(.25,.75,k),0,mix(5.3,4.5,sm(k))),mix(-.12,-.02,k))
        elif t<C4[3]: k=q(C4[2],C4[3]); a=mix(-1.90,-1.66,sm(k)); r=mix(13.2,14.4,ease(k)); cam_((x0+1.0+r*math.cos(a),r*math.sin(a),mix(1.9,2.6,k)),(x0+1.0,0,4.6),0)
        elif t<C4[4]: k=q(C4[3],C4[4]); cam_((xm+mix(2.6,2.0,sm(k)),mix(-6.4,-7.2,k),mix(7.6,6.9,sm(k))),(xm+mix(-.7,-.9,k),0,4.7),mix(.10,.03,k))
        elif t<C4[5]: k=q(C4[4],C4[5]); cam_((xm-mix(3.9,3.1,sm(k)),mix(-3.6,-4.5,k),mix(.55,1.1,k)),(xm-.25,0,mix(4.3,4.7,k)),mix(-.14,-.05,k))
        else: k=q(C4[5],E); cam_((mix(-4.0,-.3,ease(k*1.1)),mix(-17.2,-18.8,ease(k*1.1)),mix(3.0,4.2,ease(k))),(0,0,4.25),0)
    cam.dof.aperture_fstop=4 if s1 else (8 if s2 or s4 else 5.6)
CUT=(1.55,T1,T1+.72,T1+1.75,T2,T2+.70,T3,T3+.92,T4)+C4
def snap(): return [(o.location.copy(),(o.rotation_quaternion if o.rotation_mode=='QUATERNION' else o.rotation_euler).copy(),o.scale.copy()) for o in MOV]
def key2(f,t):
    cut=any(t<c<=t+1/FPS for c in CUT); pose(t); a=snap(); fd=cam.dof.focus_distance
    if cut: b=a
    else: pose(t+1/FPS); b=snap(); pose(t)
    for o,x,y in zip(MOV,a,b):
        rp='rotation_quaternion' if o.rotation_mode=='QUATERNION' else 'rotation_euler'
        if (x[0]-y[0]).length>6: y=x
        o.animation_data_clear()
        if x==y: o.location=x[0]; setattr(o,rp,x[1]); o.scale=x[2]; continue
        for fr,s in((f,x),(f+1,y)):
            o.location=s[0]; setattr(o,rp,s[1]); o.scale=s[2]
            for k in('location',rp,'scale'): o.keyframe_insert(k,frame=fr)
        for fc in o.animation_data.action.layers[0].strips[0].channelbags[0].fcurves:
            for kp in fc.keyframe_points: kp.interpolation='LINEAR'
    cam.dof.focus_distance=fd
from bpy_extras.object_utils import world_to_camera_view as wc
sc.render.use_motion_blur=True; sc.render.motion_blur_shutter=.45
def main(fs,out):
    os.makedirs(out,exist_ok=True)
    for f in fs:
        if os.path.exists(f'{out}/{f:04d}.png') and not os.environ.get('RE'): continue
        t=f/FPS; q=time.time(); key2(f,t); sc.frame_set(f); sc.render.filepath=f'{out}/{f:04d}.png'; bpy.ops.render.render(write_still=True)
        o=MK if t>=T4 else LT; p=wc(sc,C,o.matrix_world.to_translation()); p2=wc(sc,C,Vector((XB(n-1),0,ZH(V[-1])))); p3=wc(sc,C,Vector((XB(0),0,L0))); print('F',f,round(time.time()-q,1),round(p.x,3),round(1-p.y,3),round(p2.x,3),round(1-p2.y,3),round(p3.x,3),round(1-p3.y,3),round(VL[0]),flush=True)
a=sys.argv; main(eval(a[1]),a[2])
