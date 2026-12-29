# prep.sh <rNN>: heard.json -> words (voice left as generated, no speed changes: user, 29 Dec 2026), timeline, sound cues, preview sheets
cd /home/user/arshad; export NODE_PATH=$(npm root -g); r=$1
(cd $r && python3 align.py) && python3 lib/tl2.py $PWD/$r && node lib/story/sfx.cjs $PWD/$r M A B C && printf 'M\nB\nC\nA\n' | xargs -P2 -I{} bash lib/story/prev.sh $PWD/$r {} 2>&1 | tail -5
