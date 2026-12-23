from hero import *
DX=1.7
def place(f,h,loc,rz=0,d='b',ground=False,col=None):
    o=bake_tf(imp(R+f'{d}/{f}.glb'))
    P=np.concatenate([np.array([v.co for v in x.data.vertices]) for x in o if len(x.data.vertices)]); lo,hi=P.min(0),P.max(0); s=h/(hi[2]-lo[2]); gz=lo[2]+(19 if f=='5c0007' else 0)
    if ground:
        H=np.zeros(200)
        for x in o:
            for p in x.data.polygons:
                if p.normal.z>.9: k=(p.center.z-lo[2])/(hi[2]-lo[2]); H[min(int(k*200),199)]+=p.area*(k<.42)
        gz=lo[2]+(H.argmax()+.5)/200*(hi[2]-lo[2])
    T=Matrix.Translation(V(loc)+V((DX,0,0)))@Matrix.Rotation(math.radians(rz),4,'Z')@Matrix.Scale(s,4)@Matrix.Translation((-(lo[0]+hi[0])/2,-(lo[1]+hi[1])/2,-gz))
    for x in o: x.data.transform(T); x.name='S_'+f
    print('PLACE',f,((hi-lo)*s).round(1),'ground',round((gz-lo[2])*s,2)); return o
def dup(objs,loc,rz=0,piv=(0,0,0)):
    out=[]
    for x in objs:
        y=x.copy(); bpy.context.scene.collection.objects.link(y); y.matrix_world=Matrix.Translation(loc)@Matrix.Rotation(math.radians(rz),4,'Z')@Matrix.Translation(-V(piv)); out.append(y)
    return out
def pbr(name,tex,scale,rough=1.0,bump=1.0,tint=1.0,wet=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; N=nt.nodes; L=nt.links; b=N['Principled BSDF']; tc=N.new('ShaderNodeNewGeometry'); mp=N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/scale,)*3; L.new(tc.outputs['Position'],mp.inputs[0])
    def T(k,cs):
        t=N.new('ShaderNodeTexImage'); t.image=img(R+f'tex/{tex}/{tex}_{k}_1k.jpg',cs); L.new(mp.outputs[0],t.inputs[0]); return t.outputs[0]
    n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=.35; n1.inputs['Detail'].default_value=6; L.new(tc.outputs['Position'],n1.inputs['Vector'])
    ramp=N.new('ShaderNodeMapRange'); ramp.inputs[1].default_value=.35; ramp.inputs[2].default_value=.65; ramp.inputs[3].default_value=.72*tint; ramp.inputs[4].default_value=1.12*tint; L.new(n1.outputs[0],ramp.inputs[0])
    mx=N.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; L.new(T('diff','sRGB'),mx.inputs[6]); L.new(ramp.outputs[0],mx.inputs[7]); L.new(mx.outputs[2],b.inputs['Base Color'])
    r=N.new('ShaderNodeMath'); r.operation='MULTIPLY'; r.inputs[1].default_value=rough; L.new(T('rough','Non-Color'),r.inputs[0]); ro=r.outputs[0]
    if wet:
        w=N.new('ShaderNodeMapRange'); w.inputs[1].default_value=.5; w.inputs[2].default_value=.62; L.new(n1.outputs[0],w.inputs[0]); k=N.new('ShaderNodeMix'); L.new(w.outputs[0],k.inputs[0]); L.new(ro,k.inputs[2]); k.inputs[3].default_value=wet; ro=k.outputs[0]
    L.new(ro,b.inputs['Roughness'])
    nm=N.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value=bump; L.new(T('nor_gl','Non-Color'),nm.inputs['Color']); L.new(nm.outputs[0],b.inputs['Normal']); return m
def box(x0,x1,y0,y1,z0,z1,m,bev=0):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); me=bpy.data.meshes.new('bx'); bm.to_mesh(me); bm.free(); me.transform(Matrix.Translation(((x0+x1)/2+DX,(y0+y1)/2,(z0+z1)/2))@Matrix.Diagonal((x1-x0,y1-y0,z1-z0,1))); o=bpy.data.objects.new('bx',me); bpy.context.scene.collection.objects.link(o); me.materials.append(m)
    if bev: a=o.modifiers.new('b','BEVEL'); a.width=bev; a.segments=3
    return o
