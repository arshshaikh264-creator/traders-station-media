// arshad r133 M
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
const bar=(x,y,s,q=0,a='SONA')=>g(x,y,s,q,p('M-150,70L-110,-50H110L150,70Z',Y),p('M-110,-50L-80,-80H140L110,-50Z','#FFE27A'),p('M110,-50L140,-80L180,40L150,70Z','#E09A00'),t(a,0,34,72,K));
const hill=(x,y,s,...k)=>g(x,y,s,0,p('M-300,180L-90,-170L0,-60L90,-210L300,180Z','#8A6B4B'),p('M-90,-170L-136,-94L-88,-110L-52,-122ZM90,-210L40,-112L92,-136L140,-126Z',W,7),...k);
exports.S=[
{s:[['deep_whoosh',0,.35],['vine_boom','nuclear',.4]],h:['KYA IRAN PAR','NUCLEAR BOMB GIREGA?',R,BG.r],d:u=>phone(285,960,1.05,-5,c(0,-60,70,Y)+p('M0,-60m-16,0a16,16 0 1 0 32,0a16,16 0 1 0 -32,0',K,0)+[0,120,240].map(a=>g(0,-60,1,a+u*40,p('M-14,-26L-30,-58A64,64 0 0 1 30,-58L14,-26Z',K,0))).join('')+t('VIRAL',0,90,70,R))+pop(u,1.6,300,1215,pill(0,0,-3,'SACH?',Y,70))+me(u+.5,810,1190,.92,'darr')},
{s:[['pop','sach',.4],['cash_register','paise',.35]],h:['SACH SUNO','AUR PAISE PAR ASAR',Y,BG.b],d:u=>pop(u+.3,0,200,880,pill(0,0,-4,'SACH',G,90))+coin(290,1100,1.5)+me(u+.3,780,1190,1,'idea')},
{s:[['wrong','sarkari',.3]],h:['NUCLEAR BOMB KA','SARKARI AILAAN? NAHI',Y,BG.b],d:u=>form(290,960,1.05,-3,'AILAAN','?',BL)+pop(u,1.6,290,970,X(0,0,1.5))+me(u,820,1190,.9,'khush')},
{s:[['deep_whoosh','mother',.4],['right','nahi!',.35]],h:['JO GIRA WO MOAB THA','NUCLEAR NAHI!',R,BG.y],d:u=>bomb(280,930,.9,-6+2*sn(u*3),'MOAB')+pop(u,1.9,320,1215,pill(0,0,-3,'10,000 KILO',Y,68))+me(u,830,1200,.86,'shock')},
{s:[['riser','dar,',.2]],h:['TOH YE DAR','AAYA KAHAN SE?',Y,BG.r],d:u=>[0,1,2].map(i=>pop(u,i*.3,160+i*150,820+(i%2)*170+12*sn(u*3+i),t('?',0,60,190,[R,Y,G][i]))).join('')+me(u,800,1190,.95,'confuse')},
{s:[['swish_zoom','pahaad',.4]],h:['EK NUCLEAR SITE','PAHAAD KE NEECHE!',Y,BG.b],d:u=>hill(330,915,.9)+r(75,1077,510,150,20,'#3a2f28')+pop(u,.9,320,1155,tile(0,0,.55,0,'NUCLEAR','SITE',R,380))+me(u,850,1200,.78,'shock')},
{s:[['pop','andaaza',.4],['wrong','khabar',.3]],h:['AAM BOMB NAHI PAHUNCHEGA','YE SIRF ANDAAZA HAI',R,BG.r],d:u=>pop(u+.2,0,300,870,pill(0,0,-3,'ANDAAZA',Y,84)+OK(0,-130,.55))+pop(u,2.6,300,1140,pill(0,0,3,'KHABAR',R,84)+X(0,-120,.5))+me(u,820,1190,.9,'confuse')},
{s:[['cash_register','paise',.4]],h:['AB','PAISE KI BAAT',G,BG.g],d:u=>coin(290,960,2.2+.08*sn(u*5))+me(u+.3,800,1190,.95,'idea')},
{s:[['sad','share',.3],['pop','sona',.4]],h:['DAR MEIN LOG SHARE BECHTE','AUR SONA KHAREEDTE HAIN',Y,BG.b],d:u=>board(300,870,.78,-2,line(u+.2,[26,25.4,24.8,25,24,23.2,22.3],-260,-130,500,260,'#FF5A5A',1.5))+pop(u,1.5,300,1160,bar(0,0,.95))+me(u,840,1200,.8,'darr')},
{s:[['cash_register','$5,200',.4]],h:['JUNG SE PEHLE, FEB 2026','SONA $5,200',Y,BG.y],d:u=>bar(300,1080,1.25,-3)+pop(u,1,300,820,pill(0,0,-3,'$5,200',G,112))+me(u,830,1200,.86,'lalach')},
{s:[['sad','$3,600!',.45]],h:['SAAL KE END MEIN','SIRF $3,600!',R,BG.r],d:u=>bar(230,1090,.95,3)+g(480,1010,1,0,arr(0,0,1.3,R,90))+pill(300,790,-3,'$'+Math.round(5200-1600*eo((u+.1)/1.4)).toLocaleString('en-IN'),R,112)+me(u,840,1200,.82,'dukh')},
{s:[['right','lagbhag',.35]],h:['AUR NIFTY?','LAGBHAG WAHIN RAHA',G,BG.g],d:u=>board(330,900,.84,-2,p('M-260,-50H250','none',6,'#FFD21F'),line(u+.1,[25.2,24,22.3,23.6,24.5,22.3,24,25.3],-260,-50,500,190,'#2EDB4E',1.6))+pop(u,1.5,320,1190,pill(0,0,-3,'25,179 - 25,310',G,46))+me(u,860,1210,.76,'khush')},
{s:[['cash_register','mehnga',.4]],h:['DAR MEIN LIYA FAISLA','MEHNGA PADA',R,BG.r],d:u=>[0,1,2].map(i=>note(200+i*90,1120-i*130-((u*120+i*60)%200),1.05,-10+i*10)).join('')+me(u,800,1190,.95,'gussa')},
{s:[['pop','dar',.4]],h:['TUMNE KABHI DAR MEIN','KUCHH BECHA HAI?',Y,BG.y],d:u=>phone(280,960,1,-4,r(-100,-50,200,100,20,R)+t('SELL',0,24,70,W))+me(u,810,1190,.92,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{s:[['magic_reveal',.1,.3]],h:['SACHCHI KHABAR CHAHIYE?','FOLLOW KARO!',G,BG.g],d:fol}];
