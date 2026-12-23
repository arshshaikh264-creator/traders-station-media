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
make('r61','4 IPO, 4 number: 24 December',[(0,'4 IPO','24 DECEMBER KO BAND','4 IPO, 4 NUMBER','y'),(4.52,'SAGAR DEFENCE','IPO 1 · SAGAR DEFENCE','PRICE 246 GUNA','r'),(18.59,'KRISHNA BUILDSPACE','IPO 2 · KRISHNA BUILDSPACE','CASH NEGATIVE','r'),
 (26.56,'MAHARAJA POLYFAB','IPO 3 · MAHARAJA POLYFAB','MINIMUM ₹2.68 LAKH','y'),(33.40,'SUPREET CHEMICALS','IPO 4 · SUPREET CHEMICALS','GROWTH SLOW HUI','w'),(40.91,'4 CHEEZEIN DEKHO','APPLY SE PEHLE','4 CHEEZEIN DEKHO','g'),(47.73,'APNA RESEARCH','YE SALAH NAHI HAI','RHP PADHO','y')],
 {'A':('4 IPO BAND','w','KYA DEKHEIN?','y'),'B':('PROFIT ~3 GUNA','g','PRICE 246 GUNA?','r'),'C':('LOG YE NUMBER','w','DEKHTE HI NAHI','y'),'D':('APPLY SE PEHLE','w','4 NUMBER DEKHO','r'),'E':('CHHOTE AMOUNT SE','w','APPLY KARTE HO?','g'),'F':('PROFIT','g','YA CASH FLOW?','r')},
 {'A':[P('cal4',.15,N),['burst',1.0,N,'?',830,690,70,'y',64]],'B':[['num',.2,2.2,'~3x',540,1000,300,'g'],['num',2.6,N,'246x',540,1000,300,'r']],'C':[P('qib',.15,N,500)],'D':[P('four',.15,N)],'E':[P('minapp',.15,N,560)],'F':[P('spat',.15,1.5),P('ocf',1.55,N)]},
 [P('cal4',.1,4.4,560),P('boat',4.65,6.95),P('pat1',7.05,10.15),P('pe',10.35,13.85,160,770),['num',12.3,13.85,'246x',540,1100,230,'r'],P('qib',14.0,18.5,500),P('krishna',18.75,20.6),P('kpat',20.7,23.05),P('ocf',23.25,26.45),
  P('bags',26.75,30.25),P('minapp',30.4,33.3,560),P('supreet',33.55,35.4),P('spat',35.5,37.7,550),P('grow',37.85,40.8),P('four',41.0,47.6),['icon',47.9,52.35,'doc',540,880,240,'y'],['stamp',49.1,52.35,'APNA RESEARCH KARO',540,1160,54,'g'],['follow',52.5,N]],33.4,33.35)
