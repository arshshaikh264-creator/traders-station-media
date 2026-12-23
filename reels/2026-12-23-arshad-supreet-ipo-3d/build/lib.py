import bpy,math,random,os,sys,numpy as np
from mathutils import Vector,Matrix
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H)
FPS=30;TR=[]
def lin(h):
    if not isinstance(h,str): return tuple(h)
    h=h.lstrip('#');r=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple(x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4 for x in r)
RED='#E10600';SIL='#C8CBD0';INK='#0B0E16';CHAR='#24262C';IV='#EFE9DD';GOLD='#E0A33A';GRN='#12B866';NAVY='#1C2F6B';ORG='#FF4A12'
def ease(a,b,t,k=3):
    x=min(1,max(0,(t-a)/(b-a)));return 1-(1-x)**k
def io(a,b,t): x=min(1,max(0,(t-a)/(b-a)));return x*x*(3-2*x)
def back(a,b,t,s=1.6): x=min(1,max(0,(t-a)/(b-a)))-1;return 1+(s+1)*x**3+s*x*x
def lerp(a,b,x): return a+(b-a)*x
S=None
def reset(world='#05070d',ws=1.,top=None):
    global S
    bpy.ops.wm.read_factory_settings(use_empty=True);TR.clear();MC.clear();S=bpy.context.scene
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;nt=w.node_tree;bg=nt.nodes['Background'];bg.inputs[1].default_value=ws
    if top:
        tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');r=nt.nodes.new('ShaderNodeValToRGB')
        nt.links.new(tc.outputs['Generated'],sp.inputs[0]);nt.links.new(sp.outputs['Z'],r.inputs[0]);nt.links.new(r.outputs[0],bg.inputs[0])
        e=r.color_ramp.elements;e[0].position=.0;e[0].color=(*lin(world),1);e[1].position=.45;e[1].color=(*lin(top),1)
    else: bg.inputs[0].default_value=(*lin(world),1)
    return S
MC={}
def mat(col=IV,ro=.45,me=0,em=0,tr=0,coat=0,ior=1.45,alpha=1,key=None):
    k=key or(col,ro,me,em,tr,coat,alpha)
    if k in MC: return MC[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];c=(*lin(col),1);i=p.inputs
    i['Base Color'].default_value=c;i['Roughness'].default_value=ro;i['Metallic'].default_value=me;i['IOR'].default_value=ior
    if em: i['Emission Color'].default_value=c;i['Emission Strength'].default_value=em
    if tr: i['Transmission Weight'].default_value=tr
    if coat: i['Coat Weight'].default_value=coat;i['Coat Roughness'].default_value=.05
    if alpha<1: i['Alpha'].default_value=alpha
    MC[k]=m;return m
def img(name,ro=.4,em=0,coat=0):
    k=('img',name,ro,em,coat)
    if k in MC: return MC[k]
    m=bpy.data.materials.new(name);m.use_nodes=True;nt=m.node_tree;p=nt.nodes['Principled BSDF'];n=nt.nodes.new('ShaderNodeTexImage');n.image=bpy.data.images.load(f'{H}/tex/{name}.png',check_existing=True);n.extension='EXTEND'
    p.inputs['Roughness'].default_value=ro;p.inputs['Coat Weight'].default_value=coat
    if em: p.inputs['Base Color'].default_value=(0,0,0,1);nt.links.new(n.outputs[0],p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=em
    else: nt.links.new(n.outputs[0],p.inputs['Base Color'])
    MC[k]=m;return m
def obj(me,m=None,loc=(0,0,0),rot=(0,0,0),sc=None,par=None,smooth=False):
    o=bpy.data.objects.new('o',me);S.collection.objects.link(o);o.location=loc;o.rotation_euler=rot
    if sc is not None:o.scale=(sc,)*3 if isinstance(sc,(int,float)) else sc
    if m is not None and hasattr(me,'materials') and not me.materials: me.materials.append(m)
    if par:o.parent=par
    if smooth and hasattr(me,'shade_smooth'):me.shade_smooth()
    return o
def empty(loc=(0,0,0),par=None,rot=(0,0,0)): return obj(None,None,loc,rot,par=par)
def mesh(v,f,uv=None):
    me=bpy.data.meshes.new('m');me.from_pydata([tuple(map(float,x)) for x in v],[],[tuple(map(int,x)) for x in f])
    if uv is not None:
        l=me.uv_layers.new();
        for i,u in enumerate(uv): l.data[i].uv=u
    me.update();return me
def box(sz,m,loc=(0,0,0),rot=(0,0,0),bev=.0,par=None,seg=3):
    x,y,z=[a/2 for a in sz];v=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)];o=obj(mesh(v,f),m,loc,rot,par=par)
    if bev: b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=seg;o.data.shade_smooth();b.harden_normals=True
    return o
def lathe(prof,m,loc=(0,0,0),rot=(0,0,0),n=64,par=None,sc=None,smooth=True):
    v=[];f=[]
    for r,z in prof:
        for i in range(n): a=2*math.pi*i/n;v.append((r*math.cos(a),r*math.sin(a),z))
    for j in range(len(prof)-1):
        for i in range(n): k=(i+1)%n;f.append((j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i))
    o=obj(mesh(v,f),m,loc,rot,sc,par)
    if smooth: o.data.shade_smooth()
    return o
