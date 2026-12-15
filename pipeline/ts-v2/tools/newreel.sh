#!/bin/bash
# tools/newreel.sh N : new reel dir cloned from reel16's pipeline (no audio/out/stills)
N=$1; D=reel$N; S=reel16; cd /home/user/traders_station; [ -d $D ] && { echo exists; exit 1; }
mkdir -p $D/audio $D/out $D/stills $D/web
cp $S/{build_tl.py,cut.py,mix.sh,mkgeo.mjs,render.cjs,sheet.py,stills.sh} $D/
cp $S/web/{core.js,base.js,kitA.js,kitB.js,kitC.js,kitD.js,index.html,logo.png} $D/web/; cp -r $S/web/fonts $D/web/; mkdir -p $D/web/img; echo "[]" > $D/web/img/list.json
ln -s ../reel13/node_modules $D/node_modules
sed -i "s#reel16#$D#g" $D/mix.sh $D/build_tl.py $D/stills.sh $D/sheet.py
sed -i "s#4780#$((4780+100*(N-16)))#" $D/render.cjs
sed -i "s#geo16#geo$N#g" $D/web/index.html $D/mkgeo.mjs
echo made $D
