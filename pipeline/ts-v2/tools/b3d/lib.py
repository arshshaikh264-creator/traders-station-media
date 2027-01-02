import bpy,math,random,sys,os,time,json,addon_utils
from mathutils import Vector,Matrix,Euler
bpy.ops.wm.read_factory_settings(use_empty=True); addon_utils.enable('cycles')
sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'
NAVY=(.0020,.0085,.0185)
def nodes(m): return m.node_tree.nodes,m.node_tree.links
def find(m,t): return next(x for x in m.node_tree.nodes if x.type==t)
def mat(n,col,metal=0,rough=.5,em=None,es=0,coat=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=find(m,'BSDF_PRINCIPLED'); i=b.inputs
    i['Base Color'].default_value=(*col,1); i['Metallic'].default_value=metal; i['Roughness'].default_value=rough; i['Coat Weight'].default_value=coat; i['Coat Roughness'].default_value=.08
    if em: i['Emission Color'].default_value=(*em,1); i['Emission Strength'].default_value=es
    return m
def bumpnoise(m,scale,strength,dist,detail=6,stretch=(1,1,1),rough=None):
    N,L=nodes(m); b=find(m,'BSDF_PRINCIPLED'); c=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=detail
    L.new(c.outputs['Object'],mp.inputs[0]); L.new(mp.outputs[0],n.inputs['Vector']); p=N.new('ShaderNodeBump'); p.inputs['Strength'].default_value=strength; p.inputs['Distance'].default_value=dist; L.new(n.outputs[0],p.inputs['Height']); L.new(p.outputs[0],b.inputs['Normal'])
    if rough:
        r=N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value=rough[0]; r.inputs['To Max'].default_value=rough[1]; L.new(n.outputs[0],r.inputs['Value']); L.new(r.outputs[0],b.inputs['Roughness'])
# clean bullion: fine cast texture only, no stains
gold=mat('gold',(1.0,.50,.125),1,.19); bumpnoise(gold,34,.10,.004,3)
stamp=mat('stamp',(.90,.38,.07),1,.28)
white=mat('white',(.62,.68,.76),0,.42,coat=.3)
red=mat('red',(.70,.006,.006),0,.34,(1,.008,.004),.28,coat=.25)
glow=mat('glow',(1,.6,.3),0,.5,(1,.50,.18),11)
streak=mat('streak',(.6,.8,1),0,.5,(.42,.68,1),3.2)
dust=mat('dust',(.42,.33,.25),0,.95); 
N,L=nodes(dust); o_=find(dust,'OUTPUT_MATERIAL'); b=find(dust,'BSDF_PRINCIPLED'); lw=N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; mr=N.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'; mr.inputs['From Min'].default_value=.05; mr.inputs['From Max'].default_value=.75; mr.inputs['To Min'].default_value=.42; mr.inputs['To Max'].default_value=0; L.new(lw.outputs['Facing'],mr.inputs['Value']); DA=N.new('ShaderNodeMath'); DA.operation='MULTIPLY'; DA.inputs[1].default_value=1; L.new(mr.outputs[0],DA.inputs[0]); tr=N.new('ShaderNodeBsdfTransparent'); mx=N.new('ShaderNodeMixShader'); L.new(DA.outputs[0],mx.inputs[0]); L.new(tr.outputs[0],mx.inputs[1]); L.new(b.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o_.inputs[0])
ember=mat('ember',(1,.5,.1),0,.5,(1,.50,.12),9)
# world: camera sees navy, metal sees a studio
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; N,L=nodes(W); bg=find(W,'BACKGROUND'); out=find(W,'OUTPUT_WORLD')
bg.inputs[0].default_value=(*NAVY,1)
b2=N.new('ShaderNodeBackground'); tc=N.new('ShaderNodeTexCoord'); sx=N.new('ShaderNodeSeparateXYZ'); rp=N.new('ShaderNodeValToRGB'); mr=N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=-1
L.new(tc.outputs['Generated'],sx.inputs[0]); L.new(sx.outputs[2],mr.inputs['Value']); L.new(mr.outputs[0],rp.inputs[0]); L.new(rp.outputs[0],b2.inputs[0])
e=rp.color_ramp.elements; e[0].position=.0; e[0].color=(.010,.008,.008,1); e[1].position=1; e[1].color=(.05,.09,.15,1)
for p,c in((.49,(.012,.011,.013,1)),(.53,(.34,.19,.10,1)),(.60,(.10,.09,.10,1)),(.74,(.03,.05,.08,1)),(.86,(.42,.50,.62,1)),(.93,(.20,.27,.38,1))): q=e.new(p); q.color=c
lp=N.new('ShaderNodeLightPath'); mx=N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Camera Ray'],mx.inputs[0]); L.new(b2.outputs[0],mx.inputs[1]); L.new(bg.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],out.inputs[0])
# floor: dark polished slabs that melt into the background
ground=mat('ground',(.030,.029,.033),0,.26); N,L=nodes(ground); b=find(ground,'BSDF_PRINCIPLED'); o_=find(ground,'OUTPUT_MATERIAL')
c=N.new('ShaderNodeTexCoord'); br=N.new('ShaderNodeTexBrick'); br.offset=0; br.inputs['Scale'].default_value=1; br.inputs['Brick Width'].default_value=2.4; br.inputs['Row Height'].default_value=2.4; br.inputs['Mortar Size'].default_value=.012; br.inputs['Mortar Smooth'].default_value=.3
for k,v in(('Color1',(.032,.031,.036,1)),('Color2',(.024,.024,.029,1)),('Mortar',(.004,.004,.005,1))): br.inputs[k].default_value=v
L.new(c.outputs['Object'],br.inputs['Vector']); L.new(br.outputs['Color'],b.inputs['Base Color'])
n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=1.1; n.inputs['Detail'].default_value=7; L.new(c.outputs['Object'],n.inputs['Vector']); r=N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.3; r.inputs['From Max'].default_value=.7; r.inputs['To Min'].default_value=.16; r.inputs['To Max'].default_value=.38; L.new(n.outputs[0],r.inputs['Value']); L.new(r.outputs[0],b.inputs['Roughness'])
bp=N.new('ShaderNodeBump'); bp.invert=True; bp.inputs['Strength'].default_value=.5; bp.inputs['Distance'].default_value=.02; L.new(br.outputs['Fac'],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(*NAVY,1); cd=N.new('ShaderNodeCameraData'); mr=N.new('ShaderNodeMapRange'); mr.interpolation_type='SMOOTHSTEP'; mr.inputs['From Min'].default_value=7; mr.inputs['From Max'].default_value=27; L.new(cd.outputs['View Distance'],mr.inputs['Value']); mx=N.new('ShaderNodeMixShader'); L.new(mr.outputs[0],mx.inputs[0]); L.new(b.outputs[0],mx.inputs[1]); L.new(em.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o_.inputs[0])
def link(n,me,m=None):
    o=bpy.data.objects.new(n,me); sc.collection.objects.link(o)
    if m: me.materials.append(m)
    return o
S=80; me=bpy.data.meshes.new('g'); me.from_pydata([(-S,-S,0),(S,-S,0),(S,S,0),(-S,S,0)],[],[(0,1,2,3)]); gr=link('ground',me,ground)
def area(loc,to,size,col,e,sy=None):
    l=bpy.data.lights.new('l','AREA'); l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    l.color=col; l.energy=e; o=link('l',l); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
key=area((-5,-5,8),(0,0,1.5),5,(.72,.86,1),950)
rim=area((6,6,5),(0,0,1.5),4,(1,.46,.17),1150)
kick=area((-7,5,3),(0,0,1.8),3,(1,.55,.26),420)
fill=area((2,-10,3),(0,0,1.6),1.2,(.85,.92,1),330,5)
rc=bpy.data.collections.new('nofloor'); sc.collection.children.link(rc)
FL=bpy.data.collections.new('floor'); FL.objects.link(gr)
for l in(rim,kick):
    l.light_linking.receiver_collection=FL
    for ch in FL.collection_objects: ch.light_linking.link_state='EXCLUDE'
F=bpy.data.fonts.load('/usr/share/fonts/opentype/inter/Inter-Black.otf')
def text(s,size,ext,m,bev=.006,res=4):
    c=bpy.data.curves.new('t','FONT'); c.body=s; c.size=size; c.extrude=ext; c.bevel_depth=bev; c.bevel_resolution=2; c.resolution_u=res; c.align_x='CENTER'; c.align_y='CENTER'; c.font=F; c.materials.append(m); return link('t',c)
def tomesh(o,M=None):
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(M or o.matrix_world); bpy.data.objects.remove(o); return me
def joined(ms):
    obs=[link('j',m) for m in ms]
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]; bpy.ops.object.join(); o=bpy.context.object; me=o.data; bpy.data.objects.remove(o); return me
def barmesh(detail=True):
    X,Y,H=1.0,.46,.30; s=.80; v=[(-X,-Y,-H),(X,-Y,-H),(X,Y,-H),(-X,Y,-H),(-X*.92,-Y*s,H),(X*.92,-Y*s,H),(X*.92,Y*s,H),(-X*.92,Y*s,H)]
    me=bpy.data.meshes.new('bar'); me.from_pydata(v,[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); me.update(); me.materials.append(gold); o=link('b',me)
    import bmesh
    bm=bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); f=max(bm.faces,key=lambda f:f.calc_center_median().z)
    bmesh.ops.inset_region(bm,faces=[f],thickness=.055,depth=0); r=bmesh.ops.inset_region(bm,faces=[f],thickness=.022,depth=-.028); bm.to_mesh(me); bm.free()
    b=o.modifiers.new('b','BEVEL'); b.width=.030; b.segments=5; b.limit_method='ANGLE'; b.angle_limit=.5; b.harden_normals=False
    bpy.context.view_layer.update(); m0=tomesh(o,Matrix()); [setattr(p,'use_smooth',True) for p in m0.polygons]
    parts=[m0]
    def T(s,size,ext,loc,rot,bev=.005):
        t=text(s,size,ext,stamp,bev); t.location=loc; t.rotation_euler=rot; bpy.context.view_layer.update(); parts.append(tomesh(t))
    a=math.pi/2-math.atan2(.46*.2,.6)
    yz=.278
    if detail:
        T('SONA',.33,.010,(-.34,.02,yz),(0,0,0)); T('999.9',.21,.008,(.48,.11,yz),(0,0,0)); T('FINE GOLD',.085,.006,(.48,-.05,yz),(0,0,0),.002); T('No. 310276',.085,.006,(.48,-.19,yz),(0,0,0),.002)
    T('999.9',.25,.010,(0,-.417,0),(a,0,0),.004)
    m=joined(parts); m.set_sharp_from_angle(angle=.6); return m
cam=bpy.data.cameras.new('c'); cam.sensor_fit='VERTICAL'; cam.sensor_height=36; cam.lens=42; C=link('c',cam); sc.camera=C; C.rotation_mode='QUATERNION'; cam.dof.use_dof=True
def look(loc,to,roll=0,f=None):
    C.location=loc; q=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y'); C.rotation_quaternion=(q.to_matrix().to_4x4()@Matrix.Rotation(roll,4,'Z')).to_quaternion(); cam.dof.focus_distance=f or (Vector(to)-Vector(loc)).length
def torus(r,th,m):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=th,major_segments=128,minor_segments=8); o=bpy.context.object; o.data.materials.append(m); return o
def man(pose):   # smooth statue made from merged round parts
    P=[]
    def cap(a,b,r1,r2=None):
        r2=r2 or r1; a,b=Vector(a),Vector(b); n=14
        for i in range(n+1):
            k=i/n; bpy.ops.mesh.primitive_ico_sphere_add(radius=r1+(r2-r1)*k,subdivisions=2,location=a.lerp(b,k)); P.append(bpy.context.object)
    def el(c,s): bpy.ops.mesh.primitive_ico_sphere_add(radius=1,subdivisions=3,location=c,scale=s); P.append(bpy.context.object)
    for s in(-1,1):
        cap((s*.095,0,.90),(s*.12,0,.50),.088,.062); cap((s*.12,0,.50),(s*.135,.015,.09),.060,.040); el((s*.14,-.055,.045),(.046,.115,.045))
        sh=(s*.205,0,1.40); cap((s*.10,0,1.42),sh,.07,.068)
        if pose=='look': el_=(s*.285,.02,1.13); ha=(s*.25,-.10,.90) if s<0 else (s*.18,-.23,1.20)
        else: el_=(s*.40,-.05,1.52); ha=(s*.135,-.05,1.70)
        cap(sh,el_,.055,.044); cap(el_,ha,.042,.032); el(ha,(.040,.050,.058))
    el((0,0,1.28),(.185,.115,.20)); el((0,0,1.08),(.145,.10,.17)); el((0,0,.94),(.160,.112,.12)); cap((0,0,1.42),(0,-.005,1.56),.058,.052)
    el((0,-.015,1.685),(.088,.104,.122)); el((0,-.118,1.672),(.014,.022,.022)); el((0,.012,1.735),(.094,.104,.090))
    for o in bpy.context.selected_objects: o.select_set(False)
    for o in P: o.select_set(True)
    bpy.context.view_layer.objects.active=P[0]; bpy.ops.object.join(); o=bpy.context.object; m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.011; m.use_smooth_shade=True; q=o.modifiers.new('s','SMOOTH'); q.iterations=9; q.factor=.6
    bpy.context.view_layer.update(); mm=tomesh(o,o.matrix_world); mm.materials.clear(); mm.materials.append(white); return link('man',mm)
ease=lambda p:1-(1-max(0,min(1,p)))**3
sm=lambda p:(lambda p:p*p*(3-2*p))(max(0,min(1,p)))
mix=lambda a,b,p:a+(b-a)*p
random.seed(4)
