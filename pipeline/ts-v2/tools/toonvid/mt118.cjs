// TS 118 M: five government websites for business owners. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,SK,cl,eo,sn,pop,man,dada,dadi,thief,wh,X,OK,phone,rain,fly,S2,Y,R,G,GR,B,BL,O,W,CR,BG}=Z;
const {say,num,cert,bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs');
const pill=(x,y,q,a,f,z=80)=>g(x,y,1,q,r(-a.length*z*.31-30,-z*.72,a.length*z*.62+60,z*1.42,24,f),t(a,0,z*.33,z,f==R||f==BL?W:K));
const fz=(a,z,w)=>Math.min(z,w/(a.length*.6));
// a browser window with the name of the site
const win=(x,y,w,h,f,url,...k)=>g(x,y,1,0,r(-w/2,-h/2,w,h,34,'#FFF9EA'),p(`M${-w/2},${-h/2+92}V${-h/2+34}Q${-w/2},${-h/2} ${-w/2+34},${-h/2}H${w/2-34}Q${w/2},${-h/2} ${w/2},${-h/2+34}V${-h/2+92}Z`,f),...[R,Y,GR].map((q,i)=>c(-w/2+44+i*42,-h/2+46,14,q,6)),r(-w/2+170,-h/2+20,w-200,52,26,W,6),t(url,60,-h/2+60,fz(url,42,w-260),K),...k);
const site=(u,n,name,url,sub,f)=>win(540,960,880,520,f,url,pop(u+.4,0,0,40,g(0,0,1+.02*sn(u*5),0,wh(name,0,30,fz(name,190,760),f==Y?'#FFC21A':f))),t(sub,0,170,fz(sub,60,780),K))+g(150,730,1.15,-8+3*sn(u*4),num(0,0,1,n,Y));
const mini=(x,y,n,f,u)=>g(x,y+6*sn(u*4+n),1,0,r(-130,-92,260,184,24,'#FFF9EA'),p('M-130,-46V-68Q-130,-92 -106,-92H106Q130,-92 130,-68V-46Z',f,8),c(-104,-69,7,W,0),c(-80,-69,7,W,0),t(''+n,0,64,130,f==Y?'#C98500':f));
const bill=(x,y,s,q,amt,st)=>S2.paper(x,y,s,q,'BILL',BL,S2.row('Maal','diya',-90),S2.row('Paisa',amt,-20,'#B3221A'),st?g(0,130,1,-10,r(-160,-54,320,108,18,'none',12,R),t(st,0,30,76,R)):S2.row('Haalat','baaki',50,'#B3221A'));
const govt=(x,y,s)=>g(x,y,s,0,p('M-250,-110L0,-240L250,-110Z','#FFB03A'),r(-240,-110,480,40,6,W),...[-190,-95,0,95,190].map(a=>r(a-24,-70,48,210,6,W)),r(-262,140,524,46,8,'#E8D9B0'),p('M0,-240V-330','none',10),p('M0,-330H96V-312H0Z','#FF9933',5),p('M0,-312H96V-294H0Z','#fff',5),p('M0,-294H96V-276H0Z','#1E9E46',5),t('SARKAAR',0,-134,52,K));
const shop=(x,y,s)=>g(x,y,s,0,r(-190,-60,380,250,12,'#C98445'),r(-150,0,130,100,8,'#CFE3F5',7),r(30,10,110,180,8,'#8A4B22',7),g(0,-120,1,0,S2.awn(420,6)),r(-150,-196,300,74,16,BL),t('DUKAAN',0,-140,56,W));
const lens=(x,y,s,q)=>g(x,y,s,q,p('M70,70L170,170','none',52),p('M70,70L170,170','none',30,'#8A4B22'),c(0,0,100,'#CFF0FF',14),p('M-56,-20Q-46,-60 -8,-66','none',12,W));
const notice=(x,y,s,q,...k)=>S2.paper(x,y,s,q,'GST NOTICE',R,...k);
exports.S=[
{h:['HAR BUSINESS WALE KO','5 SARKARI WEBSITE',Y,BG.b],d:u=>mini(200,800,1,BL,u)+mini(540,780,2,R,u)+mini(880,800,3,GR,u)+mini(170,1080,4,O,u)+mini(910,1080,5,Y,u)+emo(u+.5,540,1190,.62,'shock')},
{h:['CLIENT PAISA DABA LE?','2 NUMBER KHOLO',R,BG.r],d:u=>emo(u,300,1160,.86,'gussa')+man(u,790,1130,.92,'happy','#7A5BD0','#5A3FA8','none',1)+S2.bag(790,1180,.72,4*sn(u*4),'₹')+pop(u,.25,800,790,say(0,0,.8,3,W,'KAL DUNGA!',70,1))},
{h:['5 NUMBER WALI PAKDEGI','NAKLI NOTICE!',R,BG.y],d:u=>notice(470,975,1.02,-4,...[-90,-30,30].map((y,i)=>r(-160,y,i%2?220:320,22,10,'#B9C4D8',0)))+pop(u,.55,470,1070,g(0,0,1,-12,r(-215,-72,430,144,22,'none',16,R),t('NAKLI',0,40,120,R)))+lens(760+40*sn(u*2.4),900+26*sn(u*3),1,0)},
{h:['PEHLI WEBSITE','UDYAM',Y,BG.b],d:u=>site(u,1,'UDYAM','udyamregistration.gov.in','Business ka registration',BL)},
{h:['REGISTRATION','BILKUL FREE!',G,BG.g],d:u=>emo(u,300,1170,.84,'khush')+pop(u,-.1,770,960,cert(0,0,.95,4,'UDYAM',t('₹0',0,60,230,'#1E9E46'),t('KOI FEES NAHI',0,150,54,K)))},
{h:['AGENT PAISE MAANGE?','SAAF MANA KARO',R,BG.r],d:u=>thief(u,300,1130,.94,'smile','none')+pop(u,-.1,330,775,say(0,0,.85,-3,W,'FEES DO!',76,-1))+emo(u,800,1160,.8,'gussa')+pop(u,1,540,1010,X(0,0,1.25))},
{h:['DOOSRI WEBSITE','ODR PORTAL',Y,BG.b],d:u=>site(u,2,'ODR','odr.msme.gov.in','Atka hua payment? Case karo',R)},
{h:['CLIENT PAISA','NAHI DE RAHA?',R,BG.r],d:u=>emo(u,310,1170,.88,'dukh')+bill(790,970,.98,5,'₹50,000')},
{h:['TOH YAHAN DAALO','ONLINE CASE',G,BG.g],d:u=>phone(330,950,.86,-4,t('NAYA CASE',0,-200,58,K),...[['Bill',-110],['Order',-20],['Udyam no.',70]].map(([a,y],i)=>r(-140,y-36,280,70,14,'#DDE6F5',6)+t(a,-20,y+16,44,K)+pop(u,.2+i*.25,108,y,OK(0,0,.42))),r(-140,150,280,84,22,GR),t('BHEJO',0,208,58,K))+pop(u,.9,770,1000,S2.paper(0,0,.95,5,'CASE',BL,OK(0,-20,1.1),t('DARJ',0,190,84,K)))},
{h:['TEESRI WEBSITE','TReDS',Y,BG.b],d:u=>site(u,3,'TReDS','RBI ke niyam wale platform','Bill do, paisa jaldi lo',GR)},
{h:['COMPANY BOLE','90 DIN BAAD?',R,BG.r],d:u=>emo(u,300,1180,.82,'shock')+S2.cal(780,1000,1.35,5+2*sn(u*3),'DIN',Math.round(90*eo((u+.5)/.9)),190)},
{h:['APNA BILL','YAHAN DAALO',Y,BG.g],d:u=>win(560,1100,700,320,GR,'TReDS',t('BILL UPLOAD',0,20,72,K),r(-240,60,480,34,17,'#D5DCE8',6),r(-240,60,Math.max(34,480*cl((u-.5)/.8)),34,17,GR,6))+(()=>{const q=eo(u/.7);return bill(560,760+130*q,.62-.12*q,-6+6*q,'₹50,000')})()},
{h:['THODA KHARCH KATEGA','PAISA JALDI!',G,BG.g],d:u=>emo(u,540,1170,.98,'lalach')+pop(u,.2,200,800,pill(0,0,-6,'- KHARCH',R,56))},
{h:['CHAUTHI WEBSITE','GeM',Y,BG.b],d:u=>site(u,4,'GeM','gem.gov.in','Sarkaar ka online bazaar',O)},
{h:['SEEDHE SARKAAR KO','MAAL BECHO!',G,BG.g],d:u=>shop(250,1010,.95)+govt(800,1010,.92)+[0,1,2].map(i=>{const q=((u*.55+i*.33)%1);return g(360+330*q,830-90*sn(q*Math.PI),.9,sn(u*4+i)*8,r(-46,-40,92,80,10,'#C98445'),p('M-46,-6H46M0,-40V40','none',7))}).join('')+[0,1].map(i=>{const q=((u*.5+i*.5)%1);return note(720-380*q,1230-30*sn(q*Math.PI),.7,sn(u*3+i)*14)}).join('')+emo(u,540,1180,.42,'khush')},
{h:['PAANCHVI WEBSITE','CBIC',Y,BG.b],d:u=>site(u,5,'CBIC','cbic.gov.in','Notice asli hai ya nakli?',R)},
{h:['NOTICE PAR LIKHA','NUMBER DAALO',Y,BG.y],d:u=>notice(290,960,.88,-4,t('DIN',0,-60,66,K),r(-170,-30,340,86,14,Y,8),t('2026XXXX',0,34,64,K),r(-160,90,300,22,10,'#B9C4D8',0),r(-160,140,220,22,10,'#B9C4D8',0))+[['DIN hai?','CBIC site par',BL,.3],['RFN hai?','GST portal par','#1E9E46',.9]].map(([a,b,f,q],i)=>pop(u,q,780,850+i*230,r(-220,-96,440,192,30,'#FFF9EA'),t(a,0,-16,72,f),t(b,0,58,56,K))).join('')},
{h:['NUMBER MILA','HI NAHI?',R,BG.r],d:u=>emo(u,540,1165,1,'darr')+pop(u,.1,215,800,say(0,0,.8,-5,W,'0 MILA',72,-1))},
{h:['PAISA MAT BHEJNA','CA SE POOCHHO',G,BG.r],d:u=>pop(u,-.1,290,930,note(0,0,2,-6)+X(0,0,1.15))+pop(u,-.1,290,1150,pill(0,0,0,'PAISA MAT DO',R,60))+(u>1.1?man(u,790,1130,1,'smile','#33415E','#222C42','none',1)+pop(u,1.2,790,800,say(0,0,.85,3,Y,'CA SE POOCHHO',62,1)):'')},
{h:['KAUN SI WEBSITE','PATA NAHI THI?',Y,BG.b],d:u=>emo(u,540,1200,.68,'confuse')+[[150,860,1,BL],[150,1080,2,R],[930,860,3,GR],[930,1080,4,O],[930,1280,5,Y]].slice(0,4).map(([x,y,n,f],i)=>pop(u,.1+i*.15,x,y,num(0,6*sn(u*4+i),1,n,f))).join('')+pop(u,.75,540,765,num(0,6*sn(u*4+5),1,5,Y))},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'ODR!','NUMBER 5!')},
{h:['BUSINESS SAMAJHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>rain(u,6,700,1500,.2)+dada(u,200,1080,.86,'happy',1)+dadi(u,880,1080,.86,'happy',2)+emo(u,540,1100,.9,'khush')+g(540,1290+sn(u*5)*8,1+.04*sn(u*8),0,r(-290,-76,580,152,76,G),t('+ FOLLOW',0,36,110,K))}
];
