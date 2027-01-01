// covers: Traders Station 128 (Chintu and the shoe), 129 (5 candles)
const Z=require('/home/user/traders_station/toonvid/kit.cjs'),{g,p,r,c,t,burst,coin,note,K,X}=Z,{emo}=require('/home/user/traders_station/toonvid/emo.cjs');
const {L1,L2}=require('./s2.cjs').k,{shoe}=require('/home/user/traders_station/toonvid/mt128.cjs'),{cdl,board}=require('/home/user/traders_station/toonvid/tkit.cjs');
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',W='#fff',CR='#FFF6DF',BL='#2F7BFF',O='#FFB03A',RD='#FF4438';
const pl=(x,y,s,q,a,f,z=130)=>g(x,y,s,q,r(-a.length*z*.31-34,-z*.75,a.length*z*.62+68,z*1.5,30,f),t(a,0,z*.34,z,f==R||f==BL?W:K));
const kid=(x,y,s,k)=>emo(1,x,y,s,k,Y,'#D99A00'),me=(x,y,s,k)=>emo(1,x,y,s,k);
const cd=(x,y,s,b0,b1,w0,w1,f,w=120)=>g(x,y,s,0,p(`M0,${w0}V${w1}`,'none',40,K),p(`M0,${w0}V${w1}`,'none',18,f),r(-w/2,b0,w,b1-b0,10,f,14));
const A={'128_M':()=>shoe(330,1010,1.38,-10)+pl(310,1330,1,-4,'BUY / SELL',GR,80)+kid(800,1490,1.12,'idea'),
'128_A':()=>shoe(310,900,1.15,-8)+pl(300,1130,1,-4,'₹1,500',GR,130)+pl(300,1390,1,4,'₹500',R,150)+kid(800,1490,1.12,'shock'),
'128_B':()=>g(300,960,1.5,-4,p('M-120,40L-140,-70L-60,-10L0,-100L60,-10L140,-70L120,40Z',Y),c(0,-100,14,R,7))+pl(300,1200,1,-4,'+₹500',GR,130)+pl(300,1430,1,4,'PHIR -₹500',R,84)+me(800,1490,1.12,'darr'),
'129_M':()=>cd(200,1080,1.2,-170,140,-250,220,GR)+cd(420,1080,1.2,-140,170,-220,250,R)+me(800,1490,1.12,'confuse'),
'129_A':()=>cd(300,1130,1.15,120,190,-240,200,GR,160)+pl(230,1470,1,-4,'₹102',R,110)+pl(500,900,1,4,'₹120',Y,80)+me(810,1490,1.1,'shock'),
'129_B':()=>p('M70,1180H640','none',46,K)+p('M70,1180H640','none',26,'#D9A866')+cd(355,1100,1.05,-150,130,-240,220,GR)+pl(180,1400,1,-4,'BUYER',GR,62)+pl(460,1400,1,4,'SELLER',R,62)+me(830,1490,1.02,'idea')};
const T={'128_M':['10 SAAL KA BACHCHA','1 JOOTA, TRADING!',Y,'Pehle +₹500, phir -₹500'],'128_A':['₹1,500 SE','₹500!',RD,'Wahi joota. Galti kya thi?'],'128_B':['PEHLA TRADE JEETE?','SAMBHALNA!',RD,'Agla trade sabse zyada lubhata hai'],
'129_M':['GREEN = KHAREEDO?','RED = BECHO?',RD,'5 candle samajh lo'],'129_A':['CANDLE GREEN HAI','JEETA KAUN?',Y,'₹120 tak gaya, ₹102 par band'],'129_B':['HAR CANDLE EK','LADAAI HAI!',Y,'Khareedne wale vs bechne wale']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]==RD?'#2a1420':'#10231a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
