// TS 133 M: Iran strikes weekend, what it means before Monday's open
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,sn,eo,pop,man,X,OK,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles,say,num}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,cal,arr,fol,board,line,ink}=require('./tkit.cjs');
const sea=(u,y=1130)=>r(40,y,620,160,30,'#2D7FC4')+[0,1].map(i=>p(`M60,${y+40+i*54}q40,${20*sn(u*3+i)} 80,0t80,0t80,0t80,0t80,0t80,0t80,0`,'none',9,'#BFE3FF')).join('');
const bomb=(x,y,s,q=0)=>g(x,y,s,q,p('M-64,-120L-116,-220H116L64,-120Z','#4A5530'),p('M0,200C-76,140 -84,30 -72,-120H72C84,30 76,140 0,200Z','#6B7A42'),r(-76,-44,152,30,4,Y,8),t('MOAB',0,62,58,W));
const boom=(x,y,s,u)=>g(x,y,s*(1+.05*sn(u*16)),0,burst(0,0,190,110,R),burst(0,0,140,84,O),burst(0,0,86,50,Y));
const mount=(x,y,s)=>g(x,y,s,0,p('M-300,200L-120,-150L-30,-20L90,-210L300,200Z','#8A7E68'),p('M90,-210L42,-134L96,-102L134,-140Z',W,7),p('M-80,200V110Q0,30 80,110V200Z','#2A231A'),t('?',0,182,90,Y));
const bld=(x,y,s,f='#D9D0BC')=>g(x,y,s,0,r(-150,-210,300,420,10,f),...Array.from({length:12},(_,i)=>r(-118+(i%3)*84,-176+Math.floor(i/3)*78,62,50,6,i%4==1?Y:'#3C5068',7)),r(-34,140,68,70,6,'#6B3F1E',8));
const aim=(x,y,s,u)=>g(x,y,s*(1+.05*sn(u*7)),u*20,c(0,0,130,'none',24),c(0,0,130,'none',12,R),p('M-190,0H-80M190,0H80M0,-190V-80M0,190V80','none',24),p('M-190,0H-80M190,0H80M0,-190V-80M0,190V80','none',12,R));
const drum=(x,y,s,a='TEL',f=BL)=>g(x,y,s,0,r(-130,-180,260,360,26,f),...[-180,-64,44,154].map(q=>r(-142,q,284,24,10,'#1E5FA8',8)),t(a,0,30,92,W));
const ship=(x,y,s,u)=>g(x,y+sn(u*3)*8,s,sn(u*2)*2,r(140,-150,110,170,10,W),r(158,-128,74,34,6,'#3C5068',7),...[0,1,2,3].map(i=>r(-250+i*94,-44,82,70,20,[Y,W,Y,W][i],8)),p('M-310,20H310L250,140H-264Z',R));
const tv=(x,y,s,...k)=>g(x,y,s,0,r(-240,-170,480,330,34,'#3A4156'),r(-210,-142,420,272,18,'#12202E'),p('M-80,160L-120,220M80,160L120,220','none',18),...k);
exports.S=[
{h:['IRAN KE LEADER KAHAN?','KISI KO PAKKA NAHI PATA',R,BG.r],d:u=>tv(300,930,1.05,g(0,10,1,0,p('M-90,120C-90,50 -50,30 0,30S90,50 90,120Z','#5d6b80'),c(0,-36,56,'#5d6b80'),t('?',0,2,110,Y)))+pop(u+.4,0,325,1240,pill(0,0,-2,'2 JAN TAK KI KHABAR',Y,40))+emo(u+.4,820,1190,.92,'shock')},
{h:['ASLI JHATKA','MONDAY KO!',Y,BG.y],d:u=>cal(300,930,1.25,-4+2*sn(u*4),'MONDAY','4')+emo(u,810,1190,.95,'darr')},
{h:['EK HI RAAT MEIN','3 BADE NISHAANE',R,BG.r],d:u=>[1,2,3].map((n,i)=>pop(u,i*.3-.1,200+(i%2)*220,800+i*170,g(0,0,1,0,aim(0,0,.62,u+i),num(0,0,.62,n,Y)))).join('')+emo(u,820,1190,.92,'shock')},
{h:['1. FARSI ISLAND','MOTHER OF ALL BOMBS',R,BG.r],d:u=>{const f=Math.min(1,u/1.5);return sea(u)+p('M130,1150Q200,1050 340,1056Q500,1050 570,1150Z','#D9B46A')+(f<1?bomb(350,720+230*f*f,.8):boom(350,980,1.1,u)+pop(u,1.5,350,760,pill(0,0,-4,'10,000 KILO',Y,62)))+emo(u,860,1200,.78,u<1.5?'darr':'shock')}},
{h:['2. FORDOW','PAHAAD KE NEECHE',Y,BG.y],d:u=>mount(320,1020,1)+pop(u,1,320,770,pill(0,0,-3,'NUCLEAR SITE',R,58))+emo(u,850,1200,.8,'confuse')},
{h:['3. MASHHAD','NISHAANE PAR LEADER',R,BG.r],d:u=>bld(310,980,1.05)+aim(310,960,1,u)+emo(u,830,1190,.88,'darr')},
{h:['WO BACHE YA NAHI?','ABHI PAKKA NAHI PATA',Y,BG.b],d:u=>pop(u+.2,0,300,860,say(0,0,1,-4,W,'BACHE?',86,1))+pop(u,.5,330,1110,say(0,0,1,3,Y,'NAHI?',86,1))+emo(u,820,1190,.92,'confuse')},
{h:['AB SUNO','PAISE KI BAAT',G,BG.g],d:u=>Z.coin(290,980+10*sn(u*5),2.1)+emo(u+.3,800,1190,.95,'idea')},
{h:['TEL 7% UCHHLA','$90 PAR BAND',G,BG.g],d:u=>drum(210,1030,1)+pop(u,.9,440,800,pill(0,0,-5,'+7%',R,110))+pop(u,1.6,450,1010,pill(0,0,3,'$90',Y,110))+emo(u,850,1200,.8,'shock')},
{h:['AUR YE HAMLA','USKE BAAD HUA',R,BG.r],d:u=>cal(200,860,.8,-4,'DEC','31',BL)+arr(360,900,.7,Y,40)+pop(u,.5,470,1080,cal(0,0,.86,4,'JAN','1-2'))+emo(u,840,1200,.82,'confuse')},
{h:['ASLI ASAR ABHI','BHAAV MEIN NAHI',Y,BG.y],d:u=>board(330,930,.95,-2,line(u+.2,[3,3.3,3.1,2.7,3.6,4.6],-260,0,340,130,G,1.1),t('?',190,90,240+20*sn(u*5),Y))+pop(u,1,330,1200,pill(0,0,3,'ABHI BAAKI HAI',R,58))+emo(u,860,1200,.78,'darr')},
{h:['90% KACHCHA TEL','BAAHAR SE AATA HAI',Y,BG.b],d:u=>sea(u,1080)+ship(330,1030,.92,u)+pop(u,.5,345,760,pill(0,0,-3,'10 MEIN SE 9 DRUM',Y,48))+emo(u,860,1200,.78,'dukh')},
{h:['DAR MEIN','KUCHH MAT BECHO!',G,BG.g],d:u=>g(300,900,1,-4,r(-190,-90,380,180,40,R),t('SELL',0,46,140,W))+pop(u,.5,300,900,X(0,0,1.5))+pop(u,1.9,330,1150,pill(0,0,3,'2 JAGAH CHECK',G,54))+emo(u,820,1190,.92,u<1.8?'gussa':'idea')},
{h:['MONDAY KO MARKET','KAISA KHULEGA?',Y,BG.y],d:u=>arr(200,930,1.25,G,-90)+arr(420,960,1.25,R,90)+emo(u,810,1190,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'OOPAR','NEECHE')},
{h:['SAHI KHABAR CHAHIYE?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
