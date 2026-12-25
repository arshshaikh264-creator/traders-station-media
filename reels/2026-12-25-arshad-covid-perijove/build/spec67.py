src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/specs.py').read(); exec(src[:src.index("make('r64'")])
SEC=[(0,'NAYA VARIANT','NEWS MEIN HAI','COVID KA NAYA VARIANT','y'),(6.38,'WHO NE KYA KAHA','19 NOVEMBER 2026','SABSE NICHLA ALERT','g'),(20.69,'INDIA MEIN','11 DECEMBER TAK','CONFIRMED CASE NAHI','g'),(25.62,'2020 MEIN MARKET','JAN SE MARCH 2020','NIFTY 38% GIRA','r'),(33.38,'2020 KI WAPSI','NOVEMBER 2020','NAYA RECORD BANA','g'),(41.25,'IS BAAR KYA?','IS BAAR','KOI NAHI JAANTA','y'),(46.65,'SAAZISH WALE DAAVE','CLAIM','CONFIRM NAHI HUA','r'),(51.21,'DARR NAHI, DATA','SEEKH','DARR NAHI, DATA','g')]
HH={'A':('COVID WAPAS?','w','MARKET GIREGA?','r'),'B':('2020 MEIN CRASH','r','PHIR RECORD?','g'),'C':('VIRAL REELS YE','w','NAHI BATA RAHI','y'),'D':('SHARE BECHNE SE','w','PEHLE YE DEKHO','r'),'E':('SHARE YA MF MEIN','w','PAISA LAGA HAI?','g'),'F':('DARR','r','YA DATA?','g')}
HK={'A':[P('news',.15,N,560),],'B':[P('full',.15,N,570)],'C':[P('claim',.15,N,520)],'D':[P('crash',.15,N,570)],'E':[P('future',.15,N,560)],'F':[P('darrdata',.15,N,560)]}
BODY=[P('variant',.1,3.3,560),P('news',3.4,6.25,560),P('alert',6.5,10.95,580),P('saboot',11.1,15.7,560),P('vaccine',15.85,20.55,560),P('india',20.8,25.4,550),P('crash',25.75,33.25,580),P('full',33.4,37.35,580),P('sold',37.5,41.1,580),P('future',41.35,44.3,560),P('guarantee',44.4,46.5,520),P('claim',46.75,51.05,520),P('darrdata',51.3,53.9,560),P('doctor',54.0,56.0,560),['follow',56.2,N]]
make('r67','COVID aur market',SEC,HH,HK,BODY,25.62,25.5)
if __import__('os').path.isdir(S+'r167'):
    H2=dict(HH); H2['A']=('COVID CRASH KE BAAD','w','KITNA TIME LAGA?','y'); K2=dict(HK); K2['A']=[P('crash',.15,N,570)]
    make('r167','COVID aur market',SEC,H2,K2,BODY,25.62,25.5)
