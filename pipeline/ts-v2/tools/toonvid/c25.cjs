// covers: Traders Station 130 (pani puri share), 131 (4 habits), 132 (highway papers)
const Z=require('/home/user/traders_station/toonvid/kit.cjs'),{g,p,r,c,t,burst,coin,note,K,X,OK,phone}=Z,{emo}=require('/home/user/traders_station/toonvid/emo.cjs');
const {L1,L2}=require('./s2.cjs').k,{cal,sim}=require('/home/user/traders_station/toonvid/tkit.cjs');
const Y='#FFC21A',R='#FF3B30',G='#35F01A',GR='#5EE66B',W='#fff',CR='#FFF6DF',BL='#2F7BFF',O='#FFB03A',RD='#FF4438';
const pl=(x,y,s,q,a,f,z=130)=>g(x,y,s,q,r(-a.length*z*.31-34,-z*.75,a.length*z*.62+68,z*1.5,30,f),t(a,0,z*.34,z,f==R||f==BL?W:K));
const me=(x,y,s,k)=>emo(1,x,y,s,k);
const star=(x,y,R0,n,f,k,w)=>p('M'+Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n,q=i%2?R0*k:R0;return (x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)}).join('L')+'Z',f,w);
const boom=(x,y,q)=>star(x,y,q,12,'#FF7A1A',.62,12)+star(x,y,q*.58,9,'#FFD21F',.5,0);
const drum=(x,y,s,q,f=R)=>g(x,y,s,q,r(-90,-130,180,260,20,f),p('M-90,-50H90M-90,50H90','none',8),p('M0,-26C-26,4 -22,30 0,30S26,4 0,-26Z',K,0));
const town=(x,y,s)=>g(x,y,s,0,...[[-250,120,190],[-120,110,130],[0,120,220],[130,120,160]].map(([a,w,h],i)=>r(a,130-h,w,h,6,['#3B4A7A','#4B5B90','#33406B','#4B5B90'][i])+[0,1].map(k=>r(a+20+k*46,130-h+30,28,34,4,(i+k)%2?'#FFD21F':'#8FA0B5',5)).join('')));
const ship=(x,y,s,q,f='#C0392B')=>g(x,y,s,q,r(110,-150,110,110,10,W),r(130,-132,28,26,4,'#8FD3FF',6),r(172,-132,28,26,4,'#8FD3FF',6),r(150,-205,36,56,6,O),...[0,1,2].map(i=>r(-210+i*100,-76,80,40,16,'#C9D3DE',8)),p('M-280,-40H250L210,70H-220Z',f),p('M-270,-6H238','none',8,W));
const bar=(x,y,s,q=0)=>g(x,y,s,q,p('M-130,60L-96,-30H96L130,60Z','#FFC21A'),p('M-96,-30L-70,-62H122L96,-30Z','#FFE98A'),p('M96,-30L122,-62L156,24L130,60Z','#D98A17'),t('GOLD',0,38,52,K));
const blob=(x,y,s)=>g(x,y,s,0,`<ellipse rx="122" ry="62" fill="#C9D3DE" stroke="${K}" stroke-width="11"/>`,p('M-70,-18Q-40,-42 0,-40','none',12,W),c(140,40,24,'#C9D3DE',9),c(-150,36,18,'#C9D3DE',8));
const arw=(x,y,s,q,f=W)=>g(x,y,s,q,p('M-70,-26H10V-70L90,0L10,70V26H-70Z',f));
const atom=(x,y,s,n,f)=>g(x,y,s,0,...[0,60,120].map(q=>`<g transform="rotate(${q})"><ellipse rx="190" ry="66" fill="none" stroke="#8FD3FF" stroke-width="11"/>${c(190,0,18,Y,6)}</g>`),c(0,0,92,f),t(''+n,0,34,100,f==Y?K:W));

