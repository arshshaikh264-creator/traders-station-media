# go.sh <rNN> <typM> <typA> <typB> <typC>: next music tracks, two renders at a time, mix
cd /home/user/arshad; r=$1; shift; export NODE_PATH=$(npm root -g)
[ -s $r/tracks.txt ] || python3 - $r "$@" > $r/tracks.txt <<'P'
import sys,os; sys.path.insert(0,'/home/user/arshad/music'); from pick import pick
for v,t in zip('MABC',sys.argv[2:]): print(v+'|'+os.path.basename(pick(sys.argv[1],v,t))[:-4])
P
cat $r/tracks.txt; tr '\n' '\0' < $r/tracks.txt | xargs -0 -P2 -I{} bash lib/story/ren.sh $PWD/$r "{}"; echo "ALLREN $r"
