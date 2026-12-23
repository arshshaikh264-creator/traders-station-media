import bpy,bmesh,sys,os,math,numpy as np
from mathutils import Vector as V, Matrix, Euler
R='/tmp/claude-0/s/192500004830/scratchpad/real/'; sys.path.insert(0,R)
import rider
def lin(h): 
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple(x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4 for x in c)+(1,)
def mat(n,col,rough=.4,metal=0,coat=0,**k):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=col if len(col)==4 else (*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.04
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
def img(p,cs='sRGB'):
    i=bpy.data.images.load(p,check_existing=True); i.colorspace_settings.name=cs; return i
def imp(f):
    a=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f); return [o for o in bpy.data.objects if o not in a]
def bake_tf(objs):
    for o in objs:
        if o.type=='MESH':
            if o.data.users>1: o.data=o.data.copy()
            o.data.transform(o.matrix_world)
    for o in objs:
        if o.type=='MESH': o.parent=None; o.matrix_world=Matrix()
    for o in objs:
        if o.type!='MESH': bpy.data.objects.remove(o)
    return [o for o in bpy.data.objects if o.type=='MESH' and o in objs]
GREEN=lin('3FBF12'); NEON=(.52,.74,.002,1); NAVY=(.012,.018,.05,1)
def decal(m,items):
    """items: list of (image, axis, centre(u,z), size, flip, condition axis sign) projected in object space"""
    nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']; g=N.new('ShaderNodeTexCoord'); s=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Object'],s.inputs[0]); sn=N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'],sn.inputs[0])
    def M(op,a,c,d=None):
        x=N.new('ShaderNodeMath'); x.operation=op
        for i,v in enumerate((a,c,d)):
            if v is None: continue
            if isinstance(v,(int,float)): x.inputs[i].default_value=v
            else: L.new(v,x.inputs[i])
        return x.outputs[0]
    prev=b.inputs['Base Color'].links[0].from_socket if b.inputs['Base Color'].links else None; col=tuple(b.inputs['Base Color'].default_value)
    for im,ax,(cu,cz),(w,h),sg in items:
        u=s.outputs[1 if ax=='x' else 0]; du=M('DIVIDE',M('SUBTRACT',u,cu),w*sg); dv=M('DIVIDE',M('SUBTRACT',s.outputs[2],cz),h)
        c=N.new('ShaderNodeCombineXYZ'); L.new(M('ADD',du,.5),c.inputs[0]); L.new(M('ADD',dv,.5),c.inputs[1])
        t=N.new('ShaderNodeTexImage'); t.image=im; t.extension='CLIP'; L.new(c.outputs[0],t.inputs[0])
        side=M('GREATER_THAN',M('MULTIPLY',sn.outputs[0 if ax=='x' else 1],sg if ax=='x' else 1),.12); f=M('MULTIPLY',t.outputs[1],side)
        x=N.new('ShaderNodeMix'); x.data_type='RGBA'; L.new(f,x.inputs[0]); 
        if prev: L.new(prev,x.inputs[6])
        else: x.inputs[6].default_value=col
        L.new(t.outputs[0],x.inputs[7]); prev=x.outputs[2]
    L.new(prev,b.inputs['Base Color'])
def make_decals():
    from PIL import Image,ImageDraw,ImageFont
    f=ImageFont.truetype(FONT,520)
    def num(fn,fill,out,ow,skew=.18):
        a=Image.new('RGBA',(1024,1024),(*fill,0)); d=ImageDraw.Draw(a); d.text((512,512),'76',font=f,fill=(*fill,255),anchor='mm',stroke_width=ow,stroke_fill=(*out,255)); a=a.transform(a.size,Image.AFFINE,(1,skew,-skew*512,0,1,0),Image.BICUBIC); a.crop((100,180,924,844)).save(R+fn)
    num('d76w.png',(245,247,248),(10,12,16),34); num('d76y.png',(214,240,20),(10,12,20),34)
