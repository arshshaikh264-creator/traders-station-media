#!/bin/bash
# chk8x.sh N V : copy one version into the repo layout, then check sound, black frames, sheet and rules
N=$1; V=$2; v=${V,,}; case $N in 83) G=ayushman-70-plus-free-cover;; 84) G=mercury-to-gold-claim;; 85) G=sona-1-lakh-ke-neeche;; 86) G=hallmark-asli-ya-nakli;; 87) G=trading-seekho-10-steps;; 88) G=chhote-traders-community-join;; 89) G=whatsapp-sim-binding-rule;; 90) G=jane-street-expiry-kahani;; 91) G=gold-kharidne-ke-4-tarike;; 92) G=cheque-kaise-bharein;; 93) G=70-off-naye-shopping-niyam;; 94) G=fraud-paisa-wapas-rbi-niyam;; 95) G=sarkari-app-store-farzi-apk;; 96) G=traders-community-photo-story;; 97) G=jio-payments-bank-17-minute;; 98) G=oswal-cables-ipo-kamaai-karz;; 99) G=ipo-2026-report-card;; 100) G=asset-allocation-4-bucket;; esac; T=/home/user/traders_station; S=/tmp/claude-0/s/218940710459/scratchpad; [ $N -ge 89 ] && DT=2026-12-27 || DT=2026-12-26; [ $N -ge 97 ] && DT=2026-12-28; R=reels/$DT-$G-$v; D=/home/user/tsm/$R; f=$D/reel.mp4; O=$S/chk_$N$V.txt
mkdir -p $D; cp $T/final$N/${N}_$V.mp4 $f; cp $T/final$N/caption_$V.txt $D/caption.txt; cp $T/final$N/post_captions.md $D/notes.md; cp $T/covers3d/out/${N}_$V.jpg $D/cover.jpg; [ $V = M ] && cp $D/cover.jpg $D/cover_main.jpg
ffmpeg -y -v error -i $D/cover.jpg -vf 'crop=1080:1440:0:228,scale=-2:1350,pad=1080:1350:(ow-iw)/2:0:0x030807' -q:v 3 $D/cover_4x5.jpg
( ffmpeg -nostats -i $f -vn -af ebur128=peak=true -f null - 2>&1 | grep -E ' I:|Peak:' | tail -2 | tr -s ' \n' ' ' > $O.a ) &
( ffmpeg -nostats -i $f -vf scale=270:-1,blackdetect=d=0.2:pix_th=0.03 -an -f null - 2>&1 | grep -c black_start > $O.b ) &
( ffmpeg -v error -y -ss 0.4 -i $f -vf "fps=${3:-0.5},scale=230:-1,tile=${4:-10x4}" -frames:v 1 $S/sheet_$N$V.jpg ) &
( cd /home/user/tsm && python3 pipeline/agents/reviewer.py $R | head -4 > $O.c ) & wait
echo "$N$V $(ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate -select_streams v -of csv=p=0 $f | tr '\n' ' ') $(cat $O.a) black:$(cat $O.b)"; cat $O.c
