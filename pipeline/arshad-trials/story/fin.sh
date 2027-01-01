# fin.sh <reelDir> <slug without arshad-> <date> <V>...: check a mixed version and copy it to the repo folder
R=$1; G=$2; P=/home/user/tsm/reels/$3-arshad-$G; N=arshad_${G//-/_}; shift 3; cd $R; mkdir -p $P/{video,covers,captions,build}
for v in "$@"; do F=out/final_$v.mp4; [ -f $F ] || { echo "$v missing"; continue; }
# a cut-off export must never be copied: the video has to be as long as its sound mix
D1=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F); D2=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/mix_$v.wav)
python3 -c "import sys; sys.exit(abs($D1-$D2)>0.3 or $D1<20)" || { echo "$v CUT OFF: video $D1 s, sound $D2 s"; continue; }
( ffmpeg -hide_banner -nostats -i $F -vn -af ebur128=peak=true -f null - 2>&1 | grep -E '  I:|Peak:' | tail -2 | tr -s ' \n' ' ' > out/$v.snd ) &
( ffmpeg -hide_banner -nostats -i $F -an -vf scale=180:-1,blackdetect=d=0.05:pix_th=0.02 -f null - 2>&1 | grep -c black_start > out/$v.blk ) &
( ffmpeg -v error -y -i $F -vf 'fps=0.45,scale=220:-1,tile=13x2' -frames:v 1 fin_$v.jpg ) &
( cp $F $P/video/${N}_$v.mp4; KW_MAXRATE=10M python3 /home/user/tsm/pipeline/trial-reels/keyword_text.py arshad-$G $F $P/video/${N}_${v}_kw.mp4 > out/$v.kw 2>&1 ) & wait
mkdir -p $P/{video,covers,captions}; cp captions/$v.txt $P/captions/; cp covers/$v.jpg $P/covers/
# cover on the first 3 frames: vidIQ has no cover field, Instagram shows frame 1 on the grid
bash /home/user/arshad/lib/story/cover_first.sh $P/video/${N}_${v}_kw.mp4 covers/$v.jpg out/cv_$v.mp4 && mv out/cv_$v.mp4 $P/video/${N}_${v}_kw.mp4 || echo "COVER NOT ADDED $v"
echo "$v $(cat out/$v.snd) black:$(cat out/$v.blk) $(ffprobe -v error -show_entries stream=width,height,r_frame_rate -show_entries format=duration -of csv=p=0 $F | tr '\n' ' ') $(du -m $P/video/${N}_${v}_kw.mp4 | cut -f1)MB $(tail -c 120 out/$v.kw)"; done
