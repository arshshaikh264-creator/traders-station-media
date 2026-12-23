K=/root/.claude/plugins/synced/0b2b0ab0-50ff-4cd4-baed-07b7e11be690_87bc43bb-7385-402e-87f2-7622bce60dc1/cinematic-film/skills/cinematic-film; cd /tmp/claude-0/s/192500004830/scratchpad/film; mkdir -p out/probe; rm -f out/probe/*.png
python3 $K/scripts/render.py --project . --size 1080x1920 --probe 0.3,6.0,11.3,14.2 2>&1 | tail -2 &
python3 $K/scripts/render.py --project . --size 1080x1920 --probe 32.0,46.2,56,70.5,74.6,78.0 2>&1 | tail -2 & wait
ls out/probe | tr '\n' ' '
python3 - <<'P'
from PIL import Image;import glob,re
f=sorted(glob.glob('out/probe/*.png'),key=lambda p:float(re.findall(r'\d+\.?\d*',p.split('/')[-1])[0].rstrip('.')))
o=Image.new('RGB',(5*400,2*711))
for i,p in enumerate(f): o.paste(Image.open(p).convert('RGB').resize((396,704)),(i%5*400,i//5*711))
o.save('out/sheet_hd.jpg',quality=92); print(len(f))
P
