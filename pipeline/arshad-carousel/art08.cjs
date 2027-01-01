// drawings of a08 (own cartoon pictures, drawn in code): node art08.cjs
const T0='/tmp/claude-0/s/218940710459/scratchpad/toon/';const {g,p,r,c,t,tube,burst,coin,note,lock,K}=require(T0+'toon.cjs'),{X,OK,wh,arrow,man,phone,jar,cal,paper,ln,wallet,bag}=require(T0+'s2.cjs').k;
const fs=require('fs'),{chromium}=require('playwright');const F=T0+'f/node_modules/@fontsource/baloo-2/files/',b=f=>fs.readFileSync(F+f).toString('base64');
const Y='#FFC21A',YD='#E09A00',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',V='#B79CFF',O='#FFB03A',W='#fff';
const hd=(x,y,q,f)=>g(x,y,1,q,p('M-34,-40L40,0L-34,40Z',f));

const T_=(x,y,a,z=60,f=W)=>t(a,x,y,z,f);
const atm=(x,y,s,q=0,f=B,sc='ATM',off=0)=>g(x,y,s,q,r(-150,-230,300,460,26,f),r(-150,-230,300,78,26,off?'#8892A6':BL),t(off?'BAND':'ATM',0,-172,58,W),r(-112,-130,224,140,14,off?'#3a4152':'#0F2A3D'),t(off?'X':'₹',0,-28,96,off?R:GR),r(-112,34,130,70,10,'#E5E9F2'),...[0,1,2,3,4,5].map(i=>r(-102+(i%3)*40,44+(i>>1>0&&i>2?28:0),30,20,4,K,0)),r(44,40,72,18,8,K,0),r(-90,138,180,44,10,K,0),off?'':note(0,176,.72,0)),BL='#2F7BFF';
const dude=(x,y,s,k,f=GR,d='#38B544')=>man(x,y,s,k,f,d,'none');
const upi=(x,y,s,q=0)=>phone(x,y,s,q,t('UPI',0,-90,92,BL),t('₹20',0,10,110,K),r(-100,60,200,70,20,GR,7),t('PAID',0,112,54,K));
const bars=[['SBI',64980,BL],['HDFC',20761,R],['AXIS',12583,'#B0246B'],['ICICI',12190,O],['BoB',11634,'#FF7A1A']];
const A={
at_cover:[950,()=>atm(300,430,1.35,-4)+atm(640,470,1.05,3,'#C9D3DE','',1)+g(640,300,1,0,X(0,120,1.5))+dude(900,640,1.05,'sad')],
at_num:[590,()=>atm(190,310,1.05,-3)+wh('77,117',690,190,120,W,-2)+arrow(690,262,690,350,R)+wh('71,040',690,480,150,R,-2)],
at_where:[590,()=>atm(190,310,1.05,-3,'#C9D3DE','',1)+r(440,90,560,170,30,'#3a1420',10)+T_(720,160,'BANK SE DOOR',54)+T_(720,232,'-6,717',80,R)+r(440,310,560,170,30,'#123a22',10)+T_(720,380,'BRANCH KE ANDAR',54)+T_(720,452,'BADHE',80,G)],
at_why:[590,()=>upi(230,330,.8,-6)+T_(520,340,'>',150,Y)+atm(780,310,1.05,4,'#C9D3DE','',1)],
at_top:[590,()=>bars.map(([n,v,f],i)=>T_(150,112+i*104,n,64)+r(260,64+i*104,Math.round(v/64980*620),64,14,f,9)+T_(260+Math.round(v/64980*620)+(i?110:-110),114+i*104,v.toLocaleString('en-IN'),54,W)).join('')],
at_cash:[590,()=>note(260,200,1.9,-8)+note(300,300,1.9,2)+note(260,400,1.9,-4)+dude(800,330,1.1,'smile')],
at_do:[590,()=>dude(210,330,.92,'smile')+[['1','APNA NAZDEEKI ATM DEKHO',B],['2','THODA CASH PAAS RAKHO',Y],['3','MUFT LIMIT YAAD RAKHO',GR]].map((q,i)=>g(700,155+i*120,1,0,r(-290,-48,640,96,26,q[2],9),c(-290,0,54,W,9),t(q[0],-290,24,70,K),t(q[1],46,15,40,K))).join('')],
at_end:[590,()=>atm(250,310,1.1,-4)+wh('SAVE!',760,330,170,Y,-3)]};
(async()=>{const B2=await chromium.launch();for(const[n,[h,f]]of Object.entries(A)){const P=await B2.newPage({viewport:{width:1080,height:h},deviceScaleFactor:3});await P.setContent(`<meta charset=utf8><style>@font-face{font-family:Ba;font-weight:800;src:url(data:font/woff2;base64,${b('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+20A0-20C0}@font-face{font-family:Ba;font-weight:800;src:url(data:font/woff2;base64,${b('baloo-2-latin-800-normal.woff2')});unicode-range:U+0000-00FF}*{margin:0}body{background:radial-gradient(70% 70% at 50% 50%,#17305a,#070d1c)}</style><svg width="1080" height="${h}">${n=='at_cover'?f():g(100,30,.81,0,f())}</svg>`);await P.evaluate(()=>document.fonts.ready);await P.screenshot({path:__dirname+'/img/'+n+'.png'});await P.close()}await B2.close()})();
