import os
from layers import layers
# street-screen scenes for the film: blank LED screens (content is drawn later, in code, on the screen's four corners)
from street import *
import json,time
from bpy_extras.object_utils import world_to_camera_view as wcv
a=sys.argv[sys.argv.index('--')+1:]; shots=a[0].split(','); W=int(a[1]); spp=int(a[2]); th=int(a[3])
bpy.ops.wm.read_factory_settings(use_empty=True); E,r=rig_bike(rider.HANG if 'order' in shots else None); BIKE=set(bpy.data.objects); road(); city(); props(); base=set(bpy.data.objects)
from PIL import Image
Image.new('RGB',(64,64),(6,10,20)).save(R+'blank.png'); RED=mat('red3d',(.55,.006,.010),.42,0,.25)
FWD=(.12,.80,-.62); BACK=(.13,-.80,-.62)
SD={'buysell':dict(y=0,cam=((-.55,-4.9,1.75),(.0,1.2,1.95),29),scr=(.75-DX,8.2,3.15,6.0,4.5,0),sun=FWD,lean=0),
'types':dict(y=-2,cam=((1.75,5.4,1.0),(.05,-.4,1.95),30),scr=(-2.0-DX,-8.6,3.3,6.0,4.6,163),sun=BACK,lean=0),
'candle':dict(y=30,cam=((.95,-5.0,1.7),(.0,1.2,1.95),29),scr=(-1.7-DX,8.2,3.15,6.0,4.8,8),sun=FWD,lean=0),
'order':dict(y=-3,cam=((1.75,5.0,.75),(.30,-.1,1.75),30),scr=(-2.6-DX,-8.4,3.2,6.0,4.6,162),sun=(-.14,-.80,-.62),lean=30),
'day2':dict(y=-34,cam=((-.55,-5.0,1.55),(.25,1.2,2.0),29),gantry=(9,'DAY 2'),sun=FWD,lean=0)}
for n in shots:
    s=SD[n]; [bpy.data.objects.remove(x) for x in list(bpy.data.objects) if x not in base]; y0=s['y']; sh=V((0,y0,0)); q=None
    E.rotation_euler=(0,math.radians(s['lean']),0); E.location=(0,y0,0); bpy.context.view_layer.update(); E.location.z=-min(min((x.matrix_world@v.co).z for v in x.data.vertices) for x in E.children if x.get('wheel') and len(x.data.vertices))-.004
    if 'scr' in s: x,y,z,w,h,rz=s['scr']; screen(R+'blank.png',x,y+y0,z,w,h,rz,1.0); q=[Matrix.Translation((x+DX,y+y0,z))@Matrix.Rotation(math.radians(rz),4,'Z')@V(p) for p in ((-w/2,-.16,h),(w/2,-.16,h),(w/2,-.16,0),(-w/2,-.16,0))]
    if 'gantry' in s: gantry(y0+s['gantry'][0],s['gantry'][1],RED,face=-1)
    for x in base:
        try:
            if x.name.startswith('S_') and x.type=='MESH':
                c=sum((x.matrix_world@V(b) for b in x.bound_box),V())/8
                x.hide_render=('5c0007' in x.name) or (abs(c.y-y0)<13 and abs(c.x-DX)<5 and c.z<2.2 and c.x-DX<0 and 'candle'==n and c.y-y0<9)
        except ReferenceError: pass
    light(sdir=s['sun']); settings(W,W*16//9,spp); S=bpy.context.scene; S.render.threads_mode='FIXED'; S.render.threads=th; S.view_settings.exposure=.35; p,t,l=s['cam']; c=cam(V(p)+sh,V(t)+sh,l,f=7); bpy.context.view_layer.update()
    if q: json.dump([[wcv(S,c,v).x,1-wcv(S,c,v).y] for v in q],open(R+f'quad_{n}.json','w'))
    t0=time.time(); S.render.filepath=R+f'st_{n}_{W}.png'; (layers(BIKE,n,W,R) if os.environ.get('LAYERS') else bpy.ops.render.render(write_still=True)); print('RENDER',n,round(time.time()-t0,1))
