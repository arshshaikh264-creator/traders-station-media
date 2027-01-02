// arshad r138 M
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,phone,K,sn,eo,cl,pop,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo,puff}=require('./emo.cjs'),{pill,slip,waves,fire,plane}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{cal,tile,board,line,arr}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const blast=(x,y,R0,u)=>g(x,y,1,u*12,p('M'+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,q=(i%2?.62:1)*R0*(1+.07*sn(u*11+i*2));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FF7A1A'),p('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=(i%2?.3:.55)*R0*(1+.09*sn(u*13+i));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FFD21F',0));
const town=(x,y,s,u,o=1)=>g(x,y,s,0,c(150,-230,52,'#FFF3C4'),...(o?[blast(-10,-60,200,u),puff(-110,-210-10*sn(u*2),1.5),puff(90,-240+10*sn(u*2.4),1.2)]:[]),...[[-250,120,190],[-120,110,130],[0,120,220],[130,120,160]].map(([a,w,h],i)=>r(a,130-h,w,h,6,['#3B4A7A','#4B5B90','#33406B','#4B5B90'][i])+[0,1].map(k=>r(a+20+k*46,130-h+30,28,34,4,(i+k)%2?'#FFD21F':'#8FA0B5',5)).join('')));
const drum=(x,y,s,q,f=R)=>g(x,y,s,q,r(-90,-130,180,260,20,f),p('M-90,-50H90M-90,50H90','none',8),p('M0,-26C-26,4 -22,30 0,30S26,4 0,-26Z',K,0));
const pump=(x,y,s,q,a)=>g(x,y,s,q,r(-130,-210,260,420,26,R),r(-96,-170,192,130,14,'#0F2A3D',8),t(a,0,-82,64,'#FFD21F'),p('M0,0C-40,46 -34,96 0,96S40,46 0,0Z',Y,9),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',26),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',10,'#8FA0B5'),r(-160,200,320,40,10,'#5b6475'));
const X=Z.X,OK=Z.OK,{gas,cable,crowd}=require('./akit.cjs');
const wifi=(x,y,s,f=W)=>g(x,y,s,0,p('M-130,-20Q0,-140 130,-20','none',34),p('M-130,-20Q0,-140 130,-20','none',18,f),p('M-76,34Q0,-36 76,34','none',34),p('M-76,34Q0,-36 76,34','none',18,f),c(0,86,24,f));
const sea=(u,y)=>g(0,y,1,0,p('M20,0Q'+[...Array(7)].map((_,i)=>`${70+i*92},${(i%2?26:-26)*sn(u*2+i)} ${112+i*92},0`).join('T').replace(/T[^T]*? /g,m=>'T')+'V330H20Z','#1B6FB8',8));
const ship=(x,y,s,q=0)=>g(x,y,s,q,p('M-250,0H250L200,90H-200Z',R),r(-250,-16,500,24,6,W),...[-110,0,110].map(a=>c(a,-50,54,'#E9EEF5')),r(170,-120,62,106,8,CR),r(182,-104,38,26,4,'#8FD3FF',6));
const msg=(x,y,s,q,a,b)=>g(x,y,s,q,r(-240,-110,480,220,40,'#D9FDD3'),t(a,0,-20,66,R),t(b,0,58,50,K));
const mag=(x,y,s,q,u=0)=>g(x,y,s,q,r(-170,-230,340,460,14,W),r(-170,-230,340,110,14,R),t('MAGAZINE',0,-154,62,W),t('2027',0,-20,130,K),p('M-120,50H120M-120,96H120M-120,142H40','none',14,'#B9C4D8'));
const chip=(x,y,s,q)=>g(x,y,s,q,...[-80,-27,27,80].map(a=>r(a-10,-170,20,340,4,'#C9D3DE',7)+r(-170,a-10,340,20,4,'#C9D3DE',7)),r(-126,-126,252,252,22,'#20304F'),r(-80,-80,160,160,14,'#3E6FB0',8),t('CHIP',0,24,64,W));
const bub=(x,y,s,u,a)=>g(x,y,s*(1+.03*sn(u*4)),0,c(0,0,170,'#BFE9FF'),p('M-110,-60Q-80,-120 -20,-130','none',18,W),t(a,0,50,140,K));
const flagm=(x,y,s,u,f1,f2,f3)=>g(x,y,s,0,p('M-150,-170V210','none',26),p('M-150,-170V210','none',12,'#C9D3DE'),...[f1,f2,f3].map((f,i)=>p('M-144,'+(-160+i*64)+'Q-60,'+(-190+i*64+10*sn(u*3))+' 10,'+(-160+i*64)+'T170,'+(-160+i*64)+'V'+(-96+i*64)+'Q90,'+(-66+i*64)+' 10,'+(-96+i*64)+'T-144,'+(-96+i*64)+'Z',f)));
exports.S=[
{s:[['deep_whoosh',0,.35],['riser','trump',.35]],h:['EK MAGAZINE NE PEHLE HI','BATA DIYA THA!',Y,BG.r],d:u=>mag(290,950,1.15,-5+2*sn(u*3))+pop(u,.1,470,720,t('!',0,60,220,R))+me(u+.5,850,1190,.88,'shock')},
{s:[['pop','3',.35]],h:['ABHI BAAKI HAIN','3 KHATRE',R,BG.r],d:u=>pop(u,0,300,960,g(0,0,1.15,0,p('M0,-220L240,200H-240Z',Y),t('3',0,130,250,K)))+me(u,850,1200,.84,'darr')},
{s:[['pop','aggressive',.35]],h:['THE ECONOMIST, NOV 2026','TRUMP AUR AGGRESSIVE',Y,BG.b],d:u=>mag(290,960,1.05,-4)+pop(u,1,300,1130,pill(0,0,-3,'ANDAAZA',Y,80))+me(u,855,1200,.82,'confuse')},
{s:[['deep_whoosh','cuba',.35],['deep_whoosh','iran',.35]],h:['28 DEC: CUBA','NAYA SAAL: IRAN',R,BG.r],d:u=>pop(u,.2,200,860,cal(0,0,.74,-4,'DEC','28'))+pop(u,1.6,440,860,cal(0,0,.74,4,'JAN','1'))+blast(310,1110,110,u)+me(u+.3,860,1200,.8,'darr')},
{s:[['wrong','jaadu',.3],['right','andaaza',.35]],h:['YE JAADU NAHI','EK ANDAAZA THA',G,BG.g],d:u=>g(230,900,1,-20,r(-130,-12,260,24,8,K),r(90,-12,60,24,8,W))+X(230,900,1.2)+pop(u,1,310,1110,pill(0,0,-3,'ANDAAZA',G,84))+me(u,855,1200,.82,'idea')},
{s:[['pop','taiwan',.35],['magic_reveal','90',.35]],h:['1. TAIWAN','90% ADVANCED CHIPS',Y,BG.b],d:u=>chip(290,920,1.2,3*sn(u*2))+pop(u,1.4,300,1170,pill(0,0,-3,'~90% YAHIN',Y,76))+me(u,860,1200,.8,'shock')},
{s:[['cash_register','mehnge',.35]],h:['WAHAN GADBAD','PHONE, LAPTOP MEHNGE',R,BG.r],d:u=>phone(190,940,.72,-5,t('₹',0,60,200,G))+g(450,990,1,3,r(-130,-120,260,180,14,'#3b4256'),r(-112,-102,224,144,8,'#8FD3FF'),p('M-170,66H170L190,100H-190Z','#8FA0B5'))+arr(450,770,.8,R,-90)+me(u,865,1200,.78,'dukh')},
{s:[['pop','bulbula',.35],['swish_zoom','ulti',.35]],h:['2. AI KA BULBULA','BHARAT MEIN ULTA HUA',Y,BG.b],d:u=>bub(300,930+14*sn(u*2),1.15,u,'AI')+me(u,855,1200,.82,'confuse')},
{s:[['deep_whoosh','gire',.35],['cash_register','dedh',.35]],h:['VIDESHI PAISA AAYA','₹1.5 LAKH CRORE+',G,BG.g],d:u=>flagm(300,900,1,u,'#FF9933','#FFFFFF','#138808')+[0,1,2].map(i=>pop(u,.8+i*.3,180+i*120,1150,note(0,0,1,-8+i*8))).join('')+me(u,860,1200,.82,'khush')},
{s:[['deep_whoosh','karz',.35],['riser','5',.35]],h:['3. SARKARON KA KARZ','AMERICA: 5% KE UPAR',R,BG.r],d:u=>board(300,940,.9,-2,line(u,[1,1.6,1.4,2.3,2.9,2.7,3.8,4.6],-250,-150,500,270,R,1.6))+pop(u,1.5,300,1180,pill(0,0,-3,'5% +',R,92))+me(u+.3,860,1200,.8,'shock')},
{s:[['wrong','rupaya',.3],['deep_whoosh','lamba',.35]],h:['RUPAYA DAB SAKTA HAI','EMI KA INTEZAAR LAMBA',R,BG.r],d:u=>coin(210,880,2,10*sn(u*3))+arr(400,880,.9,R,90)+pop(u,1.6,300,1130,tile(0,0,.85,-3,'EMI','WAIT...',Y,420))+me(u,860,1200,.82,'dukh')},
{s:[['pop','bada',.35]],h:['SABSE BADA KHATRA','KAUN SA?',Y,BG.y],d:u=>[['1. CHIPS',B],['2. AI',Y],['3. KARZ',R]].map((q,i)=>pop(u,i*.3,300,800+i*170,pill(0,0,i%2?2:-2,q[0],q[1],86))).join('')+me(u,855,1200,.84,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'1, 2','YA 3?')},
{s:[['magic_reveal',.1,.3]],h:['AISE HI SAMAJHNA HAI?','FOLLOW KARO!',G,BG.g],d:fol}];
