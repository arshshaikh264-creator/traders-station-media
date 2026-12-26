"""Free glossy 3D cover objects made in Blender (Cycles). usage: python3 c3d.py <scene> out.png [samples]"""
import bpy,sys,math,random
from mathutils import Vector
FONT='/home/user/arshad/r74/web/fonts/Inter-Black.otf'
def reset(w=1080,h=1180,spl=64):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=spl
    s.cycles.use_denoising=True; s.cycles.max_bounces=6; s.render.film_transparent=True; s.render.resolution_x=w; s.render.resolution_y=h; s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.exposure=-.35
    W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.02,.03,.025,1); return s
_m={}
def mat(n,c,metal=0,rough=.25,emit=0,coat=0,tr=0):
    k=(n,c); m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; I=b.inputs
    I['Base Color'].default_value=(*c,1); I['Metallic'].default_value=metal; I['Roughness'].default_value=rough; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.05
    if emit: I['Emission Color'].default_value=(*c,1); I['Emission Strength'].default_value=emit
    if tr: I['Transmission Weight'].default_value=tr
    return m
def par(o,p):
    if p: o.parent=p
    return o
def box(x,y,z,sx,sy,sz,m,bev=.05,p=None,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=rot); o=bpy.context.object; o.scale=(sx,sy,sz); bpy.ops.object.transform_apply(location=False,rotation=False)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=5
    o.data.materials.append(m); 
    for f in o.data.polygons: f.use_smooth=True
    n=o.modifiers.new('n','WEIGHTED_NORMAL'); return par(o,p)
def cyl(x,y,z,r,d,m,rot=(0,0,0),bev=.02,p=None,v=72):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,location=(x,y,z),rotation=rot,vertices=v); o=bpy.context.object
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=4; b.limit_method='ANGLE'
    for f in o.data.polygons: f.use_smooth=True
    o.modifiers.new('n','WEIGHTED_NORMAL'); o.data.materials.append(m); return par(o,p)
def txt(s,x,y,z,sz,m,rot=(math.pi/2,0,0),ex=.03,p=None):
    bpy.ops.object.text_add(location=(x,y,z),rotation=rot); o=bpy.context.object; o.data.body=s; o.data.size=sz; o.data.font=bpy.data.fonts.load(FONT,check_existing=True); o.data.align_x='CENTER'; o.data.align_y='CENTER'; o.data.extrude=ex; o.data.bevel_depth=ex*.3; o.data.materials.append(m); return par(o,p)
def empty(x=0,y=0,z=0,rot=(0,0,0),s=1): 
    bpy.ops.object.empty_add(location=(x,y,z),rotation=rot); o=bpy.context.object; o.scale=(s,s,s); return o
