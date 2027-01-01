S=/tmp/claude-0/s/218940710459/scratchpad; cd /home/user/traders_station; f(){ ls $S/sep*/${1}_\(Instr*.wav | head -1; }
r(){ python3 tools/refmusicv.py "$(f $1)" $2 $4 $5 $3 >/dev/null; if [ "$6" = w ]; then cp $2/audio/music_$3.wav $2/audio/music_$30.wav; mv $2/audio/music_$3.wav $2/audio/mw.wav; ffmpeg -nostdin -v error -y -i $2/audio/mw.wav -af "acompressor=threshold=-42dB:ratio=5:attack=8:release=250:makeup=8dB,alimiter=limit=0.4:level=false" -ar 48000 $2/audio/music_$3.wav; fi; python3 tools/mutec.py $2 $3 2>&1 | tail -1; echo $2 $3 $(ffprobe -v error -show_entries format=duration -of csv=p=0 $2/audio/music_$3.wav); }
r gann reel123 M 0.2 90; r Dhh4w4SAyP8 reel123 A 0.2 72; r DhmX6yChy15 reel1232 B 0.2 64
r mule reel124 M 0.2 76; r DhjyoKKSogR reel124 A 0.2 58; r DhmfidbpqCD reel1242 B 0.2 64 w
r demat reel125 M 0.2 100 w; r Dhh4g6PKIdP reel125 A 0.2 60; r Dhh6R5BvCvC reel1252 B 0.2 60