FONT=[p for p in (R+'../d3/web/fonts/InterBlackNO.ttf',R+'../d3/InterBlackNO.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') if os.path.exists(p)][0]
def build_bike():
    o=bake_tf(imp(R+'glb/93.glb')); make_decals()
    P=mat('paint',GREEN,.28,0,1); K=mat('blk',(.006,.006,.007),.32,0,.8); MB=mat('matteblk',(.012,.012,.013),.55); AL=mat('alu',(.42,.43,.45),.32,.95); DK=mat('dkmetal',(.08,.08,.085),.38,.9); GD=mat('gold',(.62,.36,.08),.28,1); TI=mat('ti',(.36,.32,.29),.25,1)
    RB=mat('rubber',(.014,.014,.015),.72); SM=mat('smoke',(.05,.055,.06),.05,0,0,Transmission_Weight=.85,IOR=1.2); GL=mat('lamp',(.6,.65,.7),.04,0,1,Transmission_Weight=.6); WH=mat('wheel',(.008,.008,.009),.3,.3,.6); RD=mat('red',(.5,.01,.01),.3); SEAT=mat('seat',(.01,.01,.01),.8); W=mat('white',(.7,.72,.74),.35)
    decal(P,[(img(R+'d76w.png'),'x',(.535,.765),(.19,.155),1),(img(R+'d76w.png'),'x',(.535,.765),(.19,.155),-1),(img(R+'d76w.png'),'y',(0,.915),(.25,.2),-1),(img(R+'d76w.png'),'x',(-.86,1.045),(.13,.105),1),(img(R+'d76w.png'),'x',(-.86,1.045),(.13,.105),-1)])
    for x in o:
        n=x.name.split('.')[0]; i=int(n.split('_')[1]); mn=x.data.materials[0].name
        if i in (34,28,29,20,21,22,19,23,17,7,8): bpy.data.objects.remove(x); continue
        m={'Car_Paint_-_Red':P,'Car_Paint_-_Black':K,'renan__spec':MB,'aluminium__spec':AL,'renan':MB,'metalpipegold__spec':GD,'fronts__spec':MB,'dourado__spec':GD,'Motor':DK,'Echape':TI,'Roue':RB,'Material':AL,'Material.001':SEAT,'branco__spec':MB}.get(mn if mn.startswith('Material') else mn.split('.')[0])
        if mn.startswith('Matte__57') or mn.startswith('Matte__66'): m=SM
        elif mn.startswith('Matte__6B') or mn=='Material.003': m=P if i in (25,36) else GL
        elif mn.startswith('Matte__FFFFFFFF') : m=P if i==9 else K
        elif mn.startswith('Material.002'): m=RD
        elif mn.startswith('Matte__FFFF3C'): m=RD
        elif m is None: m=DK
        if i in (38,45): m=WH
        x.data.materials.clear(); x.data.materials.append(m); x['wheel']=1 if 38<=i<=41 else 2 if 45<=i<=48 else 0
        # strip mirrors + indicators (race look)
        bm=bmesh.new(); bm.from_mesh(x.data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
        # remove small loose logo pieces (tank emblem, side script)
        if 1:
            seen=set(); kill=[]
            for f0 in bm.faces:
                if f0 in seen: continue
                st=[f0]; seen.add(f0); isl=[]
                while st:
                    f=st.pop(); isl.append(f)
                    for e in f.edges:
                        for q in e.link_faces:
                            if q not in seen: seen.add(q); st.append(q)
                vs=[v.co for f in isl for v in f.verts]; lo=[min(v[k] for v in vs) for k in range(3)]; hi=[max(v[k] for v in vs) for k in range(3)]; c=[(a+b)/2 for a,b in zip(lo,hi)]
                mx=max(abs(lo[0]),abs(hi[0]))
                if lo[2]>1.07 and mx>.18 and c[1]>.4 and (mx>.30 or hi[1]-lo[1]<.12): kill+=isl; print('mirror part',x.name,mn,len(isl),[round(v,2) for v in lo+hi]); continue
                if i!=4 and hi[1]-lo[1]<.16 and hi[2]-lo[2]<.09 and ((abs(c[0])>.16 and .36<c[1]<.70 and .64<c[2]<.80) or (abs(c[0])>.05 and .08<c[1]<.30 and .92<c[2]<1.05 and hi[1]-lo[1]<.1)): kill+=isl
            if kill: print('removed',x.name,mn,len(kill)); bmesh.ops.delete(bm,geom=kill,context='FACES')
        bm.to_mesh(x.data); bm.free()
    return None
def smooth_groups(P,F,mask,it,lam=.5):
    n=len(P); e=set()
    for f in F:
        for a,b in zip(f,f[1:]+f[:1]): e.add((min(a,b),max(a,b)))
    e=np.array(list(e)); 
    for _ in range(it):
        s=np.zeros_like(P); c=np.zeros(n); np.add.at(s,e[:,0],P[e[:,1]]); np.add.at(s,e[:,1],P[e[:,0]]); np.add.at(c,e[:,0],1); np.add.at(c,e[:,1],1); c[c==0]=1; P=P+lam*mask[:,None]*(s/c[:,None]-P)
    return P
def helmet_img():
    from PIL import Image,ImageDraw
    n=2048; a=Image.new('RGBA',(n,n),(20,26,52,255)); d=ImageDraw.Draw(a); q=lambda pts:[((y/1.1+.5)*n,(.5-z/1.1)*n) for y,z in pts]
    ye=(196,226,4,255); wh=(236,240,242,255); cy=(20,150,225,255)
    d.polygon(q([(-.6,.02),(-.30,.10),(-.02,.24),(.20,.33),(.5,.36),(.5,.6),(-.6,.6)]),fill=wh); d.polygon(q([(-.6,.05),(-.30,.13),(-.02,.27),(.20,.36),(.5,.39),(.5,.6),(-.6,.6)]),fill=ye)
    d.polygon(q([(-.6,-.07),(-.28,.01),(-.05,.10),(-.05,.075),(-.26,-.04),(-.6,-.12)]),fill=cy)
    d.polygon(q([(-.6,-.18),(-.2,-.13),(.02,-.24),(.6,-.44),(.6,-.7),(-.6,-.7)]),fill=wh); d.polygon(q([(-.6,-.21),(-.2,-.16),(.02,-.27),(.6,-.47),(.6,-.7),(-.6,-.7)]),fill=ye)
    a.save(R+'hel.png')
def build_rider(cfg=None):
    r=rider.pose(cfg or rider.CFG); P=r.skin(); g=np.load(R+'grp.npy'); used=np.zeros(len(P),bool); used[np.unique(np.concatenate([np.array(f) for f in r.F]))]=1
    P=smooth_groups(P,r.F,np.clip(g[:,5]*1.0+g[:,3]*1.0+g[:,0]*.02+g[:,2]*.02,0,1)*.9,22)
    foot=g[:,3]>.5; head=(g[:,4]>.85)
    me=bpy.data.meshes.new('suit'); me.from_pydata(P.tolist(),[],[f[::-1] for f in r.F]); me.update(); uv=me.uv_layers.new(name='uv'); k=0; dat=np.zeros((len(uv.data),2))
    for fu in r.FU:
        for u in fu[::-1]: dat[k]=r.UV[u]; k+=1
    uv.data.foreach_set('uv',dat.ravel()); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    nr=np.zeros(len(P)*3); me.vertices.foreach_get('normal',nr); nr=nr.reshape(-1,3); th=.024*g[:,5]+.017*g[:,0]+.017*g[:,2]+.008*g[:,1]+.02*g[:,3]+.02*g[:,4]; P=P+nr*th[:,None]; me.vertices.foreach_set('co',P.ravel())
    o=bpy.data.objects.new('suit',me); bpy.context.scene.collection.objects.link(o)
    bm=bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if head[v.index] or not used[v.index] or foot[v.index]],context='VERTS'); bm.to_mesh(me); bm.free()
    s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=2
    m=mat('leather',(1,1,1),.42,0,.25); m.node_tree.nodes['Principled BSDF'].inputs['Coat Roughness'].default_value=.28; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']
    t=N.new('ShaderNodeTexImage'); t.image=img(R+'suit_col.png'); L.new(t.outputs[0],b.inputs['Base Color'])
    h=N.new('ShaderNodeTexImage'); h.image=img(R+'suit_h.png','Non-Color'); bu=N.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.012; bu.inputs['Strength'].default_value=.55; L.new(h.outputs[0],bu.inputs['Height'])
    tc=N.new('ShaderNodeTexCoord'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(9,9,9); L.new(tc.outputs['UV'],mp.inputs[0]); q=N.new('ShaderNodeTexImage'); q.image=img(R+'tex/fabric_leather_02/fabric_leather_02_disp_1k.png','Non-Color'); L.new(mp.outputs[0],q.inputs[0]); b2=N.new('ShaderNodeBump'); b2.inputs['Distance'].default_value=.0012; b2.inputs['Strength'].default_value=.6; L.new(q.outputs[0],b2.inputs['Height']); L.new(bu.outputs[0],b2.inputs['Normal']); L.new(b2.outputs[0],b.inputs['Normal'])
    me.materials.append(m); K=mat('bootblk',(.012,.012,.013),.35,0,.4); Y=mat('neon',NEON,.38,0,.35); PL=mat('slider',(.02,.02,.022),.3,0,.5)
    def hull(pts,name,mt,inf=.012,lv=2):
        bm=bmesh.new(); [bm.verts.new(p) for p in pts]; ret=bmesh.ops.convex_hull(bm,input=bm.verts[:]); bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS'); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); x=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(x); me.materials.append(mt)
        a=x.modifiers.new('r','REMESH'); a.mode='VOXEL'; a.voxel_size=.007; a.use_smooth_shade=True; b=x.modifiers.new('s','SMOOTH'); b.iterations=12; b.factor=.6; d=x.modifiers.new('d','DISPLACE'); d.strength=inf; d.mid_level=0; return x
    for sx in (-1,1):
        side=(r.V[:,0]*sx>0); pts=P[foot&used&side]; hull(pts,'boot',K,.018)
        # shin/ankle guard + knee slider
        q='L' if sx<0 else 'R'; an=r.P('foot.'+q); kn=r.P('lowerleg01.'+q); hp=r.P('upperleg01.'+q)
        dd=(kn-an)/np.linalg.norm(kn-an); e1=np.cross(dd,[1,0,0]); e1/=np.linalg.norm(e1); e2=np.cross(dd,e1)
        for nm,h0,h1,r0,r1,mt in (('shaft',-.03,.20,.036,.050,K),('cuff',.155,.176,.0485,.050,Y)):
            hull([an+dd*h+(e1*np.cos(t)*1.12+e2*np.sin(t))*rr for h,rr in ((h0,r0),(h1,r1)) for t in np.linspace(0,2*np.pi,28,endpoint=False)],nm,mt,.004)
        d=V(kn-an).normalized()
        def ell(c,rad,mt,rx=None,name='pad'):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1,location=c); x=bpy.context.object; x.scale=rad; x.name=name
            if rx: x.rotation_euler=rx
            bpy.ops.object.shade_smooth(); x.data.materials.append(mt); return x
        sd=(r.V[:,0]*sx>0)&(g[:,2]>.5); od=np.array([sx*.85,.5,-.18]); od/=np.linalg.norm(od); near=sd&(np.linalg.norm(P-kn,axis=1)<.13); ii=np.where(near)[0]; pk=P[ii[np.argmax((P[ii]-kn)@od)]]
        x=ell(V(pk)-V(od)*.010,(.018,.034,.046),PL); x.rotation_euler=V(od).to_track_quat('X','Z').to_euler()
    # aero hump
    a=V(r.P('neck01')); c=V(r.P('spine03')); up=(a-c).normalized(); nrm=V((0,-up.z,up.y)).normalized(); 
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=1); x=bpy.context.object; x.name='hump'; bpy.ops.object.shade_smooth(); x.data.materials.append(mat('humpm',(.02,.024,.045),.36,0,.4))
    M=Matrix((V((1,0,0)),up,nrm)).transposed(); 
    for v in x.data.vertices:
        t=v.co.y; w=1-.35*max(-t,0); v.co.x*=w
    x.scale=(.112,.215,.070); x.rotation_euler=M.to_euler(); x.location=a-up*.13+nrm*.05
    # helmet
    hs=bake_tf(imp(R+'glb/35.glb')); sc=.345/.96; hd=V((r.P('head')+r.P('head',True))/2)
    T=Matrix.Translation(hd+V((0,.03,-.012)))@Euler((math.radians(4),0,0)).to_matrix().to_4x4()@Matrix.Scale(sc,4)
    HK=mat('hel',NAVY,.22,0,1); HV=mat('visor',(.012,.014,.02),.035,.6,1); HP=mat('helblk',(.01,.01,.01),.4)
    helmet_img(); hc=T.translation
    decal(HK,[(img(R+'hel.png'),'x',(hc.y,hc.z),(1.1*sc,1.1*sc),1),(img(R+'hel.png'),'x',(hc.y,hc.z),(1.1*sc,1.1*sc),-1)])
    for x in hs:
        n=x.name; x.data.materials.clear()
        x.data.materials.append(HV if n.startswith('Glass') else HK if n.startswith('Body') else Y if n.startswith(('Bottom','PatternStr','TopS')) else HP)
        if n.startswith('Body'):
            pass
        x.data.transform(T)
    return r
