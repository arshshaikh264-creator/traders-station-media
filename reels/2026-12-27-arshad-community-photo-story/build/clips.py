import subprocess,json,os,glob
# key:(file,start,seconds,crop centre x 0-1)
C=dict(street=('12699538',1,4,.5),fr2=('13929702',1,5,.5),fr3=('8266262',.3,5,.5),lamp=('7062989',4,6,.5),lap=('5716235',2,5,.5),hands=('6339869',.6,4,.47),five=('7792020',1.2,5,.6),sun=('u8692158',2.5,5,.62),worry=('u7578608',5,5,.47),worry2=('u7578608',16,5,.47),red=('u7579577',2,5,.42),alone=('u8860242',3,5,.32),solo=('5495896',1,5,.5))
os.makedirs('web/wf',exist_ok=True); n=0; O={}
P=[]
for k,(f,s,d,cx) in C.items():
    N=int(d*30); O[k]=[n,N]
    P.append(subprocess.Popen(['ffmpeg','-v','error','-y','-ss',str(s),'-i',f'vid/{f}.mp4','-vf',f"fps=30,crop='min(iw,ih*9/16)':'min(ih,iw*16/9)':'(iw-ow)*{cx}':'(ih-oh)/2',scale=1080:1920:flags=lanczos,unsharp=5:5:.5",'-frames:v',str(N),'-q:v','3','-start_number',str(n),'web/wf/%04d.jpg'])); n+=N
    if len(P)==3: [p.wait() for p in P]; P=[]
[p.wait() for p in P]; json.dump(O,open('web/clips.json','w')); print(O,len(glob.glob('web/wf/*')))
