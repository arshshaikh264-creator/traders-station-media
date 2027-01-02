// arshad r136 M
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,phone,K,sn,eo,cl,pop,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo,puff}=require('./emo.cjs'),{pill,slip,waves,fire,plane}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{cal,tile,board,line,arr}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const blast=(x,y,R0,u)=>g(x,y,1,u*12,p('M'+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,q=(i%2?.62:1)*R0*(1+.07*sn(u*11+i*2));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FF7A1A'),p('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=(i%2?.3:.55)*R0*(1+.09*sn(u*13+i));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FFD21F',0));
const town=(x,y,s,u,o=1)=>g(x,y,s,0,c(150,-230,52,'#FFF3C4'),...(o?[blast(-10,-60,200,u),puff(-110,-210-10*sn(u*2),1.5),puff(90,-240+10*sn(u*2.4),1.2)]:[]),...[[-250,120,190],[-120,110,130],[0,120,220],[130,120,160]].map(([a,w,h],i)=>r(a,130-h,w,h,6,['#3B4A7A','#4B5B90','#33406B','#4B5B90'][i])+[0,1].map(k=>r(a+20+k*46,130-h+30,28,34,4,(i+k)%2?'#FFD21F':'#8FA0B5',5)).join('')));
const drum=(x,y,s,q,f=R)=>g(x,y,s,q,r(-90,-130,180,260,20,f),p('M-90,-50H90M-90,50H90','none',8),p('M0,-26C-26,4 -22,30 0,30S26,4 0,-26Z',K,0));
const pump=(x,y,s,q,a)=>g(x,y,s,q,r(-130,-210,260,420,26,R),r(-96,-170,192,130,14,'#0F2A3D',8),t(a,0,-82,64,'#FFD21F'),p('M0,0C-40,46 -34,96 0,96S40,46 0,0Z',Y,9),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',26),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',10,'#8FA0B5'),r(-160,200,320,40,10,'#5b6475'));
// a big round bomb (cartoon), points down
const X=Z.X,OK=Z.OK,{gas,cable,crowd}=require('./akit.cjs');
const wifi=(x,y,s,f=W)=>g(x,y,s,0,p('M-130,-20Q0,-140 130,-20','none',34),p('M-130,-20Q0,-140 130,-20','none',18,f),p('M-76,34Q0,-36 76,34','none',34),p('M-76,34Q0,-36 76,34','none',18,f),c(0,86,24,f));
const sea=(u,y)=>g(0,y,1,0,p('M20,0Q'+[...Array(7)].map((_,i)=>`${70+i*92},${(i%2?26:-26)*sn(u*2+i)} ${112+i*92},0`).join('T').replace(/T[^T]*? /g,m=>'T')+'V330H20Z','#1B6FB8',8));
const ship=(x,y,s,q=0)=>g(x,y,s,q,p('M-250,0H250L200,90H-200Z',R),r(-250,-16,500,24,6,W),...[-110,0,110].map(a=>c(a,-50,54,'#E9EEF5')),r(170,-120,62,106,8,CR),r(182,-104,38,26,4,'#8FD3FF',6));
const msg=(x,y,s,q,a,b)=>g(x,y,s,q,r(-240,-110,480,220,40,'#D9FDD3'),t(a,0,-20,66,R),t(b,0,58,50,K));
exports.S=[
{s:[['deep_whoosh',0,.35],['vine_boom','khatam?',.35]],h:['INTERNET BAND?','LPG KHATAM?',R,BG.r],d:u=>g(200,880,1,0,wifi(0,0,1),X(0,10,.9))+gas(430,1080,.95,5*sn(u*4))+me(u+.5,840,1190,.9,'shock')},
{s:[['pop','saboot',.4]],h:['YE DARR SACH HAI?','SABOOT DEKHO',Y,BG.b],d:u=>msg(300,860,1,-3+2*sn(u*3),'DANGER!','INTERNET BAND')+pop(u,.9,300,1130,pill(0,0,-3,'SACH KYA?',Y,84))+me(u,850,1200,.82,'confuse')},
{s:[['deep_whoosh','cables',.35],['pop','sach',.35]],h:['CABLE KAATNE KI','DHAMKI: SACH HAI',R,BG.b],d:u=>cable(300,900,.95,u)+pop(u,1,300,1130,pill(0,0,-3,'DHAMKI AAYI',R,76))+me(u,850,1200,.8,'darr')},
{s:[['magic_reveal','1',.35]],h:['IN CABLES MEIN','DUNIYA KA 1% SE KAM',G,BG.g],d:u=>c(300,960,210,'#33406B')+p('M300,960V750A210,210 0 0 1 326,752Z',Y)+pop(u,.9,300,960,t('< 1%',0,40,130,W))+me(u,850,1200,.8,'khush')},
{s:[['pop','slow',.35],['wrong','saboot',.3]],h:['GULF MEIN SLOW','POORI DUNIYA? NAHI',Y,BG.y],d:u=>wifi(300,900,1.25,[Y,W][(u*3|0)%2])+pop(u,.8,300,1150,pill(0,0,-3,'THODA SLOW',Y,80))+me(u,850,1200,.82,'idea')},
{s:[['deep_whoosh',0,.35]],h:['AB LPG','YAHAN KHATRA ASLI HAI',R,BG.r],d:u=>gas(300,1000,1.45,5*sn(u*5))+me(u+.4,840,1190,.9,'darr')},
{s:[['pop','aadhi',.35],['swish_zoom','raaste',.35]],h:['AADHI SE ZYADA LPG','BAAHAR SE AATI HAI',Y,BG.b],d:u=>ship(300+26*sn(u*1.2),960,.98,2*sn(u*2))+r(20,1040,570,120,10,'#1B6FB8',8)+p('M40,1084Q90,1060 140,1084T240,1084T340,1084T440,1084T560,1084','none',10,'#8FD3FF')+pop(u,1.2,220,800,gas(0,0,.5))+me(u,850,1200,.8,'confuse')},
{s:[['wrong','25',.35]],h:['PICHHLE SAAL STOCK','SIRF 25 DIN KA',R,BG.r],d:u=>cal(290,880,1.05,-4,'STOCK','25',R)+pop(u,1.5,300,1160,pill(0,0,-3,'DIN BACHE',R,80))+me(u,840,1200,.84,'shock')},
{s:[['right','ruki',.35],['pop','badha',.35]],h:['PHIR BHI SUPPLY','RUKI NAHI',G,BG.g],d:u=>[0,1,2].map(i=>pop(u,.2+i*.35,130+i*170,1030,gas(0,0,.72,0,[R,BL,O][i]))).join('')+pop(u,1.5,300,830,OK(0,0,.8))+me(u,860,1210,.76,'khush')},
{s:[['wrong','jama',.3],['pop','booking,',.35]],h:['CYLINDER JAMA NAHI','BOOKING TIME PAR',G,BG.b],d:u=>phone(290,960,1,-4,t('GAS',0,-90,90,Y),pop(u,.8,0,30,r(-120,-46,240,92,20,G)+t('BOOK',0,26,74,K)))+me(u,840,1200,.84,'idea')},
{s:[['swish_zoom','message,',.35],['wrong','mat',.3]],h:['BINA JAANCHE','FORWARD MAT KARO',R,BG.r],d:u=>msg(300,880,.95,-3,'DANGER!','SABKO BHEJO')+stop(300,1110,.62,4,'RUKO','ZARA')+me(u,850,1200,.84,'gussa')},
{s:[['pop','message',.35]],h:['TUMHARE PAAS AISA','MESSAGE AAYA?',Y,BG.y],d:u=>phone(290,980,1.05,-4,t('?',0,70,260,Y))+me(u,820,1190,.9,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{s:[['magic_reveal',.1,.3]],h:['AISE SACH JAANNA HAI?','FOLLOW KARO!',G,BG.g],d:fol}];
