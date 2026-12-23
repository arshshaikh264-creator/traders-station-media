"""Clone rig: head turn + jaw opening, driven per frame with numpy. No armature needed (head is its own mesh island)."""
import bpy,bmesh,numpy as np,math,os
from mathutils import Matrix,Vector
HERE=os.path.dirname(os.path.abspath(__file__))
PIV=np.array([0,.055,1.475])
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def lipz(x): return 1.5603+.0022*np.clip(1-((x+.002)/.026)**2,-.6,1)
def prep(out):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=f'{HERE}/arshad.glb')
    b=bpy.data.objects['body'];bm=bmesh.new();bm.from_mesh(b.data)
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bm.verts.ensure_lookup_table()
    # split islands, head = the one with highest vertex
    top=max(bm.verts,key=lambda v:v.co.z);st=[top];hs={top}
    while st:
        q=st.pop()
        for e in q.link_edges:
            o=e.other_vert(q)
            if o not in hs: hs.add(o);st.append(o)
    print('head verts',len(hs),'zmin',min(v.co.z for v in hs),'body zmax',max(v.co.z for v in bm.verts if v not in hs))
    lay=bm.faces.layers.int.new('head')
    for f in bm.faces: f[lay]=int(f.verts[0] in hs)
    hb=bm.copy();l2=hb.faces.layers.int['head']
    bmesh.ops.delete(hb,geom=[f for f in hb.faces if not f[l2]],context='FACES')
    bmesh.ops.delete(bm,geom=[f for f in bm.faces if f[lay]],context='FACES')
    bm.to_mesh(b.data)
    # refine mouth area
    def near(v,r=.045): return v.co.y<-.0 and abs(v.co.x+.002)<r and abs(v.co.z-1.56)<.03
    yf=min(v.co.y for v in hb.verts if abs(v.co.z-1.56)<.01 and abs(v.co.x)<.01);print('mouth front y',yf)
    es=[e for e in hb.edges if near(e.verts[0],.034) and near(e.verts[1],.034) and e.verts[0].co.z<1.578]
    bmesh.ops.subdivide_edges(hb,edges=es,cuts=1,use_grid_fill=True)
    bmesh.ops.triangulate(hb,faces=[f for f in hb.faces if len(f.verts)>4])
    # cut along lip line: warp, bisect, unwarp
    for v in hb.verts: v.co.z-=float(lipz(v.co.x))
    loc=[f for f in hb.faces if all(abs(v.co.x+.002)<.03 and abs(v.co.z)<.01 and v.co.y<yf+.03 for v in f.verts)]
    g=list({v for f in loc for v in f.verts})+list({e for f in loc for e in f.edges})+loc
    r=bmesh.ops.bisect_plane(hb,geom=g,plane_co=(0,0,0),plane_no=(0,0,1),dist=2e-5)
    ce=[e for e in r['geom_cut'] if isinstance(e,bmesh.types.BMEdge) and all(abs(v.co.x+.002)<.0245 for v in e.verts)]
    print('cut edges',len(ce));bmesh.ops.split_edges(hb,edges=ce)
    side=hb.verts.layers.float.new('side')
    for v in hb.verts:
        v[side]=0
        if v.link_faces and v.co.y<yf+.09:
            c=sum(f.calc_center_median().z for f in v.link_faces)/len(v.link_faces);v[side]=1. if c<0 else -1.
    for v in hb.verts: v.co.z+=float(lipz(v.co.x))
    me=bpy.data.meshes.new('head');hb.to_mesh(me);me.materials.append(b.data.materials[0]);h=bpy.data.objects.new('head',me);bpy.context.scene.collection.objects.link(h)
    for o in (h,b): o.data.shade_smooth()
    # mouth interior + teeth
    def mk(n,col,ro): 
        m=bpy.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];p.inputs['Base Color'].default_value=(*col,1);p.inputs['Roughness'].default_value=ro;return m
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16);o=bpy.context.object;o.name='mbag'
    for v in o.data.vertices: v.co=(v.co.x*.0235-.002,v.co.y*.012+yf+.0165,v.co.z*.013+1.5585)
    o.data.materials.append(mk('mbag',(.02,.004,.004),.9))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16);o=bpy.context.object;o.name='teeth'
    for v in o.data.vertices: v.co=(v.co.x*.017-.002,v.co.y*.009+yf+.0125,v.co.z*.0035+1.5645)
    o.data.shade_smooth();o.data.materials.append(mk('teeth',(.62,.58,.52),.35))
    for n in ('photo',):
        m=bpy.data.materials[n];p=m.node_tree.nodes['Principled BSDF'];p.inputs['Roughness'].default_value=.62
    bpy.data.materials['lens'].node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.06
    bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=out)
