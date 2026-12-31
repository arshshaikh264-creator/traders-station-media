// covers: @traders_station____ 117 (Nifty gap, January record)
const {g,p,r,c,t,tube,burst,coin,note,lock,K,SK,SD}=require('./toon.cjs');
const {X,OK,wh,man,phone,cal,paper,ln,row,awn,L1,L2}=require('./s2.cjs').k;
const N=require('/home/user/traders_station/toonvid/n117.cjs'),iG=N.findIndex(e=>e[0]=='11-05');
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',BL='#2F7BFF',O='#FFB03A',CR='#FFF6DF',W='#fff',GN='#35D04A',RD='#FF4B3E';
const ch=(x,y,w,h,a,b,lo,hi,q=0,full=0)=>{const L=N.slice(a,b),st=(w-60)/L.length,Yp=v=>y+h-30-(v-lo)/(hi-lo)*(h-60),bw=Math.min(74,st*.66),sw=bw>30?11:5,gx=full?x+24:x+30+st*(iG-a);
 return g(0,0,1,0,r(x,y,w,h,34,'#FFF9EA',12)+r(gx,Yp(24296),x+w-24-gx,Yp(23960)-Yp(24296),8,Y,7)+L.map(([d,op,hh,l,cc],i)=>{const X0=x+30+st*(i+.5),T=Yp(Math.max(op,cc)),Bm=Yp(Math.min(op,cc));return p(`M${X0},${Yp(hh)}V${Yp(l)}`,'none',sw+1)+r(X0-bw/2,T,bw,Math.max(6,Bm-T),bw>30?9:3,cc>=op?GN:RD,sw)}).join(''))};
const down=(x,a,b)=>p(`M${x},${a}V${b-14}`,'none',66)+p(`M${x-80},${b-84}L${x},${b}L${x+80},${b-84}`,'none',66)+p(`M${x},${a}V${b-14}`,'none',40,R)+p(`M${x-80},${b-84}L${x},${b}L${x+80},${b-84}`,'none',40,R);
const tom=(x,y,s)=>g(x,y,s,0,c(0,0,120,'#F0402A',12),c(-42,-38,24,'#FF9A8A',0),p('M0,-86L-70,-130L-20,-106L0,-160L22,-106L72,-130Z',GN,10));
const A={'117_M':()=>ch(60,780,960,620,0,N.length,22300,26500)+down(880,860,1150)+wh('KHAALI!',600,1290,130,Y,-4)+man(260,1560,1.02,'worried',B,'#2D93CC','head')+coin(900,1640,1.2)+note(690,1650,1.35,-10),
'117_A':()=>cal(330,1150,1.5,-6,'2027','JAN',170)+man(770,1500,1.2,'worried',O,'#D98A17','head')+wh('8 / 10',800,940,150,R,5)+wh('LAAL',800,1050,110,R,5)+burst(120,790,-140,R,2),
'117_B':()=>tom(250,960,1.15)+wh('₹60',620,1020,190,G)+tom(250,1430,1.15)+wh('₹40',620,1490,190,O)+r(110,1125,860,100,30,Y,10)+t('YAHAN KUCH NAHI BIKA',540,1195,72,K)+man(860,1650,.8,'happy',GR,'#38B544','none')+burst(930,860,-35,Y,2),
'117_C':()=>cal(540,1150,1.5,-3,'2027','JAN',170)+[['12',160,960,-10,O],['25',920,960,9,B],['26',150,1240,6,R],['27',935,1240,-7,GR],['1 FEB',700,1480,0,Y]].map(([a,x,y,q,f])=>g(x,y,1,q,r(a[1]==' '?-190:-95,-85,a[1]==' '?380:190,170,30,f,12),t(a,0,42,120,f==R?W:K))).join('')+man(250,1660,.9,'smile',B,'#2D93CC','none')+burst(110,770,-140,Y,2)+burst(970,770,-35,Y,2)};
const T={'117_M':['NIFTY KE NEECHE','336 POINT KHAALI',Y,'Kya ye gap bharega? Record dekho'],'117_A':['JANUARY KA DARR','AADHA SACH!','#FF4438','10 saal ka record kya kehta hai'],'117_B':['GAP KYA HOTA HAI?','TAMATAR SE SAMJHO',G,'Nifty ka gap, 1 minute mein'],'117_C':['MARKET KI 5','BADI TAREEKHEIN',Y,'January 2027 ke liye save karo']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]=='#FF4438'?'#2a1420':'#10231a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
