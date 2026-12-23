import os
from layers import layers
from street import *
from PIL import Image
a=sys.argv[sys.argv.index('--')+1:]; shots=a[0].split(','); W=int(a[1]); spp=int(a[2])
import time; t0=time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); E,r=rig_bike(rider.HANG if 'C' in shots else None); BIKE=set(bpy.data.objects); road(); city(); props(); print('BUILD',time.time()-t0)
RED=mat('red3d',(.55,.006,.010),.42,0,.25)
SD={'A':dict(cam=((-1.55,5.3,.78),(.16,-.2,1.58),34),lean=0,sdir=(.13,-.80,-.62)),'D':dict(cam=((1.55,2.75,1.28),(.0,.12,1.02),38),lean=0,sdir=(-.13,-.80,-.62)),'B':dict(cam=((-.75,-4.7,1.95),(-.2,.9,1.55),32),lean=0,sdir=(.12,.80,-.62)),'C':dict(cam=((1.75,4.3,.50),(.28,-.1,1.05),40),lean=33,sdir=(-.14,-.80,-.62))}
if 'A' in shots or 'D' in shots: gantry(-8.5,'DAY 1',RED)
if 'B' in shots: chart_img(); screen(R+'chart.png',-3.1,13,3.1,5.4,3.6,6)
for n in shots:
    s=SD[n]; light(sdir=s['sdir']); settings(W,W*16//9,spp); bpy.context.scene.render.threads_mode='FIXED'; bpy.context.scene.render.threads=int(a[3]) if len(a)>3 else 4; bpy.context.scene.view_settings.exposure=.2; E.rotation_euler=(0,math.radians(s['lean']),0); E.location.z=0; bpy.context.view_layer.update(); E.location.z=-min(min((x.matrix_world@v.co).z for v in x.data.vertices) for x in E.children if x.get('wheel') and len(x.data.vertices))-.004; print('DROP',E.location.z);
    for x in bpy.data.objects:
        if x.name.startswith('S_5c0007') and x.matrix_world.is_identity: x.hide_render=True
    cam(*s['cam'],f=5)
    t0=time.time(); bpy.context.scene.render.filepath=R+f'shot_{n}_{W}.png'; (layers(BIKE,n,W,R) if os.environ.get('LAYERS') else bpy.ops.render.render(write_still=True)); print('RENDER',n,round(time.time()-t0,1))
