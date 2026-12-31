// covers: @arshad_76__ r118 (bunkers)
const {g,p,r,c,t,burst,coin,note,K}=require('./toon.cjs');
const {X,OK,wh,man,phone,cal,paper,ln,row,awn,L1,L2}=require('./s2.cjs').k;
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',BL='#2F7BFF',O='#FFB03A',CR='#FFF6DF',W='#fff';
const house=(x,y,s,f='#E8A050')=>g(x,y,s,0,r(-150,-60,300,200,10,f),p('M-200,-50L0,-210L200,-50Z',R),r(-40,30,80,110,8,'#8A4B22',8),r(-120,-20,60,60,8,'#CFE3F5',7),r(60,-20,60,60,8,'#CFE3F5',7));
const earth=(x,y,s,q)=>g(x,y,s,q,c(0,0,200,'#3FA9F5',14),p('M-150,-90C-90,-170 -20,-150 -30,-90C-40,-40 -110,-50 -120,10C-130,60 -186,20 -178,-30Z','#4CC95A',9),p('M20,-20C90,-60 160,-20 150,40C140,110 90,150 50,130C10,100 40,50 20,-20Z','#4CC95A',9),p('M10,-196L-30,-110L30,-50L-20,30L36,90L0,196','none',26),p('M10,-196L-30,-110L30,-50L-20,30L36,90L0,196','none',12,R));
const flame=(x,y,s)=>g(x,y,s,0,p('M0,60C-60,50 -56,-10 -20,-50C-16,-20 0,-16 4,-90C50,-40 66,30 0,60Z','#FF7A1A',9),p('M2,46C-26,40 -22,6 0,-16C22,6 28,38 2,46Z','#FFD21F',0));
const drop=(x,y,s,q=0)=>g(x,y,s,q,p('M0,-34C-30,2 -26,30 0,30S30,2 0,-34Z','#6FD3FF',7));
const under=(y,h,...k)=>r(40,y,1000,h+90,40,'#7A4A24',12)+r(40,y,1000,64,20,'#4CC95A',12)+r(495,y+30,90,130,4,'#C9CED8')+[0,1,2].map(i=>p(`M502,${y+56+i*34}H578`,'none',8)).join('')+r(130,y+150,820,h-150,34,'#FFF1CF',12)+k.join('');
const bag=(x,y,s)=>g(x,y,s,0,p('M-60,-70C-150,20 -140,130 0,134C140,130 150,20 60,-70Z',O),p('M-70,-120L70,-120L50,-70H-50Z',O),r(-64,-84,128,26,12,'#8A4B22',8),t('₹',0,72,130,K));
const jar=(x,y,s)=>g(x,y,s,0,r(-150,-170,300,360,60,'#CFF0FF',12),r(-130,-20,260,196,44,'#FFC52E',0),...[[-70,20],[0,0],[70,24],[-40,90],[40,96]].map(([a,b])=>coin(a,b,1.15)),r(-120,-214,240,60,20,'#8A4B22',11));
const A={'r118_M':()=>flame(150,960,1)+flame(300,905,1.2)+flame(450,965,1)+earth(300,1110,.98,-6)+house(790,1040,.85)+under(1180,560,bag(270,1580,1),g(810,1560,1.15,0,r(-100,-80,200,170,14,'#8892A6'),c(0,4,42,'#C9D6EA'),p('M0,-36V44M-40,4H40','none',10)),man(540,1560,.72,'worried','#7A5BD0','#5A3FA8','head')),
'r118_A':()=>cal(320,1130,1.4,-6,'MAHINA','?',230)+man(760,1530,1.2,'worried',O,'#D98A17','head')+drop(585,1260,1.3,10)+drop(950,1240,1.1,-10)+wh('6?',800,1010,260,Y,5)+burst(960,850,-35,R,2)+note(230,1620,1.5,-10)+coin(430,1680,1.4),
'r118_B':()=>[['PAANI',B,280,900],['TORCH',Y,800,900],['DAWAI',GR,270,1110],['CASH',O,810,1110]].map(([a,f,x,y],i)=>g(x,y,1,i%2?5:-5,r(-210,-85,420,170,34,f,13),OK(-150,0,.5),t(a,40,32,88,K))).join('')+house(300,1520,1.15)+man(790,1540,1.12,'happy',BL,'#1F55C0','none'),
'r118_C':()=>jar(290,1270,1.3)+wh('₹5,000',790,960,150,G,-4)+wh('HAR MAHINE',790,1090,88,W,-4)+man(770,1580,1.08,'happy',GR,'#38B544','none')+burst(960,840,-35,Y,2)};
const T={'r118_M':['KYA DUNIYA','KHATAM HOGI?','#FF4438','Arabpati bunkers: sach ya afwaah?'],'r118_A':['KAMAAI BAND, TOH','KITNE MAHINE?',Y,'Arabpatiyon se 1 seekh, apne kaam ki'],'r118_B':['GHAR MEIN RAKHO','3 DIN KA SAAMAAN',G,'5 cheezon ki list, parivaar ko bhejo'],'r118_C':['TUMHARA BUNKER','₹5,000 SE SHURU',Y,'6 mahine ka paisa kaise banega']};
module.exports=Object.keys(A).map(n=>({n,h:'@arshad_76__',bg:T[n][2]=='#FF4438'?'#2a1420':'#14224a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