def cyl(r,h,m,loc=(0,0,0),rot=(0,0,0),n=48,par=None,bev=None):
    b=min(r,h)*.06 if bev is None else bev;z=h/2
    p=[(0,-z),(r-b,-z),(r-b*.3,-z+b*.3),(r,-z+b),(r,z-b),(r-b*.3,z-b*.3),(r-b,z),(0,z)]
    o=lathe(p,m,loc,rot,n,par,smooth=False);me=o.data
    s=[abs(q.normal.z)<.98 for q in me.polygons];me.polygons.foreach_set('use_smooth',s);return o
def tube(pts,r,m,par=None,cyc=False,loc=(0,0,0),rot=(0,0,0)):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4;s=c.splines.new('POLY');s.points.add(len(pts)-1);s.use_cyclic_u=cyc;s.use_smooth=True
    for i,p in enumerate(pts): s.points[i].co=(*p,1)
    return obj(c,m,loc,rot,par=par)
def ring(R,r,m,loc=(0,0,0),rot=(0,0,0),par=None,n=64): return tube([(R*math.cos(2*math.pi*i/n),R*math.sin(2*math.pi*i/n),0) for i in range(n)],r,m,par,True,loc,rot)
def ball(r,m,loc=(0,0,0),par=None,n=24,sc=None):
    return lathe([(r*math.sin(math.pi*i/(n//2)),-r*math.cos(math.pi*i/(n//2))) for i in range(n//2+1)],m,loc,n=n,par=par,sc=sc)
def plane(w,h,m,loc=(0,0,0),rot=(0,0,0),par=None):
    """image plane in XZ facing -Y"""
    x,z=w/2,h/2;return obj(mesh([(-x,0,-z),(x,0,-z),(x,0,z),(-x,0,z)],[(0,1,2,3)],[(0,0),(1,0),(1,1),(0,1)]),m,loc,rot,par=par)
FN={}
def text(s,size,m,loc=(0,0,0),rot=(math.pi/2,0,0),ex=.0,bev=.0,par=None,al='CENTER',w=900,space=1):
    c=bpy.data.curves.new('t','FONT');c.body=s;c.size=size;c.extrude=ex;c.bevel_depth=bev;c.bevel_resolution=2;c.align_x=al;c.align_y='CENTER';c.space_character=space
    c.font=bpy.data.fonts.load(f'{H}/fonts/M{w}.ttf',check_existing=True)
    if ex<.018: return obj(c,m,loc,rot,par=par)
    col=m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value;c.offset=-bev*.6
    o=obj(c,mat(tuple(x*.16 for x in col[:3]),.3,.5),loc,rot,par=par);f=c.copy();f.materials.clear();f.extrude=0;f.bevel_depth=0;f.offset=-bev*.3;obj(f,m,(0,0,ex+bev+size*.004),par=o);return o
def aim(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def area(loc,tgt,e,size=1,col='#ffffff',sy=None):
    d=bpy.data.lights.new('a','AREA');d.energy=e;d.size=size;d.color=lin(col)
    if sy: d.shape='RECTANGLE';d.size_y=sy
    o=obj(d);o.location=loc;aim(o,tgt);return o
def point(loc,e,r=.05,col='#ffffff'): d=bpy.data.lights.new('p','POINT');d.energy=e;d.shadow_soft_size=r;d.color=lin(col);return obj(d,loc=loc)
class Cam:
    def __init__(s,lens=50,f=2.8):
        s.d=bpy.data.cameras.new('c');s.o=obj(s.d);S.camera=s.o;s.d.lens=lens;s.d.sensor_fit='VERTICAL';s.d.sensor_height=36;s.d.dof.use_dof=True;s.d.dof.aperture_fstop=f;s.d.clip_end=500;s.d.clip_start=.01;TR.append(s.o)
    def at(s,loc,tgt,focus=None,roll=0):
        s.o.location=loc;q=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y')
        s.o.rotation_euler=(q@Matrix.Rotation(math.radians(roll),3,'Z').to_quaternion()).to_euler()
        s.d.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length
def mv(o): TR.append(o);return o
def shake(t,a=.004): return Vector((a*math.sin(t*2.1),a*math.sin(t*1.7+1),a*math.sin(t*2.6+2)))
def multi(objs):  # dup helper: linked duplicates
    pass
def dup(o,loc,rot=None,sc=None,par=None):
    n=o.copy();S.collection.objects.link(n);n.location=loc
    if rot is not None:n.rotation_euler=rot
    if sc is not None:n.scale=(sc,)*3 if isinstance(sc,(int,float)) else sc
    if par:n.parent=par
    return n
def quads(items,m):
    """many XZ quads facing -Y in one mesh: (x,y,z,w,h)"""
    v=[];f=[]
    for x,y,z,w,h in items: n=len(v);v+=[(x-w/2,y,z-h/2),(x+w/2,y,z-h/2),(x+w/2,y,z+h/2),(x-w/2,y,z+h/2)];f.append((n,n+1,n+2,n+3))
    return obj(mesh(v,f),m)
def phone(par=None,scr='ph1'):
    e=empty(par=par);W,HH=.78,1.62
    box((W,.085,HH),mat('#1b1c20',.25,.9),bev=.04,par=e,seg=4).modifiers[0].limit_method='NONE'
    p=plane(W*.93,HH*.955,img(scr,em=1.05),(0,-.0445,0),par=e)
    box((W*.99,.004,HH*.99),mat('#050608',.1),(0,-.0422,0),par=e)
    return e,p
