src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/specs.py').read(); exec(src[:src.index("make('r64'")])
CC=dict(bik=58,skt=72,mon=40,ajx=69,vst=72,shv=75,ask=30,sub=60,adi=78,hle=69,fac=12)
def Q(n,a,b): return ['vid',a,b,n,CC[n],30,540,930,594]
T=[0,5.58,10.31,14.99,19.35,25.10,30.80,36.12,41.99,48.01,53.48]
NM=[('AJAX','AJAX ENGINEERING','75% SHARE','g'),('NRB','NRB BEARINGS','60% SHARE','g'),('KDDL','KDDL','90%+ SHARE','y'),('VST','VST TILLERS','70%+ SHARE','g'),('SHIVALIK','SHIVALIK BIMETAL','80% SHARE','g'),('ASK','ASK AUTOMOTIVE','50% SHARE','y'),('SUBROS','SUBROS','41% SHARE','y'),('ADITYA','ADITYA VISION','50%+ SHARE','g'),('VINATI','VINATI ORGANICS','65% SHARE','g'),('HLE','HLE GLASCOAT','50%+ SHARE','y')]
f=lambda t: max(0,round(t-.05,2))
SEC=[(f(T[i]),a,b,c,d) for i,(a,b,c,d) in enumerate(NM)]+[(53.43,'DHYAAN RAKHO','YE ANDAAZE HAIN','PRICE KI GUARANTEE?','r'),(61.19,'YE BHI DEKHO','SIRF SHARE NAHI','PROFIT, KARZ DEKHO','w'),(66.19,'SAVE KARO','LIST SAVE KARO','SAVE AUR FOLLOW','g')]
HH={'A':('MARKET KI RAJA','y','CHHOTI COMPANIES?','w'),'B':('COMPANY CHHOTI','w','MARKET SHARE BADA','g'),'C':('10 KAM SUNE NAAM','w','PAR BAHUT AAGE','y'),'D':('MONOPOLY SUNTE HI','w','SHARE KHARIDTE HO?','r'),'E':('SMALLCAP PADHTE HO?','w','YE 10 NOTE KARO','g'),'F':('BADA NAAM','r','YA MARKET SHARE?','g')}
HK={'A':[Q('bik',.05,2.0),Q('skt',2.05,N)],'B':[Q('skt',.05,2.3),P('tease',2.35,N,560)],'C':[P('tease',.05,2.4,560),Q('mon',2.45,N)],'D':[P('mono',.05,2.6,560),Q('mon',2.65,N)],'E':[Q('bik',.05,1.95),P('tease',2.0,N,560)],'F':[P('vs',.05,2.0,560),Q('bik',2.05,N)]}
clip={0:'ajx',3:'vst',4:'shv',5:'ask',6:'sub',7:'adi',9:'hle'}
BODY=[]
for i in range(10):
    a,b=round(T[i]+(.1 if i else .1),2),round(T[i+1]-.12,2)
    if i in clip:
        m=round(a+(b-a)*.52,2); BODY+=[P(f'c{i+1}',a,m,560),Q(clip[i],round(m+.05,2),b)]
    else: BODY+=[P(f'c{i+1}',a,b,560)]
BODY+=[P('andaz',53.58,56.95,560),P('price',57.0,61.1,560),P('dekho',61.34,63.95,560),P('norec',64.0,66.1,560),P('save',66.34,67.35,560),P('ten',67.4,68.85,560),['follow',68.9,N]]
make('r72','10 smallcaps, bada market share',SEC,HH,HK,BODY,53.48,53.3)
MUSIC=dict(M='story',A='educational',B='educational',C='story',D='story',E='educational',F='story')
open('/tmp/claude-0/s/192500004830/scratchpad/r72/ts/spec.py','a').write(f'MUSIC={MUSIC!r}\n')
