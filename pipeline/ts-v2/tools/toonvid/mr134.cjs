// arshad r134 M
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
const bag=(x,y,s,q=0)=>g(x,y,s,q,p('M-50,-150V-220H50V-150','none',16),r(-130,-150,260,310,34,'#FF8A3D'),p('M-60,-110V120M0,-110V120M60,-110V120','none',8,'#D96A1E'),c(-80,180,22,K),c(80,180,22,K));
const tick=(x,y,s,q,a='DUBAI')=>g(x,y,s,q,r(-250,-120,500,240,26,W),r(-250,-120,500,64,26,BL),t('TICKET',0,-74,46,W),t(a,-50,50,84,K),p('M130,-50V110','none',7,'#9DB0C4'),p('M160,0H220M160,40H220M160,80H200','none',9,'#9DB0C4'));
const flt=(u,L)=>r(60,690,500,110+L.length*105,24,'#0F2A3D')+t('FLIGHTS',310,765,58,Y)+L.map((a,i)=>pop(u,.15+i*.35,310,850+i*105,t(a,-110,20,48,W)+r(50,-38,180,70,14,R)+t('BAND',140,16,46,W))).join('');
exports.S=[
{s:[['deep_whoosh',0,.35],['wrong','band!',.35]],h:['DUBAI: EK BHARTIYA KI','JAAN GAYI',R,BG.r],d:u=>town(320,1000,1,u,0)+puff(150,760-8*sn(u*2),1.3)+puff(290,700+8*sn(u*2.3),1.1)+pop(u,2.4,320,1215,pill(0,0,-3,'FLIGHTS BAND',R,62))+me(u+.5,830,1200,.86,'dukh')},
{s:[['pop','ticket',.4],['riser','insurance',.2]],h:['TICKET HAI?','INSURANCE WAALI BAAT SUNO',Y,BG.b],d:u=>tick(310,920,.95,-5)+pop(u,1,300,1160,pill(0,0,3,'INSURANCE?',Y,70))+me(u,830,1200,.84,'confuse')},
{s:[['wrong','uae,',.3],['pop','doha',.3]],h:['INDIGO NE 4 JAGAH KI','UDAANEIN ROKIN',R,BG.r],d:u=>flt(u+.2,['UAE','KUWAIT','BAHRAIN','DOHA'])+me(u,830,1200,.84,'shock')},
{s:[['deep_whoosh','cancel',.4]],h:['AIR INDIA NE BHI','KAI FLIGHTS CANCEL',R,BG.b],d:u=>jet(320,930+8*sn(u*3),.95,-4)+pop(u,1.3,320,1170,pill(0,0,-4,'CANCEL',R,92))+me(u,840,1200,.82,'dukh')},
{s:[['cash_register','poora',.4],['pop','nayi',.4]],h:['AIRLINE NE CANCEL KI?','POORA REFUND TUMHARA HAQ',G,BG.g],d:u=>pop(u,1.7,300,870,tile(0,0,1,-3,'POORA','REFUND',G,500))+pop(u,3,300,1140,tile(0,0,.85,3,'YA NAYI','TAAREEKH',Y,540))+me(u,840,1200,.82,'khush')},
{s:[['right','7',.35]],h:['CREDIT CARD SE LI?','7 DIN MEIN REFUND',Y,BG.b],d:u=>require('./tkit.cjs').card(290,870,.95,-5,'CREDIT CARD')+pop(u,1.2,300,1140,pill(0,0,-3,'7 DIN',G,110))+me(u,830,1200,.86,'khush')},
{s:[['pop','zimmedaari',.4]],h:['AGENT SE LI THI?','REFUND AIRLINE DEGI',G,BG.g],d:u=>Z.man(u,270,1190,.86,'smile','#33406B','#262F52','none',3)+pill(270,930,-2,'AGENT',Y,60)+pop(u,1.6,300,780,pill(0,0,3,'AIRLINE DEGI',G,62))+me(u,830,1200,.84,'idea')},
{s:[['riser','aankh',.2]],h:['TRAVEL INSURANCE PAR','AANKH BAND BHAROSA?',Y,BG.y],d:u=>form(290,960,1.1,-4,'INSURANCE','?',BL)+me(u,820,1190,.9,'confuse')},
{s:[['wrong','jung',.4]],h:['ZYADATAR POLICY MEIN','JUNG COVER NAHI!',R,BG.r],d:u=>pop(u+.2,0,300,860,pill(0,0,-3,'BIMAARI',G,76)+OK(0,-120,.5))+pop(u,1,300,1130,pill(0,0,3,'JUNG',R,100)+X(0,-130,.55))+me(u,830,1200,.86,'shock')},
{s:[['pop','ghar',.4]],h:['EK ASAR','GHAR TAK AATA HAI',Y,BG.b],d:u=>g(310,1000,1.05,0,r(-140,-20,280,200,10,CR),p('M-190,-10L0,-170L190,-10Z',R),r(-36,70,72,110,8,'#8A4B22'))+Z.fly(u,.3,900,760,310,900,6,140)+me(u,830,1200,.84,'confuse')},
{s:[['cash_register','38',.45]],h:['VIDESH SE HAR ₹100 MEIN','₹38 GULF SE AATE HAIN',Y,BG.y],d:u=>[0,1,2,3].map(i=>note(190+(i%2)*190,1130-Math.floor(i/2)*120,1.05,i%2?5:-5)).join('')+pill(290,800,-3,'₹'+Math.round(38*eo((u-.6)/1.4)),G,140)+me(u,830,1200,.86,'shock')},
{s:[['pop','haal',.4],['camera_shutter','message',.35]],h:['APNON KA HAAL POOCHHO','MESSAGE SAMBHAAL KE RAKHO',G,BG.g],d:u=>phone(285,960,1.05,-4,say(0,-60,.62,0,G,'KAISE HO?',60,1)+t('MESSAGE',0,80,44,BL)+t('SAVE',0,140,50,GR))+me(u,820,1190,.9,'idea')},
{s:[['pop','gulf',.4]],h:['TUMHARA KOI APNA','GULF MEIN HAI?',Y,BG.b],d:u=>bag(290,1010,1.05,-3+2*sn(u*3))+me(u,810,1190,.92,'dukh')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{s:[['magic_reveal',.1,.3]],h:['KAAM KI KHABAR CHAHIYE?','FOLLOW KARO!',G,BG.g],d:fol}];
