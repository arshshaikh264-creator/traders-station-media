# quote reel: the card held still, with a calm track that fits the quote. Each track once; logged in the music ledger
import subprocess,json,re
M='/home/user/arshad/music/';T={'arshad_1':'Nostalgic Piano','arshad_2':'Piano Magic Motive','arshad_3':'Motions','traders_1':'Hidden Truth','traders_2':'After the End','traders_3':'Isolation Waltz'}
L=json.loads(re.search(r'const L=(\[.*?\]\]);',open('qr.cjs').read(),re.S).group(1));c={'a':0,'t':0}
led=json.load(open(M+'music_ledger.json'))
for p,q,b,w in L:
    c[p]+=1;k=('arshad' if p=='a' else 'traders')+f'_{c[p]}';n=f'{k.split("_")[0]}_quote_reel_{c[p]}'
    d=max(9,min(15,round(len((q+b+w).split())/3.6+2)));f=M+'src/'+T[k]+'.mp3'
    e=lambda t:float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-nostdin','-hide_banner','-t',str(d),'-i',t,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
    g=-14.5-e(f)
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-loop','1','-framerate','30','-i',n+'.png','-t',str(d),'-i',f,'-filter_complex',f'[1:a]volume={g}dB,alimiter=limit=0.84:level=0,afade=t=in:d=0.08,afade=t=out:st={d-.8}:d=0.8,aresample=48000[a]','-map','0:v','-map','[a]','-t',str(d),'-c:v','libx264','-preset','medium','-crf','14','-tune','stillimage','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ac','2','-movflags','+faststart',n+'.mp4'],check=True)
    print(n,d,'s',T[k],e(n+'.mp4'),'LUFS')
    led=[x for x in led if x['reel']!='quote '+k]+[dict(reel='quote '+k,version='M',type='emotional',track=T[k])]
json.dump(led,open(M+'music_ledger.json','w'),indent=1)
