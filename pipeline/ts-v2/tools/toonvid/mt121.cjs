// TS 121 M: new Income Tax Act, new numbers. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cuffs,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs');
const ink=f=>f==R||f==BL?W:K;
const cal=(x,y,s,q,m,n)=>g(x,y,s,q,r(-150,-150,300,310,30,W),p('M-150,-60V-120Q-150,-150 -120,-150H120Q150,-150 150,-120V-60Z',R),r(-90,-180,24,60,10,'#CFD6E4',8),r(66,-180,24,60,10,'#CFD6E4',8),t(m,0,-80,62,W),t(n,0,108,n.length>2?130:170,K));
const form=(x,y,s,q,h,a,f)=>g(x,y,s,q,p('M-160,-220H90L160,-150V220H-160Z',CR),t(h,-10,-120,h.length>4?64:100,K),...[0,1,2].map(i=>r(-110,-70+i*48,[220,170,200][i],18,9,'#CDBF98',0)),a?g(0,130,1,-7,r(-140,-60,280,120,20,f),t(a,0,36,a.length>4?72:100,ink(f))):'');
const tile=(x,y,s,q,a,b,f,w=360)=>g(x,y,s,q,r(-w/2,-130,w,260,34,f),t(a,0,-34,56,ink(f)),t(b,0,82,Math.min(130,w/(b.length*.62)),ink(f)));
const arr=(x,y,s,f)=>g(x,y,s,0,p('M-70,-26H10V-70L90,0L10,70V26H-70Z',f));
// old number crossed out, new number lands on it
const swap=(u,h1,a,h2,b,f,k,e='confuse')=>g(280,890,1,-4+1.5*sn(u*3),tile(0,0,1,0,h1,a,'#C9CDD6',340))+pop(u,.45,410,995,X(0,0,.62))+pop(u,.6,540,890,arr(0,0,.9,Y))+pop(u,.75,800,890,g(0,0,1.06+.02*sn(u*6),4+1.5*sn(u*3),tile(0,0,1,0,h2,b,f,380)))+emo(u<.75?u:u-.75,540,1235,.62,u<.75?'confuse':e)+(k||'');
const book=(x,y,s,q,a,b,f)=>g(x,y,s,q,p('M-190,-250H170Q200,-250 200,-220V240Q200,262 176,262H-190Z',f),r(-190,216,372,46,10,CR,9),p('M-140,-250V214','none',10),t(a,28,-70,78,W),t(b,18,20,78,Y),c(28,120,46,Y),p('M4,120L22,138L54,100','none',14));
const plate=(x,y,s,u)=>g(x,y,s,0,`<ellipse cx="0" cy="40" rx="250" ry="92" fill="#E9EEF5" stroke="${K}" stroke-width="12"/><ellipse cx="0" cy="30" rx="196" ry="64" fill="#fff" stroke="${K}" stroke-width="7"/>`,c(-96,10,46,'#FF9F2E',9),c(-12,-14,46,'#5EE66B',9),c(82,8,48,'#FFD36B',9),p('M-60,44Q10,70 100,46','none',26,'#E0A052'),...[-90,0,90].map((x,i)=>p(`M${x},-80q${18*sn(u*4+i)},-26 0,-52t0,-52`,'none',11,'#DCE6F2')));
const voucher=(x,y,s,q,b,f)=>g(x,y,s,q,p('M-240,-120H240V-40A40,40 0 0 0 240,40V120H-240V40A40,40 0 0 0 -240,-40Z',f),t('MEAL VOUCHER',0,-48,50,ink(f)),t(b,0,74,128,ink(f)));
const office=(x,y,s,u)=>g(x,y,s,0,r(-170,-300,340,560,20,B),...[0,1,2,3].flatMap(i=>[-1,0,1].map(j=>r(j*96-32,-250+i*96,64,62,8,Math.sin(u*2+i*3+j)>-.4?'#FFE97A':'#2D5B8C',7))),r(-50,150,100,110,8,'#8A4B22',9),r(-130,-370,260,70,16,Y),t('COMPANY',0,-318,50,K));
exports.S=[
{h:['2027 KA ITR','BILKUL ALAG!',Y,BG.b],d:u=>form(300,970,1.12,3*sn(u*3),'ITR','2027',Y)+emo(u+.5,790,1170,.9,'shock')},
{h:['FORM 16, 80C','SAB BADAL GAYA',R,BG.r],d:u=>pop(u,-.2,250,860,tile(0,0,.86,-6+3*sn(u*4),'FORM','16',CR,320))+pop(u,.25,830,860,tile(0,0,.86,6+3*sn(u*4+1),'SECTION','80C',CR,320))+emo(u,540,1200,.84,'confuse')},
{h:['SALARY MEIN','PAISA BACHEGA?',G,BG.g],d:u=>emo(u,540,1150,1,'lalach')},
{h:['1 APRIL 2026 SE','NAYA TAX ACT',Y,BG.b],d:u=>burst(300,980,-90,Y,12,330+8*sn(u*6),30)+book(300,980,.98*Math.max(.86,eo((u+.4)/.4)),2.5*sn(u*3),'INCOME','TAX ACT','#1E7A4C')+man(u,730,1160,.94,'happy',B,'#2D93CC','point')},
{h:['FY AUR AY KHATAM','AB TAX YEAR!',G,BG.g],d:u=>g(280,860,1,-5,tile(0,0,.84,0,'FINANCIAL','YEAR','#C9CDD6',380))+g(280,1120,1,4,tile(0,0,.84,0,'ASSESSMENT','YEAR','#C9CDD6',380))+pop(u,.4,420,925,X(0,0,.55))+pop(u,.8,420,1185,X(0,0,.55))+pop(u,1.5,770,990,g(0,0,1.1+.02*sn(u*6),4,tile(0,0,1,0,'AB SIRF','TAX YEAR',G,440)))},
{h:['FORM 16 GAYA','AB FORM 130',G,BG.b],d:u=>swap(u,'PEHLE','16','FORM','130',G,'','shock')},
{h:['26AS BHI GAYA','AB FORM 168',G,BG.b],d:u=>swap(u,'PEHLE','26AS','FORM','168',B,'','idea')},
{h:['80C KA NAYA NAAM','SECTION 123',G,BG.b],d:u=>swap(u,'PEHLE','80C','SECTION','123',G,'','shock')},
{h:['HEALTH WALA 80D','SECTION 126',G,BG.r],d:u=>swap(u,'PEHLE','80D','SECTION','126','#FF8FD0',pop(u,1.1,940,740,g(0,0,1+.08*sn(u*9),0,p('M0,60C-110,-10 -70,-90 -18,-62Q-4,-54 0,-36Q4,-54 18,-62C70,-90 110,-10 0,60Z',R),p('M0,-26V26M-26,0H26','none',16,W))),'khush')},
{h:['GHABRAO MAT!','SIRF NUMBER BADLE',G,BG.g],d:u=>emo(u,540,1140,1.02,'khush')},
{h:['BADLAAV NUMBER 4','SABSE KAAM KA!',Y,BG.y],d:u=>num(270,960,1.5+.05*sn(u*7),4,Y)+emo(u,690,1160,.95,'idea')},
{h:['HAR MEAL ₹200 TAK','TAX FREE!',G,BG.g],d:u=>voucher(310,850,.92,-5+2*sn(u*3),'₹200',G)+plate(310,1110,.92,u)+emo(u,800,1170,.88,'khush')},
{h:['PEHLE KITNA THA?','SIRF ₹50',R,BG.r],d:u=>voucher(310,900,.92,-5+2*sn(u*3),'₹50','#C9CDD6')+coin(230,1130,1)+coin(380,1150,.9)+emo(u,800,1170,.88,'dukh')},
{h:['PAR SHART HAI','COMPANY DE TAB!',R,BG.y],d:u=>office(290,1000,.95,u)+emo(u,790,1170,.9,'darr')},
{h:['TUMHARI COMPANY','MEAL CARD DETI HAI?',Y,BG.b],d:u=>g(300,960,1.05,-6+2*sn(u*3),r(-210,-135,420,270,30,O),r(-170,-80,74,56,10,Y,7),t('MEAL CARD',0,80,60,K))+emo(u,790,1170,.9,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN, HAI!','NAHI DETI!')},
{h:['TAX KI KHABAR?','FOLLOW KARO!',G,BG.g],d:u=>rain(u,6,700,1500,.2)+emo(u,540,1100,1.05,'khush')+g(540,1290+sn(u*5)*8,1+.04*sn(u*8),0,r(-250,-64,500,128,64,G),t('+ FOLLOW',0,32,94,K))}
];