const suit=(x,y,s,a,k)=>Z.man(1,x,y,s,k,'#33406B','#262F52','none')+pl(x,y-330*s,1,0,a,W,60);
const bank=(x,y,s,a='BANK')=>g(x,y,s,0,p('M-240,-110L0,-240L240,-110Z','#C9D3DE'),c(0,-155,34,Y,8),t('₹',0,-138,48,K),r(-240,-110,480,54,8,W),t(a,0,-68,46,K),...[-180,-60,60,180].map(i=>r(i-26,-56,52,190,6,'#E9EEF5',9)),r(-260,134,520,46,8,'#8FA0B5'));
const tgt=(x,y,s)=>g(x,y,s,0,c(0,0,180,R),c(0,0,130,W),c(0,0,82,R),c(0,0,34,Y));
const dart=(x,y,s,q)=>g(x,y,s,q,p('M0,0L90,-16V16Z','#C9D3DE'),r(84,-18,110,36,10,BL),p('M190,-18L250,-56V56L190,18Z',Y));
const pump=(x,y,s,a)=>g(x,y,s,-4,r(-130,-210,260,420,26,R),r(-96,-170,192,130,14,'#0F2A3D',8),t(a,0,-82,64,'#FFD21F'),p('M0,0C-40,46 -34,96 0,96S40,46 0,0Z',Y,9),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',26),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',10,'#8FA0B5'),r(-160,200,320,40,10,'#5b6475'));
const sn=Math.sin;
const cart=(x,y,s,a,f=BL,u=0)=>g(x,y+4*sn(u*3),s,0,r(-205,-230,18,210,4,'#8A4B22',7),r(187,-230,18,210,4,'#8A4B22',7),...[0,1,2,3,4,5].map(i=>c(-130+i*52,-62,34,'#F2B765',8)),...[0,1,2,3,4].map(i=>c(-104+i*52,-104,34,'#FFCB7A',8)),r(-250,-40,500,46,14,'#C98445'),r(-225,6,450,170,16,f),...[0,1,2,3,4,5].map(i=>p(`M${-258+i*86},-310H${-172+i*86}V-236Q${-215+i*86},-186 ${-258+i*86},-236Z`,i%2?W:R,9)),c(-140,196,52,K),c(-140,196,30,'#C9D3DE',7),c(140,196,52,K),c(140,196,30,'#C9D3DE',7),t(a,0,118,Math.min(84,400/(a.length*.56)),f==Y||f==GR||f==G?K:W));
const puri=(x,y,s,q=0)=>g(x,y,s,q,c(0,0,70,'#F2B765'),p('M-44,-20C-20,-52 24,-52 44,-20C30,0 -30,0 -44,-20Z','#5A3D1A',7),p('M-30,-22C-10,-40 14,-40 30,-22','none',9,GR));
const his=(x,y,s,q,a,f)=>g(x,y,s,q,r(-100,-78,200,156,24,f),t('HISSA',0,-16,52,K),t(a,0,48,60,K));

