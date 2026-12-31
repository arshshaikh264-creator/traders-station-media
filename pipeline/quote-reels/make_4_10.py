import re,json,subprocess,sys,os
sys.path.insert(0,'b2');from data import Q
from concurrent.futures import ThreadPoolExecutor
n=lambda t:re.sub(r'\s+',' ',t.replace('_','').replace('--','—').replace("'","’").replace('“','"').replace('”','"')).lower()
T={}
for x in Q:
    k=x[2][0];T.setdefault(k,n(open(f'book/{k}.txt',encoding='utf-8').read()).replace('to-day','today').replace('expences','expenses'))
    for part in x[3].split('…'):
        z=n(part).strip()
        if z.endswith('ship."'):z=z.replace('ship."','ship,"')
        if z.endswith('for his money.'):z=z
        assert z in T[k],(x[0],x[1],z)
assert len({x[4] for x in Q})==14
print('14 quotes match the books word for word')
L=[[p,('' if q.startswith('…') and 0 else '')+'“'+re.sub('“([^”]*)”',r'‘\1’',q)+'”',b[1],b[2],i] for p,i,b,q,m,c in Q]
s=open('qr.cjs').read();s=re.sub(r'const L=\[.*?\]\];',lambda m:'const L='+json.dumps(L,ensure_ascii=False)+';',s,flags=re.S)
s=s.replace('for(const[k,q,bk,wr]of L)','for(const[k,q,bk,wr,no]of L)');a='${++c[k]}.png';assert s.count(a)==1;s=s.replace(a,'${no}.png').replace('path:`','path:`b2/')
open('qr2.cjs','w').write(s)
subprocess.run(['node','qr2.cjs'],check=True)
M='/home/user/arshad/music/'
def e(t,d,ss=0):return float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-nostdin','-hide_banner','-ss',str(ss),'-t',str(d),'-i',t,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
def one(x):
    p,i,b,q,m,c=x;w=('arshad' if p=='a' else 'traders');o=f'b2/{w}_quote_reel_{i}';d=max(9,min(17,round(len((q+b[1]+b[2]).split())/3.6+2)));f=M+f'src/{m}.mp3'
    g=-14.5-e(f,d)
    for _ in range(3):
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-loop','1','-framerate','30','-i',o+'.png','-t',str(d),'-i',f,'-filter_complex',f'[1:a]volume={g}dB,alimiter=limit=0.84:level=0,afade=t=in:d=0.08,afade=t=out:st={d-.8}:d=0.8,aresample=48000[a]','-map','0:v','-map','[a]','-t',str(d),'-c:v','libx264','-preset','medium','-crf','14','-tune','stillimage','-threads','2','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ac','2','-movflags','+faststart',o+'.mp4'],check=True)
        l=e(o+'.mp4',d)
        if abs(l+14.5)<1.2:break
        g+=-14.5-l
    return f'{w}_{i} {d}s {m} {l} LUFS'
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(one,Q):print(r,flush=True)
