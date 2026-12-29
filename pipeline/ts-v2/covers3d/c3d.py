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
def ingot(m,x,y,z,L=1.5,W=.75,H=.42,rot=0,p=None,word=None,sz=.3):
    e=empty(x,y,z,(0,0,rot)); par(e,p); t=.78; v=[(sx*L/2*(k and .88 or 1),sy*W/2*(k and t or 1),k*H) for k in(0,1) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))]
    me=bpy.data.meshes.new('i'); me.from_pydata(v,[],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); o=bpy.data.objects.new('i',me); bpy.context.collection.objects.link(o); b=o.modifiers.new('b','BEVEL'); b.width=.045; b.segments=5; o.modifiers.new('n','WEIGHTED_NORMAL'); [setattr(f,'use_smooth',True) for f in me.polygons]; me.materials.append(m['gold']); par(o,e)
    if word: a=math.atan2(W/2*(1-t),H); txt(word,0,-W/2*(1+t)/2-.012,H/2,sz,m['brz'],(math.pi/2-a,0,0),.012,e)
    return e
def arrow3(pts,m,y=0,r=.11,p=None):
    for a,b in zip(pts,pts[1:]):
        A,B=Vector((a[0],y,a[1])),Vector((b[0],y,b[1])); d=B-A; o=cyl(*((A+B)/2),r,d.length,m,bev=0,p=p); o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=B); q=bpy.context.object; q.data.materials.append(m); [setattr(f,'use_smooth',True) for f in q.data.polygons]; par(q,p)
    bpy.ops.mesh.primitive_cone_add(radius1=r*3,radius2=0,depth=r*5.5,location=B+d.normalized()*r*2.2,vertices=64); o=bpy.context.object; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); [setattr(f,'use_smooth',True) for f in o.data.polygons]; o.modifiers.new('w','WEIGHTED_NORMAL'); par(o,p)
def stack(m,x,y,rows=3,word='GOLD',L=1.35,p=None):
    for k in range(rows):
        for j in range(rows-k): ingot(m,x+(j-(rows-k-1)/2)*(L+.06),y,k*.43,L,.8,.42,0,p,word,.27)
def ring(m,x,y,z,s=1,rot=.3):
    e=empty(x,y,z,(0,0,rot),s); bpy.ops.mesh.primitive_torus_add(major_radius=.62,minor_radius=.085,location=(0,0,.68),rotation=(math.pi/2,0,0),major_segments=96,minor_segments=24); o=bpy.context.object; o.data.materials.append(m['gold']); [setattr(f,'use_smooth',True) for f in o.data.polygons]; par(o,e)
    g=mat('dia',(.75,.93,1),0,.02,emit=.25,coat=1,tr=.55); bpy.ops.mesh.primitive_cone_add(radius1=0,radius2=.36,depth=.36,location=(0,0,1.52),vertices=8); o=bpy.context.object; o.data.materials.append(g); par(o,e); bpy.ops.mesh.primitive_cone_add(radius1=.36,radius2=.22,depth=.13,location=(0,0,1.765),vertices=8); o=bpy.context.object; o.data.materials.append(g); par(o,e); cyl(0,0,1.36,.16,.12,m['gold'],p=e)
def lens(m,x,y,z,s=1,rot=.5,glass=True):
    e=empty(x,y,z,(0,0,0),s); bpy.ops.mesh.primitive_torus_add(major_radius=.62,minor_radius=.085,location=(0,0,0),rotation=(math.pi/2,0,0),major_segments=96,minor_segments=24); o=bpy.context.object; o.data.materials.append(m['steel']); [setattr(f,'use_smooth',True) for f in o.data.polygons]; par(o,e)
    g=mat('gls',(.8,1,.95),0,.02,coat=1,tr=.93); glass and cyl(0,0,0,.58,.04,g,(math.pi/2,0,0),p=e); a=rot; cyl(math.sin(a)*1.25,0,-math.cos(a)*1.25,.1,1.15,m['red'],(0,-a,0),p=e); return e
def okphone(m,p=None):
    e=empty(); par(e,p); ok=mat('okg',(.02,.6,.06),0,.25,emit=.5,coat=.6); box(0,0,1.55,1.5,.17,3.0,m['steel'],.08,e); box(0,-.08,1.55,1.4,.05,2.9,m['screen'],.03,e); cyl(0,-.12,2.05,.42,.05,ok,(math.pi/2,0,0),p=e)
    box(-.13,-.17,1.98,.09,.05,.28,m['white'],.01,e,(0,-.75,0)); box(.1,-.17,2.07,.09,.05,.5,m['white'],.01,e,(0,.7,0)); txt('HUID',0,-.12,1.32,.34,m['white'],ex=.008,p=e); box(0,-.11,.95,1.1,.03,.3,m['gold'],.012,e); txt('AB12CD',0,-.135,.95,.2,m['brz'],ex=.005,p=e); txt('CHECK',0,-.12,.5,.24,ok,ex=.008,p=e); return e
def candles(m,L,x0=-1.75,dx=.44,y=.1):
    G=mat('cg',(.02,.62,.05),0,.2,emit=.25,coat=.8); R=mat('cr',(.8,.02,.01),0,.2,emit=.15,coat=.8)
    for i,(a,b) in enumerate(L): u=b>a; M=G if u else R; lo,hi=min(a,b),max(a,b); box(x0+i*dx,y,(lo+hi)/2,.3,.3,hi-lo,M,.04); cyl(x0+i*dx,y,(lo+hi)/2,.025,hi-lo+.5,M,bev=0)
def ball(x,y,z,r,m,p=None,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=64,ring_count=32); o=bpy.context.object; o.scale=sc; o.data.materials.append(m); [setattr(f,'use_smooth',True) for f in o.data.polygons]; return par(o,p)
def robot(m,p=None,eye=None):
    e=empty(); par(e,p); W=m['white']; D=m['screen']; G=eye or mat('eye',(.05,.9,1),emit=4); J=m['steel']
    box(0,0,2.55,1.5,1.05,1.12,W,.3,e); box(0,-.47,2.55,1.2,.2,.78,D,.12,e); [cyl(k*.28,-.6,2.6,.13,.05,G,(math.pi/2,0,0),p=e) for k in(-1,1)]; box(0,-.59,2.3,.36,.04,.06,G,.02,e); cyl(0,0,3.25,.05,.3,J,p=e); ball(0,0,3.47,.13,G,e); [cyl(k*.8,0,2.55,.24,.16,J,(0,math.pi/2,0),p=e) for k in(-1,1)]
    cyl(0,0,1.92,.2,.22,J,p=e); box(0,0,1.22,1.3,.85,1.2,W,.26,e); cyl(0,-.44,1.35,.24,.06,m['gold'],(math.pi/2,0,0),p=e); txt('₹',0,-.48,1.35,.3,m['brz'],ex=.012,p=e)
    for k in(-1,1): ball(k*.82,0,1.62,.2,J,e); cyl(k*.95,-.12,1.22,.13,.75,W,(-.3,-k*.2,0),.05,e); ball(k*1.03,-.28,.82,.19,D,e); cyl(k*.33,0,.38,.17,.55,J,p=e); box(k*.33,-.12,.12,.46,.75,.24,W,.1,e)
    return e
def calen(m,p=None,big='2027',sz=.98,top='JANUARY'):
    e=empty(); par(e,p); box(0,0,1.45,2.5,.3,2.7,m['white'],.12,e); box(0,-.03,2.48,2.52,.32,.68,m['red'],.1,e); txt(top,0,-.2,2.45,.34,m['white'],ex=.012,p=e); txt(big,0,-.17,1.5,sz,m['dark'],ex=.03,p=e); [cyl(k*.7,-.05,2.88,.07,.4,m['steel'],p=e) for k in(-1,1)]; [box(-.84+i*.42,-.16,.62,.28,.04,.26,m['gold'] if i==2 else m['steel'],.03,e) for i in range(5)]; return e
def cap(m,x,y,z,s=1,p=None,rot=.35):
    e=empty(x,y,z,(.12,0,rot),s); par(e,p); K=mat('capk',(.012,.02,.05),0,.35,coat=.5); cyl(0,0,0,.72,.55,K,bev=.05,p=e); box(0,0,.33,2.1,2.1,.1,K,.03,e,(0,0,math.pi/4)); ball(0,0,.41,.09,m['gold'],e); cyl(.62,-.45,.4,.025,1.5,m['gold'],(math.pi/2,0,.94),bev=0,p=e); cyl(1.22,-.88,.08,.03,.62,m['gold'],bev=0,p=e); cyl(1.22,-.88,-.3,.1,.34,m['gold'],bev=.03,p=e); return e
def pump(m,p=None):
    e=empty(); par(e,p); box(0,0,.12,1.75,1.05,.24,m['steel'],.05,e); box(0,0,1.65,1.5,.85,2.9,m['red'],.14,e); box(0,-.4,2.4,1.18,.14,.86,m['screen'],.06,e); txt('₹ ?',0,-.5,2.42,.56,mat('dg',(.1,1,.2),emit=2.5),ex=.01,p=e); box(0,-.42,1.42,1.18,.1,.62,m['white'],.05,e); txt('PETROL',0,-.49,1.42,.27,m['red'],ex=.012,p=e); box(0,0,3.16,1.6,.95,.16,m['white'],.06,e)
    B=m['dark']; box(.83,-.05,1.75,.2,.4,.5,m['steel'],.05,e); arrow=[(.92,2.1),(1.22,2.25),(1.45,2.0),(1.5,1.3),(1.38,.65),(1.05,.4),(.75,.45)]
    for a,b in zip(arrow,arrow[1:]):
        A,C=Vector((a[0],-.05,a[1])),Vector((b[0],-.05,b[1])); d=C-A; o=cyl(*((A+C)/2),.055,d.length,B,bev=0,p=e); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); ball(b[0],-.05,b[1],.055,B,e)
    box(.98,-.05,2.02,.22,.2,.42,B,.06,e); cyl(1.0,-.28,1.86,.05,.5,m['steel'],(1.2,0,0),p=e); return e
def mug(m,x,y,z,word,c,s=1,rot=0,p=None):
    e=empty(x,y,z,(0,0,rot),s); par(e,p); cyl(0,0,.75,.66,1.5,c,bev=.06,p=e); cyl(0,0,1.49,.57,.05,m['brz'],bev=0,p=e); bpy.ops.mesh.primitive_torus_add(major_radius=.4,minor_radius=.1,location=(.78,0,.78),rotation=(math.pi/2,0,0),major_segments=64,minor_segments=24); o=bpy.context.object; o.data.materials.append(c); [setattr(f,'use_smooth',True) for f in o.data.polygons]; par(o,e)
    return e
def gavel(m,x,y,z,s=1,rot=.3,p=None):
    e=empty(x,y,z,(0,0,rot),s); par(e,p); Wd=mat('wood',(.2,.05,.012),0,.22,coat=1); G=m['gold']; cyl(0,0,.13,.72,.26,Wd,bev=.05,p=e); cyl(0,0,.27,.6,.04,G,bev=.01,p=e)
    h=empty(0,0,.72,(0,-.42,0)); par(h,e); a=(0,math.pi/2,0); cyl(0,0,0,.36,.95,Wd,a,.05,h); [cyl(k*.36,0,0,.38,.09,G,a,.02,h) for k in(-1,1)]; [cyl(k*.52,0,0,.4,.16,Wd,a,.05,h) for k in(-1,1)]; cyl(0,-.02,1.15,.085,1.9,Wd,p=h); cyl(0,-.02,2.12,.12,.2,G,bev=.04,p=h); return e
def challan(m,x,y,z,amt='₹1,000',s=1,rot=(0,0,0),p=None):
    e=empty(x,y,z,rot,s); par(e,p); P=m['white']; box(0,0,1.15,1.5,.06,2.3,P,.03,e); box(0,-.04,2.02,1.5,.05,.5,m['red'],.02,e); txt('CHALLAN',0,-.08,2.02,.25,P,ex=.01,p=e); [box(-.12 if i%2 else 0,-.045,1.55-i*.2,1.0 if i%2 else 1.2,.03,.05,m['steel'],.01,e) for i in range(3)]; txt(amt,0,-.05,.62,.36,m['red'],ex=.015,p=e); return e
def car(m,p=None,c=None):
    e=empty(); par(e,p); C=c or m['red']; box(0,0,.62,3.0,1.3,.55,C,.16,e); box(-.12,0,1.12,1.65,1.15,.6,C,.2,e); box(-.12,-.02,1.14,1.42,1.18,.4,m['screen'],.1,e); box(-.12,0,1.14,.08,1.2,.42,C,.01,e)
    for k in(-1,1):
        for q in(-1,1): cyl(k*.92,q*.6,.36,.36,.24,m['dark'],(math.pi/2,0,0),.06,e); cyl(k*.92,q*.73,.36,.2,.04,m['steel'],(math.pi/2,0,0),.02,e)
    box(1.47,-.4,.7,.1,.3,.16,mat('hl',(1,.95,.7),emit=2),.03,e); box(-1.47,-.4,.7,.1,.3,.14,m['redg'],.03,e); return e
def tarazu(m,p=None):
    e=empty(); par(e,p); G=m['gold']; cyl(0,0,.1,.85,.2,G,bev=.06,p=e); cyl(0,0,1.6,.09,3.0,G,p=e); ball(0,0,3.15,.17,G,e); a=.1; b=empty(0,0,2.85,(0,a,0)); par(b,e); cyl(0,0,0,.065,3.1,G,(0,math.pi/2,0),p=b)
    for k in(-1,1):
        zz=2.85-k*1.5*math.sin(a); [cyl(k*1.5+q*.24,0,zz-.55,.016,1.2,G,(0,-q*.42,0),0,e) for q in(-1,1)]; cyl(k*1.5,0,zz-1.1,.62,.1,G,bev=.04,p=e); [coin(k*1.5+(i-1)*.2*(1 if k>0 else 0),-.1,zz-1.0+i*.08,m,r=.3,p=e) for i in range(4 if k>0 else 1)]
    return e
def ephone(m,p=None):
    e=empty(); par(e,p); box(0,0,1.55,1.5,.17,3.0,m['steel'],.08,e); box(0,-.08,1.55,1.4,.05,2.9,m['screen'],.03,e); box(0,-.11,2.45,1.2,.03,.42,m['redg'],.03,e); txt('E-CHALLAN',0,-.14,2.45,.19,m['white'],ex=.006,p=e); txt('?',0,-.12,1.6,1.1,mat('ye',(1,.7,.05),emit=1.2),ex=.02,p=e); box(0,-.11,.55,1.1,.03,.32,m['green'],.03,e); txt('CHECK',0,-.14,.55,.2,m['white'],ex=.006,p=e); return e
def blank(m,p=None):
    e=empty(); par(e,p); box(0,0,1.55,1.5,.17,3.0,m['steel'],.08,e); box(0,-.08,1.55,1.4,.05,2.9,m['screen'],.03,e); return e
def ccard(m,x,y,z,c,rot,p=None):
    e=empty(x,y,z,rot); par(e,p); box(0,0,.7,2.2,.07,1.38,c,.05,e); box(-.62,-.045,.85,.36,.02,.28,m['gold'],.03,e); [box(-.72+i*.48,-.045,.46,.36,.015,.07,m['white'],.01,e) for i in range(4)]; box(-.55,-.045,.22,.7,.015,.05,m['white'],.01,e); txt('DEBIT',.62,-.05,1.1,.2,m['white'],ex=.006,p=e); return e
def person(x,y,z,M,s=1,p=None,face=None):
    e=empty(x,y,z,(0,0,0),s); par(e,p); ball(0,0,1.62,.44,M,e); ball(0,0,.5,.78,M,e,(1,.72,.92)); cyl(0,0,.06,.74,.12,M,p=e).scale=(1,.72,1); return e
def bubble(x,y,z,w,h,M,word,W,sz,p=None,rot=0,tail=-1):
    e=empty(x,y,z,(0,0,rot)); par(e,p); box(0,0,0,w,.34,h,M,.17,e); box(tail*w*.25,0,-h/2-.02,.36,.26,.36,M,.05,e,(0,math.pi/4,0)); txt(word,0,-.2,-sz*(.0 if word!="..." else -.2),sz,W,ex=.03,p=e); return e
def pm(): return {k:mat('pp'+k,c,.05,.16,coat=1) for k,c in dict(g=(.02,.5,.07),o=(1,.3,.02),y=(1,.6,.03),t=(.01,.42,.36),r=(.8,.02,.012),w=(.85,.85,.82),b=(.03,.16,.75)).items()}
def cheque(m,x,y,z,s=1,rot=(0,0,0),p=None,name='Rahul Sharma',words='Twenty Five Thousand Only',amt='25,000/-',extra='',cross=True,sign=True):
    e=empty(x,y,z,rot,s); par(e,p); P=mat('cqp',(.86,.93,.88),0,.4,coat=.3); G=mat('cqg',(.01,.28,.13),0,.3,coat=.5); K=mat('cqi',(.02,.05,.5),0,.4); D=m['dark']
    box(0,0,0,3.7,.07,1.9,P,.03,e); box(-1.77,-.02,0,.16,.07,1.9,G,.02,e); q=lambda t,X,Z,z1,M,ex=.006,r=0: txt(t,X,-.066,Z,z1,M,(math.pi/2,r,0),ex,e)
    q('BANK',-.15,.72,.24,G); q('DATE 25122026',1.13,.74,.13,D); q('PAY',-1.45,.36,.13,D); q('RUPEES',-1.38,.03,.12,D); [box(-.35+w/2-.8,-.04,Z,w,.012,.012,D,0,e) for Z,w in((.26,2.6),(-.07,1.6))]
    if name: q(name,-.35,.37,.24,K)
    if words: q(words,-.33,.04,.135,K)
    box(1.12,-.045,-.02,1.22,.02,.36,m['white'],.02,e); box(1.12,-.04,-.02,1.27,.015,.41,G,.02,e); q('₹',.63,-.02,.24,D)
    if extra: q(extra,.8,-.02,.25,m['red'],.012); q(amt,1.28,-.02,.21,K)
    elif amt: q(amt,1.18,-.02,.23,K)
    if sign: q('A Sharma',1.1,-.5,.24,K,.006,-.12)
    box(1.1,-.04,-.66,1.1,.012,.012,D,0,e); q('SIGN',1.1,-.76,.1,D); q('A/C  XXXX XXXX',-1.0,-.45,.13,D)
    if cross: [box(-1.32+k*.17,-.05,.62-k*.17,1.0,.02,.022,K,0,e,(0,-.62,0)) for k in(-.55,.55)]; q('A/C PAYEE',-1.32,.62,.12,K,.006,-.62)
    return e
def pen(m,x,y,z,s=1,rot=(0,0,0),p=None):
    e=empty(x,y,z,rot,s); par(e,p); B=mat('pen',(.01,.02,.09),0,.15,coat=1); cyl(0,0,1.35,.14,2.0,B,bev=.04,p=e); cyl(0,0,.95,.15,.07,m['gold'],p=e); cyl(0,0,1.75,.15,.07,m['gold'],p=e); bpy.ops.mesh.primitive_cone_add(radius1=.012,radius2=.12,depth=.4,location=(0,0,.17),vertices=48); o=bpy.context.object; o.data.materials.append(m['gold']); par(o,e); return e
def _train(m,e):
    bl=mat('tb',(.02,.12,.75),0,.15,coat=1); wh=m['white']
    for k in range(3): box(.55+k*1.62,0,.95,1.55,1.05,1.15,wh if k else bl,.14,e); box(.55+k*1.62,0,.72,1.56,1.08,.2,bl if k else m['gold'],.03,e); [box(.05+k*1.62+q*.36,-.535,1.18,.25,.03,.34,m['screen'],.04,e) for q in range(4)]
    o=box(-.62,0,.86,1.3,1.03,.98,bl,.36,e); box(-.86,0,1.2,.62,.9,.36,m['screen'],.16,e); box(-1.22,-.3,.72,.1,.2,.12,mat('hl2',(1,.95,.7),emit=5),.03,e); box(-1.22,.3,.72,.1,.2,.12,mat('hl3',(1,.95,.7),emit=5),.03,e)
    [cyl(-.5+i*.62,-.5,.22,.2,.1,m['dark'],(math.pi/2,0,0),.03,e) for i in range(8)]; [box(1.3,y,.02,6.2,.08,.08,m['steel'],.01,e) for y in(-.45,.45)]; [box(-1.6+i*.5,0,-.02,.16,1.5,.05,m['brz'],.01,e) for i in range(12)]
def _jet(m,e):
    g=mat('jg',(.25,.31,.34),.55,.28,coat=.6); o=cyl(0,0,0,.34,3.2,g,(0,math.pi/2,0),.12,e); bpy.ops.mesh.primitive_cone_add(radius1=.34,radius2=.015,depth=1.25,location=(-2.2,0,0),rotation=(0,-math.pi/2,0),vertices=64); c=bpy.context.object; c.data.materials.append(g); [setattr(f,'use_smooth',True) for f in c.data.polygons]; par(c,e)
    ball(-.85,0,.3,.34,m['screen'],e,(1.7,.75,.7)); cyl(1.65,0,0,.27,.3,m['dark'],(0,math.pi/2,0),.04,e); cyl(1.8,0,0,.2,.08,mat('fire',(1,.35,.03),emit=7),(0,math.pi/2,0),.01,e)
    def tri(v,z,th,M,rot=(0,0,0),loc=(0,0,0)):
        me=bpy.data.meshes.new('w'); k=len(v); me.from_pydata([(a,b,-th/2) for a,b in v]+[(a,b,th/2) for a,b in v],[],[tuple(range(k))[::-1],tuple(range(k,2*k))]+[(i,(i+1)%k,(i+1)%k+k,i+k) for i in range(k)]); o=bpy.data.objects.new('w',me); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; o.data.materials.append(M); b=o.modifiers.new('b','BEVEL'); b.width=.02; b.segments=3; par(o,e)
    for q in(-1,1): tri([(-.7,q*.25),(1.1,q*2.0),(1.5,q*2.0),(1.35,q*.25)],0,.07,g,(0,0,0),(0,0,-.05)); tri([(-1.35,q*.2),(-.85,q*.85),(-.65,q*.85),(-.75,q*.2)],0,.05,g,(0,0,0),(0,0,.08)); cyl(.95,q*2.0,-.03,.07,1.3,m['red'],(0,math.pi/2,0),.03,e)
    tri([(.5,.2),(1.35,1.25),(1.75,1.25),(1.6,.2)],0,.07,g,(math.pi/2,0,0),(0,0,.05))
    for i,c in enumerate(((1,.4,.02),(.9,.9,.9),(.02,.45,.06))): cyl(.62,-.02,.0,.352-i*.0,.0+.12,mat('fl%d'%i,c,0,.3),(0,math.pi/2,0),0,e).location=(.45+i*.13,0,0)
def _crane(m,e):
    y=mat('cy',(1,.55,.01),0,.2,coat=1); [box(x,.35,z,.95,.9,.75,mat('bl%d'%i,c,0,.3,coat=.6),.04,e) for i,(x,z,c) in enumerate([(-1.0,.38,(.45,.48,.5)),(0,.38,(.45,.48,.5)),(-1.0,1.17,(.55,.58,.6)),(0,1.17,(.55,.58,.6)),(-1.0,1.96,(.65,.68,.7))])]; [box(x+q*.24,-.12,z,.26,.04,.4,mat('win',(1,.75,.25),emit=1.1),.02,e) for x,z in((-1.0,.4),(0,.4),(-1.0,1.18),(0,1.18),(-1.0,1.96)) for q in(-1,1)]
    [box(1.25+a*.17,.2+b*.17,1.85,.06,.06,3.7,y,.01,e) for a in(-1,1) for b in(-1,1)]; [box(1.25,.03,.3+i*.42,.52,.04,.05,y,.01,e,(0,.7*(-1)**i,0)) for i in range(8)]; box(.1,.2,3.75,4.2,.3,.16,y,.03,e); box(1.25,.2,4.15,.12,.12,.7,y,.02,e); box(2.0,.2,3.5,.5,.42,.45,m['dark'],.05,e); box(1.25,-.05,3.45,.42,.4,.42,m['screen'],.05,e); cyl(-.95,.2,3.2,.018,1.0,m['steel'],p=e); box(-.95,.2,2.68,.7,.25,.13,m['redg'],.03,e)
def _tractor(m,e):
    g=mat('tg',(.75,.03,.01),0,.18,coat=1); box(-.75,0,1.0,1.7,.75,.62,g,.13,e); box(-1.6,0,.98,.08,.6,.5,m['dark'],.02,e); [cyl(-1.62,q*.2,1.12,.09,.05,mat('hq%d'%q,(1,.95,.7),emit=4),(0,math.pi/2,0),.01,e) for q in(-1,1)]; box(.5,0,.95,.95,.9,.4,g,.08,e); box(.62,0,2.32,1.25,1.15,.1,g,.04,e); [box(x,y,1.7,.06,.06,1.2,m['dark'],.01,e) for x in(.1,1.1) for y in(-.48,.48)]; box(.75,0,1.35,.4,.5,.12,m['dark'],.05,e); box(.92,0,1.62,.1,.5,.5,m['dark'],.05,e); cyl(-.95,-.2,1.65,.06,.75,m['steel'],p=e)
    for q in(-1,1): cyl(.65,q*.68,.78,.78,.36,m['dark'],(math.pi/2,0,0),.1,e); cyl(.65,q*.86,.78,.42,.06,m['gold'],(math.pi/2,0,0),.03,e); cyl(-1.15,q*.55,.42,.42,.26,m['dark'],(math.pi/2,0,0),.08,e); cyl(-1.15,q*.69,.42,.2,.05,m['gold'],(math.pi/2,0,0),.02,e); [box(.65+.79*math.cos(a*.449),q*.68,.78+.79*math.sin(a*.449),.12,.38,.1,m['dark'],.02,e,(0,-a*.449,0)) for a in range(14)]