def area(x,y,z,e,c,sz,to=(0,0,1)):
    l=bpy.data.lights.new('a','AREA'); l.energy=e; l.color=c; l.size=sz; o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=(x,y,z); o.rotation_euler=(Vector(to)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler()
def cam(loc,to,lens=55):
    c=bpy.data.cameras.new('c'); c.lens=lens*1.09; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
def lights(rim=(.1,1,.15)):
    area(-4,-5,6,900,(1,.97,.9),3); area(4.5,-3,3,350,(.8,.9,1),2.5); area(4,4,4,1600,rim,3); area(-4.5,3,2.5,1300,rim,2.5); area(0,-6,.5,60,(1,1,1),4)
def bundle(x,y,z,m,p=None,rot=0):
    e=empty(x,y,z,(0,0,rot)); par(e,p)
    for i in range(9): box(random.uniform(-.012,.012),random.uniform(-.012,.012),.018+i*.034,1.25,.56,.03,m['note'],.004,e)
    box(0,0,.16,.24,.585,.335,m['band'],.01,e); cyl(0,0,.326,.15,.01,m['noted'],bev=0,p=e); txt('₹',0,0,.335,.24,m['band'],(0,0,0),.004,e)
    for sx in(-1,1): txt('500',sx*.42,0,.31,.16,m['noted'],(0,0,0),.004,e)
    return e
def coin(x,y,z,m,rot=(0,0,0),r=.3,p=None):
    e=empty(x,y,z,rot); par(e,p); cyl(0,0,0,r,.075,m['gold'],bev=.015,p=e); cyl(0,0,.03,r*.82,.03,m['goldd'],bev=.004,p=e); txt('₹',0,0,.045,r*1.2,m['brz'],(0,0,0),.016,e); return e
def mats(): return dict(note=mat('note',(.16,.42,.2),0,.45,coat=.3),noted=mat('nd',(.03,.17,.07),0,.4),band=mat('band',(.95,.93,.86),0,.35),gold=mat('gold',(1,.62,.12),1,.16),goldd=mat('gd',(.85,.42,.05),1,.28),brz=mat('brz',(.22,.075,.004),.6,.3),steel=mat('steel',(.42,.47,.5),1,.24,coat=.5),dark=mat('dark',(.035,.05,.055),.7,.28,coat=.6),glow=mat('glow',(.05,1,.12),emit=3),red=mat('red',(.85,.012,.01),0,.2,coat=1),redg=mat('redg',(1,.03,.015),emit=1.6),white=mat('white',(.9,.92,.9),0,.18,coat=1),floor=mat('fl',(.012,.02,.014),.3,.18,coat=1),screen=mat('scr',(.008,.012,.014),0,.06,coat=1),green=mat('grn',(.02,.55,.08),0,.18,coat=1))
def pile(m,seed=3,n=16,x0=-1.7,x1=1.7,y0=-1.9,y1=-1.2):
    random.seed(seed)
    for i in range(n): coin(random.uniform(x0,x1),random.uniform(y0,y1),.04+.07*(i%2),m,(random.uniform(-.1,.1),random.uniform(-.1,.1),random.uniform(0,6)),.26)
def pedestal(m,red=False): cyl(0,0,-.16,2.55,.3,m['floor'],bev=.06,v=128); bpy.ops.mesh.primitive_torus_add(major_radius=2.57,minor_radius=.022,location=(0,0,-.1),major_segments=128); bpy.context.object.data.materials.append(m['redg' if red else 'glow'])
def safe(m,p=None):
    e=empty(); par(e,p); d=1.5; W=2.5; H=2.3; t=.17
    box(0,d/2-.08,H/2,W,.16,H,m['dark'],.03,e)
    for sx in(-1,1): box(sx*(W/2-t/2),0,H/2,t,d,H,m['steel'],.05,e)
    for z in(t/2,H-t/2): box(0,0,z,W,d,t,m['steel'],.05,e)
    box(0,.1,1.12,W-2*t,1.1,.05,m['steel'],.01,e)
    h=empty(-W/2+.04,-d/2,0,(0,0,-2.05)); par(h,e)
    box(W/2,-.1,H/2,W-.06,.2,H-.05,m['steel'],.05,h); box(W/2,-.215,H/2,W-.5,.04,H-.5,m['dark'],.02,h); box(W/2,.02,H/2,W-.45,.06,H-.45,m['dark'],.02,h)
    a=(math.pi/2,0,0); cyl(W/2,-.28,H/2,.34,.1,m['gold'],a,p=h)
    for k in range(3):
        an=k*2.094; box(W/2+math.cos(an)*.26,-.38,H/2+math.sin(an)*.26,.55,.07,.08,m['steel'],.03,h,(0,-an,0)); cyl(W/2+math.cos(an)*.54,-.38,H/2+math.sin(an)*.54,.08,.12,m['gold'],a,p=h)
    for z in(.5,1.15,1.8): cyl(W-.02,.0,z,.06,.25,m['gold'],(0,math.pi/2,0),p=h)
    for x in(-.52,.72):
        for k in range(3 if x<0 else 2): bundle(x*.95,-.12,.18+k*.34,m,e,random.uniform(-.06,.06)).scale=(.86,.86,.9)
    for x in(-.5,.7): bundle(x*.95,-.1,1.15,m,e,.04).scale=(.86,.86,.9)
    bundle(-.45,-.1,1.47,m,e,-.05).scale=(.86,.86,.9)
    l=bpy.data.lights.new('i','POINT'); l.energy=45; l.color=(1,.85,.55); l.shadow_soft_size=.2; o=bpy.data.objects.new('i',l); bpy.context.collection.objects.link(o); o.location=(0,-.55,2); par(o,e); return e
def bank(m,bad=True,p=None):
    e=empty(); par(e,p); c=m['white']; g=m['redg'] if bad else m['glow']
    for i,(w,z) in enumerate([(3.1,.09),(2.85,.27),(2.6,.45)]): box(0,0,z,w,1.7-i*.12,.18,c,.03,e)
    for x in(-1,-.36,.36,1): cyl(x,-.52,1.15,.15,1.2,c,p=e); box(x,-.52,1.79,.42,.42,.1,c,.02,e); box(x,-.52,.58,.42,.42,.1,c,.02,e)
    box(0,.15,1.15,2.3,.8,1.25,m['dark'],.03,e); box(0,-.27,1.02,.5,.04,.95,g,.02,e); box(0,0,1.95,2.75,1.6,.22,c,.03,e)
    import bmesh; me=bpy.data.meshes.new('r'); v=[(-1.5,-.8,0),(1.5,-.8,0),(0,-.8,.85),(-1.5,.8,0),(1.5,.8,0),(0,.8,.85)]; me.from_pydata(v,[],[(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)]); o=bpy.data.objects.new('r',me); bpy.context.collection.objects.link(o); o.location=(0,0,2.07); b=o.modifiers.new('b','BEVEL'); b.width=.04; b.segments=4; me.materials.append(c); par(o,e)
    cyl(0,-.82,2.4,.27,.08,m['gold'],(math.pi/2,0,0),p=e); txt('₹',0,-.88,2.4,.36,m['goldd'],ex=.02,p=e); return e
def lock(m,x,y,z,s=1,p=None):
    e=empty(x,y,z,(0,0,-.15),s); par(e,p); box(0,0,.42,1.05,.42,.84,m['red'],.1,e); bpy.ops.mesh.primitive_torus_add(major_radius=.33,minor_radius=.085,location=(0,0,.95),rotation=(math.pi/2,0,0),major_segments=64); o=bpy.context.object; o.scale=(1,1.35,1); o.data.materials.append(m['steel']); [setattr(f,'use_smooth',True) for f in o.data.polygons]; par(o,e)
    cyl(0,-.22,.5,.11,.05,m['dark'],(math.pi/2,0,0),p=e); box(0,-.22,.34,.08,.05,.28,m['dark'],.01,e); return e
def phone(m,p=None):
    e=empty(); par(e,p); box(0,0,1.55,1.5,.17,3.0,m['steel'],.08,e); box(0,-.08,1.55,1.4,.05,2.9,m['screen'],.03,e); cyl(0,-.12,2.0,.4,.05,m['redg'],(math.pi/2,0,0),p=e); txt('!',0,-.17,2.0,.6,m['white'],ex=.02,p=e)
    txt('PAYMENT',0,-.12,1.3,.21,m['white'],ex=.008,p=e); txt('FAILED',0,-.12,1.05,.25,m['redg'],ex=.008,p=e); box(0,-.11,.55,.95,.03,.26,m['red'],.012,e); txt('RETRY',0,-.14,.55,.15,m['white'],ex=.005,p=e); return e
def policy(m,p=None,bad=False):
    e=empty(); par(e,p); blue=mat('pblue',(.02,.09,.5),.1,.22,coat=.6); pg=m['white']
    box(0,.1,1.3,1.9,.05,2.6,blue,.02,e); box(.03,.02,1.3,1.8,.12,2.48,pg,.01,e); box(0,-.07,1.3,1.9,.05,2.6,blue,.02,e); box(-.95,.015,1.3,.07,.22,2.6,blue,.03,e)
    g=m['redg'] if bad else m['gold']; a=(math.pi/2,0,0)
    txt('POLICY',0.02,-.11,2.18,.42,mat('plt',(.98,.98,.95),0,.3,emit=.25),ex=.012,p=e); box(0.02,-.1,1.86,1.3,.02,.03,m['gold'],0,e)
    for i,w in enumerate((1.25,1.0)): box(-.62+w/2,-.1,.62-i*.2,w,.02,.06,pg,0,e)
    if bad:
        for r in(.78,-.78): box(0.02,-.16,1.28,1.05,.1,.2,m['red'],.04,e,(0,r,0))
    else: cyl(.02,-.12,1.28,.4,.09,m['gold'],a,p=e); txt('₹',.02,-.18,1.28,.55,m['brz'],ex=.02,p=e)
    return e
def umbrella(m,x,y,z,r=1.9,p=None):
    import bmesh; e=empty(x,y,z,(-.1,.12,0)); par(e,p); N=8; K=10; A=mat('ua',(.02,.55,.08),.05,.25,coat=.7); B=mat('ub',(.92,.94,.9),.05,.25,coat=.7)
    for s in range(N):
        v=[];fc=[];Q=8
        for i in range(K+1):
            t=i/K*1.25
            for j in range(Q+1):
                q=j/Q; an=(s+q)*2*math.pi/N; sag=1-.07*math.sin(math.pi*q)*(i/K); v.append((r*math.sin(t)/math.sin(1.25)*math.cos(an)*sag,r*math.sin(t)/math.sin(1.25)*math.sin(an)*sag,r*.62*(math.cos(t)-math.cos(1.25))/(1-math.cos(1.25))+.1*math.sin(math.pi*q)*(i/K)**3))
        for i in range(K):
            for j in range(Q): a=i*(Q+1)+j; fc.append((a,a+1,a+Q+2,a+Q+1))
        me=bpy.data.meshes.new('u'); me.from_pydata(v,[],fc); o=bpy.data.objects.new('u',me); bpy.context.collection.objects.link(o); me.materials.append(A if s%2 else B); [setattr(f,'use_smooth',True) for f in me.polygons]
        so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.03; par(o,e)
    cyl(0,0,-.5,.045,3.3,m['steel'],p=e); cyl(0,0,r*.62+.08,.05,.25,m['gold'],p=e); return e
def scene(n,out,spl):
    s=reset(spl=spl); m=mats(); red=n in('bank','bankfam','policyx','policylock'); lights((1,.08,.04) if red else (.1,1,.15)); pedestal(m,red)
    if n=='safe': r=empty(.62,.55,0,(0,0,-.12)); r.scale=(.92,)*3; safe(m,r); pile(m,3,13,-1.0,1.7); bundle(1.45,-1.0,0,m,None,.35); coin(.15,-1.15,.5,m,(math.pi/2-.2,0,-.2),.5); cam((0,-10.2,4.2),(0,0,1.0),55)
    if n=='safe2': r=empty(.55,.55,0,(0,0,.12)); r.scale=(.92,)*3; safe(m,r); pile(m,8,16,-1.2,1.9); bundle(.9,-1.35,0,m,None,-.3); bundle(.95,-1.33,.34,m,None,-.1); coin(-.35,-1.2,.42,m,(math.pi/2-.2,0,.2),.42); cam((0,-10.2,4.4),(0,0,1.0),55)
    if n=='bank': r=empty(0,.35,0,(0,0,.28)); r.scale=(1.08,)*3; bank(m,True,r); lock(m,.95,-1.15,0,1.25); pile(m,5,7,-1.8,-.3); cam((0,-10.2,3.0),(0,0,1.35),58)
    if n=='bankfam': r=empty(0,.45,0,(0,0,-.25)); bank(m,True,r); [bundle(-1.15+i*.55*0+(.0 if k==0 else 0),-1.25,k*.33,m,None,.2+k*.05) for i,k in enumerate(range(3))]; bundle(.75,-1.3,0,m,None,-.25); pile(m,11,8,-.4,1.9,-1.9,-1.5); cam((0,-10.2,3.4),(0,0,1.3),58)
    if n=='cash':
        for x,y,k in((-.75,.2,5),(.75,.35,7),(.05,-.75,3)):
            for i in range(k): bundle(x,y,i*.335,m,None,random.Random(i+k).uniform(-.1,.1))
        pile(m,4,14,-1.8,1.9); coin(-.9,-.55,1.05,m,(math.pi/2-.15,0,.25),.62); cam((0,-10.2,3.8),(0,0,1.15),60)
    if n=='phone': r=empty(-.1,.2,0,(-.1,0,.25)); phone(m,r); pile(m,6,12); bundle(1.3,-.75,0,m,None,.5); bundle(-1.35,-.7,0,m,None,-.4); cam((0,-10.2,3.0),(0,0,1.5),58)
    if n=='versus': r=empty(-1.0,.25,0,(-.08,0,.32)); r.scale=(.88,)*3; phone(m,r); [bundle(1.05,.05,i*.335,m,None,(i%3-1)*.08) for i in range(6)]; pile(m,12,13); coin(1.0,-.95,.62,m,(math.pi/2-.2,0,-.2),.55); cam((0,-10.2,3.2),(0,0,1.35),58)
    if n=='umbrella':
        umbrella(m,.1,.25,2.35,2.0); [bundle(-.75,.1,i*.335,m,None,(i%3-1)*.07) for i in range(4)]; [bundle(.85,.2,i*.335,m,None,(i%2)*.09) for i in range(5)]; pile(m,3,15); coin(.05,-.95,.62,m,(math.pi/2-.2,0,.1),.56); cam((0,-10.6,2.6),(0,0,1.75),50)
    if n=='policy': r=empty(-.35,.3,0,(-.08,0,.28)); policy(m,r); [bundle(1.35,-.2,i*.335,m,None,-.35+i*.05) for i in range(3)]; pile(m,9,14); coin(-1.45,-.85,.5,m,(math.pi/2-.2,0,.3),.45); cam((0,-10.2,3.0),(0,0,1.35),58)
    if n=='policyx': r=empty(-.15,.3,0,(-.08,0,-.22)); r.scale=(1.08,)*3; policy(m,r,True); pile(m,5,12); coin(1.5,-.8,.45,m,(math.pi/2-.2,0,-.3),.42); cam((0,-10.2,3.0),(0,0,1.4),58)
    if n=='policylock': r=empty(-.45,.35,0,(-.08,0,.2)); policy(m,r); lock(m,1.0,-.75,0,1.25); pile(m,7,9,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.35),58)
    if n=='policygold': r=empty(-1.0,.3,0,(-.08,0,.3)); r.scale=(.86,)*3; policy(m,r); [box(1.05+(j-.5*(2-k))*.62+.31,.1,.13+k*.27,.58,1.0,.25,m['gold'],.05) for k in range(3) for j in range(3-k)]; pile(m,12,13); coin(-.05,-1.05,.5,m,(math.pi/2-.2,0,.1),.42); cam((0,-10.2,3.2),(0,0,1.25),58)
    import os; s.render.resolution_percentage=int(os.environ.get('PCT',100)); s.render.filepath=out; bpy.ops.render.render(write_still=True)
PCT=100
if __name__=='__main__': scene(sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 64)
