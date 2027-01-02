// TS 140 M: forced insurance with a loan, what you can refuse from 1 January 2027
const Z=require('./kit.cjs'),{g,p,r,c,t,burst,coin,note,K,sn,eo,pop,man,Y,R,G,GR,B,BL,O,W,BG,X,OK,phone,rain}=Z;
const {bubbles,say,num}=require('./mkit.cjs'),{emo}=require('./emo.cjs'),{pill,cal,arr,fol,board,line}=require('./tkit.cjs'),{file,bank,stamp}=require('./akit.cjs');
const home=(x,y,s)=>g(x,y,s,0,r(-150,-40,300,210,10,CRM),p('M-200,-30L0,-200L200,-30Z',R),r(-40,50,80,120,8,'#8A4B22'),r(-120,10,60,60,6,'#6FD3FF',8),r(60,10,60,60,6,'#6FD3FF',8)),CRM='#FFF6DF';
const shield=(x,y,s,a='BIMA',f=BL)=>g(x,y,s,0,p('M0,-150C50,-112 100,-104 140,-106C146,10 110,112 0,164C-110,112 -146,10 -140,-106C-100,-104 -50,-112 0,-150Z',f),t(a,0,28,86,f==BL?W:K));
exports.S=[
{h:['HOME LOAN KE SAATH','ZABARDASTI INSURANCE?',R,BG.r],d:u=>home(220,860,.95)+t('+',420,900,130,W)+pop(u,-1,320,1150,shield(0,0,.86))+emo(u+.5,820,1190,.92,'gussa')},
{h:['1 JANUARY SE','SAAF MANA KARO!',G,BG.g],d:u=>cal(290,900,1.15,-4,'JANUARY','1',R)+pop(u,1.3,300,1190,pill(0,0,-3,'NAHI CHAHIYE',G,56))+emo(u,840,1190,.86,'khush')},
{h:['PEHLE KYA HOTA THA?','FILE MEIN EK AUR FORM',Y,BG.y],d:u=>file(230,920,.9,-6,'LOAN',BL)+pop(u,1.5,410,1090,file(0,0,.82,7,'INSURANCE',R))+emo(u,860,1200,.78,'confuse')},
{h:['INSURANCE KA PAISA','LOAN MEIN JUDA. BYAAJ!',R,BG.r],d:u=>g(300,1180,1,0,r(-200,-120,400,130,16,BL),t('LOAN',0,-30,84,W))+pop(u,1.6,300,1000,g(0,0,1,0,r(-200,-50,400,110,16,Y),t('INSURANCE',0,28,64,K)))+pop(u,3.1,300,850,g(0,0,1,0,r(-200,-50,400,110,16,R),t('BYAAJ',0,32,84,W)))+emo(u,850,1200,.8,'shock')},
{h:['AB YE 3 BAATEIN','YAAD RAKHO',G,BG.b],d:u=>[1,2,3].map((n,i)=>pop(u,i*.3-.05,[170,430,300][i],[880,880,1110][i],num(0,0,1.15,n,[Y,BL,G][i]))).join('')+emo(u,840,1190,.86,'idea')},
{h:['1. DOOSRA PRODUCT','ZABARDASTI NAHI!',R,BG.r],d:u=>file(200,930,.72,-4,'LOAN',BL)+t('+',330,960,90,W)+shield(460,930,.66)+pop(u,1.9,330,1000,X(0,0,1.5))+emo(u,860,1200,.78,'gussa')},
{h:['INSURANCE ZAROORI?','DOOSRI COMPANY SE LO',G,BG.g],d:u=>[['A',BL],['B',Y],['C',GR]].map(([a,f],i)=>pop(u,.8+i*.4,[170,430,300][i],[870,870,1120][i],shield(0,0,.78,a,f))).join('')+emo(u,850,1200,.82,'khush')},
{h:['2. TUMHARI SAAF HAAN','KE BINA KUCHH NAHI',Y,BG.b],d:u=>g(300,960,1,-2,r(-230,-210,460,420,26,W),t('INSURANCE LENA HAI?',0,-130,42,K),r(-190,-70,70,70,12,'#EEF1F6'),t('HAAN',40,-10,80,'#7C889C'),r(-190,70,70,70,12,G),p('M-178,104L-158,126L-122,76','none',16),t('NAHI',40,132,80,K))+emo(u,850,1200,.82,'idea')},
{h:['3. GALAT BECHA?','POORA PAISA WAAPAS!',G,BG.g],d:u=>rain(u,6,760,1240,.3)+pop(u,1.9,300,980,g(0,0,1,-4,burst(0,0,270,200,G),t('100%',0,0,140,G),t('WAAPAS',0,84,80,W)))+emo(u,850,1200,.8,'lalach')},
{h:['BANK NA MAANE?','LIKHIT SHIKAYAT KARO',Y,BG.y],d:u=>bank(300,880,.85)+pop(u,1.7,300,1140,g(0,0,1,-4,r(-190,-90,380,190,16,W),t('SHIKAYAT',0,-26,58,R),p('M-150,10H150M-150,52H80','none',11,'#B9C4D8')))+emo(u,850,1200,.82,'gussa')},
{h:['30 DIN MEIN JAWAAB NAHI?','RBI PORTAL PAR JAO',G,BG.b],d:u=>cal(230,850,.8,-5,'DIN','30',R)+pop(u,2,330,1120,phone(0,0,.62,4,t('RBI',0,-30,110,BL),t('CMS',0,70,90,R)))+emo(u,850,1200,.82,'idea')},
{h:['INSURANCE BURA NAHI','FAISLA TUMHARA HO',G,BG.g],d:u=>shield(300,950,1.35,'BIMA')+pop(u,1.3,300,1200,pill(0,0,-3,'MERI MARZI',Y,62))+emo(u,850,1200,.82,'khush')},
{h:['TUMHARE SAATH','AISA HUA HAI?',Y,BG.y],d:u=>file(290,980,1.15,-4,'LOAN + ?',R,t('?',60,160,150,R))+emo(u,820,1190,.92,'confuse')},
{h:['NEECHE LIKHO','COMMENT KARO!',G,BG.b],d:u=>bubbles(u,'HAAN','NAHI')},
{h:['ROZ AISE SEEKHNA HAI?','FOLLOW KARO!',G,BG.g],d:u=>fol(u,emo)}];