def _sack(m,x,y,z,w,e,rot=0): r=empty(x,y,z,(0,0,rot)); par(r,e); box(0,0,.5,.85,.42,1.0,m['white'],.16,r); box(0,-.01,.52,.86,.43,.36,m['green'],.05,r); txt(w,0,-.24,.52,.24,m['white'],ex=.01,p=r); box(0,0,1.02,.62,.16,.12,m['white'],.04,r)
def _case(m,e):
    r=mat('cr',(.55,.008,.012),0,.28,coat=.8); box(0,0,1.15,3.1,.62,2.1,r,.16,e); box(0,0,1.45,3.13,.65,.05,m['goldd'],.01,e); [box(x*1.42,y*.24,z,.3,.2,.3,m['gold'],.07,e) for x in(-1,1) for y in(-1,1) for z in(.24,2.06)]; [box(x*.85,-.33,1.45,.3,.08,.24,m['gold'],.03,e) for x in(-1,1)]; bpy.ops.mesh.primitive_torus_add(major_radius=.5,minor_radius=.085,location=(0,0,2.22),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.scale=(1.15,.8,1); o.data.materials.append(m['gold']); par(o,e); txt('BUDGET',0,-.33,1.86,.4,m['gold'],ex=.03,p=e); txt('2027',0,-.33,.82,.78,m['gold'],ex=.05,p=e)
def budget27(n,m):
    L,T=(0,-10.2,3.4),(0,0,1.45)
    if n=='bg_case': _case(m,empty(0,.2,0,(0,0,.2),1.12)); pile(m,5,14,-1.9,1.9); bundle(1.35,-1.15,0,m,None,.3)
    if n=='bg_train': e=empty(-.95,-.75,.05,(0,0,.72),.9); _train(m,e); pile(m,9,5,-1.9,-.9); L,T=(0,-10.2,3.0),(0,0,1.1)
    if n=='bg_jet': _jet(m,empty(.1,0,2.15,(.55,.32,.35),1.02)); cyl(.1,0,.6,.06,1.6,m['steel']); pile(m,5,9,-1.9,1.9)
    if n=='bg_infra': _crane(m,empty(-.2,0,0,(0,0,.18),.84)); pile(m,4,7,-1.9,1.9)
    if n=='bg_rural': _tractor(m,empty(-.15,.25,0,(0,0,.42),1.1)); _sack(m,1.45,-1.0,0,'UREA',None,-.2); _sack(m,.75,-1.35,0,'DAP',None,.1); pile(m,8,4,-1.9,-1.0)
    if n=='bg_all': _case(m,empty(0,.75,.62,(0,0,.1),1.0)); box(0,.75,.3,2.6,.9,.62,m['dark'],.08); _train(m,empty(-1.75,-1.2,.02,(0,0,.45),.44)); _jet(m,empty(1.15,-.35,3.75,(.55,.32,.3),.5)); _tractor(m,empty(1.35,-1.3,0,(0,0,.42),.46)); L,T=(0,-11.2,3.4),(0,0,1.8)
    cam(L,T,54)
def _ship(m,e):
    hull=mat('shh',(.02,.09,.3),0,.16,coat=1); wh=m['white']; C=[mat('ct%d'%i,c,0,.25,coat=1) for i,c in enumerate([(.8,.03,.02),(.02,.35,.75),(.95,.45,.02),(.02,.45,.12),(.85,.85,.82)])]
    import bmesh; me=bpy.data.meshes.new('h'); b=bmesh.new(); N=24; rg=[]
    for i in range(N+1):
        u=i/N; X=-2.3+4.6*u; w=.62*min(1,(1.02-u)*3.2)**.6*min(1,(u+.12)*4)**.5; r=[b.verts.new((X+(.35 if i==N else 0)*t,sg*w*(.62+.38*t),.05+.85*t+(.22*max(0,u-.8)/.2)*t)) for sg,t in((-1,0),(-1,.5),(-1,1),(1,1),(1,.5),(1,0))]; rg.append(r)
    for a,c in zip(rg,rg[1:]): [b.faces.new((a[k],a[(k+1)%6],c[(k+1)%6],c[k])) for k in range(6)]
    b.faces.new(rg[0][::-1]); b.faces.new(rg[-1]); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); o=bpy.data.objects.new('hull',me); bpy.context.collection.objects.link(o); o.data.materials.append(hull); q=o.modifiers.new('b','BEVEL'); q.width=.03; q.segments=3; q.limit_method='ANGLE'; o.modifiers.new('n','WEIGHTED_NORMAL'); par(o,e)
    box(0,0,.08,4.25,.86,.16,m['red'],.05,e)
    random.seed(4)
    for i in range(6):
        for k in range(3 if i<5 else 2):
            for y in(-.27,.27): box(-1.0+i*.49,y,1.08+k*.33,.46,.5,.31,random.choice(C),.02,e)
    box(-1.75,0,1.35,.72,1.0,.95,wh,.06,e); box(-1.75,0,1.98,.82,1.15,.32,wh,.05,e); box(-1.4,0,2.0,.12,1.0,.2,m['screen'],.03,e); [box(-1.75+dx,-.51,1.2+dz,.13,.02,.13,m['screen'],.02,e) for dx in(-.2,.05,.3) for dz in(0,.3)]; cyl(-1.95,0,2.35,.14,.6,m['red'],p=e); cyl(-1.6,0,2.4,.025,.7,m['steel'],p=e)
def _donut(m,x,y,z,r,fr,p):
    for a0,a1,M in((0,fr,mat('dy',(1,.62,.02),emit=1.1)),(fr,1,mat('db',(.05,.16,.55),emit=.6))):
        c=bpy.data.curves.new('d','CURVE'); c.dimensions='3D'; c.bevel_depth=r*.2; c.bevel_resolution=8; sp=c.splines.new('POLY'); K=60; sp.points.add(K)
        for i in range(K+1): t=math.pi/2-2*math.pi*(a0+.006+(a1-a0-.012)*i/K); sp.points[i].co=(r*math.cos(t),0,r*math.sin(t),1)
        o=bpy.data.objects.new('d',c); bpy.context.collection.objects.link(o); o.location=(x,y,z); c.materials.append(M); par(o,p)
def reel102(n,m):
    L,T=(0,-10.2,3.4),(0,0,1.35)
    if n=='cnship': _ship(m,empty(-.12,.1,.02,(0,0,-.5),.98)); pile(m,5,12,-1.9,1.9); bundle(1.45,-1.25,0,m,None,.3)
    if n=='cnlots':
        e=empty(0,.35,0,(0,0,-.1))
        for k,(x,y,z,r) in enumerate(((-.05,.25,1.95,.05),(.15,-.35,.72,-.04))):
            g=empty(x,y,z,(-.12,r,0)); par(g,e); [box(.02*i,.05*i,0,3.0,.045,1.12,m['white'],.02,g) for i in range(4,-1,-1)]; box(-.36,-.035,.36,2.1,.03,.26,m['dark'],.02,g); txt('SME IPO',-.36,-.06,.36,.2,m['white'],ex=.006,p=g); txt('1,600',-.36,-.03,-.06,.56,m['dark'],ex=.012,p=g); txt('SHARES',-.36,-.03,-.42,.17,m['dark'],ex=.005,p=g); box(1.15,-.035,0,.7,.03,1.12,m['red'],.02,g); txt('LOT',1.15,-.06,.2,.24,m['white'],ex=.006,p=g); txt(str(k+1),1.15,-.06,-.17,.5,m['white'],ex=.01,p=g)
        pile(m,3,12,-1.9,1.9)
    if n=='cnsoft':
        g=empty(-.05,.5,0,(0,0,.1)); box(0,0,2.0,3.7,.16,2.25,m['dark'],.1,g); box(0,-.075,2.0,3.5,.03,2.05,m['screen'],.05,g); _donut(m,-.8,-.17,2.0,.62,.5634,g); txt('56%',-.8,-.14,2.0,.36,m['white'],ex=.01,p=g); txt('SOFTWARE',.85,-.12,2.2,.27,mat('ty',(1,.62,.02),emit=1.3),ex=.01,p=g); txt('REVENUE',.85,-.12,1.82,.24,m['white'],ex=.01,p=g); box(0,.05,.55,.3,.14,.8,m['steel'],.04,g); box(0,.05,.1,1.4,.7,.1,m['steel'],.04,g)
        _ship(m,empty(.75,-1.15,0,(0,0,-.35),.5)); pile(m,7,7,-1.9,-.6)
    if n=='cncal': e=empty(0,.35,0,(0,0,.12)); calen(m,e,'30',1.35,'DECEMBER'); _ship(m,empty(.95,-1.2,0,(0,0,-.35),.46)); pile(m,8,8,-1.9,-.5)
    cam(L,T,54)
def _solar(m,x,y,z,p,rot=(0,0,0),nx=3,nz=2,s=1):
    e=empty(x,y,z,rot,s); par(e,p); b=mat('pv',(.006,.03,.2),.35,.12,coat=1)
    for i in range(nx):
        for k in range(nz): X=(i-(nx-1)/2)*.68; Y=(k-(nz-1)/2)*.62; box(X,Y,0,.64,.58,.05,m['steel'],.015,e); box(X,Y,.022,.58,.52,.03,b,.005,e); [box(X+q*.145,Y,.04,.012,.52,.004,m['band'],0,e) for q in(-1,0,1)]; [box(X,Y+q*.13,.04,.58,.012,.004,m['band'],0,e) for q in(-1,0,1)]
    return e
def _house(m,e):
    w=mat('hw',(.93,.8,.6),0,.4,coat=.4); r=mat('hr',(.62,.09,.03),0,.3,coat=.6); box(0,0,.65,2.7,1.5,1.3,w,.04,e); a=.62
    for q in(-1,1): box(0,q*.52,1.72,3.05,1.42,.1,r,.03,e,(-q*a,0,0))
    for q in(-1,1): o=box(q*1.3,0,1.5,.08,1.0,.75,w,.02,e)
    _solar(m,0,-.56,1.80,e,(a,0,0),4,2,.95); box(0,-.77,.45,.46,.05,.9,mat('dr',(.2,.07,.03),0,.35,coat=.5),.02,e); [box(x,-.77,.78,.5,.05,.44,mat('wi',(1,.72,.22),emit=1.3),.02,e) for x in(-.85,.85)]
    [box(x,-.8,.78,.03,.04,.46,m['white'],0,e) for x in(-.85,.85)]
def _sun(m,x,y,z,r,p=None): su=mat('sun',(1,.55,.02),emit=1.5); ball(x,y,z,r,su,p); [box(x+math.cos(t)*r*1.5,y,z+math.sin(t)*r*1.5,r*.42,r*.14,r*.14,su,.02,p,(0,-t,0)) for t in [i*math.pi/5 for i in range(10)]]
def _batt(m,x,y,z,s,p=None): e=empty(x,y,z,(0,0,-.15),s); par(e,p); box(0,0,.75,.85,.5,1.5,m['dark'],.1,e); box(0,0,1.56,.36,.3,.14,m['steel'],.03,e); [box(0,-.25,.3+i*.36,.62,.05,.27,m['glow'],.03,e) for i in range(3)]
def _sack(m,x,y,z,s=1,rot=0,word='',col='red',n=520):
    """open jute bag full of rice, optional label"""
    e=empty(x,y,z,(0,0,rot),s); J=mat('jute',(.56,.36,.15),0,.85); R=mat('rice',(.93,.84,.62),0,.3,coat=.6)
    P=[(0,0),(.7,0),(.93,.08),(1.04,.35),(1.08,.8),(1.03,1.25),(.93,1.6),(.9,1.72),(1.02,1.74),(1.06,1.84),(1.02,1.94),(.9,1.95),(.84,1.8),(.8,1.5)]; N=72; V=[]; F=[]
    for r,h in P:
        for i in range(N):
            a=2*math.pi*i/N; w=1+.022*math.sin(a*9+h*3)*(h>.05)+.02*math.sin(a*5-h*5); V.append((r*w*math.cos(a)*1.04,r*w*math.sin(a)*.86,h))
    for j in range(len(P)-1):
        for i in range(N): F.append((j*N+i,j*N+(i+1)%N,(j+1)*N+(i+1)%N,(j+1)*N+i))
    me=bpy.data.meshes.new('sack'); me.from_pydata(V,[],F); o=bpy.data.objects.new('sack',me); bpy.context.collection.objects.link(o); me.materials.append(J); [setattr(f,'use_smooth',True) for f in me.polygons]; d=o.modifiers.new('s','SUBSURF'); d.levels=d.render_levels=1; par(o,e)
    nt=J.node_tree; w=nt.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value=26; w.inputs['Distortion'].default_value=1.2; c=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(c.outputs['Object'],w.inputs['Vector']); b=nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value=.35; nt.links.new(w.outputs['Fac'],b.inputs['Height']); nt.links.new(b.outputs['Normal'],nt.nodes['Principled BSDF'].inputs['Normal'])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.84,location=(0,0,1.72),segments=48,ring_count=24); h=bpy.context.object; h.scale=(1,.83,.42); h.data.materials.append(R); par(h,e); g=_grain(R); random.seed(4)
    for i in range(n):
        a=random.uniform(0,6.283); r=math.sqrt(random.random())*.84; q=bpy.data.objects.new('g',g); bpy.context.collection.objects.link(q); q.location=(r*math.cos(a),r*.83*math.sin(a),1.73+.355*math.sqrt(max(0,1-(r/.85)**2))); q.rotation_euler=(random.uniform(-.35,.35),random.uniform(-.35,.35),random.uniform(0,6.28)); q.parent=e
    if word: box(0,-.9,.92,1.25,.1,.62,m[col],.07,e,(-.04,0,0)); txt(word,0,-.965,.92,.5 if len(word)<5 else .33,m['white'],(math.pi/2-.04,0,0),.02,e)
    return e
def _grain(R):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=14,ring_count=8,location=(0,0,-50)); o=bpy.context.object; me=o.data
    for v in me.vertices: v.co=(v.co.x*.105,v.co.y*.034,v.co.z*.032)
    me.materials.clear(); me.materials.append(R); [setattr(f,'use_smooth',True) for f in me.polygons]; return me
def _spill(n=70,x0=-1.8,x1=1.8,y0=-1.9,y1=-1.1,seed=8):
    g=_grain(mat('rice2',(.93,.84,.62),0,.3,coat=.6)); random.seed(seed)
    for i in range(n): q=bpy.data.objects.new('g',g); bpy.context.collection.objects.link(q); q.location=(random.uniform(x0,x1),random.uniform(y0,y1),.03); q.rotation_euler=(0,0,random.uniform(0,6.28))
def reel104(n,m):
    """Shriram Food IPO covers: sack, falling profit, China stop, mill split"""
    if n=='rcsack': _sack(m,-.45,.35,0,1.22,.12,'IPO','red'); bubble(1.15,-.55,2.2,1.75,.8,m['green'],'₹780?',m['white'],.5,None,-.05,-1); _spill(60,-1.9,.2); pile(m,5,9,-.2,1.9); cam((0,-10.2,3.4),(0,0,1.35),56)
    if n=='rcfall': _sack(m,-.85,.35,0,1.05,.15,'₹43 CR','green'); _sack(m,1.05,-.25,0,.74,-.1,'₹32 CR','red'); arrow3([(-.1,2.95),(.5,2.55),(.75,2.75),(1.55,1.95)],m['red'],-.55,.09); _spill(50,-1.8,.3); pile(m,5,7,-.4,1.8,-1.9,-1.5); cam((0,-10.2,3.3),(0,0,1.45),55)
    if n=='rcchina': _ship(m,empty(-.1,.5,.02,(0,0,-.45),.9)); e=empty(.75,-1.05,1.15,(-.08,0,-.1)); cyl(0,0,0,.95,.14,m['white'],(math.pi/2,math.pi/8,0),.03,e,8); cyl(0,-.03,0,.87,.14,m['red'],(math.pi/2,math.pi/8,0),.03,e,8); txt('CHINA',0,-.12,.16,.4,m['white'],ex=.02,p=e); txt('STOP',0,-.12,-.26,.4,m['white'],ex=.02,p=e); cyl(0,.06,-1.05,.06,1.2,m['steel'],p=e); _sack(m,-1.25,-1.0,0,.52,.2,'',n=320); _spill(40,-1.9,.0,-1.95,-1.5); cam((0,-10.2,3.2),(0,0,1.25),56)
    if n=='rcmill': _sack(m,-.8,.3,0,1.16,.15,'83%','red'); _sack(m,1.2,-.35,0,.62,-.1,'17%','green'); _spill(60,-1.9,1.7); pile(m,5,5,.2,1.9,-1.9,-1.6); cam((0,-10.2,3.3),(0,0,1.3),56)
def reel105(n,m):
    """Paise ke 6 rules covers: rule book, salary gone on the 20th, UPI scan, loan to a friend"""
    c=pm()
    if n=='prbook':
        e=empty(0,.45,1.55,(-.12,0,.08)); [box(k*.92,0,0,1.8,.16,2.3,c['g'],.08,e,(0,0,k*.16)) for k in(-1,1)]; [box(k*.9,-.13,0,1.62,.12,2.1,m['white'],.05,e,(0,0,k*.16)) for k in(-1,1)]
        txt('6',-.92,-.3,.22,1.35,m['red'],ex=.05,p=e); txt('RULES',-.92,-.28,-.68,.36,m['dark'],ex=.02,p=e)
        for i in range(6): cyl(.38,-.22,.8-i*.32,.1,.05,[c['b'],c['r'],c['g'],c['o'],c['t'],m['red']][i],(math.pi/2,0,.16),p=e); box(1.05,-.26,.8-i*.32,.95,.03,.1,m['steel'],.02,e,(0,0,.16))
        bundle(1.35,-1.05,0,m,None,.3); bundle(1.35,-1.05,.335,m,None,.2); pile(m,5,11,-1.9,.8); cam((0,-10.2,3.1),(0,0,1.45),56)
    if n=='prtwenty':
        r=empty(-.55,.4,0,(-.05,0,.18)); r.scale=(1.02,)*3; calen(m,r,'20',1.6,'TAREEKH'); e=empty(1.05,-.85,.62,(-.1,0,-.2)); box(0,0,0,1.55,.42,1.1,mat('wlt',(.2,.03,.5),0,.3,coat=1),.12,e); box(.55,-.22,0,.5,.1,.34,mat('wl2',(.33,.08,.75),0,.25,coat=1),.05,e); cyl(.5,-.29,0,.08,.05,m['gold'],(math.pi/2,0,0),p=e); txt('₹0',-.25,-.23,.0,.52,m['white'],ex=.03,p=e); pile(m,5,5,-1.9,-.3); cam((0,-10.2,3.1),(0,0,1.45),56)
    if n=='prscan':
        r=empty(-.6,.35,0,(-.08,0,.2)); r.scale=(1.08,)*3; blank(m,r); random.seed(3)
        for i in range(7):
            for j in range(7):
                if random.random()<.55 or (i in(0,6) and j in(0,6)): box(-.48+i*.16,-.13,2.3-j*.16,.145,.03,.145,m['white'],.01,r)
        box(0,-.13,.72,1.15,.08,.42,m['green'],.08,r); txt('PAID',0,-.19,.72,.27,m['white'],ex=.01,p=r)
        for i,(x,z,a) in enumerate([(1.0,1.0,.3),(1.45,1.9,-.25),(.95,2.75,.4)]): q=empty(x,-.35,z,(.25,a,.3)); bundle(0,0,0,m,q)
        pile(m,5,10,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.6),55)
    if n=='prloan': person(-1.15,.2,0,c['b'],1.3); person(1.2,.2,0,c['r'],1.3); bubble(.55,-.1,3.0,2.5,.8,m['green'],'KAL PAKKA!',m['white'],.36,None,-.04,1); bundle(0,-.75,0,m,None,.15); bundle(0,-.75,.335,m,None,-.1); pile(m,5,11); cam((0,-10.2,3.0),(0,0,1.6),54)
def reel106(n,m):
    """FD ladder covers: torn FD, locked FD, short vs long rate, three ways"""
    c=pm(); K=mat('fdc',(1,.78,.36),0,.3,coat=.8); K2=mat('fdi',(.55,.2,.02),0,.35)
    if n=='fdtorn':
        for k,a,b in((-1,'FIXED','₹3'),(1,'DEPOSIT','LAKH')):
            e=empty(k*1.08,.2,1.75,(-.12,k*.2,k*-.06)); box(0,0,0,1.72,.16,2.0,K,.08,e); box(k*.02,-.085,0,1.5,.04,1.76,K2,.05,e); box(k*.02,-.11,0,1.44,.04,1.7,K,.05,e)
            [box(-k*.9,-.01,-.8+i*.4,.3,.15,.3,K,.02,e,(0,math.pi/4,0)) for i in range(5)]
            txt(a,k*.04,-.14,.42,.33 if k<0 else .3,K2,ex=.02,p=e); txt(b,k*.04,-.14,-.42,.82 if k<0 else .56,m['red'],ex=.05,p=e)
        [coin(-.25+.27*(i%3),-.5-.1*i,2.7-i*.42,m,(1.2+i*.5,.3*i,.4*i)) for i in range(6)]; pile(m,5,13,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.55),55)
    if n=='fdlock':
        e=empty(-.3,.4,1.6,(-.1,0,.14)); box(0,0,0,2.9,.16,2.1,K,.08,e); box(0,-.085,0,2.66,.04,1.86,K2,.05,e); box(0,-.11,0,2.6,.04,1.8,K,.05,e); txt('FIXED DEPOSIT',0,-.14,.5,.31,K2,ex=.02,p=e); txt('₹3 LAKH',-.05,-.14,-.3,.6,c['g'],ex=.05,p=e)
        lock(m,1.25,-.7,.0,1.25); bundle(-1.35,-1.05,0,m,None,.25); bundle(-1.35,-1.05,.335,m,None,.1); pile(m,5,8,-.6,.7); cam((0,-10.2,3.0),(0,0,1.4),56)
    if n=='fdrate':
        for x,h,q,a,b in((-1.0,2.3,c['g'],'6.65%','2 SAAL'),(1.0,1.35,c['r'],'6.05%','5 SAAL+')): box(x,.2,h/2,1.35,.95,h,q,.1); txt(a,x,-.32,h-.52,.46,m['white'],ex=.05); txt(b,x,-.32,h-1.02,.27,m['white'],ex=.03); bundle(x,.1,h,m,None,.2)
        bundle(-1.0,.1,2.635,m,None,-.1); pile(m,5,10,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.45),55)
    if n=='fdways':
        cyl(.35,.35,1.6,.09,3.2,m['steel'])
        for i,(w,q,k) in enumerate((('FD PAR LOAN',c['g'],1),('EK HISSA',c['b'],-1),('TAREEKH',c['o'],1))): e=empty(.35+k*.15,.12,2.85-i*.72,(-.05,0,k*-.1)); box(0,0,0,2.3,.2,.56,q,.08,e); box(k*1.15,0,0,.4,.19,.4,q,.04,e,(0,math.pi/4,0)); txt(w,0,-.12,-.11,.31,m['white'],ex=.03,p=e)
        person(-1.35,-.55,0,c['y'],1.15); bundle(1.2,-.95,0,m,None,.2); bundle(1.2,-.95,.335,m,None,0); pile(m,5,8,-.6,1.9); cam((0,-10.2,3.0),(0,0,1.6),55)
def reel107(n,m):
    """Mutual fund covers: calendar vs rocket, trap podium, seesaw fall, tax towers"""
    c=pm()
    if n=='mfwhen':
        r=empty(-.75,.45,0,(-.05,0,.2)); r.scale=(1.05,)*3; calen(m,r,'KAB?',.86,'PAISA'); person(1.25,-.35,0,c['b'],1.35); bubble(1.15,-.1,3.35,1.9,.75,m['green'],'RETURN?',m['white'],.36,None,.04,1); pile(m,5,10,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.65),55)
    if n=='mftrap':
        for x,h,q,w in((0,1.7,m['gold'],'1'),(-1.3,1.15,c['b'],'2'),(1.3,.8,c['g'],'3')): box(x,.3,h/2,1.2,.95,h,q,.08); txt(w,x,-.22,h*.5-.28,.75,m['white'],ex=.05)
        e=empty(0,.2,2.5,(-.1,0,.1)); box(0,0,0,1.9,.18,1.3,c['r'],.1,e); txt('+44%',0,-.13,-.02,.62,m['white'],ex=.04,p=e); txt('PICHLE SAAL',0,-.13,-.42,.23,m['white'],ex=.02,p=e); arrow3([(.9,3.6),(1.35,3.0),(1.6,3.2),(2.05,1.9)],m['red'],-.3,.11); pile(m,5,11,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.65),54)
    if n=='mfsixty':
        for x,h,q,a,b in((-1.1,1.55,c['r'],'-38%','GIRA'),(1.0,2.75,c['g'],'+61%','CHAHIYE')): box(x,.25,h/2,1.5,.95,h,q,.1); txt(a,x,-.27,h-.72,.55,m['white'],ex=.05); txt(b,x,-.27,h-1.14,.28,m['white'],ex=.03)
        [bundle(-1.1,.2,1.55+k*.335,m,None,.15*(-1)**k) for k in range(1)]; [coin(1.0+.3*(k-1),-.1,3.05,m,(1.3,.2*k,.3*k)) for k in range(3)]; pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.55),54)
    if n=='mftax':
        for x,h,q,a,b in((-1.05,.75,c['g'],'₹9,375','EQUITY'),(1.0,2.7,c['r'],'₹60,000','DEBT')): box(x,.25,h/2,1.6,.95,h,q,.1); txt(b,x,-.27,h-.36,.3,m['white'],ex=.03); txt(a,x,-.27,h-.68 if h<1 else h-.86,.3 if h<1 else .4,m['white'],ex=.04)
        e=empty(-1.05,.2,1.75,(-.1,0,.12)); box(0,0,0,1.5,.16,1.0,m['white'],.06,e); txt('TAX',0,-.12,-.18,.55,m['red'],ex=.03,p=e); bundle(1.0,.2,2.7,m,None,.2); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),54)
