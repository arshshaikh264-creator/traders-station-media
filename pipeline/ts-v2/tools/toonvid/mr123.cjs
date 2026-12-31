// arshad r123 M: US copper tariff. Cover cartoon style + emotions
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,K,cl,sn,pop,S2,Y,R,G,GR,B,BL,W,CR,BG}=Z;
const {bubbles}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,slip,waves}=require('./h3.cjs'),{fol}=require('./mrkit.cjs');
const CU='#E07B3A',CD='#A84F1E';
const bar=(x,y,s,q=0,a='COPPER')=>g(x,y,s,q,p('M-170,-50L-130,-100H170L130,-50Z','#F5A56B'),p('M130,-50L170,-100V10L130,60Z',CD),r(-170,-50,300,110,8,CU),t(a,-20,24,62,'#5A2408'));
const coil=(x,y,s,u=0)=>g(x,y,s,0,r(-150,-120,40,260,14,'#C98445'),r(110,-120,40,260,14,'#C98445'),r(-112,-96,224,212,10,CU),...[0,1,2,3,4,5].map(i=>p(`M${-100+i*36},-94V114`,'none',6,CD)),p(`M100,60C190,70 190,${150+10*sn(u*3)} 260,130`,'none',26),p(`M100,60C190,70 190,${150+10*sn(u*3)} 260,130`,'none',12,CU));
const ac=(x,y,s,q,u)=>g(x,y,s,q,r(-250,-90,500,180,30,W),r(-220,40,440,30,12,'#C9D3DE',7),c(200,-40,12,G,5),t('AC',-150,0,80,BL),...[-120,0,120].map((a,i)=>p(`M${a},116q${16*sn(u*4+i)},26 0,52t0,52`,'none',12,B)));
const flag=(x,y,s,u)=>{const w=i=>10*sn(u*5+i*.8);return g(x,y,s,0,r(-190,-190,22,470,8,'#C9D3DE'),p(`M-168,-180C-60,${-210+w(0)} 40,${-150+w(1)} 190,${-180+w(2)}V${40+w(2)}C40,${70+w(1)} -60,${10+w(0)} -168,40Z`,W),...[0,1,2,3].map(i=>p(`M-162,${-150+i*56}C-60,${-180+i*56+w(0)} 40,${-120+i*56+w(1)} 184,${-150+i*56+w(2)}`,'none',24,R)),p(`M-168,-180C-110,${-196+w(0)*.5} -60,${-192+w(0)} -10,${-180+w(0)}V-68C-60,-80 -110,-84 -168,-68Z`,'#1F3E8C'),...[0,1,2,3,4,5].map(i=>c(-140+(i%3)*46,-146+Math.floor(i/3)*44,8,W,0)))};
const ship=(x,y,s,u)=>g(x,y+8*sn(u*2.5),s,1.5*sn(u*2),...[0,1,2].map(i=>r(-190+i*110,-130,104,70,6,[CU,Y,CU][i])),...[0,1].map(i=>r(-140+i*110,-204,104,70,6,[Y,CU][i])),r(150,-190,90,130,8,W),r(166,-172,58,34,5,B,6),p('M-270,-60H290L230,70H-210Z','#D8392F'));
const ups=(x,y,s,u,a,b)=>g(x,y,s,0,r(-240,-190,480,380,30,CR),p('M-190,90L-90,40L0,60L90,-50L180,-120','none',34),p('M-190,90L-90,40L0,60L90,-50L180,-120','none',18,CU,`stroke-dasharray="620" stroke-dashoffset="${620*(1-cl(u/1.1))}"`),t(a,-110,166,58,K),t(b,-60,-110,74,'#1E9E46'));
exports.S=[
{h:['TRUMP KA AILAAN','COPPER PAR 15%!',R,BG.r],d:u=>flag(290,880,.95,u)+bar(300,1215,.85,-3)+emo(u+.5,800,1180,.9,'shock')},
{h:['2028 MEIN YAHI','DOGUNA!',R,BG.r],d:u=>g(280,1000,1,-4,r(-170,-120,340,240,34,Y),t('2027',0,-40,64,K),t('15%',0,80,130,K))+pop(u,.4,790,960,g(0,0,1.15+.04*sn(u*7),4,r(-190,-140,380,280,36,R),t('2028',0,-52,70,W),t('30%',0,94,160,W)))},
{h:['ASAR AA SAKTA HAI','GHAR KE AC TAK',Y,BG.b],d:u=>ac(320,850,.95,-2,u)+emo(u,760,1210,.86,'darr')},
{h:['REFINED COPPER KE','IMPORT PAR 15%',Y,BG.b],d:u=>ship(400,1080,1.1,u)+waves(1160,u)+pop(u,.7,860,820,pill(0,0,6,'+15%',R,100))},
{h:['1 JANUARY 2028 SE','30% TARIFF',R,BG.r],d:u=>S2.cal(290,980,1.25,-5,'JAN 2028','1')+pop(u,.7,790,960,g(0,0,1.1+.05*sn(u*7),5,c(0,0,170,R),t('30%',0,48,150,W)))},
{h:['KHABAR AATE HI, MCX PAR','COPPER UCHHLA!',G,BG.g],d:u=>g(300,1040-70*Math.abs(sn(u*4)),1.15,-6,bar(0,0,1))+emo(u,790,1180,.9,'lalach')},
{h:['1 KILO, 1 DIN MEIN','₹1,150 SE ₹1,250',G,BG.g],d:u=>ups(540,980,1.35,u,'₹1,150','₹1,250')},
{h:['TAX AMERICA KA, PHIR','BHAAV HAMARA KYUN?',Y,BG.y],d:u=>emo(u,540,1160,1.02,'confuse')},
{h:['TARIFF BADHNE SE PEHLE','COPPER BHEJNE KI DAUD',Y,BG.b],d:u=>[0,1,2].map(i=>{const q=(u*.3+i/3+.2)%1;return ship(-200+1400*q,860+i*150,.62,u+i)}).join('')+waves(1250,u)},
{h:['BAAKI DUNIYA MEIN','COPPER KAM?',R,BG.r],d:u=>{const h=330-190*cl(u/1.4);return g(300,1000,1,0,r(-190,-190,380,390,40,'none',14,'#C9D3DE'),r(-172,186-h,344,h,24,CU,0),t('STOCK',0,-220,60,W))+emo(u,790,1180,.92,'darr')}},
{h:['COPPER NIKAALNE WALI KO','OONCHA BHAAV',G,BG.g],d:u=>g(270,1000,1,0,p('M-190,180L-40,-140L40,-60L110,-170L230,180Z','#8A5A3A'),p('M-60,60L0,-20L60,60Z',CU),p('M-150,180L-100,110L-50,180Z',CU))+pop(u,.2,270,760,pill(0,0,-4,'KHAAN',CU,60))+emo(u,790,1190,.9,'lalach')},
{h:['AC, TAAR BANANE WALI KA','KHARCHA BADHA',R,BG.r],d:u=>coil(260,860,.95,u)+ac(280,1160,.72,-2,u)+emo(u,810,1190,.84,'dukh')},
{h:['WO KHARCHA AA SAKTA HAI','TUMHARE BILL MEIN!',Y,BG.y],d:u=>slip(320,960,1.1,-5+2*sn(u*3),'BILL',t('AC, TAAR',0,-40,56,K),g(0,80,1+.05*sn(u*7),0,r(-140,-50,280,100,18,R),t('+ ₹ ?',0,30,80,W)))+emo(u,800,1190,.88,'gussa')},
{h:['TUMHEIN KYA LAGTA HAI?','AUR MEHENGA HOGA?',Y,BG.b],d:u=>bar(540,810,1.1,-3)+emo(u,540,1230,.82,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'MEHENGA!','SASTA!')},
{h:['AISI KHABAR KE LIYE','FOLLOW KARO!',G,BG.g],d:fol}];