make('r62','2027 ki market chhuttiyan',[(0,'2027 CALENDAR','SHARE BAZAAR 2027','SIRF 10 WEEKDAY BAND','y'),(7.38,'WEEKEND PAR TYOHAAR','ITNA KAM KYUN?','TYOHAAR WEEKEND PAR','w'),(11.81,'MARCH','3 LEAVE = 9 DIN','MARCH KA BREAK','g'),(19.85,'APRIL','1 LEAVE = 6 DIN','APRIL KA BREAK','g'),
 (25.78,'SABSE LAMBA GAP','16 JUNE KE BAAD','134 DIN KA GAP','r'),(36.36,'TRADERS KE LIYE','TRADERS DHYAAN DEIN','EXPIRY PEHLE','y'),(41.01,'SAVE KARO','DATES BADAL SAKTI HAIN','NSE PAR CHECK','y')],
 {'A':('2027 MEIN BAZAAR','w','KITNE DIN BAND?','y'),'B':('ITNE TYOHAAR','w','SIRF 10 DIN BAND?','r'),'C':('3 DIN KI LEAVE','w','9 DIN KA BREAK','g'),'D':('TRIP BOOK KARNE','w','SE PEHLE DEKHO','r'),'E':('TRADING KARTE HO?','w','YE SAVE KARO','g'),'F':('MARCH','g','YA APRIL?','y')},
 {'A':[P('page27',.15,N),['burst',1.0,N,'?',850,700,70,'y',64]],'B':[P('weekend',.15,N,560)],'C':[P('m9',.15,1.7,560),P('trip',1.75,N,560)],'D':[P('trip',.15,N,560)],'E':[P('year',.15,N,560)],'F':[P('m9',.15,1.0,560),P('a6',1.05,N,560)]},
 [P('page27',.1,2.15),P('ten',2.25,4.55,560),P('clip',4.7,7.25,560),P('flag',7.5,8.6,560),P('gandhi',8.65,9.4,560),P('xmas',9.45,10.35,560),P('weekend',10.4,11.7,560),P('mar3',11.95,13.3),P('eid',13.35,14.3),P('holi',14.35,15.2,560),P('goodfri',15.25,16.55,560),
  P('m9',16.75,18.4,560),P('trip',18.45,19.75,560),P('apr3',19.95,22.75),P('only16',22.95,24.4,560),P('a6',24.45,25.65,560),P('june',25.95,27.95),['num',28.1,31.15,'134 DIN',540,960,180,'r'],['lab',29.6,31.15,'KOI WEEKDAY CHHUTTI NAHI',540,1070,50,'w'],
  P('diwali',31.4,34.4,560),P('muhurat',34.5,36.25,560),P('expiry',36.5,40.9),P('clip',41.1,42.85,560),P('bse',42.95,44.6,560),P('year',44.7,46.65,560),['follow',46.75,N]],25.78,25.7)
make('r63','Bankon mein cash ki kami',[(0,'CASH KI KAMI','21 DECEMBER 2026','₹3.4 LAKH CR KAM','r'),(9.51,'GHABRAO MAT','YE BANKON KA ROZ KA CASH HAI','GHABRAO MAT','g'),(16.93,'CASH GAYA KAHAN?','DECEMBER MEIN','TAX MEIN GAYA','y'),(24.50,'LOAN VS DEPOSIT','EK SAAL MEIN','LOAN TEZ, DEPOSIT SLOW','w'),
 (30.32,'RBI KYA KAR RAHA','AUCTION SE MADAD','RBI DE RAHA CASH','y'),(36.73,'AAP PAR ASAR','LOAN AUR FD','AAP PAR ASAR','r'),(42.11,'AB KYA KAREIN?','AB KYA KAREIN?','RATE CHECK KARO','g')],
 {'A':('BANK MEIN CASH KAM','w','AAPKA PAISA?','y'),'B':('LOAN KHOOB','g','PAR CASH KAM?','r'),'C':('BANKON KA CASH','w','GAYA KAHAN?','y'),'D':('GHABRANE SE PEHLE','w','YE SAMAJH LO','g'),'E':('FD HAI','g','YA LOAN HAI?','r'),'F':('FD YA LOAN?','w','KIS PAR ASAR?','y')},
 {'A':[P('atm',.15,N),['burst',1.0,N,'?',850,700,70,'y',64]],'B':[P('shops',.15,N,560)],'C':[P('box',.15,N)],'D':[P('btclip',.15,N,570)],'E':[P('fdclip',.15,.95,540),P('flats',1.0,N,560)],'F':[P('aap',.15,N)]},
 [P('atm',.1,2.2),P('flow',2.3,5.0,500,900),['tag',2.9,5.0,'₹3.4 LAKH CRORE',540,1200],P('bloom',5.15,6.3),P('btclip',6.4,9.4,570),P('hands',9.65,12.1),P('daily',12.25,14.3,560),P('few',14.4,16.8,560),P('note',17.05,18.9),P('tax',19.05,20.55,560),P('gst',20.6,21.6,560),P('box',21.7,24.35),
  P('arrows',24.65,30.2,570),P('truck',30.45,33.3),P('board6',33.5,36.6,560),P('flats',36.85,38.9,560),P('fdclip',39.0,41.95,540),P('aap',42.3,47.45),['follow',47.55,N]],24.5,24.45)