def reel109(n,m):
    """Side income covers: five doors, laptop with coins, scam phone, tax slab"""
    c=pm()
    if n=='sidoors':
        for i,q in enumerate(('b','g','o','r','y')):
            x=-1.5+i*.75; z=(.0,.3,.6,.9,1.2)[i]; box(x,.35,z/2+.02,.7,.9,z+.05,m['steel'],.04); box(x,.3,z+.85,.66,.16,1.55,c[q],.06); txt(str(i+1),x,.17,z+.75,.62,m['white'],ex=.04); ball(x+.22,.15,z+.6,.05,m['gold'])
        pile(m,5,14,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='silaptop':
        e=empty(-.2,.3,0,(0,0,.16),1.05); box(0,-.35,.08,3.0,1.5,.14,m['steel'],.06,e); box(0,-.4,.17,2.6,.8,.04,m['dark'],.02,e); l=empty(0,.38,1.15,(-.16,0,0)); l.parent=e; box(0,0,0,3.0,.12,2.0,m['dark'],.08,l); box(0,-.07,0,2.8,.03,1.8,c['b'],.04,l); txt('OFFICE',0,-.1,.25,.42,m['white'],ex=.02,p=l); txt('+ CLIENT',0,-.1,-.4,.5,m['white'],ex=.03,p=l)
        [bundle(1.35,-1.0,k*.335,m,None,.15*(-1)**k) for k in range(3)]; pile(m,5,9,-1.9,.6); cam((0,-10.2,3.4),(0,0,1.35),55)
    if n=='siscam':
        r=empty(-.5,.35,0,(-.06,0,.18)); r.scale=(1.05,)*3; blank(m,r); txt('JOB',0,-.17,2.35,.42,m['white'],ex=.02,p=r); txt('PAKKI!',0,-.17,1.95,.34,m['white'],ex=.02,p=r); box(0,-.17,1.3,1.35,.08,.5,m['red'],.05,r); txt('PEHLE ₹ DO',0,-.23,1.22,.22,m['white'],ex=.02,p=r)
        e=empty(1.05,-.75,1.0,(-.1,.0,-.16)); box(0,0,0,1.9,.16,.85,m['red'],.1,e); txt('SCAM!',0,-.12,-.18,.58,m['white'],ex=.05,p=e); pile(m,5,11,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),55)
    if n=='sitax':
        for x,h,q,a,b in((-1.05,1.0,c['g'],'₹10,000','AAYE'),(1.0,2.2,c['r'],'TAX?','SLAB')): box(x,.25,h/2,1.6,.95,h,q,.1); txt(a,x,-.27,h-.52,.4,m['white'],ex=.05); txt(b,x,-.27,h-.85,.26,m['white'],ex=.03)
        [bundle(-1.05,.2,1.0+k*.335,m,None,.15*(-1)**k) for k in range(2)]; e=empty(1.0,.15,2.95,(-.1,0,-.12)); box(0,0,0,1.7,.14,1.15,m['white'],.06,e); txt('NOTICE',0,-.1,.1,.34,m['red'],ex=.03,p=e); [box(0,-.08,-.15-i*.17,1.2,.02,.06,m['steel'],0,e) for i in range(2)]; pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.6),54)
def reel110(n,m):
    """IPO fail covers: cancelled application, locked money, SME lots, stuck calendar"""
    c=pm()
    def form(e,top,col):
        box(0,0,0,2.2,.12,2.7,m['white'],.05,e); box(0,-.07,.95,2.2,.06,.7,col,.03,e); txt(top,0,-.12,.82,.4,m['white'],ex=.02,p=e); [box(-.15+.1*i,-.08,.3-i*.24,1.5-.2*i,.02,.08,m['steel'],0,e) for i in range(3)]
    if n=='ipfail':
        e=empty(-.55,.4,1.6,(-.1,0,.16)); form(e,'IPO FORM',c['b']); s=empty(0,-.14,-.55,(0,.2,0)); s.parent=e; box(0,0,0,2.3,.1,.62,m['red'],.06,s); txt('CANCEL',0,-.07,-.15,.46,m['white'],ex=.04,p=s); [bundle(1.35,-.9,k*.335,m,None,.15*(-1)**k) for k in range(2)]; txt('?',1.35,-.9,1.0,1.1,m['gold'],ex=.1); pile(m,5,8,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.5),55)
    if n=='iplock':
        [bundle(-.75+k*.0,.3,k*.335,m,None,.1*(-1)**k) for k in range(5)]; txt('₹15,000',-.7,-.6,1.95,.42,m['white'],ex=.05); lock(m,1.05,-.45,.95,1.35); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.45),54)
    if n=='ipsme':
        for x,h,q,a,b in((-1.05,2.6,c['r'],'₹2 LAKH','PEHLE'),(1.0,1.3,c['g'],'₹1 LAKH','AB?')): box(x,.25,h/2,1.6,.95,h,q,.1); txt(a,x,-.27,h-.6,.38,m['white'],ex=.05); txt(b,x,-.27,h-.98,.3,m['white'],ex=.03)
        e=empty(1.0,.2,1.95,(-.1,0,-.1)); box(0,0,0,1.6,.14,1.0,c['y'],.08,e); txt('RISK',0,-.1,.02,.38,m['dark'],ex=.03,p=e); txt('SAME',0,-.1,-.36,.32,m['dark'],ex=.03,p=e); bundle(-1.05,.2,2.6,m,None,.2); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),54)
    if n=='ipstuck':
        calen(m,empty(-.55,.45,0,(0,0,.14),1.05),'T+2',1.05,'UNBLOCK'); lock(m,1.25,-.75,.72,.95); pile(m,5,9,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.55),55)
def reel104a(n,m):
    """Capital gains tax covers: parliament-style tax pile, loss still taxed, 12 months, set off"""
    c=pm()
    if n=='ltwall':
        for x,h,q,a in((-1.25,.55,m['steel'],'2018'),(.75,2.75,c['g'],'2026')): box(x,.3,h/2,1.35,.95,h,q,.1); txt(a,x,-.23,h-.42,.36,m['white'],ex=.03)
        txt('TAX',.75,-.23,1.35,.62,m['white'],ex=.05); bundle(.75,.25,2.75,m,None,.2); bundle(.75,.25,3.085,m,None,-.1); pile(m,5,13,-1.9,1.9); arrow3([(-1.5,1.3),(-.7,1.9),(-.35,1.7),(-.1,2.9)],m['green'],-.3,.1); cam((0,-10.2,3.2),(0,0,1.6),54)
    if n=='ltloss':
        e=empty(-.55,.35,1.7,(-.08,0,.16)); box(0,0,0,2.6,.18,2.2,m['dark'],.1,e); box(0,-.09,0,2.4,.03,2.0,m['screen'],.05,e); arrow3([(-1.0,.65),(-.4,.2),(0,.4),(.95,-.7)],m['red'],-.18,.08,e); txt('LOSS',.45,-.14,.45,.45,m['red'],ex=.03,p=e); s=empty(1.25,-.7,.95,(-.1,0,-.16)); box(0,0,0,1.45,.12,1.75,m['white'],.05,s); txt('TAX',0,-.09,.35,.5,m['red'],ex=.03,p=s); [box(0,-.08,-.05-i*.22,1.0,.02,.07,m['steel'],0,s) for i in range(3)]; pile(m,5,9,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.45),55)
    if n=='lttime':
        calen(m,empty(-.6,.45,0,(0,0,.14),1.05),'12',1.4,'MAHINE'); b=empty(1.25,-.6,.95,(-.1,0,-.18)); box(0,0,0,1.5,.14,1.7,m['white'],.06,b); txt('TAX',0,-.1,.35,.42,m['dark'],ex=.02,p=b); txt('20%',0,-.1,-.12,.38,m['red'],ex=.03,p=b); txt('12.5%',0,-.1,-.6,.36,c['g'],ex=.03,p=b); pile(m,5,9,-1.9,.5); cam((0,-10.2,3.0),(0,0,1.55),55)
    if n=='ltset':
        for x,h,q,a in((-1.1,2.5,c['g'],'PROFIT'),(1.0,1.3,c['r'],'LOSS')): box(x,.25,h/2,1.6,.95,h,q,.1); txt(a,x,-.27,h-.5,.36,m['white'],ex=.05)
        box(0,-.3,1.0,.42,.2,.12,m['gold'],.04); bundle(-1.1,.2,2.5,m,None,.2); e=empty(1.0,.15,2.05,(-.1,0,-.12)); box(0,0,0,1.75,.14,1.0,m['white'],.06,e); txt('TAX KAM',0,-.1,-.12,.32,c['g'],ex=.03,p=e); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),54)
def reel105a(n,m):
    """r105 one strategy, r106 fibonacci 2, r107 what is a share"""
    c=pm()
    if n=='stzero':
        box(0,.3,1.0,3.2,.9,1.7,m['dark'],.12); box(0,-.17,1.05,2.8,.04,1.25,m['screen'],.05); txt('0',0,-.24,.6,1.15,m['red'],ex=.06); arrow3([(1.9,1.2),(1.9,2.5),(1.1,3.0),(-.8,3.0),(-1.5,2.7),(-1.5,2.15)],m['red'],.2,.11); [box(-1.5+i*.75,-.75,.2,.6,.4,.4,q,.06) for i,q in enumerate((c['b'],c['g'],m['gold'],c['r'],m['white']))]; [txt(str(i+1),-1.5+i*.75,-.98,.07,.3,m['dark'] if i in(2,4) else m['white'],ex=.02) for i in range(5)]; pile(m,5,7,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='stcoin':
        [cyl(x,.1,1.15+z,.72,.16,m['gold'],rot=(math.pi/2+.1,0,.1*(x)),bev=.03) for x,z in((-1.5,0),(0,.55),(1.5,0))]; [txt('TAIL',x,-.1,1.03+z,.38,m['dark'],ex=.03) for x,z in((-1.5,0),(0,.55),(1.5,0))]; [txt('LOSS',x,-.6,.15,.34,m['red'],ex=.03) for x in(-1.5,0,1.5)]; pile(m,5,9,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.3),54)
    if n=='strule':
        e=empty(-.35,.35,1.6,(-.08,0,.1)); box(0,0,0,2.3,.14,2.8,m['white'],.06,e); box(0,-.08,1.08,2.3,.04,.55,c['b'],.03,e); txt('MERE RULE',0,-.13,.98,.3,m['white'],ex=.02,p=e)
        for i,t in enumerate(('ENTRY','STOP LOSS','NO TRADE')): box(-.8,-.09,.42-i*.65,.3,.05,.3,c['g'],.05,e); txt(t,.22,-.1,.32-i*.65,.27,m['dark'],ex=.015,p=e)
        g=empty(1.45,-.5,1.1,(0,.45,0)); cyl(0,0,0,.13,1.7,m['gold'],bev=.03,p=g); cyl(0,0,-.98,.07,.26,m['dark'],bev=.02,p=g); pile(m,5,10,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.45),54)
    if n=='stratio':
        for x,h,q,a,b in((-1.05,1.5,c['g'],'4/10','PROFIT'),(1.05,2.4,c['r'],'7/10','LOSS')): box(x,.3,h/2,1.65,.95,h,q,.1); txt(a,x,-.23,h-.62,.52,m['white'],ex=.05); txt(b,x,-.23,h-1.1,.32,m['white'],ex=.03)
        bundle(-1.05,.25,1.5,m,None,.2); bundle(-1.05,.25,1.735,m,None,-.1); pile(m,5,13,-1.9,.4); arrow3([(.3,3.3),(.8,2.9),(1.05,3.1),(1.9,2.0)],m['red'],-.3,.1); cam((0,-10.2,3.0),(0,0,1.55),54)
    if n=='stangry':
        e=empty(-.55,.3,1.55,(-.08,0,.16)); box(0,0,0,1.55,.18,2.9,m['dark'],.16,e); box(0,-.09,0,1.38,.03,2.7,m['screen'],.12,e); arrow3([(-.45,.9),(-.1,.4),(.1,.55),(.45,-.2)],m['red'],-.15,.07,e); box(0,-.14,-.85,1.1,.08,.42,c['r'],.08,e); txt('BUY x2',0,-.2,-.93,.26,m['white'],ex=.02,p=e)
        ball(1.25,-.2,1.05,.78,c['r']); [ball(x,-.93,1.2,.1,m['white']) for x in(1.0,1.5)]; [ball(x,-1.02,1.18,.05,m['dark']) for x in(1.0,1.5)]; [box(x,-.95,1.42,.38,.08,.09,m['dark'],.02,rot=(0,r,0)) for x,r in((.98,.45),(1.52,-.45))]; box(1.25,-.94,.78,.42,.08,.08,m['dark'],.02); pile(m,5,8,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.5),55)
    if n in('fbzone','fbdrop'):
        L=[(0,1.0),(1.0,2.0),(2.0,3.1),(3.1,1.9),(1.9,.75),(.75,1.4),(1.4,2.3),(2.3,1.2),(1.2,.45)] if n=='fbzone' else [(3.1,2.6),(2.6,2.75),(2.75,1.9),(1.9,1.4),(1.4,.9),(.9,.3)]
        for i,(a,b) in enumerate(L): X=-1.8+i*(.45 if n=='fbzone' else .5); q=m['green'] if b>a else m['red']; box(X,.1,(a+b)/2+.12,.3,.3,abs(b-a),q,.05); cyl(X,.1,(a+b)/2+.12,.03,abs(b-a)+.45,q)
        if n=='fbzone': box(0,.5,2.42,4.5,.05,.5,c['b'],.03); txt('0.7 - 0.786',1.35,.42,2.33,.3,m['white'],ex=.03); ingot(m,1.35,-.9,0,1.3,.6,.38,.15,None,'GOLD',.26)
        else: ingot(m,1.2,-.3,.0,1.7,.8,.5,-.15,None,'GOLD',.36); ingot(m,1.25,.1,.52,1.5,.75,.45,.1,None,'GOLD',.32); arrow3([(.3,3.2),(1.0,2.6),(1.2,2.75),(1.9,1.6)],m['red'],-.3,.1)
        pile(m,5,7,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='fblines':
        e=empty(0,.35,1.65,(-.06,0,0)); box(0,0,0,3.9,.16,2.9,m['dark'],.1,e); box(0,-.09,0,3.7,.03,2.7,m['screen'],.06,e)
        for t,z,q in(('0.786',.95,c['g']),('0.618',.45,m['gold']),('0.5',-.02,c['b']),('0.382',-.5,c['r'])): box(-.35,-.13,z,2.7,.05,.06,q,.01,e); txt(t,1.4,-.13,z-.1,.3,m['white'],ex=.02,p=e)
        arrow3([(-1.6,1.1),(-1.0,.1),(-.6,.5),(.1,-1.0)],m['red'],-.25,.08,e); txt('?',1.45,-.9,.2,1.1,m['gold'],ex=.1); pile(m,5,9,-1.9,1.0); cam((0,-10.2,3.0),(0,0,1.55),54)
    if n=='fbback':
        for x,h,q,a in((-1.35,2.6,c['g'],'100'),(0,1.1,c['r'],'50'),(1.35,1.85,m['gold'],'75')): box(x,.3,h/2,1.1,.95,h,q,.1); txt(a,x,-.23,h-.62,.52,m['white'] if a!='75' else m['dark'],ex=.05)
        arrow3([(-1.2,3.2),(-.5,2.5),(-.1,1.6)],m['red'],-.2,.09); txt('?',1.35,.2,2.0,1.1,m['white'],ex=.1); pile(m,5,11,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.55),54)
    if n in('shown','shbox','shdemat','shcheap'):
        W=lambda X,h,w,q,t: (box(X,.5,h/2,w,.95,h,q,.06),[box(X-w/2+.25+i*(w-.5)/2,.0,.5+k*.5,.22,.06,.28,m['band'],.02) for i in range(3) for k in range(int((h-.7)/.5))],box(X,.02,h+.16,w*.96,.3,.36,m['dark'],.06),txt(t,X,-.16,h+.07,.25,m['white'],ex=.02))
        if n=='shown': W(-.55,2.5,2.0,c['b'],'COMPANY'); e=empty(1.3,-.7,1.0,(-.1,0,-.15)); box(0,0,0,1.6,.1,1.1,m['white'],.05,e); txt('MAALIK',0,-.08,.12,.3,c['b'],ex=.02,p=e); txt('AAP?',0,-.08,-.35,.36,m['red'],ex=.03,p=e)
        if n=='shbox':
            box(-.6,.3,1.45,2.4,.3,2.4,m['dark'],.06); [box(-1.5+i*.45,.08,.55+k*.45,.38,.14,.38,m['gold'] if (i,k)==(4,4) else c['b'],.04) for i in range(5) for k in range(5)]; e=empty(1.4,-.6,.95,(-.1,0,-.15)); box(0,0,0,1.35,.1,1.3,m['white'],.05,e); txt('1 SHARE',0,-.08,.18,.25,m['dark'],ex=.02,p=e); txt('AAPKA',0,-.08,-.3,.33,c['g'],ex=.03,p=e)
        if n=='shdemat':
            e=empty(-1.0,.3,1.45,(-.08,0,.16)); box(0,0,0,1.45,.18,2.7,m['dark'],.16,e); box(0,-.09,0,1.28,.03,2.5,m['screen'],.12,e); txt('BROKER',0,-.12,.55,.28,m['white'],ex=.02,p=e); txt('BAND?',0,-.12,-.05,.36,m['red'],ex=.03,p=e); box(1.0,.2,1.0,1.7,1.3,2.0,m['steel'],.12); cyl(1.0,-.5,1.1,.42,.12,m['gold'],rot=(math.pi/2,0,0)); [box(1.0,-.6,1.1,.75,.08,.09,m['dark'],.02,rot=(0,r,0)) for r in(0,1.05,2.1)]; txt('DEMAT',1.0,-.5,1.62,.28,m['dark'],ex=.02)
        if n=='shcheap':
            for X,q,a,b in((-1.05,c['b'],'10','1,000 CR'),(1.05,c['r'],'10,000','100 CR')): e=empty(X,-.1,1.85,(-.08,0,-.06*X)); box(0,0,0,1.85,.14,1.5,q,.08,e); txt('SHARE',0,-.1,.35,.26,m['white'],ex=.02,p=e); txt(chr(8377)+a,0,-.1,-.25,.5 if len(a)<4 else .4,m['white'],ex=.04,p=e); box(X,.4,.5,1.7,.8,1.0,m['dark'],.08); txt(b,X,-.06,.42,.3,m['gold'],ex=.02)
        pile(m,5,9,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),54)
def reel108(n,m):
    """Dukaan ke money rules covers: shop, chai jar, no cost EMI card, CTC letter"""
    c=pm()
    if n=='dkshop':
        e=empty(-.25,.45,0,(0,0,.16),1.02); box(0,0,1.15,2.7,1.3,2.3,mat('dkw',(.75,.42,.16),0,.4,coat=.5),.05,e); box(0,-.68,1.3,2.2,.05,1.2,mat('dki',(.12,.05,.02),0,.6),.02,e); box(0,-.85,.42,2.7,.5,.85,mat('dkc',(.32,.12,.03),0,.35,coat=.7),.05,e)
        for i in range(7): box(-1.2+i*.4,-.82,2.35,.4,.75,.14,(m['white'],c['r'])[i%2],.05,e,(.5,0,0))
        [box(-.85+i*.42,-.8,1.2,.32,.2,.55+.12*(i%2),[c['y'],c['b'],c['g'],c['o'],c['r']][i],.05,e) for i in range(5)]; box(0,-.1,3.02,1.9,.2,.52,c['g'],.08,e); txt('5 RULES',0,-.23,2.88,.38,m['white'],ex=.03,p=e)
        bundle(1.4,-1.1,0,m,None,-.2); bundle(1.4,-1.1,.335,m,None,0); pile(m,5,9,-1.9,.8); cam((0,-10.2,3.2),(0,0,1.45),55)
    if n=='dkchai':
        for x,h,q,a,b in((-1.05,2.6,c['b'],'₹2,000','SALE'),(1.0,1.1,c['g'],'₹700','BACHA')): box(x,.25,h/2,1.6,.95,h,q,.1); txt(a,x,-.27,h-.62,.44,m['white'],ex=.05); txt(b,x,-.27,h-.98,.28,m['white'],ex=.03)
        cy=mat('kul',(.5,.17,.05),0,.55); cyl(1.0,.2,1.55,.34,.75,cy,bev=.05); cyl(1.0,.2,1.9,.3,.06,mat('tea',(.45,.18,.05),0,.15,coat=1)); bundle(-1.05,.2,2.6,m,None,.2); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),54)
    if n=='dkemi':
        r=empty(-.75,.35,0,(-.08,0,.2)); r.scale=(1.05,)*3; blank(m,r); txt('₹0',0,-.17,1.75,.6,m['white'],ex=.03,p=r); txt('EMI',0,-.17,1.3,.36,m['white'],ex=.02,p=r); e=empty(1.1,-.3,1.35,(-.12,0,-.18)); box(0,0,0,1.75,.1,2.5,m['white'],.05,e); txt('BILL',0,-.08,.75,.42,m['dark'],ex=.02,p=e)
        for i,(a,q) in enumerate((('GST',m['red']),('+ FEE',m['red']))): txt(a,0,-.08,.2-i*.45,.36,q,ex=.02,p=e)
        txt('₹685',0,-.08,-.85,.55,m['red'],ex=.04,p=e); pile(m,5,11,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.45),55)
    if n=='dkctc':
        e=empty(-.65,.4,1.65,(-.1,0,.16)); box(0,0,0,2.2,.12,2.9,m['white'],.05,e); box(0,-.07,1.05,2.2,.06,.7,c['b'],.03,e); txt('OFFER LETTER',0,-.12,.95,.25,m['white'],ex=.015,p=e); txt('CTC',0,-.09,.2,.4,m['dark'],ex=.02,p=e); txt('₹6 LAKH',0,-.09,-.4,.5,c['g'],ex=.04,p=e); [box(-.2+.1*i,-.08,-.8-i*.2,1.5-.2*i,.02,.07,m['steel'],0,e) for i in range(3)]
        w=empty(1.25,-.75,.62,(-.1,0,-.2)); box(0,0,0,1.55,.42,1.1,mat('wlt8',(.2,.03,.5),0,.3,coat=1),.12,w); box(.55,-.22,0,.5,.1,.34,mat('wl8',(.33,.08,.75),0,.25,coat=1),.05,w); txt('?',-.25,-.23,-.22,.75,m['gold'],ex=.04,p=w); pile(m,5,8,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.6),55)
def reel103o(n,m):
    """Order book covers: order clipboards, cable drums and copper"""
    c=pm(); CU=mat('cuw',(.75,.22,.06),1,.22,coat=.6); W=mat('wood',(.42,.2,.07),0,.45,coat=.4); K=mat('blk',(.02,.02,.025),0,.3,coat=1)
    def board(x,y,z,s,big,sub,col,rot=0,rows=3):
        e=empty(x,y,z,(-.1,0,rot),s); box(0,0,1.35,2.1,.12,2.7,col,.09,e); box(0,-.09,1.28,1.86,.06,2.36,m['white'],.04,e); box(0,-.13,2.62,.8,.16,.26,m['steel'],.06,e)
        txt('ORDER BOOK',0,-.13,2.12,.235,m['dark'],ex=.01,p=e); txt(big,0,-.13,1.5,.44 if len(big)<8 else .36,m['red'],ex=.03,p=e); txt(sub,0,-.13,1.2,.2,m['dark'],ex=.01,p=e)
        [box(-.2,-.13,.85-i*.27,1.2,.02,.09,m['steel'],.01,e) for i in range(rows)]; return e
    def drum(x,y,z,s,wire,rot=0):
        e=empty(x,y,z,(0,0,rot),s); [cyl(k*.52,0,.95,.95,.13,W,(0,math.pi/2,0),p=e) for k in(-1,1)]; [cyl(-.4+i*.135,0,.95,.66,.15,wire,(0,math.pi/2,0),.06,e) for i in range(7)]; [cyl(k*.6,0,.95,.2,.05,m['steel'],(0,math.pi/2,0),p=e) for k in(-1,1)]; return e
    if n=='obmain': board(-.55,.3,0,1.16,'₹11,300 CR','ORDER, PROFIT NAHI',c['b'],.14); drum(1.25,-.55,0,.86,c['r'],-.5); pile(m,5,10,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.55),55)
    if n=='obtwo': board(-1.02,.35,0,.98,'₹11,300 CR','COMPANY 1',c['b'],.16); board(1.05,.05,0,.98,'₹3,500 CR','COMPANY 2',c['g'],-.16); txt('?',0,-1.25,.15,1.1,m['gold'],ex=.12); pile(m,5,9,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.45),55)
    if n=='obcable':
        e=empty(-.95,.4,1.75,(-.12,0,.2)); box(0,0,0,1.55,.26,1.55,m['dark'],.08,e); box(0,-.14,0,1.05,.1,1.05,c['b'],.06,e); txt('AI',0,-.22,-.2,.62,m['white'],ex=.04,p=e)
        for i in range(5): [box(k*.92,0,-.56+i*.28,.34,.1,.1,m['gold'],.02,e) for k in(-1,1)]; [box(-.56+i*.28,0,k*.92,.1,.1,.34,m['gold'],.02,e) for k in(-1,1)]
        drum(1.05,-.25,0,1.12,c['o'],-.45); cyl(-.35,-1.25,.2,.2,2.1,K,(0,math.pi/2,.12)); [cyl(.85+.02*j,-1.12+.11*math.cos(j*1.05),.2+.11*math.sin(j*1.05),.05,.7,CU,(0,math.pi/2,.12)) for j in range(6)]; pile(m,5,7,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.45),55)
    if n=='obfour':
        e=empty(-.35,.35,0,(-.1,0,.14),1.14); box(0,0,1.35,2.2,.12,2.75,c['r'],.09,e); box(0,-.09,1.28,1.96,.06,2.42,m['white'],.04,e); box(0,-.13,2.67,.8,.16,.26,m['steel'],.06,e); txt('4 SAWAAL',0,-.13,2.1,.33,m['red'],ex=.02,p=e)
        for i,w in enumerate(['SALES?','PAKKA?','TIME?','PROFIT?']): cyl(-.7,-.15,1.78-i*.43,.16,.06,c['b'],(math.pi/2,0,0),p=e); txt(str(i+1),-.7,-.2,1.7-i*.43,.22,m['white'],ex=.01,p=e); txt(w,.18,-.13,1.69-i*.43,.27,m['dark'],ex=.012,p=e)
        drum(1.4,-.75,0,.72,c['g'],-.5); pile(m,5,9,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.55),55)
def reel103(n,m):
    L,T=(0,-10.2,3.4),(0,0,1.45)
    if n=='sghouse': _house(m,empty(-.1,.15,0,(0,0,.28),1.12)); _sun(m,1.55,.6,3.45,.4); _batt(m,1.55,-1.0,0,.72); pile(m,5,10,-1.9,.9)
    if n=='sgdead': calen(m,empty(-.55,.45,0,(0,0,.14),1.05),'31',1.4,'MARCH'); _house(m,empty(1.0,-.85,0,(0,0,-.3),.62)); pile(m,8,7,-1.9,-.4)
    if n=='sgmoney':
        [_solar(m,-1.35+i*1.35,.75-.1*i,1.0+.42*i,None,(1.15,0,0),1,1+i,.98) for i in range(3)]
        [[bundle(-1.35+i*1.35,-.55,k*.33,m,None,.12*(-1)**k) for k in range((1,2,3)[i])] for i in range(3)]; pile(m,6,9,-1.9,1.9); _sun(m,-1.35,.9,3.2,.36)
    if n=='sgseven': calen(m,empty(-.35,.4,0,(0,0,.1),1.08),'7',1.6,'DIN'); g=empty(1.25,-1.0,0,(-.12,0,-.3)); [box(.02*i,.03*i,.85,1.3,.03,1.7,m['white'],.02,g) for i in range(3,-1,-1)]; [box(-.02,-.03,1.4-i*.22,.95-.2*(i%2),.02,.07,m['steel'],0,g) for i in range(4)]; box(0,-.04,.35,1.0,.04,.3,m['redg'],.03,g); txt('BAND?',0,-.07,.35,.21,m['white'],ex=.006,p=g); pile(m,8,7,-1.9,-.6)
    cam(L,T,54)
