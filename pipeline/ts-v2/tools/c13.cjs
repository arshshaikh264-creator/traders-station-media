// covers: @traders_station____ 119 (six scams of 2026)
const Z=require('/home/user/traders_station/toonvid/kit.cjs'),{g,p,r,c,t,burst,coin,note,K,thief,wh,X,OK,phone,S2}=Z,{cuffs,say,num}=require('/home/user/traders_station/toonvid/mkit.cjs'),{emo}=require('/home/user/traders_station/toonvid/emo.cjs');
const {L1,L2}=require('./s2.cjs').k;
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#2F7BFF',O='#FFB03A',W='#fff',CR='#FFF6DF';
const fo=(x,y,s,q,n,a,f)=>g(x,y,s,q,p('M-200,-120V-150Q-200,-166 -184,-166H-60L-34,-132H184Q200,-132 200,-116V-90Z','#C98445',12),r(-200,-120,400,250,20,'#F2B765',12),t(''+n,-120,58,150,f),r(-50,-60,220,130,14,CR,9),t(a,60,28,Math.min(66,190/(a.length*.58)),K));
const A={'119_M':()=>fo(255,925,1,-5,1,'WALLET',R)+fo(800,925,1,4,2,'SMS',B)+fo(255,1185,1,3,3,'SIM',R)+fo(800,1185,1,-4,4,'ARREST',B)+fo(200,1430,.86,-4,5,'CHALLAN',R)+fo(870,1430,.86,5,6,'VIDEO',B)+thief(.3,535,1530,1.05,'smile','none'),
'119_A':()=>phone(300,1200,1.25,-6,...[0,1,2,3].map(i=>r(-104+i*56,0-34*(i+1),40,34*(i+1),6,'#B9C4D8',7)),X(0,-60,1.1),t('NO SERVICE',0,110,54,R))+emo(1,800,1490,1.15,'shock')+burst(980,760,-35,Y,2),
'119_B':()=>thief(.3,540,1330,1.35,'smile','none')+say(230,880,1.25,-6,R,'DARR',84,-1,W)+say(850,880,1.25,6,Y,'JALDI',84,1)+g(540,1600,1,-2,r(-300,-80,600,160,34,GR,13),t('LAALACH',0,40,116,K)),
'119_C':()=>phone(300,1220,1.22,-5,r(-150,-290,300,560,30,'#22304f',7),g(0,60,.5,0,thief(.3,0,0,1,'smile'),p('M-128,-148C-140,-248 140,-248 128,-148Z','#B98A4A'),r(-134,-162,268,34,14,'#5A3A1A'),c(0,-186,22,Y,7)),r(-110,-268,220,66,14,R),t('LIVE',0,-218,56,W))+emo(1,800,1470,1.12,'darr')+cuffs(790,900,1.05,-6)};
const T={'119_M':['2026 KE YE','6 SCAM',R,'2027 mein bhi chalenge!'],'119_A':['PHONE KA NETWORK','GAYAB?','#FF4438','Agla number bank account ka!'],'119_B':['HAR SCAM MEIN','SIRF 3 CHAAL',Y,'5 saal mein ₹55,000 crore gaye'],'119_C':['2 HAFTE GHAR MEIN','QAID!','#FF4438','Bas ek video call chal rahi thi']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]==Y?'#10231a':'#2a1420',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
