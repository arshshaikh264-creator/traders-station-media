import sys,os,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bpy,lib,shots
from lib import *
def go(name,frames,out,W=720,sp=14,blur=True,thr=4):
    u=dict((s[0],s[1]) for s in shots.SH)[name]();S=bpy.context.scene;r=S.render;r.engine='CYCLES';cy=S.cycles
    cy.samples=sp;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.05;cy.adaptive_min_samples=6;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL'
    try: cy.denoising_prefilter='FAST';cy.denoising_quality='BALANCED'
    except Exception as e: print(e)
    cy.max_bounces=5;cy.diffuse_bounces=2;cy.glossy_bounces=3;cy.transmission_bounces=5;cy.transparent_max_bounces=6;cy.caustics_reflective=cy.caustics_refractive=False;cy.sample_clamp_indirect=4;cy.sample_clamp_direct=20;cy.blur_glossy=.5
    r.resolution_x=W;r.resolution_y=W*16//9;r.use_persistent_data=True;r.threads_mode='FIXED';r.threads=thr;r.image_settings.file_format='JPEG';r.image_settings.quality=97
    S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
    todo=[f for f in frames if not os.path.exists(f'{out}/{f:05d}.jpg')]
    if not todo: return
    if blur and len(todo)>1:
        for f in range(min(todo)-1,max(todo)+2):
            u(f/FPS);[ (o.keyframe_insert('location',frame=f),o.keyframe_insert('rotation_euler',frame=f),o.keyframe_insert('scale',frame=f)) for o in lib.TR]
        r.use_motion_blur=True;r.motion_blur_shutter=.45
    for f in todo:
        a=time.time();S.frame_set(f);u(f/FPS);r.filepath=f'{out}/{f:05d}.jpg';bpy.ops.render.render(write_still=True);print('T',name,f,round(time.time()-a,1),flush=True)
if __name__=='__main__':
    n,a,b,st,out,W,sp,thr=sys.argv[1:9];os.makedirs(out,exist_ok=True)
    if ':' in n or ',' in n or n=='all': # stills: name@time list
        pass
    go(n,range(int(a),int(b),int(st)),out,int(W),int(sp),True,int(thr))