def reel100a(n,m):
    L,T=(0,-10.2,3.2),(0,0,1.65); G=mat('gb',(.02,.55,.12),0,.2,coat=1); R=mat('rb',(.8,.02,.015),0,.2,coat=1)
    def tool(e,lab=True):
        box(0,0,1.85,3.5,.16,3.5,m['dark'],.1,e); box(0,-.075,1.85,3.3,.03,3.3,m['screen'],.05,e); box(.55,-.16,2.35,1.9,.14,1.6,G,.05,e); box(.55,-.16,1.05,1.9,.14,.85,R,.05,e); box(.1,-.2,1.52,3.0,.1,.05,m['white'],.01,e)
        if lab: txt('TARGET',.55,-.25,2.5,.36,m['white'],ex=.015,p=e); txt('STOP',.55,-.25,1.05,.36,m['white'],ex=.015,p=e)
        for i,(a,b) in enumerate([(.75,1.05),(.95,1.3),(1.2,1.0),(1.05,1.5)]): x=-1.4+i*.27; box(x,-.16,(a+b)/2,.17,.12,abs(b-a)+.05,m['green'] if b>a else m['red'],.02,e); box(x,-.16,(a+b)/2,.03,.04,abs(b-a)+.4,m['steel'],0,e)
    if n=='rrtool': tool(empty(-.05,.45,0,(0,0,.14))); pile(m,5,14,-1.9,1.9)
    if n=='rrratio':
        for i in range(2): box(.85,.1,.5+i*1.05,1.5,.9,.98,G,.12); txt('+',.85,-.4,.5+i*1.05,.7,m['white'],ex=.03)
        box(-.95,.1,.5,1.5,.9,.98,R,.12); txt('−',-.95,-.4,.5,.7,m['white'],ex=.03); txt('1 : 2',0,.2,2.95,1.1,m['gold'],ex=.1); pile(m,5,14,-1.9,1.9)
    if n=='rrten':
        for i in range(10): X=-1.6+(i%5)*.8; Z=1.75-1.05*(i//5); M=R if i<6 else G; box(X,.3-.5*(i//5),Z-.15,.72,.6,.92,M,.12); txt('×' if i<6 else '✓' if 0 else '+',X,-.05-.5*(i//5),Z-.15,.6,m['white'],ex=.03)
        arrow3([(-1.6,2.6),(-.5,3.0),(.1,2.75),(1.6,3.75)],m['glow'],.2,.1); pile(m,5,12,-1.9,1.9)
    if n=='rrthree': e=empty(-.2,.6,0,(0,0,.12),.92); tool(e,False); [ (box(-1.25+i*1.25,-1.15,.5,1.0,.7,1.0,R,.14), txt(str(i+1),-1.25+i*1.25,-1.55,.5,.75,m['white'],ex=.03)) for i in range(3)]; pile(m,5,5,-1.9,1.9)
    cam(L,T,54)
def reel101a(n,m):
    B=mat('eb',(.01,.09,.95),0,.18,emit=.7,coat=1); O=mat('eo',(1,.3,.01),0,.18,emit=.55,coat=1); RR=mat('rb',(.8,.02,.015),0,.2,coat=1); L,T=(0,-10.2,3.2),(0,0,1.65)
    def curve(pts,M,r,y=0,p=None):
        c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=12; c.resolution_u=16; c.use_fill_caps=True; q=c.splines.new('NURBS'); q.points.add(len(pts)-1); q.order_u=4; q.use_endpoint_u=True
        for t,a in zip(q.points,pts): t.co=(a[0],y,a[1],1)
        o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); c.materials.append(M); return par(o,p)
    def tube(pts,M,y=-.35,r=.095,p=None): curve(pts,M,r,y,p); ball(pts[0][0],y,pts[0][1],r,M,p); ball(pts[-1][0],y,pts[-1][1],r*2.1,M,p)
    def tag(w,x,z,M,W): box(x,-.2,z,W,.22,.78,M,.12); txt(w,x,-.33,z,.56,m['white'],ex=.02)
    def ch(k=1,e20=.3,sc=1,lines='b',step=False):
        C=[(.6,1.0),(1.0,.8),(.8,1.35),(1.35,1.65),(1.65,1.3),(1.3,1.95),(1.95,2.4),(2.4,2.1),(2.1,3.0)] if not step else [(.75,.95),(.95,.75),(.75,.95),(.95,.78),(.78,.98),(.98,2.5),(2.5,2.75),(2.75,2.6),(2.6,2.9)]
        candles(m,C,y=.25); X=[-1.75+i*.44 for i in range(9)]
        def e(a): 
            v=C[0][0]; o=[]
            for c in C: v+=a*(c[1]-v); o.append(v)
            return [(x,z-.02) for x,z in zip(X,o)]
        def fine(P): return [(P[i][0]+(P[i+1][0]-P[i][0])*t/4,P[i][1]+(P[i+1][1]-P[i][1])*(t/4)**2*(3-t/2)) for i in range(len(P)-1) for t in range(4)]+[P[-1]]
        if 'o' in lines: tube(fine(e(.14)),O,-.3)
        if 'b' in lines: tube(fine(e(.34)),B,-.42)
    if n=='emaline': ch(); tag('EMA',-1.0,3.0,B,1.7); pile(m,5,14,-1.9,1.9)
    if n=='emavs': ch(lines='ob',step=True); tag('EMA',-1.0,3.2,B,1.7); tag('MA',-1.0,2.25,O,1.7); pile(m,6,12,-1.9,1.9)
    if n=='emamag':
        e=empty(.05,.1,1.75,(0,-.25,.1),1.12); D=mat('mb',(.01,.1,.95),0,.16,coat=1); W=m['steel']; P=[(-.95,0)]+[(-.95*math.cos(a),-.95*math.sin(a)) for a in [i*math.pi/20 for i in range(1,20)]]+[(.95,0)]
        curve([(-.95,.35)]+[(x*1.0,z*1.0) for x,z in P]+[(.95,.35)],D,.36,0,e)
        for sx in(-1,1): cyl(sx*.95,0,.4,.36,.8,D,bev=.01,p=e); cyl(sx*.95,0,1.0,.365,.45,W,bev=.03,p=e)
        txt('EMA',0,-.37,-.95,.42,m['white'],ex=.02,p=e)
        for x,z,c in((-1.15,3.55,'g'),(.6,3.75,'g'),(-.2,3.25,'r')): M=mat('m'+c,(.02,.62,.05) if c=='g' else (.8,.02,.01),0,.2,emit=.25,coat=.8); box(x,.1,z,.3,.3,.62,M,.04); cyl(x,.1,z,.025,1.0,M,bev=0)
        pile(m,5,14,-1.9,1.9)
    if n=='emathree': ch(); [(box(-1.25+i*1.25,-1.15,.5,1.0,.7,1.0,RR,.14),txt(str(i+1),-1.25+i*1.25,-1.55,.5,.75,m['white'],ex=.03)) for i in range(3)]; pile(m,5,5,-1.9,1.9)
    cam(L,T,54)
def _cobalt(m,x,y,z,s=1,p=None,lab=True,rot=.3):
    # polished cobalt cube with its symbol, on rough metal lumps
    e=empty(x,y,z,(0,0,rot),s); par(e,p); cm=mat('cob',(.30,.40,.62),1,.2,coat=.4); box(0,0,.62,1.2,1.2,1.2,cm,.07,e)
    if lab: txt('Co',0,-.62,.66,.68,m['white'],ex=.03,p=e); txt('27',-.36,-.62,1.02,.2,m['white'],ex=.02,p=e)
    return e
def _lump(x,y,z,r,seed,M):
    from mathutils import noise,Vector as V
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6,radius=1,location=(x,y,z)); o=bpy.context.object
    for v in o.data.vertices:
        d=v.co.normalized(); k=1+.28*noise.noise(d*1.4+V((seed,0,0)))+.13*noise.noise(d*4+V((0,seed,0)))+.05*noise.noise(d*11+V((0,0,seed))); v.co=d*k
    o.scale=(r*1.15,r,r*.8); o.data.materials.append(M); [setattr(f,'use_smooth',True) for f in o.data.polygons]; return o
def _drone(m,x,y,z,s,rot):
    e=empty(x,y,z,rot,s); D=mat('dr',(.035,.04,.055),.35,.3,coat=.8); G=mat('drb',(.05,.055,.07),0,.12,tr=0,coat=1); box(0,0,0,1.15,.75,.34,D,.13,e); ball(0,-.42,-.12,.17,m['steel'],e); ball(0,-.54,-.12,.1,mat('le',(.9,.03,.02),emit=2.5),e)
    for a in(-1,1):
        for b in(-1,1):
            r=math.atan2(b*.8,a*1.0); box(a*.62,b*.5,.05,.95,.12,.1,D,.04,e,(0,0,r)); cyl(a*1.0,b*.82,.12,.13,.3,m['steel'],p=e); cyl(a*1.0,b*.82,.3,.55,.025,G,bev=.008,p=e); ball(a*1.0,b*.82-.13,.02,.05,mat('lg',(.05,1,.2) if a>0 else (1,.05,.03),emit=3),e)
    return e
def reel102a(n,m):
    L,T=(0,-10.2,3.3),(0,0,1.45); R=mat('ro',(.36,.38,.42),.95,.36); R2=mat('ro2',(.16,.2,.32),.9,.3); RR=mat('rb',(.8,.02,.015),0,.2,coat=1)
    if n=='cbdrone': _drone(m,.05,.2,3.0,1.12,(.22,.1,.22)); _cobalt(m,.0,-.35,0,.95); _lump(-1.35,-.2,.42,.62,3,R); _lump(1.4,-.1,.45,.66,8,R2); _lump(.95,-1.3,.2,.3,5,R); pile(m,5,7,-1.9,1.9)
    if n=='cbmetal': _cobalt(m,.05,-.25,.72,1.45); _lump(-1.15,.25,.5,.85,3,R); _lump(1.2,.2,.52,.9,8,R2); _lump(0,.1,.35,.8,12,R); _lump(-.75,-1.15,.22,.36,5,R2); _lump(.95,-1.2,.24,.4,7,R); pile(m,6,9,-1.9,1.9)
    if n=='cbphone':
        e=empty(-.6,.35,0,(-.08,0,.24),1.12); blank(m,e); box(0,-.12,1.75,.62,.04,1.05,m['white'],.05,e); box(0,-.12,2.33,.26,.04,.12,m['white'],.02,e); box(0,-.15,1.75,.5,.03,.93,m['dark'],.04,e); [box(0,-.18,1.42+i*.3,.4,.03,.22,mat('okg',(.02,.6,.06),0,.25,emit=.8),.03,e) for i in range(3)]; txt('BATTERY',0,-.12,.8,.24,m['white'],ex=.008,p=e)
        _cobalt(m,1.15,-.65,0,.98,rot=-.2); _lump(.2,-1.35,.2,.32,5,R); pile(m,8,8,-1.9,1.9)
    if n=='cbfive':
        _cobalt(m,0,.7,1.0,1.3); _lump(-1.0,.75,.55,.75,3,R); _lump(1.05,.75,.55,.78,8,R2)
        for i in range(5): box(-1.6+i*.8,-1.15,.36,.68,.6,.72,RR if i==4 else m['green'],.1); txt(str(i+1),-1.6+i*.8,-1.48,.38,.5,m['white'],ex=.03)
        pile(m,5,5,-1.9,1.9)
    cam(L,T,54)
