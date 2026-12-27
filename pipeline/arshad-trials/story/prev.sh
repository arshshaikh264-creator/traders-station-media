# prev.sh <reelDir> <V> [n from] [n to]: one still near the end of every scene -> prev_<V>.jpg (640 px high tiles)
cd $1; export NODE_PATH=$(npm root -g); T=$(python3 - $2 ${3:-0} ${4:-99} <<'P'
import json,sys
V,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);c=json.load(open(f'audio/cues_{V}.json'))['cuts'];D=json.load(open(f'web/tl_{V}.json'))['duration'];e=c[1:]+[D-.4]
print(*[round(s+(n-s)*.86,1) for s,n in list(zip(c,e))[a:b]])
P
); mkdir -p st$2; rm -f st$2/$2_*.jpg; R=$1 V=$2 O=$1/st$2 node ../lib/render.cjs stills $T | grep -v done; montage st$2/$2_*.jpg -tile ${TX:-9x} -geometry 270x480+3+3 prev_$2.jpg
