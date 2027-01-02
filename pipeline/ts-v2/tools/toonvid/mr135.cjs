// arshad r135 M
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,phone,K,sn,eo,cl,pop,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo,puff}=require('./emo.cjs'),{pill,slip,waves,fire,plane}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{cal,tile,board,line,arr}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const blast=(x,y,R0,u)=>g(x,y,1,u*12,p('M'+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,q=(i%2?.62:1)*R0*(1+.07*sn(u*11+i*2));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FF7A1A'),p('M'+Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=(i%2?.3:.55)*R0*(1+.09*sn(u*13+i));return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join('L')+'Z','#FFD21F',0));
const town=(x,y,s,u,o=1)=>g(x,y,s,0,c(150,-230,52,'#FFF3C4'),...(o?[blast(-10,-60,200,u),puff(-110,-210-10*sn(u*2),1.5),puff(90,-240+10*sn(u*2.4),1.2)]:[]),...[[-250,120,190],[-120,110,130],[0,120,220],[130,120,160]].map(([a,w,h],i)=>r(a,130-h,w,h,6,['#3B4A7A','#4B5B90','#33406B','#4B5B90'][i])+[0,1].map(k=>r(a+20+k*46,130-h+30,28,34,4,(i+k)%2?'#FFD21F':'#8FA0B5',5)).join('')));
const drum=(x,y,s,q,f=R)=>g(x,y,s,q,r(-90,-130,180,260,20,f),p('M-90,-50H90M-90,50H90','none',8),p('M0,-26C-26,4 -22,30 0,30S26,4 0,-26Z',K,0));
const pump=(x,y,s,q,a)=>g(x,y,s,q,r(-130,-210,260,420,26,R),r(-96,-170,192,130,14,'#0F2A3D',8),t(a,0,-82,64,'#FFD21F'),p('M0,0C-40,46 -34,96 0,96S40,46 0,0Z',Y,9),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',26),p('M130,-90H180Q206,-90 206,-60V90Q206,130 170,130','none',10,'#8FA0B5'),r(-160,200,320,40,10,'#5b6475'));
// a big round bomb (cartoon), points down
const bomb=(x,y,s,q,a)=>g(x,y,s,q,p('M-60,-190L-120,-270H120L60,-190Z','#5b6475'),p('M0,-280V-190','none',10),p('M-110,-190H110V80C110,170 50,230 0,250C-50,230 -110,170 -110,80Z','#6E8B4A'),p('M-110,-120H110','none',14,Y),a?t(a,0,40,64,W):'');
const jet=(x,y,s,q)=>g(x,y,s,q,p('M-40,-20L-150,120L-110,126L-10,50ZM-20,-50L40,-190L74,-184L60,-40Z','#C9D3DE'),p('M-230,-10C-230,-50 120,-70 220,-20C250,0 230,40 180,40H-200C-230,40 -230,10 -230,-10Z',W),p('M-220,-20L-270,-120L-216,-116L-150,-34Z',BL),...[0,1,2,3,4].map(i=>c(-100+i*52,-6,13,'#8FD3FF',6)));
const rocket=(x,y,s,q,u)=>g(x,y,s,q,fire(0,150,.8,u),p('M-34,-120C-30,-180 0,-220 0,-220S30,-180 34,-120V120H-34Z',W),p('M-34,-120C-30,-180 0,-220 0,-220S30,-180 34,-120Z',R),p('M-34,60L-76,130H-34ZM34,60L76,130H34Z',R));
const jar=require('./pkit.cjs').jar,form=require('./pkit.cjs').form,X=Z.X,OK=Z.OK;
const cam=(x,y,s,q,a,f=BL)=>phone(x,y,s,q,t(a,0,0,64,f));
const dol=(x,y,s,a='$',f=G)=>g(x,y,s,0,c(0,0,130,f),c(0,0,104,'none',8,'#ffffff88'),t(a,0,58,170,f==Y?K:W));
const guard=(u,x,y,s)=>Z.man(u,x,y,s,'smile','#33406B','#262F52','none',2)+pill(x,y-262*s,-2,'RBI',Y,64);
exports.S=[
{s:[['deep_whoosh',0,.35],['vine_boom','paar?',.4]],h:['EK DOLLAR','₹100 KE PAAR?',R,BG.r],d:u=>dol(290,930+10*sn(u*4),1.25)+pill(300,1185,-3,'= ₹100 ?',Y,92)+me(u+.5,810,1190,.92,'shock')},
{s:[['pop','kitne',.4]],h:['PICHHLI BAAR','KITNE PAAS PAHUNCHA?',Y,BG.b],d:u=>board(320,930,.95,-2,p('M-270,-150H270','none',9,R),t('₹100',-200,-160,52,R),line(u+.1,[91,92,93.5,92.8,95,96.9],-260,-110,500,230,'#FFD21F',1.6))+me(u,850,1200,.8,'confuse')},
{s:[['pop','₹94',.45]],h:['ABHI EK DOLLAR','KAREEB ₹94',Y,BG.b],d:u=>dol(220,930,.9)+t('=',400,965,130,W)+pop(u,1,310,1170,pill(0,0,-3,'₹94',Y,130))+me(u,830,1200,.86,'idea')},
{s:[['pop','₹91',.45]],h:['JUNG SE PEHLE','₹91 THA',G,BG.g],d:u=>cal(290,860,.9,-5,'FEB 2026','27')+pop(u,1,300,1150,pill(0,0,3,'₹91',G,130))+me(u,830,1200,.86,'khush')},
{s:[['cash_register','₹97',.45]],h:['JULY 2026 MEIN','₹97 KE PAAS!',R,BG.r],d:u=>cal(230,850,.75,-5,'JULY','23',R)+g(470,960,1,0,arr(0,0,1.3,R,-90))+pill(290,1150,-3,'₹'+(91+5.9*eo((u-.2)/1.4)).toFixed(1),R,120)+me(u,840,1200,.84,'shock')},
{s:[['pop','door',.35],['wrong','pakka',.3]],h:['₹100 DOOR NAHI','PAR PAKKA BHI NAHI',Y,BG.y],d:u=>p('M90,1180H560','none',16,W)+[['91',110],['94',260],['97',410],['100',530]].map(([a,x],i)=>c(x,1180,20,i==3?R:Y)+t('₹'+a,x,1120,46,i==3?R:W)).join('')+dol(260+150*eo(u/1.2)+10*sn(u*3),950,.65)+me(u,840,1200,.82,'confuse')},
{s:[['deep_whoosh','tel',.35],['cash_register','zyada',.4]],h:['TEL MEHNGA, TOH','ZYADA DOLLAR CHAHIYE',Y,BG.b],d:u=>drum(210,1030,1.15,-4)+[0,1,2].map(i=>pop(u,1.6+i*.3,450,1130-i*130,dol(0,0,.48))).join('')+me(u,840,1200,.82,'darr')},
{s:[['pop','maang',.35],['sad','rupaya',.4]],h:['DOLLAR KI MAANG BADHI','RUPAYA GIRA',R,BG.r],d:u=>dol(190,960-70*eo(u/1),.85)+dol(440,960+120*eo((u-1.2)/.8),.85,'₹',Y)+pop(u,.4,190,1140,arr(0,0,.9,G,-90))+pop(u,1.5,440,820,arr(0,0,.9,R,90))+me(u,850,1200,.78,'dukh')},
{s:[['pop','phone,',.35],['pop','petrol,',.35],['pop','padhaai,',.35]],h:['PHONE, PETROL, PADHAAI','SAB PAR DABAAV',R,BG.y],d:u=>pop(u,.3,180,870,phone(0,0,.5,-5,t('₹+',0,10,90,R)))+pop(u,.9,420,880,pump(0,0,.55,0,'₹+'))+pop(u,1.5,290,1160,tile(0,0,.75,-3,'VIDESH KI','PADHAAI',BL,440))+me(u,840,1200,.84,'darr')},
{s:[['pop','rbi,',.4],['right','dheemi',.35]],h:['RBI CHUP NAHI BAITHTA','GIRAAVAT DHEEMI KARTA',G,BG.g],d:u=>guard(u,280,1190,.95)+Z.fly(u,1,330,1000,820,760,5,120)+me(u,840,1200,.82,'khush')},
{s:[['magic_reveal','waapas',.4]],h:['SAAL KE END TAK','WAAPAS ₹94 KE PAAS',G,BG.b],d:u=>board(320,900,.95,-2,line(u+.1,[91,92.4,95,96.9,96,95.1,94.4,93.7],-260,-150,500,290,'#2EDB4E',1.6))+pop(u,1.5,320,1175,pill(0,0,-3,'₹93.7',G,86))+me(u,860,1210,.76,'khush')},
{s:[['wrong','mat',.35]],h:['DAR MEIN DOLLAR KE','PEECHE MAT BHAAGO',R,BG.r],d:u=>dol(190+20*sn(u*5),880,.8)+stop(330,1090,.72,-4,'RUKO','ZARA')+me(u,840,1200,.84,'gussa')},
{s:[['pop','lagta',.4]],h:['TUMHEIN KYA LAGTA HAI','₹100 PAAR HOGA?',Y,BG.y],d:u=>dol(290,930,1.1)+pill(300,1170,-3,'₹100 ?',Y,96)+me(u,810,1190,.92,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HOGA','NAHI')},
{s:[['magic_reveal',.1,.3]],h:['AISE SAMAJHNA HAI?','FOLLOW KARO!',G,BG.g],d:fol}];
