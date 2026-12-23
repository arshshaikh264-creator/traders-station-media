O=$1
ffmpeg -y -v error -i out/test_silent.mp4 -i audio/mix_full.wav -t 11.6 -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=11.35:d=0.25" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $O
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration -of csv=p=0 $O; ls -la $O | awk '{print $5}'
ffmpeg -y -v error -i $O -vf "select='not(mod(n,58))',scale=216:384,tile=12x1" -frames:v 1 out/t_all.jpg &
ffmpeg -y -v error -ss 3.6 -i $O -vf "select='not(mod(n,6))',scale=216:384,tile=12x1" -frames:v 1 out/t_m1.jpg &
ffmpeg -y -v error -ss 6.5 -i $O -vf "select='not(mod(n,6))',scale=216:384,tile=12x1" -frames:v 1 out/t_m2.jpg & 
ffmpeg -v info -i $O -vf "scale=270:480,freezedetect=n=0.0003:d=0.05,blackdetect=d=0.02" -an -f null - 2>&1 | grep -c "freeze_start\|black_start" & wait
ffmpeg -y -v error -i out/t_all.jpg -i out/t_m1.jpg -i out/t_m2.jpg -filter_complex vstack=3 out/t_sheet.jpg
