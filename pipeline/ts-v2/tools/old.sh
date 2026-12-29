#!/bin/bash
# old.sh N : build reel N in the older plain theme (M A B C) + stills previews. No glow tools here.
cd /home/user/traders_station; export NODE_PATH=/opt/node22/lib/node_modules; N=$1
python3 build8x.py $N > /dev/null || exit 1
for d in reel$N reel${N}2 reel${N}3; do cp reel110/web/{core.js,kitA.js} $d/web/ 2>/dev/null; python3 -I - $d <<'P'
import os,json,sys
I=sys.argv[1]+'/web/img'; json.dump(sorted((f[:-4] if f.endswith('.jpg') else f) for f in os.listdir(I) if f.endswith(('.png','.jpg')) and not f.startswith(('v_','q_'))),open(I+'/list.json','w'))
P
done
VERS=MA python3 tools/listreel.py $N tl; VERS=B python3 tools/listreel.py ${N}2 tl; VERS=C python3 tools/listreel.py ${N}3 tl