def scene(n,out,spl):
    s=reset(spl=spl); m=mats(); red=n in('bank','bankfam','policyx','policylock','goldfall','goldbank','tfall','cardlock','scamcall','wscam','xcrash','x3','jpbank','jpmule','bkdown','j_brk','j_hook','j_three','j_zero','j_fake','j_mfred'); lights((1,.08,.04) if red else (.1,1,.15)); pedestal(m,red)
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
    if n=='goldfall': stack(m,-.1,.15,3); arrow3([(-1.9,3.35),(-.9,2.55),(-.35,2.95),(1.75,1.25)],m['red'],.75,.13); pile(m,3,13); coin(1.55,-1.0,.5,m,(math.pi/2-.2,0,-.3),.46); cam((0,-10.2,3.4),(0,0,1.35),56)
    if n=='goldone': r=empty(0,.1,0,(0,0,-.18),1.9); ingot(m,0,0,0,1.75,.95,.62,0,r,'GOLD',.42); pile(m,6,15); coin(-1.5,-.9,.5,m,(math.pi/2-.2,0,.3),.46); cam((0,-10.2,3.6),(0,0,.85),62)
    if n=='gold123':
        for i,(x,h) in enumerate(((-1.35,1.5),(0,2.1),(1.35,1.1))): box(x,.1,h/2,1.05,.75,h,m['gold'],.07); txt(str(i+1),x,-.3,h*.52,.85,m['brz'],ex=.03)
        pile(m,8,14); cam((0,-10.2,3.2),(0,0,1.15),58)
    if n=='goldring': stack(m,.75,.45,2,L=1.25); ring(m,-1.05,-.45,0,1.25,.35); pile(m,4,12); cam((0,-10.2,3.2),(0,0,1.15),58)
    if n=='goldbank': r=empty(-.35,.55,0,(0,0,.24)); r.scale=(.98,)*3; bank(m,True,r); ingot(m,1.25,-.85,0,1.25,.75,.42,-.25,None,'GOLD',.25); ingot(m,1.2,-.8,.42,1.25,.75,.42,-.1,None,'GOLD',.25); pile(m,5,9,-1.8,.4); cam((0,-10.2,3.0),(0,0,1.35),58)
    if n=='hm916': r=empty(0,.25,0,(0,0,-.12),1.75); ingot(m,0,0,0,1.95,.95,.7,0,r,'22K916',.4); lens(m,1.35,-1.1,1.35,1.05,.55); pile(m,6,12,-1.9,.6); cam((0,-10.2,3.4),(0,0,.95),62)
    if n=='hmphone': r=empty(-.55,.2,0,(-.08,0,.22)); okphone(m,r); ring(m,1.15,-.6,0,1.15,-.3); pile(m,4,11,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.5),58)
    if n=='hm4':
        for w,x,y,z in(('995',-.95,.55,.95),('916',.95,.55,.95),('750',-.95,-.35,0),('585',.95,-.35,0)): ingot(m,x,y if z==0 else .15,z*.9,1.75,.95,.85,0,None,w,.52)
        pile(m,8,14); cam((0,-10.2,3.4),(0,0,1.0),60)
    if n=='hmring': r=empty(.5,.45,0,(0,0,-.1),1.2); ingot(m,0,0,0,1.8,.9,.62,0,r,'22K916',.36); ring(m,-1.2,-.55,0,1.3,.3); lens(m,1.5,-1.15,1.2,.85,.55); pile(m,4,10,-1.0,.9); cam((0,-10.2,3.2),(0,0,1.1),60)
    if n=='tup': candles(m,[(.35,.8),(.8,.55),(.55,1.1),(1.1,1.45),(1.45,1.1),(1.1,1.75),(1.75,2.2),(2.2,1.95),(1.95,2.9)]); pile(m,3,15); coin(1.6,-1.0,.5,m,(math.pi/2-.2,0,-.3),.46); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n=='tfall': candles(m,[(3.0,2.6),(2.6,2.75),(2.75,2.1),(2.1,1.7),(1.7,1.95),(1.95,1.3),(1.3,.9),(.9,1.05),(1.05,.4)]); arrow3([(-.6,3.35),(.35,2.6),(.75,2.95),(1.75,1.75)],m['red'],.6,.1); pile(m,3,13); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n=='tsteps':
        for i in range(10): h=.24*(i+1); box(-1.85+i*.41,.15,h/2,.38,1.0,h,m['gold'] if i%2 else m['white'],.03); txt(str(i+1),-1.85+i*.41,-.37,h-.12,.17,m['brz'],ex=.008)
        coin(1.84,.1,2.75,m,(math.pi/2-.1,0,-.15),.36); pile(m,9,12); cam((0,-10.2,3.2),(0,0,1.3),58)
    if n=='tone': txt('1%',0,.1,1.05,2.5,m['gold'],ex=.22); pile(m,12,16); bundle(1.45,-1.05,0,m,None,.35); coin(-1.6,-.95,.5,m,(math.pi/2-.2,0,.3),.46); cam((0,-10.2,3.2),(0,0,1.2),58)
    if n=='y27bot': r=empty(0,.75,.02,(0,0,-.12)); robot(m,r); txt('2027',0,-1.0,.62,1.38,m['gold'],ex=.16); pile(m,9,7,-2.1,2.1,-2.1,-1.75); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='cal27': r=empty(0,.3,0,(-.05,0,.24)); calen(m,r); pile(m,4,13); coin(1.65,-.95,.5,m,(math.pi/2-.2,0,-.3),.46); cam((0,-10.2,3.0),(0,0,1.4),58)
    if n=='botcal': r=empty(-.85,.25,0,(0,0,.22)); r.scale=(.88,)*3; robot(m,r); r=empty(1.15,.3,0,(-.05,0,-.22)); r.scale=(.72,)*3; calen(m,r); pile(m,7,11); cam((0,-10.2,3.0),(0,0,1.4),55)
    if n=='cap':
        for i,(w,c) in enumerate(((2.3,m['red']),(2.1,m['green']),(2.2,m['white']))): box((i-1)*.05,.15,.2+i*.4,w,1.5,.38,c,.05,rot=(0,0,(i-1)*.1)); box((i-1)*.05,.12,.2+i*.4,w-.12,1.5,.27,m['band'],.01,rot=(0,0,(i-1)*.1))
        cap(m,0,.1,1.62,1.05); pile(m,5,12); coin(-1.65,-.95,.48,m,(math.pi/2-.2,0,.3),.44); cam((0,-10.2,3.6),(0,0,1.15),60)
    if n=='pump': r=empty(-.2,.3,0,(0,0,-.2)); pump(m,r); pile(m,3,12); coin(-1.6,-.9,.5,m,(math.pi/2-.2,0,.3),.46); cam((0,-10.2,2.8),(0,0,1.6),57)
    if n=='trio': r=empty(1.1,.4,0,(0,0,-.2)); r.scale=(.85,)*3; pump(m,r); r=empty(-1.25,.3,0,(0,0,.25)); r.scale=(.75,)*3; robot(m,r); box(-.05,-1.0,.16,1.15,.8,.3,m['green'],.05); cap(m,-.05,-1.0,.5,.55); pile(m,6,8,-2.0,2.0,-2.1,-1.6); cam((0,-10.2,3.2),(0,0,1.3),55)
    if n=='lokcal': r=empty(-.6,.45,0,(-.05,0,.2)); r.scale=(.92,)*3; calen(m,r,'9',1.5); gavel(m,1.15,-.75,0,1.12,-.35); pile(m,4,9,-2.0,.1); cam((0,-10.2,3.2),(0,0,1.4),57)
    if n=='lokcar': r=empty(.35,-.35,0,(0,0,-.22)); car(m,r); [challan(m,x,y,z,a,.92,(-.12,0,rz)) for x,y,z,a,rz in ((-1.25,.95,.55,'₹1,000',.18),(.05,1.15,.95,'₹5,000',0),(1.3,1.0,.6,'₹2,000',-.18))]; pile(m,6,9,-2.0,2.0,-2.1,-1.6); cam((0,-10.2,3.2),(0,0,1.4),56)
    if n=='loktar': r=empty(0,.3,0,(0,0,.15)); tarazu(m,r); gavel(m,.1,-1.05,0,.8,.5); pile(m,8,9,-2.1,2.1,-2.1,-1.7); cam((0,-10.4,3.2),(0,0,1.55),53)
    if n=='lokphone': r=empty(-.45,.3,0,(-.08,0,.2)); ephone(m,r); lens(m,1.15,-.85,1.75,1.0,.45); challan(m,1.15,.7,0,'₹2,000',.8,(-.1,0,-.25)); pile(m,5,10,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='swpup':
        for j,(X,k) in enumerate(((-1.45,1),(-.5,2),(.45,4),(1.4,6))): [bundle(X,.25,i*.335,m,None,((i+j)%3-1)*.05) for i in range(k)]
        arrow3([(-1.7,1.0),(-.75,1.45),(.2,2.2),(1.15,3.0)],m['gold'],-.55); pile(m,4,9); cam((0,-10.2,3.4),(0,0,1.4),54)
    if n=='swpdown':
        for j,(X,k) in enumerate(((-1.45,6),(-.5,4),(.45,2),(1.4,1))): [bundle(X,.25,i*.335,m,None,((i+j)%3-1)*.05) for i in range(k)]
        arrow3([(-1.0,3.0),(-.1,2.1),(.75,1.45),(1.75,.85)],m['red'],-.55); pile(m,6,7); cam((0,-10.2,3.4),(0,0,1.4),54)
    if n=='swpjar':
        gl=mat('jar',(.75,1,.9),0,.03,coat=1,tr=.94); r=empty(-.35,.35,0); cyl(0,0,1.25,1.15,2.4,gl,bev=.18,p=r); cyl(0,0,2.55,.95,.22,m['gold'],bev=.05,p=r)
        random.seed(2); [coin(random.uniform(-.75,.75),random.uniform(-.75,.75),.12+i*.045,m,(random.uniform(-.35,.35),random.uniform(-.35,.35),random.uniform(0,6)),.27,r) for i in range(34)]
        for i in range(3): bundle(1.35,-.95,i*.335,m,None,-.3+i*.08)
        txt('SWP',-.35,-1.55,.42,.95,m['white'],ex=.12); cam((0,-10.2,3.2),(0,0,1.35),57)
    if n=='swptwo':
        for i in range(6): bundle(-1.15,.1,i*.335,m,None,(i%3-1)*.07)
        for i in range(2): bundle(1.15,.1,i*.335,m,None,(i%2)*.09)
        txt('12L',-1.15,-.75,.5,.72,m['green'],ex=.09); txt('6L',1.15,-.75,.5,.72,m['red'],ex=.09); txt('VS',0,.1,1.35,.8,m['gold'],ex=.1); pile(m,7,8,-1.5,1.4,-2.0,-1.6); cam((0,-10.2,3.4),(0,0,1.15),58)
    if n=='swptax': r=empty(-.55,.35,0,(-.08,0,.2)); box(0,0,1.45,2.0,.08,2.8,m['white'],.04,r); box(0,-.05,2.55,2.0,.06,.6,m['red'],.02,r); txt('TAX',0,-.1,2.54,.5,m['white'],ex=.02,p=r); [box(-.15 if i%2 else 0,-.055,1.95-i*.25,1.4 if i%2 else 1.65,.03,.07,m['steel'],.01,r) for i in range(4)]; txt('12.5%',0,-.06,.62,.56,m['red'],ex=.025,p=r); [bundle(1.3,-.55,i*.335,m,None,-.3+i*.05) for i in range(3)]; lens(m,.35,-1.25,1.2,.9,.5); pile(m,5,9,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.35),58)
    if n=='swpphone': r=empty(-1.05,.3,0,(-.05,0,.24)); r.scale=(.82,)*3; calen(m,r,'₹',1.5); [bundle(1.0,-.1,i*.335,m,None,(i%3-1)*.07) for i in range(5)]; coin(1.0,-1.1,.5,m,(math.pi/2-.2,0,-.2),.5); pile(m,8,11); cam((0,-10.2,3.2),(0,0,1.3),57)
    if n=='banksafe': r=empty(-.35,.5,0,(0,0,.24)); r.scale=(1.02,)*3; bank(m,False,r); [bundle(1.3,-.8,i*.335,m,None,-.2+i*.06) for i in range(3)]; pile(m,5,9,-1.8,.4); cam((0,-10.2,3.0),(0,0,1.35),58)
    if n=='cardlock': ccard(m,-.35,.55,.5,mat('cb',(.02,.08,.5),.2,.2,coat=1),(-.12,-.22,.12)); ccard(m,-.1,-.05,.12,mat('cg',(.02,.45,.09),.2,.2,coat=1),(-.12,.1,.05)); lock(m,1.15,-.95,0,1.25); pile(m,7,9,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.2),60)
    if n=='otplock': r=empty(-.35,.3,0,(-.08,0,.2)); blank(m,r); txt('OTP',0,-.12,2.5,.5,m['white'],ex=.01,p=r); [(box(-.5+i*.333,-.115,1.95,.28,.02,.36,m['green'],.03,r),txt('*',-.5+i*.333,-.14,1.88,.36,m['white'],ex=.006,p=r)) for i in range(4)]; box(0,-.115,.55,1.1,.03,.32,m['red'],.03,r); txt('MAT DO',0,-.14,.55,.21,m['white'],ex=.006,p=r); lock(m,.95,-.95,0,1.2); bundle(-1.4,-.75,0,m,None,-.3); pile(m,6,9,-1.9,.1); cam((0,-10.2,3.0),(0,0,1.45),58)
    if n=='scamcall':
        r=empty(0,.2,0,(-.08,0,.18)); blank(m,r); cyl(0,-.12,2.2,.36,.05,m['steel'],(math.pi/2,0,0),p=r); txt('?',0,-.17,2.2,.55,m['white'],ex=.015,p=r); txt('UNKNOWN',0,-.12,1.62,.24,m['white'],ex=.008,p=r); txt('KYC UPDATE?',0,-.12,1.33,.17,m['redg'],ex=.006,p=r)
        for sx,k in ((-.38,'redg'),(.38,'green')): cyl(sx,-.12,.62,.24,.06,m[k],(math.pi/2,0,0),p=r); box(sx,-.17,.62,.26,.04,.09,m['white'],.03,r,(0,.0 if sx<0 else -.8,0))
        [bundle(1.4,-.5,i*.335,m,None,.15-i*.06) for i in range(3)]; lock(m,-1.35,-.75,0,1.0); pile(m,8,8,-1.0,1.9); cam((0,-10.2,3.0),(0,0,1.45),58)
    if n=='cal5': r=empty(-.6,.45,0,(-.05,0,.2)); r.scale=(.92,)*3; calen(m,r,'5 DIN',.78,'REPORT'); [bundle(1.25,-.5,i*.335,m,None,-.2+i*.06) for i in range(4)]; pile(m,4,9,-2.0,.3); cam((0,-10.2,3.2),(0,0,1.4),57)
    if n=='salphone':
        r=empty(-.4,.2,0,(-.08,0,.2)); blank(m,r); txt('SALARY',0,-.12,2.4,.3,m['white'],ex=.008,p=r); cyl(0,-.12,1.6,.42,.05,m['gold'],(math.pi/2,0,0),p=r); txt('?',0,-.17,1.6,.62,m['brz'],ex=.015,p=r); box(0,-.115,.6,1.15,.03,.34,m['green'],.03,r); txt('CREDITED',0,-.14,.6,.19,m['white'],ex=.006,p=r)
        [bundle(1.25,-.5,i*.335,m,None,.15-i*.06) for i in range(4)]; pile(m,8,9,-1.9,.5); cam((0,-10.2,3.0),(0,0,1.45),58)
    if n=='tower':
        gl=mat('twg',(.02,.16,.3),.4,.08,coat=1); wn=mat('twn',(1,.8,.35),emit=1.4); random.seed(4)
        for X,Y,w,h in ((-.95,.55,1.15,2.5),(.2,.7,1.3,3.5),(1.25,.45,1.0,1.9)):
            box(X,Y,h/2,w,.95,h,gl,.04); k=int(h/.3)
            for i in range(k):
                for j in range(4):
                    if random.random()<.72: box(X-w/2+w*(j+.5)/4,Y-.485,.25+i*.3-.06,w/4*.66,.02,.17,wn if random.random()<.75 else m['white'],0)
        txt('GCC',0,-1.0,.5,1.05,m['white'],ex=.05); pile(m,9,7,-2.1,2.1,-2.0,-1.7); cam((0,-10.2,3.2),(0,0,1.55),55)
    if n=='brief':
        r=empty(-.2,.2,0,(0,0,.2)); br=mat('brl',(.2,.055,.012),.05,.28,coat=.9); box(0,0,.95,2.6,.75,1.8,br,.14,r); box(0,-.02,1.05,2.64,.78,.07,m['dark'],.02,r); [cyl(sx*.42,0,2.02,.07,.38,m['gold'],p=r) for sx in(-1,1)]; box(0,0,2.22,1.0,.16,.14,br,.06,r)
        for sx in(-.8,.8): box(sx,-.4,1.02,.3,.08,.36,m['gold'],.03,r)
        lock(m,1.3,-1.0,0,1.0); bundle(-1.45,-.95,0,m,None,-.3); pile(m,6,8,-1.0,.7); cam((0,-10.2,3.0),(0,0,1.1),58)
    if n=='cal6': r=empty(-.6,.45,0,(-.05,0,.2)); r.scale=(.92,)*3; calen(m,r,'6',1.6,'MAHINE'); [bundle(1.25,-.5,i*.335,m,None,-.2+i*.06) for i in range(5)]; pile(m,4,9,-2.0,.3); cam((0,-10.2,3.2),(0,0,1.4),57)
    if n=='laptop6':
        r=empty(0,.15,0,(0,0,.12)); box(0,-.35,.07,3.0,1.9,.12,m['steel'],.05,r); box(0,-.3,.14,2.6,1.1,.02,m['dark'],.02,r); box(0,.62,1.15,3.0,.1,2.05,m['dark'],.06,r); box(0,.56,1.15,2.8,.02,1.85,mat('lps',(.01,.05,.035),0,.15,emit=.0,coat=1),.01,r)
        txt('6',-.75,.53,.72,1.25,m['gold'],ex=.03,p=r); txt('WEBSITES',.5,.53,1.45,.3,m['white'],ex=.01,p=r)
        for i in range(3): box(.5,.54,1.12-i*.27,1.25,.02,.17,m['green'],.02,r)
        pile(m,8,10,-1.8,1.8); cam((0,-10.2,3.3),(0,0,1.1),56)
    if n=='magn':
        [bundle(X,.45,i*.335,m,None,R) for X,R,k in((-1.0,.12,3),(.9,-.15,4)) for i in range(k)]; lens(m,.05,-.55,1.35,1.15,.45); coin(.0,-.1,1.3,m,(math.pi/2,0,0),.62); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.1),(0,0,1.15),57)
    if n=='autopay':
        r=empty(-.35,.2,0,(-.08,0,.2)); blank(m,r); txt('AUTOPAY',0,-.12,2.45,.28,m['white'],ex=.008,p=r)
        for i in range(3): box(0,-.115,1.95-i*.42,1.15,.03,.32,m['dark'],.03,r); txt('₹200',-.2,-.14,1.88-i*.42,.22,m['white'],ex=.006,p=r); cyl(.42,-.14,1.95-i*.42,.08,.03,m['red'],(math.pi/2,0,0),p=r)
        box(0,-.115,.55,1.15,.03,.32,m['red'],.03,r); txt('CANCEL',0,-.14,.48,.2,m['white'],ex=.006,p=r); bundle(1.3,-.5,0,m,None,.15); pile(m,8,12,-1.9,1.7); cam((0,-10.2,3.0),(0,0,1.45),58)
    if n=='passbook':
        nv=mat('pbk',(.02,.06,.3),0,.3,coat=.8); pg=mat('pbp',(.9,.86,.72),0,.5); r=empty(-.35,.1,1.25,(-.18,0,.22)); box(0,0,0,1.75,.2,2.3,nv,.05,r); box(.05,0,0,1.72,.15,2.2,pg,.02,r); box(0,-.09,0,1.75,.05,2.3,nv,.04,r)
        txt('PASSBOOK',0,-.13,.62,.27,m['white'],ex=.012,p=r); coin(0,-.14,.05,m,(math.pi/2,0,0),.36,r); txt('BANK',0,-.13,-.75,.24,m['white'],ex=.012,p=r); [bundle(1.35,-.3,i*.335,m,None,-.2+i*.07) for i in range(3)]; pile(m,7,10,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.2),57)
    if n=='sim':
        g=m['gold']; sb=mat('smb',(.03,.4,.12),0,.3,coat=.8); 
        for i,(X,Y,R) in enumerate(((-1.05,.35,.3),(0,0,0),(1.05,.35,-.3))):
            r=empty(X,Y,1.15,(-.12,0,R)); box(0,0,0,1.0,.09,1.5,[m['red'],sb,m['red']][i],.07,r); box(0,-.05,-.2,.6,.03,.62,g,.05,r); [box(0,-.07,-.2+k*.2,.6,.01,.018,m['dark'],0,r) for k in(-1,0,1)]; box(0,-.07,-.2,.018,.01,.6,m['dark'],0,r); txt('SIM' if i==1 else '?',0,-.06,.32,.3,m['white'],ex=.01,p=r)
        pile(m,6,8,-1.6,1.6); cam((0,-10.2,3.0),(0,0,1.1),57)
    if n in('wsim','wsplit','wscam','w4'):
        gr=mat('wgr',(.02,.5,.12),0,.18,coat=1)
        def simc(x,y,z,R,c,k=1.0,wd='SIM'):
            r=empty(x,y,z,(-.1,0,R),k); box(0,0,0,1.0,.09,1.45,c,.07,r); box(0,-.05,-.2,.6,.03,.6,m['gold'],.05,r); [box(0,-.07,-.2+q*.2,.6,.01,.018,m['dark'],0,r) for q in(-1,0,1)]; box(0,-.07,-.2,.018,.01,.58,m['dark'],0,r); txt(wd,0,-.06,.36,.27,m['white'],ex=.01,p=r)
    if n=='wsim':
        r=empty(-.45,.25,0,(-.08,0,.2)); r.scale=(1.05,)*3; blank(m,r); bubble(0,-.2,2.2,1.15,.7,gr,'...',m['white'],.6,r,0,-1); txt('SIM?',0,-.12,1.2,.42,mat('ye',(1,.7,.05),emit=1.2),ex=.015,p=r); box(0,-.115,.55,1.1,.03,.32,m['red'],.03,r); txt('LOGOUT',0,-.14,.48,.2,m['white'],ex=.006,p=r)
        simc(1.25,-.7,1.0,-.28,gr,1.15); pile(m,6,9,-1.9,1.2); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='wsplit':
        r=empty(-1.05,.2,0,(-.08,0,.22)); r.scale=(.9,)*3; blank(m,r); bubble(0,-.2,1.9,1.15,.8,gr,'...',m['white'],.65,r,0,-1); r=empty(1.15,.25,0,(-.08,0,-.22)); r.scale=(.78,)*3; blank(m,r); box(0,-.12,2.2,1.2,.03,1.1,m['steel'],.04,r); [box(-.4+i*.4,-.13,1.25-j*.33,.3,.05,.2,m['white'],.04,r) for i in range(3) for j in range(3)]
        simc(1.15,-.95,.72,-.1,m['red'],.85); lens(m,.0,-1.0,1.3,.0001) if 0 else None; pile(m,8,8,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.35),57)
    if n=='w4':
        for i,(x,h,c) in enumerate(((-1.68,1.5,gr),(-.56,1.5,mat('w2',(.95,.45,.02),0,.18,coat=1)),(.56,1.5,mat('w3',(.03,.16,.75),0,.18,coat=1)),(1.68,1.5,m['red']))): box(x,.1,h/2,.95,.8,h,c,.12); txt(str(i+1),x,-.34,h*.5,1.0,m['white'],ex=.03)
        simc(0,.35,2.45,0,gr,1.05); pile(m,8,10,-1.9,1.9); cam((0,-10.2,3.2),(0,0,1.45),56)
    if n=='wscam':
        r=empty(-.25,.25,0,(-.08,0,.16)); r.scale=(1.05,)*3; blank(m,r); bubble(0,-.16,2.25,1.2,.72,gr,'BAND?',m['white'],.3,r,0,-1); box(0,-.115,1.3,1.15,.03,.34,mat('lk',(.03,.2,.9),emit=.6),.03,r); txt('LINK',0,-.14,1.3,.24,m['white'],ex=.006,p=r); box(0,-.115,.55,1.15,.03,.4,m['red'],.03,r); txt('MAT DABAO',0,-.14,.55,.19,m['white'],ex=.006,p=r)
        lock(m,1.3,-.85,0,1.15); pile(m,6,9,-1.9,.6); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='xexp':
        r=empty(-.55,.45,0,(-.05,0,.2)); r.scale=(.92,)*3; calen(m,r,'17',1.6,'EXPIRY'); [bundle(1.25,-.5,i*.335,m,None,-.2+i*.06) for i in range(5)]; pile(m,6,12,-2.0,1.8); cam((0,-10.2,3.2),(0,0,1.4),57)
    if n=='xcrash':
        candles(m,[(.4,.9),(.8,1.5),(1.4,2.1),(2.0,2.9),(2.9,2.1),(2.2,1.3),(1.4,.6),(.7,.2)],-1.75,.5,.7); pile(m,8,9,-2.0,2.0,-2.1,-1.7); cam((0,-10.2,3.2),(0,0,1.5),57)
    if n=='xtwo':
        box(-1.05,.1,.42,1.25,.9,.84,m['red'],.12); txt('-61',-1.05,-.4,.42,.55,m['white'],ex=.03); box(.85,.1,1.45,1.7,1.0,2.9,m['green'],.14); txt('+735',.85,-.46,1.7,.66,m['white'],ex=.03); txt('CRORE',.85,-.46,1.05,.36,m['white'],ex=.02); [bundle(-1.05,.1,.84+i*.335,m,None,.1) for i in range(1)]; pile(m,8,12,-1.9,1.9); cam((0,-10.2,3.1),(0,0,1.4),56)
    if n=='x3':
        for i,(x,h,c) in enumerate(((-1.25,1.7,m['red']),(0,1.7,m['red']),(1.25,1.7,m['red']))): box(x,.1,h/2,1.08,.85,h,c,.13); txt(str(i+1),x,-.36,h*.5,1.15,m['white'],ex=.03)
        candles(m,[(3.1,2.6),(2.7,2.2),(3.0,2.4),(2.6,2.05)],-1.1,.7,.55) if 0 else None; r=empty(0,.35,1.72,(-.05,0,0)); r.scale=(.52,)*3; calen(m,r,'EXPIRY',.6,'AAJ'); pile(m,8,9,-2.0,2.0,-2.1,-1.7); cam((0,-10.2,3.3),(0,0,1.5),57)
    if n=='mugs':
        r=empty(0,1.0,0); robot(m,r); mug(m,-1.02,-.75,0,'AI',m['screen'],1.0,.0); txt('AI',-1.1,-1.44,.78,.6,mat('ai',(.05,.9,1),emit=2.5),ex=.03); mug(m,.85,-.75,0,'',m['white'],1.0); txt('INSAAN',.85,-1.44,.78,.29,m['red'],ex=.03); pile(m,8,5,-2,2,-2.1,-1.8); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n=='crew':
        c=pm(); [person(X,Y,0,c[k],S) for X,Y,k,S in((-1.75,.75,'t',.9),(1.75,.75,'o',.9),(-.92,.25,'y',1.02),(.92,.25,'r',1.02),(0,-.45,'g',1.22))]
        bubble(-1.25,-.1,2.75,1.0,.62,m['white'],'?',c['r'],.55,None,.12,-1); bubble(1.25,-.1,2.8,1.15,.62,m['gold'],'!',m['dark'],.55,None,-.12,1); pile(m,8,9,-2.0,2.0,-2.1,-1.7); cam((0,-10.2,3.3),(0,0,1.45),55)
    if n=='lonely':
        c=pm(); candles(m,[(3.0,2.5),(2.6,2.75),(2.75,1.95),(2.0,2.15),(2.1,1.35),(1.4,1.5),(1.5,.75),(.85,.4)],-1.75,.5,.7); person(.0,-.75,0,c['w'],1.05); bubble(1.15,-.9,2.35,.9,.6,m['red'],'...',m['white'],.6,None,-.1,-1); pile(m,8,6,-2.0,2.0,-2.1,-1.8); cam((0,-10.2,3.2),(0,0,1.4),56)
    if n=='joinb':
        c=pm(); bubble(0,.1,2.35,3.3,1.35,m['green'],'JOIN',m['white'],1.12,None,.08,-1); [person(X,Y,0,c[k],S) for X,Y,k,S in((-1.3,-.55,'o',.72),(-.43,-.8,'y',.76),(.43,-.8,'t',.76),(1.3,-.55,'r',.72))]; pile(m,8,7,-2.0,2.0,-2.15,-1.8); cam((0,-10.2,3.2),(0,0,1.5),56)
    if n=='hush': c=pm(); person(-.55,.1,0,c['o'],1.15); bubble(.95,-.2,2.55,1.7,.85,m['red'],'LOSS',m['white'],.5,None,-.1,-1); lock(m,1.05,-.75,0,1.25); candles(m,[(3.2,2.6),(2.7,2.0),(2.1,1.3)],-2.0,.34,.7); pile(m,8,8,-2.0,.6,-2.1,-1.7); cam((0,-10.2,3.2),(0,0,1.4),56)
    if n=='journal':
        cv=mat('jcv',(.012,.2,.1),0,.28,coat=.8); pg=mat('jpg',(.93,.9,.8),0,.5); r=empty(-.15,.15,1.45,(-.2,0,.16)); box(0,.06,0,2.5,.2,2.75,cv,.07,r); box(.05,-.06,0,2.32,.1,2.58,pg,.02,r); txt('TRADE JOURNAL',.08,-.13,.93,.235,m['dark'],ex=.01,p=r)
        for i,k in enumerate(('green','green','red','green','gold')): cyl(-.82,-.13,.6-i*.38,.11,.05,m[k],(math.pi/2,0,0),p=r); box(.28,-.125,.6-i*.38,1.7-(i%3)*.28,.02,.07,m['steel'] if 0 else m['dark'],.01,r)
        for i in range(7): cyl(-1.18,-.05,1.1-i*.36,.06,.3,m['steel'],(0,math.pi/2,0),p=r)
        e=empty(1.35,-.95,1.05,(0,.42,.1)); cyl(0,0,0,.11,1.7,m['gold'],p=e); cyl(0,0,.92,.115,.2,m['red'],p=e); bpy.ops.mesh.primitive_cone_add(radius1=0.0,radius2=.11,depth=.28,location=(0,0,-.98)); o=bpy.context.object; o.data.materials.append(m['dark']); par(o,e)
        pile(m,8,9,-2.0,1.0,-2.0,-1.6); cam((0,-10.2,3.1),(0,0,1.35),56)
    if n=='duo':
        c=pm(); person(-1.25,-.2,0,c['r'],1.05); [person(X,Y,0,c['g' if k==1 else 'y'],S) for k,(X,Y,S) in enumerate(((.62,.25,.88),(1.2,-.35,1.05)))]; person(1.8,.25,0,c['t'],.88); bubble(-1.25,-.2,2.75,1.15,.68,m['red'],'LOSS',m['white'],.36,None,.1,1); bubble(1.2,-.3,2.8,1.75,.68,m['green'],'FEEDBACK',m['white'],.27,None,-.1,-1); box(-.25,.3,1.2,.06,.06,2.4,m['glow'],.02); pile(m,8,8,-2.0,2.0,-2.1,-1.75); cam((0,-10.2,3.2),(0,0,1.45),55)
    if n in('gflag','notips'):
        r=empty(-.35,.2,0,(-.08,0,.2)); blank(m,r)
        if n=='gflag':
            txt('VIP GROUP',0,-.12,2.45,.24,m['white'],ex=.008,p=r); [ (box(0,-.115,Z,1.2,.03,.4,m[k],.05,r),txt(t,0,-.14,Z-.06,z,m['white'],ex=.006,p=r)) for Z,t,k,z in((1.95,'100% PROFIT','red',.17),(1.45,'GUARANTEED!','red',.17),(.95,'LAST SEAT','red',.19))]
            cyl(1.25,-.6,1.35,.05,2.7,m['steel']); box(1.72,-.6,2.25,.92,.06,.72,m['red'],.03,None,(0,.06,0)); txt('!',1.72,-.68,2.25,.62,m["white"],ex=.02); cyl(1.25,-.6,.06,.3,.12,m['dark'])
        else:
            txt('TIPS',0,-.12,2.42,.32,m['white'],ex=.008,p=r); box(0,-.115,1.8,1.2,.03,.52,m['green'],.05,r); txt('BUY!',0,-.14,1.7,.3,m['white'],ex=.006,p=r); box(0,-.115,1.1,1.2,.03,.52,m['red'],.05,r); txt('SELL!',0,-.14,1.0,.3,m['white'],ex=.006,p=r)
            e=empty(.95,-1.0,1.35,(-.08,0,-.1)); bpy.ops.mesh.primitive_torus_add(major_radius=.85,minor_radius=.13,location=(0,0,0),rotation=(math.pi/2,0,0),major_segments=96,minor_segments=24); o=bpy.context.object; o.data.materials.append(m['red']); [setattr(f,'use_smooth',True) for f in o.data.polygons]; par(o,e); cyl(0,0,0,.12,1.6,m['red'],(0,math.pi/4,0),p=e)
        pile(m,8,9,-2.0,1.9,-2.1,-1.7); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='g4way':
        for i,(x,c) in enumerate(((-1.68,mat('gy',(1,.5,.02),0,.18,coat=1)),(-.56,mat('gb',(.03,.16,.75),0,.18,coat=1)),(.56,m['green']),(1.68,mat('gp',(.28,.05,.7),0,.18,coat=1)))): box(x,-.55,.55,.98,.7,1.1,c,.12); txt(str(i+1),x,-.93,.55,.78,m['white'],ex=.03)
        r=empty(0,.6,1.05,(0,0,-.27),1.3); ingot(m,0,0,0,1.75,.95,.62,0,r,'GOLD',.42); box(0,.75,.5,2.9,.7,1.0,m['dark'],.1); pile(m,8,9,-1.9,1.9,-2.1,-1.7); cam((0,-10.2,3.3),(0,0,1.15),58)
    if n=='gapp':
        r=empty(-.45,.25,0,(-.08,0,.2)); r.scale=(1.05,)*3; blank(m,r); coin(0,-.2,2.05,m,(math.pi/2,0,0),.5,r); txt('GOLD',0,-.12,1.2,.36,m['white'],ex=.012,p=r); box(0,-.115,.6,1.1,.03,.34,m['green'],.03,r); txt('BUY',0,-.14,.6,.22,m['white'],ex=.006,p=r)
        ye=mat('wy',(1,.55,.01),0,.2,coat=1); e=empty(1.2,-.75,.95,(-.05,0,-.15)); bpy.ops.mesh.primitive_cylinder_add(vertices=3,radius=1.0,depth=.26,rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(ye); b=o.modifiers.new('b','BEVEL'); b.width=.1; b.segments=6; par(o,e); o.rotation_euler=(math.pi/2,0,0); txt('!',0,-.17,.1,.95,m['dark'],ex=.03,p=e); pile(m,6,9,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='gbill':
        r=empty(-.6,.3,1.5,(-.1,0,.14)); box(0,0,0,2.1,.1,2.95,m['white'],.05,r); txt('BILL',0,-.07,1.1,.4,m['dark'],ex=.01,p=r); [(box(-.38,-.06,.6-i*.38,.95,.02,.1,m['steel'],.01,r),box(.62,-.06,.6-i*.38,.5,.02,.1,m['gold'] if i==0 else m['red'],.01,r)) for i in range(3)]; box(0,-.07,-.85,1.8,.05,.6,m['red'],.05,r); txt('1,13,000',0,-.11,-.85,.36,m['white'],ex=.012,p=r)
        q=empty(1.05,-.75,0,(0,0,-.25),1.0); ingot(m,0,0,0,1.7,.9,.55,0,q,'GOLD',.38); pile(m,6,9,-1.9,.6); cam((0,-10.2,3.1),(0,0,1.4),57)
    if n=='g3q':
        for i,(x,c) in enumerate(((-1.25,m['red']),(0,mat('gy',(1,.5,.02),0,.18,coat=1)),(1.25,m['green']))): box(x,.35,.95,1.08,.8,1.9,c,.13); txt('?',x,-.1,1.05,1.3,m['white'],ex=.03)
        q=empty(0,-1.0,0,(0,0,-.1),.95); ingot(m,0,0,0,1.9,.9,.5,0,q,'GOLD',.36); r=None; ring(m,0,.35,1.85,.8,.2); pile(m,8,8,-2.0,2.0,-2.1,-1.7); cam((0,-10.2,3.3),(0,0,1.4),57)
    if n=='slhit':
        candles(m,[(3.0,2.35),(2.4,1.7),(1.75,1.2),(1.2,1.5),(1.45,.75),(.8,1.75),(1.75,2.5),(2.5,3.2)],-1.75,.46,.45); box(0,-.1,.86,4.3,.07,.07,m['redg'],.02); box(-.55,-.85,1.0,2.3,.3,.72,m['red'],.1,None,(0,.05,0)); txt('STOP LOSS',-.55,-1.03,1.0,.33,m['white'],(math.pi/2,.05,0),.015); arrow3([(1.0,2.0),(1.75,3.35)],m['glow'],-.2,.09); pile(m,8,9,-2.0,2.0,-2.1,-1.7); cam((0,-10.2,3.0),(0,0,1.6),55)
    if n=='qty':
        e=empty(0,.2,0,(0,0,.08)); G=m['gold']; cyl(0,0,.1,.85,.2,G,bev=.06,p=e); cyl(0,0,1.6,.09,3.0,G,p=e); ball(0,0,3.15,.17,G,e); a=.13; b=empty(0,0,2.85,(0,a,0)); par(b,e); cyl(0,0,0,.065,3.1,G,(0,math.pi/2,0),p=b)
        for k in(-1,1):
            zz=2.85-k*1.5*math.sin(a); [cyl(k*1.5+q*.27,0,zz-.55,.016,1.2,G,(0,-q*.45,0),0,e) for q in(-1,1)]; cyl(k*1.5,0,zz-1.1,.72,.1,G,bev=.04,p=e)
            for i in range(1 if k<0 else 2): box(k*1.5+(i%2-.5)*.62*(k>0),-.05,zz-.86+(i//2)*.4,.58,.5,.38,m['green' if k<0 else 'red'],.06,e); txt('100',k*1.5+(i%2-.5)*.62*(k>0),-.32,zz-.86+(i//2)*.4,.22,m['white'],ex=.008,p=e)
        box(0,-1.15,.32,2.5,.3,.6,m['dark'],.08); txt('QUANTITY?',0,-1.33,.32,.38,mat('ye',(1,.7,.05),emit=1.2),ex=.012); pile(m,8,8,-2.0,2.0,-2.15,-1.8); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='mandi':
        c=pm(); w=mat('wood',(.32,.13,.035),0,.35,coat=.5); box(0,.55,.55,3.3,.8,1.1,w,.06); [cyl(x,.9,1.7,.07,3.3,w) for x in(-1.55,1.55)]
        for i in range(8): box(-1.62+i*.463,.35,3.1,.463,1.5,.16,m['green'] if i%2 else m['white'],.04,None,(.32,0,0))
        box(0,-.3,3.62,1.9,.2,.62,m['dark'],.08); txt('MANDI',0,-.43,3.62,.42,mat('ye',(1,.7,.05),emit=1.2),ex=.012); [coin(-1.2+i*.6,.45,1.25,m,(math.pi/2-.25,0,.1*(i-2)),.26) for i in range(5)]
        [person(X,Y,0,c[k],S) for X,Y,k,S in((-1.45,-.7,'o',.66),(-.72,-1.05,'y',.7),(0,-.75,'b',.66),(.72,-1.05,'r',.7),(1.45,-.7,'t',.66))]; pile(m,8,6,-2.1,2.1,-2.25,-1.95); cam((0,-10.2,3.5),(0,0,1.85),50)
    if n=='cqfill': cheque(m,0,.1,1.62,1.2,(-.12,0,.1),name='Rahul Sharma'); pen(m,1.72,-.75,.8,1.0,(.1,.3,0)); pile(m,4,14); coin(-1.6,-1.0,.5,m,(math.pi/2-.2,0,.3),.46); cam((0,-10.2,3.0),(0,0,1.4),58)
    if n=='cqgap': cheque(m,-.05,.1,1.65,1.2,(-.12,0,-.06),extra='1,',words='',cross=False,sign=False); lens(m,1.15,-.9,1.62,1.02,.45,False); pile(m,6,12,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.4),56)
    if n=='cqfake':
        r=empty(-.35,.3,0,(-.08,0,.2)); r.scale=(1.05,)*3; blank(m,r); box(0,-.115,2.55,1.2,.03,.36,m['green'],.03,r); txt('MESSAGE',0,-.14,2.55,.2,m['white'],ex=.006,p=r); box(0,-.115,1.72,1.2,.04,1.05,m['white'],.05,r); [txt(a,0,-.145,2.02-i*.27,.19,m['dark'],ex=.005,p=r) for i,a in enumerate(('CHEQUE BOOK','BEKAAR?','1 JANUARY'))]
        e=empty(.55,-.85,1.0,(-.05,-.16,-.05)); box(0,0,0,2.5,.2,.95,m['red'],.1,e); txt('FAKE',0,-.13,0,.8,m['white'],ex=.03,p=e); pile(m,6,10,-1.9,1.8); cam((0,-10.2,3.0),(0,0,1.5),57)
    if n=='cqjail': cheque(m,0,.5,2.0,1.12,(-.12,.1,.08),name='Rahul Sharma'); e=empty(-.35,-.15,1.95,(-.08,-.18,.04)); box(0,0,0,2.7,.12,.78,m['red'],.08,e); txt('BOUNCE',0,-.08,0,.58,m['white'],ex=.02,p=e); gavel(m,.85,-1.0,0,1.0,-.35); pile(m,4,9,-2.0,.1); cam((0,-10.2,3.2),(0,0,1.45),56)
    if n=='cq15': r=empty(-.1,.3,0,(-.05,0,.18)); calen(m,r,'15 DIN',.72,'NOTICE'); pile(m,4,12); cam((0,-10.2,3.0),(0,0,1.4),58)
    if n=='hmsg':
        r=empty(0,.2,0,(-.08,0,.14)); r.scale=(1.12,)*3; blank(m,r); box(0,-.115,2.55,1.2,.03,.36,m['green'],.03,r); txt('MESSAGE',0,-.14,2.55,.2,m['white'],ex=.006,p=r); box(0,-.115,1.72,1.2,.04,1.05,m['white'],.05,r); [txt(a,0,-.145,2.02-i*.27,.19,m['dark'],ex=.005,p=r) for i,a in enumerate(('CHEQUE BOOK','BEKAAR?','1 JANUARY'))]; box(.1,-.115,.8,1.0,.04,.4,m['green'],.05,r); txt('SACH HAI?',.1,-.145,.8,.17,m['white'],ex=.005,p=r); pile(m,6,12); cam((0,-10.2,3.0),(0,0,1.6),56)
    if n=='hcheck':
        r=empty(-.35,.3,0,(-.08,0,.2)); r.scale=(1.05,)*3; blank(m,r); box(0,-.115,2.55,1.2,.03,.36,m['white'],.03,r); txt('RBI.ORG.IN',0,-.14,2.55,.19,m['dark'],ex=.006,p=r); [box(-.1 if i%2 else 0,-.11,2.05-i*.25,.9 if i%2 else 1.15,.03,.1,m['steel'],.02,r) for i in range(4)]; box(0,-.115,.7,1.1,.03,.34,m['green'],.03,r); txt('CHECK',0,-.14,.7,.22,m['white'],ex=.006,p=r); lens(m,1.05,-.9,1.6,1.05,.45,False); pile(m,6,9,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.5),57)
    if n=='hgavel': r=empty(-1.05,.45,0,(-.05,0,.25)); r.scale=(.78,)*3; calen(m,r,'COURT',.72,'15 DIN BAAD'); gavel(m,.85,-.55,0,1.3,-.35); pile(m,4,8,-2.0,.0); cam((0,-10.2,3.2),(0,0,1.3),56)
    if n=='upfail':
        r=empty(-.2,.3,0,(-.08,0,.17)); r.scale=(1.1,)*3; blank(m,r); txt('UPI',0,-.12,2.65,.34,m['white'],ex=.01,p=r); cyl(0,-.12,1.85,.42,.06,m['red'],(math.pi/2,0,0),p=r); [box(0,-.18,1.85,.5,.05,.11,m['white'],.02,r,(0,k*math.pi/4,0)) for k in(-1,1)]; txt('PAYMENT',0,-.12,1.18,.19,m['white'],ex=.006,p=r); txt('FAILED',0,-.12,.95,.24,mat('fr',(1,.12,.06),emit=1.5),ex=.008,p=r); txt('₹2,000',0,-.12,.5,.32,m['white'],ex=.008,p=r); bundle(1.45,-.75,0,m,None,.45); pile(m,6,12); cam((0,-10.2,3.0),(0,0,1.55),57)
    if n=='up100':
        r=empty(-1.05,.45,0,(-.05,0,.22)); r.scale=(.78,)*3; calen(m,r,'HAR DIN',.55,'DERI'); txt('₹100',.95,-.75,.62,1.1,m['white'],(math.pi/2,0,-.12),.14); pile(m,4,10,-2.0,.3); [cyl(.35+i*.62,.15,.08+k*.085,.27,.08,m['gold'],bev=.015) for i in range(3) for k in range(12+i*4)]; cam((0,-10.2,3.1),(0,0,1.25),58)
    if n=='upatm':
        e=empty(-.3,.35,0,(0,0,.22)); B=mat('atb',(.02,.12,.5),.1,.25,coat=1); box(0,0,1.7,2.0,1.0,3.4,B,.1,e); box(0,-.5,2.95,2.02,.12,.62,m['white'],.05,e); txt('ATM',0,-.58,2.95,.5,B,ex=.02,p=e); box(0,-.5,2.05,1.45,.06,.95,m['screen'],.04,e); txt('CASH NAHI',0,-.55,2.2,.25,m['white'],ex=.006,p=e); txt('NIKLA?',0,-.55,1.86,.28,mat('fr2',(1,.2,.06),emit=1.4),ex=.006,p=e); [box(-.42+i*.28,-.53,1.3-j*.18,.2,.06,.13,m['steel'],.02,e) for i in range(4) for j in range(2)]; box(0,-.52,.68,1.3,.1,.22,m['dark'],.04,e); coin(1.45,-.85,.5,m,(math.pi/2-.2,0,-.3),.46); pile(m,6,10); cam((0,-10.2,3.2),(0,0,1.65),54)
    if n=='updost': c=pm(); person(-1.15,.15,0,c['b'],1.15); person(1.2,.15,0,c['o'],1.15); coin(0,-.35,1.55,m,(math.pi/2-.1,0,.1),.48); arrow3([(-.62,2.35),(0,2.65),(.68,2.35)],m['glow'],-.1,.08); pile(m,6,9); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n=='upwrong': c=pm(); person(-1.2,-.1,0,c['b'],1.1); person(1.2,.1,0,c['r'],1.1); bubble(1.0,-.2,3.0,1.9,.75,m['red'],'GALAT',m['white'],.42,None,-.06,-1); arrow3([(-.6,1.2),(.55,1.2)],m['red'],-.3,.1); coin(0,-.7,.55,m,(math.pi/2-.15,0,.1),.45); pile(m,8,8); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='uprbi': r=empty(-.1,.45,0,(0,0,.18)); r.scale=(1.05,)*3; bank(m,False,r); box(-.1,-1.35,.42,1.75,.2,.72,m['green'],.08); txt('RBI',-.1,-1.48,.42,.55,m['white'],ex=.02); pile(m,5,8,-2.0,2.0,-1.9,-1.4); cam((0,-10.2,3.0),(0,0,1.4),57)
    if n=='uputr':
        r=empty(-.35,.3,0,(-.08,0,.2)); r.scale=(1.05,)*3; blank(m,r); txt('SCREENSHOT',0,-.12,2.6,.19,m['white'],ex=.006,p=r); box(0,-.115,1.95,1.15,.04,.62,m['red'],.04,r); txt('FAILED',0,-.15,1.95,.25,m['white'],ex=.006,p=r); box(0,-.115,1.12,1.2,.04,.55,m['white'],.04,r); txt('UTR  NUMBER',0,-.145,1.25,.15,m['dark'],ex=.004,p=r); txt('4123 XXXX',0,-.145,1.0,.18,m['dark'],ex=.004,p=r); box(0,-.115,.45,1.0,.04,.32,m['green'],.04,r); txt('SAVE',0,-.145,.45,.21,m['white'],ex=.006,p=r); lens(m,1.1,-.95,1.35,.95,.45,False); pile(m,6,9,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.5),57)
    if n=='ybdeal': r=empty(-.1,.5,0,(0,0,.18)); r.scale=(1.05,)*3; bank(m,False,r); box(-.1,-1.3,.5,2.6,.2,.85,m['red'],.08); txt('DEAL?',-.1,-1.43,.5,.66,m['white'],ex=.02); lens(m,1.45,-1.0,1.75,.85,.45,False); pile(m,5,8,-2.0,2.0,-1.9,-1.55); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='ybopen': c=pm(); person(-1.0,.1,0,c['b'],1.3); bubble(.85,-.2,2.75,2.1,.95,m['green'],'OPEN',m['white'],.58,None,-.05,-1); arrow3([(.1,.35),(.65,.95),(1.0,.7),(1.75,1.75)],m['green'],-.35,.11); pile(m,5,11); cam((0,-10.2,3.0),(0,0,1.65),55)
    if n=='yb3':
        e=empty(-.3,.25,1.65,(-.1,0,.14)); box(0,0,0,2.7,.1,2.9,m['white'],.06,e); box(0,-.04,1.05,2.4,.08,.6,m['red'],.05,e); txt('KHABAR',0,-.1,1.05,.42,m['white'],ex=.01,p=e)
        for i,w in enumerate(('SHABD','SOURCE','MANZOORI')): z=.38-i*.62; box(-.95,-.07,z,.34,.05,.34,m['green'],.05,e); txt(str(i+1),-.95,-.11,z,.27,m['white'],ex=.006,p=e); txt(w,.25,-.07,z,.31,m['dark'],ex=.008,p=e)
        lens(m,1.35,-1.0,1.35,1.0,.45,False); pile(m,6,11,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.5),56)
    if n=='yb2499': r=empty(-.0,1.0,0,(0,0,.15)); r.scale=(.95,)*3; bank(m,False,r); txt('24.99%',0,-.95,.62,1.02,m['gold'],ex=.16); box(0,-1.62,.16,2.6,.1,.3,m['green'],.05); txt('25% KYUN NAHI?',0,-1.69,.16,.2,m['white'],ex=.008); cam((0,-10.2,3.2),(0,0,1.25),57)
    if n=='ybsrc': bubble(-.7,.35,2.75,2.3,.85,m['red'],'SUTRON SE?',m['white'],.34,None,.05,-1); e=empty(.55,-.35,1.0,(-.12,0,-.12)); box(0,0,0,2.3,.1,1.5,m['white'],.06,e); box(0,-.04,.5,2.3,.08,.42,m['green'],.05,e); txt('EXCHANGE',0,-.1,.5,.29,m['white'],ex=.01,p=e); txt('COMPANY KA',0,-.07,.02,.24,m['dark'],ex=.008,p=e); txt('BAYAAN',0,-.07,-.38,.36,m['dark'],ex=.008,p=e); lens(m,-1.25,-.85,1.0,.85,.45,False); pile(m,6,10,-1.9,1.9,-1.9,-1.5); cam((0,-10.2,3.0),(0,0,1.65),56)
    if n=='ybnse':
        r=empty(-.2,.3,0,(-.08,0,.18)); r.scale=(1.1,)*3; blank(m,r); box(0,-.115,2.55,1.2,.03,.4,m['green'],.03,r); txt('NSE / BSE',0,-.14,2.55,.22,m['white'],ex=.006,p=r)
        for i,w in enumerate(('ANNOUNCEMENT','PRICE','RESULTS')): z=1.95-i*.45; box(0,-.115,z,1.18,.04,.34,m['gold'] if i==0 else m['white'],.04,r); txt(w,0,-.145,z,.135 if i==0 else .17,m['dark'],ex=.005,p=r)
        box(0,-.115,.55,1.0,.04,.32,m['green'],.04,r); txt('MUFT',0,-.145,.55,.2,m['white'],ex=.006,p=r); lens(m,1.25,-.9,1.7,1.0,.45,False); pile(m,6,10,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.55),57)
    if n=='ybmauka': c=pm(); person(-1.2,.1,0,c['o'],1.05); person(1.2,.2,0,c['b'],1.4); arrow3([(-.6,2.55),(.35,2.55)],m['green'],-.3,.1); e=empty(-.05,-.5,1.35,(-.1,0,.05)); box(0,0,0,1.5,.1,.95,m['white'],.05,e); txt('OPEN',0,-.07,.2,.34,m['dark'],ex=.008,p=e); txt('OFFER',0,-.07,-.2,.34,m['red'],ex=.008,p=e); bundle(1.3,-1.0,0,m,None,.3); bundle(1.3,-1.0,.335,m,None,.2); pile(m,5,9,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.55),55)
    if n=='sbbot': r=empty(-.75,.35,0,(0,0,.2)); r.scale=(.95,)*3; robot(m,r); bubble(1.0,-.15,2.75,1.7,.62,m['green'],'BUY!',m['white'],.38,None,-.06,-1); bubble(1.05,-.3,1.8,1.7,.62,m['red'],'SELL!',m['white'],.38,None,.05,-1); pile(m,4,9,-1.9,1.9,-2.0,-1.5); cam((0,-10.2,3.0),(0,0,1.55),56)
    if n=='sbgav': r=empty(-1.0,.5,0,(0,0,.2)); r.scale=(.85,)*3; robot(m,r,m['red']); gavel(m,.95,-.65,0,1.35,-.35); pile(m,4,7,-2.0,.1); cam((0,-10.2,3.2),(0,0,1.45),56)
    if n=='sbreg':
        e=empty(-.2,.2,1.6,(-.1,0,.12)); box(0,0,0,3.1,.1,2.0,m['white'],.08,e); box(0,-.03,.75,3.1,.1,.5,m['green'],.06,e); txt('SEBI REGISTRATION',0,-.1,.75,.23,m['white'],ex=.008,p=e); box(-1.0,-.06,-.12,.75,.04,.9,m['steel'],.04,e); cyl(-1.0,-.1,.08,.17,.05,m['dark'],(math.pi/2,0,0),p=e); box(-1.0,-.1,-.32,.5,.05,.24,m['dark'],.08,e); txt('INA / INH',.5,-.07,.15,.38,m['dark'],ex=.01,p=e); txt('000000XXX',.5,-.07,-.3,.28,m['dark'],ex=.008,p=e); lens(m,1.3,-1.0,1.25,1.0,.45,False); pile(m,6,11,-1.9,.4); cam((0,-10.2,3.0),(0,0,1.4),57)
    if n=='sb18': [bundle(-1.3+i*1.3,.25,k*.335,m,None,(k%3-1)*.07) for i in range(3) for k in range(3+i)]; txt('18',-.0,-1.0,.62,1.1,m['gold'],ex=.14); box(0,-1.62,.16,2.3,.1,.3,m['red'],.05); txt('BANK ACCOUNTS',0,-1.69,.16,.2,m['white'],ex=.008); cam((0,-10.2,3.2),(0,0,1.0),57)
    def ptag(x,y,z,s,M,big,small='',rot=(0,0,0),sz=.62):
        e=empty(x,y,z,rot); e.scale=(s,)*3; w=1.35
        import bmesh
        me=bpy.data.meshes.new('tg'); o=bpy.data.objects.new('tg',me); bpy.context.collection.objects.link(o); bm=bmesh.new(); vs=[bm.verts.new(v) for v in((-w-.55,0,0),(-w,0,-.72),(w,0,-.72),(w,0,.72),(-w,0,.72))]; f=bm.faces.new(vs); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,.16,0),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); b=o.modifiers.new('b','BEVEL'); b.width=.06; b.segments=4; me.materials.append(M); o.parent=e
        cyl(-w-.1,-.02,0,.13,.06,m['dark'],(math.pi/2,0,0),p=e); txt(big,.08,-.05,-.04 if not small else .13,sz,m['white'],ex=.03,p=e); small and txt(small,.08,-.05,-.42,.26,m['white'],ex=.012,p=e)
        return e
    def parcel(x,y,s=1,rot=0,torn=False):
        e=empty(x,y,0,(0,0,rot)); e.scale=(s,)*3; K=mat('krd',(.5,.27,.1),0,.6); T=mat('tape',(.8,.62,.35),0,.3,coat=.6); box(0,0,.62,1.5,1.3,1.24,K,.05,e); box(0,0,.62,.3,1.32,1.26,T,.03,e)
        if torn: [box(a,-.68,c,l,.05,.05,m['dark'],.01,e,(0,r,0)) for a,c,l,r in((-.42,.95,.4,.8),(-.18,.75,.42,-.7),(-.42,.52,.45,.75),(-.2,.3,.35,-.8))]
        return e
    if n=='shtag': parcel(-.95,.75,.95,.3); parcel(.75,.95,1.15,-.25); ptag(.15,-.75,1.75,.98,m['red'],'70% OFF','',(-.06,-.1,.05),.72); pile(m,5,9); cam((0,-10.2,3.0),(0,0,1.3),55)
    if n=='shjump': ptag(-.55,-.55,.78,.68,m['green'],'₹1,600','',(-.05,0,.08),.72); ptag(.35,.25,2.55,.98,m['red'],'₹5,000','',(-.05,-.08,-.05),.74); arrow3([(1.45,.55),(1.85,1.0),(1.6,1.5)],m['glow'],-.7,.1); pile(m,6,9); cam((0,-10.2,3.0),(0,0,1.65),54)
    if n=='shsix': ptag(-.15,.3,2.35,1.0,m['red'],'70% OFF','',(-.05,-.08,.05),.72); ptag(.55,-.75,.82,.72,m['green'],'6% OFF','ASLI',(-.05,.05,-.08),.62); pile(m,7,9,-2.0,.2); cam((0,-10.2,3.0),(0,0,1.6),54)
    if n=='sh1915':
        parcel(1.0,-.35,.95,-.3,True); r=empty(-.65,.35,0,(-.08,0,.2)); r.scale=(1.08,)*3; blank(m,r); txt('CONSUMER',0,-.12,2.65,.2,m['white'],ex=.006,p=r); txt('HELPLINE',0,-.12,2.4,.22,m['white'],ex=.006,p=r); txt('1915',0,-.13,1.6,.62,mat('nm',(1,.7,.05),emit=1.6),ex=.012,p=r); cyl(0,-.12,.72,.3,.07,m['green'],(math.pi/2,0,0),p=r); txt('CALL',0,-.17,.72,.19,m['white'],ex=.006,p=r); pile(m,6,8,-1.9,.1); cam((0,-10.2,3.0),(0,0,1.55),57)
    if n=='shgavel': gavel(m,.9,-.3,0,1.4,-.35); parcel(-.9,.4,1.05,.3); ptag(-.75,-.85,.75,.6,m['red'],'70% OFF','',(-.05,0,.08),.7); pile(m,4,7); cam((0,-10.2,3.2),(0,0,1.3),57)
    if n=='rfback': r=empty(-.75,.45,0,(-.06,0,.22)); r.scale=(.92,)*3; calen(m,r,'1 JAN',.72,'2027'); [bundle(1.15,.05,i*.335,m,None,(i%3-1)*.08) for i in range(5)]; pile(m,6,12); coin(1.1,-1.0,.62,m,(math.pi/2-.2,0,-.2),.58); arrow3([(-.2,.35),(.35,.35),(.35,1.0)],m['glow'],-1.15,.1); cam((0,-10.2,3.1),(0,0,1.4),56)
    if n=='rfcalc': ptag(-.25,.3,2.45,1.0,m['red'],'₹40,000','GAYE',(-.05,-.08,.05),.6); ptag(.5,-.75,.85,.76,m['green'],'₹25,000','WAPAS (MAX)',(-.05,.05,-.08),.58); pile(m,7,10,-2.0,.2); cam((0,-10.2,3.0),(0,0,1.65),54)
    if n=='rffive': r=empty(-.35,.35,0,(-.06,0,.2)); r.scale=(1.02,)*3; calen(m,r,'5',1.7,'SIRF'); lock(m,1.25,-.7,0,1.1); pile(m,5,9,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.45),57)
    if n=='rfphone': r=empty(-.6,.35,0,(-.08,0,.22)); r.scale=(1.08,)*3; blank(m,r); txt('CYBER FRAUD',0,-.12,2.65,.19,m['white'],ex=.006,p=r); txt('HELPLINE',0,-.12,2.4,.22,m['white'],ex=.006,p=r); txt('1930',0,-.13,1.6,.6,mat('nm',(1,.7,.05),emit=1.6),ex=.012,p=r); cyl(0,-.12,.72,.3,.07,m['green'],(math.pi/2,0,0),p=r); txt('CALL',0,-.17,.72,.19,m['white'],ex=.006,p=r); lock(m,1.1,-.6,0,1.2); pile(m,6,8,-1.9,.1); cam((0,-10.2,3.0),(0,0,1.55),57)
    if n=='bkdown':
        r=empty(-.55,.3,0,(0,0,.2)); box(0,0,1.55,1.75,.17,3.1,m['steel'],.08,r); box(0,-.08,1.55,1.65,.05,3.0,m['screen'],.03,r); txt('YOUR BANK',0,-.14,2.65,.2,m['white'],ex=.006,p=r); box(0,-.12,1.75,1.45,.05,.95,m['red'],.06,r)
        for t,z in(('SERVICE',1.92),('PAUSED',1.6)): txt(t,0,-.16,z,.25,m['white'],ex=.006,p=r)
        txt('TRY LATER',0,-.14,.85,.17,m['white'],ex=.006,p=r); lock(m,1.2,-.7,0,1.35); pile(m,5,8,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.5),56)
    if n=='dmbill':
        r=empty(-.35,.3,0,(0,0,.15)); box(0,0,1.6,2.1,.1,2.7,m['white'],.06,r); txt('CHARGES',0,-.07,2.6,.27,m['dark'],ex=.01,p=r)
        for t,z in(('BROKERAGE',2.12),('DP CHARGE',1.72),('TAX',1.32)): txt(t,-.18,-.07,z,.18,m['dark'],ex=.006,p=r); box(.78,-.06,z,.3,.04,.12,m['red'],.02,r)
        box(0,-.06,.75,1.75,.06,.38,m['red'],.05,r); txt('TOTAL ?',0,-.1,.75,.24,m['white'],ex=.01,p=r); pile(m,6,9,1.35,-.4); pile(m,4,8,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.5),56)
    if n in('embat','emtop','em88','emplan'):
        if n=='embat':
            e=empty(0,0,1.45,(0,0,-.12)); box(0,.25,0,4.3,.5,1.75,m['dark'],.12,e); box(0,-.02,0,4.0,.1,1.45,m['screen'],.05,e)
            for sx,c,w in((-1,m['red'],'FEAR'),(1,m['gold'],'GREED')):
                cyl(sx*.97,-.3,0,.56,1.7,c,(0,math.pi/2,0),.06,e); cyl(sx*.97-.86,-.3,0,.57,.14,m['steel'],(0,math.pi/2,0),.04,e); cyl(sx*.97+.9,-.3,0,.2,.14,m['steel'],(0,math.pi/2,0),.03,e); txt(w,sx*.97,-.88,0,.5 if sx<0 else .44,m['white'],ex=.03,p=e)
            pile(m,5,14,-2.0,2.0,-1.9,-1.4); cam((0,-10.2,3.0),(0,0,1.35),54)
        if n=='emtop':
            P=[(-2.0,.5),(-1.5,1.1),(-1.15,.9),(-.55,1.9),(-.25,1.7),(.2,2.7),(.75,1.8),(1.0,2.0),(1.7,.55)]
            for i in range(len(P)-1):
                (a,b),(c,d)=P[i],P[i+1]; L=math.hypot(c-a,d-b); box((a+c)/2,0,(b+d)/2,L+.12,.22,.17,m['gold'] if i<5 else m['red'],.05,None,(0,-math.atan2(d-b,c-a),0))
            box(.2,-.15,3.25,1.2,.16,.52,m['green'],.08); txt('BUY',.2,-.26,3.25,.4,m['white'],ex=.02); box(1.55,-.35,.2,1.25,.16,.52,m['red'],.08); txt('SELL',1.55,-.46,.2,.4,m['white'],ex=.02); pile(m,5,9,-2.0,.3); cam((0,-10.6,3.0),(0,0,1.6),54)
        if n=='em88':
            txt('88',0,.2,1.85,2.7,m['red'],ex=.22); box(0,-.35,.42,3.5,.2,.72,m['dark'],.1); txt('100 MEIN SE',0,-.48,.42,.48,m['white'],ex=.02); pile(m,5,12,-2.0,2.0,-1.9,-1.4); cam((0,-10.2,3.0),(0,0,1.45),55)
        if n=='emplan':
            e=empty(0,.1,1.55,(-.08,0,-.14)); box(0,.03,0,3.1,.16,3.0,m['gold'],.1,e); box(0,-.08,-.03,2.8,.1,2.65,m['white'],.04,e); box(0,-.16,1.48,1.0,.2,.3,m['steel'],.07,e)
            for i,(w,v,c) in enumerate((('ENTRY','100',m['dark']),('STOP LOSS','98',m['red']),('TARGET','104',m['green']))):
                z=.82-i*.78; box(-1.12,-.16,z,.32,.08,.32,m['green'],.05,e); txt('TRADE PLAN'[:0]+w,-.18,-.16,z,.28,m['dark'],ex=.012,p=e); txt(v,1.0,-.16,z,.4,c,ex=.02,p=e)
            pile(m,5,12,-2.0,2.0,-1.9,-1.4); cam((0,-10.2,3.0),(0,0,1.45),55)
    if n in('ot321','otlock','ot4'):
        if n=='ot321':
            r=empty(-.1,.3,0,(0,0,.16))
            for i,(t,h) in enumerate((('3',2.9),('2',2.15),('1',1.45))): X=-1.1+i*1.12; box(X,0,h/2,1.0,.9,h,m['red' if i==0 else 'gold' if i==1 else 'green'],.08,r); txt(t,X,-.47,h/2,.95,m['white'],ex=.05,p=r)
            pile(m,5,9,-1.9,.4); lock(m,1.75,-1.05,0,.8); cam((0,-10.2,3.2),(0,0,1.35),56)
        if n=='otlock':
            candles(m,[(1.0,1.5),(1.5,1.35),(1.35,2.0),(2.0,2.7),(2.7,2.5),(2.5,1.7),(1.7,1.1),(1.1,.5)]); lock(m,.9,-1.1,0,1.5); pile(m,6,9,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.45),56)
        if n=='ot4':
            r=empty(-.95,.2,0,(0,0,.22)); txt('4',0,0,1.25,2.6,m['gold'],ex=.16,p=r); r2=empty(.95,.3,0,(0,0,-.16)); box(0,0,1.55,1.75,.12,2.6,m['white'],.08,r2)
            for i in range(4): z=2.45-i*.55; box(-.58,-.08,z,.26,.06,.26,m['red'],.04,r2); box(.22,-.08,z,.95,.05,.1,m['dark'],.03,r2)
            pile(m,5,9); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n in('jpbank','jpvault','jpmule','jprbi'):
        if n=='jpbank':
            r=empty(-.4,.5,0,(0,0,.2)); bank(m,True,r); box(1.15,-1.0,.62,1.75,.24,1.15,m['red'],.1); txt('17',1.15,-1.15,.76,.72,m['white'],ex=.02); txt('MINUTE',1.15,-1.15,.27,.27,m['white'],ex=.012); pile(m,5,9,-1.9,.1); cam((0,-10.2,3.0),(0,0,1.4),56)
        if n=='jpvault': r=empty(-.35,.5,0,(0,0,.22)); globals()['safe'](m,r); txt('?',1.35,-.9,1.0,2.0,m['red'],ex=.12); pile(m,5,8,-1.9,.5); cam((0,-10.2,3.2),(0,0,1.4),56)
        if n=='jpmule':
            r=empty(-.55,.3,0,(0,0,.2)); box(0,0,1.55,1.75,.17,3.1,m['steel'],.08,r); box(0,-.08,1.55,1.65,.05,3.0,m['screen'],.03,r); box(0,-.12,2.6,1.4,.05,.36,m['green'],.05,r); txt('MESSAGE',0,-.16,2.6,.19,m['white'],ex=.006,p=r); box(0,-.12,1.5,1.45,.05,1.5,m['white'],.06,r)
            for t,z in(('ACCOUNT',1.95),('KIRAAYE PAR',1.6),('10,000',1.2)): txt(t,0,-.16,z,.2,m['dark'],ex=.006,p=r)
            lock(m,1.2,-.7,0,1.35); pile(m,5,8,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.5),56)
        if n=='jprbi': r=empty(-.45,.3,0,(-.05,0,.18)); calen(m,r,'22',1.35,'RBI ALERT'); lock(m,1.25,-.8,0,1.2); pile(m,6,9,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n in('apstore','apapk','apfile','apfive'):
        Q=pm(); cols=[Q['o'],Q['g'],Q['b'],Q['r'],Q['y'],Q['t']]
        def fil(x,y,z,s=1,rot=0,wd='APK',c='red',p=None):
            e=empty(x,y,z,(-.06,0,rot)); par(e,p); e.scale=(s,)*3; box(0,0,0,1.5,.12,2.0,m['white'],.06,e); box(0,-.07,-.05,1.3,.06,.55,m[c],.05,e); txt(wd,0,-.12,-.05,.42,m['white'],ex=.012,p=e); [box(-.15,-.07,.72-i*.2,.8,.03,.07,m['steel'],.01,e) for i in range(2)]; return e
        if n=='apstore':
            r=empty(-.3,.35,0,(-.08,0,.2)); r.scale=(1.08,)*3; blank(m,r); txt('SARKARI',0,-.12,2.72,.22,m['white'],ex=.006,p=r); txt('APP STORE',0,-.12,2.45,.2,m['white'],ex=.006,p=r); [box(-.42+(i%3)*.42,-.14,1.95-(i//3)*.48,.32,.1,.32,cols[i%6],.05,r) for i in range(9)]
            cyl(1.35,-.75,.75,.62,.16,m['green'],(math.pi/2,0,0)); box(1.17,-.88,.66,.13,.08,.4,m['white'],.02,None,(0,-.75,0)); box(1.47,-.88,.79,.13,.08,.72,m['white'],.02,None,(0,.7,0)); pile(m,6,8,-1.9,.2); cam((0,-10.2,3.0),(0,0,1.55),57)
        if n=='apapk':
            r=empty(-.75,.4,0,(-.08,0,.22)); r.scale=(1.05,)*3; blank(m,r); txt('CHALLAN',0,-.12,2.55,.25,m['white'],ex=.006,p=r); txt('PENDING!',0,-.12,2.25,.24,m['redg'],ex=.006,p=r); box(0,-.11,1.3,1.1,.04,.5,m['red'],.04,r); txt('INSTALL',0,-.15,1.3,.22,m['white'],ex=.006,p=r)
            fil(1.05,-.55,1.1,1.0,-.2); pile(m,6,8,-1.9,.1); cam((0,-10.2,3.0),(0,0,1.5),57)
        if n=='apfile':
            fil(-.35,.2,1.45,1.3,.15); [box(-.35,-.15,1.45,2.3,.14,.24,m['red'],.05,None,(0,q,0)) for q in(.85,-.85)]; lock(m,1.3,-.7,0,1.15); pile(m,5,8,-1.9,.3); cam((0,-10.2,3.0),(0,0,1.4),57)
        if n=='apfive':
            txt('5',-.55,.1,1.6,3.4,m['gold'],ex=.2); [box((.75,1.45,1.1,.8,1.55)[i],-.6+(i%2)*.3,(.3,.3,.92,1.55,1.5)[i],.58,.5,.58,cols[i],.09,None,(0,0,(-.2,.15,.1,-.1,.2)[i])) for i in range(5)]; pile(m,5,8,-1.9,.1); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n in('slbar','slfall','slrs','slpit','slq4'):
        S=dict(m); S['gold']=mat('sil',(.82,.87,.93),1,.17,coat=.5); S['brz']=mat('sbz',(.16,.2,.27),.6,.3)
        if n=='slbar': stack(S,0,.1,3,'SILVER',1.5); [coin(x,-1.35,.42,S,(math.pi/2-.2,0,r),.4) for x,r in((-1.2,.3),(1.15,-.3))]; cam((0,-10.2,3.4),(0,0,.95),52)
        if n=='slfall': stack(S,-.1,-.3,2,'SILVER',1.6); arrow3([(-1.9,3.1),(-.8,3.75),(-.1,2.6),(.6,3.0),(1.75,1.35)],m['redg'],.75,.1); coin(-1.6,-1.35,.4,S,(math.pi/2-.2,0,.3),.38); cam((0,-10.2,3.2),(0,0,1.6),58)
        if n=='slrs': [bundle(-1.05,.2,i*.34,m,None,.12*(-1)**i) for i in range(6)]; bundle(1.2,-.4,0,m,None,-.2); bundle(1.2,-.4,.34,m,None,.05); ingot(S,.3,-1.35,0,1.3,.7,.4,.2,None,'SILVER',.24); arrow3([(-.1,2.7),(1.25,1.45)],m['redg'],.3,.1); cam((0,-10.2,3.2),(0,0,1.15),56)
        if n=='slpit': arrow3([(-1.9,2.6),(-.9,.5)],m['redg'],.2,.11); arrow3([(-.35,.35),(1.75,3.9)],m['green'],.2,.11); ingot(S,-.5,-1.1,0,1.5,.8,.45,.1,None,'SILVER',.28); coin(1.2,-1.1,.42,S,(math.pi/2-.2,0,-.3),.42); cam((0,-10.2,3.2),(0,0,1.7),60)
        if n=='slq4': txt('4',-.7,.2,1.5,3.2,m['gold'],ex=.2); txt('?',1.15,.0,1.25,2.3,m['redg'],ex=.16); ingot(S,.3,-1.3,0,1.4,.75,.42,.12,None,'SILVER',.26); cam((0,-10.2,3.2),(0,0,1.45),56)
    if n in('nfred','nfq','nfstk','nf4','dmsafe','dmkey','dmshut','dm5'):
        H=[3.0,28.6,3.2,12,14.9,24.1,4.3,20,8.8,10.5]
        def bars(k=1,x0=-1.85,dx=.33,y=.1):
            for i,h in enumerate(H): z=(.25+h*.075)*k; box(x0+i*dx,y,z/2,.25,.42,z,m['green'],.05)
        if n=='nfred': bars(); box(1.62,.1,.3,.34,.46,.6,m['red'],.05); arrow3([(.75,3.3),(1.2,2.45),(1.45,2.75),(1.62,1.2)],m['redg'],.0,.1); [coin(x,-1.3,.38,m,(math.pi/2-.2,0,r),.36) for x,r in((-1.3,.3),(.6,-.2))]; cam((0,-10.2,3.2),(0,0,1.45),57)
        if n=='nfq': txt('10',-.75,.2,1.45,2.9,m['green'],ex=.2); txt('1',1.25,-.1,1.05,2.1,m['redg'],ex=.16); arrow3([(1.95,2.7),(1.95,.7)],m['redg'],.1,.07); pile(m,6,9,-1.9,.3); cam((0,-10.2,3.2),(0,0,1.4),56)
        if n=='nfstk':
            bundle(-1.5,-.3,0,m,None,.15); [bundle(.85,.2,i*.34,m,None,.12*(-1)**i) for i in range(7)]; [bundle(1.55,-.75,i*.34,m,None,-.1) for i in range(2)]
            arrow3([(-1.7,1.0),(-1.0,1.9),(-.6,1.35),(.0,2.7),(.35,2.3),(1.35,3.9)],m['green'],.5,.1); cam((0,-10.2,3.2),(0,0,1.7),58)
        def safe(p,t='SHARES'): box(0,0,1.35,2.7,1.6,2.6,m['steel'],.12,p); box(0,-.82,1.35,2.3,.1,2.2,m['green'],.08,p); txt(t,0,-.9,2.02,.46,m['white'],ex=.02,p=p); cyl(0,-.95,1.15,.44,.12,m['gold'],(math.pi/2,0,0),p=p); [box(0,-1.05,1.15,1.15,.08,.11,m['steel'],.03,p,(0,q,0)) for q in(.785,-.785)]
        if n=='dmsafe': r=empty(-.1,.4,0,(0,0,.2)); safe(r); pile(m,6,10,-2.0,2.0,-1.9,-1.4); cam((0,-10.2,3.2),(0,0,1.4),56)
        if n=='dmkey':
            r=empty(-.55,.45,0,(0,0,.22)); safe(r); e=empty(1.35,-1.0,1.35,(0,-.35,-.15)); bpy.ops.mesh.primitive_torus_add(major_radius=.4,minor_radius=.11,location=(0,0,.75),rotation=(math.pi/2,0,0),major_segments=64); o=bpy.context.object; o.data.materials.append(m['gold']); [setattr(f,'use_smooth',True) for f in o.data.polygons]; par(o,e)
            cyl(0,0,-.35,.1,1.45,m['gold'],p=e); box(.22,0,-.95,.36,.14,.16,m['gold'],.03,e); box(.18,0,-.65,.28,.14,.14,m['gold'],.03,e); pile(m,5,8,-1.9,.2); cam((0,-10.2,3.2),(0,0,1.45),56)
        if n=='dmshut': r=empty(-.05,.55,0,(0,0,.16)); r.scale=(1.05,)*3; bank(m,False,r); box(-.1,-1.25,.62,2.6,.2,.95,m['red'],.08); txt('BROKER',-.1,-1.38,.8,.42,m['white'],ex=.02); txt('BAND?',-.1,-1.38,.38,.42,m['white'],ex=.02); pile(m,5,8,-2.0,2.0,-1.9,-1.55); cam((0,-10.2,3.0),(0,0,1.45),57)
        if n=='dm5':
            txt('5',-.95,.2,1.5,3.2,m['gold'],ex=.2); e=empty(1.0,-.1,1.45,(-.08,0,-.14)); box(0,0,0,1.9,.12,2.5,m['white'],.06,e); box(0,-.08,1.25,.8,.14,.24,m['steel'],.05,e)
            for i in range(5): box(-.6,-.09,.8-i*.42,.24,.06,.24,m['green'],.04,e); box(.2,-.09,.8-i*.42,1.05,.05,.1,m['dark'],.03,e)
            pile(m,5,9,-1.9,.3); cam((0,-10.2,3.2),(0,0,1.45),56)
        if n=='nf4': txt('4',-.75,.1,1.5,3.2,m['gold'],ex=.2); e=empty(1.15,-.2,1.15,(0,0,-.15)); [box(0,0,0,1.75,.22,.34,m['red'],.07,e,(0,q,0)) for q in(.785,-.785)]; pile(m,6,9,-1.9,.5); cam((0,-10.2,3.2),(0,0,1.45),56)
    if n=='cvsme':
        r=empty(-.7,.35,0,(-.06,0,.2)); box(0,0,1.6,2.2,.16,3.0,m['white'],.07,r); box(0,-.08,2.75,2.2,.12,.62,m['red'],.05,r); txt('SME IPO',0,-.17,2.73,.42,m['white'],ex=.012,p=r); txt('NEW RULES',0,-.12,2.1,.3,m['dark'],ex=.01,p=r)
        for i in range(3): box(-.78,-.1,1.6-i*.42,.24,.06,.24,mat('okc',(.02,.6,.06),0,.25,emit=.4,coat=.6),.04,r); box(.2,-.1,1.6-i*.42,1.35,.05,.11,m['steel'],.03,r)
        [bundle(1.35,.1,i*.335,m,None,(i%3-1)*.08) for i in range(3)]; coin(1.25,-.75,.62,m,(math.pi/2-.2,0,-.2),.55); pile(m,5,9,-1.9,.6); cam((0,-10.2,3.2),(0,0,1.45),56)
    if n=='cvmed':
        r=empty(-.35,.35,1.55,(0,0,.25)); g=mat('mdg',(.02,.62,.08),0,.2,emit=.25,coat=1); box(0,0,0,.95,.6,2.7,m['white'],.14,r); box(0,0,0,2.7,.6,.95,m['white'],.14,r); box(0,-.3,0,.6,.12,2.25,g,.06,r); box(0,-.306,0,2.25,.12,.58,g,.06,r)
        arrow3([(.75,.55),(1.25,1.2),(1.5,1.0),(1.95,2.15)],m['gold'],-.55,.09)
        for x,y,a in((1.35,-1.05,.5),(-1.5,-1.0,-.4)): e=empty(x,y,.24,(0,0,a)); cyl(-.22,0,0,.2,.46,m['red'],(0,math.pi/2,0),bev=.01,p=e); ball(-.45,0,0,.2,m['red'],e); cyl(.22,0,0,.2,.46,m['white'],(0,math.pi/2,0),bev=.01,p=e); ball(.45,0,0,.2,m['white'],e)
        pile(m,7,7,-.8,.8,-1.9,-1.4); cam((0,-10.2,3.0),(0,0,1.45),56)
    if n=='cvrba': stack(m,-.45,.25,3,L=1.25); e=empty(1.35,-.55,1.0,(-.05,0,-.15)); box(0,0,0,1.35,.2,.95,m['red'],.1,e); txt('36',0,-.12,.17,.5,m['white'],ex=.02,p=e); txt('TONNE',0,-.12,-.24,.27,m['white'],ex=.015,p=e); pile(m,5,13,-1.8,1.7); cam((0,-10.2,3.4),(0,0,1.3),56)
    if n=='cvmcx':
        r=empty(-.25,.45,1.75,(0,0,.14)); W=m['white']; cyl(0,0,0,1.42,.34,m['gold'],(math.pi/2,0,0),bev=.06,p=r,v=128); cyl(0,-.15,0,1.24,.1,m['screen'],(math.pi/2,0,0),p=r,v=128)
        for i in range(12): a=i*math.pi/6; box(math.sin(a)*1.05,-.22,math.cos(a)*1.05,.07 if i%3 else .12,.05,.2 if i%3 else .28,W,.015,r,(0,a,0))
        a=math.radians(357.5); box(math.sin(a)*.32,-.26,math.cos(a)*.32,.13,.05,.72,W,.03,r,(0,a,0)); a=math.radians(330); box(math.sin(a)*.46,-.3,math.cos(a)*.46,.09,.05,1.0,m['red'],.03,r,(0,a,0)); cyl(0,-.32,0,.1,.08,m['gold'],(math.pi/2,0,0),p=r)
        ingot(m,1.15,-.85,0,1.35,.75,.42,-.2,None,'GOLD',.27); B=mat('oil',(.02,.03,.04),.5,.25,coat=.8); cyl(-1.55,-.55,.58,.42,1.15,B,bev=.05); [cyl(-1.55,-.55,z,.44,.07,m['red'],bev=.02) for z in(.3,.86)]; txt('OIL',-1.55,-.99,.58,.25,W,ex=.01); pile(m,5,7,-.9,.4,-1.9,-1.5); cam((0,-10.2,3.1),(0,0,1.5),56)
    if n=='cvwa':
        c=pm(); person(-1.05,.2,0,c['b'],1.15); person(1.1,.2,0,c['o'],1.15); bubble(-.85,.0,2.75,1.7,.8,m['white'],'HELP?',m['dark'],.38,tail=-1); bubble(.95,-.05,2.55,1.5,.75,mat('wg',(.02,.55,.1),0,.25,emit=.3,coat=.8),'HAAN!',m['white'],.36,tail=1); pile(m,5,12,-1.9,1.9); cam((0,-10.2,3.0),(0,0,1.5),56)
    if n=='cvwed': r=empty(-.5,.35,0,(-.05,0,.2)); r.scale=(1.05,)*3; calen(m,r,'WED',1.0,'NIFTY'); arrow3([(.75,.4),(1.25,1.15),(1.5,.9),(2.0,2.3)],m['gold'],-.5,.1); [bundle(1.35,-.45,i*.335,m,None,(i%2)*.1) for i in range(1)]; pile(m,5,11,-1.9,1.6); cam((0,-10.2,3.1),(0,0,1.5),56)
    if n in('oscable','osbars','osdebt','osgmp'):
        W=m['white']
        if n=='oscable':
            cu=mat('cu',(.95,.32,.08),1,.2); r=empty(-.15,.3,1.9,(0,0,0)); d=(0,math.radians(62),math.radians(-28)); c=empty(0,0,0,d); par(c,r)
            cyl(0,0,-1.3,.95,2.6,mat('jk',(.02,.028,.035),.1,.35,coat=.6),bev=.05,p=c); cyl(0,0,.15,.84,.5,m['steel'],bev=.03,p=c); cyl(0,0,.45,.74,.3,W,bev=.03,p=c)
            for i,col in enumerate(((1,.62,.02),(.8,.02,.012),(.03,.16,.75))):
                t=i*2*math.pi/3+.4; X,Y=math.cos(t)*.37,math.sin(t)*.37; cyl(X,Y,.95,.33,.9,mat('co%d'%i,col,.05,.2,coat=1),bev=.03,p=c)
                for j in range(7): u=j*math.pi/3; q=0 if j==6 else .17; cyl(X+math.cos(u)*q,Y+math.sin(u)*q,1.65,.085,.7,cu,bev=.02,p=c,v=24)
            box(-1.15,-1.05,.5,1.7,.24,.9,m['green'],.1); txt('₹106',-1.15,-1.19,.5,.5,W,ex=.02); pile(m,5,9,.1,1.9); cam((0,-10.2,3.0),(0,0,1.55),56)
        if n=='osbars':
            bl=mat('bl',(.03,.13,.6),.05,.18,coat=1); box(-1.05,.2,.8,1.25,1.0,1.6,bl,.08); box(.95,.2,1.45,1.25,1.0,2.9,m['green'],.08); txt('₹29 CR',-1.05,-.33,.95,.36,W,ex=.02); txt('12 MAHINE',-1.05,-.33,.45,.2,W,ex=.012); txt('₹44 CR',.95,-.33,2.2,.38,W,ex=.02); txt('6 MAHINE',.95,-.33,1.65,.22,W,ex=.012)
            arrow3([(-1.5,2.2),(-.6,3.1),(-.3,2.7),(.55,3.75)],m['gold'],.0,.09); pile(m,5,11,-1.9,1.9); cam((0,-10.2,3.2),(0,0,1.65),58)
        if n=='osdebt':
            e=empty(-.2,.5,2.35,(-.04,0,.1)); box(0,0,0,3.3,.24,1.7,m['dark'],.1,e); box(0,-.1,0,3.1,.1,1.5,m['red'],.08,e); txt('₹314 CR',0,-.18,.12,.72,W,ex=.03,p=e); txt('KARZ',0,-.18,-.45,.36,W,ex=.02,p=e); [cyl(x,.5,.75,.07,1.5,m['steel']) for x in(-1.3,.9)]
            [bundle(-1.2,-.7,i*.335,m,None,(i%2)*.1) for i in range(2)]; [bundle(1.2,-.7,i*.335,m,None,(i%2)*.1) for i in range(4)]; pile(m,5,7,-.5,.5); cam((0,-10.2,3.2),(0,0,1.6),56)
        if n=='osgmp':
            e=empty(-.35,.45,1.95,(-.04,0,.14)); box(0,0,0,2.7,.24,2.0,m['dark'],.12,e); txt('GMP',0,-.42,-.02,1.1,m['gold'],ex=.07,p=e); [box(0,-.2,0,3.0,.1,.2,m['redg'],.04,e,(0,a,0)) for a in(.55,-.55)]; gavel(m,1.1,-.85,0,1.3,-.35); pile(m,5,8,-1.9,-.1); cam((0,-10.2,3.0),(0,0,1.4),56)
    if n.startswith('j_'):   # Arshad r94, r96, r97, r99 covers
        W=m['white']; H=(math.pi/2,0,0); bl=mat('bl',(.03,.13,.75),.05,.18,coat=1); paper=mat('paper',(.93,.94,.95),0,.35,coat=.2); L0=(0,-9.6,2.9); T0=(0,0,1.75)
        def slab(w,z,M,x=0,y=-.35,W2=3.9,rot=0,sz=.46): e=empty(x,y,z,(0,rot,0)); box(0,0,0,W2,.5,.72,M,.12,e); txt(w,0,-.29,0,sz,W,ex=.04,p=e); return e
        def web(url,M,z=1.75,y=.25,word=None):
            e=empty(0,y,z,(-.05,0,.12)); box(0,0,0,3.7,.2,2.9,paper,.1,e); box(0,-.04,1.18,3.72,.2,.56,m['dark'],.08,e); [ball(-1.6+i*.24,-.17,1.18,.075,mm,e) for i,mm in enumerate((m['red'],m['gold'],m['green']))]
            box(0,-.12,.55,3.3,.08,.5,W,.1,e); txt(url,.18,-.18,.55,.27,M,ex=.012,p=e); box(-1.42,-.2,.5,.2,.05,.17,m['green'],.02,e); bpy.ops.mesh.primitive_torus_add(major_radius=.07,minor_radius=.02,location=(-1.42,-.2,.61),rotation=H); o=bpy.context.object; o.data.materials.append(m['green']); par(o,e)
            box(-.85,-.12,-.5,1.5,.05,1.25,bl,.06,e); [box(.95,-.12,-.05-i*.36,1.5 if i<2 else .9,.04,.13,m['steel'],.03,e) for i in range(3)]; return e
        if n=='j_50': 
            for X,h,M,q in((-1.15,1.7,m['red'],'50%'),(1.15,3.1,m['green'],'80%')): box(X,.2,h/2,1.75,1.2,h,M,.12); txt(q,X,-.44,h-.55,.78,W,ex=.05)
            arrow3([(-1.5,2.6),(-.6,3.3),(-.2,3.0),(.35,3.95)],m['glow'],-.3,.1); pile(m,5,8,-1.9,1.9)
        if n=='j_zero':
            person(-1.2,.25,0,m['green'],1.0); person(1.2,.25,0,m['red'],1.0); box(-1.2,-.5,2.72,1.6,.26,.74,m['green'],.12); txt('10 WIN',-1.2,-.68,2.72,.38,W,ex=.03); box(1.2,-.5,2.72,1.6,.26,.74,m['red'],.12); txt('10 LOSS',1.2,-.68,2.72,.34,W,ex=.03); e=empty(0,-1.2,.85,(-.08,0,0)); txt('₹0',0,0,0,1.75,m['gold'],ex=.16,p=e)
        if n=='j_30':
            r=empty(-.35,.1,.1,(0,0,.18)); calen(m,r,'4',1.6,'HAFTE'); [ingot(m,1.65,-.9,.0,1.1,.7,.4,.1,None,'₹',.3)]; pile(m,5,6,-1.9,.6)
        if n in('j_zone','j_two','j_brk'):
            m['floor']; 
            if n=='j_two': slab('RESISTANCE',3.35,m['red'],y=.0,sz=.5); slab('SUPPORT',.42,m['green'],y=.0,sz=.56); candles(m,[(1.0,1.7),(1.5,2.4),(2.2,2.75),(2.7,2.0),(2.1,1.3),(1.25,1.0),(1.1,1.8),(1.7,2.5)],-1.55,.44,.0)
            if n=='j_zone': slab('SUPPORT ZONE',.46,m['green'],y=-.2,sz=.44); candles(m,[(3.4,2.7),(2.8,2.0),(2.1,1.15),(1.1,1.8),(1.7,2.5),(2.4,3.2)],-1.35,.52,-.1); arrow3([(1.55,1.4),(1.85,3.3)],m['glow'],-.4,.1)
            if n=='j_brk': slab('SUPP',2.0,m['green'],-1.15,-.2,1.9,.28,.5); slab('ORT',2.0,m['green'],1.15,-.2,1.9,-.28,.5); arrow3([(0,4.0),(0,1.0)],m['redg'],-.5,.17); pile(m,5,9,-1.9,1.9)
        if n=='j_mfred':
            r=empty(-.75,.3,0,(0,0,.18)); box(0,0,1.75,2.1,.24,3.4,W,.12,r); box(0,-.1,3.0,1.8,.08,.55,m['green'],.07,r); txt('MUTUAL FUND',0,-.17,3.0,.23,W,ex=.012,p=r); txt('40%',0,-.15,2.1,.82,m['red'],ex=.04,p=r); txt('PICHHLA SAAL',0,-.14,1.45,.2,m['dark'],ex=.01,p=r); [box(-.62+i*.42,-.14,.35+h/2,.3,.08,h,m['green'],.04,r) for i,h in enumerate((.25,.4,.55,.8))]
            cyl(1.18,-.3,1.75,.05,3.5,m['steel'],bev=0); cyl(1.18,-.3,.06,.35,.12,m['dark']); f=empty(1.68,-.3,2.95,(0,.06,.05)); box(0,0,0,.95,.12,.9,m['red'],.05,f); txt('!',0,-.1,0,.8,W,ex=.04,p=f); pile(m,5,8,-1.9,.8)
        if n=='j_six':
            for i in range(6): M=(m['green'],m['red'],bl,m['gold'],m['green'],m['red'])[i]; X=-1.15+(i%3)*1.15; Z=.55 if i>2 else 1.68; box(X,.1,Z,1.05,1.05,1.05,M,.12); txt(str(i+1),X,-.47,Z,.7,W,ex=.05)
            e=empty(0,-.1,3.0,(-.05,0,0)); txt('?',0,0,0,1.5,m['gold'],ex=.14,p=e); pile(m,5,8,-1.9,1.9)
        if n=='j_sip':
            r=empty(-.85,.25,0,(0,0,.18)); r.scale=(.9,)*3; calen(m,r,'44',1.35,'SAAL'); [cyl(1.15+random.uniform(-.03,.03),-.1,.06+i*.1,.52,.09,m['gold'],bev=.02) for i in range(12)]; coin(1.15,-.35,1.95,m,(math.pi/2-.15,0,.05),.6); e=empty(.35,-1.35,.42,(-.1,0,0)); box(0,0,0,2.3,.2,.75,m['green'],.12,e); txt('₹500 SIP',0,-.14,0,.42,W,ex=.03,p=e); pile(m,5,5,-1.9,-.9)
        if n=='j_nav':
            ptag(-.55,.2,2.75,.88,m['green'],'₹10','NAV',(-.05,-.06,.05),.75); ptag(.55,-.55,1.0,.88,m['red'],'₹500','NAV',(-.05,.05,-.06),.75); pile(m,5,9,-1.9,1.9)
        if n=='j_four':
            for i in range(4): h=.7+i*.68; M=(bl,m['gold'],m['green'],m['red'])[i]; box(-1.62+i*1.08,.2,h/2,1.02,1.2,h,M,.1); txt(str(i+1),-1.62+i*1.08,-.44,h-.36,.62,W,ex=.05)
            pile(m,5,8,-1.9,1.9)
        if n=='j_fake': web('www.asli-brand.com',m['red']); e=empty(.55,-1.15,.95,(0,-.13,0)); box(0,0,0,2.7,.24,.95,m['red'],.12,e); txt('NAKLI?',0,-.16,0,.62,W,ex=.03,p=e); pile(m,5,5,-1.9,-.6)
        if n=='j_five': web('examp1ebank.in',m['red']); lens(m,.2,-1.0,2.25,1.15,.65); pile(m,5,7,-1.9,.4)
        if n=='j_hook':
            web('www.asli-brand.com',m['red'],1.9,.7); [cyl(.2,-.9,3.0,.035,2.3,m['steel'],bev=0)]; bpy.ops.mesh.primitive_torus_add(major_radius=.42,minor_radius=.06,location=(-.22,-.9,1.85),rotation=H,major_segments=64); o=bpy.context.object; o.data.materials.append(m['steel']); coin(-.22,-1.02,1.42,m,(math.pi/2-.05,0,.1),.62); pile(m,5,8,-1.9,1.9)
        if n in('j_sun','j_spi'):
            e=empty(0,.1,2.15,(0,0,.1)); ye=mat('pet',(1,.5,.01),0,.25,coat=.8); br=mat('br',(.11,.035,.008),0,.4,coat=.5)
            if n=='j_sun':
                for ring_,(R,k,L) in enumerate(((1.42,22,.62),(1.28,22,.56))):
                    for i in range(k): a=(i+.5*ring_)*2*math.pi/k; o=ball(math.cos(a)*R,.1-.09*ring_,math.sin(a)*R,1,ye,e,(L,.07,.19)); o.rotation_euler=(0,-a,0)
                cyl(0,0,0,1.12,.3,br,H,bev=.1,p=e)
                for i in range(1,230): a=i*2.399963; r=.069*math.sqrt(i); ball(math.cos(a)*r,-.17,math.sin(a)*r,.05,m['gold'] if i%8 in(0,3) else br,e) if False else cyl(math.cos(a)*r,-.18,math.sin(a)*r,.034,.08,m['gold'] if i%13==0 or i%13==8 else mat('sd',(.4,.17,.03),0,.3) if i==1 else m['brz'],H,bev=0,p=e,v=10)
                box(0,-1.2,.42,2.2,.3,.85,m['dark'],.1); txt('0.618',0,-1.38,.42,.66,m['gold'],ex=.05)
            else:
                bpy.data.objects.remove(e); [slab(w,z,M,-.35,0,2.9,0,.56) for w,z,M in(('0.382',3.35,bl),('0.5',2.4,bl),('0.618',1.45,m['gold']),('0.786',.5,bl))]; arrow3([(1.35,3.8),(1.75,1.5),(2.0,3.5)],m['glow'],-.4,.1)
            pile(m,5,6,-1.9,1.9,-2.1,-1.75)
        if n=='j_three':
            for i,X in enumerate((-1.35,0,1.35)): box(X,.1,.75,1.2,1.1,1.5,m['red'],.14); txt(str(i+1),X,-.5,.75,1.0,W,ex=.07)
            for i,z in enumerate((2.0,2.55,3.1,3.65)): box(0,.4,z,3.8,.08,.07,(m['glow'],m['gold'],m['glow'],m['redg'])[i],.02)
            arrow3([(-1.6,3.7),(-.5,2.5),(.1,3.0),(1.4,1.95)],m['redg'],.2,.09); pile(m,5,7,-1.9,1.9)
        if n=='j_calc':
            e=empty(-.1,.1,1.75,(-.08,0,.18)); box(0,0,0,2.5,.35,3.3,m['dark'],.16,e); box(0,-.17,1.1,2.15,.08,.72,mat('lcd',(.3,.75,.4),0,.2,emit=.35),.05,e); txt('162',.45,-.24,1.1,.6,m['dark'],ex=.012,p=e)
            for r in range(4):
                for c in range(4): box(-.8+c*.53,-.2,.42-r*.5,.44,.14,.4,m['red'] if (r,c)==(3,3) else m['gold'] if c==3 else W,.06,e); txt(['789÷','456×','123−','0.%='][r][c],-.8+c*.53,-.28,.42-r*.5,.26,W if (r,c)==(3,3) else m['dark'],ex=.008,p=e)
            pile(m,5,8,-1.9,1.9)
        cam(L0,T0,54)
    if n.startswith('aa'):   # asset allocation covers (TS reel 100)
        W=m['white']; H=(math.pi/2,0,0); bl=mat('bl',(.03,.13,.6),.05,.18,coat=1); gy=mat('gy',(.12,.14,.2),.2,.25,coat=1); L0=(0,-9.9,3.4); T0=(0,0,1.5)
        def bucket(x,y,M,s=1,word='',fill=True):
            e=empty(x,y,0); bpy.ops.mesh.primitive_cone_add(vertices=96,radius1=.62*s,radius2=.86*s,depth=1.35*s,location=(0,0,.68*s)); o=bpy.context.object; [setattr(f,'use_smooth',len(f.vertices)==4) for f in o.data.polygons]; o.data.materials.append(M); par(o,e)
            bpy.ops.mesh.primitive_torus_add(major_radius=.87*s,minor_radius=.07*s,location=(0,0,1.36*s),major_segments=96,minor_segments=20); o=bpy.context.object; [setattr(f,'use_smooth',True) for f in o.data.polygons]; o.data.materials.append(m['steel']); par(o,e)
            bpy.ops.mesh.primitive_torus_add(major_radius=.86*s,minor_radius=.045*s,location=(0,.1*s,1.36*s),rotation=(math.pi/2-.35,0,0),major_segments=96,minor_segments=16); o=bpy.context.object; [setattr(f,'use_smooth',True) for f in o.data.polygons]; o.data.materials.append(m['steel']); par(o,e)
            if fill: [coin(math.cos(i*2.4)*.45*s,math.sin(i*2.4)*.45*s,1.45*s+.05*(i%3),m,(.5*math.sin(i),.5*math.cos(i*1.7),i),.32*s,e) for i in range(9)]
            if word: txt(word,0,-.86*s,.66*s,.42*s,W,(math.pi/2-.17,0,0),ex=.03,p=e)
        if n=='aaone':
            bucket(0,.2,m['red'],1.55); box(0,-1.35,.62,2.5,.24,.78,m['dark'],.1); txt('SAB YAHIN?',0,-1.49,.62,.46,m['gold'],ex=.03); [coin(-1.5+i*.75,.2,3.6-.35*abs(i-2)+.2*(i%2),m,(1.2,.4*i,.3),.36) for i in range(5)]
        if n=='aafour':
            for X,Y,M,q in((-.98,.75,bl,'EQUITY'),(.98,.75,m['green'],'DEBT'),(-.98,-1.0,m['gold'],'GOLD'),(.98,-1.0,gy,'CASH')): bucket(X,Y,M,1.0,q)
            L0=(0,-9.6,6.0); T0=(0,0,1.0)
        if n=='aarisk':
            for i,h in enumerate((.6,1.1,1.8,2.7)): box(-1.75+i*.78,.3,h/2,.58,.7,h,m['green'],.08)
            arrow3([(-2.0,1.2),(-.9,1.95),(-.2,2.5),(.95,3.7)],m['glow'],-.35,.1); e=empty(1.35,-.7,1.05,(0,0,-.12)); bpy.ops.mesh.primitive_cone_add(vertices=3,radius1=1.12,radius2=1.12,depth=.3,location=(0,0,0),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(m['redg']); b=o.modifiers.new('b','BEVEL'); b.width=.1; b.segments=6; par(o,e); txt('!',0,-.2,-.05,1.15,W,ex=.05,p=e); pile(m,5,7,-1.9,.2)
        if n=='aafall':
            arrow3([(-1.95,3.6),(-.9,2.5),(-.3,2.95),(1.0,1.3)],m['redg'],.3,.15); bundle(-.95,-.5,0,m,None,.15); bundle(-.95,-.5,.34,m,None,-.05); box(.75,-1.1,.55,2.0,.28,.92,m['red'],.1); txt('-40%',.75,-1.27,.55,.72,W,ex=.05); pile(m,5,8,-1.9,-.3)
        if n=='aalots':   # lot size covers (Arshad r95)
            bucket(-1.62,-.6,bl,.55); bucket(-.62,-.35,bl,.85,'0.1'); bucket(1.02,.1,bl,1.42,'1 LOT'); txt('0.01',-1.62,-1.12,.36,.3,W,(math.pi/2-.17,0,0),ex=.03)
            box(1.3,.2,3.35,1.6,.2,.74,m['green'],.1); txt('$500',1.3,.07,3.35,.52,W,ex=.03); box(-1.62,-.6,1.45,.72,.16,.5,m['green'],.08); txt('$5',-1.62,-.7,1.45,.36,W,ex=.03)
        if n=='aatwo':
            person(-1.15,.1,0,mat('or',(1,.35,.02),0,.18,coat=1),1.1); person(1.15,.1,0,bl,1.1); box(-1.15,-.75,3.0,1.35,.26,.86,m['red'],.12); txt('$5',-1.15,-.92,3.0,.62,W,ex=.03); box(1.15,-.75,3.0,1.8,.26,.86,m['green'],.12); txt('$500',1.15,-.92,3.0,.6,W,ex=.03); pile(m,5,14,.2,1.9)
        if n=='aamcx':
            ingot(m,-.75,.35,0,2.3,1.1,.8,0,None,'1 KG',.42); ingot(m,1.35,-.15,0,1.15,.6,.42,-.1,None,'100 G',.2); ingot(m,1.5,-1.35,0,.62,.36,.24,-.1)
            box(-.75,.35,1.75,2.3,.24,.8,m['green'],.12); txt('₹10,000',-.75,.19,1.75,.52,W,ex=.03); box(1.4,-.15,1.2,1.35,.2,.55,m['green'],.1); txt('₹1,000',1.4,-.28,1.2,.34,W,ex=.03); box(.5,-1.4,.3,.85,.18,.46,m['red'],.08); txt('₹100',.5,-1.52,.3,.28,W,ex=.03); L0=(0,-9.6,3.6)
        if n=='aadice':
            for X,Y,Z,r,k,M in((-.65,.1,1.0,.35,1.75,m['red']),(1.15,-.5,.62,-.3,1.15,bl)):
                e=empty(X,Y,Z,(0,0,r)); box(0,0,0,k,k,k,M,.22*k,e); txt('?',0,-.5*k-.02,-.02,1.05*k,W,ex=.05,p=e); txt('LOT',0,-.1*k,.5*k+.02,.42*k,W,(0,0,0),ex=.03,p=e)
            pile(m,5,9,-1.9,1.9)
        pile(m,7,5,-2.0,2.0,-2.1,-1.8) if n=='aaone' else None; cam(L0,T0,54)
    if n.startswith('ir'):   # 2026 IPO report card covers (TS reel 99)
        W=m['white']; H=(math.pi/2,0,0); bl=mat('bl',(.03,.13,.6),.05,.18,coat=1); paper=mat('paper',(.93,.94,.95),0,.35,coat=.2); L0=(0,-9.9,2.9); T0=(0,0,1.5)
        if n=='ircard':
            e=empty(-.1,.3,1.95,(-.07,0,.16)); box(0,0,0,3.1,.14,3.6,paper,.08,e); box(0,-.09,1.35,2.7,.07,.6,m['green'],.07,e); txt('REPORT CARD',0,-.15,1.35,.33,W,ex=.015,p=e); txt('128',0,-.14,.42,1.25,m['dark'],ex=.05,p=e); txt('IPO',0,-.14,-.42,.62,m['green'],ex=.04,p=e)
            for i,(q,M) in enumerate((('✓',m['green']),('X',m['red']))): box(-.62+i*1.24,-.12,-1.2,.95,.1,.62,M,.08,e); txt(q,-.62+i*1.24,-.22,-1.2,.5,W,ex=.03,p=e)
            pile(m,5,10,-1.9,1.9)
        if n=='irthird':
            for i,(X,h,M) in enumerate(((-1.45,2.5,m['green']),(0,2.9,m['green']),(1.45,1.25,m['red']))): box(X,.2,h/2,1.12,1.0,h,M,.1); txt('IPO',X,-.36,h-.42,.42,W,ex=.03)
            arrow3([(-2.0,3.3),(-.5,3.55),(.35,3.0),(1.6,1.75)],m['redg'],-.7,.12); pile(m,5,8,-1.9,1.9)
        if n=='irtwo':
            person(-1.15,.1,0,m['green'],1.15); person(1.15,.1,0,m['red'],1.15); box(-1.15,-.75,3.05,1.7,.26,.86,m['green'],.12); txt('+16%',-1.15,-.92,3.05,.58,W,ex=.03); box(1.15,-.75,3.05,1.7,.26,.86,m['red'],.12); txt('0%',1.15,-.92,3.05,.62,W,ex=.03); pile(m,5,8,-1.9,-.2)
        if n=='irretail':
            for X,Y,k,M in((-1.5,.8,.95,bl),(1.5,.8,.95,mat('or',(1,.35,.02),0,.18,coat=1)),(0,.35,1.3,m['green'])): person(X,Y,0,M,k)
            box(0,-1.15,.62,3.5,.3,1.0,m['dark'],.12); txt('₹45,800 CR',0,-1.36,.62,.62,m['gold'],ex=.05); pile(m,5,8,-1.9,1.9,-2.1,-1.7)
        if n=='irtop50':
            for X,h,M,q in((0,1.5,m['gold'],'50'),(-1.45,1.0,m['green'],''),(1.45,.75,m['green'],'')): box(X,.1,h/2,1.38,1.3,h,M,.1); q and txt('TOP '+q,X,-.6,.75,.46,m['dark'],ex=.03)
            cyl(0,.1,1.62,.5,.22,m['dark'],bev=.05); cyl(0,.1,1.95,.12,.5,m['gold']); cyl(0,.1,2.55,.62,.95,m['gold'],bev=.16); 
            for x in(-.66,.66): bpy.ops.mesh.primitive_torus_add(major_radius=.3,minor_radius=.07,location=(x,.1,2.62),rotation=H,major_segments=64,minor_segments=20); o=bpy.context.object; [setattr(f,'use_smooth',True) for f in o.data.polygons]; o.data.materials.append(m['gold'])
            txt('1',0,-.56,2.56,.7,m['dark'],ex=.04)
            for X,z in((-1.45,1.0),(1.45,.75)): arrow3([(X-.4,z+.35),(X-.05,z+.95),(X+.1,z+.7),(X+.45,z+1.45)],m['glow'],-.1,.07)
            pile(m,5,9,-1.9,1.9)
        if n=='ir5x':
            for i,h in enumerate((.5,.85,1.35,2.0,2.9)): box(-1.65+i*.8,.2,h/2,.6,.7,h,m['green'] if i<4 else m['gold'],.08)
            arrow3([(-2.0,1.0),(-.7,1.75),(.2,2.3),(1.55,3.75)],m['glow'],-.45,.1); e=empty(-.95,-.5,2.9,(0,0,.1)); txt('5X',0,0,0,1.35,m['gold'],ex=.12,p=e); pile(m,5,9,-1.9,1.9)
        if n=='irdrop':
            for i,(h,M) in enumerate(((.7,m['green']),(1.5,m['green']),(2.9,m['green']),(2.1,m['red']),(1.5,m['red']))): box(-1.65+i*.8,.2,h/2,.6,.7,h,M,.08)
            arrow3([(-.05,3.75),(.75,3.0),(1.05,3.2),(1.95,1.75)],m['redg'],-.45,.11); box(-.55,-1.1,.52,1.9,.28,.85,m['dark'],.1); txt('-45%',-.55,-1.28,.52,.68,m['redg'],ex=.05); pile(m,5,6,.6,1.9,-1.9,-1.4)
        if n=='irlens':
            for i in range(35):
                on=i in(17,18); box(-1.8+(i%7)*.6,.4,.35+(i//7)*.62,.48,.3,.48,m['green'] if on else m['steel'],.08)
            lens(m,0,-.55,1.62,1.35,.7); pile(m,5,7,-1.9,.2)
        cam(L0,T0,54)
    if n.startswith('q_'):   # reusable 3D scene objects that replace flat emojis in Traders Station reels
        W=m['white']; H=(math.pi/2,0,0); bl=mat('bl',(.03,.13,.6),.05,.18,coat=1); paper=mat('paper',(.93,.94,.95),0,.35,coat=.2); glass=mat('glass',(.75,.95,1),0,.03,tr=.95); L0=(0,-9.6,2.9); T0=(0,0,1.55)
        if n in('q_1','q_2','q_3'):
            e=empty(0,.1,1.75,(-.04,0,.16)); box(0,0,0,2.5,.55,2.9,m['green'],.28,e); box(0,-.26,0,2.2,.1,2.6,m['dark'],.2,e); txt(n[2],0,-.42,-.02,2.7,m['gold'],ex=.16,p=e); pile(m,5,7,-1.9,1.9)
        if n=='q_ask': e=empty(0,.1,1.85,(-.05,0,.2)); txt('?',0,0,0,4.1,m['gold'],ex=.32,p=e); pile(m,8,10,-1.9,1.9)
        if n=='q_mag':
            e=empty(.0,-.1,2.05,(0,math.radians(-38),math.radians(-14))); bpy.ops.mesh.primitive_torus_add(major_radius=1.02,minor_radius=.15,location=(0,0,.35),rotation=H,major_segments=96,minor_segments=24); o=bpy.context.object; [setattr(f,'use_smooth',True) for f in o.data.polygons]; o.data.materials.append(m['gold']); par(o,e); cyl(0,0,.35,.95,.06,glass,H,p=e); cyl(0,0,-.95,.13,.5,m['steel'],p=e); cyl(0,0,-1.75,.2,1.3,m['green'],bev=.08,p=e)
            for i,hh in enumerate((.7,1.2,1.7,2.3)): box(-1.35+i*.62,1.0,hh/2,.42,.42,hh,m['glow'] if i==3 else m['steel'],.06)
            pile(m,5,6,-1.9,1.9)
        if n=='q_scale':
            cyl(0,.1,.12,.8,.24,m['dark'],bev=.06); cyl(0,.1,1.5,.09,2.7,m['gold']); e=empty(0,.1,2.85,(0,.17,0)); cyl(0,0,0,.07,3.5,m['gold'],(0,math.pi/2,0),p=e); cyl(0,0,.1,.2,.2,m['gold'],p=e)
            for sx,z in((-1.7,3.14),(1.7,2.56)):
                for a in(0,2.1,4.2): X,Y=math.cos(a)*.62,math.sin(a)*.62; o=cyl(sx+X/2,.1+Y/2,z-.6,.016,1.34,m['gold'],bev=0); o.rotation_euler=(Vector((X,Y,-1.2))).to_track_quat('Z','Y').to_euler()
                cyl(sx,.1,z-1.22,.74,.1,m['steel'],bev=.04)
                if sx<0: txt('₹',sx,-.1,z-.82,.75,m['green'],ex=.09)
                else: [coin(sx+dx,.1+dy,z-1.12+dz,m,(0,0,.4),.3) for dx,dy,dz in((-.26,0,0),(.26,.05,0),(0,-.2,.08),(0,.1,.16),(.05,-.05,.24))]
            T0=(0,0,1.7)
        if n=='q_doc':
            e=empty(-.15,.2,1.85,(-.08,0,.2)); box(0,0,0,2.35,.1,3.1,paper,.06,e); box(0,-.07,1.12,1.9,.06,.42,m['green'],.05,e); txt('RHP',0,-.12,1.12,.34,W,ex=.012,p=e)
            for i in range(5): box(-.1 if i%2 else 0,-.07,.62-i*.3,1.7 if i%2 else 1.9,.04,.09,m['steel'],.02,e)
            cyl(.6,-.1,-1.12,.33,.09,m['gold'],H,p=e); txt('✓',.6,-.18,-1.12,.4,m['dark'],ex=.02,p=e); pile(m,5,7,-1.9,1.9)
        if n=='q_save':
            e=empty(0,.1,1.8,(-.04,0,.22)); me=bpy.data.meshes.new('bm'); P0=[(-.95,1.5),(.95,1.5),(.95,-1.5),(0,-.75),(-.95,-1.5)]; me.from_pydata([(a,-.25,b) for a,b in P0]+[(a,.25,b) for a,b in P0],[],[(4,3,0),(3,2,1),(3,1,0),(5,8,9),(6,7,8),(5,6,8)]+[(i,(i+1)%5,5+(i+1)%5,5+i) for i in range(5)]); me.update(); o=bpy.data.objects.new('bm',me); bpy.context.collection.objects.link(o); b=o.modifiers.new('b','BEVEL'); b.width=.07; b.segments=5; b.limit_method='ANGLE'; me.materials.append(m['green']); par(o,e); txt('SAVE',0,-.33,.55,.52,W,ex=.03,p=e); pile(m,5,8,-1.9,1.9)
        if n=='q_warn':
            e=empty(0,.1,1.75,(-.05,0,.18))
            for mm,k,y in((m['dark'],1.12,.06),(m['gold'],1,0)):
                o=cyl(0,y,-.25,1.75*k,.42,mm,H,bev=.12,p=e,v=3); o.rotation_euler=(math.pi/2,math.pi if False else 0,0)
            txt('!',0,-.3,-.15,1.9,m['dark'],ex=.1,p=e); pile(m,5,8,-1.9,1.9)
        if n=='q_sebi': r=empty(0,.35,0,(0,0,.2)); bank(m,False,r); box(0,-1.25,.42,2.0,.2,.7,m['green'],.08); txt('SEBI',0,-1.37,.42,.5,W,ex=.02)
        if n=='q_share':
            r=empty(-.35,.2,0,(0,0,.22)); box(0,0,1.7,1.75,.2,3.3,m['steel'],.1,r); box(0,-.09,1.7,1.62,.06,3.15,m['screen'],.05,r); box(0,-.14,2.35,1.3,.05,.5,m['green'],.08,r); box(-.1,-.14,1.6,1.1,.05,.5,W,.08,r); box(.1,-.14,.85,1.1,.05,.5,m['green'],.08,r); arrow3([(.6,.9),(1.75,2.5)],m['gold'],-1.0,.14); pile(m,5,7,-1.9,1.2)
        if n=='q_people':
            for X,Y,s2,mm in((-1.15,.5,.9,bl),(1.15,.5,.9,m['red']),(0,-.2,1.12,m['green'])): bpy.ops.mesh.primitive_uv_sphere_add(radius=.48*s2,location=(X,Y,2.35*s2),segments=48,ring_count=24); o=bpy.context.object; [setattr(f,'use_smooth',True) for f in o.data.polygons]; o.data.materials.append(mm); cyl(X,Y,.9*s2,.62*s2,1.75*s2,mm,bev=.42*s2)
            pile(m,5,9,-1.9,1.9)
        if n=='q_rush': arrow3([(-1.8,.6),(-.7,1.7),(-.2,1.2),(1.5,3.2)],m['glow'],-.2,.17); [box(-1.5+i*.75,.6,h/2,.5,.5,h,m['green'] if i%2 else m['steel'],.07) for i,h in enumerate((.8,1.4,1.1,2.0,2.6))]; pile(m,5,9,-1.9,1.9)
        if n=='q_bell':
            e=empty(0,.1,1.9,(0,.2,.1)); o=cyl(0,0,.1,1,1.5,m['gold'],bev=.05,p=e); mod=o.modifiers.new('t','SIMPLE_DEFORM'); mod.deform_method='TAPER'; mod.factor=-.8; mod.deform_axis='Z'; cyl(0,0,-.72,1.5,.16,m['gold'],bev=.07,p=e); bpy.ops.mesh.primitive_uv_sphere_add(radius=.28,location=(0,0,-.95)); o=bpy.context.object; o.data.materials.append(m['brz']); par(o,e); cyl(0,0,1.0,.16,.35,m['gold'],p=e); pile(m,5,8,-1.9,1.9)
        cam(L0,T0,54)
    if n[:3]=='bg_': budget27(n,m)
    if n[:2]=='cn': reel102(n,m)
    if n[:2]=='sg': reel103(n,m)
    if n[:2]=='rc': reel104(n,m)
    if n[:2]=='pr': reel105(n,m)
    if n[:2]=='ob': reel103o(n,m)
    if n[:2]=='fd': reel106(n,m)
    if n[:2]=='mf': reel107(n,m)
    if n[:2]=='dk': reel108(n,m)
    if n[:2]=='si': reel109(n,m)
    if n in('ltwall','ltloss','lttime','ltset'): reel104a(n,m)
    if n in('stzero','stcoin','strule','stratio','stangry','fbzone','fbdrop','fblines','fbback','shown','shbox','shdemat','shcheap'): reel105a(n,m)
    if n[:2]=='ip' and n in('ipfail','iplock','ipsme','ipstuck'): reel110(n,m)
    if n[:2]=='rr': reel100a(n,m)
    if n in('emaline','emavs','emamag','emathree'): reel101a(n,m)
    if n in('cbdrone','cbmetal','cbphone','cbfive'): reel102a(n,m)
    import os; s.render.resolution_percentage=int(os.environ.get('PCT',100)); s.render.filepath=out; bpy.ops.render.render(write_still=True)
PCT=100
if __name__=='__main__': scene(sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 64)
