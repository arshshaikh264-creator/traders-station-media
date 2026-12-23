# street without the bike (plate) + bike cut-out (mask), so the street can move behind the rider
import bpy,time
def layers(bike,n,W,R):
    S=bpy.context.scene; keep=[o for o in bike if not o.hide_render]; t=time.time()
    for o in keep: o.hide_render=True
    S.render.filepath=R+f'plate_{n}_{W}.png'; bpy.ops.render.render(write_still=True)
    for o in keep: o.hide_render=False
    oth=[o for o in bpy.data.objects if o not in bike and o.type in('MESH','CURVE','FONT','EMPTY')]
    for o in oth: o.is_holdout=True
    sp,dn,fm=S.cycles.samples,S.cycles.use_denoising,S.render.image_settings.color_mode
    S.render.film_transparent=True; S.cycles.samples=16; S.cycles.use_denoising=False; S.render.image_settings.color_mode='RGBA'; S.render.filepath=R+f'mask_{n}_{W}.png'; bpy.ops.render.render(write_still=True)
    S.render.film_transparent=False; S.cycles.samples=sp; S.cycles.use_denoising=dn; S.render.image_settings.color_mode=fm
    for o in oth: o.is_holdout=False
    print('LAYERS',n,round(time.time()-t,1),flush=True)