const doc=(x,y,s,q,a,f,L)=>g(x,y,s,q,r(-150,-190,300,380,18,W),p('M-150,-120V-172Q-150,-190 -132,-190H132Q150,-190 150,-172V-120Z',f),t(a,0,-136,48,f==Y||f==O?K:W),...L.map((l,i)=>t(l,0,-54+i*72,44,K)));
const road=(x,y,s,q)=>g(x,y,s,q,r(-420,-70,840,140,10,'#3b4354'),p('M-380,0H-250M-170,0H-40M40,0H170M250,0H380','none',14,Y));
const pig=(x,y,s)=>g(x,y,s,0,p('M150,-10Q210,-50 196,-96','none',14),r(-120,90,56,90,12,'#F58FB4'),r(60,90,56,90,12,'#F58FB4'),c(0,0,160,'#FF9EC4'),p('M-90,-120L-120,-200L-30,-156Z','#F58FB4'),c(-150,20,52,'#FFB9D3'),c(-166,20,10,K,0),c(-134,20,10,K,0),c(-70,-40,14,K,0),r(-30,-170,90,16,6,K,0));
const wal=(x,y,s,q)=>g(x,y,s,q,r(-210,-130,420,260,34,'#8A4B22'),r(90,-50,150,100,26,'#6B3817'),c(150,0,20,Y,7));
const A={'130_M':()=>cart(300,1160,1.05,'PANI PURI',BL,0)+pl(310,1440,1,-3,'₹200 KA HISSA',Y,62)+me(820,1490,1.05,'khush'),
'130_A':()=>cart(300,1200,1.0,'DUKAAN',R,0)+his(200,870,1,-6,'₹100',Y)+his(430,870,1,6,'₹100',Y)+me(820,1490,1.05,'idea'),
'130_B':()=>his(310,1060,2.1,-5,'₹ ? ? ?',Y)+puri(190,1370,1)+puri(330,1400,1.1)+puri(470,1370,1)+me(830,1490,1.02,'confuse'),
'131_M':()=>['1. BACHAT','2. FUND','3. SEEKHNA','4. ? ? ?'].map((a,i)=>pl(310,900+i*160,1,i%2?2:-2,a,[GR,W,O,R][i],66)).join('')+me(830,1490,1.05,'gussa'),
'131_A':()=>pl(310,900,1,-4,'₹100 x 365',W,78)+arw(310,1060,1.1,90)+pl(310,1210,1,3,'₹36,500',Y,110)+wal(310,1410,.8,-4)+me(820,1490,1.08,'shock'),
'131_B':()=>pig(310,1060,1.05)+pl(310,1390,1,-3,'₹48,000',GR,100)+me(820,1490,1.08,'lalach'),
'132_M':()=>road(330,1400,.9,-6)+doc(200,1040,.9,-8,'NHAI',BL,['ROAD 1','ROAD 2','ROAD 3'])+doc(430,1080,.9,6,'GAZETTE',O,['GAON','SURVEY','NO. ?'])+me(840,1490,1.02,'idea'),
'132_A':()=>[0,1,2,3,4,5].map(i=>r(70+(i%3)*165,930+Math.floor(i/3)*300,145,130,14,i==4?R:GR)).join('')+road(330,1160,.78,-5)+pl(310,1440,1,-3,'PLOT YAHAN?',Y,70)+me(835,1490,1.02,'darr'),
'132_B':()=>road(330,1400,.9,-4)+g(310,1080,1,-3,r(-230,-170,460,300,24,'#1FA34A'),t('HIGHWAY',0,-60,84,W),t('NH - ? ? ?',0,60,76,Y),r(-180,130,34,210,8,'#8FA0B5'),r(146,130,34,210,8,'#8FA0B5'))+me(835,1490,1.02,'confuse')};
const T={'130_M':['10 SAAL KA BACHCHA','₹200 MEIN MAALIK!',Y,'Pani puri se share samjho'],'130_A':['PANI PURI WAALE NE','SHARE SAMJHA DIYA',G,'Bas ₹200 mein'],'130_B':['GALI KI DUKAAN KA','SHARE KITNE KA?',Y,'P/E ratio 40 second mein'],
'131_M':['2027 MEIN YE','4 AADATEIN PAKDO',Y,'Aakhiri wali jeb kaatti hai'],'131_A':['ROZ SIRF ₹100','SAAL KE ₹36,500!',RD,'Ye 4 aadatein pakad lo'],'131_B':['SALARY SAME','EK KE PAAS ZERO!',RD,'Fark bas ek aadat ka tha'],
'132_M':['HIGHWAY KAHAN BANEGA?','4 SARKARI KAAGAZ',Y,'Chaaron free mein milte hain'],'132_A':['PLOT LENE SE PEHLE','4 KAAGAZ DEKHO',RD,'Ek mein gaon ka naam tak'],'132_B':['DEALER: HIGHWAY AAYEGA','PEHLE YE POOCHHO',Y,'5 minute ka check']};
module.exports=Object.keys(A).map(n=>({n,bg:T[n][2]==RD?'#2a1420':'#10231a',l1:[T[n][0],L1(T[n][0])],l2:[T[n][1],L2(T[n][1]),T[n][2]],sub:T[n][3],art:A[n]}));
