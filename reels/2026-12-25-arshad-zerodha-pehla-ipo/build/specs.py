import json
S='/tmp/claude-0/s/192500004830/scratchpad/'
z=lambda s,m=112: min(m,int(1290/len(s)))
def make(rn,title,secs,hh,hooke,body,turn,q):
    B=[[f'b{i+1}',a,secs[i+1][0] if i+1<len(secs) else 999,lab] for i,(a,lab,*_) in enumerate(secs)]
    H={f'b{i+1}':[(a,k,40,'gr'),(round(a+.1,2),h,z(h),c)] for i,(a,lab,k,h,c) in enumerate(secs)}
    HH={v:[(a,z(a),ca),(b,z(b),cb)] for v,(a,ca,b,cb) in hh.items()}
    R=[round(s[0]-.05,2) for s in secs[1:]][1::2]
    open(f'{S}{rn}/ts/spec.py','w').write(f'TITLE={title!r}\nBEATS={B!r}\nHEADS={H!r}\nHOOKH={HH!r}\nHOOKE={hooke!r}\nBODYE={body!r}\nTURN={turn}\nQ={q}\nRISERS={R!r}\n')
P=lambda n,a,b,h=530,y=930: ['pic',a,b,n,540,y,h]
N=None

make('r64','SME IPO ke naye rules',[(0,'SEBI KE NAYE RULE','22 DECEMBER 2026','SME IPO KE NAYE RULE','y'),(5.22,'PURANI DIKKAT','SME = CHHOTI COMPANIYAN','2 BADI DIKKATEIN','r'),(16.33,'AB KYA BADLEGA','NAYE RULE MEIN','₹1 LAKH, 1 SHARE','g'),
 (21.15,'COMPANY PAR SAKHTI','COMPANIYON KE LIYE','₹3 CR AVERAGE PROFIT','y'),(26.64,'SABSE BADI BAAT','YE RULE HAT RAHA HAI','MARKET MAKER RULE','r'),(39.09,'ABHI LAGU NAHI','NOTIFICATION BAAKI','ABHI LAGU NAHI','w')],
 {'A':('SME IPO KA','w','1 SHARE BIKEGA?','y'),'B':('APPLY AASAN','g','BECHNA MUSHKIL?','r'),'C':('MARKET MAKER','w','WALA RULE GAYA?','y'),'D':('SME IPO SE PEHLE','w','YE RULE SAMJHO','r'),'E':('SME IPO MEIN','w','APPLY KARTE HO?','g'),'F':('₹2 LAKH','r','YA ₹1 LAKH?','g')},
 {'A':[P('cert1',.15,N,560),['burst',1.0,N,'?',850,700,70,'y',64]],'B':[P('swipe',.15,1.6,560),P('nobuyer',1.65,N,560)],'C':[P('maker',.15,N,560)],'D':[P('rules',.15,N,560)],'E':[P('smeipo',.15,N,560)],'F':[P('minvs',.15,N)]},
 [P('sebi',.1,2.5),P('pr',2.6,5.1,560),P('forge',5.35,7.7,560),P('two2',7.8,9.2,560),P('cash2',9.4,12.6,560),P('lots',12.8,14.6,560),P('lotcut',14.65,16.2,560),P('min2',16.45,17.4,560),P('min1',17.45,18.4,560),P('sold',18.55,21.05,570),
  P('rej',21.3,23.0,560),P('op3',23.1,26.5,570),P('screen',26.75,28.2,560),P('mmrem',28.3,30.0),P('mmk',30.2,33.0),P('mm3',33.1,34.7,570),P('nobuyer',34.9,37.2,560),P('desk',37.3,39.0,560),P('lagu',39.25,41.3,570),P('table',41.4,46.0),['follow',46.05,N]],26.64,26.6)
