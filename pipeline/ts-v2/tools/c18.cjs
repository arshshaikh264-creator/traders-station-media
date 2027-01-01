// covers: @traders_station____ 121 (new Income Tax Act), 122 (IPO allotment odds)
const Z=require('/home/user/traders_station/toonvid/kit.cjs'),{g,p,r,c,t,burst,coin,note,K,wh,X,OK,phone}=Z,{num}=require('/home/user/traders_station/toonvid/mkit.cjs'),{emo}=require('/home/user/traders_station/toonvid/emo.cjs');
const {L1,L2}=require('./s2.cjs').k;
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',W='#fff',CR='#FFF6DF',ink=f=>f==R?W:K;
const tile=(x,y,s,q,a,b,f,w=360)=>g(x,y,s,q,r(-w/2,-130,w,260,34,f),t(a,0,-34,56,ink(f)),t(b,0,82,Math.min(130,w/(b.length*.62)),ink(f)));
const arr=(x,y,s,f,q=0)=>g(x,y,s,q,p('M-70,-26H10V-70L90,0L10,70V26H-70Z',f));
const form=(x,y,s,q,h,a,f)=>g(x,y,s,q,p('M-160,-220H90L160,-150V220H-160Z',CR),t(h,-10,-120,h.length>4?64:100,K),...[0,1,2].map(i=>r(-110,-70+i*48,[220,170,200][i],18,9,'#CDBF98',0)),a?g(0,130,1,-7,r(-150,-60,300,120,20,f),t(a,0,36,a.length>4?66:100,ink(f))):'');
const house=(x,y,s)=>g(x,y,s,0,r(-150,-60,300,260,10,'#F2B765'),p('M-200,-40L0,-220L200,-40Z',R),r(-40,70,80,130,8,'#8A4B22'),r(-118,-10,64,64,6,'#FFE97A',7),r(54,-10,64,64,6,'#FFE97A',7));
const per=(x,y,s,f)=>g(x,y,s,0,c(0,-50,56,f==G?'#F6B98A':'#5b6475',10),p('M-90,90C-90,10 90,10 90,90Z',f,10));
const chair=(x,y,s,f=R)=>g(x,y,s,0,r(-70,-150,140,150,24,f),r(-90,-10,180,50,18,f),p('M-66,40V120M66,40V120','none',26),p('M-66,40V118M66,40V118','none',10,'#C9D3DE'));
const bag=(x,y,s)=>g(x,y,s,0,r(-60,-150,120,60,24,'#5b6475'),r(-130,-110,260,300,60,'#2F7BFF'),r(-90,20,180,120,24,B),p('M-90,60H90','none',8),r(-70,-60,140,24,12,'#1F55C0',7));
const {tile:tl,pill,cal,card,sim,board,line,CHD}=require('/home/user/traders_station/toonvid/tkit.cjs'),CH=JSON.parse(CHD),{man,thief}=Z,{cuffs}=require('/home/user/traders_station/toonvid/mkit.cjs');
const BL='#2F7BFF',O='#FFB03A';
const app=(x,y,s,q,a,f)=>g(x,y,s,q,r(-190,-110,380,220,50,f),t(a,0,28,Math.min(90,340/(a.length*.6)),f==BL?W:K));
const A={'123_M':()=>cal(310,1130,1.45,-5,'JANUARY','5')+p('M120,1210C110,1020 510,1010 510,1190C510,1390 130,1390 122,1216','none',24,R)+emo(1,790,1500,1.12,'shock')+burst(980,760,-35,Y,2),
'123_A':()=>[0,1,2,3,4,5,6,7,8,9].map(i=>g(160+(i%5)*190,870+Math.floor(i/5)*210,1,0,r(-82,-90,164,180,22,W),p('M-82,-36V-66Q-82,-90 -58,-90H58Q82,-90 82,-66V-36Z',BL,8),t(''+(2017+i),0,-46,52,W),(i==9?OK:X)(0,26,.48))).join('')+g(290,1450,1,-5,r(-210,-110,420,220,34,R),t('1 / 10',0,52,150,W))+emo(1,790,1520,1.05,'shock'),
'123_B':()=>c(300,1120,200,'#C98500')+c(300,1120,166,Y)+t('₹',300,1200,230,'#7A5600')+g(300,1460,1,-4,r(-220,-100,440,200,34,R),t('4 / 10',0,48,140,W))+emo(1,790,1490,1.12,'confuse'),
'123_C':()=>phone(300,1250,1.3,-6,...[0,1,2,3,4].map(i=>r(-118+i*50,[40,-20,10,-70,-130][i],30,110,6,[R,GR,R,GR,GR][i],7)),t('5 JAN?',0,-170,70,K))+emo(1,800,1490,1.12,'idea'),
'124_M':()=>card(310,1180,1.2,-6)+g(430,890,1,8,r(-190,-64,380,128,20,O),t('FOR RENT',0,32,84,K))+cuffs(300,1480,1.3,0)+emo(1,790,1490,1.12,'darr'),
'124_A':()=>phone(300,1260,1.3,-5,t('BANK',0,-130,100,BL),c(0,20,92,GR),t('CALL',0,44,70,K),t('. . .',0,180,90,K))+emo(1,800,1490,1.12,'shock')+burst(980,760,-35,Y,2),
'124_B':()=>phone(290,1250,1.28,-6,r(-146,-250,292,80,14,GR),t('BHAI',0,-190,64,K),r(-140,-130,280,110,24,'#DDE6F5',6),t('ACCOUNT?',0,-58,48,K),r(-140,10,280,110,24,'#DDE6F5',6),t('₹₹₹',0,88,76,'#1E9E46'))+thief(1,800,1490,1.1,'smile','none'),
'124_C':()=>[0,1].map(i=>g(210+i*190,1150,1.25,0,r(-34,-190,68,50,10,BL),p('M-34,-140C-70,-110 -70,-90 -70,-60V140Q-70,170 -40,170H40Q70,170 70,140V-60C70,-90 70,-110 34,-140Z','#BFE6FF'),r(-70,-30,140,90,4,BL,8),t('PAANI',0,34,42,W))).join('')+g(300,1510,1,-4,r(-240,-90,480,180,30,Y),t('₹4,000',0,46,136,K))+emo(1,800,1500,1.1,'dukh'),
'125_M':()=>phone(300,1265,1.3,-6,r(-146,-250,292,90,14,BL),t('DEMAT',0,-184,76,W),g(0,0,1,-10,r(-140,-76,280,152,26,G),t('FREE!',0,40,110,K)),t('-₹₹₹',0,200,110,R))+emo(1,800,1490,1.12,'gussa'),
'125_A':()=>['BROKERAGE','DP CHARGE','AMC'].map((a,i)=>g(310,880+i*210,1,i%2?2:-3,r(-260,-86,520,172,30,[Y,R,BL][i]),t(a,0,30,82,ink([Y,R,BL][i])==W||i==2?W:K))).join('')+g(300,1540,1,-4,t('CHUPCHAAP!',0,0,90,W))+emo(1,810,1490,1.1,'darr'),
'125_B':()=>tl(300,970,1.2,-5,'1 SHARE','₹300',GR)+g(300,1330,1,-4,r(-240,-170,480,340,40,R),t('-5%',0,40,210,W),t('CHARGE',0,130,76,W))+emo(1,800,1490,1.12,'shock'),
'125_C':()=>g(300,1180,1.3,0,r(-170,-280,340,540,20,'#5b6475'),r(-140,-250,280,480,12,'#8A93A5',8),...[0,1,2].map(i=>r(-80,-200+i*36,160,16,8,'#3b4250',0)),r(70,-10,36,80,12,Y,8),c(0,120,44,Y),t('₹',0,142,60,K))+g(300,1590,1,-3,r(-230,-60,460,120,24,R),t('HAR SAAL?',0,30,86,W))+emo(1,800,1490,1.12,'confuse')};
const T={'123_M':['CHART PAR MARK KARO','5 JANUARY!',Y,'Gann ki date sach mein chalti hai?'],'123_A':['10 SAAL KA DATA','SIRF 1 BAAR!','#FF4438','Gann ki 5 January ka test'],'123_B':['5 JANUARY TRICK','10 MEIN SE 4!','#FF4438','Isse achha toh sikka uchhaal lo'],'123_C':['JAADUI DATE SACH','KYUN LAGTI HAI?',Y,'Dimaag ka khel samjho'],
'124_M':['ACCOUNT RENT PAR?','POLICE CASE!','#FF4438','Chahe thagi tumne na ki ho'],'124_A':['STUDENT KE ACCOUNT SE','₹7 CRORE!','#FF4438','Usne bas dost ki madad ki thi'],'124_B':['ACCOUNT DE DE BHAI?','RUKO!','#FF4438','Thag ke 3 bahane pehchaano'],'124_C':['₹4,000 KE LIYE','DIYA ACCOUNT!',Y,'Phir paune 3 crore ghoom gaye'],
'125_M':['DEMAT FREE THA?','PAISA KYUN KATA?','#FF4438','Saal ka charge zero karne ki trick'],'125_A':['DEMAT SE CHUPCHAAP','3 CHARGE!','#FF4438','Brokerage, DP, AMC samjho'],'125_B':['₹300 KA SHARE BECHA','5% CHARGE!','#FF4438','DP charge ka asli hisaab'],'125_C':['FREE DEMAT KA','ASLI BILL?',Y,'Locker ka kiraya yaad hai?']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]=='#FF4438'?'#2a1420':'#10231a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
