// drawings of a07 (own cartoon pictures, drawn in code): node art07.cjs
const T0='/tmp/claude-0/s/218940710459/scratchpad/toon/';const {g,p,r,c,t,tube,burst,coin,note,lock,K}=require(T0+'toon.cjs'),{X,OK,wh,arrow,man,phone,jar,cal,paper,ln,wallet,bag}=require(T0+'s2.cjs').k;
const fs=require('fs'),{chromium}=require('playwright');const F=T0+'f/node_modules/@fontsource/baloo-2/files/',b=f=>fs.readFileSync(F+f).toString('base64');
const Y='#FFC21A',YD='#E09A00',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',V='#B79CFF',O='#FFB03A',W='#fff';
const hd=(x,y,q,f)=>g(x,y,1,q,p('M-34,-40L40,0L-34,40Z',f));

const T_=(x,y,a,z=60,f=W)=>t(a,x,y,z,f);
const open=(x,y,s,q=0,f=GR)=>g(x,y,s,q,p('M-58,0V-72C-58,-160 58,-160 58,-72V-50','none',46),p('M-58,0V-72C-58,-160 58,-160 58,-72V-50','none',28,'#C9D3DE'),r(-98,-14,196,158,26,f),c(0,50,24,K,0),r(-9,54,18,50,6,K,0));
const share=(x,y,s,q=0,f='#FFF6DF')=>g(x,y,s,q,r(-110,-74,220,148,14,f),r(-94,-58,188,116,8,'none',5,'#B08A3C'),t('SHARE',0,20,58,K));
const crate=(x,y,s,...k)=>g(x,y,s,0,r(-230,-120,460,300,20,'#C98445'),r(-250,-150,500,60,14,'#8A4B22'),p('M-210,20H210M-210,100H210','none',8,'#8A4B22'),...k);
const boss=(x,y,s)=>man(x,y,s,'smile','#4B5263','#363C4A','none');
const tap=(x,y,s)=>g(x,y,s,0,p('M-160,-60H60Q130,-60 130,10V60H50V20H-160Z','#C9D3DE'),r(-60,-140,40,84,8,'#8892A6'),r(-110,-160,140,34,14,R),r(40,56,100,30,8,'#8892A6'));
const A={
lk_cover:[950,()=>crate(330,640,1.15,K&&lock(0,60,1.05,0))+share(150,410,.8,-14)+share(330,350,.85,3)+share(520,410,.8,14)+wh('CLICK!',540,190,170,Y,-3)+open(830,600,1.5,8)+burst(830,330,-80,Y,5,50,50)],
lk_what:[590,()=>boss(180,350,.85)+share(560,180,1.1,-4)+lock(560,330,1.05,0)+cal(880,270,.95,5,'ROKO','30-180',96)+T_(890,520,'DIN*',56)],
lk_size:[590,()=>open(170,330,1.35,-8)+wh('142',640,250,240,Y,-3)+T_(640,330,'COMPANIES',78)+wh('₹9.5 LAKH CR',690,490,104,G)+share(930,150,.7,12)+share(945,350,.7,-10)],
lk_nse:[590,()=>cal(220,320,1.15,-5,'MARCH','24',240)+wh('222 CR',760,240,150,Y,3)+T_(760,330,'NSE KE SHARES',70)+share(560,470,.8,-6)+share(760,470,.8,4)+share(960,470,.8,-3)],
lk_not:[590,()=>open(220,260,1.3,-6)+T_(220,560,'KHULA',80,GR)+g(540,300,1,0,p('M-70,-36H70M-70,36H70','none',46),p('M-70,-36H70M-70,36H70','none',26,W),p('M50,-100L-50,100','none',46),p('M50,-100L-50,100','none',26,R))+share(850,220,1.2,5)+coin(740,350,1.1)+coin(850,370,1.1)+coin(960,350,1.1)+T_(850,560,'BIKA',80,R)],
lk_price:[590,()=>tap(260,210,1.0)+share(395,350,.62,-10)+share(360,440,.62,6)+share(430,520,.62,-4)+T_(150,430,'ZYADA',60)+T_(150,495,'MAAL',60)+p('M560,140L680,200L780,170L980,420','none',46)+p('M560,140L680,200L780,170L980,420','none',26,R)+hd(996,440,50,R)+wh('?',620,480,230,Y,-6)],
lk_do:[590,()=>man(210,330,.92,'smile',GR,'#38B544','none')+[['1','LOCK-IN DATE DEKHO',B],['2','SHARE KISKE PAAS?',Y],['3','JALDI MAT KARO',GR]].map((q,i)=>g(700,155+i*120,1,0,r(-270,-48,600,96,26,q[2],9),c(-270,0,54,W,9),t(q[0],-270,24,70,K),t(q[1],52,16,46,K))).join('')],
lk_end:[590,()=>cal(270,310,1.2,-5,'MARCH','31',220)+open(800,270,1.25,8)+wh('SAVE!',800,570,120,Y,-3)]};
(async()=>{const B2=await chromium.launch();for(const[n,[h,f]]of Object.entries(A)){const P=await B2.newPage({viewport:{width:1080,height:h},deviceScaleFactor:3});await P.setContent(`<meta charset=utf8><style>@font-face{font-family:Ba;font-weight:800;src:url(data:font/woff2;base64,${b('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+20A0-20C0}@font-face{font-family:Ba;font-weight:800;src:url(data:font/woff2;base64,${b('baloo-2-latin-800-normal.woff2')});unicode-range:U+0000-00FF}*{margin:0}body{background:radial-gradient(70% 70% at 50% 50%,#17305a,#070d1c)}</style><svg width="1080" height="${h}">${n=='lk_cover'?f():g(100,30,.81,0,f())}</svg>`);await P.evaluate(()=>document.fonts.ready);await P.screenshot({path:__dirname+'/img/'+n+'.png'});await P.close()}await B2.close()})();