make('r65','Nifty aur Wednesday ka raaz',[(0,'NIFTY KA WEDNESDAY','NIFTY KI KAMAI','SIRF 1 DIN KA KAMAAL','y'),(11.17,'1 LAKH KA HISAAB','NOV 1995 SE OCT 2024','₹1 LAKH KA HISAAB','g'),(22.36,'AISA KYUN?','PURANA SYSTEM','HAFTE KA SETTLEMENT','w'),
 (34.46,'PHIR SYSTEM BADLA','JULY 2001 KE BAAD','JAADU KHATAM','r'),(45.15,'SEEKH KYA HAI?','SEEKH','GUARANTEE NAHI HAI','y')],
 {'A':('NIFTY KI KAMAI','g','KIS DIN HUI?','y'),'B':('HAFTA POORA','w','KAMAI 1 DIN KI?','r'),'C':('NIFTY KA RAAZ','w','WEDNESDAY MEIN','y'),'D':('WEDNESDAY TRADE','w','SE PEHLE DEKHO','r'),'E':('NIFTY MEIN SIP','w','KARTE HO?','g'),'F':('WEDNESDAY','g','YA BAAKI DIN?','r')},
 {'A':[P('phone',.15,N),['burst',1.0,N,'?',850,700,70,'y',64]],'B':[P('onedin',.15,N,500)],'C':[P('wedph',.15,N,560)],'D':[P('cal5',.15,N,560)],'E':[P('notes',.15,N,560)],'F':[P('lines',.15,N,560)]},
 [P('phone',.1,2.0),P('onedin',2.1,3.7,500),P('cal5',3.8,5.25,560),P('y1995',5.45,7.8,560),P('lines',7.9,11.05,570),P('notes',11.3,12.3,560),P('lakh',12.4,14.4),P('lines',14.6,17.9,570),P('lakh',18.1,22.2),
  P('nse',22.5,25.0,560),P('setl',25.1,27.8,540),P('khareedo',28.05,29.3,560),P('paytue',29.35,31.0,570),P('study',31.1,32.4,460),P('before',32.5,34.35,570),P('rozana',34.6,37.1,540),P('after',37.35,42.8,570),['stamp',43.0,45.0,'JAADU KHATAM',540,930,84,'r'],
  P('jan27',45.3,48.4,560),P('after',48.65,50.6,570),['follow',50.7,N]],34.46,34.4)
make('r66','Zerodha ka pehla IPO',[(0,'ZERODHA KA PEHLA IPO','NAYA KAAM','ZERODHA KA PEHLA IPO','y'),(5.88,'KISKA IPO HAI?','21 DECEMBER · DRAFT PAPERS','YE ACKO KA IPO HAI','w'),(17.17,'LEAD MANAGER KAUN?','IPO KE PEECHE','LEAD MANAGER','y'),(21.71,'LICENCE KAB MILA?','APRIL SE SEPTEMBER','LICENCE MIL GAYA','g'),
 (26.36,'KYUN AAYA?','EK WAJAH HO SAKTI HAI','BROKING KAMAI GHATI','r'),(31.98,'IPO MEIN KYA HAI','IPO KE ANDAR','₹1,250 CR NAYE SHARE','w'),(39.41,'COMPANY KE NUMBER','ACKO · FY26','₹226 CR NUKSAAN','r'),(46.31,'NAAM YA NUMBER?','YE SALAH NAHI HAI','NUMBER DEKHO','g')],
 {'A':('ZERODHA KA','w','PEHLA IPO KISKA?','y'),'B':('BROKER ZERODHA','w','AB IPO LAYEGA?','y'),'C':('IPO KE PEECHE','w','KAUN HOTA HAI?','y'),'D':('BADA NAAM DEKHKAR','w','PAISA LAGATE HO?','r'),'E':('TRADING APP','w','USE KARTE HO?','g'),'F':('BADA NAAM','w','YA NUMBER?','g')},
 {'A':[P('ipoq',.15,N,570)],'B':[P('ys',.15,N,560)],'C':[P('hire',.15,N,560)],'D':[P('ms',.15,1.7,560),P('nahi',1.75,N,570)],'E':[P('swipe',.15,N,560)],'F':[P('nvn',.15,N)]},
 [P('ys',.1,2.4,560),P('hire',2.5,5.7,560),P('acko',6.05,8.0,570),P('draft',8.1,11.25,570),P('team',11.5,13.2),P('ms',13.3,14.6,560),P('kotak',14.65,15.6,560),P('lead',15.65,17.0,560),P('print',17.3,19.3,560),P('price',19.4,21.6,560),
  P('april',21.85,24.0,570),P('licence',24.1,26.2,570),P('bade',26.5,29.2,560),P('brk',29.3,31.85),P('newsh',32.1,35.6,560),P('amazon',35.9,37.6,540),P('sell',37.7,39.3,560),P('ackol',39.55,41.0,540),P('num',41.1,44.0),P('loss',44.1,46.2,560),
  P('nahi',46.45,48.1,570),P('nvn',48.2,53.0),['follow',53.1,N]],26.36,26.3)
