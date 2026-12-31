// covers: @traders_station____ 120 (ITR after 31 December, SMS rule)
const Z=require('/home/user/traders_station/toonvid/kit.cjs'),{g,p,r,c,t,burst,coin,note,K,thief,wh,X,OK,phone,S2}=Z,{num}=require('/home/user/traders_station/toonvid/mkit.cjs'),{emo}=require('/home/user/traders_station/toonvid/emo.cjs');
const {L1,L2}=require('./s2.cjs').k;
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#2F7BFF',W='#fff',CR='#FFF6DF';
const cal=(x,y,s,q,m,n)=>g(x,y,s,q,r(-150,-150,300,310,30,W),p('M-150,-60V-120Q-150,-150 -120,-150H120Q150,-150 150,-120V-60Z',R),r(-90,-180,24,60,10,'#CFD6E4',8),r(66,-180,24,60,10,'#CFD6E4',8),t(m,0,-80,62,W),t(n,0,108,170,K));
const itr=(x,y,s,q,a,f)=>g(x,y,s,q,p('M-160,-220H90L160,-150V220H-160Z',CR),t('ITR',-20,-110,110,K),...[0,1,2].map(i=>r(-110,-60+i*52,[220,170,200][i],18,9,'#CDBF98',0)),g(0,130,1,-9,r(-a.length*24-26,-50,a.length*48+52,96,18,f),t(a,0,30,80,f==R?W:K)));
const A={'120_M':()=>cal(280,1040,1.35,-6,'DEC','31')+X(280,1080,1.3)+emo(1,790,1480,1.12,'shock')+itr(290,1500,.95,5,'GALTI',R),
'120_A':()=>phone(300,1230,1.25,-6,r(-145,-210,290,130,20,'#DDE6F5',6),t('₹200 KATE',0,-126,54,K),r(-145,-40,290,220,20,'#fff',6),t('SMS',0,50,96,'#9AA3B5'),t('0',0,156,110,R))+emo(1,800,1480,1.12,'confuse'),
'120_B':()=>[[25,G],[50,Y],[60,'#FF8A3D'],[70,R]].map(([a,f],i)=>g(170+i*150,1500,1,0,r(-60,-a*7,120,a*7,18,f),t(a+'%',0,-a*7-26,64,W))).join('')+emo(1,850,1480,1.05,'darr'),
'120_C':()=>thief(.3,730,1420,1.25,'smile','none')+g(300,1080,1.25,-8,r(-150,-84,300,168,18,GR),c(0,0,70,'#DDFBE3'),t('₹200',0,20,50,K))+[0,1,2,3].map(i=>coin(180+i*95,1420+(i%2)*60,1.05)).join('')};
const T={'120_M':['31 DECEMBER','NIKAL GAYI?',R,'ITR ki galti ab ₹5,000 tak ki'],'120_A':['PAISA KATA, PAR','SMS NAHI?','#FF4438','1 January se niyam badal gaya'],'120_B':['ITR BHOOL GAYE?','METER CHAALU!',Y,'Jitni der, utna extra tax'],'120_C':['ROZ ₹200 KI','CHORI!','#FF4438','Aur tumhein pata bhi nahi']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]==Y?'#10231a':'#2a1420',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