def world(h,rot=0,st=1):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; N=w.node_tree.nodes; L=w.node_tree.links; e=N.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(R+'env/hdr/1k/'+h+'.hdr'); t=N.new('ShaderNodeTexCoord'); m=N.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value=(0,0,math.radians(rot)); L.new(t.outputs['Generated'],m.inputs[0]); L.new(m.outputs[0],e.inputs[0]); L.new(e.outputs[0],N['Background'].inputs[0]); N['Background'].inputs[1].default_value=st
def cam(pos,tgt,lens,f=None,roll=0):
    S=bpy.context.scene; c=bpy.data.cameras.new('c'); c.lens=lens; c.sensor_fit='VERTICAL'; c.sensor_height=36; o=bpy.data.objects.new('c',c); S.collection.objects.link(o); S.camera=o; o.location=pos; o.rotation_euler=(V(tgt)-V(pos)).to_track_quat('-Z','Y').to_euler(); c.clip_end=3000
    if f: c.dof.use_dof=True; c.dof.focus_distance=(V(tgt)-V(pos)).length; c.dof.aperture_fstop=f
    return o
def settings(w,h,spp):
    S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.adaptive_threshold=.03; S.render.resolution_x=w; S.render.resolution_y=h; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast'; S.render.use_persistent_data=True; S.cycles.max_bounces=6

def rig_bike(cfg=None):
    a=set(bpy.data.objects); build_bike(); r=build_rider(cfg); bpy.context.view_layer.update(); e=bpy.data.objects.new('BIKE',None); bpy.context.scene.collection.objects.link(e)
    for x in [x for x in bpy.data.objects if x not in a and x is not e]: x.parent=e
    return e,r
