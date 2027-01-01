// arshad r126 M: Fibonacci extension, tested on 50 years of gold. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,sn,eo,pop,man,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill}=require('./h3.cjs'),{fol,stop}=require('./mrkit.cjs'),{board,line,arr,cdl,tile}=require('./tkit.cjs');
const bar=(x,y,s,q=0,a='GOLD')=>g(x,y,s,q,p('M-170,-50L-130,-100H170L130,-50Z','#FFE58A'),p('M130,-50L170,-100V10L130,60Z','#C98500'),r(-170,-50,300,110,8,Y),t(a,-20,24,66,'#7A5600'));
const bull=(u,x,y,s)=>g(x,y+8*sn(u*4),s,0,p('M-120,-110C-200,-130 -230,-210 -200,-270C-170,-200 -120,-180 -70,-170Z',CR),p('M120,-110C200,-130 230,-210 200,-270C170,-200 120,-180 70,-170Z',CR),p('M-140,-60L-210,-90L-150,-10Z','#8A4B22'),p('M140,-60L210,-90L150,-10Z','#8A4B22'),p('M-130,-130Q0,-210 130,-130Q150,20 80,130Q0,190 -80,130Q-150,20 -130,-130Z','#A8602E'),p('M-86,60Q0,10 86,60Q90,150 0,166Q-90,150 -86,60Z','#F2B98A'),c(-60,-40,24,W,7),c(60,-40,24,W,7),c(-56,-36,11,K,0),c(64,-36,11,K,0),c(-30,100,10,K,0),c(30,100,10,K,0),c(0,138,30,'none',9,Y));
const lev=(y,a,f)=>p(`M-270,${y}H270`,'none',10,f)+r(120,y-62,160,52,10,f,6)+t(a,200,y-22,42,f==R||f==BL?W:K);
const up=[2,3.2,1,1.6,3,3.6,5.2];
const wall=(x,y,s)=>g(x,y,s,0,...[0,1,2,3].flatMap(i=>[0,1,2].map(j=>r(-180+j*120-(i%2?40:0),-170+i*84,120,84,6,'#C4552F',8))));
exports.S=[
{h:['BULL RUN','KAHAN KHATAM?',Y,BG.b],d:u=>bull(u+.5,300,1000,1.05)+emo(u+.5,800,1190,.92,'confuse')},
{h:['FIBONACCI KA EK LEVEL','TOP BATATA HAI?',Y,BG.b],d:u=>board(368,920,1.02,0,line(u,up,-250,-120,460,280,G,1),lev(-130,'TOP?',Y))+emo(u,820,1210,.82,'idea')},
{h:['50 SAAL KE GOLD PAR','MAINE TEST KIYA',G,BG.g],d:u=>bar(300,930,1.3,-4)+pop(u,.4,300,1170,pill(0,0,-3,'50 SAAL',GR,86))+emo(u,800,1190,.92,'khush')},
{h:['RETRACEMENT: KAHAN TAK','GIR SAKTA HAI',R,BG.r],d:u=>board(368,920,1.02,0,line(u,[1,5,4,3,3.4,2.6],-250,-140,480,280,R,1.4))+arr(790,840,1,R,90)+emo(u,820,1230,.74,'darr')},
{h:['EXTENSION: KAHAN TAK','CHADH SAKTA HAI',G,BG.g],d:u=>board(368,920,1.02,0,line(u,up,-250,-140,480,280,G,1.2))+arr(790,830,1,G,-90)+emo(u,820,1230,.74,'khush')},
{h:['PURANE TOP SE LOW TAK','LINE KHEENCHO',Y,BG.b],d:u=>board(368,940,1.05,0,line(1,[2,4.4,1],-250,-20,260,190,W,.1),pop(u,.5,0,0,lev(-60,'LEVEL',Y)),pop(u,1.1,0,0,lev(-140,'LEVEL',O)))+man(u,820,1220,.78,'smile',B,'#2D93CC','point')},
{h:['DO KHAAS LEVEL','2.6 AUR 4.2',Y,BG.y],d:u=>tile(300,860,1.1,-4,'PEHLA','2.6',Y)+pop(u,.5,300,1160,tile(0,0,1.1,4,'DOOSRA','4.2',O))+emo(u,800,1190,.92,'idea')},
{h:['TEST 1: GOLD','1980 KA TOP, PHIR LOW',Y,BG.b],d:u=>board(368,920,1.02,0,line(u,[2,8.5,6,5,3.8,3,2.55],-250,-140,480,280,Y,1.6))+bar(300,1200,.8,-3)+emo(u,820,1210,.82,'idea')},
{h:['2.6 WALA LEVEL','$1,800 KE PAAS',Y,BG.b],d:u=>board(368,920,1.02,0,line(1,[8.5,2.55,4,7,11],-250,10,480,160,W,.1),pop(u,.3,0,0,lev(-60,'$1,800',Y)))+emo(u,820,1210,.82,'confuse')},
{h:['2011 MEIN GOLD RUKA','$1,920 PAR!',G,BG.g],d:u=>board(368,920,1.02,0,line(u,[8.5,2.55,4,9,19.2,17,13],-250,-120,480,290,G,1.3),lev(-85,'$1,800',Y))+emo(u,820,1210,.82,'khush')},
{h:['TEST 2: 4.2 KA LEVEL','$4,700 PAR',Y,BG.b],d:u=>board(368,920,1.02,0,line(1,[19,10.5,13,20,26],-250,20,420,150,W,.1),pop(u,.4,0,0,lev(-50,'$4,700',O)))+emo(u,820,1210,.82,'idea')},
{h:['AUR GOLD PAHUNCHA','$5,500 KE PAAR!',R,BG.r],d:u=>board(368,920,1.02,0,line(u,[19,10.5,13,20,26,42,55],-250,-170,480,340,G,1),lev(-60,'$4,700',O))+emo(u,820,1210,.82,'shock')},
{h:['LEVEL','TOOT GAYA!',R,BG.r],d:u=>g(300,980,1.2,-4,p('M-220,-30H-30L-60,20L10,0L-20,30H-220Z',O),p('M220,-10H30L50,-40L0,-20L20,40H220Z',O))+g(300,1180,1,0,Z.X(0,0,1))+emo(u,800,1190,.92,'dukh')},
{h:['YE DEEWAR NAHI','BAS EK ANDAAZA HAI',Y,BG.y],d:u=>wall(290,990,.95)+Z.X(290,990,1.1)+emo(u,800,1190,.92,'idea')},
{h:['LEVEL AAYE TOH BHI','TOP MAT MAAN LO',R,BG.r],d:u=>stop(300,980,1.25+.04*sn(u*7),0,'RUKO')+emo(u,800,1190,.92,'gussa')},
{h:['PEHLE CANDLE DEKHO','BHAAV RUKA YA NAHI?',G,BG.g],d:u=>board(368,920,1.02,0,...[[-210,120,40,G],[-130,50,-50,G],[-50,-40,-120,G],[30,-110,-130,R],[110,-120,-40,R],[190,-30,40,R]].map(([x,a,b,f],i)=>u<i*.18?'':cdl(x,a,b,f)))+emo(u,820,1210,.82,'idea')},
{h:['TUM FIBONACCI','LAGATE HO?',Y,BG.y],d:u=>tile(200,880,.8,-5,'FIBO','HAAN',GR)+tile(860,880,.8,5,'FIBO','NAHI',R)+emo(u,540,1190,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{h:['AISE TEST DEKHNE HAIN?','FOLLOW KARO!',G,BG.g],d:fol}];
