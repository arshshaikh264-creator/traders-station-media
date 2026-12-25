import subprocess,sys
V='source.mp4'
Z=dict(zip('ABCDEFGHIJ',[.98,.975,.97,.965,.96,.955,.95,.945,.94,.935]))
v=sys.argv[1]; z=Z[v]; w=round(1080*z/4)*4; h=round(1920*z/4)*4; x=(1080-w)//2; y=1920-h
vf=f"scale={w}:{h}:flags=lanczos,format=yuv444p,pad=1080:1920:{x}:{y},fillborders={x}:{x}:0:0:mode=reflect,fillborders=0:0:{y}:0:mode=smear,format=yuv420p"
subprocess.run(['ffmpeg','-v','error','-y','-i',V,'-vf',vf,'-c:a','copy','-c:v','libx264','-preset','fast','-crf','17','-threads','2','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',f'video/top5_swing_{v}.mp4'],check=True)
