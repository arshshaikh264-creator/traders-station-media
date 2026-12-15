#!/bin/bash
# copy a reel's source (scenes, timelines builder, sound design, captions, voice mp3s) into the repo
r=$1; S=/home/user/traders_station/reel$r; D=/home/user/traders-station-media/pipeline/ts-v2/reels/ts-reel$r
mkdir -p $D/web $D/audio
cp $S/web/*.js $S/web/index.html $D/web/ 2>/dev/null
for g in $S/web/*.json; do case $(basename $g) in tl_*) ;; *) cp $g $D/web/;; esac; done
cp $S/build_tl.py $S/post_captions.md $D/ 2>/dev/null
cp $S/audio/synth*.py $S/audio/cuts.json $D/audio/ 2>/dev/null
for v in A B C; do [ -f $S/audio/voice$v.wav ] && ffmpeg -v error -y -i $S/audio/voice$v.wav -ac 1 -b:a 64k $D/audio/voice$v.mp3; done
echo "ts-reel$r $(du -sh $D | cut -f1)"
