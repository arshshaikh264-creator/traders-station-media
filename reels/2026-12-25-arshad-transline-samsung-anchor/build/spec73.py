import glob
src=open('/tmp/claude-0/s/192500004830/scratchpad/r64tools/specs.py').read(); exec(src[:src.index("make('r64'")])
from PIL import Image
I='/tmp/claude-0/s/192500004830/scratchpad/r73/ts/web/img/'
def Q(n,a,b):
    f=glob.glob(I+n+'[0-9]*.jpg'); w,h=Image.open(f[0]).size; return ['vid',a,b,n,len(f),30,540,930,round(930*h/w)]
SEC=[(0,'COMPANY','TRANSLINE','CCTV AUR BIOMETRIC','w'),(6.66,'ANCHOR','IPO SE PEHLE','₹129 CRORE','g'),(12.44,'SAMSUNG','LIST MEIN KAUN?','2 SAMSUNG FUNDS','y'),(17.86,'DHYAAN DO','INVESTMENT FUND','PHONE COMPANY NAHI','r'),(22.4,'RATE','PRICE BAND KA TOP','₹265 PER SHARE','y'),(29.79,'DATES','IPO OPEN','28-30 DECEMBER','g'),(32.83,'OFS','OFFER FOR SALE','COMPANY KO ₹0','r'),(39.52,'NUMBERS','PROFIT ₹70 CRORE','JUNE MEIN LOSS','r'),(45.64,'CASH FLOW','3 SAAL NEGATIVE','JUNE MEIN +₹0.17 CR','w'),(51.58,'DHYAAN','BADA NAAM DEKH KE','AANKH BAND NAHI','w'),(58.27,'SAVE KARO','IPO UPDATES','SAVE AUR FOLLOW','g')]
HH={'A':('SAMSUNG FUNDS NE','w','KAHAN LAGAYA PAISA?','y'),'B':('SAMSUNG AAYA','w','TOH IPO PAKKA?','g'),'C':('SAMSUNG KA NAAM','w','PAR EK BAAT...','y'),'D':('NAAM DEKH KE','w','PAISA LAGAOGE?','r'),'E':('AGLA IPO?','w','PEHLE YE JAANO','g'),'F':('BADA INVESTOR','y','YA NUMBERS?','g')}
HK={'A':[Q('sam',.05,2.1),P('sam1',2.15,N,560)],'B':[Q('sam',.05,2.65),P('pakka',2.7,N,560)],'C':[Q('sam',.05,2.7),P('sam1',2.75,N,560)],'D':[Q('sam',.05,2.5),P('ruko',2.55,N,560)],'E':[P('recap',.05,1.45,560),P('dates',1.5,N,560)],'F':[P('vs',.05,2.45,560),P('nums',2.5,N,560)]}
BODY=[P('comp',.1,6.55,560),Q('anc',6.76,12.3),Q('sam',12.54,17.7),P('phone',17.96,22.25,560),Q('pri',22.5,26.3),Q('mfs',26.35,29.65),P('dates',29.89,32.7,560),Q('ofs',32.93,39.35),P('nums',39.62,45.5,560),P('cfo',45.74,51.45,560),Q('fin',51.68,58.1),P('save',58.37,60.5,560),['follow',60.55,N]]
make('r73','Transline IPO: Samsung funds, OFS',SEC,HH,HK,BODY,32.88,32.7)
MUSIC=dict(M='story',A='educational',B='story',C='educational',D='story',E='educational',F='story')
open('/tmp/claude-0/s/192500004830/scratchpad/r73/ts/spec.py','a').write(f'MUSIC={MUSIC!r}\n')
