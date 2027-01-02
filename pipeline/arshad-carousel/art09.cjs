// drawings of a09 (own cartoon pictures, drawn in code): node art09.cjs
const T0='/tmp/claude-0/s/218940710459/scratchpad/toon/';const {g,p,r,c,t,tube,burst,coin,note,lock,K}=require(T0+'toon.cjs'),{X,OK,wh,arrow,man,phone,jar,cal,paper,ln,wallet,bag}=require(T0+'s2.cjs').k;
const fs=require('fs'),{chromium}=require('playwright');const F=T0+'f/node_modules/@fontsource/baloo-2/files/',b=f=>fs.readFileSync(F+f).toString('base64');
const Y='#FFC21A',YD='#E09A00',R='#FF3B30',G='#35F01A',GR='#5EE66B',B='#4FC3FF',V='#B79CFF',O='#FFB03A',W='#fff';
const hd=(x,y,q,f)=>g(x,y,1,q,p('M-34,-40L40,0L-34,40Z',f));

const T_=(x,y,a,z=60,f=W)=>t(a,x,y,z,f);
const BL='#2F7BFF',dude=(x,y,s,k,f=GR,d='#38B544')=>man(x,y,s,k,f,d,'none');
const pb=(x,y,s,q=0,web=1)=>g(x,y,s,q,r(-200,-260,400,520,26,'#3568A8'),r(-200,-260,46,520,20,'#1F4272'),p('M-40,-120L30,-170L100,-120Z',Y),r(-34,-112,20,70,4,Y,7),r(20,-112,20,70,4,Y,7),r(74,-112,20,70,4,Y,7),r(-50,-40,160,22,4,Y,7),t('BANK',30,70,76,W),t('PASSBOOK',30,140,54,W),web?[-210,-90,30].map((a,i)=>'<path d="M200,'+(a-40)+' Q'+(60-i*30)+','+(a+60)+' '+(-20+i*30)+',-260 M200,'+a+' Q120,'+(a+30)+' 90,-260" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/>').join(''):'');
const zz=(x,y,z=90,f=W)=>t('Z',x,y,z*1.4,f)+t('Z',x+z*.8,y-z*.8,z,f)+t('Z',x+z*1.35,y-z*1.4,z*.7,f);
const vault=(x,y,s,q=0)=>g(x,y,s,q,r(-210,-210,420,420,40,'#7D8AA0'),r(-170,-170,340,340,26,'#4A566B'),c(0,0,104,'#A9B5C8'),c(0,0,56,'#4A566B'),...[0,60,120].map(a=>'<rect x="-120" y="-11" width="240" height="22" rx="11" fill="#FFC21A" stroke="'+K+'" stroke-width="8" transform="rotate('+a+')"/>'),c(0,0,26,Y),r(-236,-130,34,70,8,'#5b677c'),r(-236,60,34,70,8,'#5b677c'));
const box=(x,y,w,h,f,a,b,cA=K,cB=K)=>r(x,y,w,h,28,f,10)+T_(x+w/2,y+h*.34+14,a,54,cA)+T_(x+w/2,y+h*.72+16,b,64,cB);
const list=q=>q.map((z,i)=>g(700,155+i*120,1,0,r(-290,-48,640,96,26,z[1],9),c(-236,0,34,W,7),t(String(i+1),-236,18,50,K),t(z[0],40,16,44,K))).join('');
const A={
at9_cover:[950,()=>pb(360,500,1.35,-8)+zz(620,300,110)+dude(860,640,1.05,'worried')],
at9_num:[590,()=>vault(210,310,.92,-3)+wh('54 CRORE',735,210,120,W,-2)+T_(735,300,'SOYE HUE ACCOUNT',58,W)+wh('₹1.93 LAKH CR',735,440,88,Y,-2)],
at9_why:[590,()=>g(250,320,1,-5,r(-170,-190,340,380,30,W),r(-170,-190,340,92,30,R),t('CALENDAR',0,-124,52,W),t('2',0,80,230,K),t('SAAL',0,150,76,R))+arrow(470,320,590,320,Y)+pb(800,310,.9,6)+zz(900,120,46)],
at9_where:[590,()=>box(70,90,450,400,BL,'SARKARI BANK','₹1.69 LAKH CR',W,W)+box(560,90,450,400,GR,'GRAMEEN BANK','₹24,027 CR')],
at9_safe:[590,()=>vault(250,310,1.05,-3)+OK(430,160,1.3)+note(720,200,1.5,-6)+note(760,300,1.5,4)+note(720,400,1.5,-3)],
at9_wake:[590,()=>dude(210,330,.92,'smile')+list([['BRANCH JAO',B],['AADHAAR, PAN DIKHAO',Y],['FORM BHARO, CHALU',GR]])],
at9_home:[590,()=>dude(190,330,.9,'smile',Y,YD)+pb(520,320,.85,-7)+pb(700,330,.85,2)+pb(880,320,.85,9)],
at9_end:[590,()=>pb(250,310,1.05,-6,0)+OK(430,160,1.2)+wh('SAVE!',760,330,170,Y,-3)]};
(async()=>{const B2=await chromium.launch();for(const[n,[h,f]]of Object.entries(A)){const P=await B2.newPage({viewport:{width:1080,height:h},deviceScaleFactor:3});await P.setContent(`<meta charset=utf8><style>@font-face{font-family:Ba;font-weight:800;src:url(data:font/woff2;base64,${b('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+20A0-20C0}@font-face{font-family:Ba;font-weight:800;src:url(data:font/woff2;base64,${b('baloo-2-latin-800-normal.woff2')});unicode-range:U+0000-00FF}*{margin:0}body{background:radial-gradient(70% 70% at 50% 50%,#17305a,#070d1c)}</style><svg width="1080" height="${h}">${n=='at9_cover'?f():g(100,30,.81,0,f())}</svg>`);await P.evaluate(()=>document.fonts.ready);await P.screenshot({path:__dirname+'/img/'+n+'.png'});await P.close()}await B2.close()})();