def road(y0=-190,y1=190,hw=5.0,fp=4.2):
    A=pbr('asphalt','asphalt_02',2.6,.85,1.0,.62,.22); F=pbr('paver','square_concrete_pavers',2.0,1,1,.8); C=pbr('kerb','concrete_pavement_02',1.6,1,.6,.95)
    W=mat('paintw',(.62,.62,.58),.6); nt=W.node_tree; N=nt.nodes; L=nt.links; n=N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=14; n.inputs['Detail'].default_value=8; g=N.new('ShaderNodeNewGeometry'); L.new(g.outputs['Position'],n.inputs['Vector']); mr=N.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.36; mr.inputs[2].default_value=.46; L.new(n.outputs[0],mr.inputs[0]); L.new(mr.outputs[0],N['Principled BSDF'].inputs['Alpha'])
    box(-hw,hw,y0,y1,-.2,0,A); box(-120,120,y0-60,y1+60,-.3,-.05,F); [box(*sorted((q*(hw+fp),q*(hw+fp+30))),y0,y1,-.1,.13,F) for q in (-1,1)]
    for s in (-1,1):
        a,b=sorted((s*hw,s*(hw+.22))); L_=int((y1-y0)/1.2)
        box(a,b,y0,y1,-.1,.15,C,.02); a,b=sorted((s*(hw+.22),s*(hw+fp))); box(a,b,y0,y1,-.1,.145,F)
        a,b=sorted((s*(hw-.35),s*(hw-.23))); box(a,b,y0,y1,-.01,.004,W)
    y=y0
    while y<y1: box(-.07,.07,y,y+3,-.01,.004,W); y+=7.5
def title(txt,loc,size,col,rz=0,ext=.18):
    c=bpy.data.curves.new('t','FONT'); c.body=txt; c.font=bpy.data.fonts.load(FONT,check_existing=True); c.size=size; c.extrude=ext; c.bevel_depth=.02; c.bevel_resolution=3; c.align_x='CENTER'; c.fill_mode='BOTH'; o=bpy.data.objects.new('t',c); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=(math.radians(90),0,math.radians(rz)); c.materials.append(col); return o
def mv(objs,dx,dy,rz,cx,cy):
    """duplicate objs (built around cx,cy) to new centre with rotation"""
    for x in objs:
        y=x.copy(); bpy.context.scene.collection.objects.link(y); y.matrix_world=Matrix.Translation((dx+DX,dy,0))@Matrix.Rotation(math.radians(rz),4,'Z')@Matrix.Translation((-cx-DX,-cy,0))
def city():
    G=.14
    a=place('3bac35',26,(-15.8,-29,G)); mv(a,-15.8,78,180,-15.8,-29); mv(a,15.9,-72,180,-15.8,-29)
    b=place('390b99',13,(20.8,6,0),0,ground=True); mv(b,-20.8,14.5,180,20.8,6)
    place('25a0b5',11,(-15.1,-3,G),90,ground=True); k=place('3d2a4a',17,(15.2,-10,G),0,ground=True); mv(k,15.2,22.5,0,15.2,-10); mv(k,15.2,55.5,0,15.2,-10); mv(b,20.8,38.5,0,20.8,6)
    c=place('1f341f',34,(-24.8,42,G)); mv(c,-24.8,-66,0,-24.8,42)
    d=place('4d2c3f',62,(30,-38,G)); mv(d,31,86,180,30,-38); mv(d,2,178,0,30,-38); mv(d,-3,-178,180,30,-38)
    e=place('14e3d5',95,(-34,-108,0)); mv(e,40,130,0,-34,-108); f=place('f8c0a5',110,(32,-125,0)); mv(f,-34,125,0,32,-125)
def props():
    t=place('c6c7ce',6.8,(-6.4,-13,.14),0,'b2')
    for x,y,r in ((-6.4,-34,70),(6.5,-20,140),(6.5,-44,30),(-6.6,3,200),(-6.4,31,100),(6.5,17,250),(6.5,36,10),(6.5,60,90)): mv(t,x,y,r,-6.4,-13)
    l=place('2d44b3',7.5,(-5.7,-20,.14),0,'b2')
    for x,y,r in ((-5.7,-46,0),(5.7,-30,180),(5.7,9,180),(-5.7,21,0),(-5.7,46,0),(5.7,48,180)): mv(l,x,y,r,-5.7,-20)
    lm=mat('lampm',(.10,.105,.11),.45,.7)
    for x in l: x.data.materials.clear(); x.data.materials.append(lm)
    v=place('5c0007',2.0,(-3.75,-9.5,0),225,'b2'); m=place('87208c',1.44,(3.85,-13,0),0,'b2'); h=place('02a509',1.36,(-3.85,-16.2,0),0,'b2')
    for q,cx,cy,L in ((v,-3.75,-9.5,((3.85,-24,180),(-3.85,22,0),(3.9,33,180))),(m,3.85,-13,((-3.85,-27,180),(3.85,14,0),(-3.85,34,180))),(h,-3.85,-16.2,((3.85,-34,180),(3.85,22,180),(-3.85,14,0)))):
        for x,y,r in L: mv(q,x,y,r,cx,cy)
    for x in m:
        for k in x.data.materials: print('MZ',x.name,k.name) if k else 0
