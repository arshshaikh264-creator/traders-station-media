// TS 131 M: four money habits for 2027
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,X,OK,fly,rain,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,card,arr,fol}=require('./tkit.cjs');
const wal=(x,y,s,q,f,n=3)=>g(x,y,s,q,...Array.from({length:n},(_,i)=>note(-90+i*90,-130-44*f,.9*f+.01,(i-1)*8)),r(-250,-120,500,300,44,'#8A4B22'),p('M-250,-50H250','none',8),r(110,-10,170,96,30,'#6B3F1E'),c(160,38,18,Y,6),f<.1?p('M-150,40L-110,80M-110,40L-150,80','none',10,'#ffffff88'):'');
const pig=(x,y,s,u)=>g(x,y+5*sn(u*4),s,0,r(-130,90,50,70,10,'#FF8FB8'),r(70,90,50,70,10,'#FF8FB8'),c(0,20,150,'#FF9ACB'),c(150,10,52,'#FF8FB8'),c(138,10,9,K,0),c(166,10,9,K,0),c(70,-40,13,K,0),p('M10,-120L60,-170L80,-100Z','#FF8FB8'),r(-60,-124,90,18,8,K,0),p('M-148,0C-200,-10 -190,-60 -160,-50','none',11));
const bike=(x,y,s,u)=>g(x,y+4*sn(u*14),s,0,c(-130,110,64,K),c(-130,110,30,'#C9D3DE',7),c(140,110,64,K),c(140,110,30,'#C9D3DE',7),p('M-180,70H40L110,-60H150L190,90H60L20,40H-60Z',R),r(-190,-110,170,150,18,O),t('10 MIN',-105,-18,44,K),p('M110,-60L90,-120H150','none',14));
exports.S=[
{h:['2027 MEIN YE','4 AADATEIN PAKDO',Y,BG.b],d:u=>g(280,920,1,-4,cal(0,0,1.25,0,'2027','4',R))+emo(u+.5,800,1190,.95,'gussa')},
{h:['WARNA WALLET','PHIR KHAALI!',R,BG.r],d:u=>wal(300,960,1,-4+2*sn(u*3),0)+pop(u,.5,300,740,pill(0,0,-3,'₹0',R,100))+emo(u,800,1190,.95,'dukh')},
{h:['AAKHIRI WAALI','JEB KAATTI HAI!',R,BG.r],d:u=>wal(290,980,.95,-3,1-.8*eo(u/2.4))+fly(u,.3,300,820,1000,720,7,160)+emo(u,800,1190,.95,'darr')},
{h:['1. PEHLE BACHAT','PHIR KHARCH',G,BG.g],d:u=>pig(290,960,1.05,u)+[0,1,2].map(i=>{const q=(u*.9+i/3)%1;return q<.85?coin(265,690+150*q,.8,q*90):''}).join('')+emo(u,800,1190,.95,'khush')},
{h:['₹20,000 KI SALARY?','₹2,000 PEHLE DIN',Y,BG.b],d:u=>card(270,800,.92,-4,'SALARY ₹20,000')+pop(u,.9,270,960,arr(0,0,.55,Y,90))+pop(u,1.2,270,1110,pill(0,0,-2,'₹2,000 ALAG',G,52))+emo(u,800,1190,.95,'idea')},
{h:['2. EMERGENCY FUND','6 MAHINE KA',Y,BG.b],d:u=>[0,1,2,3,4,5].map(i=>pop(u,i*.16-.1,150+(i%3)*155,840+Math.floor(i/3)*200,cal(0,0,.42,0,'MAHINA',''+(i+1),BL))).join('')+man(u,830,1200,.9,'happy',B,'#2D93CC','point')},
{h:['HOSPITAL KA BILL','AUR SEEDHA LOAN!',R,BG.r],d:u=>g(270,930,1,-4,r(-180,-220,360,440,18,W),r(-180,-220,360,96,18,R),t('HOSPITAL',0,-154,62,W),t('BILL',0,-50,80,K),t('₹ ₹ ₹',0,50,80,R),r(-120,100,240,14,6,'#C9D3DE',0),r(-120,136,180,14,6,'#C9D3DE',0))+pop(u,1.2,430,1130,pill(0,0,-6,'LOAN!',R,84))+emo(u,810,1190,.93,'darr')},
{h:['3. PAISE SE PEHLE','SEEKHO',G,BG.b],d:u=>g(280,960,1.05,0,p('M0,-120C-60,-170 -180,-170 -230,-140V120C-180,90 -60,90 0,140C60,90 180,90 230,120V-140C180,-170 60,-170 0,-120Z',CR),p('M0,-120V140','none',9),...[-60,-10,40].flatMap(y=>[p(`M-190,${y}C-140,${y-14} -80,${y-12} -40,${y+6}`,'none',8,'#8FA0B5'),p(`M40,${y+6}C80,${y-12} 140,${y-14} 190,${y}`,'none',8,'#8FA0B5')]))+emo(u,800,1190,.95,'idea')},
{h:['SAMAJH NAHI AATA?','EK RUPAYA BHI NAHI',R,BG.r],d:u=>g(280,930,1,0,c(0,0,170,Y),c(0,0,132,'#FFE98A',7,'#C98500'),t('₹1',0,48,150,K))+pop(u,.9,280,930,X(0,0,2))+emo(u,800,1190,.95,'confuse')},
{h:['4. ROZ KI','10 MINUTE DELIVERY',R,BG.r],d:u=>bike(300+20*sn(u*2),960,1.05,u)+emo(u,820,1190,.93,'lalach')},
{h:['ROZ ₹100','SAAL KE ₹36,500!',R,BG.r],d:u=>{const n=Math.round(36500*eo((u-.5)/1.3)/100)*100;return pop(u,-.1,280,800,pill(0,0,-3,'₹100 x 365',W,68))+g(290,1010,1,0,t('₹'+n.toLocaleString('en-IN'),0,40,140,R))+fly(u,.8,300,1150,1000,760,6,150)+emo(u,820,1190,.9,'shock')}},
{h:['HAFTE MEIN 2 DIN','₹26,000 BACHAO!',G,BG.g],d:u=>['S','M','T','W','T','F','S'].map((a,i)=>pop(u,i*.08-.1,90+i*78,830,g(0,0,1,0,r(-34,-56,68,112,16,i==3||i==6?Y:'#3b4256',8),t(a,0,22,60,i==3||i==6?K:W)))).join('')+pop(u,2.2,310,1060,g(0,0,1+.05*sn(u*7),0,pill(0,0,-2,'+₹26,000',G,88)))+emo(u,830,1200,.9,'khush')},
{h:['IN 4 MEIN SE','KAUN SI CHHOOTTI HAI?',Y,BG.b],d:u=>['BACHAT','FUND','SEEKHNA','DELIVERY'].map((a,i)=>pop(u,i*.14-.1,270,740+i*130,g(0,0,1,i%2?1.5:-1.5,r(-210,-54,420,108,26,[GR,B,O,R][i]),t((i+1)+'. '+a,0,24,64,i==3?W:K)))).join('')+emo(u,800,1190,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'NO. 1','NO. 4')},
{h:['AISE HI SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
