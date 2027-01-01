// TS 127 M: five government finance internships
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,sn,pop,man,wh,X,OK,phone,rain,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {num,cert,seal,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{tile,pill,cal,fol}=require('./tkit.cjs');
const bank=(x,y,s,a,f=CR)=>g(x,y,s,0,p('M-230,-80L0,-210L230,-80Z',f),r(-230,-84,460,50,6,f),...[-170,-70,30,130].map(q=>r(q,-34,42,180,6,W)),r(-250,146,500,44,8,f),t(a,0,-100,Math.min(80,260/(a.length*.6)),K));
const form=(u,x,y,s,q,h,a,f)=>g(x,y,s,q,r(-190,-230,380,460,20,CR),r(-190,-230,380,96,20,f),t(h,0,-160,Math.min(62,330/(h.length*.6)),W),...[-90,-40,10].map(Y0=>r(-150,Y0,300-(Y0+90),16,8,'#B9C4D8',0)),t(a,0,140,Math.min(86,340/(a.length*.6)),K));
exports.S=[
{h:['5 SARKARI INTERNSHIP','FINANCE WALI',Y,BG.b],d:u=>['RBI','SEBI','CCI','NITI','RBI'].map((a,i)=>g(160+i*190,800+10*sn(u*3+i),.5,0,bank(0,0,.8,a,[Y,GR,O,B,Y][i]))).join('')+wh('5',290,1240,330,G,0)+emo(u+.5,790,1200,.9,'khush')},
{h:['EK MEIN HAR MAHINE','₹45,000!',G,BG.g],d:u=>burst(300,980,0,Y,14,250+10*sn(u*8),36)+wh('₹45,000',310,1020,122,G,-4)+emo(u,800,1190,.95,'lalach')},
{h:['2 KE FORM KHULE HAIN','ISI HAFTE!',R,BG.r],d:u=>form(u,290,930,1.1,-5,'FORM 1','OPEN',GR)+pop(u,.4,430,1130,form(u,0,0,.9,6,'FORM 2','OPEN',BL))+emo(u,830,1190,.85,'shock')},
{h:['1. RBI RESEARCH','₹45,000 / MAHINA',G,BG.b],d:u=>num(150,760,1,1,Y)+bank(390,930,1,'RBI')+pop(u,1.2,360,1230,pill(0,0,-3,'₹45,000',G,90))+pop(u,2.6,800,790,pill(0,0,3,'6 MAHINE',W,58))+emo(u,830,1200,.86,'khush')},
{h:['JULY BATCH KA FORM','JAN SE MAY',Y,BG.b],d:u=>cal(290,900,1.1,-4,'JAN','SE',GR)+pop(u,1,290,1260,pill(0,0,0,'MAY TAK',Y,86))+man(u,800,1180,.92,'happy',B,'#2D93CC','point')},
{h:['2. CCI','₹15,000 / MAHINA',G,BG.g],d:u=>num(150,760,1,2,Y)+bank(390,930,1,'CCI',O)+pop(u,1.6,360,1230,pill(0,0,-3,'₹15,000',G,90))+emo(u,830,1190,.88,'idea')},
{h:['LAW KE STUDENT','HAR MAHINE',Y,BG.y],d:u=>g(310,960,1.1,-4,r(-170,-200,340,400,20,BL),r(-130,-200,26,400,0,'#1F55C0',0),t('LAW',14,-30,116,W),t('§',18,120,130,Y))+man(u,800,1180,.95,'happy','#4B5263','#363C4A','none')},
{h:['3. NITI AAYOG: PAISA NAHI','12VI MEIN 85%',R,BG.r],d:u=>num(150,760,1,3,Y)+bank(390,930,1,'NITI',B)+pop(u,1,300,1240,pill(0,0,-4,'₹0',R,110))+pop(u,2.4,800,800,pill(0,0,3,'85%+',Y,86))+emo(u,830,1200,.84,'confuse')},
{h:['ABHI KHULA HAI','10 TAAREEKH TAK',G,BG.g],d:u=>cal(290,980,1.35,-4+2*sn(u*3),'JAN','10')+emo(u,800,1190,.95,'khush')},
{h:['4. SEBI, LAW WALE','7 TAAREEKH TAK',R,BG.b],d:u=>num(150,760,1,4,Y)+bank(390,900,.85,'SEBI',GR)+pop(u,1.4,250,1200,pill(0,0,-3,'₹10,000 TAK',Y,48))+pop(u,2.4,560,1210,cal(0,0,.62,5,'JAN','7'))+emo(u,860,1190,.78,'darr')},
{h:['5. RBI SUMMER','FORM BAND',R,BG.r],d:u=>num(150,760,1,5,Y)+bank(360,930,.95,'RBI')+pop(u,2.6,360,1210,g(0,0,1,-7,r(-210,-70,420,140,20,R),t('BAND',0,44,124,W)))+emo(u,820,1190,.9,'dukh')},
{h:['AGLA FORM','15 OCTOBER SE',Y,BG.b],d:u=>cal(290,980,1.35,-4+2*sn(u*3),'OCT','15')+emo(u,800,1190,.92,'idea')},
{h:['PAISE MAANGE?','SCAM HAI!',R,BG.r],d:u=>phone(300,990,1.1,-4+sn(u*30),t('INTERNSHIP',0,-170,52,K),r(-140,-120,280,120,20,R),t('₹1,999',0,-34,84,W),X(0,110,1.1))+emo(u,800,1190,.95,'gussa')},
{h:['TUMHARI PADHAI','KYA CHAL RAHI HAI?',Y,BG.y],d:u=>['BCOM','MBA','LAW','CA'].map((a,i)=>pop(u,i*.1-.1,220+(i%2)*640,790+Math.floor(i/2)*190,pill(0,0,i%2?4:-4,a,[G,Y,B,O][i],76))).join('')+emo(u,540,1200,.95,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'BCOM!','LAW!')},
{h:['AISE MAUKE CHAHIYE?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