def light(h='qwantani_sunset_puresky_1k',rot=0,st=1.0,sun=4.5,sdir=(-.55,-.7,-.42),col=(1,.80,.58)):
    [bpy.data.objects.remove(x) for x in list(bpy.data.objects) if x.name.startswith('sun')]; world(h,rot,st); l=bpy.data.lights.new('sun','SUN'); l.energy=sun; l.angle=.012; l.color=col; o=bpy.data.objects.new('sun',l); bpy.context.scene.collection.objects.link(o); o.rotation_euler=V(sdir).to_track_quat('-Z','Y').to_euler()

def gantry(y,txt,col,z=4.7,size=2.55,face=1):
    M=mat('steel',(.16,.165,.17),.42,.85); w=5.6
    for sx in (-1,1): box(sx*w-.13,sx*w+.13,y-.13,y+.13,.1,z+size*.86,M,.02)
    for zz in (z-.22,z+size*.80):
        for yy in (-.28,.02): box(-w,w,y+yy*face-.05,y+yy*face+.05,zz-.05,zz+.05,M,.01)
    n=14
    for i in range(n+1): xx=-w+2*w*i/n; box(xx-.025,xx+.025,y-.28 if face>0 else y-.02,y+.02 if face>0 else y+.28,z-.22,z+size*.80,M)
    return title(txt,(DX,y+.24*face,z),size,col,180 if face>0 else 0,.13)
def screen(im,x,y,z,w,h,rz,st=2.2):
    F=mat('frame',(.02,.02,.022),.4,.6); m=bpy.data.materials.new('led'); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; N.remove(N['Principled BSDF']); e=N.new('ShaderNodeEmission'); t=N.new('ShaderNodeTexImage'); t.image=img(im); L.new(t.outputs[0],e.inputs[0]); e.inputs[1].default_value=st; L.new(e.outputs[0],N['Material Output'].inputs[0])
    me=bpy.data.meshes.new('scr'); me.from_pydata([(-w/2,-.16,0),(w/2,-.16,0),(w/2,-.16,h),(-w/2,-.16,h)],[],[(0,1,2,3)]); u=me.uv_layers.new(); [setattr(u.data[i],'uv',q) for i,q in enumerate(((0,0),(1,0),(1,1),(0,1)))]; me.materials.append(m); o=[bpy.data.objects.new('scr',me)]; bpy.context.scene.collection.objects.link(o[0])
    global DX; k=DX; DX=0; o+=[box(-w/2-.12,w/2+.12,-.15,.25,-.12,h+.12,F,.03),box(-2.35,-2.05,-.05,.2,-z,0,F,.02)]; DX=k
    for q in o: q.matrix_world=Matrix.Translation((x+DX,y,z))@Matrix.Rotation(math.radians(rz),4,'Z')
def chart_img():
    from PIL import Image,ImageDraw,ImageFont
    W,H=1500,1000; a=Image.new('RGB',(W,H),(7,11,20)); d=ImageDraw.Draw(a); f=lambda s:ImageFont.truetype(FONT,s)
    for i in range(1,8): d.line((0,190+i*100,W,190+i*100),fill=(24,34,52),width=2)
    d.text((60,50),'SHARE MARKET',font=f(104),fill=(245,247,250)); g=np.random.default_rng(11); p=820.; n=20
    for i in range(n):
        q=p-(62 if i%5<3 else -58)+g.normal(0,16); q=min(max(q,250),880); x=70+i*(W-140)/n; c=(22,199,110) if q<p else (235,54,66); hi=min(p,q)-abs(g.normal(12,14)); lo=max(p,q)+abs(g.normal(12,14)); d.line((x+22,hi,x+22,lo),fill=c,width=6); d.rectangle((x,min(p,q),x+44,max(p,q)+4),fill=c); p=q
    a.save(R+'chart.png')