class Clone:
    def __init__(s,loc=(0,0,0),rz=0):
        with bpy.data.libraries.load(f'{HERE}/clone.blend') as (a,b): b.objects=[n for n in a.objects]
        s.o={}
        s.root=bpy.data.objects.new('cl',None);bpy.context.scene.collection.objects.link(s.root)
        for o in b.objects:
            bpy.context.scene.collection.objects.link(o);s.o[o.name.split('.')[0]]=o;o.parent=s.root
        s.root.location=loc;s.root.rotation_euler[2]=rz
        me=s.o['head'].data;n=len(me.vertices);a=np.empty(n*3,'f4');me.vertices.foreach_get('co',a);s.co=a.reshape(-1,3).astype('f8')
        d=np.empty(n,'f4');me.attributes['side'].data.foreach_get('value',d);c=s.co
        dx=np.abs(c[:,0]+.002)
        front=sm(.045,.0,c[:,1])                       # fades toward the back of the jaw
        low=np.where(d>0,1.,0.)*sm(1.475,1.515,c[:,2])*front
        near=np.exp(-(np.maximum(0,lipz(c[:,0])-c[:,2])/.022)**2)
        side=np.clip(1-(dx/.0265)**2,0,1)**.55         # lip opening shape, 0 at the corners
        jaw=sm(.075,.02,dx)
        s.wl=low*(near*side*.55+jaw*(1-near*.75)*.45+near*jaw*.10*side)
        up=np.where(d<0,1.,0.)*np.exp(-(np.maximum(0,c[:,2]-lipz(c[:,0]))/.007)**2)*side*(c[:,1]<-.0)
        s.wu=up*.16
        s.lipw=np.exp(-((c[:,2]-1.56)/.013)**2)*(dx<.045)*sm(.045,.02,dx)*(c[:,1]<.0)
        s.wn=sm(1.425,1.495,c[:,2])
        s.rest={k:np.array([v.co[:] for v in s.o[k].data.vertices]) for k in('frame','lens','rivet','mbag','teeth')}
    def pose(s,yaw=0,pitch=0,roll=0,mouth=0,wide=0):
        """angles in degrees; mouth 0..1; wide -1..1"""
        R=np.array(Matrix.Rotation(math.radians(yaw),3,'Z')@Matrix.Rotation(math.radians(pitch),3,'X')@Matrix.Rotation(math.radians(roll),3,'Y'))
        c=s.co.copy();A=.0125*mouth
        c[:,2]-=A*s.wl;c[:,1]+=A*.25*s.wl;c[:,2]+=A*s.wu;c[:,0]+=(c[:,0]+.002)*s.lipw*.07*wide
        def rot(p,w=None):
            q=(p-PIV)@R.T+PIV
            return q if w is None else p+(q-p)*w[:,None]
        for k,p in [('head',rot(c,s.wn))]+[(k,rot(v)) for k,v in s.rest.items()]:
            me=s.o[k].data;me.vertices.foreach_set('co',p.astype('f4').ravel());me.update()
if __name__=='__main__': prep(f'{HERE}/clone.blend')
