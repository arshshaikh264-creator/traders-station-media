// arshad r132 M: brokers love one sector for 2027, but their 2026 Nifty targets missed
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,phone,K,sn,eo,cl,pop,X,OK,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,chart}=require('./h3.cjs'),{fol}=require('./mrkit.cjs'),{tile,board,line,arr}=require('./tkit.cjs');
const me=(u,x,y,s,k,ps)=>emo(u,x,y,s,k,B,'#2D93CC',ps);
const suit=(u,x,y,s,a,k='smile')=>Z.man(u,x,y,s,k,'#33406B','#262F52','none',x)+g(x,y-245*s,1,0,pill(0,-20,0,a,W,46));
const bank=(x,y,s,a='BANK',u=0)=>g(x,y,s,0,p('M-240,-110L0,-240L240,-110Z','#C9D3DE'),c(0,-155,34,Y,8),t('₹',0,-138,48,K),r(-240,-110,480,54,8,W),t(a,0,-68,46,K),...[-180,-60,60,180].map(i=>r(i-26,-56,52,190,6,'#E9EEF5',9)),r(-260,134,520,46,8,'#8FA0B5'));
const tgt=(x,y,s,a)=>g(x,y,s,0,c(0,0,180,R),c(0,0,130,W),c(0,0,82,R),c(0,0,34,Y),a||'');
const dart=(x,y,s,q)=>g(x,y,s,q,p('M0,0L90,-16V16Z','#C9D3DE'),r(84,-18,110,36,10,BL),p('M190,-18L250,-56V56L190,18Z',Y));
const ball=(x,y,s,u,a)=>g(x,y,s,0,p('M-120,120H120L90,70H-90Z','#8A4B22'),c(0,-30,130,'#7A5CFF'),p('M-70,-90Q-30,-130 20,-130','none',14,'#fff'),t(a,0,4,70,W),...[0,1,2].map(i=>c(-150+i*150,-170+12*sn(u*4+i),9,Y,5)));
exports.S=[
{s:[['deep_whoosh',0,.35],['pop','ek',.45]],h:['2027: KAI BADE BROKER','EK HI SECTOR PAR KHUSH',Y,BG.y],d:u=>bank(330,960,.95,'? ? ?')+pop(u+.4,0,330,700,pill(0,0,-4,'7 BROKER'.replace('7 ','KAI '),R,64))+me(u+.4,820,1190,.9,'idea')},
{s:[['pop','bharosa',.4]],h:['PAR KYA IN PAR','BHAROSA KAREIN?',R,BG.r],d:u=>ball(290,980,1.15,u,'2027')+me(u,800,1190,.92,'confuse')},
{s:[['magic_reveal','banking.',.45]],h:['WO SECTOR HAI','BANKING',G,BG.g],d:u=>bank(330,980,1.05,'BANK')+Z.fly(u,0,330,900,800,880,5,90)+me(u,820,1190,.9,'khush')},
{s:[['sad','3',.4]],h:['2026 MEIN NIFTY','3% GIRA',R,BG.r],d:u=>board(330,930,.95,-2,line(u+.1,[26.1,25.4,25.2,23.4,22.3,23.8,24.6,24.2,25.6,25.3],-260,-150,500,290,'#FF5A5A',1.4))+pop(u,.9,330,1200,pill(0,0,-3,'-3.1%',R,92))+me(u,850,1200,.78,'dukh')},
{s:[['right','5',.35],['cash_register','chadha!',.4]],h:['PAR BANK NIFTY','5% SE ZYADA CHADHA',G,BG.g],d:u=>board(330,930,.95,-2,line(u+.1,[59.6,58.8,58.2,54,51.5,55,57.4,58,61.8,62.9],-260,-150,500,290,'#2EDB4E',1.4))+pop(u,.9,330,1200,pill(0,0,3,'+5.5%',G,92))+me(u,850,1200,.78,'khush')},
{s:[['riser','asli',.2]],h:['AB SUNO','ASLI BAAT',Y,BG.b],d:u=>pop(u+.3,0,260,900,t('!',0,90,300,Y))+me(u+.3,660,1180,1,'idea')},
{s:[['pop',.2,.4],['cash_register','30,000!',.4]],h:['2026 KE LIYE JPMORGAN','NIFTY 30,000!',Y,BG.b],d:u=>suit(u,270,1190,.86,'JPMORGAN','happy')+pop(u,1.5,300,760,say(0,0,1,-3,Y,'30,000!',84,1))+me(u,830,1200,.84,'lalach')},
{s:[['pop','29,000.',.4]],h:['GOLDMAN SACHS NE KAHA','29,000',Y,BG.y],d:u=>suit(u,270,1190,.86,'GOLDMAN SACHS','happy')+pop(u,.8,300,760,say(0,0,1,-3,W,'29,000!',84,1))+me(u,830,1200,.84,'khush')},
{s:[['sad','25,300',.45]],h:['SAAL KHATAM HUA','25,310 PAR',R,BG.r],d:u=>board(330,950,.95,0,p('M-270,-150H270','none',10,Y),t('TARGET 30,000',-60,-165,44,Y),line(u+.1,[26.1,25.4,22.3,24.6,25.6,25.3],-260,10,500,140,'#FF5A5A',1.6))+pop(u,1.4,330,1220,pill(0,0,-3,'25,310',R,88))+me(u,850,1200,.78,'dukh')},
{s:[['wrong','dono',.35]],h:['DONO TARGET','CHHOOT GAYE!',R,BG.r],d:u=>tgt(300,960,1.1)+dart(480-90*(1-eo(u/.4)),1190,.9,18)+pop(u,.25,300,720,X(0,0,.9))+me(u+.3,820,1190,.9,'shock')},
{s:[['pop','andaaza',.4],['wrong','waada',.35]],h:['TARGET EK ANDAAZA HAI','WAADA NAHI',Y,BG.y],d:u=>pop(u+.2,0,310,860,pill(0,0,-3,'ANDAAZA',G,84)+OK(0,-130,.55))+pop(u,1.3,310,1130,pill(0,0,3,'WAADA',R,84)+X(0,-120,.5))+me(u,820,1190,.9,'idea')},
{s:[['pop','do',.45]],h:['TOH BANK MEIN','2 CHEEZEIN DEKHO',G,BG.g],d:u=>bank(330,980,1,'BANK')+pop(u,.5,330,700,pill(0,0,-4,'2 CHEEZEIN',Y,62))+me(u,820,1190,.9,'confuse')},
{s:[['click','ghat',.4],['click','kamai',.4]],h:['DOOBA HUA LOAN GHATE','KAMAI BADHE',G,BG.b],d:u=>pop(u+.2,0,240,840,tile(0,0,.78,-3,'DOOBA LOAN','GHATE',R,470))+pop(u+.2,0,500,850,arr(0,0,.9,R,90))+pop(u,1.9,240,1130,tile(0,0,.78,3,'KAMAI','BADHE',G,470))+pop(u,2.1,500,1120,arr(0,0,.9,G,-90))+me(u,850,1200,.78,'khush')},
{s:[['pop','bharosa',.4]],h:['BROKER KE TARGET PAR','BHAROSA KARTE HO?',Y,BG.y],d:u=>tgt(290,1000,1)+pop(u,.1,290,730,pill(0,0,-4,'2027 ?',W,70))+me(u,800,1190,.92,'confuse')},
{s:[['pop',.1,.3]],h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{s:[['magic_reveal',.1,.3]],h:['AISI BAATEIN CHAHIYE?','FOLLOW KARO!',G,BG.g],d:fol}];
