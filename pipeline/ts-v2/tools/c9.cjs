// covers: @traders_station____ 116 (phone on EMI, lock rule)
const {g,p,r,c,t,tube,burst,coin,note,lock,K,SK,SD}=require('./toon.cjs');
const {X,OK,wh,man,phone,cal,paper,ln,row,awn,L1,L2}=require('./s2.cjs').k;
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',BL='#2F7BFF',O='#FFB03A',CR='#FFF6DF',W='#fff';
const bank=(x,y,s,a='BANK')=>g(x,y,s,0,p('M-290,-90L0,-250L290,-90Z',O),r(-268,-90,536,50,6,CR),...[-200,-100,0,100,200].map(q=>r(q-30,-40,60,210,6,CR,7)),r(-300,160,600,56,8,CR),t(a,0,-112,78,K));
const chain=(a,q)=>g(0,a,1,q,p('M-190,0H190','none',44),p('M-190,0H190','none',24,'#C9D3DE','stroke-dasharray="26 16"'));
const card=(x,y,s,q)=>g(x,y,s,q,r(-190,-120,380,240,30,'#7C5CFF'),r(-190,-76,380,48,0,K,0),r(-156,8,70,50,10,Y,6));
const clock=(x,y,s,q=90)=>g(x,y,s,0,c(0,0,150,W,14),...Array.from({length:12},(_,i)=>g(0,0,1,i*30,p('M0,-132V-114','none',i%3?7:12))),p('M0,14V-70','none',20),g(0,0,1,q,p('M0,18V-108','none',13,R)),c(0,0,14,R,6));
const A={'116_M':()=>phone(310,1170,1.15,-6,lock(0,0,1.35,0),chain(-190,-14),chain(190,12))+bank(800,960,.72)+man(780,1530,1.12,'happy',B,'#2D93CC','none')+note(560,1010,1.35,-14)+note(620,1130,1.35,10)+coin(480,1690,1.2)+coin(140,1690,1.15)+burst(110,790,-140,Y,2),
'116_A':()=>phone(300,1160,1.12,-6,lock(0,-20,1.3,0),r(-140,150,280,90,24,R),t('LOCKED',0,216,68,W))+man(790,1500,1.14,'worried',O,'#D98A17','head')+wh('GALAT?',800,930,130,R,6)+clock(200,1600,.72)+note(420,1640,1.35,-8)+burst(945,800,-35,R,2),
'116_B':()=>phone(540,1160,1.06,0,...[0,1,2].flatMap(i=>[0,1,2].map(j=>r(-140+j*100,-210+i*110,80,80,20,[BL,O,GR,'#B79CFF',R,Y,B,GR,O][i*3+j],7))),lock(0,60,1.45,0))+man(230,1590,.95,'worried',O,'#D98A17','none')+paper(860,1540,.74,7,'KAAGAZ',R,ln(-110),ln(-60,220),ln(-10),p('M-140,120C-90,30 -60,170 -20,90S60,150 140,70','none',14,BL),t('SIGN',0,220,64,K))+burst(120,800,-140,R,2)+burst(950,800,-35,R,2),
'116_C':()=>phone(290,1130,1.05,-6,t('NAYA',0,-60,100,K),t('PHONE',0,40,96,K),r(-130,110,260,110,26,R),t('EMI',0,192,96,W))+paper(800,1080,1.12,6,'KAAGAZ',BL,ln(-110),r(-170,-60,340,76,14,Y,7),t('1 LINE?',0,-3,60,K),ln(60),ln(110,220),ln(160))+man(560,1590,1.08,'smile',GR,'#38B544','none')+coin(130,1690,1.15)+burst(950,770,-35,Y,2)};
const T={'116_M':['BANK TUMHEIN DEGA','₹250 / GHANTA',G,'EMI wale phone ka naya RBI niyam'],'116_A':['GALAT LOCK KIYA?','BANK BHAREGA!',Y,'Har ghante ka paisa, naya niyam'],'116_B':['TUMHARE PHONE MEIN','CHHUPA TAALA!','#FF4438','EMI ke kaagaz mein likha hota hai'],'116_C':['PHONE EMI PAR?','PEHLE 4 SAWAAL',Y,'Sign karne se pehle poocho']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]=='#FF4438'?'#2a1420':'#10231a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
